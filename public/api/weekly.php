<?php
/**
 * SrmaLingua – týdenní aktivita žáků (lekce, XP, hvězdičky po kurzech) pro přehled učitele.
 * Drží se jen 8 týdnů; SQL je společné pro MariaDB i SQLite (testy).
 */

function srma_weekly_ready(PDO $db): void {
    static $done = false;
    if ($done) {
        return;
    }
    $done = true;
    $db->exec('CREATE TABLE IF NOT EXISTS weekly_activity (user_id INT NOT NULL, course VARCHAR(10) NOT NULL, week_key VARCHAR(10) NOT NULL,
        lessons INT NOT NULL DEFAULT 0, xp INT NOT NULL DEFAULT 0, stars INT NOT NULL DEFAULT 0, PRIMARY KEY (user_id, course, week_key))');
}

/** Přičte kladné přírůstky do aktuálního týdne a smaže řádky starší než 8 týdnů */
function srma_weekly_add(PDO $db, int $userId, string $course, int $lessons, int $xp, int $stars): void {
    $lessons = max(0, $lessons);
    $xp = max(0, $xp);
    $stars = max(0, $stars);
    if ($lessons + $xp + $stars === 0) {
        return;
    }
    srma_weekly_ready($db);
    $week = srma_week_key();
    $up = $db->prepare('UPDATE weekly_activity SET lessons = lessons + ?, xp = xp + ?, stars = stars + ? WHERE user_id = ? AND course = ? AND week_key = ?');
    $up->execute([$lessons, $xp, $stars, $userId, $course, $week]);
    if ($up->rowCount() === 0) {
        $db->prepare('INSERT INTO weekly_activity (user_id, course, week_key, lessons, xp, stars) VALUES (?,?,?,?,?,?)')
            ->execute([$userId, $course, $week, $lessons, $xp, $stars]);
    }
    // shortcut: maže při každém uložení, malá tabulka; při tisících žáků přesunout do cron.php
    $db->prepare('DELETE FROM weekly_activity WHERE week_key <= ?')->execute([srma_week_key(time() - 56 * 86400)]);
}

/** 4 týdny od nejstaršího (týden −3) po aktuální; chybějící týden = nuly */
function srma_weekly_get(PDO $db, int $userId, string $course): array {
    srma_weekly_ready($db);
    $st = $db->prepare('SELECT week_key, lessons, xp, stars FROM weekly_activity WHERE user_id = ? AND course = ?');
    $st->execute([$userId, $course]);
    $rows = [];
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $rows[$r['week_key']] = $r;
    }
    $out = [];
    for ($i = 3; $i >= 0; $i--) {
        $r = $rows[srma_week_key(time() - $i * 7 * 86400)] ?? [];
        $out[] = ['lessons' => (int)($r['lessons'] ?? 0), 'xp' => (int)($r['xp'] ?? 0), 'stars' => (int)($r['stars'] ?? 0)];
    }
    return $out;
}

function srma_weekly_forget(PDO $db, int $userId): void {
    try {
        $db->prepare('DELETE FROM weekly_activity WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
}

function srma_weekly_export(PDO $db, int $userId): array {
    try {
        srma_weekly_ready($db);
        $st = $db->prepare('SELECT course, week_key AS week, lessons, xp, stars FROM weekly_activity WHERE user_id = ? ORDER BY week_key, course');
        $st->execute([$userId]);
        return $st->fetchAll(PDO::FETCH_ASSOC);
    } catch (Throwable $e) {
        return [];
    }
}
