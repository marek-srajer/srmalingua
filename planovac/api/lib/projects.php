<?php
// Projekty (tabulka brands), uživatelé a jejich role. Zatím je jediný uživatel Marek (správce všeho),
// ale data i kontrola oprávnění jsou připravené pro víc lidí.

const DB_VERSION = 5;
const ROLES = ['viewer' => 1, 'editor' => 2, 'admin' => 3]; // náhled < editor < správce projektu

// Úpravy databáze se spustí samy jednou po nasazení (index.php i cron.php).
function migrate(): void
{
    if ((int)setting_get('db_version') >= DB_VERSION) return;
    $db = db();
    $db->exec("ALTER TABLE brands ADD COLUMN IF NOT EXISTS settings JSON NULL");
    $db->exec("CREATE TABLE IF NOT EXISTS users (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(190) NULL UNIQUE,
        name VARCHAR(100) NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        is_admin TINYINT(1) NOT NULL DEFAULT 0,
        created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    $db->exec("CREATE TABLE IF NOT EXISTS project_members (
        brand_id INT UNSIGNED NOT NULL,
        user_id INT UNSIGNED NOT NULL,
        role ENUM('viewer','editor','admin') NOT NULL DEFAULT 'editor',
        PRIMARY KEY (brand_id, user_id),
        CONSTRAINT fk_pm_brand FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE CASCADE,
        CONSTRAINT fk_pm_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
    $db->exec("ALTER TABLE scheduled_posts ADD COLUMN IF NOT EXISTS media_type ENUM('video','images') NOT NULL DEFAULT 'video' AFTER kind");
    $db->exec("ALTER TABLE scheduled_posts ADD COLUMN IF NOT EXISTS media JSON NULL AFTER media_type");
    $db->exec("ALTER TABLE scheduled_posts MODIFY lang ENUM('de','en','es','cs') NOT NULL");
    // v3: SrmaLingua učí i španělsky – přidat jazyk do projektu, který už má němčinu a angličtinu
    foreach ($db->query('SELECT id, settings FROM brands')->fetchAll() as $b) {
        $s = json_decode((string)$b['settings'], true);
        if (is_array($s) && in_array('de', (array)($s['langs'] ?? []), true) && !in_array('es', (array)$s['langs'], true)) {
            $s['langs'][] = 'es';
            $db->prepare('UPDATE brands SET settings = ? WHERE id = ?')->execute([json_encode($s, JSON_UNESCAPED_UNICODE), $b['id']]);
        }
    }

    // dosavadní obsah = projekt SrmaLingua, dosavadní heslo = uživatel Marek (správce všeho)
    $sl = $db->query("SELECT id, settings FROM brands ORDER BY id LIMIT 1")->fetch();
    if ($sl && !$sl['settings']) {
        $db->prepare('UPDATE brands SET settings = ? WHERE id = ?')->execute([json_encode([
            'drive_folders' => (array)cfg('drive_folders', []),
            'langs' => ['de', 'en'],
            'meta_page_name' => (string)cfg('meta.page_name', 'SrmaLingua'),
        ], JSON_UNESCAPED_UNICODE), $sl['id']]);
    }
    if (!(int)$db->query('SELECT COUNT(*) FROM users')->fetchColumn() && ($hash = setting_get('password_hash'))) {
        $db->prepare('INSERT INTO users (name, password_hash, is_admin) VALUES (?, ?, 1)')->execute(['Marek', $hash]);
    }
    // v4: zapomenuté heslo – kód chodí na e-mail účtu; správce bez e-mailu dostane danke@srma.cz (rozhodnutí Marka 28. 11. 2026)
    $db->exec("UPDATE users SET email = 'danke@srma.cz' WHERE email IS NULL AND is_admin = 1 AND id = (SELECT id FROM (SELECT MIN(id) id FROM users WHERE is_admin = 1) t)
        AND NOT EXISTS (SELECT 1 FROM (SELECT id FROM users WHERE email = 'danke@srma.cz') x)");
    // v5: statistiky zveřejněných příspěvků (api/lib/stats.php)
    $db->exec("ALTER TABLE post_targets ADD COLUMN IF NOT EXISTS stats JSON NULL, ADD COLUMN IF NOT EXISTS stats_at DATETIME NULL");
    setting_set('db_version', (string)DB_VERSION);
}

// ---------- uživatel ----------

function current_user(): ?array
{
    static $u = false;
    if ($u !== false) return $u;
    $id = (int)($_SESSION['uid'] ?? 0);
    if (!$id) return $u = null;
    $st = db()->prepare('SELECT id, email, name, is_admin, password_hash FROM users WHERE id = ?');
    $st->execute([$id]);
    $row = $st->fetch() ?: null;
    // po změně hesla (např. přes zapomenuté heslo) neplatí přihlášení na ostatních zařízeních
    if ($row && !hash_equals(pw_mark((string)$row['password_hash']), (string)($_SESSION['pwv'] ?? ''))) $row = null;
    if ($row) unset($row['password_hash']);
    return $u = $row;
}

// ---------- projekty ----------

function projects_for_user(): array
{
    $u = current_user();
    if (!$u) return [];
    $sql = $u['is_admin']
        ? "SELECT b.id, b.name, b.slug, b.settings, 'admin' AS role FROM brands b ORDER BY b.id"
        : 'SELECT b.id, b.name, b.slug, b.settings, m.role FROM brands b JOIN project_members m ON m.brand_id = b.id AND m.user_id = ? ORDER BY b.id';
    $st = db()->prepare($sql);
    $st->execute($u['is_admin'] ? [] : [$u['id']]);
    return array_map(function ($p) {
        $p['id'] = (int)$p['id'];
        $p['settings'] = $p['settings'] ? (json_decode($p['settings'], true) ?: []) : [];
        return $p;
    }, $st->fetchAll());
}

// Aktuální projekt uživatele (uložený v relaci). Bez přístupu → první dostupný.
function current_project(): array
{
    static $cur = null;
    if ($cur) return $cur;
    $list = projects_for_user();
    if (!$list) fail('Nemáš přístup k žádnému projektu.', 403);
    $want = (int)($_SESSION['project'] ?? 0);
    foreach ($list as $p) if ($p['id'] === $want) return $cur = $p;
    $_SESSION['project'] = $list[0]['id'];
    return $cur = $list[0];
}

function project_id(): int { return current_project()['id']; }

function project_by_id(int $id): ?array
{
    $st = db()->prepare('SELECT id, name, slug, settings FROM brands WHERE id = ?');
    $st->execute([$id]);
    $p = $st->fetch();
    if (!$p) return null;
    $p['settings'] = $p['settings'] ? (json_decode($p['settings'], true) ?: []) : [];
    return $p;
}

function project_set(int $id, array $settings): void
{
    db()->prepare('UPDATE brands SET settings = ? WHERE id = ?')->execute([json_encode($settings, JSON_UNESCAPED_UNICODE), $id]);
}

// Kontrola role v aktuálním projektu (správce aplikace smí vše).
function require_role(string $role): void
{
    if ((ROLES[current_project()['role']] ?? 0) < ROLES[$role]) fail('Na tohle nemáš v projektu oprávnění.', 403);
}

function require_app_admin(): void
{
    if (empty(current_user()['is_admin'])) fail('Tohle smí jen správce plánovače.', 403);
}

// Složky na Disku projektu: {popis: id kořenové složky}; u SrmaLingua záloha z config.php.
function project_folders(?array $p = null): array
{
    $p ??= current_project();
    $f = (array)($p['settings']['drive_folders'] ?? []);
    if (!$f && $p['id'] === 1) $f = (array)cfg('drive_folders', []);
    return $f;
}

function projects_list(): void
{
    $u = current_user();
    $cur = current_project();
    json_out([
        'user' => ['id' => (int)$u['id'], 'name' => $u['name'], 'email' => $u['email'], 'is_admin' => (bool)$u['is_admin']],
        'current' => $cur['id'],
        'projects' => array_map(fn($p) => [
            'id' => $p['id'], 'name' => $p['name'], 'role' => $p['role'],
            'langs' => $p['settings']['langs'] ?? [],
            'default_time' => $p['settings']['default_time'] ?? null,
            'folders' => array_keys(project_folders($p)),
        ], projects_for_user()),
    ]);
}

function projects_select(): void
{
    $id = (int)(body()['id'] ?? 0);
    foreach (projects_for_user() as $p) {
        if ($p['id'] === $id) { $_SESSION['project'] = $id; json_out(['ok' => true]); }
    }
    fail('Projekt nenalezen.', 404);
}

// ID složky z odkazu na Disk (…/folders/ID nebo ?id=ID) nebo samotné ID.
function drive_folder_id_from(string $s): ?string
{
    $s = trim($s);
    if (preg_match('~/folders/([A-Za-z0-9_-]{10,})~', $s, $m) || preg_match('~[?&]id=([A-Za-z0-9_-]{10,})~', $s, $m)) return $m[1];
    return preg_match('~^[A-Za-z0-9_-]{10,}$~', $s) ? $s : null;
}

function slugify(string $s): string
{
    $s = strtolower(trim(preg_replace('~[^A-Za-z0-9]+~', '-', iconv('UTF-8', 'ASCII//TRANSLIT', $s) ?: $s), '-'));
    return substr($s ?: 'projekt', 0, 40);
}

function projects_create(): void
{
    require_app_admin();
    $b = body();
    $name = trim((string)($b['name'] ?? ''));
    if (mb_strlen($name) < 2 || mb_strlen($name) > 80) fail('Název projektu musí mít 2–80 znaků.');
    $folder = drive_folder_id_from((string)($b['drive_folder'] ?? ''));
    if (($b['drive_folder'] ?? '') !== '' && !$folder) fail('Odkaz na složku na Disku nepoznávám. Vlož odkaz ve tvaru drive.google.com/drive/folders/…');
    $time = (string)($b['default_time'] ?? '18:00');
    if (!preg_match('~^([01]\d|2[0-3]):[0-5]\d$~', $time)) fail('Výchozí čas zadej jako HH:MM.');

    $slug = slugify($name);
    $st = db()->prepare('SELECT COUNT(*) FROM brands WHERE slug = ?');
    $st->execute([$slug]);
    if ((int)$st->fetchColumn()) $slug .= '-' . bin2hex(random_bytes(2));

    $settings = ['drive_folders' => $folder ? [$name => $folder] : [], 'langs' => [], 'default_time' => $time];
    db()->prepare('INSERT INTO brands (name, slug, settings) VALUES (?, ?, ?)')->execute([$name, $slug, json_encode($settings, JSON_UNESCAPED_UNICODE)]);
    $id = (int)db()->lastInsertId();
    db()->prepare("INSERT INTO project_members (brand_id, user_id, role) VALUES (?, ?, 'admin')")->execute([$id, current_user()['id']]);
    $_SESSION['project'] = $id;
    log_event('info', 'project.create', 'Nový projekt: ' . $name);
    json_out(['ok' => true, 'id' => $id]);
}

function projects_update(): void
{
    require_role('admin');
    $p = current_project();
    $b = body();
    $s = $p['settings'];
    if (isset($b['name'])) {
        $name = trim((string)$b['name']);
        if (mb_strlen($name) < 2 || mb_strlen($name) > 80) fail('Název projektu musí mít 2–80 znaků.');
        db()->prepare('UPDATE brands SET name = ? WHERE id = ?')->execute([$name, $p['id']]);
    }
    if (isset($b['drive_folder'])) {
        $folder = drive_folder_id_from((string)$b['drive_folder']);
        if (!$folder) fail('Odkaz na složku na Disku nepoznávám.');
        $label = trim((string)($b['folder_label'] ?? '')) ?: ($b['name'] ?? $p['name']);
        $s['drive_folders'] = [$label => $folder] + (array)($s['drive_folders'] ?? []);
    }
    if (isset($b['default_time'])) {
        if (!preg_match('~^([01]\d|2[0-3]):[0-5]\d$~', (string)$b['default_time'])) fail('Výchozí čas zadej jako HH:MM.');
        $s['default_time'] = $b['default_time'];
    }
    project_set($p['id'], $s);
    json_out(['ok' => true]);
}
