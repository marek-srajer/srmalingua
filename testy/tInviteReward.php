<?php
// Odměna za pozvánku (srma_use_invite + srma_invite_reward z api/db.php, SQLite v paměti): php testy/tInviteReward.php
$src = file_get_contents(__DIR__ . '/../public/api/db.php');
foreach (['srma_use_invite', 'srma_invite_reward', 'srma_lock_user_data'] as $fn) {
    preg_match('/function ' . $fn . '\(.*?\n}\n/s', $src, $m);
    // MySQL „ON DUPLICATE KEY“ → SQLite UPSERT
    eval(str_replace("ON DUPLICATE KEY UPDATE status = 'accepted'", "ON CONFLICT(user_a, user_b) DO UPDATE SET status = 'accepted'", $m[0]));
}
preg_match('/const SRMA_INVITE_REWARDS = \d+;/', $src, $m);
eval($m[0]);
function srma_valid_invite($c): bool { return is_string($c) && preg_match('/^[a-z0-9]{6,16}$/', $c) === 1; }
function srma_social_tables($db): void {}
$db = Pdo\Sqlite::connect('sqlite::memory:', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
$db->createFunction('NOW', fn() => gmdate('Y-m-d H:i:s'), 0);
$db->exec("CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, data TEXT)");
$db->exec("CREATE TABLE invites (code TEXT PRIMARY KEY, user_id INT, uses INT DEFAULT 0, created_at TEXT)");
$db->exec("CREATE TABLE friendships (user_a INT, user_b INT, requested_by INT, status TEXT, created_at TEXT, PRIMARY KEY (user_a, user_b))");
$db->exec("INSERT INTO users VALUES (1, 'Zvouci', '{\"xp\":5}'), (2, 'Novy', '{}'), (3, 'Dalsi', NULL)");
$db->exec("INSERT INTO invites VALUES ('abc123', 1, 0, '2026-01-01')");
$bonus = fn($id) => json_decode((string)$db->query("SELECT data FROM users WHERE id = $id")->fetchColumn(), true)['_freezeBonus'] ?? 0;
$fail = [];
$chk = function (string $n, bool $ok) use (&$fail) { if (!$ok) $fail[] = $n; };
$name = srma_use_invite($db, 2, 'abc123', true);
$chk('name', $name === 'Zvouci');
$chk('bothRewarded', $bonus(1) === 1 && $bonus(2) === 1);
$chk('keepsData', json_decode($db->query('SELECT data FROM users WHERE id = 1')->fetchColumn(), true)['xp'] === 5);
$chk('usesCounted', (int)$db->query("SELECT uses FROM invites WHERE code = 'abc123'")->fetchColumn() === 1);
// vlastní pozvánka nic nedá
srma_use_invite($db, 1, 'abc123', true);
$chk('ownInvite', $bonus(1) === 1);
// bez započítání (přijetí přihlášeným) žádná odměna
srma_use_invite($db, 3, 'abc123', false);
$chk('noCountNoReward', $bonus(3) === 0);
// po SRMA_INVITE_REWARDS registracích už odměna není
$db->exec('UPDATE invites SET uses = ' . SRMA_INVITE_REWARDS);
srma_use_invite($db, 3, 'abc123', true);
$chk('cap', $bonus(3) === 0 && $bonus(1) === 1);
echo $fail ? 'INVITEREWARD FAIL ' . implode(',', $fail) . "\n" : "INVITEREWARD ok\n";
exit($fail ? 1 : 0);
