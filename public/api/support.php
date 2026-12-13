<?php
/**
 * SrmaLingua – Dobrovolná podpora projektu a Síň slávy
 * GET  support.php                       veřejné: nastavení platby, cíl, schválení podporovatelé
 * POST support.php?action=submit         {displayName, amount, message, hideAmount, email (jen host), consent}
 * GET  support.php?action=admin_list     všechny záznamy (Admin)
 * POST support.php?action=save           {id?, displayName, email, amount, tier, message, hideAmount, sponsoredLevelId, status} (Admin)
 * POST support.php?action=approve        {id}  schválení + Patron + děkovný e-mail přes send-mail.php (Admin)
 * POST support.php?action=delete         {id}  (Admin)
 * POST support.php?action=settings       {accountNumber, iban, holder, bank, goalTitle, goalTarget, goalExtra, qrDataUrl} (Admin)
 */

require __DIR__ . '/db.php';

$db = srma_db();
srma_support_table($db);
$action = $_GET['action'] ?? 'public';

const SRMA_SUPPORT_DEFAULTS = [
    'accountNumber' => '123456789/0100',
    'iban' => 'CZ00 0000 0000 0000 0000 0000',
    'holder' => 'Marek Šrajer',
    'bank' => 'Example Bank',
    'goalTitle' => 'Pokrytí provozu a další rozvoj aplikace',
    'goalTarget' => 3000,
    'goalExtra' => 0,
    'qrDataUrl' => null,
    'enabled' => false,
];
const SRMA_TIERS = ['kaffee', 'brezel', 'ehren'];

function srma_support_settings(PDO $db): array {
    $stmt = $db->prepare('SELECT value FROM app_content WHERE name = ?');
    $stmt->execute(['support_settings']);
    $saved = json_decode((string)$stmt->fetchColumn(), true);
    return array_merge(SRMA_SUPPORT_DEFAULTS, is_array($saved) ? array_intersect_key($saved, SRMA_SUPPORT_DEFAULTS) : []);
}

function srma_tier_for(int $amount): string {
    return $amount >= 500 ? 'ehren' : ($amount >= 250 ? 'brezel' : 'kaffee');
}

function srma_support_out(array $r, bool $admin): array {
    $out = [
        'id' => (int)$r['id'],
        'displayName' => $r['display_name'],
        'tier' => $r['tier'],
        'amount' => ($admin || !(int)$r['hide_amount']) ? (int)$r['amount'] : null,
        'hideAmount' => (bool)$r['hide_amount'],
        'message' => $r['message'],
        'sponsoredLevelId' => '', // jméno u úrovně už není (dar bez protiplnění)
        'date' => date('j. n. Y', strtotime((string)($r['approved_at'] ?: $r['created_at']))),
    ];
    if ($admin) {
        $out += [
            'email' => $r['email'],
            'userId' => $r['user_id'] ? 'u' . $r['user_id'] : null,
            'status' => $r['status'],
            'createdAt' => date('j. n. Y H:i', strtotime((string)$r['created_at'])),
        ];
    }
    return $out;
}

/** Jméno pro Síň slávy: bez HTML znaků a řídicích znaků */
function srma_clean_name(string $s): string {
    $s = trim(preg_replace('/[<>\x00-\x1F\x7F]/u', '', $s));
    return mb_substr($s, 0, 60);
}

function srma_clean_text(string $s, int $max): string {
    $s = trim(preg_replace('/[<>\x00-\x09\x0B-\x1F\x7F]/u', '', $s));
    return mb_substr($s, 0, $max);
}

// ---------------------------------------------------------------------------
// Veřejné údaje (Síň slávy, platební údaje, komunitní cíl)
// ---------------------------------------------------------------------------
if ($action === 'public') {
    $settings = srma_support_settings($db);
    $viewer = srma_current_user();
    if (!$settings['enabled'] && !($viewer && $viewer['role'] === 'Admin')) {
        // Síň slávy je skrytá – navenek nic nezveřejňujeme
        srma_json(['ok' => true, 'settings' => ['enabled' => false], 'collected' => 0, 'wall' => []]);
    }
    $rows = $db->query("SELECT * FROM supporters WHERE status = 'approved' ORDER BY FIELD(tier, 'ehren', 'brezel', 'kaffee'), approved_at DESC, id DESC")->fetchAll();
    $sum = (int)$db->query("SELECT COALESCE(SUM(amount), 0) FROM supporters WHERE status = 'approved'")->fetchColumn();
    srma_json([
        'ok' => true,
        'settings' => $settings,
        'collected' => $sum + (int)$settings['goalExtra'],
        'wall' => array_map(fn($r) => srma_support_out($r, false), $rows),
    ]);
}

