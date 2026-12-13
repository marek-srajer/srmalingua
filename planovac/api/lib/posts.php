<?php

const PLATFORMS = ['youtube', 'instagram', 'facebook'];

function to_utc(string $local): ?string
{
    $tz = new DateTimeZone((string)cfg('timezone', 'Europe/Prague'));
    $d = DateTime::createFromFormat('Y-m-d\TH:i', $local, $tz);
    if (!$d) return null;
    $d->setTimezone(new DateTimeZone('UTC'));
    return $d->format('Y-m-d H:i:s');
}

function posts_validate(array $b, ?array $file, bool $images = false): array
{
    $err = [];
    if (!$file || !empty($file['trashed'])) $err[] = $images ? 'Složka na Disku nebyla nalezena.' : 'Video na Disku nebylo nalezeno.';
    $langs = current_project()['settings']['langs'] ?? [];
    if ($langs ? !in_array($b['lang'] ?? '', $langs, true) : false) $err[] = 'Vyber jazyk.';
    $m = $file['videoMediaMetadata'] ?? [];
    $kind = $images ? 'short' : ((!empty($m['width']) && $m['width'] > $m['height']) ? 'long' : (($b['kind'] ?? 'short') === 'long' ? 'long' : 'short'));

    $caption = trim((string)($b['caption'] ?? ''));
    if (mb_strlen($caption) > 2200) $err[] = 'Popisek je delší než 2 200 znaků.';

    $utc = to_utc((string)($b['publish_at'] ?? ''));
    if (!$utc) $err[] = 'Vyplň datum a čas.';
    elseif (strtotime($utc . ' UTC') < time() + 120) $err[] = 'Čas zveřejnění musí být aspoň 2 minuty v budoucnu.';

    $targets = [];
    foreach ((array)($b['targets'] ?? []) as $t) {
        $p = $t['platform'] ?? '';
        if (!in_array($p, PLATFORMS, true) || isset($targets[$p])) continue;
        $fbPost = $p === 'facebook' && !$images && (($t['format'] ?? '') === 'post' || $kind === 'long');
        if ($kind === 'long' && $p !== 'youtube' && !$fbPost) continue; // dlouhá videa na YouTube, případně jako příspěvek na Facebook
        if ($images && $p === 'youtube') continue;        // obrázky jen na Instagram a Facebook
        $acc = account_get($p);
        if (!$acc || $acc['status'] !== 'ok') { $err[] = "Síť $p není připojená."; continue; }
        $ov = isset($t['caption']) ? trim((string)$t['caption']) : null;
        if ($ov !== null && $ov !== '' && mb_strlen($ov) > ($p === 'youtube' ? 5000 : 2200)) $err[] = "Popisek pro $p je příliš dlouhý.";
        $title = null;
        if ($p === 'youtube') {
            $title = trim((string)($t['title'] ?? ''));
            if ($title === '' || mb_strlen($title) > 100) $err[] = 'Titulek pro YouTube musí mít 1–100 znaků.';
            if (preg_match('/[<>]/', $title)) $err[] = 'Titulek pro YouTube nesmí obsahovat < ani >.';
        }
        if ($p !== 'youtube' && $caption === '' && ($ov === null || $ov === '')) $err[] = "Chybí popisek pro $p.";
        $opts = [];
        if ($p === 'youtube') {
            $priv = (string)($t['privacy'] ?? 'public');
            if (!in_array($priv, ['public', 'unlisted', 'private'], true)) $err[] = 'Neplatná viditelnost pro YouTube.';
            $opts = ['privacyStatus' => $priv, 'madeForKids' => !empty($t['made_for_kids']), 'categoryId' => '27'];
        }
        if ($p === 'facebook' && !$images) $opts = ['format' => $fbPost ? 'post' : 'reel']; // Reel, nebo běžný příspěvek s videem
        $targets[$p] = ['account_id' => (int)$acc['id'], 'title' => $title, 'caption' => ($ov === '' ? null : $ov), 'options' => $opts];
    }
    if (!$targets) $err[] = 'Vyber aspoň jednu síť.';
    return [$err, $kind, $caption, $utc, $targets];
}

