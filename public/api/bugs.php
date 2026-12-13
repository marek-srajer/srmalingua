<?php
/**
 * SrmaLingua – Hlášení chyb
 * GET  bugs.php                     seznam (Helfer, Editor, Admin)
 * POST bugs.php?action=create       {reporterEmail, reporterName, category, description, screenshotDataUrl}
 * POST bugs.php?action=comment      {id, text}      (Helfer, Editor, Admin)
 * POST bugs.php?action=resolve      {id}            (Admin)
 * POST bugs.php?action=reject       {id, reason}    zamítnutí s důvodem (Helfer, Editor, Admin)
 * POST bugs.php?action=delete       {id}            Admin: smazání natrvalo; Helfer/Editor: skrytí jen pro sebe
 */

require __DIR__ . '/db.php';

$db = srma_db();
$action = $_GET['action'] ?? 'list';

// Nové sloupce (důvod zamítnutí, skrytí u člena týmu) se doplní samy
function srma_bug_columns(PDO $db): void {
    $cols = array_column($db->query('SHOW COLUMNS FROM bug_reports')->fetchAll(), 'Field');
    if (!in_array('reject_reason', $cols, true)) {
        $db->exec('ALTER TABLE bug_reports ADD COLUMN reject_reason VARCHAR(300) NULL');
    }
    if (!in_array('hidden_for', $cols, true)) {
        $db->exec('ALTER TABLE bug_reports ADD COLUMN hidden_for TEXT NULL');
    }
}
srma_bug_columns($db);

function srma_bug_hidden(array $r): array {
    $h = json_decode((string)($r['hidden_for'] ?? ''), true);
    return is_array($h) ? $h : [];
}

function srma_bug_out(array $r): array {
    $comments = json_decode((string)$r['comments'], true);
    return [
        'id' => 'b' . $r['id'],
        'reporterEmail' => $r['reporter_email'],
        'reporterName' => $r['reporter_name'],
        'category' => $r['category'],
        'description' => $r['description'],
        // snímek se načítá zvlášť (action=shot), aby seznam nenačítal megabajty obrázků najednou
        'screenshotDataUrl' => !empty($r['screenshot']) || !empty($r['has_shot']) ? './api/bugs.php?action=shot&id=' . (int)$r['id'] : null,
        'status' => $r['status'],
        'createdAt' => date('j. n. Y H:i:s', strtotime((string)$r['created_at'])),
        'resolvedAt' => $r['resolved_at'] ? date('j. n. Y H:i:s', strtotime((string)$r['resolved_at'])) : null,
        'comments' => is_array($comments) ? $comments : [],
        'rejectReason' => $r['reject_reason'] ?? null,
        'hiddenBy' => array_values(array_map(fn($h) => (string)($h['name'] ?? ''), srma_bug_hidden($r))),
    ];
}

function srma_bug_id($clientId): int {
    return (int)ltrim((string)$clientId, 'b');
}

if ($action === 'list') {
    $me = srma_require_user();
    if (!srma_can($me['role'], 'view_bugs')) {
        srma_fail('Nemáš oprávnění.', 403);
    }
    srma_require_team_agreement($me);
    // vyřešená hlášení se po 2 letech mažou (lhůta uvedená v Zásadách ochrany osobních údajů)
    $db->exec("DELETE FROM bug_reports WHERE resolved_at IS NOT NULL AND resolved_at < NOW() - INTERVAL 2 YEAR");
    $rows = $db->query('SELECT id, user_id, reporter_email, reporter_name, category, description, status, created_at, resolved_at, comments, reject_reason, hidden_for, (screenshot IS NOT NULL) AS has_shot FROM bug_reports ORDER BY id DESC')->fetchAll();
    if ($me['role'] !== 'Admin') {
        // hlášení, která si člen týmu „smazal“, vidí dál jen Admin
        $uid = 'u' . $me['id'];
        $rows = array_values(array_filter($rows, fn($r) => !in_array($uid, array_column(srma_bug_hidden($r), 'id'), true)));
    }
    $out = array_map('srma_bug_out', $rows);
    if ($me['role'] !== 'Admin') {
        // e-mail nahlašovatele je osobní údaj – vidí ho jen Admin (odpovídá z danke@srma.cz)
        $out = array_map(function ($b) {
            $b['reporterEmail'] = $b['reporterEmail'] !== '' ? 'skryto' : '';
            return $b;
        }, $out);
    }
    srma_json(['ok' => true, 'bugs' => $out]);
}

