<?php
/**
 * SrmaLingua – upozornění v mobilu (Web Push) bez obsahu: server pošle jen „probuzení“,
 * text upozornění má service worker (sw.js). Bez payloadu se nic nešifruje, stačí podpis VAPID (ES256, openssl).
 * Klíče VAPID si server vytvoří sám při prvním použití (app_content „push_vapid“).
 *
 * GET  push.php?action=key               veřejný klíč pro přihlášení k odběru
 * POST push.php?action=subscribe {endpoint}
 * POST push.php?action=unsubscribe {endpoint}
 * Rozesílání: srma_push_run() z cron.php (večer, kdo má sérii a dnes se ještě neučil).
 */
require_once __DIR__ . '/db.php';

const SRMA_PUSH_MAX = 5; // zařízení na účet
/** Jen známé push služby prohlížečů (server nesmí posílat požadavky kamkoli) */
const SRMA_PUSH_HOSTS = '/^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.push\.apple\.com|[a-z0-9.-]+\.notify\.windows\.com)$/';

function srma_b64u(string $s): string {
    return rtrim(strtr(base64_encode($s), '+/', '-_'), '=');
}

function srma_push_ready(PDO $db): void {
    $db->exec('CREATE TABLE IF NOT EXISTS push_subs (user_id INT NOT NULL, endpoint VARCHAR(600) NOT NULL, created DATETIME NOT NULL, PRIMARY KEY (endpoint))');
}

/** Klíče VAPID: [soukromý PEM, veřejný klíč (65 B, base64url)] */
function srma_push_vapid(PDO $db): array {
    $st = $db->prepare('SELECT value FROM app_content WHERE name = ?');
    $st->execute(['push_vapid']);
    $v = json_decode((string)$st->fetchColumn(), true);
    if (is_array($v) && !empty($v['pem']) && !empty($v['pub'])) {
        return [$v['pem'], $v['pub']];
    }
    $key = openssl_pkey_new(['curve_name' => 'prime256v1', 'private_key_type' => OPENSSL_KEYTYPE_EC]);
    openssl_pkey_export($key, $pem);
    $d = openssl_pkey_get_details($key);
    $pub = srma_b64u("\x04" . str_pad($d['ec']['x'], 32, "\0", STR_PAD_LEFT) . str_pad($d['ec']['y'], 32, "\0", STR_PAD_LEFT));
    $db->prepare('INSERT INTO app_content (name, value) VALUES (?, ?)')->execute(['push_vapid', json_encode(['pem' => $pem, 'pub' => $pub])]);
    return [$pem, $pub];
}

/** Podpis ES256 z DER (openssl) na 64 bajtů r||s, jak ho chce JWT */
function srma_push_der2raw(string $der): string {
    $off = 3;
    $rl = ord($der[$off]);
    $r = substr($der, $off + 1, $rl);
    $off += 1 + $rl + 1;
    $sl = ord($der[$off]);
    $s = substr($der, $off + 1, $sl);
    $fix = fn($x) => str_pad(ltrim($x, "\0"), 32, "\0", STR_PAD_LEFT);
    return $fix($r) . $fix($s);
}

/** Pošle prázdné upozornění; vrací 'ok', 'gone' (odběr zanikl) nebo 'error' */
function srma_push_send(PDO $db, string $endpoint): string {
    $u = parse_url($endpoint);
    if (($u['scheme'] ?? '') !== 'https' || !preg_match(SRMA_PUSH_HOSTS, (string)($u['host'] ?? ''))) {
        return 'gone';
    }
    [$pem, $pub] = srma_push_vapid($db);
    $head = srma_b64u(json_encode(['typ' => 'JWT', 'alg' => 'ES256']));
    $claims = srma_b64u(json_encode(['aud' => $u['scheme'] . '://' . $u['host'], 'exp' => time() + 12 * 3600, 'sub' => 'mailto:danke@srma.cz']));
    if (!openssl_sign($head . '.' . $claims, $sig, $pem, OPENSSL_ALGO_SHA256)) {
        return 'error';
    }
    $jwt = $head . '.' . $claims . '.' . srma_b64u(srma_push_der2raw($sig));
    $ch = curl_init($endpoint);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => '',
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10,
        CURLOPT_HTTPHEADER => ['TTL: 43200', 'Urgency: normal', 'Content-Length: 0', 'Authorization: vapid t=' . $jwt . ', k=' . $pub],
    ]);
    curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return $code >= 200 && $code < 300 ? 'ok' : ($code === 404 || $code === 410 ? 'gone' : 'error');
}

