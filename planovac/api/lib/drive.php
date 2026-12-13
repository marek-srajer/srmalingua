<?php
// Disk Google přes servisní účet planovac-disk (složky projektů jsou mu nasdílené jako Editor).

const DRIVE_API = 'https://www.googleapis.com/drive/v3';

function b64url(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }

function drive_sa(): ?array
{
    $f = (string)cfg('google.service_account_file');
    if (!$f || !is_readable($f)) return null;
    $j = json_decode((string)file_get_contents($f), true);
    return (!empty($j['client_email']) && !empty($j['private_key'])) ? $j : null;
}

// Podepsaný JWT pro servisní účet (RS256).
function drive_jwt(array $sa, int $now): string
{
    $head = b64url(json_encode(['alg' => 'RS256', 'typ' => 'JWT']));
    $claims = b64url(json_encode([
        'iss' => $sa['client_email'],
        'scope' => 'https://www.googleapis.com/auth/drive',
        'aud' => 'https://oauth2.googleapis.com/token',
        'iat' => $now,
        'exp' => $now + 3600,
    ]));
    $sig = '';
    if (!openssl_sign("$head.$claims", $sig, $sa['private_key'], OPENSSL_ALGO_SHA256)) throw new RuntimeException('Nepodařilo se podepsat JWT');
    return "$head.$claims." . b64url($sig);
}

function drive_token(): string
{
    $cached = setting_get('drive_token');
    if ($cached) {
        [$exp, $tok] = explode('|', $cached, 2) + [0, ''];
        if ((int)$exp > time() + 120 && ($t = dec($tok))) return $t;
    }
    $sa = drive_sa();
    if (!$sa) throw new RuntimeException('Chybí klíč servisního účtu (service-account.json).');
    $r = http('POST', 'https://oauth2.googleapis.com/token', ['form' => [
        'grant_type' => 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        'assertion' => drive_jwt($sa, time()),
    ]]);
    if ($r['code'] !== 200 || empty($r['json']['access_token'])) {
        log_event('error', 'drive.token', 'Token pro Disk selhal', ['http_code' => $r['code'], 'response' => $r['body']]);
        throw new RuntimeException('Disk Google: přihlášení servisního účtu selhalo (HTTP ' . $r['code'] . ').');
    }
    $t = $r['json']['access_token'];
    setting_set('drive_token', (time() + (int)($r['json']['expires_in'] ?? 3600)) . '|' . enc($t));
    return $t;
}

function drive_api(string $method, string $path, array $query = [], array $o = []): array
{
    $url = DRIVE_API . $path . ($query ? '?' . http_build_query($query) : '');
    return http($method, $url, $o + ['bearer' => drive_token()]);
}

// ID podsložky (nevydane / vydane) uvnitř kořenové složky; najde i variantu s diakritikou.
function drive_subfolder(string $parentId, string $name): ?string
{
    static $cache = [];
    $key = "$parentId/$name";
    if (array_key_exists($key, $cache)) return $cache[$key];
    $alt = ['nevydane' => 'nevydané', 'vydane' => 'vydané'][$name] ?? $name;
    $q = sprintf("'%s' in parents and trashed = false and mimeType = 'application/vnd.google-apps.folder' and (name = '%s' or name = '%s')", $parentId, $name, $alt);
    $r = drive_api('GET', '/files', ['q' => $q, 'fields' => 'files(id,name)', 'pageSize' => 5]);
    return $cache[$key] = $r['json']['files'][0]['id'] ?? null;
}

function drive_list_folder(string $folderId): array
{
    $out = [];
    $page = null;
    do {
        $r = drive_api('GET', '/files', array_filter([
            'q' => "'$folderId' in parents and trashed = false and (mimeType contains 'video/' or mimeType contains 'image/')",
            'fields' => 'nextPageToken,files(id,name,mimeType,size,modifiedTime,videoMediaMetadata(width,height,durationMillis),imageMediaMetadata(width,height))',
            'pageSize' => 200,
            'orderBy' => 'name',
            'pageToken' => $page,
        ]));
        if ($r['code'] !== 200) throw new RuntimeException('Disk Google: výpis složky selhal (HTTP ' . $r['code'] . ').');
        $out = array_merge($out, $r['json']['files'] ?? []);
        $page = $r['json']['nextPageToken'] ?? null;
    } while ($page);
    return $out;
}

