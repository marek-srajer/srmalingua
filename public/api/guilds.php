<?php
/**
 * SrmaLingua – Cechy
 * GET  guilds.php?action=overview               můj cech (členové, žádosti, pokladna), moje žádosti, ceník
 * GET  guilds.php?action=list&q=…               hledání cechů ke vstupu
 * GET  guilds.php?action=leaderboard&period=all|week   top 100 cechů
 * POST guilds.php?action=create   {name, description, course}   za 100 osobních XP
 * POST guilds.php?action=request  {guildId}      žádost o vstup
 * POST guilds.php?action=cancel   {guildId}      zrušení vlastní žádosti
 * POST guilds.php?action=respond  {requestId, accept}   (zakladatel / zástupce)
 * POST guilds.php?action=leave
 * POST guilds.php?action=kick     {userId}       (zakladatel; zástupce jen řadové členy)
 * POST guilds.php?action=set_role {userId, role: officer|member}  (zakladatel)
 * POST guilds.php?action=transfer {userId}       předání vedení (zakladatel)
 * POST guilds.php?action=expand                  +1 místo za XP z pokladny (zakladatel / zástupce)
 * POST guilds.php?action=update   {description}  (zakladatel / zástupce)
 * POST guilds.php?action=admin_delete {guildId}  (Admin – nevhodný název)
 */

require __DIR__ . '/db.php';

$action = (string)($_GET['action'] ?? 'overview');
$me = srma_require_user();
srma_forbid_child($me);
$myId = (int)$me['id'];
$db = srma_db();
srma_guild_tables($db);

const SRMA_GUILD_MAX_OPEN_REQUESTS = 5;

function srma_guild_of(PDO $db, int $userId): ?array {
    $stmt = $db->prepare('SELECT g.*, m.role AS my_role FROM guild_members m JOIN guilds g ON g.id = m.guild_id WHERE m.user_id = ?');
    $stmt->execute([$userId]);
    $g = $stmt->fetch();
    return $g ?: null;
}

function srma_guild_count(PDO $db, int $guildId): int {
    $stmt = $db->prepare('SELECT COUNT(*) FROM guild_members WHERE guild_id = ?');
    $stmt->execute([$guildId]);
    return (int)$stmt->fetchColumn();
}

function srma_guild_week_xp(PDO $db, int $guildId): int {
    $stmt = $db->prepare('SELECT COALESCE(SUM(xp), 0) FROM guild_contrib WHERE guild_id = ? AND week_key = ?');
    $stmt->execute([$guildId, srma_week_key()]);
    return (int)$stmt->fetchColumn();
}

/** Název cechu nesmí být vulgární ani vypadat jako tým SrmaLingua; popis jen bez vulgarit */
function srma_guild_text_ok(string $text, bool $isName): ?string {
    if (preg_match('/[<>\x00-\x1F\x7F]/u', $text)) {
        return 'Text obsahuje nepovolené znaky.';
    }
    if ($isName && srma_name_problem($text) !== null) {
        return 'Tento název nelze použít (nevhodné slovo nebo záměna s týmem SrmaLingua).';
    }
    return srma_text_vulgar($text) ? 'Text obsahuje nevhodné slovo.' : null;
}

/** Člen v mém cechu (nebo chyba) */
function srma_guild_member(PDO $db, int $guildId, int $userId): array {
    $stmt = $db->prepare('SELECT * FROM guild_members WHERE guild_id = ? AND user_id = ?');
    $stmt->execute([$guildId, $userId]);
    $m = $stmt->fetch();
    if (!$m) {
        srma_fail('Tento hráč v cechu není.', 404);
    }
    return $m;
}

