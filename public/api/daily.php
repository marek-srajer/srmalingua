<?php
/**
 * SrmaLingua – Věta dne: jedna těžší věta denně, stejná pro všechny, s denním žebříčkem.
 *
 * POST daily.php            {course, ms, firstTry}  (přihlášený) – zapíše první pokus dne
 * GET  daily.php?course=de  dnešní žebříček (nejlepších 10) + moje umístění
 */

declare(strict_types=1);

require __DIR__ . '/db.php';

$db = srma_db();
// Den Věty dne v UTC – stejně jako ho vybírá prohlížeč (toISOString), ne podle časového pásma databáze
$day = srma_today();

/** Tabulka se založí jen tehdy, když ještě není */
function srma_daily_run(PDO $db, callable $fn) {
    try {
        return $fn();
    } catch (PDOException $e) {
        if ($e->getCode() !== '42S02') {
            throw $e;
        }
        $db->exec("CREATE TABLE IF NOT EXISTS daily_results (
            day DATE NOT NULL,
            course VARCHAR(5) NOT NULL,
            user_id INT UNSIGNED NOT NULL,
            ms INT UNSIGNED NOT NULL,
            first_try TINYINT(1) NOT NULL,
            PRIMARY KEY (day, course, user_id),
            KEY board (day, course, first_try, ms)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
        return $fn();
    }
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$in = $method === 'POST' ? srma_input(2000) : $_GET;
$course = (string)($in['course'] ?? 'de');
if (!preg_match('/^[a-z]{2}$/', $course)) {
    srma_fail('Neplatný kurz.');
}

if ($method === 'POST') {
    $me = srma_require_user();
    // rozumné meze: věta se nedá poctivě složit rychleji než za 2 s
    $ms = max(2000, min(3600000, (int)($in['ms'] ?? 0)));
    $first = !empty($in['firstTry']) ? 1 : 0;
    srma_daily_run($db, fn() => $db->prepare('INSERT IGNORE INTO daily_results (day, course, user_id, ms, first_try) VALUES (?, ?, ?, ?, ?)')
        ->execute([$day, $course, (int)$me['id'], $ms, $first]));
}

$me = srma_current_user();
// Jménem se ukazují jen hráči, kteří mají veřejný profil v žebříčku (stejně jako v hlavním žebříčku), a já
$top = srma_daily_run($db, function () use ($db, $course, $me, $day) {
    $st = $db->prepare('SELECT r.user_id, u.username, u.data, r.ms, r.first_try FROM daily_results r JOIN users u ON u.id = r.user_id
        WHERE r.day = ? AND r.course = ? AND u.role <> ? ORDER BY r.first_try DESC, r.ms ASC LIMIT 200');
    $st->execute([$day, $course, 'Dítě']);
    $out = [];
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $d = json_decode((string)$r['data'], true);
        $isMe = $me && (int)$r['user_id'] === (int)$me['id'];
        if ($isMe || (is_array($d) && ($d['leaderboardPublic'] ?? false) === true && empty($d['testAccount']))) {
            $out[] = $r;
        }
        if (count($out) >= 10) {
            break;
        }
    }
    return $out;
});
$total = (int)srma_daily_run($db, function () use ($db, $course, $day) {
    $st = $db->prepare('SELECT COUNT(*) FROM daily_results WHERE day = ? AND course = ?');
    $st->execute([$day, $course]);
    return $st->fetchColumn();
});
$mine = null;
if ($me) {
    $mine = srma_daily_run($db, function () use ($db, $course, $me, $day) {
        $st = $db->prepare('SELECT ms, first_try FROM daily_results WHERE day = ? AND course = ? AND user_id = ?');
        $st->execute([$day, $course, (int)$me['id']]);
        $r = $st->fetch(PDO::FETCH_ASSOC);
        if (!$r) {
            return null;
        }
        $st = $db->prepare('SELECT COUNT(*) FROM daily_results WHERE day = ? AND course = ?
            AND (first_try > ? OR (first_try = ? AND ms < ?))');
        $st->execute([$day, $course, (int)$r['first_try'], (int)$r['first_try'], (int)$r['ms']]);
        return ['ms' => (int)$r['ms'], 'firstTry' => (bool)$r['first_try'], 'rank' => (int)$st->fetchColumn() + 1];
    });
}

srma_json([
    'ok' => true,
    'total' => $total,
    // pořadí v seznamu = pořadí mezi veřejnými hráči; moje skutečné pořadí je v „mine“
    'top' => array_map(fn($r) => [
        'name' => (string)$r['username'],
        'ms' => (int)$r['ms'],
        'firstTry' => (bool)$r['first_try'],
        'isMe' => $me && (int)$r['user_id'] === (int)$me['id'],
    ], $top),
    'mine' => $mine,
]);