// Soubory v libovolném seznamu složek (jeden dotaz na max. 20 složek).
function drive_list_in(array $folderIds, string $mimeFilter): array
{
    $out = [];
    foreach (array_chunk(array_values(array_unique($folderIds)), 20) as $chunk) {
        $par = implode(' or ', array_map(fn($id) => "'$id' in parents", $chunk));
        $page = null;
        do {
            $r = drive_api('GET', '/files', array_filter([
                'q' => "($par) and trashed = false and ($mimeFilter)",
                'fields' => 'nextPageToken,files(id,name,mimeType,size,parents,modifiedTime,imageMediaMetadata(width,height))',
                'pageSize' => 500, 'orderBy' => 'name', 'pageToken' => $page,
            ]));
            if ($r['code'] !== 200) throw new RuntimeException('Disk Google: výpis složky selhal (HTTP ' . $r['code'] . ').');
            $out = array_merge($out, $r['json']['files'] ?? []);
            $page = $r['json']['nextPageToken'] ?? null;
        } while ($page);
    }
    return $out;
}

const FOLDER_MIME = "mimeType = 'application/vnd.google-apps.folder'";

function drive_videos(): void
{
    if (!drive_sa()) json_out(['configured' => false, 'videos' => [], 'images' => [], 'sets' => []]);
    $videos = $images = $sets = [];
    foreach (project_folders() as $key => $rootId) {
        $nev = drive_subfolder($rootId, 'nevydane');
        if (!$nev) continue;
        foreach (drive_list_folder($nev) as $f) {
            $isVideo = str_starts_with($f['mimeType'], 'video/');
            $m = $f['videoMediaMetadata'] ?? $f['imageMediaMetadata'] ?? [];
            $item = [
                'id' => $f['id'],
                'name' => $f['name'],
                'folder' => $key,
                'size' => (int)($f['size'] ?? 0),
                'modified' => $f['modifiedTime'] ?? null,
                'width' => (int)($m['width'] ?? 0),
                'height' => (int)($m['height'] ?? 0),
            ];
            if ($isVideo) {
                $item['duration_ms'] = (int)($f['videoMediaMetadata']['durationMillis'] ?? 0);
                $item['kind'] = ($item['width'] && $item['width'] > $item['height']) ? 'long' : 'short';
                $videos[] = $item;
            } else {
                $images[] = $item;
            }
        }
        // podsložky „nevydane“ = sady obrázků (např. jedna nemovitost: fotky + prezentace + popisek.txt)
        foreach (drive_list_in([$nev], FOLDER_MIME) as $f) $sets[] = ['id' => $f['id'], 'name' => $f['name'], 'folder' => $key];
    }
    if ($sets) { // obal sady = první obrázek ze složky „prezentace“, jinak první obrázek vůbec
        $sub = drive_list_in(array_column($sets, 'id'), FOLDER_MIME);
        $imgs = drive_list_in(array_merge(array_column($sets, 'id'), array_column($sub, 'id')), "mimeType contains 'image/'");
        $parentOf = [];
        foreach ($sub as $f) $parentOf[$f['id']] = ['set' => $f['parents'][0] ?? '', 'name' => mb_strtolower($f['name'])];
        foreach ($sets as &$set) {
            $cover = null; $count = 0;
            foreach ($imgs as $im) {
                $par = $im['parents'][0] ?? '';
                $inSet = $par === $set['id'] || (($parentOf[$par]['set'] ?? '') === $set['id']);
                if (!$inSet) continue;
                $count++;
                $isCover = ($parentOf[$par]['name'] ?? '') === 'prezentace';
                if (!$cover || ($isCover && !$cover['c'])) $cover = ['id' => $im['id'], 'c' => $isCover];
            }
            $set['cover'] = $cover['id'] ?? null;
            $set['count'] = $count;
        }
        unset($set);
    }
    // co už je ve frontě, se nenabízí znovu
    $st = db()->prepare("SELECT drive_file_id FROM scheduled_posts WHERE status <> 'published' AND brand_id = ?");
    $st->execute([project_id()]);
    $taken = $st->fetchAll(PDO::FETCH_COLUMN);
    $videos = array_values(array_filter($videos, fn($v) => !in_array($v['id'], $taken, true)));
    $sets = array_values(array_filter($sets, fn($v) => !in_array($v['id'], $taken, true)));
    $images = array_values(array_filter($images, fn($v) => !in_array($v['id'], $taken, true)));
    json_out(['configured' => true, 'videos' => $videos, 'images' => $images, 'sets' => $sets]);
}

