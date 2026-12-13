<?php
/**
 * SrmaLingua – Kvízy pro třídy (jako Kahoot) a učitelský účet
 *
 * Učitel (role Učitel nebo Admin) si vytvoří kvíz a spustí ho:
 *   – „na doma“ (každý svým tempem, kód platí několik dní),
 *   – „živě“ (otázky přepíná učitel na tabuli, všichni odpovídají naráz).
 * Hráč se připojí šestimístným kódem, i bez účtu (jen s přezdívkou). Hráč bez účtu
 * se pozná podle náhodného tokenu, který si aplikace drží jen v paměti stránky.
 * Správné odpovědi hráč nedostane dřív, než odpoví (kontroluje je server).
 *
 * Učitel:
 *   GET  quiz.php?action=mine                         moje kvízy a spuštěné hry
 *   POST quiz.php?action=save   {id?, title, course, level, questions[]}
 *   POST quiz.php?action=delete {id}
 *   POST quiz.php?action=start  {quizId, mode: self|live, days?}
 *   GET  quiz.php?action=host&id=…                    stav hry + hráči (i výsledky)
 *   POST quiz.php?action=host_next {id}               živě: další otázka / konec
 *   POST quiz.php?action=close  {id}                  ukončit hru
 *   POST quiz.php?action=delete_game {id}             smazat hru (i běžící) i s hráči a odpověďmi
 * Hráč:
 *   GET  quiz.php?action=join&code=…                  co je to za kvíz
 *   POST quiz.php?action=enter  {code, nick}          vstup do hry → token
 *   GET  quiz.php?action=play&token=…                 stav hry pro hráče
 *   POST quiz.php?action=answer {token, q, choice, ms?}
 *   POST quiz.php?action=finish {token}               „na doma“: hotovo
 * Učitelský účet:
 *   POST quiz.php?action=teacher_request {school, subjects[], note}
 *   GET  quiz.php?action=teacher_request_mine
 *   GET  quiz.php?action=teacher_requests            (tým: Admin, Editor, Korektor, Helfer)
 *   POST quiz.php?action=teacher_decide {id, approve} (tým)
 */

declare(strict_types=1);

require __DIR__ . '/db.php';

