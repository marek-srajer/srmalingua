<?php
/**
 * SrmaLingua – Správa uživatelů (jen Admin)
 * GET  users.php                    seznam všech uživatelů
 * POST users.php?action=update      {id, role?, changes?: {unlockedAll, testAccount, completedLessons, xpAdd, streakAdd, reset}}
 * POST users.php?action=delete      {id}
 */

require __DIR__ . '/db.php';

$me = srma_require_user();
if (!srma_can($me['role'], 'manage_users')) {
    srma_fail('Nemáš oprávnění.', 403);
}
$db = srma_db();
$action = $_GET['action'] ?? 'list';

if ($action === 'list') {
    srma_ensure_parent_column($db);
    $rows = $db->query('SELECT * FROM users ORDER BY id')->fetchAll();
    $names = [];
    foreach ($rows as $r) {
        $names[(int)$r['id']] = $r['username'];
    }
    $out = [];
    foreach ($rows as $r) {
        $u = srma_user_out($r);
        // před zavedením last_seen (30. 11. 2026) aspoň datum poslední změny účtu
        $u['lastSeen'] = (string)($r['last_seen'] ?? '') ?: substr((string)($r['updated_at'] ?? ''), 0, 10);
        if ($r['role'] === 'Dítě') {
            // interní e-mail dítěte se nezobrazuje, ukáže se rodič
            $u['email'] = '';
            $u['parentName'] = (string)($names[(int)($r['parent_id'] ?? 0)] ?? '');
        }
        $out[] = $u;
    }
    srma_json(['ok' => true, 'users' => $out]);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    srma_fail('Použij POST.', 405);
}
$in = srma_input();

if ($action === 'update') {
    // Admin mění jen roli a vybrané údaje; zbytek postupu zůstává tak, jak je v databázi
    // (dřív se posílal celý postup z načteného panelu a přepsal, co se uživatel mezitím naučil).
    $id = srma_user_db_id((string)($in['id'] ?? ''));
    $st = $db->prepare('SELECT * FROM users WHERE id = ?');
    $st->execute([$id]);
    $row = $st->fetch();
    if (!$row) {
        srma_fail('Uživatel neexistuje.', 404);
    }
    $role = isset($in['role']) ? (string)$in['role'] : (string)$row['role'];
    if ($row['role'] === 'Dítě') {
        if ($role !== 'Dítě') {
            srma_fail('Roli dětského profilu nelze měnit.');
        }
    } elseif (!in_array($role, SRMA_ROLES, true)) {
        srma_fail('Neplatná role.');
    }
    if ($id === (int)$me['id'] && $role !== 'Admin') {
        srma_fail('Sám sobě roli Admin odebrat nemůžeš.');
    }
    $data = srma_lock_user_data($db, $id);
    $ch = is_array($in['changes'] ?? null) ? $in['changes'] : [];
    if ($ch && ($row['role'] ?? '') === 'Dítě') {
        srma_fail('U dětského profilu se postup nemění.', 400);
    }
    // postup je po jazycích (data.courses); aplikace ho čte odtud, pole nahoře jen zrcadlí – měníme obojí
    $apply = function (array &$b, bool $reset) use ($ch): void {
        if ($reset) {
            $b['xp'] = 0;
            $b['streak'] = 0;
            $b['completedLessons'] = [];
            $b['unlockedAll'] = false;
            $b['masteredWordIds'] = [];
            $b['practicingWordIds'] = [];
            return;
        }
        if (array_key_exists('unlockedAll', $ch)) {
            $b['unlockedAll'] = (bool)$ch['unlockedAll'];
        }
        if (isset($ch['completedLessons']) && is_array($ch['completedLessons'])) {
            $ids = array_values(array_filter(array_map('strval', array_slice($ch['completedLessons'], 0, 5000)), fn($x) => $x !== '' && strlen($x) <= 60));
            $old = is_array($b['completedLessons'] ?? null) ? $b['completedLessons'] : [];
            // prázdný seznam = vynulovat, jinak jen přidat (nic se neztratí)
            $b['completedLessons'] = $ids ? array_values(array_unique(array_merge($old, $ids))) : [];
        }
        foreach (['xpAdd' => 'xp', 'streakAdd' => 'streak'] as $k => $field) {
            if (isset($ch[$k])) {
                $add = max(-1000000, min(1000000, (int)$ch[$k]));
                $b[$field] = max(0, (int)($b[$field] ?? 0) + $add);
            }
        }
    };
    $reset = !empty($ch['reset']);
    $apply($data, $reset);
    if (array_key_exists('testAccount', $ch) && !$reset) {
        $data['testAccount'] = (bool)$ch['testAccount'];
    }
    if (is_array($data['courses'] ?? null)) {
        $course = (string)($ch['course'] ?? '');
        foreach ($data['courses'] as $cid => &$blk) {
            if (is_array($blk) && ($reset || $cid === $course)) {
                $apply($blk, $reset);
            }
        }
        unset($blk);
    }
    srma_ensure_role_column($db);
    $db->prepare('UPDATE users SET role = ?, data = ? WHERE id = ?')
        ->execute([$role, json_encode($data, JSON_UNESCAPED_UNICODE), $id]);
    $row['role'] = $role;
    $row['data'] = json_encode($data, JSON_UNESCAPED_UNICODE);
    srma_json(['ok' => true, 'user' => srma_user_out($row)]);
}

