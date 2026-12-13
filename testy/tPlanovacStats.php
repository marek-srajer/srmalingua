<?php
// Plánovač – statistiky z YouTube (planovac/api/lib/stats.php, SQLite v paměti, podvržené API): php testy/tPlanovacStats.php
$db = new PDO('sqlite::memory:', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
$db->exec('CREATE TABLE social_accounts (id INTEGER PRIMARY KEY, platform TEXT)');
$db->exec('CREATE TABLE post_targets (id INTEGER PRIMARY KEY, account_id INT, platform TEXT, status TEXT, remote_id TEXT, published_at TEXT, stats TEXT, stats_at TEXT)');
$db->exec("INSERT INTO social_accounts VALUES (1, 'youtube'), (2, 'instagram')");
$ago = fn($h) => gmdate('Y-m-d H:i:s', time() - $h * 3600);
$ins = $db->prepare('INSERT INTO post_targets (id, account_id, platform, status, remote_id, published_at, stats_at) VALUES (?, ?, ?, ?, ?, ?, ?)');
$ins->execute([1, 1, 'youtube', 'published', 'vidA', $ago(24), null]);       // obnoví se
$ins->execute([2, 1, 'youtube', 'published', 'vidB', $ago(48), $ago(1)]);    // obnoveno před hodinou → ne
$ins->execute([3, 1, 'youtube', 'published', 'vidGone', $ago(24), null]);    // smazané video → stats null, ale čas zapsán
$ins->execute([4, 1, 'youtube', 'pending', null, null, null]);               // nezveřejněné → ne
$ins->execute([5, 1, 'youtube', 'published', 'vidOld', $ago(24 * 90), null]); // starší než 60 dní → ne
$ins->execute([6, 2, 'instagram', 'published', 'ig1', $ago(24), null]);     // Meta zatím vypnutá → ne
function db() { global $db; return $db; }
function now_utc(): string { return gmdate('Y-m-d H:i:s'); }
function log_event(...$a): void {}
// Analytics má vlastní test (planovac/tests/stats.test.php); tady ji vypneme jako „nedávno odmítnutou“
function setting_get(string $k): ?string { return gmdate('Y-m-d H:i:s'); }
function setting_set(string $k, ?string $v): void {}
function account_token(array $a): string { return 'tok'; }
function meta_graph(): string { return 'https://graph.test'; }
class Budget { static function left() { return 60; } }
$CALLS = [];
function http(string $m, string $url, array $o = []): array {
    global $CALLS; $CALLS[] = $url;
    return ['code' => 200, 'json' => ['items' => [['id' => 'vidA', 'statistics' => ['viewCount' => '1234', 'likeCount' => '56', 'commentCount' => '7']]]]];
}
require __DIR__ . '/../planovac/api/lib/stats.php';

$fail = [];
$chk = function (string $n, bool $ok) use (&$fail) { if (!$ok) $fail[] = $n; };
$n = stats_refresh();
$row = fn($id) => $db->query("SELECT stats, stats_at FROM post_targets WHERE id = $id")->fetch();
$chk('count', $n === 2);
$chk('oneCall', count($CALLS) === 1 && str_contains($CALLS[0], 'id=vidA%2CvidGone') && str_contains($CALLS[0], 'part=statistics'));
$chk('saved', json_decode($row(1)['stats'], true) === ['views' => 1234, 'likes' => 56, 'comments' => 7] && $row(1)['stats_at']);
$chk('gone', $row(3)['stats'] === null && $row(3)['stats_at']);
$chk('fresh', $row(2)['stats_at'] === $ago(1) || $row(2)['stats'] === null);
$chk('skipped', !$row(4)['stats_at'] && !$row(5)['stats_at'] && !$row(6)['stats_at']);
// druhý běh hned potom už nic nevolá
$CALLS = [];
$chk('noRepeat', stats_refresh() === 0 && !$CALLS);

echo $fail ? 'PLANOVACSTATS FAIL ' . implode(',', $fail) . "\n" : "PLANOVACSTATS ok\n";
exit($fail ? 1 : 0);
