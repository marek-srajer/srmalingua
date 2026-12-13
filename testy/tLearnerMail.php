<?php
// Týdenní přehled pro dospělé (api/learnermail.php, SQLite v paměti, e-maily se jen zachytí): php testy/tLearnerMail.php
$src = file_get_contents(__DIR__ . '/../public/api/learnermail.php');
// MySQL → SQLite
$src = str_replace([' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4', 'ON DUPLICATE KEY UPDATE week_key = VALUES(week_key)'], ['', 'ON CONFLICT(user_id) DO UPDATE SET week_key = excluded.week_key'], $src);
$MAILS = [];
function srma_send_mail($from, $to, $subj, $body, $h) { global $MAILS; $MAILS[] = ['to' => $to, 'subj' => base64_decode(substr($subj, 10, -2)), 'html' => base64_decode(str_replace("\r\n", '', $body))]; return true; }
function srma_weekly_ready($db): void {}
function srma_week_key(?int $ts = null): string { return date('o-\\WW', $ts ?? time()); }
eval('?>' . $src);
// skutečná série z api/db.php (přerušená se nepočítá)
$dbSrc = file_get_contents(__DIR__ . '/../public/api/db.php');
foreach (['srma_today', 'srma_eff_streak_f', 'srma_course_stats'] as $fn) {
    preg_match('/function ' . $fn . '\(.*?\n}\n/s', $dbSrc, $m);
    eval($m[0]);
}
$db = new PDO('sqlite::memory:', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
$db->exec('CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT, role TEXT, data TEXT)');
$db->exec('CREATE TABLE weekly_activity (user_id INT, course TEXT, week_key TEXT, lessons INT, xp INT, stars INT)');
$w = srma_week_key();
$t = srma_today();
// angličtina má delší, ale už přerušenou sérii – v e-mailu musí být 5 (němčina), ne 9
$db->exec("INSERT INTO users VALUES
 (1, 'aktivni@test.cz', 'Uživatel', '{\"streak\":2,\"courses\":{\"de\":{\"streak\":5,\"lastLessonDate\":\"$t\"},\"en\":{\"streak\":9,\"lastLessonDate\":\"2020-01-01\"}}}'),
 (2, 'vypnuto@test.cz', 'Uživatel', '{\"learnerWeekly\":false}'),
 (3, 'dite@test.cz', 'Dítě', '{}'),
 (4, 'nicnedelal@test.cz', 'Uživatel', '{}'),
 (5, 'test@test.cz', 'Uživatel', '{\"testAccount\":true}')");
$db->exec("INSERT INTO weekly_activity VALUES (1,'de','$w',2,80,0),(1,'en','$w',1,40,0),(2,'de','$w',3,90,0),(3,'deti','$w',4,0,9),(4,'de','2020-W01',5,100,0),(5,'en','$w',1,10,0)");
$fail = [];
$chk = function (string $n, bool $ok) use (&$fail) { if (!$ok) $fail[] = $n; };
$n = srma_learner_run($db, 'tajnyklic');
$chk('onlyActive', $n === 1 && count($MAILS) === 1 && $MAILS[0]['to'] === 'aktivni@test.cz');
$chk('subject', ($MAILS[0]['subj'] ?? '') === '📈 Váš týden v SrmaLingua: 3 lekce a 120 XP');
$chk('body', str_contains($MAILS[0]['html'] ?? '', 'Němčina') && str_contains($MAILS[0]['html'], 'Angličtina') && str_contains($MAILS[0]['html'], '<strong>5 dní</strong>'));
$chk('unsub', str_contains($MAILS[0]['html'] ?? '', 'k=lw&amp;u=1&amp;t=' . srma_learner_token('tajnyklic', 1)));
// podruhé ve stejném týdnu nic
$MAILS = [];
$chk('once', srma_learner_run($db, 'tajnyklic') === 0 && !$MAILS);
echo $fail ? 'LEARNERMAIL FAIL ' . implode(',', $fail) . "\n" : "LEARNERMAIL ok\n";
exit($fail ? 1 : 0);