// ---------------------------------------------------------------------------
if ($action === 'overview') {
    $g = srma_guild_of($db, $myId);
    $out = ['ok' => true, 'createCost' => SRMA_GUILD_CREATE_COST, 'maxCapacity' => SRMA_GUILD_MAX_CAPACITY, 'guild' => null, 'myRequests' => []];
    if ($g) {
        $gid = (int)$g['id'];
        $stmt = $db->prepare("SELECT m.user_id, m.role, m.xp_contrib, m.joined_at, u.username,
                COALESCE((SELECT SUM(c.xp) FROM guild_contrib c WHERE c.guild_id = m.guild_id AND c.user_id = m.user_id AND c.week_key = ?), 0) AS week_xp
            FROM guild_members m JOIN users u ON u.id = m.user_id WHERE m.guild_id = ?
            ORDER BY FIELD(m.role, 'leader', 'officer', 'member'), m.xp_contrib DESC");
        $stmt->execute([srma_week_key(), $gid]);
        $members = array_map(fn($r) => [
            'id' => 'u' . $r['user_id'],
            'name' => $r['username'],
            'role' => $r['role'],
            'xp' => (int)$r['xp_contrib'],
            'weekXp' => (int)$r['week_xp'],
            'joined' => substr((string)$r['joined_at'], 0, 10),
            'isMe' => (int)$r['user_id'] === $myId,
        ], $stmt->fetchAll());
        $requests = [];
        if ($g['my_role'] !== 'member') {
            $stmt = $db->prepare('SELECT r.id, r.created_at, u.username FROM guild_requests r JOIN users u ON u.id = r.user_id WHERE r.guild_id = ? ORDER BY r.id');
            $stmt->execute([$gid]);
            $requests = array_map(fn($r) => ['id' => (int)$r['id'], 'name' => $r['username'], 'date' => substr((string)$r['created_at'], 0, 10)], $stmt->fetchAll());
        }
        $stmt = $db->prepare('SELECT l.kind, l.detail, l.created_at, u.username FROM guild_log l LEFT JOIN users u ON u.id = l.user_id WHERE l.guild_id = ? ORDER BY l.id DESC LIMIT 15');
        $stmt->execute([$gid]);
        $log = array_map(fn($r) => ['kind' => $r['kind'], 'detail' => $r['detail'], 'name' => $r['username'], 'date' => substr((string)$r['created_at'], 0, 16)], $stmt->fetchAll());
        $out['guild'] = [
            'id' => $gid,
            'name' => $g['name'],
            'description' => $g['description'],
            'capacity' => (int)$g['capacity'],
            'xpTotal' => (int)$g['xp_total'],
            'xpBank' => (int)$g['xp_bank'],
            'weekXp' => srma_guild_week_xp($db, $gid),
            'slotPrice' => srma_guild_slot_price((int)$g['capacity']),
            'myRole' => $g['my_role'],
            'members' => $members,
            'requests' => $requests,
            'log' => $log,
            'created' => substr((string)$g['created_at'], 0, 10),
        ];
    } else {
        $stmt = $db->prepare('SELECT r.guild_id, g.name FROM guild_requests r JOIN guilds g ON g.id = r.guild_id WHERE r.user_id = ? ORDER BY r.id');
        $stmt->execute([$myId]);
        $out['myRequests'] = array_map(fn($r) => ['guildId' => (int)$r['guild_id'], 'name' => $r['name']], $stmt->fetchAll());
    }
    srma_json($out);
}

if ($action === 'list') {
    $q = mb_substr(trim((string)($_GET['q'] ?? '')), 0, 40);
    $sql = 'SELECT g.id, g.name, g.description, g.capacity, g.xp_total, (SELECT COUNT(*) FROM guild_members m WHERE m.guild_id = g.id) AS members FROM guilds g';
    $args = [];
    if ($q !== '') {
        $sql .= ' WHERE g.name LIKE ?';
        $args[] = '%' . str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $q) . '%';
    }
    $sql .= ' ORDER BY g.xp_total DESC, g.id LIMIT 30';
    $stmt = $db->prepare($sql);
    $stmt->execute($args);
    srma_json(['ok' => true, 'guilds' => array_map(fn($r) => [
        'id' => (int)$r['id'], 'name' => $r['name'], 'description' => $r['description'],
        'members' => (int)$r['members'], 'capacity' => (int)$r['capacity'], 'xpTotal' => (int)$r['xp_total'],
    ], $stmt->fetchAll())]);
}

