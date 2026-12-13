<?php
/**
 * SrmaLingua – Přátelé, výzvy a žebříček
 * GET  social.php?action=overview                 přátelé, žádosti, výzvy (přihlášený)
 * GET  social.php?action=leaderboard&type=xp|streak&course=all|de|en  top 100 veřejných hráčů
 * POST social.php?action=set_public       {public}
 * POST social.php?action=friend_request   {username}
 * POST social.php?action=friend_respond   {id, accept}
 * POST social.php?action=friend_remove    {userId}
 * POST social.php?action=friend_cancel    {id}
 * POST social.php?action=challenge_create {friendId, kind: xp|test|live, days?, level?, course?}
 * GET  social.php?action=live_poll            pozvánky na živý souboj
 * GET  social.php?action=live_state&id=…      stav živého souboje (zároveň „jsem tu“)
 * POST social.php?action=live_progress {id, ans, ok, done?, timeMs?}
 * POST social.php?action=challenge_respond {id, accept}
 * POST social.php?action=challenge_cancel {id}
 * POST social.php?action=challenge_submit {id, score}
 * GET  social.php?action=invite_info&code=…   kdo zve (i bez přihlášení)
 * GET  social.php?action=invite_get           můj odkaz na pozvánku
 * POST social.php?action=invite_accept {code}  přihlášený uživatel přijme pozvánku
 */

require __DIR__ . '/db.php';

$action = (string)($_GET['action'] ?? '');

if ($action === 'invite_info') {
    $code = $_GET['code'] ?? '';
    if (!srma_valid_invite($code)) {
        srma_fail('Pozvánka není platná.', 404);
    }
    $db = srma_db();
    srma_social_tables($db);
    $stmt = $db->prepare('SELECT u.username FROM invites i JOIN users u ON u.id = i.user_id WHERE i.code = ?');
    $stmt->execute([$code]);
    $name = $stmt->fetchColumn();
    if ($name === false) {
        srma_fail('Pozvánka není platná.', 404);
    }
    srma_json(['ok' => true, 'name' => $name]);
}

$me = srma_require_user();
if ($action !== 'leaderboard') {
    srma_forbid_child($me);
}
$myId = (int)$me['id'];
$db = srma_db();
srma_social_tables($db);
srma_live_columns($db);

const SRMA_TEST_QUESTIONS = 10;
const SRMA_COURSES = ['de', 'en', 'es'];
const SRMA_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