if ($action === 'shot') {
    $me = srma_require_user();
    if (!srma_can($me['role'], 'view_bugs')) {
        srma_fail('Nemáš oprávnění.', 403);
    }
    srma_require_team_agreement($me);
    $st = $db->prepare('SELECT screenshot FROM bug_reports WHERE id = ?');
    $st->execute([(int)($_GET['id'] ?? 0)]);
    if (!preg_match('#^data:(image/(?:png|jpeg|webp));base64,(.+)$#s', (string)$st->fetchColumn(), $m)) {
        srma_fail('Snímek nenalezen.', 404);
    }
    header('Content-Type: ' . $m[1]);
    header('Cache-Control: private, max-age=3600');
    echo base64_decode($m[2]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    srma_fail('Použij POST.', 405);
}
$in = srma_input();

if ($action === 'create') {
    $me = srma_current_user();
    if ($me) {
        srma_forbid_child($me);
    }
    $desc = trim((string)($in['description'] ?? ''));
    if ($desc === '' || mb_strlen($desc) > 5000) {
        srma_fail('Popiš prosím chybu (nejvýš 5000 znaků).');
    }
    if ($me) {
        // přihlášený: e-mail a jméno bereme z účtu, klient je zadávat nemusí
        $email = (string)$me['email'];
        $name = (string)$me['username'];
        if (srma_recent('bug_create', 'subject', 'u' . $me['id'], 60) >= 10 || srma_recent('bug_create', 'subject', 'u' . $me['id'], 1440) >= 20) {
            srma_fail('Odeslal(a) jsi příliš mnoho hlášení. Zkus to prosím později.', 429);
        }
    } else {
        // host: e-mail je nepovinný; přísné limity proti spamu
        $email = trim((string)($in['reporterEmail'] ?? ''));
        if ($email !== '' && (mb_strlen($email) > 190 || !filter_var($email, FILTER_VALIDATE_EMAIL))) {
            srma_fail('Zadaný e-mail není platný. Můžeš ho také nechat prázdný.');
        }
        $name = mb_substr(trim((string)($in['reporterName'] ?? '')), 0, 120) ?: 'Host';
        if (srma_recent('bug_create_anon', 'ip', srma_ip(), 60) >= 3
            || srma_recent('bug_create_anon', 'ip', srma_ip(), 1440) >= 10
            || srma_recent('bug_create_anon', 'subject', 'anon', 1440) >= 30) {
            srma_log('bug_limit', 'anon');
            srma_fail('Bez přihlášení lze poslat jen několik hlášení. Zkus to prosím později, nebo se přihlas.', 429);
        }
    }
    // Snímek obrazovky: jen PNG/JPEG/WebP v base64, nejvýš cca 3 MB
    $shot = (string)($in['screenshotDataUrl'] ?? '');
    if ($shot !== '' && (strlen($shot) > 4000000 || !preg_match('#^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$#', $shot))) {
        $shot = '';
    }
    $me = srma_current_user();
    $stmt = $db->prepare('INSERT INTO bug_reports (user_id, reporter_email, reporter_name, category, description, screenshot, comments) VALUES (?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([
        $me ? $me['id'] : null,
        $email,
        $name,
        mb_substr((string)($in['category'] ?? ''), 0, 80),
        $desc,
        $shot ?: null,
        '[]',
    ]);
    $newId = (int)$db->lastInsertId();
    if ($me) {
        srma_log('bug_create', 'u' . $me['id'], 'b' . $newId);
    } else {
        srma_log('bug_create_anon', 'anon', 'b' . $newId);
    }
    // potvrzovací e-mail (send-mail.php, typ bug_submitted) smí odejít jen jednou a jen k tomuto hlášení
    $_SESSION['bug_mail_pending'] = $newId;
    $stmt = $db->prepare('SELECT * FROM bug_reports WHERE id = ?');
    $stmt->execute([$newId]);
    $row = $stmt->fetch();
    srma_json(['ok' => true, 'bug' => srma_bug_out($row)]);
}

$me = srma_require_user();
$id = srma_bug_id($in['id'] ?? '');