/** Večerní připomínka série: kdo má sérii a dnes se ještě neučil; vrací počet odeslaných */
function srma_push_run(PDO $db, int $limit = 300): int {
    srma_push_ready($db);
    $today = srma_today();
    $rows = $db->query('SELECT p.user_id, p.endpoint, u.data FROM push_subs p JOIN users u ON u.id = p.user_id ORDER BY p.user_id')->fetchAll(PDO::FETCH_ASSOC);
    $sent = 0;
    $start = time();
    foreach ($rows as $r) {
        if ($sent >= $limit || time() - $start > 25) {
            break;
        }
        $d = json_decode((string)$r['data'], true);
        if (!is_array($d)) {
            continue;
        }
        $learned = false;
        $streak = (int)($d['streak'] ?? 0);
        foreach ((array)($d['courses'] ?? []) as $c) {
            if (is_array($c)) {
                $streak = max($streak, (int)($c['streak'] ?? 0));
                $learned = $learned || (($c['lastLessonDate'] ?? '') === $today && (int)($c['todayCompletedCount'] ?? 0) > 0);
            }
        }
        $learned = $learned || (($d['lastLessonDate'] ?? '') === $today && (int)($d['todayCompletedCount'] ?? 0) > 0);
        if ($learned || $streak < 1) {
            continue;
        }
        $res = srma_push_send($db, (string)$r['endpoint']);
        if ($res === 'gone') {
            $db->prepare('DELETE FROM push_subs WHERE endpoint = ?')->execute([$r['endpoint']]);
        } elseif ($res === 'ok') {
            $sent++;
        }
    }
    return $sent;
}

if (defined('SRMA_PUSH_LIB')) {
    return;
}

$db = srma_db();
srma_push_ready($db);
$action = (string)($_GET['action'] ?? '');
if ($action === 'key') {
    srma_json(['ok' => true, 'key' => srma_push_vapid($db)[1]]);
}
$me = srma_require_user();
srma_forbid_child($me);
$in = srma_input();
$endpoint = (string)($in['endpoint'] ?? '');
$host = (string)(parse_url($endpoint, PHP_URL_HOST) ?? '');
if (strlen($endpoint) > 600 || strncmp($endpoint, 'https://', 8) !== 0 || !preg_match(SRMA_PUSH_HOSTS, $host)) {
    srma_fail('Tohle zařízení upozornění nepodporuje.');
}
if ($action === 'subscribe') {
    $db->prepare('DELETE FROM push_subs WHERE endpoint = ?')->execute([$endpoint]);
    $db->prepare('INSERT INTO push_subs (user_id, endpoint, created) VALUES (?, ?, ?)')->execute([(int)$me['id'], $endpoint, date('Y-m-d H:i:s')]);
    // nejvýš 5 zařízení: nejstarší odběry pryč
    $st = $db->prepare('SELECT endpoint FROM push_subs WHERE user_id = ? ORDER BY created DESC');
    $st->execute([(int)$me['id']]);
    foreach (array_slice($st->fetchAll(PDO::FETCH_COLUMN), SRMA_PUSH_MAX) as $old) {
        $db->prepare('DELETE FROM push_subs WHERE endpoint = ?')->execute([$old]);
    }
    srma_json(['ok' => true]);
}
if ($action === 'unsubscribe') {
    $db->prepare('DELETE FROM push_subs WHERE endpoint = ? AND user_id = ?')->execute([$endpoint, (int)$me['id']]);
    srma_json(['ok' => true]);
}
srma_fail('Neznámá akce.');
