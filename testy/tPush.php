<?php
// Upozornění v mobilu (api/push.php, SQLite v paměti, odeslání podvržené): komu jde připomínka, zaniklé odběry, povolené adresy
$src = file_get_contents(__DIR__ . '/../public/api/push.php');
$src = substr($src, 0, strpos($src, "if (defined('SRMA_PUSH_LIB'))"));
$src = str_replace("require_once __DIR__ . '/db.php';", '', $src);
// odeslání nahradíme zápisem (bez sítě): endpoint …/gone vrací „zanikl“
$src = str_replace('$res = srma_push_send($db, (string)$r[\'endpoint\']);', '$res = test_send((string)$r[\'endpoint\']);', $src, $nRep);
// když se řádek v push.php změní, náhrada by nezabrala a test by posílal skutečná upozornění – raději hned skončit
if ($nRep !== 1) { echo "PUSH FAIL: odesílání se nepodařilo nahradit\n"; exit(1); }
$SENT = [];
function test_send(string $e): string { global $SENT; $SENT[] = $e; return str_ends_with($e, '/gone') ? 'gone' : 'ok'; }
function srma_today(): string { return '2026-11-28'; }
eval('?>' . $src);
$db = new PDO('sqlite::memory:', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
$db->exec('CREATE TABLE users (id INTEGER PRIMARY KEY, data TEXT)');
$db->exec('CREATE TABLE app_content (name TEXT PRIMARY KEY, value TEXT)');
srma_push_ready($db);
$db->exec("INSERT INTO users VALUES
 (1, '{\"courses\":{\"de\":{\"streak\":4,\"lastLessonDate\":\"2026-11-27\"}}}'),
 (2, '{\"courses\":{\"de\":{\"streak\":4,\"lastLessonDate\":\"2026-11-28\",\"todayCompletedCount\":1}}}'),
 (3, '{\"courses\":{\"de\":{\"streak\":0}}}'),
 (4, '{\"streak\":2,\"lastLessonDate\":\"2026-11-26\"}')");
$F = 'https://fcm.googleapis.com/fcm/send/';
foreach ([[1, $F . 'a'], [2, $F . 'b'], [3, $F . 'c'], [4, $F . 'gone']] as [$u, $e]) {
    $db->prepare('INSERT INTO push_subs (user_id, endpoint, created) VALUES (?, ?, ?)')->execute([$u, $e, '2026-11-28 10:00:00']);
}
$fail = [];
$chk = function (string $n, bool $ok) use (&$fail) { if (!$ok) $fail[] = $n; };
$n = srma_push_run($db);
$chk('onlyDue', $n === 1 && $SENT === [$F . 'a', $F . 'gone']);
$chk('goneDeleted', (int)$db->query("SELECT COUNT(*) FROM push_subs WHERE endpoint LIKE '%gone'")->fetchColumn() === 0);
// povolené adresy (server nesmí posílat jinam)
foreach (['fcm.googleapis.com' => 1, 'updates.push.services.mozilla.com' => 1, 'web.push.apple.com' => 1, 'wns2-db5p.notify.windows.com' => 1,
          'evil.com' => 0, 'fcm.googleapis.com.evil.com' => 0, '127.0.0.1' => 0, 'localhost' => 0] as $h => $want) {
    $chk('host ' . $h, (bool)preg_match(SRMA_PUSH_HOSTS, $h) === (bool)$want);
}
// klíč VAPID: vytvoří se jednou, veřejný má 65 bajtů
[$pem, $pub] = srma_push_vapid($db);
$chk('vapid', strlen(base64_decode(strtr($pub, '-_', '+/') . '=')) === 65 && srma_push_vapid($db)[1] === $pub);
echo $fail ? 'PUSH FAIL ' . implode(',', $fail) . "\n" : "PUSH ok\n";
exit($fail ? 1 : 0);
