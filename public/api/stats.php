<?php
/**
 * SrmaLingua – anonymní statistika úrovní (bez uživatelů a IP; proti spamu jen počítadlo v relaci)
 * POST stats.php           {lesson, event: "start" | "done"}  přičte 1 k dnešnímu počtu
 * POST stats.php           {lesson, event: "step", step: 1–60} došel k větě č. N; {lesson, event: "hearts"} došla srdíčka
 * POST stats.php           {lesson, event: "miss", step: 1–60} chyba ve větě č. N (nejvýš jednou za větu a spuštění)
 * POST stats.php           {funnel: "guest" | "guest_done" | "guest_reg" | "demo_try" | "demo_ok" | "reg_open" | "reg_sent" | "reg_ok" | "reg_ok_skola" | "ucivo-guest" | "ucivo-done"}  počítadlo kroků za den
 * GET  stats.php?days=30   (Admin) součty za posledních N dní po úrovních + počítadlo hostů + průběh lekcí (steps, step 0 = srdíčka)
 */

// záznam bez cookie relace nezakládá novou relaci v databázi (jinak by každý takový požadavek přidal řádek na 30 dní)
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST' && empty($_COOKIE['SRMASESSID'])) {
    define('SRMA_NO_SESSION', true);
}
require __DIR__ . '/db.php';

$db = srma_db();
$funnelEvents = ['guest', 'guest_done', 'guest_reg', 'demo_try', 'demo_ok', 'reg_open', 'reg_sent', 'reg_ok', 'reg_ok_skola', 'ucivo-guest', 'ucivo-done'];