// Kam chodí upozornění na novou žádost o učitelský účet (Marek: zatím info@, později danke@srma.cz)
const SRMA_TEACHER_REQUEST_NOTIFY = 'info@mareksrajer.cz';
const SRMA_QUIZ_COURSES = ['de', 'en', 'es', 'en-deti'];
// slova a obrázky dětského kurzu (shodné s KIDS_COURSES.en v app/19b-deti-obsah.tsx; hlídá tKidQuizApi)
const SRMA_KIDS_WORDS = [
    ['word' => 'dog', 'pic' => 'dog'],
    ['word' => 'cat', 'pic' => 'cat'],
    ['word' => 'fish', 'pic' => 'fish'],
    ['word' => 'bird', 'pic' => 'bird'],
    ['word' => 'cow', 'pic' => 'cow'],
    ['word' => 'horse', 'pic' => 'horse'],
    ['word' => 'rabbit', 'pic' => 'rabbit'],
    ['word' => 'duck', 'pic' => 'duck'],
    ['word' => 'red', 'pic' => 'red'],
    ['word' => 'blue', 'pic' => 'blue'],
    ['word' => 'yellow', 'pic' => 'yellow'],
    ['word' => 'green', 'pic' => 'green'],
    ['word' => 'orange', 'pic' => 'orange'],
    ['word' => 'purple', 'pic' => 'purple'],
    ['word' => 'pink', 'pic' => 'pink'],
    ['word' => 'black', 'pic' => 'black'],
    ['word' => 'apple', 'pic' => 'apple'],
    ['word' => 'banana', 'pic' => 'banana'],
    ['word' => 'pear', 'pic' => 'pear'],
    ['word' => 'orange', 'pic' => 'orange-fruit'],
    ['word' => 'strawberry', 'pic' => 'strawberry'],
    ['word' => 'grapes', 'pic' => 'grapes'],
    ['word' => 'lemon', 'pic' => 'lemon'],
    ['word' => 'cherry', 'pic' => 'cherry'],
    ['word' => 'one', 'pic' => 'one'],
    ['word' => 'two', 'pic' => 'two'],
    ['word' => 'three', 'pic' => 'three'],
    ['word' => 'four', 'pic' => 'four'],
    ['word' => 'five', 'pic' => 'five'],
    ['word' => 'six', 'pic' => 'six'],
    ['word' => 'seven', 'pic' => 'seven'],
    ['word' => 'eight', 'pic' => 'eight'],
    ['word' => 'nine', 'pic' => 'nine'],
    ['word' => 'ten', 'pic' => 'ten'],
    ['word' => 'book', 'pic' => 'book'],
    ['word' => 'pencil', 'pic' => 'pencil'],
    ['word' => 'bag', 'pic' => 'bag'],
    ['word' => 'ruler', 'pic' => 'ruler'],
    ['word' => 'rubber', 'pic' => 'rubber'],
    ['word' => 'desk', 'pic' => 'desk'],
    ['word' => 'chair', 'pic' => 'chair'],
    ['word' => 'teacher', 'pic' => 'teacher'],
    ['word' => 'mum', 'pic' => 'mum'],
    ['word' => 'dad', 'pic' => 'dad'],
    ['word' => 'baby', 'pic' => 'baby'],
    ['word' => 'sister', 'pic' => 'sister'],
    ['word' => 'brother', 'pic' => 'brother'],
    ['word' => 'grandma', 'pic' => 'grandma'],
    ['word' => 'grandad', 'pic' => 'grandad'],
    ['word' => 'family', 'pic' => 'family'],
    ['word' => 'bread', 'pic' => 'bread'],
    ['word' => 'milk', 'pic' => 'milk'],
    ['word' => 'egg', 'pic' => 'egg'],
    ['word' => 'cheese', 'pic' => 'cheese'],
    ['word' => 'cake', 'pic' => 'cake'],
    ['word' => 'soup', 'pic' => 'soup'],
    ['word' => 'pizza', 'pic' => 'pizza'],
    ['word' => 'water', 'pic' => 'water'],
    ['word' => 'hat', 'pic' => 'hat'],
    ['word' => 'shoes', 'pic' => 'shoes'],
    ['word' => 'socks', 'pic' => 'socks'],
    ['word' => 'T-shirt', 'pic' => 'tshirt'],
    ['word' => 'dress', 'pic' => 'dress'],
    ['word' => 'coat', 'pic' => 'coat'],
    ['word' => 'trousers', 'pic' => 'trousers'],
    ['word' => 'scarf', 'pic' => 'scarf'],
    ['word' => 'head', 'pic' => 'head'],
    ['word' => 'eye', 'pic' => 'eye'],
    ['word' => 'ear', 'pic' => 'ear'],
    ['word' => 'nose', 'pic' => 'nose'],
    ['word' => 'mouth', 'pic' => 'mouth'],
    ['word' => 'hand', 'pic' => 'hand'],
    ['word' => 'leg', 'pic' => 'leg'],
    ['word' => 'foot', 'pic' => 'foot'],
    ['word' => 'ball', 'pic' => 'ball'],
    ['word' => 'doll', 'pic' => 'doll'],
    ['word' => 'teddy', 'pic' => 'teddy'],
    ['word' => 'car', 'pic' => 'car'],
    ['word' => 'kite', 'pic' => 'kite'],
    ['word' => 'train', 'pic' => 'train'],
    ['word' => 'blocks', 'pic' => 'blocks'],
    ['word' => 'balloon', 'pic' => 'balloon'],
    ['word' => 'sun', 'pic' => 'sun'],
    ['word' => 'rain', 'pic' => 'rain'],
    ['word' => 'snow', 'pic' => 'snow'],
    ['word' => 'cloud', 'pic' => 'cloud'],
    ['word' => 'wind', 'pic' => 'wind'],
    ['word' => 'rainbow', 'pic' => 'rainbow'],
    ['word' => 'hot', 'pic' => 'hot'],
    ['word' => 'cold', 'pic' => 'cold'],
    ['word' => 'house', 'pic' => 'house'],
    ['word' => 'door', 'pic' => 'door'],
    ['word' => 'window', 'pic' => 'window'],
    ['word' => 'bed', 'pic' => 'bed'],
    ['word' => 'table', 'pic' => 'table'],
    ['word' => 'lamp', 'pic' => 'lamp'],
    ['word' => 'bath', 'pic' => 'bath'],
    ['word' => 'sofa', 'pic' => 'sofa'],
    ['word' => 'lion', 'pic' => 'lion'],
    ['word' => 'elephant', 'pic' => 'elephant'],
    ['word' => 'monkey', 'pic' => 'monkey'],
    ['word' => 'giraffe', 'pic' => 'giraffe'],
    ['word' => 'tiger', 'pic' => 'tiger'],
    ['word' => 'bear', 'pic' => 'bear'],
    ['word' => 'snake', 'pic' => 'snake'],
    ['word' => 'zebra', 'pic' => 'zebra'],
    ['word' => 'bus', 'pic' => 'bus'],
    ['word' => 'bike', 'pic' => 'bike'],
    ['word' => 'plane', 'pic' => 'plane'],
    ['word' => 'boat', 'pic' => 'boat'],
    ['word' => 'tractor', 'pic' => 'tractor'],
    ['word' => 'rocket', 'pic' => 'rocket'],
    ['word' => 'helicopter', 'pic' => 'helicopter'],
    ['word' => 'scooter', 'pic' => 'scooter'],
    ['word' => 'happy', 'pic' => 'happy'],
    ['word' => 'sad', 'pic' => 'sad'],
    ['word' => 'angry', 'pic' => 'angry'],
    ['word' => 'scared', 'pic' => 'scared'],
    ['word' => 'tired', 'pic' => 'tired'],
    ['word' => 'hungry', 'pic' => 'hungry'],
    ['word' => 'sick', 'pic' => 'sick'],
    ['word' => 'surprised', 'pic' => 'surprised'],
    ['word' => 'run', 'pic' => 'run'],
    ['word' => 'jump', 'pic' => 'jump'],
    ['word' => 'swim', 'pic' => 'swim'],
    ['word' => 'sing', 'pic' => 'sing'],
    ['word' => 'sleep', 'pic' => 'sleep'],
    ['word' => 'eat', 'pic' => 'eat'],
    ['word' => 'read', 'pic' => 'read'],
    ['word' => 'dance', 'pic' => 'dance'],
    ['word' => 'tree', 'pic' => 'tree'],
    ['word' => 'flower', 'pic' => 'flower'],
    ['word' => 'sea', 'pic' => 'sea'],
    ['word' => 'mountain', 'pic' => 'mountain'],
    ['word' => 'moon', 'pic' => 'moon'],
    ['word' => 'leaf', 'pic' => 'leaf'],
    ['word' => 'grass', 'pic' => 'grass'],
    ['word' => 'star', 'pic' => 'star'],
    ['word' => 'carrot', 'pic' => 'carrot'],
    ['word' => 'potato', 'pic' => 'potato'],
    ['word' => 'tomato', 'pic' => 'tomato'],
    ['word' => 'onion', 'pic' => 'onion'],
    ['word' => 'cucumber', 'pic' => 'cucumber'],
    ['word' => 'peas', 'pic' => 'peas'],
    ['word' => 'pepper', 'pic' => 'pepper'],
    ['word' => 'corn', 'pic' => 'corn'],
    ['word' => 'eleven', 'pic' => 'eleven'],
    ['word' => 'twelve', 'pic' => 'twelve'],
    ['word' => 'thirteen', 'pic' => 'thirteen'],
    ['word' => 'fourteen', 'pic' => 'fourteen'],
    ['word' => 'fifteen', 'pic' => 'fifteen'],
    ['word' => 'sixteen', 'pic' => 'sixteen'],
    ['word' => 'seventeen', 'pic' => 'seventeen'],
    ['word' => 'eighteen', 'pic' => 'eighteen'],
    ['word' => 'nineteen', 'pic' => 'nineteen'],
    ['word' => 'twenty', 'pic' => 'twenty'],
    ['word' => 'circle', 'pic' => 'circle'],
    ['word' => 'square', 'pic' => 'square'],
    ['word' => 'triangle', 'pic' => 'triangle'],
    ['word' => 'heart', 'pic' => 'heart'],
    ['word' => 'rectangle', 'pic' => 'rectangle'],
    ['word' => 'oval', 'pic' => 'oval'],
    ['word' => 'diamond', 'pic' => 'diamond'],
    ['word' => 'cross', 'pic' => 'cross'],
    ['word' => 'snowman', 'pic' => 'snowman'],
    ['word' => 'present', 'pic' => 'present'],
    ['word' => 'candle', 'pic' => 'candle'],
    ['word' => 'sledge', 'pic' => 'sledge'],
    ['word' => 'gloves', 'pic' => 'gloves'],
    ['word' => 'Christmas tree', 'pic' => 'xmas-tree'],
    ['word' => 'bell', 'pic' => 'bell'],
    ['word' => 'angel', 'pic' => 'angel'],
    ['word' => 'doctor', 'pic' => 'doctor'],
    ['word' => 'farmer', 'pic' => 'farmer'],
    ['word' => 'police officer', 'pic' => 'police'],
    ['word' => 'cook', 'pic' => 'cook'],
    ['word' => 'firefighter', 'pic' => 'firefighter'],
    ['word' => 'nurse', 'pic' => 'nurse'],
    ['word' => 'pilot', 'pic' => 'pilot'],
    ['word' => 'vet', 'pic' => 'vet'],
];
const SRMA_QUIZ_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const SRMA_QUIZ_MAX_OWNED = 50;
const SRMA_QUIZ_MAX_PLAYERS = 100;

$action = (string)($_GET['action'] ?? '');
$db = srma_db();
// hra už existuje (založil ji učitel), proto se při dotazech každou vteřinu tabulky nekontrolují
if (!in_array($action, ['play', 'host', 'answer'], true)) {
    srma_quiz_tables($db);
}