if ($action === 'leaderboard') {
    $period = ($_GET['period'] ?? 'all') === 'week' ? 'week' : 'all';
    if ($period === 'week') {
        $stmt = $db->prepare('SELECT g.id, g.name, SUM(c.xp) AS value, (SELECT COUNT(*) FROM guild_members m WHERE m.guild_id = g.id) AS members
            FROM guild_contrib c JOIN guilds g ON g.id = c.guild_id WHERE c.week_key = ? GROUP BY g.id, g.name HAVING value > 0 ORDER BY value DESC, g.id LIMIT 100');
        $stmt->execute([srma_week_key()]);
    } else {
        $stmt = $db->query('SELECT g.id, g.name, g.xp_total AS value, (SELECT COUNT(*) FROM guild_members m WHERE m.guild_id = g.id) AS members
            FROM guilds g ORDER BY g.xp_total DESC, g.id LIMIT 100');
    }
    $mine = srma_guild_of($db, $myId);
    $rank = 0;
    $prev = null;
    $top = [];
    foreach ($stmt->fetchAll() as $i => $r) {
        $v = (int)$r['value'];
        if ($prev === null || $v !== $prev) {
            $rank = $i + 1;
            $prev = $v;
        }
        $top[] = ['rank' => $rank, 'name' => $r['name'], 'value' => $v, 'members' => (int)$r['members'], 'isMine' => $mine && (int)$mine['id'] === (int)$r['id']];
    }
    srma_json(['ok' => true, 'period' => $period, 'week' => srma_week_key(), 'top' => $top]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    srma_fail('Použij POST.', 405);
}
$in = srma_input(20000);

if ($action === 'admin_delete') {
    if ($me['role'] !== 'Admin') {
        srma_fail('Nemáš oprávnění.', 403);
    }
    $gid = (int)($in['guildId'] ?? 0);
    $stmt = $db->prepare('SELECT user_id FROM guild_members WHERE guild_id = ?');
    $stmt->execute([$gid]);
    foreach ($stmt->fetchAll(PDO::FETCH_COLUMN) as $uid) {
        $db->prepare('DELETE FROM guild_members WHERE user_id = ?')->execute([(int)$uid]);
    }
    foreach (['guild_requests', 'guild_contrib', 'guild_log'] as $t) {
        $db->prepare("DELETE FROM $t WHERE guild_id = ?")->execute([$gid]);
    }
    $db->prepare('DELETE FROM guilds WHERE id = ?')->execute([$gid]);
    srma_log('guild_admin_delete', 'u' . $myId, 'cech ' . $gid);
    srma_json(['ok' => true]);
}

if ($action === 'create') {
    if (srma_guild_of($db, $myId)) {
        srma_fail('Už jsi členem cechu. Nejdřív z něj musíš odejít.', 409);
    }
    $name = trim(preg_replace('/\s+/u', ' ', (string)($in['name'] ?? '')));
    $desc = trim(preg_replace('/\s+/u', ' ', (string)($in['description'] ?? '')));
    if (mb_strlen($name) < 3 || mb_strlen($name) > 30) {
        srma_fail('Název cechu musí mít 3 až 30 znaků.', 422);
    }
    if (mb_strlen($desc) > 160) {
        srma_fail('Popis může mít nejvýš 160 znaků.', 422);
    }
    if (($p = srma_guild_text_ok($name, true)) !== null || ($desc !== '' && ($p = srma_guild_text_ok($desc, false)) !== null)) {
        srma_fail($p, 422);
    }
    $stmt = $db->prepare('SELECT COUNT(*) FROM guilds WHERE LOWER(name) = LOWER(?)');
    $stmt->execute([$name]);
    if ((int)$stmt->fetchColumn() > 0) {
        srma_fail('Cech s tímto názvem už existuje.', 409);
    }
    // 100 osobních XP: z celkového součtu i z XP právě otevřeného kurzu
    $data = srma_lock_user_data($db, $myId);
    if ((int)($data['xp'] ?? 0) < SRMA_GUILD_CREATE_COST) {
        srma_fail('Na založení cechu potřebuješ ' . SRMA_GUILD_CREATE_COST . ' XP.', 422);
    }
    $course = preg_match('/^[a-z]{2,5}$/', (string)($in['course'] ?? '')) ? (string)$in['course'] : 'de';
    $data['xp'] = (int)$data['xp'] - SRMA_GUILD_CREATE_COST;
    if (is_array($data['courses'][$course] ?? null)) {
        $data['courses'][$course]['xp'] = max(0, (int)($data['courses'][$course]['xp'] ?? 0) - SRMA_GUILD_CREATE_COST);
    }
    $db->beginTransaction();
    $db->prepare('UPDATE users SET data = ? WHERE id = ?')->execute([json_encode($data, JSON_UNESCAPED_UNICODE), $myId]);
    $db->prepare('INSERT INTO guilds (name, description, owner_id, capacity, created_at) VALUES (?, ?, ?, ?, NOW())')
        ->execute([$name, $desc, $myId, SRMA_GUILD_START_CAPACITY]);
    $gid = (int)$db->lastInsertId();
    $db->prepare("INSERT INTO guild_members (user_id, guild_id, role, joined_at) VALUES (?, ?, 'leader', NOW())")->execute([$myId, $gid]);
    $db->prepare('DELETE FROM guild_requests WHERE user_id = ?')->execute([$myId]);
    srma_guild_log($db, $gid, $myId, 'created', $name);
    $db->commit();
    srma_log('guild_create', 'u' . $myId, $name);
    srma_json(['ok' => true, 'xp' => $data['xp'], 'cost' => SRMA_GUILD_CREATE_COST]);
}

if ($action === 'request') {
    if (srma_guild_of($db, $myId)) {
        srma_fail('Už jsi členem cechu.', 409);
    }
    $gid = (int)($in['guildId'] ?? 0);
    $stmt = $db->prepare('SELECT id FROM guilds WHERE id = ?');
    $stmt->execute([$gid]);
    if (!$stmt->fetchColumn()) {
        srma_fail('Cech neexistuje.', 404);
    }
    $stmt = $db->prepare('SELECT COUNT(*) FROM guild_requests WHERE user_id = ?');
    $stmt->execute([$myId]);
    if ((int)$stmt->fetchColumn() >= SRMA_GUILD_MAX_OPEN_REQUESTS) {
        srma_fail('Můžeš mít najednou nejvýš ' . SRMA_GUILD_MAX_OPEN_REQUESTS . ' žádostí.', 429);
    }
    $db->prepare('INSERT IGNORE INTO guild_requests (guild_id, user_id, created_at) VALUES (?, ?, NOW())')->execute([$gid, $myId]);
    srma_json(['ok' => true]);
}

if ($action === 'cancel') {
    $db->prepare('DELETE FROM guild_requests WHERE guild_id = ? AND user_id = ?')->execute([(int)($in['guildId'] ?? 0), $myId]);
    srma_json(['ok' => true]);
}

// --- Akce uvnitř vlastního cechu ---
$g = srma_guild_of($db, $myId);
if (!$g) {
    srma_fail('Nejsi členem žádného cechu.', 404);
}
$gid = (int)$g['id'];
$myRole = (string)$g['my_role'];
$isLeader = $myRole === 'leader';
$isStaff = $myRole === 'leader' || $myRole === 'officer';

if ($action === 'leave') {
    srma_guild_remove_member($db, $myId, 'leave');
    srma_json(['ok' => true]);
}

if ($action === 'respond') {
    if (!$isStaff) {
        srma_fail('Žádosti vyřizuje zakladatel nebo zástupce.', 403);
    }
    $stmt = $db->prepare('SELECT * FROM guild_requests WHERE id = ? AND guild_id = ?');
    $stmt->execute([(int)($in['requestId'] ?? 0), $gid]);
    $r = $stmt->fetch();
    if (!$r) {
        srma_fail('Žádost už neexistuje.', 404);
    }
    $uid = (int)$r['user_id'];
    if (!empty($in['accept'])) {
        srma_lock($db, 'guild_' . $gid);
        if (srma_guild_count($db, $gid) >= (int)$g['capacity']) {
            srma_fail('Cech je plný. Nejdřív ho rozšiř o další místo.', 409);
        }
        if (srma_guild_of($db, $uid)) {
            $db->prepare('DELETE FROM guild_requests WHERE id = ?')->execute([(int)$r['id']]);
            srma_fail('Hráč mezitím vstoupil do jiného cechu.', 409);
        }
        $db->prepare("INSERT INTO guild_members (user_id, guild_id, role, joined_at) VALUES (?, ?, 'member', NOW())")->execute([$uid, $gid]);
        $db->prepare('DELETE FROM guild_requests WHERE user_id = ?')->execute([$uid]);
        srma_guild_log($db, $gid, $uid, 'joined');
    } else {
        $db->prepare('DELETE FROM guild_requests WHERE id = ?')->execute([(int)$r['id']]);
    }
    srma_json(['ok' => true]);
}

if ($action === 'kick') {
    $uid = srma_user_db_id((string)($in['userId'] ?? ''));
    $m = srma_guild_member($db, $gid, $uid);
    if ($uid === $myId || $m['role'] === 'leader' || !$isStaff || ($myRole === 'officer' && $m['role'] !== 'member')) {
        srma_fail('Tohoto člena vyloučit nemůžeš.', 403);
    }
    srma_guild_remove_member($db, $uid, 'kicked');
    srma_json(['ok' => true]);
}

if ($action === 'set_role') {
    $uid = srma_user_db_id((string)($in['userId'] ?? ''));
    $role = (string)($in['role'] ?? '');
    $m = srma_guild_member($db, $gid, $uid);
    if (!$isLeader || $uid === $myId || !in_array($role, ['officer', 'member'], true) || $m['role'] === 'leader') {
        srma_fail('Role může měnit jen zakladatel.', 403);
    }
    $db->prepare('UPDATE guild_members SET role = ? WHERE user_id = ?')->execute([$role, $uid]);
    srma_guild_log($db, $gid, $uid, $role === 'officer' ? 'promoted' : 'demoted');
    srma_json(['ok' => true]);
}

if ($action === 'transfer') {
    $uid = srma_user_db_id((string)($in['userId'] ?? ''));
    srma_guild_member($db, $gid, $uid);
    if (!$isLeader || $uid === $myId) {
        srma_fail('Vedení může předat jen zakladatel.', 403);
    }
    $db->prepare("UPDATE guild_members SET role = 'officer' WHERE user_id = ?")->execute([$myId]);
    $db->prepare("UPDATE guild_members SET role = 'leader' WHERE user_id = ?")->execute([$uid]);
    $db->prepare('UPDATE guilds SET owner_id = ? WHERE id = ?')->execute([$uid, $gid]);
    srma_guild_log($db, $gid, $uid, 'new_leader');
    srma_json(['ok' => true]);
}

if ($action === 'expand') {
    if (!$isStaff) {
        srma_fail('Rozšířit cech může zakladatel nebo zástupce.', 403);
    }
    $price = srma_guild_slot_price((int)$g['capacity']);
    if ($price === null) {
        srma_fail('Cech už má maximum ' . SRMA_GUILD_MAX_CAPACITY . ' míst.', 409);
    }
    // podmínka v UPDATE: dvě souběžná kliknutí nezaplatí dvakrát ani nepřekročí maximum
    $stmt = $db->prepare('UPDATE guilds SET capacity = capacity + 1, xp_bank = xp_bank - ? WHERE id = ? AND capacity = ? AND xp_bank >= ?');
    $stmt->execute([$price, $gid, (int)$g['capacity'], $price]);
    if ($stmt->rowCount() !== 1) {
        srma_fail('V pokladně cechu není dost XP (potřeba ' . $price . ').', 422);
    }
    srma_guild_log($db, $gid, $myId, 'expanded', ((int)$g['capacity'] + 1) . ' míst za ' . $price . ' XP');
    srma_json(['ok' => true]);
}

if ($action === 'update') {
    if (!$isStaff) {
        srma_fail('Popis mění zakladatel nebo zástupce.', 403);
    }
    $desc = trim(preg_replace('/\s+/u', ' ', (string)($in['description'] ?? '')));
    if (mb_strlen($desc) > 160) {
        srma_fail('Popis může mít nejvýš 160 znaků.', 422);
    }
    if ($desc !== '' && ($p = srma_guild_text_ok($desc, false)) !== null) {
        srma_fail($p, 422);
    }
    $db->prepare('UPDATE guilds SET description = ? WHERE id = ?')->execute([$desc, $gid]);
    srma_json(['ok' => true]);
}

srma_fail('Neznámá akce.', 404);