/** Výzvy si pamatují jazyk; živý souboj potřebuje průběh obou hráčů (sloupce se doplní samy) */
function srma_live_columns(PDO $db): void {
    $cols = array_column($db->query('SHOW COLUMNS FROM challenges')->fetchAll(), 'Field');
    if (in_array('course', $cols, true)) {
        return;
    }
    $db->exec("ALTER TABLE challenges
        ADD COLUMN course VARCHAR(5) NOT NULL DEFAULT '',
        ADD COLUMN accepted_at DATETIME NULL,
        ADD COLUMN from_ans TINYINT UNSIGNED NOT NULL DEFAULT 0,
        ADD COLUMN to_ans TINYINT UNSIGNED NOT NULL DEFAULT 0,
        ADD COLUMN from_ok TINYINT UNSIGNED NOT NULL DEFAULT 0,
        ADD COLUMN to_ok TINYINT UNSIGNED NOT NULL DEFAULT 0,
        ADD COLUMN from_time INT NULL,
        ADD COLUMN to_time INT NULL,
        ADD COLUMN from_seen DATETIME NULL,
        ADD COLUMN to_seen DATETIME NULL");
}

/**
 * Živý souboj: krok stavu. Začne, až jsou oba ve hře; když se do 2 minut nesejdou,
 * změní se na klasickou výzvu na 3 dny. Kdo odpadne na víc než minutu, má zbytek otázek špatně.
 */
function srma_live_step(PDO $db, array $c): void {
    if ($c['kind'] !== 'live' || $c['status'] !== 'active') {
        return;
    }
    $id = (int)$c['id'];
    $now = srma_db_now($db);
    $seenF = $c['from_seen'] ? strtotime((string)$c['from_seen']) : 0;
    $seenT = $c['to_seen'] ? strtotime((string)$c['to_seen']) : 0;
    if (!$c['start_at']) {
        if ($seenF > $now - 8 && $seenT > $now - 8) {
            $db->prepare("UPDATE challenges SET start_at = NOW() + INTERVAL 4 SECOND, end_at = NOW() + INTERVAL 664 SECOND WHERE id = ? AND start_at IS NULL")
                ->execute([$id]);
        } elseif (strtotime((string)$c['accepted_at']) < $now - 120) {
            $db->prepare("UPDATE challenges SET kind = 'test', days = 3, start_at = NOW(), end_at = NOW() + INTERVAL 3 DAY WHERE id = ? AND start_at IS NULL")
                ->execute([$id]);
        }
        return;
    }
    $started = strtotime((string)$c['start_at']);
    $over = strtotime((string)$c['end_at']) <= $now;
    foreach (['from', 'to'] as $side) {
        $seen = $side === 'from' ? $seenF : $seenT;
        if ($c[$side . '_score'] === null && ($over || ($now > $started + 60 && $seen < $now - 60))) {
            $db->prepare("UPDATE challenges SET {$side}_score = {$side}_ok, {$side}_time = 600000 WHERE id = ? AND {$side}_score IS NULL")
                ->execute([$id]);
        }
    }
    $db->prepare("UPDATE challenges SET status = 'done' WHERE id = ? AND status = 'active' AND from_score IS NOT NULL AND to_score IS NOT NULL")
        ->execute([$id]);
}

/** Čas databáze (porovnáváme s časy uloženými v DB, ať nevadí jiné časové pásmo PHP) */
function srma_db_now(PDO $db): int {
    return (int)strtotime((string)$db->query('SELECT NOW()')->fetchColumn());
}

function srma_live_get(PDO $db, int $id, int $uid): ?array {
    $stmt = $db->prepare('SELECT * FROM challenges WHERE id = ? AND (from_id = ? OR to_id = ?)');
    $stmt->execute([$id, $uid, $uid]);
    $c = $stmt->fetch();
    return $c ?: null;
}

function srma_eff_streak($streak, $last): int {
    $last = (string)$last;
    if ($last === srma_today() || $last === srma_today(-1)) {
        return max(0, (int)$streak);
    }
    return 0;
}

function srma_user_stats(PDO $db, array $ids): array {
    $ids = array_values(array_unique(array_map('intval', $ids)));
    if (!$ids) {
        return [];
    }
    $in = implode(',', array_fill(0, count($ids), '?'));
    $stmt = $db->prepare("SELECT id, username, data FROM users WHERE id IN ($in)");
    $stmt->execute($ids);
    $out = [];
    foreach ($stmt->fetchAll() as $r) {
        $d = json_decode((string)$r['data'], true);
        if (!is_array($d)) {
            $d = [];
        }
        $out[(int)$r['id']] = [
            'id' => 'u' . $r['id'],
            'name' => $r['username'],
            'xp' => max(0, (int)($d['xp'] ?? 0)),
            'streak' => srma_board_value($d, 'streak', 'all'),
            'mastered' => is_array($d['masteredWordIds'] ?? null) ? count($d['masteredWordIds']) : 0,
            'levels' => is_array($d['completedLessons'] ?? null) ? count($d['completedLessons']) : 0,
        ];
    }
    return $out;
}

function srma_pair(int $a, int $b): array {
    return $a < $b ? [$a, $b] : [$b, $a];
}

function srma_are_friends(PDO $db, int $a, int $b): bool {
    [$x, $y] = srma_pair($a, $b);
    $stmt = $db->prepare("SELECT 1 FROM friendships WHERE user_a = ? AND user_b = ? AND status = 'accepted'");
    $stmt->execute([$x, $y]);
    return (bool)$stmt->fetchColumn();
}

/** Uzavře výzvy, kterým uplynul čas, a zapíše konečné skóre */
function srma_finalize_challenges(PDO $db, int $uid): void {
    $db->prepare("UPDATE challenges SET status = 'expired' WHERE status = 'pending' AND created_at < (NOW() - INTERVAL 3 DAY) AND (from_id = ? OR to_id = ?)")
        ->execute([$uid, $uid]);
    $db->prepare("UPDATE challenges SET status = 'expired' WHERE status = 'pending' AND kind = 'live' AND created_at < (NOW() - INTERVAL 2 MINUTE) AND (from_id = ? OR to_id = ?)")
        ->execute([$uid, $uid]);
    $stmt = $db->prepare("SELECT * FROM challenges WHERE status = 'active' AND kind = 'live' AND (from_id = ? OR to_id = ?)");
    $stmt->execute([$uid, $uid]);
    foreach ($stmt->fetchAll() as $c) {
        srma_live_step($db, $c);
    }
    $stmt = $db->prepare("SELECT * FROM challenges WHERE status = 'active' AND (from_id = ? OR to_id = ?)");
    $stmt->execute([$uid, $uid]);
    $now = srma_db_now($db); // end_at zapisuje databáze (NOW()), porovnáváme v jejím čase
    foreach ($stmt->fetchAll() as $c) {
        $ended = strtotime((string)$c['end_at']) <= $now;
        if ($c['kind'] === 'xp' && $ended) {
            $st = srma_user_stats($db, [(int)$c['from_id'], (int)$c['to_id']]);
            $fs = max(0, ($st[(int)$c['from_id']]['xp'] ?? 0) - (int)$c['from_start']);
            $ts = max(0, ($st[(int)$c['to_id']]['xp'] ?? 0) - (int)$c['to_start']);
            $db->prepare("UPDATE challenges SET status = 'done', from_score = ?, to_score = ? WHERE id = ? AND status = 'active'")
                ->execute([$fs, $ts, $c['id']]);
        } elseif ($c['kind'] === 'test' && ($ended || ($c['from_score'] !== null && $c['to_score'] !== null))) {
            $db->prepare("UPDATE challenges SET status = 'done' WHERE id = ? AND status = 'active'")->execute([$c['id']]);
        }
    }
}

function srma_challenge_out(array $c, int $uid, array $stats): array {
    $mine = (int)$c['from_id'] === $uid;
    $oppId = $mine ? (int)$c['to_id'] : (int)$c['from_id'];
    $myScore = $mine ? $c['from_score'] : $c['to_score'];
    $theirScore = $mine ? $c['to_score'] : $c['from_score'];
    $status = (string)$c['status'];
    if ($c['kind'] === 'xp' && $status === 'active') {
        $myStart = (int)($mine ? $c['from_start'] : $c['to_start']);
        $theirStart = (int)($mine ? $c['to_start'] : $c['from_start']);
        $myScore = max(0, ($stats[$uid]['xp'] ?? 0) - $myStart);
        $theirScore = max(0, ($stats[$oppId]['xp'] ?? 0) - $theirStart);
    }
    $winner = null;
    if ($status === 'done') {
        $m = $myScore === null ? -1 : (int)$myScore;
        $t = $theirScore === null ? -1 : (int)$theirScore;
        $winner = $m === $t ? 'draw' : ($m > $t ? 'me' : 'them');
        if ($winner === 'draw' && $c['kind'] === 'live') {
            $mt = (int)($mine ? $c['from_time'] : $c['to_time']);
            $tt = (int)($mine ? $c['to_time'] : $c['from_time']);
            $winner = $mt === $tt ? 'draw' : ($mt < $tt ? 'me' : 'them');
        }
    }
    $hideTheirs = ($c['kind'] === 'test' || $c['kind'] === 'live') && $status === 'active';
    return [
        'id' => (int)$c['id'],
        'kind' => $c['kind'],
        'status' => $status,
        'iAmChallenger' => $mine,
        'opponent' => ['id' => 'u' . $oppId, 'name' => $stats[$oppId]['name'] ?? 'Smazaný uživatel'],
        'days' => (int)$c['days'],
        'level' => $c['level'],
        'course' => (string)($c['course'] ?? ''),
        'seed' => (int)$c['seed'],
        'myScore' => $myScore === null ? null : (int)$myScore,
        'theirScore' => $hideTheirs || $theirScore === null ? null : (int)$theirScore,
        'mySubmitted' => $myScore !== null,
        'theirSubmitted' => $theirScore !== null,
        'createdAt' => $c['created_at'],
        'endAt' => $c['end_at'],
        'winner' => $winner,
        'myTime' => $c['kind'] === 'live' && $status === 'done' ? (int)($mine ? $c['from_time'] : $c['to_time']) : null,
        'theirTime' => $c['kind'] === 'live' && $status === 'done' ? (int)($mine ? $c['to_time'] : $c['from_time']) : null,
    ];
}

// --- Žebříček ---
if ($action === 'leaderboard') {
    $type = ($_GET['type'] ?? 'xp') === 'streak' ? 'streak' : 'xp';
    $course = preg_match('/^[a-z]{2,5}$/', (string)($_GET['course'] ?? '')) ? (string)$_GET['course'] : 'all';
    $rows = $db->query("SELECT id, username, data FROM users WHERE role <> 'Dítě' AND data LIKE '%\"leaderboardPublic\":true%'")->fetchAll();
    $list = [];
    foreach ($rows as $r) {
        $d = json_decode((string)$r['data'], true);
        if (!is_array($d) || ($d['leaderboardPublic'] ?? false) !== true || !empty($d['testAccount'])) {
            continue;
        }
        $val = srma_board_value($d, $type, $course);
        if ($course !== 'all' && $val <= 0) {
            continue;
        }
        $list[] = ['uid' => (int)$r['id'], 'name' => $r['username'], 'value' => $val];
    }
    usort($list, fn($a, $b) => $b['value'] <=> $a['value'] ?: $a['uid'] <=> $b['uid']);
    $top = [];
    $rank = 0;
    $prev = null;
    $myPos = null;
    foreach ($list as $i => $e) {
        if ($prev === null || $e['value'] !== $prev) {
            $rank = $i + 1;
            $prev = $e['value'];
        }
        if ($rank > 100) {
            break;
        }
        $top[] = ['rank' => $rank, 'name' => $e['name'], 'value' => $e['value'], 'isMe' => $e['uid'] === $myId];
        if ($e['uid'] === $myId) {
            $myPos = $rank;
        }
    }
    $myData = json_decode((string)$me['data'], true);
    $isPublic = is_array($myData) && ($myData['leaderboardPublic'] ?? false) === true;
    $myVal = is_array($myData) ? srma_board_value($myData, $type, $course) : 0;
    srma_json(['ok' => true, 'type' => $type, 'course' => $course, 'top' => $top, 'players' => count($list),
        'me' => ['public' => $isPublic, 'inTop' => $myPos !== null, 'value' => $myVal]]);
}

// --- Pozvánky ---
if ($action === 'invite_get') {
    $stmt = $db->prepare('SELECT code, uses FROM invites WHERE user_id = ?');
    $stmt->execute([$myId]);
    $row = $stmt->fetch();
    if (!$row) {
        $abc = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
        $code = '';
        for ($i = 0; $i < 10; $i++) {
            $code .= $abc[random_int(0, strlen($abc) - 1)];
        }
        $db->prepare('INSERT INTO invites (code, user_id, uses, created_at) VALUES (?, ?, 0, NOW())')->execute([$code, $myId]);
        $row = ['code' => $code, 'uses' => 0];
    }
    srma_json(['ok' => true, 'code' => $row['code'], 'uses' => (int)$row['uses']]);
}

// --- Přehled přátel a výzev ---
if ($action === 'overview') {
    srma_finalize_challenges($db, $myId);
    $stmt = $db->prepare('SELECT * FROM friendships WHERE user_a = ? OR user_b = ? ORDER BY id DESC');
    $stmt->execute([$myId, $myId]);
    $fr = $stmt->fetchAll();
    $stmt = $db->prepare("SELECT * FROM challenges WHERE (from_id = ? OR to_id = ?)
        AND (status IN ('pending','active') OR created_at > (NOW() - INTERVAL 30 DAY)) ORDER BY id DESC LIMIT 60");
    $stmt->execute([$myId, $myId]);
    $ch = $stmt->fetchAll();
    $ids = [$myId];
    foreach ($fr as $f) {
        $ids[] = (int)$f['user_a'];
        $ids[] = (int)$f['user_b'];
    }
    foreach ($ch as $c) {
        $ids[] = (int)$c['from_id'];
        $ids[] = (int)$c['to_id'];
    }
    $stats = srma_user_stats($db, $ids);
    $friends = [];
    $incoming = [];
    $outgoing = [];
    foreach ($fr as $f) {
        $other = (int)$f['user_a'] === $myId ? (int)$f['user_b'] : (int)$f['user_a'];
        if (!isset($stats[$other])) {
            continue;
        }
        if ($f['status'] === 'accepted') {
            $friends[] = $stats[$other];
        } elseif ((int)$f['requested_by'] === $myId) {
            $outgoing[] = ['id' => (int)$f['id'], 'name' => $stats[$other]['name']];
        } else {
            $incoming[] = ['id' => (int)$f['id'], 'name' => $stats[$other]['name']];
        }
    }
    usort($friends, fn($a, $b) => $b['xp'] <=> $a['xp']);
    $challenges = array_map(fn($c) => srma_challenge_out($c, $myId, $stats), $ch);
    srma_json(['ok' => true, 'me' => $stats[$myId] ?? null, 'friends' => $friends,
        'incoming' => $incoming, 'outgoing' => $outgoing, 'challenges' => $challenges]);
}

// --- Živý souboj: rychlá kontrola pozvánek (aplikace se ptá zhruba každých 20 s) ---
if ($action === 'live_poll') {
    $db->prepare("UPDATE challenges SET status = 'expired' WHERE status = 'pending' AND kind = 'live' AND created_at < (NOW() - INTERVAL 2 MINUTE) AND to_id = ?")
        ->execute([$myId]);
    $stmt = $db->prepare("SELECT c.id, c.course, c.level, u.username FROM challenges c JOIN users u ON u.id = c.from_id
        WHERE c.to_id = ? AND c.kind = 'live' AND c.status = 'pending' ORDER BY c.id DESC LIMIT 3");
    $stmt->execute([$myId]);
    $invites = array_map(fn($r) => ['id' => (int)$r['id'], 'from' => (string)$r['username'], 'course' => (string)$r['course'], 'level' => (string)$r['level']], $stmt->fetchAll());
    srma_json(['ok' => true, 'invites' => $invites]);
}

// --- Živý souboj: stav hry (oba hráči se ptají každé 1–2 s; zároveň hlásí „jsem tu“) ---
if ($action === 'live_state') {
    $id = (int)($_GET['id'] ?? 0);
    $c = srma_live_get($db, $id, $myId);
    if (!$c) {
        srma_fail('Souboj nenalezen.', 404);
    }
    $mine = (int)$c['from_id'] === $myId;
    $me = $mine ? 'from' : 'to';
    $th = $mine ? 'to' : 'from';
    if ($c['status'] === 'pending' && $c['kind'] === 'live' && strtotime((string)$c['created_at']) < srma_db_now($db) - 120) {
        $db->prepare("UPDATE challenges SET status = 'expired' WHERE id = ? AND status = 'pending'")->execute([$id]);
    }
    if ($c['status'] === 'active' && $c['kind'] === 'live') {
        $db->prepare("UPDATE challenges SET {$me}_seen = NOW() WHERE id = ?")->execute([$id]);
        $c = srma_live_get($db, $id, $myId);
        srma_live_step($db, $c);
    }
    $c = srma_live_get($db, $id, $myId);
    $nowDb = srma_db_now($db);
    $oppId = $mine ? (int)$c['to_id'] : (int)$c['from_id'];
    $st = srma_user_stats($db, [$oppId]);
    $seen = $c[$th . '_seen'] ? strtotime((string)$c[$th . '_seen']) : 0;
    $out = srma_challenge_out($c, $myId, srma_user_stats($db, [$myId, $oppId]));
    srma_json(['ok' => true, 'challenge' => $out,
        'startsIn' => $c['start_at'] ? strtotime((string)$c['start_at']) - $nowDb : null,
        'endsIn' => $c['end_at'] && $c['kind'] === 'live' ? strtotime((string)$c['end_at']) - $nowDb : null,
        'me' => ['ans' => (int)$c[$me . '_ans'], 'ok' => (int)$c[$me . '_ok'], 'done' => $c[$me . '_score'] !== null],
        'them' => ['name' => $st[$oppId]['name'] ?? 'Soupeř', 'ans' => (int)$c[$th . '_ans'], 'ok' => (int)$c[$th . '_ok'],
            'done' => $c[$th . '_score'] !== null, 'online' => $seen > $nowDb - 8]]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    srma_fail('Použij POST.', 405);
}
$in = srma_input(20000);

if ($action === 'set_public') {
    $data = srma_lock_user_data($db, $myId);
    $data['leaderboardPublic'] = !empty($in['public']);
    $db->prepare('UPDATE users SET data = ? WHERE id = ?')->execute([json_encode($data, JSON_UNESCAPED_UNICODE), $myId]);
    srma_json(['ok' => true, 'public' => $data['leaderboardPublic']]);
}

if ($action === 'invite_accept') {
    $name = srma_use_invite($db, $myId, $in['code'] ?? null, false);
    if ($name === null) {
        srma_fail('Pozvánka není platná.', 404);
    }
    srma_json(['ok' => true, 'name' => $name]);
}

if ($action === 'friend_request') {
    $name = trim((string)($in['username'] ?? ''));
    if ($name === '' || mb_strlen($name) > 60) {
        srma_fail('Zadej přezdívku kamaráda.');
    }
    $stmt = $db->prepare('SELECT id FROM users WHERE LOWER(username) = LOWER(?) AND role <> ?');
    $stmt->execute([$name, 'Dítě']);
    $other = (int)$stmt->fetchColumn();
    if (!$other) {
        srma_fail('Uživatele s touto přezdívkou jsme nenašli.', 404);
    }
    if ($other === $myId) {
        srma_fail('Sám sebe si do přátel přidat nemůžeš.');
    }
    $stmt = $db->prepare("SELECT COUNT(*) FROM friendships WHERE requested_by = ? AND status = 'pending'");
    $stmt->execute([$myId]);
    if ((int)$stmt->fetchColumn() >= 20) {
        srma_fail('Máš rozesláno hodně nevyřízených žádostí. Počkej, až je kamarádi potvrdí.', 429);
    }
    [$a, $b] = srma_pair($myId, $other);
    $stmt = $db->prepare('SELECT * FROM friendships WHERE user_a = ? AND user_b = ?');
    $stmt->execute([$a, $b]);
    $ex = $stmt->fetch();
    if ($ex) {
        if ($ex['status'] === 'accepted') {
            srma_fail('Už jste přátelé.');
        }
        if ((int)$ex['requested_by'] !== $myId) {
            // druhá strana už žádost poslala – rovnou potvrdit
            $db->prepare("UPDATE friendships SET status = 'accepted' WHERE id = ?")->execute([$ex['id']]);
            srma_json(['ok' => true, 'accepted' => true]);
        }
        srma_fail('Žádost už jsi poslal(a), čeká na potvrzení.');
    }
    $db->prepare("INSERT INTO friendships (user_a, user_b, requested_by, status, created_at) VALUES (?, ?, ?, 'pending', NOW())")
        ->execute([$a, $b, $myId]);
    srma_json(['ok' => true, 'accepted' => false]);
}

if ($action === 'friend_respond') {
    $id = (int)($in['id'] ?? 0);
    $stmt = $db->prepare("SELECT * FROM friendships WHERE id = ? AND status = 'pending' AND requested_by <> ? AND (user_a = ? OR user_b = ?)");
    $stmt->execute([$id, $myId, $myId, $myId]);
    if (!$stmt->fetch()) {
        srma_fail('Žádost už neexistuje.', 404);
    }
    if (!empty($in['accept'])) {
        $db->prepare("UPDATE friendships SET status = 'accepted' WHERE id = ?")->execute([$id]);
    } else {
        $db->prepare('DELETE FROM friendships WHERE id = ?')->execute([$id]);
    }
    srma_json(['ok' => true]);
}

if ($action === 'friend_remove') {
    $other = srma_user_db_id((string)($in['userId'] ?? ''));
    [$a, $b] = srma_pair($myId, $other);
    $db->prepare('DELETE FROM friendships WHERE user_a = ? AND user_b = ?')->execute([$a, $b]);
    $db->prepare("UPDATE challenges SET status = 'cancelled' WHERE status IN ('pending','active') AND ((from_id = ? AND to_id = ?) OR (from_id = ? AND to_id = ?))")
        ->execute([$myId, $other, $other, $myId]);
    srma_json(['ok' => true]);
}

if ($action === 'friend_cancel') {
    $db->prepare("DELETE FROM friendships WHERE id = ? AND requested_by = ? AND status = 'pending'")->execute([(int)($in['id'] ?? 0), $myId]);
    srma_json(['ok' => true]);
}

if ($action === 'challenge_create') {
    $other = srma_user_db_id((string)($in['friendId'] ?? ''));
    if (!$other || !srma_are_friends($db, $myId, $other)) {
        srma_fail('Vyzvat můžeš jen kamaráda.', 403);
    }
    $kind = in_array($in['kind'] ?? '', ['test', 'live'], true) ? (string)$in['kind'] : 'xp';
    $days = $kind === 'xp' ? (in_array((int)($in['days'] ?? 7), [3, 7], true) ? (int)$in['days'] : 7) : 3;
    $level = in_array($in['level'] ?? '', SRMA_LEVELS, true) ? $in['level'] : 'A1';
    $course = in_array($in['course'] ?? '', SRMA_COURSES, true) ? (string)$in['course'] : 'de';
    if ($kind === 'live') {
        $stmt = $db->prepare("SELECT COUNT(*) FROM challenges WHERE kind = 'live' AND (status = 'pending' OR (status = 'active' AND (start_at IS NULL OR end_at > NOW()))) AND (from_id = ? OR to_id = ?)");
        $stmt->execute([$myId, $myId]);
        if ((int)$stmt->fetchColumn() > 0) {
            srma_fail('Už máš rozběhnutý jiný živý souboj. Nejdřív ho dokonči.', 429);
        }
    }
    $stmt = $db->prepare("SELECT COUNT(*) FROM challenges WHERE status IN ('pending','active') AND (from_id = ? OR to_id = ?)");
    $stmt->execute([$myId, $myId]);
    if ((int)$stmt->fetchColumn() >= 10) {
        srma_fail('Máš rozběhnutých už 10 výzev. Nejdřív nějakou dokonči.', 429);
    }
    $db->prepare("INSERT INTO challenges (from_id, to_id, kind, status, days, level, seed, course, created_at) VALUES (?, ?, ?, 'pending', ?, ?, ?, ?, NOW())")
        ->execute([$myId, $other, $kind, $days, $kind === 'xp' ? '' : $level, random_int(1, 2000000000), $kind === 'xp' ? '' : $course]);
    srma_json(['ok' => true, 'id' => (int)$db->lastInsertId()]);
}

if ($action === 'challenge_respond') {
    $id = (int)($in['id'] ?? 0);
    $stmt = $db->prepare("SELECT * FROM challenges WHERE id = ? AND to_id = ? AND status = 'pending'");
    $stmt->execute([$id, $myId]);
    $c = $stmt->fetch();
    if (!$c) {
        srma_fail('Výzva už neplatí.', 404);
    }
    if (empty($in['accept'])) {
        $db->prepare("UPDATE challenges SET status = 'declined' WHERE id = ?")->execute([$id]);
        srma_json(['ok' => true]);
    }
    if ($c['kind'] === 'live') {
        if (strtotime((string)$c['created_at']) < srma_db_now($db) - 120) {
            $db->prepare("UPDATE challenges SET status = 'expired' WHERE id = ?")->execute([$id]);
            srma_fail('Pozvánka na živý souboj už vypršela.', 410);
        }
        $db->prepare("UPDATE challenges SET status = 'active', accepted_at = NOW(), to_seen = NOW() WHERE id = ? AND status = 'pending'")->execute([$id]);
        srma_json(['ok' => true, 'id' => $id, 'course' => (string)$c['course']]);
    }
    $st = srma_user_stats($db, [(int)$c['from_id'], $myId]);
    $db->prepare("UPDATE challenges SET status = 'active', start_at = NOW(), end_at = NOW() + INTERVAL ? DAY, from_start = ?, to_start = ? WHERE id = ?")
        ->execute([(int)$c['days'], $st[(int)$c['from_id']]['xp'] ?? 0, $st[$myId]['xp'] ?? 0, $id]);
    srma_json(['ok' => true]);
}

if ($action === 'challenge_cancel') {
    $id = (int)($in['id'] ?? 0);
    $db->prepare("UPDATE challenges SET status = 'cancelled' WHERE id = ? AND from_id = ? AND status = 'pending'")->execute([$id, $myId]);
    srma_json(['ok' => true]);
}

if ($action === 'challenge_submit') {
    $id = (int)($in['id'] ?? 0);
    $score = (int)($in['score'] ?? -1);
    if ($score < 0 || $score > SRMA_TEST_QUESTIONS) {
        srma_fail('Neplatný výsledek.');
    }
    $stmt = $db->prepare("SELECT * FROM challenges WHERE id = ? AND kind = 'test' AND status = 'active' AND end_at > NOW() AND (from_id = ? OR to_id = ?)");
    $stmt->execute([$id, $myId, $myId]);
    $c = $stmt->fetch();
    if (!$c) {
        srma_fail('Výzva už neběží.', 404);
    }
    $col = (int)$c['from_id'] === $myId ? 'from_score' : 'to_score';
    $db->prepare("UPDATE challenges SET $col = ? WHERE id = ? AND $col IS NULL")->execute([$score, $id]);
    srma_finalize_challenges($db, $myId);
    srma_json(['ok' => true]);
}

// --- Živý souboj: průběh hráče (po každé odpovědi) ---
if ($action === 'live_progress') {
    $id = (int)($in['id'] ?? 0);
    $c = srma_live_get($db, $id, $myId);
    if (!$c || $c['kind'] !== 'live' || $c['status'] !== 'active' || !$c['start_at']) {
        srma_fail('Souboj už neběží.', 404);
    }
    $me = (int)$c['from_id'] === $myId ? 'from' : 'to';
    if ($c[$me . '_score'] !== null) {
        srma_json(['ok' => true]);
    }
    $ans = (int)($in['ans'] ?? 0);
    $ok = (int)($in['ok'] ?? 0);
    $oldAns = (int)$c[$me . '_ans'];
    $oldOk = (int)$c[$me . '_ok'];
    // průběh jen roste a správných odpovědí nepřibude víc než odpovědí
    if ($ans < $oldAns || $ans > SRMA_TEST_QUESTIONS || $ok < $oldOk || $ok > $ans || $ok - $oldOk > $ans - $oldAns) {
        srma_fail('Neplatný průběh.');
    }
    $done = !empty($in['done']) || $ans === SRMA_TEST_QUESTIONS;
    $time = max(0, min(600000, (int)($in['timeMs'] ?? 600000)));
    if ($done) {
        $db->prepare("UPDATE challenges SET {$me}_ans = ?, {$me}_ok = ?, {$me}_score = ?, {$me}_time = ?, {$me}_seen = NOW() WHERE id = ? AND {$me}_score IS NULL")
            ->execute([$ans, $ok, $ok, $time, $id]);
    } else {
        $db->prepare("UPDATE challenges SET {$me}_ans = ?, {$me}_ok = ?, {$me}_seen = NOW() WHERE id = ? AND {$me}_score IS NULL")
            ->execute([$ans, $ok, $id]);
    }
    srma_live_step($db, srma_live_get($db, $id, $myId));
    srma_json(['ok' => true]);
}

srma_fail('Neznámá akce.', 404);