function srma_quiz_tables(PDO $db): void {
    $sqlite = $db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite';
    $id = $sqlite ? 'INTEGER PRIMARY KEY AUTOINCREMENT' : 'INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY';
    $tail = $sqlite ? '' : ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci';
    $text = $sqlite ? 'TEXT' : 'MEDIUMTEXT';
    $db->exec("CREATE TABLE IF NOT EXISTS quizzes (
        id $id,
        owner_id INT NOT NULL,
        title VARCHAR(80) NOT NULL,
        course VARCHAR(10) NOT NULL,
        level VARCHAR(4) NOT NULL,
        questions $text NOT NULL,
        created_at DATETIME NOT NULL,
        updated_at DATETIME NOT NULL
    )$tail");
    $db->exec("CREATE TABLE IF NOT EXISTS quiz_games (
        id $id,
        quiz_id INT NOT NULL,
        owner_id INT NOT NULL,
        code CHAR(6) NOT NULL,
        mode VARCHAR(5) NOT NULL,
        status VARCHAR(8) NOT NULL,
        title VARCHAR(80) NOT NULL,
        course VARCHAR(10) NOT NULL,
        level VARCHAR(4) NOT NULL,
        questions $text NOT NULL,
        cur_q INT NOT NULL DEFAULT -1,
        q_started_ms BIGINT NOT NULL DEFAULT 0,
        created_at DATETIME NOT NULL,
        closes_at DATETIME NOT NULL
    )$tail");
    // starší tabulky: kód jazyka může mít příponu -deti (en-deti)
    foreach (['quizzes', 'quiz_games'] as $t) {
        try {
            $col = $db->query("SHOW COLUMNS FROM $t LIKE 'course'")->fetch(PDO::FETCH_ASSOC);
            if ($col && stripos((string)($col['Type'] ?? ''), 'varchar(5)') === 0) {
                $db->exec("ALTER TABLE $t MODIFY course VARCHAR(10) NOT NULL");
            }
        } catch (Throwable $e) {
            error_log("quiz $t course column: " . $e->getMessage());
        }
    }
    $db->exec("CREATE TABLE IF NOT EXISTS quiz_players (
        id $id,
        game_id INT NOT NULL,
        user_id INT NULL,
        nick VARCHAR(24) NOT NULL,
        token CHAR(32) NOT NULL,
        score INT NOT NULL DEFAULT 0,
        correct INT NOT NULL DEFAULT 0,
        answered INT NOT NULL DEFAULT 0,
        finished_at DATETIME NULL,
        joined_at DATETIME NOT NULL,
        seen_at DATETIME NOT NULL
    )$tail");
    $db->exec("CREATE TABLE IF NOT EXISTS quiz_answers (
        player_id INT NOT NULL,
        game_id INT NOT NULL,
        q INT NOT NULL,
        choice INT NOT NULL,
        ok INT NOT NULL,
        ms INT NOT NULL,
        points INT NOT NULL,
        PRIMARY KEY (player_id, q)
    )$tail");
    $db->exec("CREATE TABLE IF NOT EXISTS teacher_requests (
        id $id,
        user_id INT NOT NULL,
        school VARCHAR(120) NOT NULL,
        subjects VARCHAR(40) NOT NULL,
        note VARCHAR(300) NOT NULL,
        status VARCHAR(10) NOT NULL,
        created_at DATETIME NOT NULL,
        decided_at DATETIME NULL
    )$tail");
    $idx = [
        'quiz_owner ON quizzes (owner_id)',
        'game_code ON quiz_games (code)',
        'game_owner ON quiz_games (owner_id)',
        'player_game ON quiz_players (game_id)',
        'answer_game ON quiz_answers (game_id, q)',
    ];
    if ($sqlite) {
        foreach ($idx as $i) {
            $db->exec('CREATE INDEX IF NOT EXISTS ' . $i);
        }
        $db->exec('CREATE UNIQUE INDEX IF NOT EXISTS player_token ON quiz_players (token)');
        return;
    }
    // MySQL: indexy jen při prvním založení tabulek (poznáme podle chybějícího indexu u hráčů)
    $has = $db->query("SHOW INDEX FROM quiz_players WHERE Key_name = 'player_token'")->fetch();
    if (!$has) {
        foreach ($idx as $i) {
            try {
                $db->exec('CREATE INDEX ' . $i);
            } catch (Throwable $e) {
                // index už je
            }
        }
        $db->exec('CREATE UNIQUE INDEX player_token ON quiz_players (token)');
    }
}

function srma_ms(): int {
    return (int)floor(microtime(true) * 1000);
}

function srma_can_teach(?array $me): bool {
    return $me && srma_can((string)$me['role'], 'teach');
}

function srma_require_teacher(): array {
    $me = srma_require_user();
    if (!srma_can_teach($me)) {
        srma_fail('Kvízy může vytvářet jen učitelský účet.', 403);
    }
    return $me;
}

/** Ověří a vyčistí otázky z editoru */
function srma_quiz_clean_questions($qs, string $course): array {
    $kids = $course === 'en-deti';
    if (!is_array($qs) || count($qs) < 1 || count($qs) > 40) {
        srma_fail('Kvíz musí mít 1 až 40 otázek.');
    }
    $out = [];
    foreach (array_values($qs) as $i => $q) {
        $n = $i + 1;
        $p = trim((string)($q['p'] ?? ''));
        $opts = is_array($q['o'] ?? null) ? array_values(array_map(fn($x) => trim((string)$x), $q['o'])) : [];
        $opts = array_values(array_filter($opts, fn($x) => $x !== ''));
        $c = (int)($q['c'] ?? -1);
        $t = (int)($q['t'] ?? ($kids ? 30 : 20));
        if ($kids !== (($q['k'] ?? '') === 'pic')) {
            srma_fail($kids ? "Otázka $n: v kvízu pro malé musí být obrázková." : "Otázka $n: obrázková otázka patří jen do kvízu pro malé.");
        }
        if ($kids) {
            $word = null;
            foreach (SRMA_KIDS_WORDS as $w) {
                if ($w['word'] === $p && $w['pic'] === ($opts[$c] ?? null)) {
                    $word = $w;
                }
            }
            if (!$word) {
                srma_fail("Otázka $n: správný obrázek nepatří ke slovu.");
            }
            $pics = array_column(SRMA_KIDS_WORDS, 'word', 'pic');
            foreach ($opts as $o) {
                if (!isset($pics[$o]) || ($o !== $word['pic'] && $pics[$o] === $p)) {
                    srma_fail("Otázka $n: neplatný obrázek.");
                }
            }
        }
        if ($p === '' || mb_strlen($p) > 200) {
            srma_fail("Otázka $n: zadání musí mít 1 až 200 znaků.");
        }
        if (count($opts) < 2 || count($opts) > 4) {
            srma_fail("Otázka $n: vyplň 2 až 4 odpovědi.");
        }
        foreach ($opts as $o) {
            if (mb_strlen($o) > 100) {
                srma_fail("Otázka $n: odpověď může mít nejvýš 100 znaků.");
            }
        }
        if (count(array_unique($opts)) !== count($opts)) {
            srma_fail("Otázka $n: odpovědi se nesmí opakovat.");
        }
        if ($c < 0 || $c >= count($opts)) {
            srma_fail("Otázka $n: označ správnou odpověď.");
        }
        if (!in_array($t, [10, 20, 30, 60], true)) {
            $t = 20;
        }
        $row = ['p' => $p, 'o' => $opts, 'c' => $c, 't' => $t];
        $s = trim((string)($q['s'] ?? ''));
        if ($s !== '' && !$kids) { // otázky pro malé nemají nápovědu (nebyla by kontrolovaná)
            $row['s'] = mb_substr($s, 0, 120);
        }
        if ($kids) {
            $row['k'] = 'pic';
        } elseif (srma_text_vulgar($p . ' ' . implode(' ', $opts))) {
            srma_fail("Otázka $n obsahuje nevhodné slovo.");
        }
        $out[] = $row;
    }
    return $out;
}

