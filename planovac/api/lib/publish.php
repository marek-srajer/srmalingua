<?php
// Fáze 3: zveřejňování. Volá ho cron.php každých 5 minut.
// Video se ~30 min před časem stáhne z Disku do media/ (po kouscích, i velké soubory),
// pak se nahraje na YouTube (s publishAt) a připraví na Instagramu a Facebooku,
// v čas zveřejnění se na Metě publikuje a nakonec se dočasný soubor smaže.

const PREP_MINUTES = 30;          // jak dlouho předem začít stahovat a nahrávat
const MAX_ATTEMPTS = 5;           // pak cíl skončí jako chyba (Marek může dát „Zkusit znovu“)
const DL_CHUNK = 32 * 1024 * 1024; // stahování z Disku po 32 MB
const YT_CHUNK = 16 * 1024 * 1024; // YouTube chce násobky 256 kB
const KEEP_FILE_HOURS = 48;       // pojistka: starší soubory v media/ se smažou vždy

function media_dir(): string { return dirname(__DIR__, 2) . '/media'; }
function media_url(string $file): string { return rtrim((string)cfg('app_url'), '/') . '/media/' . rawurlencode($file); }
function iso_utc(string $dt): string { return gmdate('Y-m-d\TH:i:s\Z', strtotime($dt . ' UTC')); }

final class Budget
{
    private static float $end = 0;
    static function start(int $sec): void { self::$end = microtime(true) + $sec; }
    static function left(): float { return self::$end - microtime(true); }
}

