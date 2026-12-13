<?php
/**
 * SrmaLingua – týdenní ligy (Bronzová → Diamantová).
 * Do ligy se zařadí, kdo v týdnu získá první XP (weekly_activity, bez dětských profilů); skupiny po 20.
 * Konec týdne: prvních 5 postoupí, posledních 5 sestoupí (jen ve skupině s aspoň 10 hráči).
 * Jméno ostatních je vidět jen u veřejného profilu v žebříčku (leaderboardPublic), jinak „Anonymní hráč“.
 *
 * GET league.php?action=mine   moje skupina v tomto týdnu
 */
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/weekly.php';

const SRMA_LEAGUES = ['Bronzová', 'Stříbrná', 'Zlatá', 'Diamantová'];
const SRMA_LEAGUE_SIZE = 20;
const SRMA_LEAGUE_MOVE = 5;

/** Liga na další týden podle pořadí ve skupině (1 = první) a počtu hráčů */
function srma_league_next_tier(int $tier, int $rank, int $count): int {
    if ($rank <= SRMA_LEAGUE_MOVE && $tier < count(SRMA_LEAGUES) - 1) {
        return $tier + 1;
    }
    if ($count >= 2 * SRMA_LEAGUE_MOVE && $rank > $count - SRMA_LEAGUE_MOVE && $tier > 0) {
        return $tier - 1;
    }
    return $tier;
}

function srma_league_ready(PDO $db): void {
    $db->exec('CREATE TABLE IF NOT EXISTS league_members (user_id INT NOT NULL, week_key VARCHAR(10) NOT NULL, tier INT NOT NULL DEFAULT 0,
        grp INT NOT NULL DEFAULT 1, PRIMARY KEY (user_id, week_key))');
}

/** XP v týdnu ze všech jazyků (bez dětského režimu) */
function srma_league_xp(PDO $db, array $uids, string $week): array {
    if (!$uids) {
        return [];
    }
    srma_weekly_ready($db);
    $in = implode(',', array_map('intval', $uids));
    $out = array_fill_keys(array_map('intval', $uids), 0);
    $st = $db->prepare("SELECT user_id, SUM(xp) x FROM weekly_activity WHERE week_key = ? AND course <> 'deti' AND user_id IN ($in) GROUP BY user_id");
    $st->execute([$week]);
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $out[(int)$r['user_id']] = (int)$r['x'];
    }
    return $out;
}

/** Členové skupiny seřazení podle XP v týdnu (při shodě dřív zařazený výš) */
function srma_league_group(PDO $db, string $week, int $tier, int $grp): array {
    $st = $db->prepare('SELECT user_id FROM league_members WHERE week_key = ? AND tier = ? AND grp = ? ORDER BY user_id');
    $st->execute([$week, $tier, $grp]);
    $ids = array_map('intval', $st->fetchAll(PDO::FETCH_COLUMN));
    $xp = srma_league_xp($db, $ids, $week);
    usort($ids, fn($a, $b) => $xp[$b] <=> $xp[$a] ?: $a <=> $b);
    return array_map(fn($id) => ['uid' => $id, 'xp' => $xp[$id]], $ids);
}

/** Zařadí hráče do ligy v tomto týdnu (liga podle minulého týdne); vrací [tier, grp] */
function srma_league_join(PDO $db, int $uid, string $week, string $prevWeek): array {
    $st = $db->prepare('SELECT tier, grp FROM league_members WHERE user_id = ? AND week_key = ?');
    $st->execute([$uid, $prevWeek]);
    $prev = $st->fetch(PDO::FETCH_ASSOC);
    $tier = 0;
    if ($prev) {
        $group = srma_league_group($db, $prevWeek, (int)$prev['tier'], (int)$prev['grp']);
        $rank = 1 + (int)array_search($uid, array_column($group, 'uid'), true);
        $tier = srma_league_next_tier((int)$prev['tier'], $rank, count($group));
    }
    srma_lock($db, 'league_' . $week);
    $st = $db->prepare('SELECT grp, COUNT(*) c FROM league_members WHERE week_key = ? AND tier = ? GROUP BY grp ORDER BY grp');
    $st->execute([$week, $tier]);
    $grp = 1;
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $grp = (int)$r['grp'];
        if ((int)$r['c'] < SRMA_LEAGUE_SIZE) {
            break;
        }
        $grp++;
    }
    $db->prepare('INSERT INTO league_members (user_id, week_key, tier, grp) VALUES (?, ?, ?, ?)')->execute([$uid, $week, $tier, $grp]);
    // drží se jen 8 týdnů (jako weekly_activity)
    $db->prepare('DELETE FROM league_members WHERE week_key <= ?')->execute([srma_week_key(time() - 56 * 86400)]);
    return [$tier, $grp];
}

if (defined('SRMA_LEAGUE_LIB')) {
    return;
}

$me = srma_require_user();
srma_forbid_child($me);
$db = srma_db();
srma_league_ready($db);
$action = (string)($_GET['action'] ?? 'mine');
if ($action !== 'mine') {
    srma_fail('Neznámá akce.');
}
$uid = (int)$me['id'];
$week = srma_week_key();
$prevWeek = srma_week_key(time() - 7 * 86400);
$st = $db->prepare('SELECT tier, grp FROM league_members WHERE user_id = ? AND week_key = ?');
$st->execute([$uid, $week]);
$row = $st->fetch(PDO::FETCH_ASSOC);
if (!$row) {
    if ((srma_league_xp($db, [$uid], $week)[$uid] ?? 0) <= 0) {
        srma_json(['ok' => true, 'joined' => false]);
    }
    [$tier, $grp] = srma_league_join($db, $uid, $week, $prevWeek);
} else {
    [$tier, $grp] = [(int)$row['tier'], (int)$row['grp']];
}
$group = srma_league_group($db, $week, $tier, $grp);
$ids = array_column($group, 'uid');
$names = [];
if ($ids) {
    $q = $db->query('SELECT id, username, data FROM users WHERE id IN (' . implode(',', $ids) . ')');
    foreach ($q->fetchAll(PDO::FETCH_ASSOC) as $u) {
        $d = json_decode((string)$u['data'], true);
        $names[(int)$u['id']] = is_array($d) && ($d['leaderboardPublic'] ?? false) === true ? (string)$u['username'] : null;
    }
}
$count = count($group);
srma_json([
    'ok' => true,
    'joined' => true,
    'tier' => $tier,
    'name' => SRMA_LEAGUES[$tier],
    'up' => $tier < count(SRMA_LEAGUES) - 1 ? SRMA_LEAGUE_MOVE : 0,
    'down' => $tier > 0 && $count >= 2 * SRMA_LEAGUE_MOVE ? SRMA_LEAGUE_MOVE : 0,
    'members' => array_map(fn($m) => [
        'name' => $m['uid'] === $uid ? (string)$me['username'] : ($names[$m['uid']] ?? null),
        'xp' => $m['xp'],
        'me' => $m['uid'] === $uid,
    ], $group),
]);