/** Otázka pro hráče – bez správné odpovědi */
function srma_quiz_public_q(array $q): array {
    $out = ['p' => $q['p'], 'o' => $q['o'], 't' => (int)$q['t'], 's' => $q['s'] ?? ''];
    if (isset($q['k'])) {
        $out['k'] = $q['k'];
    }
    return $out;
}

function srma_quiz_points(bool $ok, int $ms, int $limitMs): int {
    if (!$ok) {
        return 0;
    }
    $f = max(0.0, 1.0 - max(0, $ms) / max(1, $limitMs));
    return (int)round(500 + 500 * $f);
}

function srma_game_owned(PDO $db, int $id, int $ownerId, bool $admin): array {
    $st = $db->prepare('SELECT * FROM quiz_games WHERE id = ?');
    $st->execute([$id]);
    $g = $st->fetch(PDO::FETCH_ASSOC);
    if (!$g || ((int)$g['owner_id'] !== $ownerId && !$admin)) {
        srma_fail('Hra nenalezena.', 404);
    }
    return $g;
}

function srma_game_by_code(PDO $db, string $code): ?array {
    // hra učitele, kterému byla role odebrána, už nejde hrát
    $st = $db->prepare("SELECT g.* FROM quiz_games g JOIN users u ON u.id = g.owner_id AND u.role IN ('Učitel', 'Admin') WHERE g.code = ? AND g.status <> 'done' AND g.closes_at > ? ORDER BY g.id DESC LIMIT 1");
    $st->execute([$code, srma_now()]);
    $g = $st->fetch(PDO::FETCH_ASSOC);
    return $g ?: null;
}

function srma_player_by_token(PDO $db, string $token): array {
    if (!preg_match('/^[a-f0-9]{32}$/', $token)) {
        srma_fail('Neplatný vstup do hry.', 403);
    }
    $st = $db->prepare('SELECT * FROM quiz_players WHERE token = ?');
    $st->execute([$token]);
    $p = $st->fetch(PDO::FETCH_ASSOC);
    if (!$p) {
        srma_fail('Hra už neexistuje.', 404);
    }
    return $p;
}

function srma_game(PDO $db, int $id): array {
    $st = $db->prepare('SELECT * FROM quiz_games WHERE id = ?');
    $st->execute([$id]);
    $g = $st->fetch(PDO::FETCH_ASSOC);
    if (!$g) {
        srma_fail('Hra už neexistuje.', 404);
    }
    return $g;
}

/** Živá hra: fáze aktuální otázky (otázka běží / odhalení), a kolik zbývá */
function srma_live_phase(PDO $db, array $g): array {
    $qs = json_decode((string)$g['questions'], true) ?: [];
    if ($g['status'] !== 'running' || (int)$g['cur_q'] < 0) {
        return ['phase' => $g['status'] === 'done' ? 'done' : 'lobby', 'leftMs' => 0];
    }
    $q = $qs[(int)$g['cur_q']] ?? null;
    $limit = (int)($q['t'] ?? 20) * 1000;
    $left = (int)$g['q_started_ms'] + $limit - srma_ms();
    if ($left > 0) {
        $st = $db->prepare('SELECT COUNT(*) FROM quiz_players WHERE game_id = ?');
        $st->execute([(int)$g['id']]);
        $players = (int)$st->fetchColumn();
        $st = $db->prepare('SELECT COUNT(*) FROM quiz_answers WHERE game_id = ? AND q = ?');
        $st->execute([(int)$g['id'], (int)$g['cur_q']]);
        $answered = (int)$st->fetchColumn();
        if ($players > 0 && $answered >= $players) {
            return ['phase' => 'reveal', 'leftMs' => 0];
        }
        return ['phase' => 'question', 'leftMs' => $left];
    }
    return ['phase' => 'reveal', 'leftMs' => 0];
}

function srma_board(PDO $db, int $gameId, int $limit = 10): array {
    $st = $db->prepare('SELECT id, nick, score, correct, answered, finished_at FROM quiz_players WHERE game_id = ? ORDER BY score DESC, correct DESC, id ASC');
    $st->execute([$gameId]);
    $rows = $st->fetchAll(PDO::FETCH_ASSOC);
    $out = [];
    foreach ($rows as $i => $r) {
        $out[] = ['rank' => $i + 1, 'id' => (int)$r['id'], 'nick' => (string)$r['nick'], 'score' => (int)$r['score'],
            'correct' => (int)$r['correct'], 'answered' => (int)$r['answered'], 'finished' => $r['finished_at'] !== null];
    }
    return $limit > 0 ? array_slice($out, 0, $limit) : $out;
}

function srma_rank_of(array $board, int $playerId): int {
    foreach ($board as $b) {
        if ($b['id'] === $playerId) {
            return $b['rank'];
        }
    }
    return 0;
}

function srma_new_code(PDO $db): string {
    for ($i = 0; $i < 30; $i++) {
        $code = (string)random_int(100000, 999999);
        if (!srma_game_by_code($db, $code)) {
            return $code;
        }
    }
    srma_fail('Nepodařilo se vytvořit kód, zkus to prosím znovu.', 503);
    return '';
}

// ============================================================================
// HRÁČ (i bez přihlášení)
// ============================================================================

if ($action === 'join') {
    $code = preg_replace('/\D/', '', (string)($_GET['code'] ?? ''));
    if (srma_recent('quiz_code_bad', 'ip', srma_ip(), 10) >= 300) {
        srma_fail('Příliš mnoho pokusů. Zkus to prosím za pár minut.', 429);
    }
    $g = strlen($code) === 6 ? srma_game_by_code($db, $code) : null;
    if (!$g) {
        srma_log('quiz_code_bad', '', $code);
        srma_fail('Kvíz s tímto kódem neexistuje nebo už skončil.', 404);
    }
    $st = $db->prepare('SELECT username FROM users WHERE id = ?');
    $st->execute([(int)$g['owner_id']]);
    $qs = json_decode((string)$g['questions'], true) ?: [];
    $me = srma_current_user();
    srma_json(['ok' => true, 'game' => [
        'title' => (string)$g['title'], 'course' => (string)$g['course'], 'level' => (string)$g['level'],
        'count' => count($qs), 'mode' => (string)$g['mode'], 'status' => (string)$g['status'],
        'teacher' => (string)($st->fetchColumn() ?: ''), 'closesAt' => (string)$g['closes_at'],
    ], 'loggedAs' => $me ? (string)$me['username'] : null]);
}