function cron_run(): array
{
    Budget::start(70); // Endora utne skript po 90 s
    setting_set('cron_last_run', now_utc());
    $done = ['downloaded' => 0, 'steps' => 0];

    // 1) stáhnout videa, která brzy půjdou ven
    $due = db()->prepare("SELECT * FROM scheduled_posts WHERE status IN ('scheduled','processing') AND file_deleted_at IS NULL AND publish_at <= ? ORDER BY publish_at");
    $due->execute([gmdate('Y-m-d H:i:s', time() + PREP_MINUTES * 60)]);
    foreach ($due->fetchAll() as $post) {
        if (Budget::left() < 15) break;
        if (!post_has_open_targets((int)$post['id'])) continue;
        try {
            if ($post['media_type'] === 'images' ? prepare_images($post) : prepare_file($post)) $done['downloaded']++;
        } catch (Throwable $e) {
            log_event('error', 'drive.download', $e->getMessage(), ['post_id' => $post['id']]);
        }
    }

    // 2) posunout každý cíl o krok dál
    $q = db()->prepare("SELECT t.*, p.publish_at, p.caption, p.video_file, p.video_bytes, p.kind, p.drive_thumb_id, p.drive_file_name, p.media_type, p.media
        FROM post_targets t JOIN scheduled_posts p ON p.id = t.post_id
        WHERE t.status IN ('pending','uploading','processing') AND (t.next_attempt_at IS NULL OR t.next_attempt_at <= ?)
          AND (t.locked_until IS NULL OR t.locked_until < ?) AND p.publish_at <= ?
        ORDER BY p.publish_at, t.id");
    $now = now_utc();
    $q->execute([$now, $now, gmdate('Y-m-d H:i:s', time() + PREP_MINUTES * 60)]);
    foreach ($q->fetchAll() as $t) {
        if (Budget::left() < 10) break;
        if ($t['media_type'] === 'images') {
            // obrázky: Instagram je potřebuje jen do vzniku kontejneru, Facebook až v čas zveřejnění
            $needsFile = $t['platform'] === 'facebook' || !$t['remote_id'];
            if ($needsFile && !images_ready($t)) continue;
        } else {
            $needsFile = !$t['remote_id']; // nahrané video (čeká na zveřejnění) už soubor nepotřebuje
            if ($needsFile && (!$t['video_file'] || !is_file(media_dir() . '/' . $t['video_file']) || !file_complete($t))) continue; // ještě se stahuje
        }
        lock_target((int)$t['id']);
        try {
            match ($t['platform']) {
                'youtube' => step_youtube($t),
                'instagram' => step_instagram($t),
                'facebook' => $t['media_type'] === 'images' ? step_facebook_images($t) : step_facebook($t),
                default => throw new RuntimeException('Neznámá síť ' . $t['platform']),
            };
            $done['steps']++;
        } catch (Throwable $e) {
            target_fail($t, $e->getMessage());
        } finally {
            db()->prepare('UPDATE post_targets SET locked_until = NULL WHERE id = ?')->execute([$t['id']]);
        }
    }

    // 3) souhrnný stav příspěvků a úklid souborů
    finish_posts();
    cleanup_media();
    return $done;
}

function post_has_open_targets(int $postId): bool
{
    $st = db()->prepare("SELECT COUNT(*) FROM post_targets WHERE post_id = ? AND status IN ('pending','uploading','processing')");
    $st->execute([$postId]);
    return (int)$st->fetchColumn() > 0;
}

function lock_target(int $id): void
{
    db()->prepare('UPDATE post_targets SET locked_until = ? WHERE id = ?')->execute([gmdate('Y-m-d H:i:s', time() + 600), $id]);
}

function target_update(int $id, array $f): void
{
    $f['updated_at'] = now_utc();
    $set = implode(', ', array_map(fn($k) => "$k = ?", array_keys($f)));
    db()->prepare("UPDATE post_targets SET $set WHERE id = ?")->execute([...array_values($f), $id]);
}

// Chyba: další pokus s odstupem 5, 10, 20, 40 min; po MAX_ATTEMPTS konec.
function target_fail(array $t, string $msg): void
{
    $n = (int)$t['attempts'] + 1;
    $final = $n >= MAX_ATTEMPTS;
    target_update((int)$t['id'], [
        'attempts' => $n,
        'status' => $final ? 'error' : $t['status'],
        'error_message' => mb_substr($msg, 0, 1000),
        'next_attempt_at' => $final ? null : gmdate('Y-m-d H:i:s', time() + 300 * (2 ** ($n - 1))),
    ]);
    log_event($final ? 'error' : 'warning', $t['platform'] . '.fail', ($final ? 'Vzdávám to: ' : "Pokus $n selhal: ") . $msg, ['post_id' => $t['post_id'], 'target_id' => $t['id']]);
}

function api_error(string $what, array $r): string
{
    $m = $r['json']['error']['message'] ?? $r['json']['error_description'] ?? (is_string($r['json']['error'] ?? null) ? $r['json']['error'] : null) ?? mb_substr($r['body'], 0, 200);
    return "$what (HTTP {$r['code']}): $m";
}

// ---------- soubor z Disku ----------

function file_complete(array $row): bool
{
    $size = (int)$row['video_bytes'];
    $path = media_dir() . '/' . $row['video_file'];
    clearstatcache(true, $path);
    return $size > 0 ? filesize($path) >= $size : filesize($path) > 0;
}

// Vrací true, když se soubor v tomto běhu dostáhl.
function prepare_file(array $post): bool
{
    $db = db();
    if (!$post['video_file']) {
        $ext = strtolower(pathinfo($post['drive_file_name'], PATHINFO_EXTENSION));
        $ext = in_array($ext, ['mp4', 'mov', 'm4v', 'webm'], true) ? $ext : 'mp4';
        $post['video_file'] = bin2hex(random_bytes(16)) . '.' . $ext; // náhodný název, nedá se uhodnout
        if (!(int)$post['video_bytes']) {
            $f = drive_file($post['drive_file_id']);
            if (!$f || !empty($f['trashed'])) throw new RuntimeException('Video „' . $post['drive_file_name'] . '“ už na Disku není.');
            $post['video_bytes'] = (int)($f['size'] ?? 0);
        }
        $db->prepare("UPDATE scheduled_posts SET video_file = ?, video_bytes = ?, status = 'processing' WHERE id = ?")
            ->execute([$post['video_file'], $post['video_bytes'], $post['id']]);
        log_event('info', 'drive.download', 'Stahuji z Disku: ' . $post['drive_file_name'], ['post_id' => $post['id']]);
    }
    $path = media_dir() . '/' . $post['video_file'];
    $total = (int)$post['video_bytes'];
    $fetched = false;
    while (true) {
        clearstatcache(true, $path);
        $have = is_file($path) ? filesize($path) : 0;
        if ($total > 0 && $have >= $total) break;
        if (Budget::left() < 15) return false; // pokračuje se v dalším běhu
        $end = $total > 0 ? min($total, $have + DL_CHUNK) - 1 : null;
        $fh = fopen($path, 'ab');
        $r = http('GET', DRIVE_API . '/files/' . rawurlencode($post['drive_file_id']) . '?alt=media', [
            'bearer' => drive_token(), 'sink' => $fh, 'timeout' => 60, 'follow' => true,
            'headers' => $end !== null ? ["Range: bytes=$have-$end"] : [],
        ]);
        fclose($fh);
        if ($r['code'] === 200 && $have > 0) { // server poslal celý soubor místo kousku → začít znovu
            file_put_contents($path, '');
            throw new RuntimeException('Disk nepodporuje stahování po částech, zkusím znovu.');
        }
        if (!in_array($r['code'], [200, 206], true)) {
            ftruncate_to($path, $have);
            throw new RuntimeException('Stažení z Disku selhalo (HTTP ' . $r['code'] . ').');
        }
        $fetched = true;
        if ($total === 0 || $r['code'] === 200) break;
    }
    if (!$fetched) return false; // hotovo už dřív
    log_event('info', 'drive.download', 'Staženo: ' . $post['drive_file_name'] . ' (' . round(filesize($path) / 1048576, 1) . ' MB)', ['post_id' => $post['id']]);
    return true;
}

// ---------- obrázky ----------

function post_media(array $row): array
{
    return $row['media'] ? (json_decode((string)$row['media'], true) ?: []) : [];
}

function images_ready(array $row): bool
{
    $m = post_media($row);
    if (!$m || !$row['video_file']) return false;
    foreach ($m as $x) if (empty($x['file']) || !is_file(media_dir() . '/' . $x['file'])) return false;
    return true;
}

// Stáhne vybrané obrázky z Disku a uloží je jako JPEG v poměru, který Instagram přijme (4:5 až 1,91:1).
function prepare_images(array $post): bool
{
    if (images_ready($post)) return false;
    $media = post_media($post);
    $did = false;
    foreach ($media as $i => &$m) {
        if (!empty($m['file']) && is_file(media_dir() . '/' . $m['file'])) continue;
        if (Budget::left() < 15) break;
        // Instagram ořízne všechny obrázky karuselu na poměr prvního → další obrázky se na něj doplní okrajem
        $ratio = null;
        if ($i > 0 && count($media) > 1) {
            $first = media_dir() . '/' . ($media[0]['file'] ?? '');
            if (empty($media[0]['file']) || !is_file($first)) break;
            [$fw, $fh] = getimagesize($first);
            $ratio = $fw / $fh;
        }
        $r = http('GET', DRIVE_API . '/files/' . rawurlencode($m['id']) . '?alt=media', ['bearer' => drive_token(), 'follow' => true, 'timeout' => 60]);
        if ($r['code'] !== 200) throw new RuntimeException('Obrázek „' . $m['name'] . '“ se nepodařilo stáhnout z Disku (HTTP ' . $r['code'] . ').');
        $m['file'] = bin2hex(random_bytes(16)) . '.jpg';
        image_to_jpeg($r['body'], media_dir() . '/' . $m['file'], $ratio);
        $did = true;
    }
    unset($m);
    $first = $media[0]['file'] ?? null;
    db()->prepare("UPDATE scheduled_posts SET media = ?, video_file = ?, video_bytes = 0, status = 'processing' WHERE id = ?")
        ->execute([json_encode($media, JSON_UNESCAPED_UNICODE), $first, $post['id']]);
    if ($did && images_ready(['media' => json_encode($media), 'video_file' => $first])) log_event('info', 'drive.download', 'Obrázky připravené: ' . count($media), ['post_id' => $post['id']]);
    return $did;
}

// $fitRatio: obrázek se celý vejde na plochu s tímto poměrem stran (zbytek vyplní okraj), nic se neořízne.
function image_to_jpeg(string $bytes, string $dest, ?float $fitRatio = null): void
{
    @ini_set('memory_limit', '512M');
    $img = @imagecreatefromstring($bytes);
    if (!$img) throw new RuntimeException('Obrázek se nepodařilo načíst (podporuji JPG, PNG a WebP).');
    // fotky z telefonu: otočení podle EXIF
    if (function_exists('exif_read_data') && str_starts_with($bytes, "\xFF\xD8")) {
        $exif = @exif_read_data('data://image/jpeg;base64,' . base64_encode($bytes));
        $rot = [3 => 180, 6 => -90, 8 => 90][(int)($exif['Orientation'] ?? 1)] ?? 0;
        if ($rot) { $r = imagerotate($img, $rot, 0); imagedestroy($img); $img = $r; }
    }
    $w = imagesx($img); $h = imagesy($img);
    if ($fitRatio) {
        $cw = $w / $h > $fitRatio ? $w : (int)round($h * $fitRatio);
        $ch = $w / $h > $fitRatio ? (int)round($w / $fitRatio) : $h;
        $scale = min(1, 1440 / $cw);
        $nw = (int)round($cw * $scale); $nh = (int)round($ch * $scale);
        $out = imagecreatetruecolor($nw, $nh);
        imagefill($out, 0, 0, imagecolorallocate($out, 246, 242, 234)); // světle krémový okraj
        $dw = (int)round($w * $scale); $dh = (int)round($h * $scale);
        imagecopyresampled($out, $img, (int)(($nw - $dw) / 2), (int)(($nh - $dh) / 2), 0, 0, $dw, $dh, $w, $h);
        if (!imagejpeg($out, $dest, 90)) throw new RuntimeException('Obrázek se nepodařilo uložit na server.');
        imagedestroy($img); imagedestroy($out);
        return;
    }
    // ořez na povolený poměr stran (na výšku max 4:5, na šířku max 1,91:1)
    $cw = $w; $ch = $h;
    if ($w / $h < 0.8) $ch = (int)round($w / 0.8);
    elseif ($w / $h > 1.91) $cw = (int)round($h * 1.91);
    $scale = min(1, 1440 / $cw);
    $nw = (int)round($cw * $scale); $nh = (int)round($ch * $scale);
    $out = imagecreatetruecolor($nw, $nh);
    imagefill($out, 0, 0, imagecolorallocate($out, 255, 255, 255)); // průhlednost PNG → bílá
    imagecopyresampled($out, $img, 0, 0, (int)(($w - $cw) / 2), (int)(($h - $ch) / 2), $nw, $nh, $cw, $ch);
    if (!imagejpeg($out, $dest, 90)) throw new RuntimeException('Obrázek se nepodařilo uložit na server.');
    imagedestroy($img); imagedestroy($out);
}

function ftruncate_to(string $path, int $size): void
{
    $fh = @fopen($path, 'r+');
    if ($fh) { ftruncate($fh, $size); fclose($fh); }
}

function caption_for(array $t): string
{
    return trim((string)($t['caption_override'] ?? '')) !== '' ? (string)$t['caption_override'] : (string)$t['caption'];
}

function mime_of(string $file): string
{
    return ['mov' => 'video/quicktime', 'webm' => 'video/webm', 'm4v' => 'video/x-m4v'][strtolower(pathinfo($file, PATHINFO_EXTENSION))] ?? 'video/mp4';
}

// ---------- YouTube ----------

function step_youtube(array $t): void
{
    $acc = account_by_id((int)$t['account_id']);
    $token = account_token($acc);

    // už nahráno: miniatura a čekání na čas zveřejnění (nikdy nenahrávat znovu)
    if ($t['remote_id']) {
        if ($t['kind'] === 'long' && $t['drive_thumb_id'] && !$t['thumbnail_set_at']) youtube_thumbnail($t, $token);
        if (strtotime($t['publish_at'] . ' UTC') <= time()) {
            target_update((int)$t['id'], ['status' => 'published', 'published_at' => $t['publish_at'], 'next_attempt_at' => null, 'error_message' => null]);
            log_event('info', 'yt.published', 'Na YouTube venku: ' . $t['remote_url'], ['post_id' => $t['post_id'], 'target_id' => $t['id']]);
        } else {
            target_update((int)$t['id'], ['next_attempt_at' => $t['publish_at']]);
        }
        return;
    }

    $path = media_dir() . '/' . $t['video_file'];
    $size = filesize($path);

    if (!$t['upload_url']) {
        $opts = json_decode((string)$t['options'], true) ?: [];
        $publish = strtotime($t['publish_at'] . ' UTC');
        $status = ['selfDeclaredMadeForKids' => (bool)($opts['madeForKids'] ?? false)];
        $want = in_array($opts['privacyStatus'] ?? 'public', ['public', 'unlisted', 'private'], true) ? ($opts['privacyStatus'] ?? 'public') : 'public';
        if ($want === 'public' && $publish > time() + 15 * 60) { // YouTube zveřejní sám přesně v čas
            $status['privacyStatus'] = 'private';
            $status['publishAt'] = iso_utc($t['publish_at']);
        } else {
            $status['privacyStatus'] = $want;
        }
        $meta = [
            'snippet' => [
                'title' => (string)$t['title'],
                'description' => youtube_description(caption_for($t)),
                'categoryId' => (string)($opts['categoryId'] ?? '27'),
            ],
            'status' => $status,
        ];
        $r = http('POST', 'https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status', [
            'bearer' => $token, 'json' => $meta,
            'headers' => ['X-Upload-Content-Length: ' . $size, 'X-Upload-Content-Type: ' . mime_of($t['video_file'])],
        ]);
        $url = $r['headers']['location'] ?? null;
        if ($r['code'] !== 200 || !$url) {
            log_event('error', 'yt.init', 'Založení nahrávání selhalo', ['post_id' => $t['post_id'], 'target_id' => $t['id'], 'http_code' => $r['code'], 'response' => $r['body']]);
            throw new RuntimeException(api_error('YouTube nepovolil nahrávání', $r));
        }
        target_update((int)$t['id'], ['upload_url' => $url, 'bytes_sent' => 0, 'status' => 'uploading']);
        $t['upload_url'] = $url;
        $t['bytes_sent'] = 0;
    }

    $fh = fopen($path, 'rb');
    $sent = (int)$t['bytes_sent'];
    try {
        while ($sent < $size) {
            if (Budget::left() < 12) { target_update((int)$t['id'], ['bytes_sent' => $sent]); return; }
            fseek($fh, $sent);
            $chunk = fread($fh, YT_CHUNK);
            $last = $sent + strlen($chunk) - 1;
            $r = http('PUT', $t['upload_url'], [
                'bearer' => $token, 'body' => $chunk, 'timeout' => 60,
                'headers' => ['Content-Type: ' . mime_of($t['video_file']), "Content-Range: bytes $sent-$last/$size"],
            ]);
            if ($r['code'] === 308) { // přijato, pokračuj od toho, co YouTube potvrdil
                $sent = preg_match('/bytes=0-(\d+)/', $r['headers']['range'] ?? '', $m) ? (int)$m[1] + 1 : 0;
                continue;
            }
            if (in_array($r['code'], [200, 201], true) && !empty($r['json']['id'])) {
                $id = $r['json']['id'];
                $url = $t['kind'] === 'short' ? "https://www.youtube.com/shorts/$id" : "https://youtu.be/$id";
                target_update((int)$t['id'], ['status' => 'processing', 'remote_id' => $id, 'remote_url' => $url, 'bytes_sent' => $size, 'upload_url' => null, 'error_message' => null]);
                log_event('info', 'yt.uploaded', 'Nahráno na YouTube: ' . $url, ['post_id' => $t['post_id'], 'target_id' => $t['id'], 'http_code' => $r['code']]);
                $t = array_merge($t, ['status' => 'processing', 'remote_id' => $id, 'remote_url' => $url]);
                fclose($fh);
                $fh = null;
                step_youtube($t);
                return;
            }
            if ($r['code'] === 404 || $r['code'] === 410) target_update((int)$t['id'], ['upload_url' => null, 'bytes_sent' => 0]); // relace vypršela → začít znovu
            else target_update((int)$t['id'], ['bytes_sent' => $sent]);
            log_event('error', 'yt.upload_chunk', 'Nahrávání přerušeno', ['post_id' => $t['post_id'], 'target_id' => $t['id'], 'http_code' => $r['code'], 'response' => $r['body']]);
            throw new RuntimeException(api_error('Nahrávání na YouTube se přerušilo', $r));
        }
    } finally {
        if ($fh) fclose($fh);
    }
}

// YouTube odmítne popis se znaky < > a s víc než 5 000 bajty (ne znaky).
function youtube_description(string $text): string
{
    $text = strtr($text, ['<' => '‹', '>' => '›']);
    return strlen($text) <= 5000 ? $text : mb_strcut($text, 0, 5000, 'UTF-8');
}

function youtube_thumbnail(array $t, string $token): void
{
    $img = http('GET', DRIVE_API . '/files/' . rawurlencode($t['drive_thumb_id']) . '?alt=media', ['bearer' => drive_token(), 'follow' => true]);
    $type = $img['headers']['content-type'] ?? 'image/jpeg';
    $r = $img['code'] === 200
        ? http('POST', 'https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=' . rawurlencode($t['remote_id']), ['bearer' => $token, 'body' => $img['body'], 'headers' => ['Content-Type: ' . $type]])
        : $img;
    if ($r['code'] === 200) {
        target_update((int)$t['id'], ['thumbnail_set_at' => now_utc()]);
        log_event('info', 'yt.thumbnail', 'Miniatura nastavena', ['post_id' => $t['post_id'], 'target_id' => $t['id']]);
    } else {
        // miniatura nesmí zablokovat video (např. kanál bez ověření telefonem) – jen se zapíše a dál se nezkouší
        target_update((int)$t['id'], ['thumbnail_set_at' => now_utc()]);
        log_event('warning', 'yt.thumbnail', 'Miniaturu se nepodařilo nastavit, video jde ven bez ní', ['post_id' => $t['post_id'], 'target_id' => $t['id'], 'http_code' => $r['code'], 'response' => $r['body']]);
    }
}

// ---------- Instagram (Reels) ----------

function step_instagram(array $t): void
{
    $acc = account_by_id((int)$t['account_id']);
    $token = account_token($acc);
    $g = meta_graph();
    $ctx = ['post_id' => $t['post_id'], 'target_id' => $t['id']];

    if (!$t['remote_id'] && $t['media_type'] === 'images') { // obrázek nebo karusel
        $id = instagram_image_container($t, $acc, $token);
        target_update((int)$t['id'], ['remote_id' => $id, 'status' => 'processing', 'next_attempt_at' => gmdate('Y-m-d H:i:s', time() + 30)]);
        log_event('info', 'ig.container', 'Instagram zpracovává obrázky', $ctx);
        return;
    }
    if (!$t['remote_id']) { // kontejner: Instagram si video stáhne z media/
        $r = http('POST', $g . '/' . $acc['external_id'] . '/media', ['form' => [
            'media_type' => 'REELS', 'video_url' => media_url($t['video_file']), 'caption' => mb_substr(caption_for($t), 0, 2200),
            'share_to_feed' => 'true', 'access_token' => $token,
        ]]);
        if (empty($r['json']['id'])) {
            log_event('error', 'ig.container', 'Kontejner nevznikl', $ctx + ['http_code' => $r['code'], 'response' => $r['body']]);
            throw new RuntimeException(api_error('Instagram nepřijal video', $r));
        }
        target_update((int)$t['id'], ['remote_id' => $r['json']['id'], 'status' => 'processing', 'next_attempt_at' => gmdate('Y-m-d H:i:s', time() + 60)]);
        log_event('info', 'ig.container', 'Instagram zpracovává video', $ctx);
        return;
    }

    $s = http('GET', $g . '/' . $t['remote_id'] . '?' . http_build_query(['fields' => 'status_code,status', 'access_token' => $token]));
    $code = $s['json']['status_code'] ?? '';
    if ($code === 'ERROR' || $code === 'EXPIRED') {
        target_update((int)$t['id'], ['remote_id' => null]); // příště nový kontejner
        log_event('error', 'ig.container', 'Instagram video odmítl', $ctx + ['http_code' => $s['code'], 'response' => $s['body']]);
        throw new RuntimeException('Instagram video nezpracoval: ' . ($s['json']['status'] ?? $code));
    }
    if ($code === 'PUBLISHED') { // zveřejněno už minule, jen se ztratila odpověď
        target_update((int)$t['id'], ['status' => 'published', 'published_at' => now_utc(), 'next_attempt_at' => null, 'error_message' => null]);
        log_event('info', 'ig.published', 'Na Instagramu už bylo venku', $ctx);
        return;
    }
    if ($code !== 'FINISHED') { target_update((int)$t['id'], ['next_attempt_at' => gmdate('Y-m-d H:i:s', time() + 60)]); return; }
    if (strtotime($t['publish_at'] . ' UTC') > time()) { target_update((int)$t['id'], ['next_attempt_at' => $t['publish_at']]); return; }

    $p = http('POST', $g . '/' . $acc['external_id'] . '/media_publish', ['form' => ['creation_id' => $t['remote_id'], 'access_token' => $token]]);
    $mediaId = $p['json']['id'] ?? null;
    if (!$mediaId) {
        log_event('error', 'ig.publish', 'Zveřejnění selhalo', $ctx + ['http_code' => $p['code'], 'response' => $p['body']]);
        throw new RuntimeException(api_error('Instagram nezveřejnil video', $p));
    }
    $l = http('GET', $g . '/' . $mediaId . '?' . http_build_query(['fields' => 'permalink', 'access_token' => $token]));
    target_update((int)$t['id'], ['status' => 'published', 'remote_id' => $mediaId, 'remote_url' => $l['json']['permalink'] ?? null, 'published_at' => now_utc(), 'next_attempt_at' => null, 'error_message' => null]);
    log_event('info', 'ig.published', 'Na Instagramu venku', $ctx + ['http_code' => $p['code']]);
}

function instagram_image_container(array $t, array $acc, string $token): string
{
    $g = meta_graph();
    $ctx = ['post_id' => $t['post_id'], 'target_id' => $t['id']];
    $files = array_column(post_media($t), 'file');
    $caption = mb_substr(caption_for($t), 0, 2200);
    if (count($files) === 1) {
        $r = http('POST', $g . '/' . $acc['external_id'] . '/media', ['form' => ['image_url' => media_url($files[0]), 'caption' => $caption, 'access_token' => $token]]);
    } else {
        $children = [];
        foreach ($files as $f) {
            $c = http('POST', $g . '/' . $acc['external_id'] . '/media', ['form' => ['image_url' => media_url($f), 'is_carousel_item' => 'true', 'access_token' => $token]]);
            if (empty($c['json']['id'])) {
                log_event('error', 'ig.container', 'Obrázek do karuselu nevznikl', $ctx + ['http_code' => $c['code'], 'response' => $c['body']]);
                throw new RuntimeException(api_error('Instagram nepřijal obrázek', $c));
            }
            $children[] = $c['json']['id'];
        }
        $r = http('POST', $g . '/' . $acc['external_id'] . '/media', ['form' => ['media_type' => 'CAROUSEL', 'children' => implode(',', $children), 'caption' => $caption, 'access_token' => $token]]);
    }
    if (empty($r['json']['id'])) {
        log_event('error', 'ig.container', 'Kontejner nevznikl', $ctx + ['http_code' => $r['code'], 'response' => $r['body']]);
        throw new RuntimeException(api_error('Instagram nepřijal obrázky', $r));
    }
    return $r['json']['id'];
}

// ---------- Facebook (příspěvek s fotkami) ----------

function step_facebook_images(array $t): void
{
    if (strtotime($t['publish_at'] . ' UTC') > time()) { target_update((int)$t['id'], ['next_attempt_at' => $t['publish_at']]); return; }
    $acc = account_by_id((int)$t['account_id']);
    $token = account_token($acc);
    $g = meta_graph();
    $page = $acc['external_id'];
    $ctx = ['post_id' => $t['post_id'], 'target_id' => $t['id']];
    $files = array_column(post_media($t), 'file');
    $caption = caption_for($t);

    if (count($files) === 1) {
        $r = http('POST', $g . '/' . $page . '/photos', ['form' => ['url' => media_url($files[0]), 'caption' => $caption, 'published' => 'true', 'access_token' => $token], 'timeout' => 90]);
        $postId = $r['json']['post_id'] ?? $r['json']['id'] ?? null;
    } else {
        $form = ['message' => $caption, 'access_token' => $token];
        foreach ($files as $i => $f) { // fotky nejdřív nahrát bez zveřejnění, pak jeden příspěvek s nimi
            $ph = http('POST', $g . '/' . $page . '/photos', ['form' => ['url' => media_url($f), 'published' => 'false', 'access_token' => $token], 'timeout' => 90]);
            if (empty($ph['json']['id'])) {
                log_event('error', 'fb.photo', 'Fotku se nepodařilo nahrát', $ctx + ['http_code' => $ph['code'], 'response' => $ph['body']]);
                throw new RuntimeException(api_error('Facebook nepřijal fotku', $ph));
            }
            $form["attached_media[$i]"] = json_encode(['media_fbid' => $ph['json']['id']]);
        }
        $r = http('POST', $g . '/' . $page . '/feed', ['form' => $form, 'timeout' => 90]);
        $postId = $r['json']['id'] ?? null;
    }
    if (!$postId) {
        log_event('error', 'fb.publish', 'Příspěvek se nepodařilo zveřejnit', $ctx + ['http_code' => $r['code'], 'response' => $r['body']]);
        throw new RuntimeException(api_error('Facebook nezveřejnil příspěvek', $r));
    }
    target_update((int)$t['id'], ['status' => 'published', 'remote_id' => $postId, 'remote_url' => 'https://www.facebook.com/' . $postId, 'published_at' => now_utc(), 'next_attempt_at' => null, 'error_message' => null]);
    log_event('info', 'fb.published', 'Na Facebooku venku (' . count($files) . ' obr.)', $ctx);
}

// ---------- Facebook (Reels na stránce) ----------

function step_facebook(array $t): void
{
    if ((json_decode((string)$t['options'], true)['format'] ?? 'reel') === 'post') { step_facebook_video_post($t); return; }
    $acc = account_by_id((int)$t['account_id']);
    $token = account_token($acc);
    $g = meta_graph();
    $page = $acc['external_id'];
    $ctx = ['post_id' => $t['post_id'], 'target_id' => $t['id']];

    if (!$t['remote_id']) { // start + Facebook si soubor stáhne z media/
        $r = http('POST', $g . '/' . $page . '/video_reels', ['form' => ['upload_phase' => 'start', 'access_token' => $token]]);
        $vid = $r['json']['video_id'] ?? null;
        if (!$vid) {
            log_event('error', 'fb.start', 'Start nahrávání selhal', $ctx + ['http_code' => $r['code'], 'response' => $r['body']]);
            throw new RuntimeException(api_error('Facebook nepovolil nahrávání', $r));
        }
        $u = http('POST', 'https://rupload.facebook.com/video-upload/' . cfg('meta.graph_version', 'v21.0') . '/' . $vid, [
            'headers' => ['Authorization: OAuth ' . $token, 'file_url: ' . media_url($t['video_file'])], 'timeout' => 60,
        ]);
        if (empty($u['json']['success'])) {
            log_event('error', 'fb.upload', 'Facebook si video nestáhl', $ctx + ['http_code' => $u['code'], 'response' => $u['body']]);
            throw new RuntimeException(api_error('Facebook si video nestáhl', $u));
        }
        target_update((int)$t['id'], ['remote_id' => $vid, 'status' => 'processing', 'next_attempt_at' => $t['publish_at']]);
        log_event('info', 'fb.upload', 'Video je na Facebooku, čeká na čas zveřejnění', $ctx);
        return;
    }

    if (strtotime($t['publish_at'] . ' UTC') > time()) { target_update((int)$t['id'], ['next_attempt_at' => $t['publish_at']]); return; }

    if ($t['status'] !== 'processing' || !$t['upload_url']) { // upload_url tu značí „finish už proběhl“
        $f = http('POST', $g . '/' . $page . '/video_reels', ['form' => [
            'upload_phase' => 'finish', 'video_id' => $t['remote_id'], 'video_state' => 'PUBLISHED',
            'description' => mb_substr(caption_for($t), 0, 2200), 'access_token' => $token,
        ]]);
        if (empty($f['json']['success'])) {
            log_event('error', 'fb.finish', 'Zveřejnění selhalo', $ctx + ['http_code' => $f['code'], 'response' => $f['body']]);
            // Trvalá chyba (např. „Permissions error“ po výpadku Facebooku): tohle video už dokončit nejde.
            // Když mezitím nevyšlo, příští pokus ho nahraje znovu; když vyšlo, pokračuje se ověřením stavu níže.
            $out = ($f['json']['error']['is_transient'] ?? true) === false
                && (http('GET', $g . '/' . $t['remote_id'] . '?' . http_build_query(['fields' => 'status', 'access_token' => $token]))['json']['status']['publishing_phase']['status'] ?? '') === 'complete';
            if (!$out) {
                if (($f['json']['error']['is_transient'] ?? true) === false) target_update((int)$t['id'], ['remote_id' => null, 'upload_url' => null]);
                throw new RuntimeException(api_error('Facebook nezveřejnil video', $f));
            }
        }
        target_update((int)$t['id'], ['upload_url' => 'finished', 'next_attempt_at' => gmdate('Y-m-d H:i:s', time() + 60)]);
        $t['upload_url'] = 'finished';
    }

    $s = http('GET', $g . '/' . $t['remote_id'] . '?' . http_build_query(['fields' => 'status', 'access_token' => $token]));
    $st = $s['json']['status'] ?? [];
    if (($st['video_status'] ?? '') === 'error' || ($st['processing_phase']['status'] ?? '') === 'error') {
        log_event('error', 'fb.status', 'Facebook video nezpracoval', $ctx + ['http_code' => $s['code'], 'response' => $s['body']]);
        target_update((int)$t['id'], ['remote_id' => null, 'upload_url' => null]);
        throw new RuntimeException('Facebook video nezpracoval.');
    }
    // „ready“ znamená jen zpracované video – reel je venku až s publishing_phase = complete
    $pubPhase = $st['publishing_phase'] ?? [];
    if (($pubPhase['status'] ?? '') === 'complete') {
        target_update((int)$t['id'], ['status' => 'published', 'remote_url' => 'https://www.facebook.com/reel/' . $t['remote_id'], 'published_at' => now_utc(), 'upload_url' => null, 'next_attempt_at' => null, 'error_message' => null]);
        log_event('info', 'fb.published', 'Na Facebooku venku', $ctx);
        return;
    }
    if (($pubPhase['status'] ?? '') === 'error' || time() - strtotime($t['publish_at'] . ' UTC') > 3600) {
        log_event('error', 'fb.status', 'Reel se na Facebooku nezveřejnil', $ctx + ['http_code' => $s['code'], 'response' => $s['body']]);
        if (($pubPhase['status'] ?? '') === 'error') target_update((int)$t['id'], ['remote_id' => null, 'upload_url' => null]); // jinak „Zkusit znovu“ jen znovu ověří stav, ať nevznikne dvojí reel
        $why = $pubPhase['errors'][0]['message'] ?? (($pubPhase['status'] ?? '') === 'error' ? '' : 'ani hodinu po čase zveřejnění není venku');
        throw new RuntimeException('Facebook reel nezveřejnil' . ($why !== '' ? ': ' . $why : '') . '.');
    }
    target_update((int)$t['id'], ['next_attempt_at' => gmdate('Y-m-d H:i:s', time() + 60)]); // ještě se zpracovává / zveřejňuje
}

// Běžný příspěvek s videem na stránce (ne Reel): v čas zveřejnění si ho Facebook stáhne z media/.
function step_facebook_video_post(array $t): void
{
    $acc = account_by_id((int)$t['account_id']);
    $token = account_token($acc);
    $g = meta_graph();
    $page = $acc['external_id'];
    $ctx = ['post_id' => $t['post_id'], 'target_id' => $t['id']];

    if (!$t['remote_id']) {
        if (strtotime($t['publish_at'] . ' UTC') > time()) { target_update((int)$t['id'], ['next_attempt_at' => $t['publish_at']]); return; }
        $r = http('POST', str_replace('graph.facebook.com', 'graph-video.facebook.com', $g) . '/' . $page . '/videos', ['form' => [
            'file_url' => media_url($t['video_file']), 'description' => caption_for($t), 'published' => 'true', 'access_token' => $token,
        ], 'timeout' => 120]);
        $vid = $r['json']['id'] ?? null;
        if (!$vid) {
            log_event('error', 'fb.video', 'Video do příspěvku se nepodařilo nahrát', $ctx + ['http_code' => $r['code'], 'response' => $r['body']]);
            throw new RuntimeException(api_error('Facebook nepřijal video', $r));
        }
        target_update((int)$t['id'], ['remote_id' => $vid, 'status' => 'processing', 'next_attempt_at' => gmdate('Y-m-d H:i:s', time() + 60)]);
        log_event('info', 'fb.video', 'Video je na Facebooku, zpracovává se', $ctx);
        return;
    }
    $s = http('GET', $g . '/' . $t['remote_id'] . '?' . http_build_query(['fields' => 'status,permalink_url', 'access_token' => $token]));
    $st = $s['json']['status'] ?? [];
    if (($st['video_status'] ?? '') === 'error' || ($st['processing_phase']['status'] ?? '') === 'error') {
        log_event('error', 'fb.status', 'Facebook video nezpracoval', $ctx + ['http_code' => $s['code'], 'response' => $s['body']]);
        target_update((int)$t['id'], ['remote_id' => null]);
        throw new RuntimeException('Facebook video nezpracoval.');
    }
    if (($st['video_status'] ?? '') === 'ready') {
        $url = $s['json']['permalink_url'] ?? '';
        target_update((int)$t['id'], ['status' => 'published', 'remote_url' => $url ? (str_starts_with($url, 'http') ? $url : 'https://www.facebook.com' . $url) : 'https://www.facebook.com/' . $t['remote_id'], 'published_at' => now_utc(), 'next_attempt_at' => null, 'error_message' => null]);
        log_event('info', 'fb.published', 'Na Facebooku venku (příspěvek s videem)', $ctx);
        return;
    }
    target_update((int)$t['id'], ['next_attempt_at' => gmdate('Y-m-d H:i:s', time() + 60)]);
}

function account_by_id(int $id): array
{
    $st = db()->prepare('SELECT * FROM social_accounts WHERE id = ?');
    $st->execute([$id]);
    $a = $st->fetch();
    if (!$a) throw new RuntimeException('Účet už není připojený.');
    if ($a['status'] !== 'ok') throw new RuntimeException('Účet ' . $a['platform'] . ' je odpojený nebo vypršel, připoj ho znovu.');
    return $a;
}

// ---------- souhrn a úklid ----------

function finish_posts(): void
{
    $posts = db()->query("SELECT id, video_file, media, drive_thumb_id FROM scheduled_posts WHERE status IN ('scheduled','processing','partial','error')")->fetchAll();
    foreach ($posts as $p) {
        $st = db()->prepare('SELECT status FROM post_targets WHERE post_id = ?');
        $st->execute([$p['id']]);
        $s = $st->fetchAll(PDO::FETCH_COLUMN);
        if (!$s || array_intersect($s, ['pending', 'uploading', 'processing'])) continue;
        $pub = count(array_filter($s, fn($x) => $x === 'published'));
        $status = $pub === count($s) ? 'published' : ($pub > 0 ? 'partial' : 'error');
        db()->prepare('UPDATE scheduled_posts SET status = ? WHERE id = ?')->execute([$status, $p['id']]);
        if ($pub && $p['drive_thumb_id']) { // miniatura naplánovaná dřív, než se přesouvala s videem
            try { drive_move_published($p['drive_thumb_id']); } catch (Throwable $e) { /* jen pohodlí */ }
        }
        if ($p['video_file']) {
            @unlink(media_dir() . '/' . $p['video_file']);
            foreach (post_media($p) as $m) if (!empty($m['file'])) @unlink(media_dir() . '/' . $m['file']);
            db()->prepare('UPDATE scheduled_posts SET video_file = NULL, file_deleted_at = ? WHERE id = ?')->execute([now_utc(), $p['id']]);
            log_event('info', 'cleanup.unlink', 'Dočasný soubor smazán', ['post_id' => $p['id']]);
        }
    }
    // po „Zkusit znovu“ se soubor stáhne znovu
    db()->exec("UPDATE scheduled_posts SET file_deleted_at = NULL, status = 'processing' WHERE file_deleted_at IS NOT NULL AND id IN (SELECT post_id FROM post_targets WHERE status IN ('pending','processing') AND remote_id IS NULL)");
}

function cleanup_media(): void
{
    $keep = [];
    foreach (db()->query('SELECT video_file, media FROM scheduled_posts WHERE video_file IS NOT NULL')->fetchAll() as $p) {
        $keep[] = $p['video_file'];
        foreach (post_media($p) as $m) if (!empty($m['file'])) $keep[] = $m['file'];
    }
    foreach (glob(media_dir() . '/*') ?: [] as $f) {
        $b = basename($f);
        if (!preg_match('/^[0-9a-f]{32}\.\w+$/', $b)) continue; // .htaccess a cizí soubory nechat
        if (!in_array($b, $keep, true) || filemtime($f) < time() - KEEP_FILE_HOURS * 3600) {
            @unlink($f);
            log_event('info', 'cleanup.unlink', 'Smazán starý soubor v media/');
        }
    }
}
