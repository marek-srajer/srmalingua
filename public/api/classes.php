<?php
/**
 * SrmaLingua – Třídy pro školy
 * Učitel založí třídu a dá žákům kód. Žák se kódem přidá (souhlasí, že učitel uvidí jeho postup v daném jazyce).
 * Učitel vidí XP, sérii, počet dokončených lekcí a poslední den učení; může zadat úkol (lekci s termínem).
 *
 * GET  classes.php?action=overview            moje třídy (jako učitel) + třída, ve které jsem (jako žák)
 * GET  classes.php?action=kid_guest&code=…    veřejné (bez přihlášení): dětská třída pro hosta, jen {course, topicId, className}
 * GET  classes.php?action=students&id=…        žáci třídy (jen učitel)
 * POST classes.php?action=create   {name, course}
 * POST classes.php?action=join     {code}
 * POST classes.php?action=leave
 * POST classes.php?action=kick     {classId, userId}       (učitel)
 * POST classes.php?action=assign   {classId, lessonId, title, due}   (učitel; prázdné lessonId úkol zruší)
 * POST classes.php?action=assign_topic {classId, topicId}          (učitel dětské třídy -deti; prázdné topicId zadání zruší)
 * POST classes.php?action=delete   {classId}               (učitel)
 */

declare(strict_types=1);

require __DIR__ . '/db.php';

$action = (string)($_GET['action'] ?? 'overview');

/** Témata dětského režimu + hra Protiklady (shodují se s KID_ASSIGNABLE_TOPICS v app/19f-deti-protiklady.tsx, hlídá tKidOpposites) */
const SRMA_KIDS_TOPICS = ['zviratka', 'barvy', 'ovoce', 'cisla', 'skola', 'rodina', 'jidlo', 'obleceni', 'telo', 'hracky', 'pocasi',
    'doma', 'zoo', 'doprava', 'pocity', 'cinnosti', 'priroda', 'zelenina', 'cisla2', 'tvary', 'zima', 'povolani', 'protiklady'];

/** Host s kódem dětské třídy: nic o učiteli ani žácích */
if ($action === 'kid_guest') {
    $gdb = srma_db();
    if (srma_recent('kid_guest_fail', 'ip', srma_ip(), 15) >= 100) {
        srma_fail('Příliš mnoho pokusů. Zkus to prosím později.', 429);
    }
    $gcode = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', (string)($_GET['code'] ?? '')));
    $st = $gdb->prepare("SELECT c.* FROM school_classes c JOIN users u ON u.id = c.teacher_id AND u.role IN ('Učitel', 'Admin') WHERE c.code = ?");
    $st->execute([$gcode]);
    $gc = $st->fetch(PDO::FETCH_ASSOC);
    if (!$gc || $gcode === '' || substr((string)$gc['course'], -5) !== '-deti') {
        srma_log('kid_guest_fail', $gcode);
        srma_fail('Třída s tímto kódem neexistuje.', 404);
    }
    $gt = (string)$gc['task_lesson'];
    $gt = strpos($gt, 'topic:') === 0 ? substr($gt, 6) : '';
    srma_json(['ok' => true, 'course' => 'en', 'topicId' => in_array($gt, SRMA_KIDS_TOPICS, true) ? $gt : null]);
}

$me = srma_require_user();
$myId = (int)$me['id'];
$db = srma_db();

const SRMA_CLASS_MAX_OWNED = 10;
const SRMA_CLASS_MAX_STUDENTS = 60;

function srma_class_is_kids(array $c): bool {
    return substr((string)$c['course'], -5) === '-deti';
}