if ($action === 'play') {
    $p = srma_player_by_token($db, (string)($_GET['token'] ?? ''));
    $g = srma_game($db, (int)$p['game_id']);
    $db->prepare('UPDATE quiz_players SET seen_at = ? WHERE id = ?')->execute([srma_now(), (int)$p['id']]);
    $qs = json_decode((string)$g['questions'], true) ?: [];
    $st = $db->prepare('SELECT q, choice, ok, points FROM quiz_answers WHERE player_id = ? ORDER BY q');
    $st->execute([(int)$p['id']]);
    $mine = [];
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $a) {
        $mine[(int)$a['q']] = ['choice' => (int)$a['choice'], 'ok' => (bool)$a['ok'], 'points' => (int)$a['points'], 'correct' => (int)$qs[(int)$a['q']]['c']];
    }
    $out = ['ok' => true, 'gameId' => (int)$g['id'], 'mode' => (string)$g['mode'], 'status' => (string)$g['status'], 'title' => (string)$g['title'],
        'course' => (string)$g['course'], 'level' => (string)$g['level'], 'count' => count($qs),
        'me' => ['nick' => (string)$p['nick'], 'score' => (int)$p['score'], 'correct' => (int)$p['correct'],
            'answered' => (int)$p['answered'], 'finished' => $p['finished_at'] !== null]];
    if ($g['mode'] === 'self') {
        $out['questions'] = array_map('srma_quiz_public_q', $qs);
        $out['answers'] = (object)$mine;
        if ($p['finished_at'] !== null || $g['status'] === 'done') {
            $board = srma_board($db, (int)$g['id'], 0);
            $out['rank'] = srma_rank_of($board, (int)$p['id']);
            $out['players'] = count($board);
            $out['board'] = array_slice($board, 0, 10);
        }
    } else {
        $ph = srma_live_phase($db, $g);
        $out['phase'] = $ph['phase'];
        $out['leftMs'] = $ph['leftMs'];
        $out['q'] = (int)$g['cur_q'];
        if ($ph['phase'] === 'question' || $ph['phase'] === 'reveal') {
            $cq = (int)$g['cur_q'];
            $out['question'] = srma_quiz_public_q($qs[$cq]);
            $out['myAnswer'] = $mine[$cq] ?? null;
            if ($ph['phase'] === 'reveal') {
                $out['correct'] = (int)$qs[$cq]['c'];
            } elseif (isset($out['myAnswer'])) {
                unset($out['myAnswer']['correct'], $out['myAnswer']['ok'], $out['myAnswer']['points']);
            }
        }
        if ($ph['phase'] === 'reveal' || $ph['phase'] === 'done') {
            $board = srma_board($db, (int)$g['id'], 0);
            $out['rank'] = srma_rank_of($board, (int)$p['id']);
            $out['players'] = count($board);
            $out['board'] = array_slice($board, 0, 5);
        }
    }
    srma_json($out);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $in = srma_input(200000);
} else {
    $in = [];
}

if ($action === 'enter') {
    $code = preg_replace('/\D/', '', (string)($in['code'] ?? ''));
    if (srma_recent('quiz_code_bad', 'ip', srma_ip(), 10) >= 300) {
        srma_fail('Příliš mnoho pokusů. Zkus to prosím za pár minut.', 429);
    }
    $g = strlen($code) === 6 ? srma_game_by_code($db, $code) : null;
    if (!$g) {
        srma_log('quiz_code_bad', '', $code);
        srma_fail('Kvíz s tímto kódem neexistuje nebo už skončil.', 404);
    }
    $me = srma_current_user();
    $kidGame = (string)$g['course'] === 'en-deti';
    if ($me && !($kidGame && $me['role'] === 'Dítě')) {
        srma_forbid_child($me);
    }
    $gid = (int)$g['id'];
    srma_lock($db, 'quiz_enter_' . $gid);
    if ($me) {
        // přihlášený hráč se vrací do své rozehrané hry
        $st = $db->prepare('SELECT token, nick FROM quiz_players WHERE game_id = ? AND user_id = ?');
        $st->execute([$gid, (int)$me['id']]);
        $old = $st->fetch(PDO::FETCH_ASSOC);
        if ($old) {
            srma_json(['ok' => true, 'token' => (string)$old['token'], 'nick' => (string)$old['nick']]);
        }
    }
    if ($g['mode'] === 'live' && $g['status'] !== 'lobby') {
        srma_fail('Tento kvíz už začal. Příště se připoj dřív, než učitel spustí první otázku.', 409);
    }
    if ($me) {
        $nick = mb_substr((string)$me['username'], 0, 24);
        if ($me['role'] === 'Dítě') {
            $kd = json_decode((string)($me['data'] ?? ''), true);
            $nick = mb_substr(trim((string)($kd['kidName'] ?? '')), 0, 24) ?: 'Dítě';
        }
    } else {
        if (srma_recent('quiz_enter', 'ip', srma_ip(), 10) >= 300) {
            srma_fail('Příliš mnoho pokusů. Zkus to prosím za pár minut.', 429);
        }
        $nick = trim((string)preg_replace('/\s+/u', ' ', (string)($in['nick'] ?? '')));
        if (mb_strlen($nick) < 2 || mb_strlen($nick) > 20) {
            srma_fail('Přezdívka musí mít 2 až 20 znaků.');
        }
        if (!preg_match('/^[\p{L}\p{N} ._-]+$/u', $nick)) {
            srma_fail('Přezdívka může obsahovat jen písmena, číslice, mezeru, tečku, pomlčku a podtržítko.');
        }
        $problem = srma_name_problem($nick);
        if ($problem) {
            srma_fail($problem);
        }
        srma_log('quiz_enter', $code, '');
    }
    $st = $db->prepare('SELECT nick FROM quiz_players WHERE game_id = ?');
    $st->execute([$gid]);
    $taken = array_map('mb_strtolower', $st->fetchAll(PDO::FETCH_COLUMN));
    if (count($taken) >= SRMA_QUIZ_MAX_PLAYERS) {
        srma_fail('Kvíz je plný.', 409);
    }
    $base = $nick;
    for ($i = 2; in_array(mb_strtolower($nick), $taken, true); $i++) {
        $nick = mb_substr($base, 0, 20) . ' ' . $i;
    }
    $token = bin2hex(random_bytes(16));
    $now = srma_now();
    $db->prepare('INSERT INTO quiz_players (game_id, user_id, nick, token, joined_at, seen_at) VALUES (?, ?, ?, ?, ?, ?)')
        ->execute([$gid, $me ? (int)$me['id'] : null, $nick, $token, $now, $now]);
    srma_json(['ok' => true, 'token' => $token, 'nick' => $nick]);
}

