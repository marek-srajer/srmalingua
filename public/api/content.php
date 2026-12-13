<?php
/**
 * SrmaLingua – Sdílený obsah (lekce, úpravy slovíček, novinky)
 * GET  content.php                         {lessons, vocab, changelog} – null = výchozí obsah z aplikace
 * POST content.php  {name, value}          uložení (podle oprávnění role), předchozí verze jde do historie
 * GET  content.php?action=history&name=…   (Admin) posledních 30 verzí
 * POST content.php?action=restore  {id}    (Admin) vrátí vybranou verzi
 * GET  content.php?action=checks&lang=de   (Korektor/Editor/Admin) ověřené věty {ex_id: {txt, by, at}}
 * POST content.php?action=check {lang, ex, txt, on}  označí / zruší „Ověřeno“ (txt = věta v době ověření; změnou věty ověření propadne)
 */

require __DIR__ . '/db.php';

const SRMA_CONTENT_PERMS = [
    'lessons' => 'edit_lessons',
    'vocab' => 'edit_vocab',
    'changelog' => 'publish_news',
];
const SRMA_HISTORY_KEEP = 30;

$db = srma_db();
$action = (string)($_GET['action'] ?? '');

function srma_content_name_ok(string $name): bool {
    return isset(SRMA_CONTENT_PERMS[$name]) || preg_match('/^(lessons|vocab)_[a-z]{2}$/', $name) === 1;
}

function srma_checks_table(PDO $db): void {
    $db->exec('CREATE TABLE IF NOT EXISTS content_checks (lang VARCHAR(2) NOT NULL, ex_id VARCHAR(60) NOT NULL, txt VARCHAR(800) NOT NULL,
        user_id INT NOT NULL, checked_at DATETIME NOT NULL, PRIMARY KEY (lang, ex_id))');
}

