<?php
/**
 * SrmaLingua – Dětské profily (účty dětí pod rodičem, přihlášení PINem)
 *
 * GET  kids.php?action=list                       děti přihlášeného rodiče
 * POST kids.php?action=add     {name, pin, grade, consentAdult, password}
 * POST kids.php?action=update  {kidId, name?, pin?, grade?}
 * POST kids.php?action=delete  {kidId, password}
 * POST kids.php?action=switch  {kidId}            rodič se přepne do profilu dítěte
 * POST kids.php?action=back    {password}         dítě → zpět na rodiče (heslo rodiče)
 * GET  kids.php?action=classes&kidId=…           školní třídy dítěte (jen vlastní děti)
 * POST kids.php?action=leave_class {kidId, classId} rodič odebere dítě ze třídy
 * POST kids.php?action=login   {email, pin}       dítě se přihlásí e-mailem rodiče a PINem (bez seznamu dětí)
 */

declare(strict_types=1);

require __DIR__ . '/db.php';

const SRMA_KIDS_MAX = 5;

$action = (string)($_GET['action'] ?? 'list');
$db = srma_db();
srma_ensure_parent_column($db);
$isPost = ($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST';
$in = $isPost ? srma_input(4000) : [];

function srma_kid_pin_ok($pin): bool {
    return is_string($pin) && preg_match('/^\d{4}$/', $pin) === 1;
}

/** Rodič přihlášený ve vlastní relaci (ne dítě, ne přepnutý Admin) */
function srma_kids_parent(): array {
    $me = srma_require_user();
    srma_forbid_child($me);
    if (!empty($_SESSION['imp'])) {
        srma_fail('Tohle teď nejde.', 403);
    }
    return $me;
}

function srma_kids_of(PDO $db, int $parentId): array {
    $st = $db->prepare('SELECT * FROM users WHERE parent_id = ? AND role = ? ORDER BY id');
    $st->execute([$parentId, 'Dítě']);
    return $st->fetchAll();
}

function srma_kid_own(PDO $db, int $parentId, $kidId): array {
    $st = $db->prepare('SELECT * FROM users WHERE id = ? AND parent_id = ? AND role = ?');
    $st->execute([(int)$kidId, $parentId, 'Dítě']);
    $row = $st->fetch();
    if (!$row) {
        srma_fail('Profil nenalezen.', 404);
    }
    return $row;
}

/** PIN nesmí mít žádný sourozenec (kromě $exceptId) */
function srma_kid_pin_taken(array $kids, string $pin, int $exceptId = 0): bool {
    foreach ($kids as $k) {
        if ((int)$k['id'] !== $exceptId && password_verify($pin, (string)$k['password_hash'])) {
            return true;
        }
    }
    return false;
}

function srma_kid_name_check($name): string {
    $name = is_string($name) ? trim($name) : '';
    $len = mb_strlen($name);
    if ($len < 1 || $len > 20) {
        srma_fail('Jméno musí mít 1 až 20 znaků.');
    }
    if (preg_match('/[@<>]/', $name)) {
        srma_fail('Jméno nesmí obsahovat znaky @, < a >.');
    }
    $problem = srma_name_problem($name);
    if ($problem !== null) {
        srma_fail($problem, 422);
    }
    return $name;
}

function srma_kid_grade_check($grade): string {
    $grade = is_string($grade) ? trim($grade) : '';
    if (mb_strlen($grade) > 20 || preg_match('/[<>]/', $grade)) {
        srma_fail('Ročník může mít nejvýš 20 znaků.');
    }
    return $grade;
}

function srma_parent_password_check(array $parent, $password): void {
    if (!is_string($password) || $password === '' || !password_verify($password, (string)$parent['password_hash'])) {
        usleep(400000);
        srma_fail('Heslo nesedí.', 403);
    }
}

if ($action === 'list' && !$isPost) {
    $parent = srma_kids_parent();
    $out = [];
    foreach (srma_kids_of($db, (int)$parent['id']) as $k) {
        $d = json_decode((string)$k['data'], true);
        $d = is_array($d) ? $d : [];
        $row = ['id' => (int)$k['id'], 'name' => (string)($d['kidName'] ?? ''), 'grade' => (string)($d['kidGrade'] ?? ''), 'avatar' => $d['kidAvatar'] ?? null];
        // přehled pro rodiče: hvězdičky, nálepky, rozehraná témata (počet lekcí 1–3) a lekce po týdnech
        $kp = is_array($d['kids'] ?? null) ? $d['kids'] : [];
        $topics = [];
        foreach ((is_array($kp['topics'] ?? null) ? $kp['topics'] : []) as $tid => $t) {
            if (is_array($t) && (int)($t['lessons'] ?? 0) > 0) {
                $topics[(string)$tid] = min(3, (int)$t['lessons']);
            }
        }
        $row['stars'] = max(0, (int)($kp['stars'] ?? 0));
        $row['stickers'] = is_array($kp['stickers'] ?? null) ? count($kp['stickers']) : 0;
        $row['topics'] = (object)$topics;
        $row['review'] = is_array($kp['review'] ?? null) ? array_slice(array_map('strval', array_keys($kp['review'])), 0, 30) : [];
        try {
            $row['weeks'] = array_map(fn($w) => ['lessons' => $w['lessons'], 'stars' => $w['stars']], srma_weekly_get($db, (int)$k['id'], 'deti'));
        } catch (Throwable $e) {
            // tabulka týdnů ještě neexistuje
        }
        $out[] = $row;
    }
    srma_json(['ok' => true, 'kids' => $out]);
}

if ($action === 'classes' && !$isPost) {
    $parent = srma_kids_parent();
    $kid = srma_kid_own($db, (int)$parent['id'], $_GET['kidId'] ?? 0);
    $st = $db->prepare('SELECT c.id, c.name, t.username AS teacher FROM school_members m JOIN school_classes c ON c.id = m.class_id
        JOIN users t ON t.id = c.teacher_id WHERE m.user_id = ?');
    $st->execute([(int)$kid['id']]);
    $out = [];
    foreach ($st->fetchAll() as $c) {
        $out[] = ['classId' => (int)$c['id'], 'name' => (string)$c['name'], 'teacher' => (string)$c['teacher']];
    }
    srma_json(['ok' => true, 'classes' => $out]);
}

if (!$isPost) {
    srma_fail('Neznámá akce.', 404);
}

if ($action === 'login') {
    $email = mb_strtolower(mb_substr(trim((string)($in['email'] ?? '')), 0, 190));
    $pin = $in['pin'] ?? '';
    srma_lock($db, 'kid_login_' . md5($email));
    if (srma_recent('kid_login_fail', 'subject', $email, 15) >= 5 || srma_recent('kid_login_fail', 'ip', srma_ip(), 15) >= 20) {
        srma_fail('Příliš mnoho pokusů. Zkus to za chvíli.', 429);
    }
    // denní strop proti pomalému hádání PINu (10 000 možností)
    if (srma_recent('kid_login_fail', 'subject', $email, 1440) >= 15) {
        srma_fail('Příliš mnoho pokusů. Zkus to za chvíli.', 429);
    }
    $kid = null;
    if ($email !== '' && srma_kid_pin_ok($pin)) {
        $st = $db->prepare('SELECT id FROM users WHERE LOWER(email) = ? AND role <> ? LIMIT 1');
        $st->execute([$email, 'Dítě']);
        $pid = (int)$st->fetchColumn();
        $kids = $pid > 0 ? srma_kids_of($db, $pid) : [];
        // vždy přesně 5 ověření (a vždy jeden hash navíc), aby čas neprozradil počet dětí ani existenci e-mailu
        $dummy = password_hash('0000', PASSWORD_DEFAULT);
        for ($i = 0; $i < SRMA_KIDS_MAX; $i++) {
            $k = $kids[$i] ?? null;
            if (password_verify($pin, $k ? (string)$k['password_hash'] : $dummy) && $k && !$kid) {
                $kid = $k;
            }
        }
    }
    if (!$kid) {
        srma_log('kid_login_fail', $email);
        usleep(400000);
        srma_fail('Neplatný e-mail nebo PIN.', 401);
    }
    srma_login_session((int)$kid['id'], (string)$kid['password_hash']);
    $_SESSION['kid_until'] = time() + 8 * 3600;
    unset($_SESSION['parent']);
    srma_log('kid_login_ok', (string)$kid['id']);
    srma_json(['ok' => true, 'user' => srma_user_out($kid)]);
}

if ($action === 'back') {
    $me = srma_require_user();
    // dítě přihlášené PINem nemá v relaci 'parent' – rodič je vždy podle parent_id dítěte
    $parentId = (int)($me['parent_id'] ?? 0);
    $sessionParent = (int)($_SESSION['parent'] ?? 0);
    if ($me['role'] !== 'Dítě' || $parentId <= 0 || ($sessionParent > 0 && $sessionParent !== $parentId)) {
        srma_fail('Tohle teď nejde.', 400);
    }
    if (srma_recent('kid_back_fail', 'subject', (string)$parentId, 15) >= 5 || srma_recent('kid_back_fail', 'ip', srma_ip(), 15) >= 20) {
        srma_fail('Příliš mnoho pokusů. Zkus to prosím za chvíli.', 429);
    }
    $st = $db->prepare('SELECT * FROM users WHERE id = ? AND role <> ?');
    $st->execute([$parentId, 'Dítě']);
    $parent = $st->fetch();
    if (!$parent) {
        srma_fail('Rodič nenalezen.', 404);
    }
    $pw = $in['password'] ?? '';
    if (!is_string($pw) || $pw === '' || !password_verify($pw, (string)$parent['password_hash'])) {
        srma_log('kid_back_fail', (string)$parentId);
        usleep(400000);
        srma_fail('Heslo nesedí.', 403);
    }
    srma_login_session((int)$parent['id'], (string)$parent['password_hash']);
    unset($_SESSION['parent'], $_SESSION['kid_until']);
    srma_json(['ok' => true, 'user' => srma_user_out($parent)]);
}

$parent = srma_kids_parent();
$parentId = (int)$parent['id'];

if ($action === 'add') {
    if (($in['consentAdult'] ?? null) !== true) {
        srma_fail('Je potřeba potvrdit, že jsi dospělá osoba a rodič nebo zákonný zástupce.');
    }
    srma_parent_password_check($parent, $in['password'] ?? '');
    $name = srma_kid_name_check($in['name'] ?? '');
    $grade = srma_kid_grade_check($in['grade'] ?? '');
    $pin = $in['pin'] ?? '';
    if (!srma_kid_pin_ok($pin)) {
        srma_fail('PIN musí mít přesně 4 číslice.');
    }
    srma_lock($db, 'kids_' . $parentId);
    $kids = srma_kids_of($db, $parentId);
    if (count($kids) >= SRMA_KIDS_MAX) {
        srma_fail('Dětských profilů může být nejvýš ' . SRMA_KIDS_MAX . '.');
    }
    if (srma_kid_pin_taken($kids, $pin)) {
        srma_fail('Tenhle PIN už používá jiný profil. Zvol jiný.');
    }
    srma_ensure_role_column($db);
    $used = array_column($kids, 'username');
    $n = 1;
    $data = ['kidName' => $name, 'kidGrade' => $grade, 'consentAt' => date('c'), 'consentAdult' => true, 'leaderboardPublic' => false, 'reminderEmail' => false, 'tourDone' => true];
    $id = 0;
    for ($try = 0; $try < 20 && $id === 0; $try++, $n++) {
        while (in_array('dite_' . $parentId . '_' . $n, $used, true)) {
            $n++;
        }
        $email = 'dite-' . bin2hex(random_bytes(8)) . '@deti.invalid';
        try {
            $db->prepare('INSERT INTO users (username, email, password_hash, role, parent_id, data, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
                ->execute(['dite_' . $parentId . '_' . $n, $email, password_hash($pin, PASSWORD_DEFAULT), 'Dítě', $parentId, json_encode($data, JSON_UNESCAPED_UNICODE), srma_now()]);
            $id = (int)$db->lastInsertId();
        } catch (PDOException $e) {
            // kolize jména (souběžné přidání) – zkusí se další volné číslo
            error_log('kids add: ' . $e->getMessage());
        }
    }
    if ($id === 0) {
        srma_fail('Profil se nepodařilo založit. Zkus to prosím znovu.', 500);
    }
    srma_log('kid_add', (string)$id, (string)$parentId);
    srma_json(['ok' => true, 'kid' => ['id' => $id, 'name' => $name, 'grade' => $grade, 'avatar' => null]]);
}

if ($action === 'update') {
    $kid = srma_kid_own($db, $parentId, $in['kidId'] ?? 0);
    $data = json_decode((string)$kid['data'], true);
    $data = is_array($data) ? $data : [];
    if (array_key_exists('name', $in)) {
        $data['kidName'] = srma_kid_name_check($in['name']);
    }
    if (array_key_exists('grade', $in)) {
        $data['kidGrade'] = srma_kid_grade_check($in['grade']);
    }
    $hash = (string)$kid['password_hash'];
    if (array_key_exists('pin', $in)) {
        if (!srma_kid_pin_ok($in['pin'])) {
            srma_fail('PIN musí mít přesně 4 číslice.');
        }
        if (srma_kid_pin_taken(srma_kids_of($db, $parentId), $in['pin'], (int)$kid['id'])) {
            srma_fail('Tenhle PIN už používá jiný profil. Zvol jiný.');
        }
        $hash = password_hash($in['pin'], PASSWORD_DEFAULT);
    }
    $db->prepare('UPDATE users SET data = ?, password_hash = ? WHERE id = ?')
        ->execute([json_encode($data, JSON_UNESCAPED_UNICODE), $hash, (int)$kid['id']]);
    srma_json(['ok' => true]);
}

if ($action === 'delete') {
    srma_parent_password_check($parent, $in['password'] ?? '');
    $kid = srma_kid_own($db, $parentId, $in['kidId'] ?? 0);
    $db->prepare('DELETE FROM users WHERE id = ? AND parent_id = ?')->execute([(int)$kid['id'], $parentId]);
    srma_school_cleanup($db, (int)$kid['id']);
    try {
        $db->prepare('DELETE FROM friendships WHERE user_a = ? OR user_b = ?')->execute([(int)$kid['id'], (int)$kid['id']]);
    } catch (Throwable $e) {
        // tabulka přátelství ještě neexistuje
    }
    srma_log('kid_delete', (string)$kid['id'], (string)$parentId);
    srma_json(['ok' => true]);
}

if ($action === 'leave_class') {
    $kid = srma_kid_own($db, $parentId, $in['kidId'] ?? 0);
    $db->prepare('DELETE FROM school_members WHERE user_id = ? AND class_id = ?')->execute([(int)$kid['id'], (int)($in['classId'] ?? 0)]);
    srma_log('kid_class_leave', (string)$kid['id'], (string)$parentId);
    srma_json(['ok' => true]);
}

if ($action === 'switch') {
    $kid = srma_kid_own($db, $parentId, $in['kidId'] ?? 0);
    srma_login_session((int)$kid['id'], (string)$kid['password_hash']);
    unset($_SESSION['kid_until']);
    $_SESSION['parent'] = $parentId;
    srma_json(['ok' => true, 'user' => srma_user_out($kid)]);
}

srma_fail('Neznámá akce.', 404);