if ($action === 'answer') {
    $p = srma_player_by_token($db, (string)($in['token'] ?? ''));
    $g = srma_game($db, (int)$p['game_id']);
    $qs = json_decode((string)$g['questions'], true) ?: [];
    $q = (int)($in['q'] ?? -1);
    $choice = (int)($in['choice'] ?? -1);
    if (!isset($qs[$q])) {
        srma_fail('Neplatná otázka.');
    }
    $limit = (int)$qs[$q]['t'] * 1000;
    if ($g['mode'] === 'live') {
        $ph = srma_live_phase($db, $g);
        if ($q !== (int)$g['cur_q'] || $ph['phase'] !== 'question') {
            srma_fail('Na tuhle otázku už nejde odpovědět.', 409);
        }
        $ms = srma_ms() - (int)$g['q_started_ms'];
    } else {
        if ($g['status'] === 'done' || $g['closes_at'] <= srma_now() || $p['finished_at'] !== null) {
            srma_fail('Kvíz už je uzavřený.', 409);
        }
        $ms = max(0, min($limit, (int)($in['ms'] ?? $limit)));
    }
    // choice -1 = vypršel čas
    $ok = $choice >= 0 && $choice === (int)$qs[$q]['c'];
    // na doma posílá čas prohlížeč, proto se za rychlost body nedávají (nešlo by to ověřit)
    $points = srma_quiz_points($ok, $g['mode'] === 'live' ? $ms : 0, $limit);
    try {
        $db->prepare('INSERT INTO quiz_answers (player_id, game_id, q, choice, ok, ms, points) VALUES (?, ?, ?, ?, ?, ?, ?)')
            ->execute([(int)$p['id'], (int)$g['id'], $q, $choice, $ok ? 1 : 0, $ms, $points]);
    } catch (Throwable $e) {
        srma_fail('Na tuhle otázku už jsi odpověděl(a).', 409);
    }
    $db->prepare('UPDATE quiz_players SET score = score + ?, correct = correct + ?, answered = answered + 1, seen_at = ? WHERE id = ?')
        ->execute([$points, $ok ? 1 : 0, srma_now(), (int)$p['id']]);
    $res = ['ok' => true, 'points' => $points, 'score' => (int)$p['score'] + $points];
    if ($g['mode'] === 'self') {
        $res['correct'] = (int)$qs[$q]['c'];
        $res['right'] = $ok;
    }
    srma_json($res);
}

if ($action === 'finish') {
    $p = srma_player_by_token($db, (string)($in['token'] ?? ''));
    $db->prepare('UPDATE quiz_players SET finished_at = ? WHERE id = ? AND finished_at IS NULL')->execute([srma_now(), (int)$p['id']]);
    srma_json(['ok' => true]);
}

// ============================================================================
// UČITELSKÝ ÚČET: žádost a schválení
// ============================================================================

if ($action === 'teacher_request_mine') {
    $me = srma_require_user();
    $st = $db->prepare('SELECT id, school, subjects, status, created_at FROM teacher_requests WHERE user_id = ? ORDER BY id DESC LIMIT 1');
    $st->execute([(int)$me['id']]);
    $r = $st->fetch(PDO::FETCH_ASSOC);
    srma_json(['ok' => true, 'request' => $r ? ['id' => (int)$r['id'], 'school' => (string)$r['school'], 'subjects' => (string)$r['subjects'],
        'status' => (string)$r['status'], 'createdAt' => (string)$r['created_at']] : null, 'isTeacher' => srma_can_teach($me)]);
}

if ($action === 'teacher_request') {
    $me = srma_require_user();
    srma_forbid_child($me);
    if (srma_can_teach($me) || $me['role'] === 'Učitel') {
        srma_fail('Učitelský účet už máš.');
    }
    $st = $db->prepare("SELECT COUNT(*) FROM teacher_requests WHERE user_id = ? AND status = 'pending'");
    $st->execute([(int)$me['id']]);
    if ((int)$st->fetchColumn() > 0) {
        srma_fail('Žádost už čeká na schválení.');
    }
    $school = trim((string)($in['school'] ?? ''));
    $note = trim((string)($in['note'] ?? ''));
    $subjects = array_values(array_intersect(SRMA_QUIZ_COURSES, is_array($in['subjects'] ?? null) ? $in['subjects'] : []));
    if (mb_strlen($school) < 3 || mb_strlen($school) > 120) {
        srma_fail('Napiš prosím název školy (3 až 120 znaků).');
    }
    if (!$subjects) {
        srma_fail('Vyber aspoň jeden jazyk, který učíš.');
    }
    if (mb_strlen($note) > 300) {
        srma_fail('Poznámka může mít nejvýš 300 znaků.');
    }
    if (srma_text_vulgar($school . ' ' . $note)) {
        srma_fail('Žádost obsahuje nevhodné slovo.');
    }
    $db->prepare("INSERT INTO teacher_requests (user_id, school, subjects, note, status, created_at) VALUES (?, ?, ?, ?, 'pending', ?)")
        ->execute([(int)$me['id'], $school, implode(',', $subjects), $note, srma_now()]);
    // upozornění Markovi; nepovedené odeslání žádost neblokuje
    try {
        $text = "Nová žádost o učitelský účet\n\n"
            . 'Uživatel: ' . (string)$me['username'] . "\n"
            . 'Škola: ' . $school . "\n"
            . 'Jazyky: ' . implode(', ', $subjects) . "\n"
            . ($note !== '' ? 'Poznámka: ' . $note . "\n" : '')
            . "\nSchválit nebo zamítnout: www.srma.cz → Učitelský profil → Žádosti (jako Admin).\n";
        $headers = implode("\r\n", [
            'MIME-Version: 1.0',
            'From: =?UTF-8?B?' . base64_encode('SrmaLingua') . '?= <noreply@srma.cz>',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ]);
        srma_send_mail('noreply@srma.cz', SRMA_TEACHER_REQUEST_NOTIFY, '=?UTF-8?B?' . base64_encode('Nová žádost o učitelský účet | SrmaLingua') . '?=', chunk_split(base64_encode($text)), $headers);
    } catch (Throwable $e) {
        error_log('teacher_request mail: ' . $e->getMessage());
    }
    srma_json(['ok' => true]);
}