function srma_history_table(PDO $db): void {
    $db->exec("CREATE TABLE IF NOT EXISTS content_history (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(40) NOT NULL,
        value MEDIUMTEXT NOT NULL,
        user_id INT UNSIGNED NULL,
        created_at DATETIME NOT NULL,
        KEY name_id (name, id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci");
}

/** Uloží současnou verzi do historie (před přepsáním) a starší než 30 verzí smaže */
function srma_history_push(PDO $db, string $name, int $userId): void {
    srma_history_table($db);
    $stmt = $db->prepare('SELECT value FROM app_content WHERE name = ?');
    $stmt->execute([$name]);
    $cur = $stmt->fetchColumn();
    if ($cur === false) {
        return; // dosud výchozí obsah z aplikace – není co zálohovat
    }
    $db->prepare('INSERT INTO content_history (name, value, user_id, created_at) VALUES (?, ?, ?, NOW())')
        ->execute([$name, (string)$cur, $userId]);
    $stmt = $db->prepare('SELECT id FROM content_history WHERE name = ? ORDER BY id DESC LIMIT 1 OFFSET ' . SRMA_HISTORY_KEEP);
    $stmt->execute([$name]);
    $cut = (int)$stmt->fetchColumn();
    if ($cut > 0) {
        $db->prepare('DELETE FROM content_history WHERE name = ? AND id <= ?')->execute([$name, $cut]);
    }
}

/** Kontrola tvaru dat – poškozený obsah by aplikaci rozbil všem uživatelům */
function srma_content_valid(string $base, $value): bool {
    $str = function ($v, int $max): bool {
        return is_string($v) && mb_strlen($v) <= $max;
    };
    if ($base === 'lessons') {
        if (!is_array($value) || !array_is_list($value) || count($value) > 500) {
            return false;
        }
        foreach ($value as $l) {
            if (!is_array($l) || !$str($l['id'] ?? null, 60) || !$str($l['sectionId'] ?? null, 40) || !$str($l['title'] ?? null, 200)
                || !is_array($l['exercises'] ?? null) || !array_is_list($l['exercises']) || count($l['exercises']) > 200) {
                return false;
            }
            foreach ($l['exercises'] as $ex) {
                if (!is_array($ex) || !$str($ex['id'] ?? null, 80) || !$str($ex['czechPrompt'] ?? null, 600)
                    || !is_array($ex['correctGerman'] ?? null) || !is_array($ex['tiles'] ?? null)) {
                    return false;
                }
                foreach ($ex['correctGerman'] as $w) {
                    if (!$str($w, 120)) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
    if ($base === 'vocab') {
        if (!is_array($value) || count($value) > 5000) {
            return false;
        }
        // pořadí slova => upravená pole (texty nebo čísla)
        foreach ($value as $rank => $w) {
            if (!is_int($rank) || !is_array($w) || count($w) > 20) {
                return false;
            }
            foreach ($w as $f) {
                if (!(is_int($f) || is_bool($f) || $f === null || $str($f, 600))) {
                    return false;
                }
            }
        }
        return true;
    }
    if ($base === 'changelog') {
        if (!is_array($value) || !array_is_list($value) || count($value) > 300) {
            return false;
        }
        foreach ($value as $c) {
            if (!is_array($c) || !$str($c['id'] ?? null, 40) || !$str($c['title'] ?? null, 300) || !is_array($c['highlights'] ?? [])) {
                return false;
            }
        }
        return true;
    }
    return false;
}

function srma_lesson_ids($value): array {
    $ids = [];
    foreach ((array)$value as $l) {
        if (is_array($l) && isset($l['id'])) {
            $ids[] = (string)$l['id'];
        }
    }
    sort($ids);
    return $ids;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET' && $action === '') {
    $out = ['lessons' => null, 'vocab' => null, 'changelog' => null];
    foreach ($db->query('SELECT name, value FROM app_content')->fetchAll() as $row) {
        // lessons / vocab bez přípony = němčina, lessons_en / vocab_en = další jazyky
        if (array_key_exists($row['name'], $out) || preg_match('/^(lessons|vocab)_[a-z]{2}$/', $row['name'])) {
            $out[$row['name']] = json_decode($row['value'], true);
        }
    }
    srma_json(['ok' => true] + $out);
}

$me = srma_require_user();

// Korektury: „Ověřeno“ u věty (přehled je na provoz.srma.cz)
if ($action === 'checks' || $action === 'check') {
    if (!srma_can($me['role'], 'edit_lessons')) {
        srma_fail('Nemáš oprávnění.', 403);
    }
    srma_require_team_agreement($me);
    srma_checks_table($db);
    if ($action === 'checks') {
        $lang = (string)($_GET['lang'] ?? '');
        if (!preg_match('/^[a-z]{2}$/', $lang)) {
            srma_fail('Neznámý jazyk.');
        }
        $st = $db->prepare('SELECT c.ex_id, c.txt, c.checked_at, u.username FROM content_checks c LEFT JOIN users u ON u.id = c.user_id WHERE c.lang = ?');
        $st->execute([$lang]);
        $out = [];
        foreach ($st->fetchAll() as $r) {
            $out[$r['ex_id']] = ['txt' => $r['txt'], 'by' => (string)($r['username'] ?? ''), 'at' => $r['checked_at']];
        }
        srma_json(['ok' => true, 'checks' => (object)$out]);
    }
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        srma_fail('Použij POST.', 405);
    }
    $in = srma_input();
    $lang = (string)($in['lang'] ?? '');
    $ex = (string)($in['ex'] ?? '');
    $txt = (string)($in['txt'] ?? '');
    if (!preg_match('/^[a-z]{2}$/', $lang) || !preg_match('/^[A-Za-z0-9_\-]{1,60}$/', $ex) || $txt === '' || mb_strlen($txt) > 800) {
        srma_fail('Neplatný požadavek.');
    }
    if (!empty($in['on'])) {
        $db->prepare('REPLACE INTO content_checks (lang, ex_id, txt, user_id, checked_at) VALUES (?, ?, ?, ?, ?)')->execute([$lang, $ex, $txt, (int)$me['id'], srma_now()]);
    } else {
        $db->prepare('DELETE FROM content_checks WHERE lang = ? AND ex_id = ?')->execute([$lang, $ex]);
    }
    srma_json(['ok' => true]);
}

if ($action === 'history' || $action === 'restore') {
    if ($me['role'] !== 'Admin') {
        srma_fail('Nemáš oprávnění.', 403);
    }
    srma_history_table($db);
    if ($action === 'history') {
        $name = (string)($_GET['name'] ?? '');
        if (!srma_content_name_ok($name)) {
            srma_fail('Neznámý obsah.');
        }
        $stmt = $db->prepare('SELECT h.id, h.created_at, LENGTH(h.value) AS size, u.username FROM content_history h LEFT JOIN users u ON u.id = h.user_id WHERE h.name = ? ORDER BY h.id DESC');
        $stmt->execute([$name]);
        srma_json(['ok' => true, 'versions' => $stmt->fetchAll()]);
    }
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        srma_fail('Použij POST.', 405);
    }
    $in = srma_input();
    $stmt = $db->prepare('SELECT name, value FROM content_history WHERE id = ?');
    $stmt->execute([(int)($in['id'] ?? 0)]);
    $ver = $stmt->fetch();
    if (!$ver) {
        srma_fail('Verze nenalezena.', 404);
    }
    srma_history_push($db, (string)$ver['name'], (int)$me['id']);
    $db->prepare('INSERT INTO app_content (name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)')
        ->execute([$ver['name'], $ver['value']]);
    srma_log('content_restore', 'u' . $me['id'], $ver['name'] . ' #' . (int)($in['id'] ?? 0));
    srma_json(['ok' => true]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    srma_fail('Použij POST.', 405);
}
$in = srma_input();
$name = (string)($in['name'] ?? '');
if (!srma_content_name_ok($name)) {
    srma_fail('Neznámý obsah.');
}
$base = explode('_', $name)[0];
if (!srma_can($me['role'], SRMA_CONTENT_PERMS[$base])) {
    srma_fail('Nemáš oprávnění.', 403);
}
srma_require_team_agreement($me);
if (!array_key_exists('value', $in) || !is_array($in['value']) || !srma_content_valid($base, $in['value'])) {
    srma_fail('Data mají neplatný tvar, nic se neuložilo.');
}
// Korektor smí opravovat věty, ale ne zakládat ani mazat celé úrovně
if ($base === 'lessons' && !srma_can($me['role'], 'create_lessons')) {
    $stmt = $db->prepare('SELECT value FROM app_content WHERE name = ?');
    $stmt->execute([$name]);
    $cur = $stmt->fetchColumn();
    // bez uložené verze nemá server s čím porovnat (neúplný seznam by přepsal kurz) – první uložení jen Editor/Admin
    if ($cur === false) {
        srma_fail('Kurz ještě nikdo z Editorů neuložil – první uložení musí udělat Editor nebo Admin.', 403);
    }
    if (srma_lesson_ids(json_decode((string)$cur, true)) !== srma_lesson_ids($in['value'])) {
        srma_fail('Zakládat a mazat úrovně může jen Editor nebo Admin.', 403);
    }
}
srma_history_push($db, $name, (int)$me['id']);
$stmt = $db->prepare('INSERT INTO app_content (name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)');
$stmt->execute([$name, json_encode($in['value'], JSON_UNESCAPED_UNICODE)]);
srma_log('content_save', 'u' . $me['id'], $name);
srma_json(['ok' => true]);