if ($action === 'comment') {
    if (!srma_can($me['role'], 'comment_bugs')) {
        srma_fail('Nemáš oprávnění.', 403);
    }
    srma_require_team_agreement($me);
    $text = trim((string)($in['text'] ?? ''));
    if ($text === '' || mb_strlen($text) > 3000) {
        srma_fail('Komentář je prázdný nebo příliš dlouhý (max. 3000 znaků).');
    }
    $db->beginTransaction();
    $stmt = $db->prepare('SELECT comments FROM bug_reports WHERE id = ? FOR UPDATE');
    $stmt->execute([$id]);
    $comments = json_decode((string)$stmt->fetchColumn(), true) ?: [];
    $comment = [
        'id' => 'comm-' . time() . '-' . random_int(100, 999),
        'authorName' => $me['username'],
        'authorRole' => $me['role'],
        'text' => $text,
        'createdAt' => date('j. n. Y H:i:s'),
    ];
    $comments[] = $comment;
    $db->prepare('UPDATE bug_reports SET comments = ? WHERE id = ?')->execute([json_encode($comments, JSON_UNESCAPED_UNICODE), $id]);
    $db->commit();
    srma_json(['ok' => true, 'comment' => $comment]);
}

if ($action === 'resolve') {
    if (!srma_can($me['role'], 'resolve_bugs')) {
        srma_fail('Nemáš oprávnění.', 403);
    }
    $db->prepare("UPDATE bug_reports SET status = 'Vyřešeno', resolved_at = NOW() WHERE id = ?")->execute([$id]);
    srma_json(['ok' => true]);
}

if ($action === 'reject') {
    if (!srma_can($me['role'], 'reject_bugs')) {
        srma_fail('Nemáš oprávnění.', 403);
    }
    srma_require_team_agreement($me);
    $reason = trim(preg_replace('/[\x00-\x09\x0B-\x1F\x7F]/u', '', (string)($in['reason'] ?? '')));
    if (mb_strlen($reason) < 3 || mb_strlen($reason) > 300) {
        srma_fail('Napiš prosím důvod zamítnutí (3–300 znaků).');
    }
    $stmt = $db->prepare('SELECT reporter_email FROM bug_reports WHERE id = ?');
    $stmt->execute([$id]);
    $email = $stmt->fetchColumn();
    if ($email === false) {
        srma_fail('Hlášení neexistuje.', 404);
    }
    $db->prepare("UPDATE bug_reports SET status = 'Zamítnuto', reject_reason = ?, resolved_at = NOW() WHERE id = ?")->execute([$reason, $id]);
    srma_log('bug_reject', 'u' . $me['id'], 'b' . $id);
    // e-mail nálezci (send-mail.php, typ bug_rejected) smí odejít jen jednou a jen k tomuto hlášení
    $_SESSION['bug_reject_mail'] = $id;
    srma_json(['ok' => true, 'canMail' => (string)$email !== '']);
}

if ($action === 'delete') {
    if ($me['role'] === 'Admin') {
        $db->prepare('DELETE FROM bug_reports WHERE id = ?')->execute([$id]);
        srma_log('bug_delete', 'u' . $me['id'], 'b' . $id);
        srma_json(['ok' => true, 'permanent' => true]);
    }
    if (!srma_can($me['role'], 'reject_bugs')) {
        srma_fail('Nemáš oprávnění.', 403);
    }
    srma_require_team_agreement($me);
    $db->beginTransaction();
    $stmt = $db->prepare('SELECT hidden_for FROM bug_reports WHERE id = ? FOR UPDATE');
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    if (!$row) {
        $db->rollBack();
        srma_fail('Hlášení neexistuje.', 404);
    }
    $hidden = srma_bug_hidden($row);
    if (!in_array('u' . $me['id'], array_column($hidden, 'id'), true)) {
        $hidden[] = ['id' => 'u' . $me['id'], 'name' => $me['username'] . ' (' . $me['role'] . ')'];
    }
    $db->prepare('UPDATE bug_reports SET hidden_for = ? WHERE id = ?')->execute([json_encode($hidden, JSON_UNESCAPED_UNICODE), $id]);
    $db->commit();
    srma_json(['ok' => true, 'permanent' => false]);
}

srma_fail('Neznámá akce.', 404);