// Admin: přehled učitelů – jen součty z dat, která aplikace už má (kvízy, hry, hráči, třídy, žádosti)
if ($action === 'teacher_stats') {
    $me = srma_require_user();
    if ((string)$me['role'] !== 'Admin') {
        srma_fail('Jen pro Admina.', 403);
    }
    // tabulka tříd nemusí ještě existovat (zakládá ji až classes.php)
    $rows = function (string $sql) use ($db): array {
        try {
            return $db->query($sql)->fetchAll(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            return [];
        }
    };
    $t = [];
    $put = function (array $list, array $map) use (&$t) {
        foreach ($list as $r) {
            $id = (int)$r['uid'];
            $t[$id] = $t[$id] ?? [];
            foreach ($map as $from => $to) {
                $t[$id][$to] = $r[$from];
            }
        }
    };
    $put($rows("SELECT id AS uid FROM users WHERE role = 'Učitel'"), []);
    $put($rows('SELECT owner_id AS uid, COUNT(*) AS n, MAX(updated_at) AS last FROM quizzes GROUP BY owner_id'), ['n' => 'quizzes', 'last' => 'lastQuiz']);
    $put($rows("SELECT owner_id AS uid, SUM(mode = 'live') AS live, SUM(mode = 'self') AS self, MAX(created_at) AS last FROM quiz_games GROUP BY owner_id"), ['live' => 'live', 'self' => 'self', 'last' => 'lastGame']);
    $put($rows('SELECT g.owner_id AS uid, COUNT(*) AS n FROM quiz_players p JOIN quiz_games g ON g.id = p.game_id GROUP BY g.owner_id'), ['n' => 'players']);
    $put($rows('SELECT teacher_id AS uid, COUNT(*) AS n, MAX(created) AS last FROM school_classes GROUP BY teacher_id'), ['n' => 'classes', 'last' => 'lastClass']);
    $put($rows('SELECT c.teacher_id AS uid, COUNT(DISTINCT m.user_id) AS n FROM school_members m JOIN school_classes c ON c.id = m.class_id GROUP BY c.teacher_id'), ['n' => 'students']);
    $put($rows("SELECT user_id AS uid, MAX(decided_at) AS d, MAX(school) AS school FROM teacher_requests WHERE status = 'approved' GROUP BY user_id"), ['d' => 'approvedAt', 'school' => 'school']);
    $users = [];
    if ($t) {
        $ids = array_keys($t);
        $st = $db->prepare('SELECT id, username, role FROM users WHERE id IN (' . implode(',', array_fill(0, count($ids), '?')) . ')');
        $st->execute($ids);
        foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $u) {
            $users[(int)$u['id']] = $u;
        }
    }
    $out = [];
    foreach ($t as $id => $r) {
        $last = max(array_map('strval', [$r['lastQuiz'] ?? '', $r['lastGame'] ?? '', $r['lastClass'] ?? '']));
        $out[] = [
            'id' => $id,
            'name' => (string)($users[$id]['username'] ?? 'Smazaný uživatel'),
            'role' => (string)($users[$id]['role'] ?? ''),
            'school' => (string)($r['school'] ?? ''),
            'approvedAt' => (string)($r['approvedAt'] ?? ''),
            'quizzes' => (int)($r['quizzes'] ?? 0),
            'live' => (int)($r['live'] ?? 0),
            'self' => (int)($r['self'] ?? 0),
            'players' => (int)($r['players'] ?? 0),
            'classes' => (int)($r['classes'] ?? 0),
            'students' => (int)($r['students'] ?? 0),
            'lastActive' => $last,
        ];
    }
    usort($out, fn($a, $b) => strcmp($b['lastActive'], $a['lastActive']));
    srma_json(['ok' => true, 'teachers' => $out]);
}

