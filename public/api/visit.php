<?php
/**
 * SrmaLingua – anonymní počítadlo návštěv BEZ cookies a BEZ IP adresy.
 * Prohlížeč si vytvoří náhodné číslo návštěvy jen v paměti stránky (zmizí zavřením záložky)
 * a posílá POST {v: 16 hex znaků, t: "start" | "ping", g: 0|1 (host), r: zdroj při startu (google, seznam, seo:<stránka>…)}.
 * Ukládáme jen denní součty (návštěvy, z toho hosté, celkové sekundy) a krátce
 * živé náhodné číslo, aby šla sečíst délka návštěvy; to se maže po 2 dnech.
 * Souhrny čte admin přes stats.php?days=N (pole "visits").
 */
define('SRMA_NO_SESSION', true);
require __DIR__ . '/db.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    srma_fail('Jen POST.', 405);
}
$in = srma_input(500);
$v = (string)($in['v'] ?? '');
$t = (string)($in['t'] ?? '');
$g = !empty($in['g']) ? 1 : 0;
if (!preg_match('/^[0-9a-f]{16}$/', $v) || !in_array($t, ['start', 'ping'], true)) {
    srma_fail('Neplatná data.');
}
$db = srma_db();

function srma_visit_tables(PDO $db): void {
    $db->exec("CREATE TABLE IF NOT EXISTS visit_stats (
    day DATE NOT NULL PRIMARY KEY,
    visits INT UNSIGNED NOT NULL DEFAULT 0,
    guest_visits INT UNSIGNED NOT NULL DEFAULT 0,
    seconds BIGINT UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $db->exec("CREATE TABLE IF NOT EXISTS visit_live (
    id CHAR(16) NOT NULL PRIMARY KEY,
    day DATE NOT NULL,
    started INT UNSIGNED NOT NULL,
    last INT UNSIGNED NOT NULL,
    KEY started (started)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
}

function srma_visit_run(PDO $db, callable $fn) {
    try {
        return $fn();
    } catch (PDOException $e) {
        if ($e->getCode() !== '42S02') {
            throw $e;
        }
        srma_visit_tables($db);
        return $fn();
    }
}

$now = time();
if ($t === 'start') {
    // Ochrana proti nafukování čísel bez ukládání IP: nejvýš 120 nových návštěv za minutu celkem
    $recent = (int)srma_visit_run($db, function () use ($db, $now) {
        $st = $db->prepare('SELECT COUNT(*) FROM visit_live WHERE started >= ?');
        $st->execute([$now - 60]);
        return $st->fetchColumn();
    });
    if ($recent >= 120) {
        srma_json(['ok' => true]);
    }
    $added = srma_visit_run($db, function () use ($db, $v, $now) {
        $st = $db->prepare('INSERT IGNORE INTO visit_live (id, day, started, last) VALUES (?, CURDATE(), ?, ?)');
        $st->execute([$v, $now, $now]);
        return $st->rowCount();
    });
    if ($added) {
        $db->prepare('INSERT INTO visit_stats (day, visits, guest_visits) VALUES (CURDATE(), 1, ?)
            ON DUPLICATE KEY UPDATE visits = visits + 1, guest_visits = guest_visits + VALUES(guest_visits)')->execute([$g]);
        srma_source_hit($db, (string)($in['r'] ?? ''), 'visits');
    }
    if (random_int(1, 50) === 1) {
        $db->prepare('DELETE FROM visit_live WHERE last < ?')->execute([$now - 2 * 86400]);
    }
    srma_json(['ok' => true]);
}

// ping: přičteme uplynulý čas (nejvýš 90 s na ping, návštěva nejvýš 6 hodin)
$row = srma_visit_run($db, function () use ($db, $v) {
    $st = $db->prepare('SELECT day, started, last FROM visit_live WHERE id = ?');
    $st->execute([$v]);
    return $st->fetch();
});
if (!$row || $now - (int)$row['started'] > 6 * 3600) {
    srma_json(['ok' => true]);
}
$delta = min(90, max(0, $now - (int)$row['last']));
if ($delta >= 5) {
    $db->prepare('UPDATE visit_live SET last = ? WHERE id = ?')->execute([$now, $v]);
    $db->prepare('UPDATE visit_stats SET seconds = seconds + ? WHERE day = ?')->execute([$delta, $row['day']]);
}
srma_json(['ok' => true]);
