<?php
// Plánovač – Facebook reel, když „finish“ selže (planovac/api/lib/publish.php, SQLite v paměti, podvržené API): php testy/tPlanovacFbFinish.php
$db = new PDO('sqlite::memory:', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
$db->exec('CREATE TABLE social_accounts (id INTEGER PRIMARY KEY, platform TEXT, external_id TEXT, status TEXT)');
$db->exec('CREATE TABLE post_targets (id INTEGER PRIMARY KEY, status TEXT, remote_id TEXT, upload_url TEXT, remote_url TEXT, published_at TEXT, next_attempt_at TEXT, error_message TEXT, updated_at TEXT)');
$db->exec("INSERT INTO social_accounts VALUES (1, 'facebook', 'page1', 'ok')");
function db() { global $db; return $db; }
function now_utc(): string { return gmdate('Y-m-d H:i:s'); }
function log_event(...$a): void {}
function cfg(string $p, $d = null) { return $d; }
function account_token(array $a): string { return 'tok'; }
function meta_graph(): string { return 'https://graph.test'; }
$FINISH = []; $PHASE = ''; $CALLS = [];
function http(string $m, string $url, array $o = []): array {
    global $FINISH, $PHASE, $CALLS; $CALLS[] = "$m " . ($o['form']['upload_phase'] ?? 'status');
    if ($m === 'POST') return ['code' => 400, 'body' => '', 'json' => $FINISH];
    return ['code' => 200, 'body' => '', 'json' => ['status' => ['publishing_phase' => ['status' => $PHASE]]]];
}
require __DIR__ . '/../planovac/api/lib/publish.php';

$fail = [];
$chk = function (string $n, bool $ok) use (&$fail) { if (!$ok) $fail[] = $n; };
$run = function (array $finish, string $phase) use ($db) {
    global $FINISH, $PHASE, $CALLS; $FINISH = $finish; $PHASE = $phase; $CALLS = [];
    $db->exec("DELETE FROM post_targets; INSERT INTO post_targets (id, status, remote_id) VALUES (1, 'processing', 'vid1')");
    $t = ['id' => 1, 'post_id' => 1, 'account_id' => 1, 'options' => null, 'remote_id' => 'vid1', 'status' => 'processing', 'upload_url' => null,
        'publish_at' => gmdate('Y-m-d H:i:s', time() - 60), 'caption' => 'x', 'caption_override' => null];
    $err = '';
    try { step_facebook($t); } catch (RuntimeException $e) { $err = $e->getMessage(); }
    return [$err, $db->query('SELECT * FROM post_targets WHERE id = 1')->fetch()];
};
$perm = ['error' => ['message' => 'Permissions error', 'is_transient' => false]];

// přechodná chyba: video zůstává, zkusí se dokončit znovu (stav se neptá)
[$e, $r] = $run(['error' => ['message' => 'retry later', 'is_transient' => true]], '');
$chk('transientKeeps', $e !== '' && $r['remote_id'] === 'vid1' && $CALLS === ['POST finish']);
// trvalá chyba a reel venku není: příště se nahraje znovu
[$e, $r] = $run($perm, 'not_started');
$chk('permanentResets', str_contains($e, 'Permissions error') && $r['remote_id'] === null && $r['status'] === 'processing');
// trvalá chyba, ale reel mezitím vyšel: označí se jako zveřejněný, žádné druhé nahrání
[$e, $r] = $run($perm, 'complete');
$chk('alreadyOut', $e === '' && $r['status'] === 'published' && $r['remote_url'] === 'https://www.facebook.com/reel/vid1');

echo $fail ? 'PLANOVACFBFINISH FAIL ' . implode(',', $fail) . "\n" : "PLANOVACFBFINISH ok\n";
exit($fail ? 1 : 0);