/** Tabulky se zakládají jen při chybě „tabulka neexistuje“, ne při každém požadavku */
function srma_stats_tables(PDO $db): void {
    $db->exec("CREATE TABLE IF NOT EXISTS lesson_stats (
    day DATE NOT NULL,
    lesson VARCHAR(40) NOT NULL,
    starts INT UNSIGNED NOT NULL DEFAULT 0,
    completes INT UNSIGNED NOT NULL DEFAULT 0,
    PRIMARY KEY (day, lesson)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $db->exec("CREATE TABLE IF NOT EXISTS lesson_steps (
    day DATE NOT NULL,
    lesson VARCHAR(40) NOT NULL,
    step TINYINT UNSIGNED NOT NULL,
    hits INT UNSIGNED NOT NULL DEFAULT 0,
    PRIMARY KEY (day, lesson, step)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $db->exec("CREATE TABLE IF NOT EXISTS lesson_misses (
    day DATE NOT NULL,
    lesson VARCHAR(40) NOT NULL,
    step TINYINT UNSIGNED NOT NULL,
    hits INT UNSIGNED NOT NULL DEFAULT 0,
    PRIMARY KEY (day, lesson, step)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $db->exec("CREATE TABLE IF NOT EXISTS funnel_stats (
    day DATE NOT NULL,
    event VARCHAR(20) NOT NULL,
    hits INT UNSIGNED NOT NULL DEFAULT 0,
    PRIMARY KEY (day, event)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
}

/** Spustí dotaz; když tabulky ještě nejsou, založí je a zkusí to znovu */
function srma_stats_run(PDO $db, callable $fn) {
    try {
        return $fn();
    } catch (PDOException $e) {
        if ($e->getCode() !== '42S02') {
            throw $e;
        }
        srma_stats_tables($db);
        return $fn();
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    $in = srma_input(2000);
    // Ochrana proti zaspamování bez ukládání IP: nejvýš 300 záznamů za den na jednu relaci prohlížeče
    $today = gmdate('Y-m-d');
    if (($_SESSION['stats_day'] ?? '') !== $today) {
        $_SESSION['stats_day'] = $today;
        $_SESSION['stats_n'] = 0;
    }
    $_SESSION['stats_n'] = (int)($_SESSION['stats_n'] ?? 0) + 1;
    if ($_SESSION['stats_n'] > 300) {
        srma_json(['ok' => true]);
    }
    if (isset($in['funnel'])) {
        $event = (string)$in['funnel'];
        if (!in_array($event, $funnelEvents, true)) {
            srma_fail('Neplatná data.');
        }
        srma_stats_run($db, fn() => $db->prepare('INSERT INTO funnel_stats (day, event, hits) VALUES (CURDATE(), ?, 1)
            ON DUPLICATE KEY UPDATE hits = hits + 1')->execute([$event]));
        // registrace podle zdroje návštěvy (vyhledávač, sociální síť, naše stránka…), bez uživatele
        if ($event === 'reg_ok' && isset($in['src'])) {
            srma_source_hit($db, (string)$in['src'], 'regs');
        }
        srma_json(['ok' => true]);
    }
    $lesson = (string)($in['lesson'] ?? '');
    $event = (string)($in['event'] ?? '');
    // jen známé tvary id úrovní (němčina bez předpony, ostatní jazyky „en-…“)
    $known = '/^(?:[a-z]{2}-)?(?:l\d{1,2}|p\d-\d|[ab]\dx-\d|en\d{1,2}|es\d{1,2}|es\d-\d{1,2}|gen-sec-\d{1,2}(?:-\d{1,4})?)$/';
    if (!preg_match($known, $lesson) || !in_array($event, ['start', 'done', 'step', 'hearts', 'miss'], true)) {
        srma_fail('Neplatná data.');
    }
    // průběh lekce: věta č. 1–60, srdíčka = 0; nekonečné úrovně se neměří (věty se pokaždé liší)
    if ($event === 'step' || $event === 'hearts' || $event === 'miss') {
        $step = $event === 'hearts' ? 0 : (int)($in['step'] ?? 0);
        if (strpos($lesson, 'gen-') !== false || ($event !== 'hearts' && ($step < 1 || $step > 60))) {
            srma_fail('Neplatná data.');
        }
        $tbl = $event === 'miss' ? 'lesson_misses' : 'lesson_steps';
        srma_stats_run($db, fn() => $db->prepare('INSERT INTO ' . $tbl . ' (day, lesson, step, hits) VALUES (CURDATE(), ?, ?, 1)
            ON DUPLICATE KEY UPDATE hits = hits + 1')->execute([$lesson, $step]));
        srma_json(['ok' => true]);
    }
    // nekonečné úrovně sčítáme za celou sekci (gen-sec-1-17 -> gen-sec-1)
    if (preg_match('/^((?:[a-z]{2}-)?gen-sec-\d+)-\d+$/', $lesson, $m)) {
        $lesson = $m[1];
    }
    $col = $event === 'start' ? 'starts' : 'completes';
    srma_stats_run($db, fn() => $db->prepare("INSERT INTO lesson_stats (day, lesson, $col) VALUES (CURDATE(), ?, 1)
        ON DUPLICATE KEY UPDATE $col = $col + 1")->execute([$lesson]));
    srma_json(['ok' => true]);
}

$me = srma_require_user();
if ($me['role'] !== 'Admin') {
    srma_fail('Nemáš oprávnění.', 403);
}
$days = max(1, min(365, (int)($_GET['days'] ?? 30)));
srma_stats_tables($db);
$stmt = $db->prepare('SELECT lesson, SUM(starts) AS starts, SUM(completes) AS completes
    FROM lesson_stats WHERE day >= CURDATE() - INTERVAL ? DAY GROUP BY lesson');
$stmt->execute([$days]);
$rows = array_map(fn($r) => ['lesson' => $r['lesson'], 'starts' => (int)$r['starts'], 'completes' => (int)$r['completes']], $stmt->fetchAll());
$tot = $db->prepare('SELECT COALESCE(SUM(starts),0), COALESCE(SUM(completes),0) FROM lesson_stats WHERE day >= CURDATE() - INTERVAL ? DAY');
$tot->execute([$days]);
[$s, $c] = $tot->fetch(PDO::FETCH_NUM);
$fs = $db->prepare('SELECT event, SUM(hits) FROM funnel_stats WHERE day >= CURDATE() - INTERVAL ? DAY GROUP BY event');
$fs->execute([$days]);
$funnel = array_fill_keys($funnelEvents, 0);
foreach ($fs->fetchAll(PDO::FETCH_NUM) as [$ev, $n]) {
    $funnel[$ev] = (int)$n;
}
$steps = [];
try {
    $st = $db->prepare('SELECT lesson, step, SUM(hits) FROM lesson_steps WHERE day >= CURDATE() - INTERVAL ? DAY GROUP BY lesson, step');
    $st->execute([$days]);
    foreach ($st->fetchAll(PDO::FETCH_NUM) as [$l, $sn, $h]) {
        $steps[] = ['lesson' => $l, 'step' => (int)$sn, 'hits' => (int)$h];
    }
} catch (PDOException $e) {
}
// návštěvnost z visit.php (tabulka nemusí ještě existovat)
$visits = ['visits' => 0, 'guest_visits' => 0, 'seconds' => 0, 'today' => 0, 'registrations' => 0];
try {
    $vs = $db->prepare('SELECT COALESCE(SUM(visits),0), COALESCE(SUM(guest_visits),0), COALESCE(SUM(seconds),0) FROM visit_stats WHERE day >= CURDATE() - INTERVAL ? DAY');
    $vs->execute([$days]);
    [$vv, $vg, $vsec] = $vs->fetch(PDO::FETCH_NUM);
    $visits['visits'] = (int)$vv;
    $visits['guest_visits'] = (int)$vg;
    $visits['seconds'] = (int)$vsec;
    $visits['today'] = (int)$db->query('SELECT COALESCE(SUM(visits),0) FROM visit_stats WHERE day = CURDATE()')->fetchColumn();
} catch (PDOException $e) {
    // zatím žádná návštěva
}
try {
    $rg = $db->prepare("SELECT COUNT(*) FROM users WHERE created_at >= CURDATE() - INTERVAL ? DAY AND role <> 'Admin' AND data NOT LIKE '%\"testAccount\":true%'");
    $rg->execute([$days]);
    $visits['registrations'] = (int)$rg->fetchColumn();
} catch (PDOException $e) {
}
srma_json(['ok' => true, 'days' => $days, 'rows' => $rows, 'starts' => (int)$s, 'completes' => (int)$c, 'funnel' => $funnel, 'visits' => $visits, 'steps' => $steps]);