// ---------------------------------------------------------------------------
// Uživatel nahlásí odeslaný příspěvek – čeká na schválení
// ---------------------------------------------------------------------------
if ($action === 'submit') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        srma_fail('Použij POST.', 405);
    }
    $in = srma_input(20000);
    $me = srma_current_user();
    if ($me) {
        srma_forbid_child($me);
    }
    if (!srma_support_settings($db)['enabled']) {
        srma_fail('Podpora projektu je teď vypnutá.', 403);
    }
    if (empty($in['consent'])) {
        srma_fail('Potvrď prosím souhlas se zveřejněním v Síni slávy.');
    }
    $name = srma_clean_name((string)($in['displayName'] ?? ''));
    if ($name === '') {
        srma_fail('Vyplň prosím jméno nebo přezdívku.');
    }
    $amount = (int)($in['amount'] ?? 0);
    if ($amount < 1 || $amount > 1000000) {
        srma_fail('Zadej prosím zaslanou částku v Kč.');
    }
    $message = srma_clean_text((string)($in['message'] ?? ''), 200);
    if ($me) {
        $email = (string)$me['email'];
        if (srma_recent('support_submit', 'subject', 'u' . $me['id'], 1440) >= 5) {
            srma_fail('Dnes už jsi odeslal(a) několik oznámení. Zkus to prosím zítra.', 429);
        }
    } else {
        $email = trim((string)($in['email'] ?? ''));
        if ($email !== '' && (mb_strlen($email) > 190 || !filter_var($email, FILTER_VALIDATE_EMAIL))) {
            srma_fail('Zadaný e-mail není platný. Můžeš ho také nechat prázdný.');
        }
        if (srma_recent('support_submit_anon', 'ip', srma_ip(), 60) >= 3
            || srma_recent('support_submit_anon', 'ip', srma_ip(), 1440) >= 10
            || srma_recent('support_submit_anon', 'subject', 'anon', 1440) >= 30) {
            srma_fail('Bez přihlášení lze poslat jen několik oznámení. Zkus to prosím později, nebo se přihlas.', 429);
        }
    }
    $stmt = $db->prepare('INSERT INTO supporters (user_id, display_name, email, amount, tier, message, hide_amount, sponsored_level_id, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    $stmt->execute([
        $me ? $me['id'] : null, $name, $email, $amount, srma_tier_for($amount), $message,
        empty($in['hideAmount']) ? 0 : 1, '', 'pending', date('Y-m-d H:i:s'),
    ]);
    $id = (int)$db->lastInsertId();
    srma_log($me ? 'support_submit' : 'support_submit_anon', $me ? 'u' . $me['id'] : 'anon', 's' . $id);
    // oznámení adminovi (send-mail.php, typ support_submitted) smí odejít jen jednou a jen k tomuto záznamu
    $_SESSION['support_mail_pending'] = $id;
    srma_json(['ok' => true, 'id' => $id]);
}

// ---------------------------------------------------------------------------
// Správa (jen Admin)
// ---------------------------------------------------------------------------
$me = srma_require_user();
if (!srma_can($me['role'], 'manage_users')) {
    srma_fail('Nemáš oprávnění.', 403);
}