if ($action === 'teacher_requests' || $action === 'teacher_decide') {
    $me = srma_require_user();
    // učitelské účty schvaluje jen Admin a Editor (rozhodnutí Marka 4. 12. 2026)
    if (!in_array((string)$me['role'], ['Admin', 'Editor'], true)) {
        srma_fail('Jen pro tým SrmaLingua.', 403);
    }
    srma_require_team_agreement($me);
    if ($action === 'teacher_requests') {
        $rows = $db->query("SELECT r.id, r.user_id, r.school, r.subjects, r.note, r.status, r.created_at, u.username, u.role
            FROM teacher_requests r LEFT JOIN users u ON u.id = r.user_id ORDER BY (r.status = 'pending') DESC, r.id DESC LIMIT 50")->fetchAll(PDO::FETCH_ASSOC);
        srma_json(['ok' => true, 'requests' => array_map(fn($r) => [
            'id' => (int)$r['id'], 'name' => (string)($r['username'] ?? 'Smazaný uživatel'), 'role' => (string)($r['role'] ?? ''),
            'school' => (string)$r['school'], 'subjects' => (string)$r['subjects'], 'note' => (string)$r['note'],
            'status' => (string)$r['status'], 'createdAt' => (string)$r['created_at'],
        ], $rows)]);
    }
    $err = srma_teacher_decide($db, (int)($in['id'] ?? 0), !empty($in['approve']));
    if ($err !== null) {
        srma_fail($err[0], $err[1]);
    }
    srma_json(['ok' => true]);
}

// ============================================================================
// UČITEL: kvízy a hry
// ============================================================================

$me = srma_require_teacher();
$myId = (int)$me['id'];
$isAdmin = $me['role'] === 'Admin';

if ($action === 'mine') {
    $st = $db->prepare('SELECT id, title, course, level, questions, updated_at FROM quizzes WHERE owner_id = ? ORDER BY updated_at DESC');
    $st->execute([$myId]);
    $quizzes = array_map(fn($q) => ['id' => (int)$q['id'], 'title' => (string)$q['title'], 'course' => (string)$q['course'],
        'level' => (string)$q['level'], 'questions' => json_decode((string)$q['questions'], true) ?: [], 'updatedAt' => (string)$q['updated_at']],
        $st->fetchAll(PDO::FETCH_ASSOC));
    $st = $db->prepare('SELECT g.id, g.quiz_id, g.code, g.mode, g.status, g.title, g.course, g.created_at, g.closes_at,
        (SELECT COUNT(*) FROM quiz_players p WHERE p.game_id = g.id) AS players
        FROM quiz_games g WHERE g.owner_id = ? ORDER BY g.id DESC LIMIT 30');
    $st->execute([$myId]);
    $now = srma_now();
    $games = array_map(fn($g) => ['id' => (int)$g['id'], 'quizId' => (int)$g['quiz_id'], 'code' => (string)$g['code'], 'mode' => (string)$g['mode'],
        'status' => $g['status'] !== 'done' && $g['closes_at'] <= $now ? 'done' : (string)$g['status'],
        'title' => (string)$g['title'], 'course' => (string)$g['course'], 'createdAt' => (string)$g['created_at'],
        'closesAt' => (string)$g['closes_at'], 'players' => (int)$g['players']], $st->fetchAll(PDO::FETCH_ASSOC));
    srma_json(['ok' => true, 'quizzes' => $quizzes, 'games' => $games]);
}

if ($action === 'save') {
    srma_forbid_child($me);
    $title = trim((string)($in['title'] ?? ''));
    $course = (string)($in['course'] ?? '');
    $level = (string)($in['level'] ?? '');
    if (mb_strlen($title) < 2 || mb_strlen($title) > 80) {
        srma_fail('Název kvízu musí mít 2 až 80 znaků.');
    }
    if (srma_text_vulgar($title)) {
        srma_fail('Název obsahuje nevhodné slovo.');
    }
    if (!in_array($course, SRMA_QUIZ_COURSES, true) || !in_array($level, SRMA_QUIZ_LEVELS, true)) {
        srma_fail('Vyber jazyk a úroveň.');
    }
    $qs = json_encode(srma_quiz_clean_questions($in['questions'] ?? null, $course), JSON_UNESCAPED_UNICODE);
    $id = (int)($in['id'] ?? 0);
    $now = srma_now();
    if ($id > 0) {
        $st = $db->prepare('UPDATE quizzes SET title = ?, course = ?, level = ?, questions = ?, updated_at = ? WHERE id = ? AND owner_id = ?');
        $st->execute([$title, $course, $level, $qs, $now, $id, $myId]);
        if ($st->rowCount() === 0) {
            srma_fail('Kvíz nenalezen.', 404);
        }
    } else {
        $st = $db->prepare('SELECT COUNT(*) FROM quizzes WHERE owner_id = ?');
        $st->execute([$myId]);
        if ((int)$st->fetchColumn() >= SRMA_QUIZ_MAX_OWNED) {
            srma_fail('Máš už ' . SRMA_QUIZ_MAX_OWNED . ' kvízů. Nějaký prosím smaž.', 429);
        }
        $db->prepare('INSERT INTO quizzes (owner_id, title, course, level, questions, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
            ->execute([$myId, $title, $course, $level, $qs, $now, $now]);
        $id = (int)$db->lastInsertId();
    }
    srma_json(['ok' => true, 'id' => $id]);
}

if ($action === 'delete') {
    $db->prepare('DELETE FROM quizzes WHERE id = ? AND owner_id = ?')->execute([(int)($in['id'] ?? 0), $myId]);
    srma_json(['ok' => true]);
}

if ($action === 'start') {
    srma_forbid_child($me);
    $st = $db->prepare('SELECT * FROM quizzes WHERE id = ? AND owner_id = ?');
    $st->execute([(int)($in['quizId'] ?? 0), $myId]);
    $quiz = $st->fetch(PDO::FETCH_ASSOC);
    if (!$quiz) {
        srma_fail('Kvíz nenalezen.', 404);
    }
    $mode = ($in['mode'] ?? '') === 'live' ? 'live' : 'self';
    $days = max(1, min(14, (int)($in['days'] ?? 7)));
    $st = $db->prepare("SELECT COUNT(*) FROM quiz_games WHERE owner_id = ? AND status <> 'done' AND closes_at > ?");
    $st->execute([$myId, srma_now()]);
    if ((int)$st->fetchColumn() >= 20) {
        srma_fail('Máš spuštěno už 20 kvízů. Nějaký prosím ukonči.', 429);
    }
    $code = srma_new_code($db);
    $closes = date('Y-m-d H:i:s', time() + ($mode === 'live' ? 3 * 3600 : $days * 86400));
    $db->prepare('INSERT INTO quiz_games (quiz_id, owner_id, code, mode, status, title, course, level, questions, created_at, closes_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
        ->execute([(int)$quiz['id'], $myId, $code, $mode, $mode === 'live' ? 'lobby' : 'open', $quiz['title'], $quiz['course'], $quiz['level'], $quiz['questions'], srma_now(), $closes]);
    $gameId = (int)$db->lastInsertId();
    {
        // staré hry 60 dní po skončení mažeme (i s hráči a odpověďmi)
        $old = date('Y-m-d H:i:s', time() - 60 * 86400);
        $ids = $db->prepare('SELECT id FROM quiz_games WHERE closes_at < ?');
        $ids->execute([$old]);
        foreach ($ids->fetchAll(PDO::FETCH_COLUMN) as $gid) {
            $db->prepare('DELETE FROM quiz_answers WHERE game_id = ?')->execute([(int)$gid]);
            $db->prepare('DELETE FROM quiz_players WHERE game_id = ?')->execute([(int)$gid]);
            $db->prepare('DELETE FROM quiz_games WHERE id = ?')->execute([(int)$gid]);
        }
    }
    srma_json(['ok' => true, 'id' => $gameId, 'code' => $code]);
}

if ($action === 'host') {
    $g = srma_game_owned($db, (int)($_GET['id'] ?? 0), $myId, $isAdmin);
    $qs = json_decode((string)$g['questions'], true) ?: [];
    $board = srma_board($db, (int)$g['id'], 0);
    $st = $db->prepare('SELECT id, seen_at FROM quiz_players WHERE game_id = ?');
    $st->execute([(int)$g['id']]);
    $seen = [];
    $onlineFrom = date('Y-m-d H:i:s', time() - 15);
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $seen[(int)$r['id']] = $r['seen_at'] >= $onlineFrom;
    }
    foreach ($board as &$b) {
        $b['online'] = $seen[$b['id']] ?? false;
    }
    unset($b);
    // úspěšnost po otázkách
    $st = $db->prepare('SELECT q, choice, COUNT(*) AS n, SUM(ok) AS good FROM quiz_answers WHERE game_id = ? GROUP BY q, choice');
    $st->execute([(int)$g['id']]);
    $stats = [];
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $q = (int)$r['q'];
        $stats[$q] = $stats[$q] ?? ['answers' => 0, 'good' => 0, 'choices' => []];
        $stats[$q]['answers'] += (int)$r['n'];
        $stats[$q]['good'] += (int)$r['good'];
        $stats[$q]['choices'][(string)(int)$r['choice']] = (int)$r['n'];
    }
    $status = $g['status'] !== 'done' && $g['closes_at'] <= srma_now() ? 'done' : (string)$g['status'];
    $out = ['ok' => true, 'game' => ['id' => (int)$g['id'], 'code' => (string)$g['code'], 'mode' => (string)$g['mode'], 'status' => $status,
        'title' => (string)$g['title'], 'course' => (string)$g['course'], 'level' => (string)$g['level'], 'closesAt' => (string)$g['closes_at'],
        'questions' => $qs, 'curQ' => (int)$g['cur_q']], 'players' => $board, 'stats' => (object)array_map(fn($s) => ['choices' => (object)$s['choices']] + $s, $stats)];
    if ($g['mode'] === 'live') {
        $ph = srma_live_phase($db, $g);
        $out['phase'] = $ph['phase'];
        $out['leftMs'] = $ph['leftMs'];
    }
    srma_json($out);
}

if ($action === 'host_next') {
    $g = srma_game_owned($db, (int)($in['id'] ?? 0), $myId, $isAdmin);
    if ($g['mode'] !== 'live' || $g['status'] === 'done') {
        srma_fail('Hra neběží.', 409);
    }
    $qs = json_decode((string)$g['questions'], true) ?: [];
    $next = (int)$g['cur_q'] + 1;
    if ($next >= count($qs)) {
        $db->prepare("UPDATE quiz_games SET status = 'done' WHERE id = ?")->execute([(int)$g['id']]);
    } else {
        $db->prepare("UPDATE quiz_games SET status = 'running', cur_q = ?, q_started_ms = ? WHERE id = ? AND cur_q = ?")
            ->execute([$next, srma_ms() + 1500, (int)$g['id'], (int)$g['cur_q']]);
    }
    srma_json(['ok' => true]);
}

if ($action === 'close') {
    $g = srma_game_owned($db, (int)($in['id'] ?? 0), $myId, $isAdmin);
    $db->prepare("UPDATE quiz_games SET status = 'done' WHERE id = ?")->execute([(int)$g['id']]);
    srma_json(['ok' => true]);
}

if ($action === 'delete_game') {
    $g = srma_game_owned($db, (int)($in['id'] ?? 0), $myId, $isAdmin);
    $gid = (int)$g['id'];
    $db->prepare('DELETE FROM quiz_answers WHERE game_id = ?')->execute([$gid]);
    $db->prepare('DELETE FROM quiz_players WHERE game_id = ?')->execute([$gid]);
    $db->prepare('DELETE FROM quiz_games WHERE id = ?')->execute([$gid]);
    try {
        $db->prepare("UPDATE school_classes SET quiz_code = '', quiz_title = '' WHERE quiz_code = ? AND teacher_id = ?")->execute([(string)$g['code'], (int)$g['owner_id']]);
    } catch (Throwable $e) {
        // sloupce ve třídách se zakládají až při prvním zadání kvízu
    }
    srma_json(['ok' => true]);
}

srma_fail('Neznámá akce.', 404);