function posts_create(): void
{
    require_role('editor');
    $b = body();
    if (!drive_sa()) fail('Disk Google ještě není napojený (chybí klíč servisního účtu).', 503);
    $fileId = preg_replace('/[^A-Za-z0-9_-]/', '', (string)($b['drive_file_id'] ?? ''));
    $file = $fileId ? drive_file($fileId) : null;
    $images = ($b['media_type'] ?? '') === 'images';
    $single = $images && $file && str_starts_with((string)$file['mimeType'], 'image/'); // jeden obrázek přímo v „nevydane“
    if ($images && $file && !$single && $file['mimeType'] !== 'application/vnd.google-apps.folder') $file = null;
    if ($file && !drive_in_project($file)) $file = null; // jen z „nevydane“ aktuálního projektu
    [$err, $kind, $caption, $utc, $targets] = posts_validate($b, $file, $images);

    $media = null;
    if ($single) {
        $media = [['id' => $fileId, 'name' => $file['name']]];
        if (!function_exists('imagecreatefromjpeg')) $err[] = 'Server neumí upravovat obrázky (chybí PHP rozšíření GD).';
    } elseif ($images && $file) { // vybrané obrázky musí ležet v té složce (nebo jejích podsložkách)
        $inSet = array_column(drive_set_content($fileId)['images'], null, 'id');
        $media = [];
        foreach ((array)($b['images'] ?? []) as $imgId) {
            $imgId = (string)$imgId;
            if (isset($inSet[$imgId]) && !in_array($imgId, array_column($media, 'id'), true)) $media[] = ['id' => $imgId, 'name' => $inSet[$imgId]['name']];
        }
        if (!$media) $err[] = 'Vyber aspoň jeden obrázek.';
        if (count($media) > 10) $err[] = 'Instagram bere nejvýš 10 obrázků v jednom příspěvku.';
        if (!function_exists('imagecreatefromjpeg')) $err[] = 'Server neumí upravovat obrázky (chybí PHP rozšíření GD).';
    }
    if ($err) fail(implode(' ', array_unique($err)), 422);

    $dup = db()->prepare("SELECT COUNT(*) FROM scheduled_posts WHERE drive_file_id = ? AND status <> 'published'");
    $dup->execute([$fileId]);
    if ((int)$dup->fetchColumn() > 0) fail($single ? 'Tenhle obrázek už ve frontě je.' : ($images ? 'Tahle složka už ve frontě je.' : 'Tohle video už ve frontě je.'), 409);

    $thumb = $kind === 'long' ? (preg_replace('/[^A-Za-z0-9_-]/', '', (string)($b['thumbnail_drive_id'] ?? '')) ?: null) : null;

    $db = db();
    $db->beginTransaction();
    $langs = current_project()['settings']['langs'] ?? [];
    $lang = $langs ? $b['lang'] : 'cs';
    $db->prepare('INSERT INTO scheduled_posts (brand_id, drive_file_id, drive_file_name, drive_thumb_id, video_bytes, lang, kind, media_type, media, caption, publish_at, status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)')
        ->execute([project_id(), $fileId, $file['name'], $thumb, $images ? 0 : (int)($file['size'] ?? 0), $lang, $kind, $images ? 'images' : 'video',
            $media ? json_encode($media, JSON_UNESCAPED_UNICODE) : null, $caption, $utc, 'scheduled']);
    $postId = (int)$db->lastInsertId();
    foreach ($targets as $p => $t) {
        $db->prepare('INSERT INTO post_targets (post_id, account_id, platform, title, caption_override, options, status) VALUES (?,?,?,?,?,?,?)')
            ->execute([$postId, $t['account_id'], $p, $t['title'], $t['caption'], json_encode($t['options']), 'pending']);
    }
    $db->commit();
    log_event('info', 'post.create', 'Naplánováno: ' . $file['name'] . ($media ? ' (' . count($media) . ' obr.)' : '') . ' na ' . implode(', ', array_keys($targets)), ['post_id' => $postId]);

    $moved = false;
    try {
        $moved = drive_move_published($fileId);
        if ($thumb) drive_move_published($thumb); // miniatura dlouhého videa jde do „vydane“ s ním
    } catch (Throwable $e) { /* přesun je jen pohodlí, plánování neblokuje */ }
    json_out(['ok' => true, 'id' => $postId, 'moved_to_vydane' => $moved]);
}