$db->exec("CREATE TABLE IF NOT EXISTS school_classes (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    teacher_id INT UNSIGNED NOT NULL,
    name VARCHAR(60) NOT NULL,
    course VARCHAR(10) NOT NULL,
    code CHAR(6) NOT NULL UNIQUE,
    task_lesson VARCHAR(40) NOT NULL DEFAULT '',
    task_title VARCHAR(120) NOT NULL DEFAULT '',
    task_due DATE NULL,
    created DATETIME NOT NULL,
    KEY teacher (teacher_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
$db->exec("CREATE TABLE IF NOT EXISTS school_members (
    class_id INT UNSIGNED NOT NULL,
    user_id INT UNSIGNED NOT NULL,
    joined DATETIME NOT NULL,
    PRIMARY KEY (user_id, class_id),
    KEY class (class_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

// žák může být v jedné třídě na každý jazyk (dřív jen v jedné celkem): klíč žák + třída
try {
    $col = $db->query("SHOW COLUMNS FROM school_members LIKE 'class_id'")->fetch(PDO::FETCH_ASSOC);
    if ($col && array_key_exists('Key', $col) && $col['Key'] !== 'PRI') {
        $db->exec('ALTER TABLE school_members DROP PRIMARY KEY, ADD PRIMARY KEY (user_id, class_id)');
    }
} catch (Throwable $e) {
    error_log('classes members key: ' . $e->getMessage());
}

// dětské třídy: kód jazyka může mít příponu -deti (en-deti)
try {
    $col = $db->query("SHOW COLUMNS FROM school_classes LIKE 'course'")->fetch(PDO::FETCH_ASSOC);
    if ($col && stripos((string)($col['Type'] ?? ''), 'varchar(5)') === 0) {
        $db->exec('ALTER TABLE school_classes MODIFY course VARCHAR(10) NOT NULL');
    }
} catch (Throwable $e) {
    error_log('classes course column: ' . $e->getMessage());
}

// kvíz jako úkol pro třídu (sloupce přidané později)
try {
    $hasQuiz = $db->query("SHOW COLUMNS FROM school_classes LIKE 'quiz_code'")->fetch(PDO::FETCH_ASSOC);
    if (!$hasQuiz) {
        $db->exec("ALTER TABLE school_classes ADD quiz_code VARCHAR(8) NOT NULL DEFAULT '', ADD quiz_title VARCHAR(120) NOT NULL DEFAULT ''");
    }
} catch (Throwable $e) {
    error_log('classes quiz columns: ' . $e->getMessage());
}

// vlastní věty od učitele (úkol tc-<třída>-<verze>; žák je skládá jako lekci)
try {
    $hasCustom = $db->query("SHOW COLUMNS FROM school_classes LIKE 'custom_sentences'")->fetch(PDO::FETCH_ASSOC);
    if (!$hasCustom) {
        $db->exec("ALTER TABLE school_classes ADD custom_sentences TEXT NULL");
    }
} catch (Throwable $e) {
    error_log('classes custom column: ' . $e->getMessage());
}
const SRMA_CUSTOM_MAX = 15;

/** Je kvíz (hra na doma) ještě otevřený? */
function srma_class_quiz_open(PDO $db, string $code, int $owner): bool {
    if ($code === '') {
        return false;
    }
    try {
        // kód hry se po skončení může dostat jinému učiteli: hledá se jen hra učitele této třídy
        $st = $db->prepare("SELECT id FROM quiz_games WHERE code = ? AND owner_id = ? AND mode = 'self' AND status <> 'done' AND closes_at > ? LIMIT 1");
        $st->execute([$code, $owner, srma_now()]);
        return (bool)$st->fetchColumn();
    } catch (Throwable $e) {
        return false;
    }
}

function srma_class_owned(PDO $db, int $classId, int $teacherId): array {
    $st = $db->prepare("SELECT c.* FROM school_classes c JOIN users u ON u.id = c.teacher_id AND u.role IN ('Učitel', 'Admin') WHERE c.id = ? AND c.teacher_id = ?");
    $st->execute([$classId, $teacherId]);
    $c = $st->fetch(PDO::FETCH_ASSOC);
    if (!$c) {
        srma_fail('Třída nenalezena.', 404);
    }
    return $c;
}

function srma_class_public(array $c, int $count): array {
    $kids = srma_class_is_kids($c);
    $topic = $kids && strncmp((string)$c['task_lesson'], 'topic:', 6) === 0 ? substr((string)$c['task_lesson'], 6) : '';
    $out = [
        'id' => (int)$c['id'],
        'name' => (string)$c['name'],
        'course' => (string)$c['course'],
        'code' => (string)$c['code'],
        'students' => $count,
        'task' => !$kids && $c['task_lesson'] !== '' ? [
            'lessonId' => (string)$c['task_lesson'],
            'title' => (string)$c['task_title'],
            'due' => $c['task_due'] ? (string)$c['task_due'] : null,
        ] : null,
        'quiz' => ($c['quiz_code'] ?? '') !== '' ? [
            'code' => (string)$c['quiz_code'],
            'title' => (string)($c['quiz_title'] ?? ''),
        ] : null,
    ];
    if ($kids) {
        $out['topic'] = $topic;
    }
    if (strncmp((string)$c['task_lesson'], 'tc-', 3) === 0) {
        $custom = json_decode((string)($c['custom_sentences'] ?? ''), true);
        $out['custom'] = is_array($custom) ? $custom : [];
    }
    return $out;
}

/** Ids žáků, kteří domácí kvíz s tímto kódem dohráli */
function srma_class_quiz_done(PDO $db, string $code, int $owner): array {
    try {
        $q = $db->prepare("SELECT DISTINCT p.user_id FROM quiz_players p JOIN quiz_games g ON g.id = p.game_id
            WHERE g.code = ? AND g.owner_id = ? AND g.mode = 'self' AND p.finished_at IS NOT NULL AND p.user_id IS NOT NULL");
        $q->execute([$code, $owner]);
        return array_map('intval', $q->fetchAll(PDO::FETCH_COLUMN));
    } catch (Throwable $e) {
        return [];
    }
}

function srma_class_count(PDO $db, int $classId): int {
    $st = $db->prepare('SELECT COUNT(*) FROM school_members WHERE class_id = ?');
    $st->execute([$classId]);
    return (int)$st->fetchColumn();
}

if ($action === 'overview') {
    $st = $db->prepare("SELECT c.* FROM school_classes c JOIN users u ON u.id = c.teacher_id AND u.role IN ('Učitel', 'Admin') WHERE c.teacher_id = ? ORDER BY c.id");
    $st->execute([$myId]);
    $owned = array_map(function ($c) use ($db) {
        $o = srma_class_public($c, srma_class_count($db, (int)$c['id']));
        if ($o['quiz']) {
            $o['quiz']['open'] = srma_class_quiz_open($db, $o['quiz']['code'], (int)$c['teacher_id']);
        }
        return $o;
    }, $st->fetchAll(PDO::FETCH_ASSOC));
    $st = $db->prepare('SELECT c.*, u.username AS teacher FROM school_members m JOIN school_classes c ON c.id = m.class_id
        JOIN users u ON u.id = c.teacher_id AND u.role IN (\'Učitel\', \'Admin\') WHERE m.user_id = ? ORDER BY m.joined, c.id');
    $st->execute([$myId]);
    $all = $st->fetchAll(PDO::FETCH_ASSOC);
    // třída zapnutého jazyka (?course=); bez něj první (dítě a starší verze aplikace)
    $want = (string)($_GET['course'] ?? '');
    $mine = null;
    $others = [];
    foreach ($all as $row) {
        if ($mine === null && ($want === '' || (string)$row['course'] === $want)) {
            $mine = $row;
        } elseif ($want !== '') {
            $others[] = ['name' => (string)$row['name'], 'course' => (string)$row['course']];
        }
    }
    $member = null;
    if ($mine) {
        $member = srma_class_public($mine, srma_class_count($db, (int)$mine['id']));
        unset($member['code']);
        $member['teacher'] = (string)$mine['teacher'];
        if ($member['quiz'] && !srma_class_quiz_open($db, $member['quiz']['code'], (int)$mine['teacher_id'])) {
            $member['quiz'] = null;
        }
        if ($member['quiz'] && srma_class_is_kids($mine)) {
            $member['quiz']['open'] = true;
            $member['quiz']['done'] = in_array($myId, srma_class_quiz_done($db, $member['quiz']['code'], (int)$mine['teacher_id']), true);
        }
    }
    srma_json(['ok' => true, 'owned' => $owned, 'member' => $member, 'others' => $others]);
}

if ($action === 'students') {
    $c = srma_class_owned($db, (int)($_GET['id'] ?? 0), $myId);
    if (srma_class_is_kids($c)) {
        // děti: jen přezdívka, ročník, hvězdičky a lekce po tématech (žádné XP, série, přihlašovací jméno ani e-mail)
        $st = $db->prepare('SELECT u.id, u.data FROM school_members m JOIN users u ON u.id = m.user_id
            WHERE m.class_id = ? AND u.role = ? ORDER BY u.id');
        $st->execute([(int)$c['id'], 'Dítě']);
        $hasQuiz = ($c['quiz_code'] ?? '') !== '';
        $quizDone = $hasQuiz ? srma_class_quiz_done($db, (string)$c['quiz_code'], (int)$c['teacher_id']) : [];
        $out = [];
        foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
            $d = json_decode((string)$r['data'], true) ?: [];
            $k = is_array($d['kids'] ?? null) ? $d['kids'] : [];
            $topics = [];
            foreach (SRMA_KIDS_TOPICS as $t) {
                $topics[$t] = max(0, (int)($k['topics'][$t]['lessons'] ?? 0));
            }
            $out[] = [
                'id' => (int)$r['id'],
                'name' => (string)($d['kidName'] ?? ''),
                'grade' => (string)($d['kidGrade'] ?? ''),
                'stars' => max(0, (int)($k['stars'] ?? 0)),
                'topics' => $topics,
                ];
            try {
                $out[count($out) - 1]['weeks'] = array_map(fn($w) => ['lessons' => $w['lessons'], 'stars' => $w['stars']], srma_weekly_get($db, (int)$r['id'], 'deti'));
            } catch (Throwable $e) {
                error_log('weekly_get: ' . $e->getMessage());
            }
            if ($hasQuiz) {
                $out[count($out) - 1]['quizDone'] = in_array((int)$r['id'], $quizDone, true);
            }
        }
        srma_json(['ok' => true, 'class' => srma_class_public($c, count($out)), 'students' => $out]);
    }
    $st = $db->prepare('SELECT u.id, u.username, u.data, m.joined FROM school_members m JOIN users u ON u.id = m.user_id
        WHERE m.class_id = ? ORDER BY u.username');
    $st->execute([(int)$c['id']]);
    $course = (string)$c['course'];
    $quizDone = ($c['quiz_code'] ?? '') !== '' ? srma_class_quiz_done($db, (string)$c['quiz_code'], (int)$c['teacher_id']) : [];
    $out = [];
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $d = json_decode((string)$r['data'], true) ?: [];
        $stats = srma_course_stats($d)[$course] ?? ['xp' => 0, 'streak' => 0, 'last' => ''];
        $cd = is_array($d['courses'][$course] ?? null) ? $d['courses'][$course] : ($course === 'de' ? $d : []);
        $done = is_array($cd['completedLessons'] ?? null) ? array_values(array_filter($cd['completedLessons'], 'is_string')) : [];
        $task = (string)$c['task_lesson'];
        if (strncmp($task, 'ucivo-', 6) === 0) {
            // Učivo ze školy: splněno = test tématu, nebo všechny tři lekce
            $up = $d['ucivo'][$course][substr($task, 6)] ?? null;
            $taskDone = is_array($up) && ((int)($up['t'] ?? 0) === 1 || !array_diff([1, 2, 3], array_map('intval', (array)($up['l'] ?? []))));
        } else {
            $taskDone = $task !== '' && in_array($task, $done, true);
        }
        $out[] = [
            'id' => (int)$r['id'],
            'name' => (string)$r['username'],
            'xp' => $stats['xp'],
            'streak' => $stats['streak'],
            'last' => $stats['last'],
            'lessons' => count(array_filter($done, fn($x) => strncmp($x, 'tc-', 3) !== 0)),
            'taskDone' => $taskDone,
            'quizDone' => in_array((int)$r['id'], $quizDone, true),
        ];
        try {
            $out[count($out) - 1]['weeks'] = array_map(fn($w) => ['lessons' => $w['lessons'], 'xp' => $w['xp']], srma_weekly_get($db, (int)$r['id'], $course));
        } catch (Throwable $e) {
            error_log('weekly_get: ' . $e->getMessage());
        }
    }
    srma_json(['ok' => true, 'class' => srma_class_public($c, count($out)), 'students' => $out]);
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    srma_fail('Neznámá akce.', 404);
}
$in = srma_input(4000);

if ($action === 'create') {
    // třídu (a tím přehled o dětech) smí založit jen ověřený učitelský účet
    if (!in_array((string)$me['role'], ['Učitel', 'Admin'], true)) {
        srma_fail('Třídu může založit jen ověřený učitelský účet. Požádat o něj můžeš v Profilu.', 403);
    }
    $name = trim(preg_replace('/\s+/u', ' ', (string)($in['name'] ?? '')));
    $course = (string)($in['course'] ?? 'de');
    if (mb_strlen($name) < 2 || mb_strlen($name) > 60) {
        srma_fail('Název třídy musí mít 2 až 60 znaků.');
    }
    if (srma_text_vulgar($name)) {
        srma_fail('Název obsahuje nevhodné slovo.');
    }
    if (!preg_match('/^[a-z]{2}(-deti)?$/', $course) || (substr($course, -5) === '-deti' && $course !== 'en-deti')) {
        srma_fail('Neplatný jazyk.');
    }
    $st = $db->prepare('SELECT COUNT(*) FROM school_classes WHERE teacher_id = ?');
    $st->execute([$myId]);
    if ((int)$st->fetchColumn() >= SRMA_CLASS_MAX_OWNED) {
        srma_fail('Můžeš mít nejvýš ' . SRMA_CLASS_MAX_OWNED . ' tříd.');
    }
    // kód bez zaměnitelných znaků (0/O, 1/I)
    $alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    for ($try = 0; $try < 10; $try++) {
        $code = '';
        for ($i = 0; $i < 6; $i++) {
            $code .= $alphabet[random_int(0, strlen($alphabet) - 1)];
        }
        if (ctype_digit($code)) {
            continue; // samé číslice = kód kvízu, třída by se kódem nenašla
        }
        try {
            $db->prepare('INSERT INTO school_classes (teacher_id, name, course, code, created) VALUES (?, ?, ?, ?, NOW())')
                ->execute([$myId, $name, $course, $code]);
            srma_log('class_create', (string)$db->lastInsertId());
            srma_json(['ok' => true]);
        } catch (PDOException $e) {
            if ($e->getCode() !== '23000') {
                throw $e;
            }
        }
    }
    srma_fail('Kód se nepodařilo vytvořit, zkus to prosím znovu.');
}

if ($action === 'join') {
    $isKid = (string)$me['role'] === 'Dítě';
    $code = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', (string)($in['code'] ?? '')));
    if (srma_recent('class_join_fail', 'ip', srma_ip(), 15) >= 100) {
        srma_fail('Příliš mnoho pokusů. Zkus to prosím později.', 429);
    }
    $st = $db->prepare("SELECT c.* FROM school_classes c JOIN users u ON u.id = c.teacher_id AND u.role IN ('Učitel', 'Admin') WHERE c.code = ?");
    $st->execute([$code]);
    $c = $st->fetch(PDO::FETCH_ASSOC);
    if (!$c) {
        srma_log('class_join_fail', $code);
        srma_fail('Třída s tímto kódem neexistuje. Zkontroluj ho u učitele.');
    }
    if ($isKid && !srma_class_is_kids($c)) {
        srma_fail('Tahle třída je pro dospělé.');
    }
    if (!$isKid && srma_class_is_kids($c)) {
        srma_fail('Tahle třída je pro děti. Dítě zadá kód ve svém dětském profilu v „Mám kód od učitele“.');
    }
    if ((int)$c['teacher_id'] === $myId) {
        srma_fail('Do vlastní třídy se jako žák přidat nemůžeš.');
    }
    if (srma_class_count($db, (int)$c['id']) >= SRMA_CLASS_MAX_STUDENTS) {
        srma_fail('Třída je plná.');
    }
    // jedna třída na jazyk: vstup nahradí jen dosavadní třídu stejného jazyka (dítě má jen en-deti)
    $st = $db->prepare('SELECT m.class_id FROM school_members m JOIN school_classes c ON c.id = m.class_id WHERE m.user_id = ? AND c.course = ?');
    $st->execute([$myId, (string)$c['course']]);
    $prev = array_map('intval', $st->fetchAll(PDO::FETCH_COLUMN));
    if (in_array((int)$c['id'], $prev, true)) {
        srma_json(['ok' => true, 'course' => (string)$c['course']]);
    }
    $db->beginTransaction();
    $db->prepare('DELETE FROM school_members WHERE user_id = ? AND class_id IN (SELECT id FROM school_classes WHERE course = ?)')->execute([$myId, (string)$c['course']]);
    $db->prepare('INSERT INTO school_members (class_id, user_id, joined) VALUES (?, ?, NOW())')->execute([(int)$c['id'], $myId]);
    $db->commit();
    if ($isKid) {
        srma_kid_joined_mail($db, $me, $c, (bool)$prev);
    }
    srma_json(['ok' => true, 'course' => (string)$c['course']]);
}

/** Rodiči jde jeden e-mail, že se dítě přidalo do třídy (selhání odeslání přidání nezruší) */
function srma_kid_joined_mail(PDO $db, array $kid, array $c, bool $moved): void {
    try {
        // nejvýš 5 e-mailů denně na rodiče (přidání se i tak povede)
        if (srma_recent('kid_class_mail', 'subject', 'p' . (int)$kid['parent_id'], 1440) >= 5) {
            return;
        }
        $st = $db->prepare('SELECT email FROM users WHERE id = ?');
        $st->execute([(int)$kid['parent_id']]);
        $to = (string)$st->fetchColumn();
        if ($to === '') {
            return;
        }
        $d = json_decode((string)$kid['data'], true) ?: [];
        $kidName = (string)($d['kidName'] ?? 'Vaše dítě');
        $st = $db->prepare('SELECT username FROM users WHERE id = ?');
        $st->execute([(int)$c['teacher_id']]);
        $teacher = (string)$st->fetchColumn();
        $text = "Dobrý den,\n\n{$kidName} se přidal(a) do třídy „{$c['name']}“ (učitel: {$teacher}) v aplikaci SrmaLingua. "
            . ($moved ? "Pokud bylo dítě v jiné třídě, bylo z ní odebráno. " : '')
            . "Učitel uvidí přezdívku, ročník, hvězdičky a dokončené lekce dítěte.\n\n"
            . "Pokud s tím nesouhlasíte, můžete dítě ze třídy odebrat v Profilu v části Moje děti.\n\nTým SrmaLingua\n";
        $headers = implode("\r\n", [
            'MIME-Version: 1.0',
            'From: =?UTF-8?B?' . base64_encode('SrmaLingua') . '?= <noreply@srma.cz>',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ]);
        $ok = srma_send_mail('noreply@srma.cz', $to, '=?UTF-8?B?' . base64_encode('Vaše dítě se přidalo do školní třídy | SrmaLingua') . '?=', chunk_split(base64_encode($text)), $headers);
        srma_log('kid_class_mail', 'p' . (int)$kid['parent_id']);
        if (!$ok) {
            srma_log('kid_class_mail_fail', 'u' . $kid['id']);
        }
    } catch (Throwable $e) {
        error_log('kid class mail: ' . $e->getMessage());
    }
}

if ($action === 'leave') {
    // classId = jen tahle třída; bez něj všechny (starší verze aplikace)
    $leaveId = (int)($in['classId'] ?? 0);
    if ($leaveId > 0) {
        $db->prepare('DELETE FROM school_members WHERE user_id = ? AND class_id = ?')->execute([$myId, $leaveId]);
    } else {
        $db->prepare('DELETE FROM school_members WHERE user_id = ?')->execute([$myId]);
    }
    srma_json(['ok' => true]);
}

if ($action === 'kick') {
    $c = srma_class_owned($db, (int)($in['classId'] ?? 0), $myId);
    $db->prepare('DELETE FROM school_members WHERE class_id = ? AND user_id = ?')->execute([(int)$c['id'], (int)($in['userId'] ?? 0)]);
    srma_json(['ok' => true]);
}

if ($action === 'assign') {
    $c = srma_class_owned($db, (int)($in['classId'] ?? 0), $myId);
    if (srma_class_is_kids($c)) {
        srma_fail('Dětské třídě se zadává téma.');
    }
    $lesson = (string)($in['lessonId'] ?? '');
    $title = mb_substr(trim((string)($in['title'] ?? '')), 0, 120);
    $due = (string)($in['due'] ?? '');
    if ($lesson !== '' && !preg_match('/^[a-z0-9-]{1,40}$/', $lesson)) {
        srma_fail('Neplatná lekce.');
    }
    if ($due !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $due)) {
        srma_fail('Neplatný termín.');
    }
    $db->prepare('UPDATE school_classes SET task_lesson = ?, task_title = ?, task_due = ? WHERE id = ?')
        ->execute([$lesson, $lesson === '' ? '' : $title, $lesson === '' || $due === '' ? null : $due, (int)$c['id']]);
    srma_json(['ok' => true]);
}

if ($action === 'assign_custom') {
    $c = srma_class_owned($db, (int)($in['classId'] ?? 0), $myId);
    if (srma_class_is_kids($c)) {
        srma_fail('Dětské třídě se zadává téma.');
    }
    $list = is_array($in['sentences'] ?? null) ? $in['sentences'] : [];
    if (!$list || count($list) > SRMA_CUSTOM_MAX) {
        srma_fail('Zadej 1 až ' . SRMA_CUSTOM_MAX . ' vět.');
    }
    $clean = [];
    foreach ($list as $i => $s) {
        $cz = trim((string)($s['cz'] ?? ''));
        $target = trim(preg_replace('/\s+/u', ' ', (string)($s['target'] ?? '')));
        if ($cz === '' || $target === '' || mb_strlen($cz) > 150 || mb_strlen($target) > 150 || preg_match('/[<>]/', $cz . $target)) {
            srma_fail('Věta ' . ($i + 1) . ': vyplň českou i cizojazyčnou část (nejvýš 150 znaků).');
        }
        $words = count(explode(' ', $target));
        if ($words < 2 || $words > 12) {
            srma_fail('Věta ' . ($i + 1) . ': cizojazyčná věta musí mít 2 až 12 slov.');
        }
        $clean[] = ['cz' => $cz, 'target' => $target];
    }
    $title = mb_substr(trim((string)($in['title'] ?? '')), 0, 120) ?: 'Vlastní věty';
    $due = (string)($in['due'] ?? '');
    if ($due !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $due)) {
        srma_fail('Neplatný termín.');
    }
    // nová verze = nový úkol (žáci ho musí složit znovu)
    $lesson = 'tc-' . (int)$c['id'] . '-' . base_convert((string)time(), 10, 36);
    $db->prepare('UPDATE school_classes SET task_lesson = ?, task_title = ?, task_due = ?, custom_sentences = ? WHERE id = ?')
        ->execute([$lesson, $title, $due === '' ? null : $due, json_encode($clean, JSON_UNESCAPED_UNICODE), (int)$c['id']]);
    srma_json(['ok' => true, 'lessonId' => $lesson]);
}

if ($action === 'assign_topic') {
    $c = srma_class_owned($db, (int)($in['classId'] ?? 0), $myId);
    if (!srma_class_is_kids($c)) {
        srma_fail('Téma jde zadat jen dětské třídě.');
    }
    $topic = (string)($in['topicId'] ?? '');
    if ($topic !== '' && !in_array($topic, SRMA_KIDS_TOPICS, true)) {
        srma_fail('Neplatné téma.');
    }
    $db->prepare("UPDATE school_classes SET task_lesson = ?, task_title = '', task_due = NULL WHERE id = ?")
        ->execute([$topic === '' ? '' : 'topic:' . $topic, (int)$c['id']]);
    srma_json(['ok' => true]);
}

if ($action === 'assign_quiz') {
    $c = srma_class_owned($db, (int)($in['classId'] ?? 0), $myId);
    $kidsClass = srma_class_is_kids($c);
    $code = (string)($in['code'] ?? '');
    if ($code === '') {
        $db->prepare("UPDATE school_classes SET quiz_code = '', quiz_title = '' WHERE id = ?")->execute([(int)$c['id']]);
        srma_json(['ok' => true]);
    }
    if (!preg_match('/^\d{6}$/', $code)) {
        srma_fail('Neplatný kód kvízu.');
    }
    $st = $db->prepare("SELECT title, course FROM quiz_games WHERE code = ? AND owner_id = ? AND mode = 'self' AND status <> 'done' AND closes_at > ? LIMIT 1");
    $st->execute([$code, $myId, srma_now()]);
    $g = $st->fetch(PDO::FETCH_ASSOC);
    if (!$g) {
        srma_fail('Zadat třídě jde jen tvůj otevřený kvíz na doma.', 404);
    }
    if ((string)$g['course'] !== (string)$c['course']) {
        srma_fail($kidsClass ? 'Dětské třídě jde zadat jen kvíz pro malé.' : 'Kvíz je v jiném jazyce než třída.');
    }
    $db->prepare('UPDATE school_classes SET quiz_code = ?, quiz_title = ? WHERE id = ?')
        ->execute([$code, mb_substr((string)$g['title'], 0, 120), (int)$c['id']]);
    srma_json(['ok' => true]);
}

if ($action === 'delete') {
    $c = srma_class_owned($db, (int)($in['classId'] ?? 0), $myId);
    $db->prepare('DELETE FROM school_members WHERE class_id = ?')->execute([(int)$c['id']]);
    $db->prepare('DELETE FROM school_classes WHERE id = ?')->execute([(int)$c['id']]);
    srma_log('class_delete', (string)$c['id']);
    srma_json(['ok' => true]);
}

srma_fail('Neznámá akce.', 404);