// Obsah sady obrázků: obrázky (prezentace první) a text z popisek.txt.
function drive_set_content(string $setId): array
{
    $sub = drive_list_in([$setId], FOLDER_MIME);
    $subName = [];
    foreach ($sub as $f) $subName[$f['id']] = $f['name'];
    $files = drive_list_in(array_merge([$setId], array_keys($subName)), "mimeType contains 'image/' or mimeType = 'text/plain'");
    $images = [];
    $caption = '';
    foreach ($files as $f) {
        $where = $subName[$f['parents'][0] ?? ''] ?? '';
        if ($f['mimeType'] === 'text/plain') {
            if ($caption === '' && (stripos($f['name'], 'popis') !== false || stripos($f['name'], 'caption') !== false)) {
                $t = http('GET', DRIVE_API . '/files/' . rawurlencode($f['id']) . '?alt=media', ['bearer' => drive_token(), 'follow' => true]);
                if ($t['code'] === 200) $caption = trim(mb_substr($t['body'], 0, 5000));
            }
            continue;
        }
        $images[] = [
            'id' => $f['id'], 'name' => $f['name'], 'size' => (int)($f['size'] ?? 0), 'where' => $where,
            'cover' => mb_strtolower($where) === 'prezentace',
            'width' => (int)($f['imageMediaMetadata']['width'] ?? 0), 'height' => (int)($f['imageMediaMetadata']['height'] ?? 0),
        ];
    }
    usort($images, fn($a, $b) => [$b['cover'], $a['where'], $a['name']] <=> [$a['cover'], $b['where'], $b['name']]);
    return ['images' => $images, 'caption' => $caption];
}

// Leží soubor/složka přímo v „nevydane“ některé složky aktuálního projektu? (cizí projekt = nedostupné)
function drive_in_project(array $f): bool
{
    foreach (project_folders() as $rootId) {
        $nev = drive_subfolder($rootId, 'nevydane');
        if ($nev && in_array($nev, $f['parents'] ?? [], true)) return true;
    }
    return false;
}

function drive_set(): void
{
    $id = preg_replace('/[^A-Za-z0-9_-]/', '', (string)($_GET['id'] ?? ''));
    $f = $id ? drive_file($id) : null;
    if (!$f || $f['mimeType'] !== 'application/vnd.google-apps.folder' || !drive_in_project($f)) fail('Složka na Disku nenalezena.', 404);
    json_out(['id' => $id, 'name' => $f['name']] + drive_set_content($id));
}

// Náhled souboru z Disku (thumbnailLink vyžaduje přihlášení, proto přes server).
function drive_thumb(): void
{
    $id = preg_replace('/[^A-Za-z0-9_-]/', '', (string)($_GET['id'] ?? ''));
    $w = max(64, min(800, (int)($_GET['w'] ?? 320)));
    $r = drive_api('GET', '/files/' . $id, ['fields' => 'thumbnailLink']);
    $link = $r['json']['thumbnailLink'] ?? null;
    if (!$link) { http_response_code(404); exit; }
    $img = http('GET', preg_replace('/=s\d+$/', '=s' . $w, $link), ['bearer' => drive_token(), 'follow' => true]);
    if ($img['code'] !== 200) { http_response_code(404); exit; }
    header('Content-Type: ' . ($img['headers']['content-type'] ?? 'image/jpeg'));
    header('Cache-Control: private, max-age=3600');
    echo $img['body'];
    exit;
}

function drive_file(string $id): ?array
{
    $r = drive_api('GET', '/files/' . rawurlencode($id), ['fields' => 'id,name,mimeType,size,parents,trashed,videoMediaMetadata(width,height,durationMillis)']);
    return $r['code'] === 200 ? $r['json'] : null;
}

// Po naplánování přesune soubor z nevydane do vydane (stejně jako to Marek dělá na Macu).
function drive_move_published(string $fileId): bool
{
    $f = drive_file($fileId);
    if (!$f) return false;
    $roots = [];
    foreach (db()->query('SELECT id, settings FROM brands')->fetchAll() as $p) {
        $p['settings'] = json_decode((string)$p['settings'], true) ?: [];
        $p['id'] = (int)$p['id'];
        $roots = array_merge($roots, array_values(project_folders($p)));
    }
    foreach ($roots as $rootId) {
        $nev = drive_subfolder($rootId, 'nevydane');
        if ($nev && in_array($nev, $f['parents'] ?? [], true)) {
            $ved = drive_subfolder($rootId, 'vydane');
            if (!$ved) return false;
            $r = drive_api('PATCH', '/files/' . rawurlencode($fileId), ['addParents' => $ved, 'removeParents' => $nev, 'fields' => 'id,parents'], ['json' => new stdClass()]);
            if ($r['code'] !== 200) {
                log_event('warning', 'drive.move', 'Přesun do vydane se nepovedl: ' . $f['name'], ['http_code' => $r['code'], 'response' => $r['body']]);
                return false;
            }
            return true;
        }
    }
    return false;
}

// Stažení souboru z Disku na server (používá cron před odesláním na sítě).
function drive_download(string $fileId, string $dest): bool
{
    $fh = fopen($dest, 'wb');
    if (!$fh) return false;
    $r = http('GET', DRIVE_API . '/files/' . rawurlencode($fileId) . '?alt=media', ['bearer' => drive_token(), 'sink' => $fh, 'timeout' => 600, 'follow' => true]);
    fclose($fh);
    if ($r['code'] !== 200) { @unlink($dest); return false; }
    return true;
}