if ($action === 'admin_list') {
    $rows = $db->query("SELECT * FROM supporters ORDER BY status = 'approved', id DESC")->fetchAll();
    srma_json([
        'ok' => true,
        'settings' => srma_support_settings($db),
        'supporters' => array_map(fn($r) => srma_support_out($r, true), $rows),
    ]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    srma_fail('Použij POST.', 405);
}
$in = srma_input(1200000);
$id = (int)($in['id'] ?? 0);

function srma_support_row(PDO $db, int $id): ?array {
    $stmt = $db->prepare('SELECT * FROM supporters WHERE id = ?');
    $stmt->execute([$id]);
    return $stmt->fetch() ?: null;
}

if ($action === 'save') {
    $name = srma_clean_name((string)($in['displayName'] ?? ''));
    $amount = (int)($in['amount'] ?? 0);
    $tier = (string)($in['tier'] ?? '');
    if ($name === '' || $amount < 0 || $amount > 1000000) {
        srma_fail('Vyplň jméno a částku.');
    }
    if (!in_array($tier, SRMA_TIERS, true)) {
        $tier = srma_tier_for($amount);
    }
    $email = trim((string)($in['email'] ?? ''));
    if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        srma_fail('E-mail není platný.');
    }
    $status = ($in['status'] ?? '') === 'approved' ? 'approved' : 'pending';
    $level = ''; // dar bez protiplnění – žádné jméno sponzora u úrovně
    // propojení s účtem podle e-mailu (kvůli odznaku Patron)
    $userId = null;
    if ($email !== '') {
        $stmt = $db->prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(?)');
        $stmt->execute([$email]);
        $userId = $stmt->fetchColumn() ?: null;
    }
    $old = $id > 0 ? srma_support_row($db, $id) : null;
    if ($old) {
        $userId = $userId ?: ($old['user_id'] ?: null);
        $approvedAt = $status === 'approved' ? ($old['approved_at'] ?: date('Y-m-d H:i:s')) : null;
        $db->prepare('UPDATE supporters SET user_id = ?, display_name = ?, email = ?, amount = ?, tier = ?, message = ?, hide_amount = ?, sponsored_level_id = ?, status = ?, approved_at = ? WHERE id = ?')
            ->execute([$userId, $name, $email, $amount, $tier, srma_clean_text((string)($in['message'] ?? ''), 200), empty($in['hideAmount']) ? 0 : 1, $level, $status, $approvedAt, $id]);
    } else {
        $db->prepare('INSERT INTO supporters (user_id, display_name, email, amount, tier, message, hide_amount, sponsored_level_id, status, created_at, approved_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
            ->execute([$userId, $name, $email, $amount, $tier, srma_clean_text((string)($in['message'] ?? ''), 200), empty($in['hideAmount']) ? 0 : 1, $level, $status, date('Y-m-d H:i:s'), $status === 'approved' ? date('Y-m-d H:i:s') : null]);
        $id = (int)$db->lastInsertId();
    }
    srma_log('support_save', 'u' . $me['id'], 's' . $id);
    srma_json(['ok' => true, 'supporter' => srma_support_out(srma_support_row($db, $id), true)]);
}

if ($action === 'approve') {
    $row = srma_support_row($db, $id);
    if (!$row) {
        srma_fail('Záznam neexistuje.', 404);
    }
    $userId = $row['user_id'] ?: null;
    if (!$userId && $row['email'] !== '') {
        // propojení s účtem podle e-mailu (kvůli odznaku Patron)
        $stmt = $db->prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(?)');
        $stmt->execute([$row['email']]);
        $userId = $stmt->fetchColumn() ?: null;
    }
    $db->prepare("UPDATE supporters SET status = 'approved', user_id = ?, approved_at = COALESCE(approved_at, ?) WHERE id = ?")
        ->execute([$userId, date('Y-m-d H:i:s'), $id]);
    srma_log('support_approve', 'u' . $me['id'], 's' . $id);
    // děkovný e-mail (send-mail.php, typ support_approved) jen k tomuto schválenému záznamu
    $_SESSION['support_thanks_pending'] = $id;
    srma_json(['ok' => true, 'supporter' => srma_support_out(srma_support_row($db, $id), true), 'canMail' => $row['email'] !== '']);
}

if ($action === 'delete') {
    $db->prepare('DELETE FROM supporters WHERE id = ?')->execute([$id]);
    srma_log('support_delete', 'u' . $me['id'], 's' . $id);
    srma_json(['ok' => true]);
}

if ($action === 'settings') {
    $s = srma_support_settings($db);
    foreach (['accountNumber' => 60, 'iban' => 50, 'holder' => 80, 'bank' => 60, 'goalTitle' => 120] as $key => $max) {
        if (isset($in[$key])) {
            $s[$key] = srma_clean_text((string)$in[$key], $max);
        }
    }
    if (array_key_exists('enabled', $in)) {
        $s['enabled'] = $in['enabled'] === true;
    }
    foreach (['goalTarget', 'goalExtra'] as $key) {
        if (isset($in[$key])) {
            $s[$key] = max(0, min(10000000, (int)$in[$key]));
        }
    }
    if (array_key_exists('qrDataUrl', $in)) {
        $qr = $in['qrDataUrl'];
        if ($qr === null || $qr === '') {
            $s['qrDataUrl'] = null;
        } elseif (is_string($qr) && strlen($qr) <= 900000 && preg_match('#^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$#', $qr)) {
            $bin = base64_decode(substr($qr, strpos($qr, ',') + 1), true);
            if ($bin === false || @getimagesizefromstring($bin) === false) {
                srma_fail('Soubor není platný obrázek.');
            }
            $s['qrDataUrl'] = $qr;
        } else {
            srma_fail('QR kód nahraj jako PNG, JPG nebo WebP do 600 kB.');
        }
    }
    $db->prepare('INSERT INTO app_content (name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)')
        ->execute(['support_settings', json_encode($s, JSON_UNESCAPED_UNICODE)]);
    srma_log('support_settings', 'u' . $me['id']);
    srma_json(['ok' => true, 'settings' => $s]);
}

srma_fail('Neznámá akce.');