function posts_list(): void
{
    // ?all=1 = společný přehled všech projektů, ke kterým má uživatel přístup (jen ke čtení)
    $names = array_column(empty($_GET['all']) ? [current_project()] : projects_for_user(), 'name', 'id');
    if (!$names) fail('Nemáš přístup k žádnému projektu.', 403);
    $in = implode(',', array_map('intval', array_keys($names)));
    $posts = db()->query("SELECT id, brand_id, drive_file_id, drive_file_name, drive_thumb_id, video_bytes, lang, kind, media_type, media, caption, publish_at, status, file_deleted_at, created_at FROM scheduled_posts WHERE brand_id IN ($in) ORDER BY publish_at DESC LIMIT " . 200 * count($names))->fetchAll();
    if (!$posts) json_out(['posts' => []]);
    foreach ($posts as &$p) {
        $p['brand_id'] = (int)$p['brand_id'];
        $p['project'] = $names[$p['brand_id']];
        $m = $p['media'] ? (json_decode($p['media'], true) ?: []) : [];
        $p['media'] = array_map(fn($x) => ['id' => $x['id'], 'name' => $x['name']], $m); // bez názvů dočasných souborů
    }
    unset($p);
    $ids = implode(',', array_map(fn($p) => (int)$p['id'], $posts));
    $targets = db()->query("SELECT id, post_id, platform, title, caption_override, status, attempts, next_attempt_at, remote_url, error_message, published_at, (remote_id IS NOT NULL) AS uploaded, stats, stats_at FROM post_targets WHERE post_id IN ($ids)")->fetchAll();
    foreach ($targets as &$t) $t['stats'] = $t['stats'] ? json_decode($t['stats'], true) : null;
    unset($t);
    $by = [];
    foreach ($targets as $t) $by[$t['post_id']][] = $t;
    foreach ($posts as &$p) $p['targets'] = $by[$p['id']] ?? [];
    json_out(['posts' => $posts]);
}

// Příspěvek musí patřit do aktuálního projektu.
function post_in_project(int $postId): void
{
    $st = db()->prepare('SELECT COUNT(*) FROM scheduled_posts WHERE id = ? AND brand_id = ?');
    $st->execute([$postId, project_id()]);
    if (!(int)$st->fetchColumn()) fail('Příspěvek nenalezen.', 404);
}

function posts_delete(): void
{
    require_role('editor');
    $id = (int)(body()['id'] ?? 0);
    post_in_project($id);
    $st = db()->prepare("SELECT t.platform, t.status, IF(p.media_type = 'images', NULL, t.remote_id) AS remote_id FROM post_targets t JOIN scheduled_posts p ON p.id = t.post_id WHERE t.post_id = ?"); // nezveřejněný obrázkový kontejner sám vyprší
    $st->execute([$id]);
    $waiting = [];
    foreach ($st->fetchAll() as $t) {
        if (in_array($t['status'], ['uploading', 'processing', 'published'], true)) fail('Příspěvek už se nahrává nebo je venku, smazat nejde.');
        if ($t['remote_id']) $waiting[] = ['youtube' => 'YouTube', 'instagram' => 'Instagram', 'facebook' => 'Facebook'][$t['platform']] ?? $t['platform'];
    }
    // video už na síti čeká na zveřejnění → smazáním z fronty nezmizí, Marek to musí potvrdit
    if ($waiting && empty(body()['force'])) fail('Video už je nahrané na ' . implode(', ', $waiting) . ' a v naplánovaný čas se zveřejní i tak. Smaž ho nejdřív tam.', 409);
    db()->prepare('DELETE FROM scheduled_posts WHERE id = ?')->execute([$id]);
    log_event('info', 'post.delete', 'Příspěvek smazán z fronty' . ($waiting ? ' (video zůstalo na ' . implode(', ', $waiting) . ')' : ''), ['post_id' => $id]);
    json_out(['ok' => true]);
}

// „Zkusit znovu“: co už je na síti nahrané, se znovu nenahrává – jen se dokončí zbývající krok.
function posts_retry(): void
{
    require_role('editor');
    $tid = (int)(body()['target_id'] ?? 0);
    $pp = db()->prepare('SELECT post_id FROM post_targets WHERE id = ?');
    $pp->execute([$tid]);
    post_in_project((int)$pp->fetchColumn());
    $st = db()->prepare("UPDATE post_targets SET status = IF(remote_id IS NULL, 'pending', 'processing'), attempts = 0, next_attempt_at = NULL, locked_until = NULL, error_message = NULL WHERE id = ? AND status = 'error'");
    $st->execute([$tid]);
    if ($st->rowCount() === 0) fail('Tenhle cíl nejde zkusit znovu.');
    db()->prepare("UPDATE scheduled_posts SET status = 'scheduled' WHERE id = (SELECT post_id FROM post_targets WHERE id = ?)")->execute([$tid]);
    log_event('info', 'post.retry', 'Nový pokus', ['target_id' => $tid]);
    json_out(['ok' => true]);
}

function posts_logs(): void
{
    $st = db()->prepare('SELECT id, level, action, target_id, http_code, message, response, created_at FROM logs WHERE post_id = ? OR target_id IN (SELECT id FROM post_targets WHERE post_id = ?) ORDER BY id DESC LIMIT 100');
    $id = (int)($_GET['id'] ?? 0);
    post_in_project($id);
    $st->execute([$id, $id]);
    json_out(['logs' => $st->fetchAll()]);
}