if ($action === 'delete') {
    $id = srma_user_db_id((string)($in['id'] ?? ''));
    if ($id === (int)$me['id']) {
        srma_fail('Vlastní účet smazat nemůžeš.');
    }
    // stejně jako když účet smaže uživatel sám (výmaz podle GDPR):
    // hlášení chyb zůstanou bez vazby na osobu, záznamy podpory zmizí
    $st = $db->prepare('SELECT email FROM users WHERE id = ?');
    $st->execute([$id]);
    $email = (string)($st->fetchColumn() ?: '');
    srma_ensure_parent_column($db);
    $kidIds = []; // smazání rodiče smaže i jeho děti
    try {
        $st = $db->prepare('SELECT id FROM users WHERE parent_id = ?');
        $st->execute([$id]);
        $kidIds = array_map('intval', $st->fetchAll(PDO::FETCH_COLUMN));
    } catch (Throwable $e) {
        // sloupec parent_id se nepodařilo přidat – dětské profily ještě nejsou
    }
    $db->beginTransaction();
    $db->prepare("UPDATE bug_reports SET user_id = NULL, reporter_email = '', reporter_name = 'Smazaný uživatel' WHERE user_id = ? OR (? <> '' AND LOWER(reporter_email) = LOWER(?))")
        ->execute([$id, $email, $email]);
    foreach ($kidIds as $kid) {
        $db->prepare('DELETE FROM users WHERE id = ?')->execute([$kid]);
    }
    $db->prepare('DELETE FROM users WHERE id = ?')->execute([$id]);
    $db->commit();
    try {
        $db->prepare('DELETE FROM supporters WHERE user_id = ?')->execute([$id]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
    try {
        $db->prepare('DELETE FROM friendships WHERE user_a = ? OR user_b = ?')->execute([$id, $id]);
        $db->prepare('DELETE FROM challenges WHERE from_id = ? OR to_id = ?')->execute([$id, $id]);
        $db->prepare('DELETE FROM invites WHERE user_id = ?')->execute([$id]);
    } catch (Throwable $e) {
        // tabulky ještě neexistují
    }
    try {
        srma_guild_remove_member($db, $id, 'deleted');
    } catch (Throwable $e) {
        error_log('SrmaLingua guild delete: ' . $e->getMessage());
    }
    srma_school_cleanup($db, $id);
    foreach ($kidIds as $kid) {
        srma_school_cleanup($db, $kid);
        try {
            $db->prepare('DELETE FROM friendships WHERE user_a = ? OR user_b = ?')->execute([$kid, $kid]);
        } catch (Throwable $e) {
            // tabulka přátelství ještě neexistuje
        }
    }
    srma_json(['ok' => true]);
}

srma_fail('Neznámá akce.', 404);
