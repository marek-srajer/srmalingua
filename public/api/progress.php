<?php
/**
 * SrmaLingua – Uložení postupu a profilu přihlášeného uživatele
 * POST progress.php  {user: UserAccount}
 * Role, heslo ani e-mail se tudy změnit nedají (e-mail jen přes auth.php?action=email_change_*).
 * Server hlídá, aby XP a série nerostly rychleji, než jde reálně získat.
 */

require __DIR__ . '/db.php';

/** Nejvýš tolik XP za den (UTC) v součtu všech kurzů */
const SRMA_XP_PER_DAY = 3000;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    srma_fail('Použij POST.', 405);
}
$me = srma_require_user();
$in = srma_input(2000000);
// Uložení téhož účtu jedno po druhém (dvě záložky naráz by jinak obě viděly stejný denní limit a XP v cechu a lize by se násobilo);
// po získání zámku znovu načteme data, aby se počítalo z posledního uloženého stavu. Zámek se uvolní s koncem spojení.
$lockDb = srma_db();
if ($lockDb->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql') {
    $lockDb->query('SELECT GET_LOCK(' . $lockDb->quote('srma_progress_' . (int)$me['id']) . ', 10)');
    $st = $lockDb->prepare('SELECT data FROM users WHERE id = ?');
    $st->execute([(int)$me['id']]);
    $me['data'] = (string)$st->fetchColumn();
}

/** E-mailové volby mění jen přepínač v Profilu ({prefs: {…}}); běžné ukládání postupu je nepřepíše,
 *  aby odhlášení odkazem z e-mailu platilo i při otevřené aplikaci */
const SRMA_MAIL_PREFS = ['reminderEmail', 'inactiveEmail', 'parentWeekly', 'learnerWeekly'];
if (is_array($in['prefs'] ?? null)) {
    if ($me['role'] === 'Dítě') {
        srma_fail('Tohle dětský profil nemění.', 403);
    }
    $data = json_decode((string)$me['data'], true);
    $data = is_array($data) ? $data : [];
    foreach ($in['prefs'] as $k => $v) {
        if (in_array($k, SRMA_MAIL_PREFS, true) && is_bool($v)) {
            $data[$k] = $v;
        }
    }
    // změna nastavení není učení: updated_at (e-mail po pauze) se nemění
    $db = srma_db();
    $json = json_encode($data, JSON_UNESCAPED_UNICODE);
    try {
        $db->prepare('UPDATE users SET data = ?, updated_at = updated_at WHERE id = ?')->execute([$json, $me['id']]);
    } catch (Throwable $e) {
        $db->prepare('UPDATE users SET data = ? WHERE id = ?')->execute([$json, $me['id']]); // testovací SQLite nemá updated_at
    }
    srma_json(['ok' => true]);
}

$user = is_array($in['user'] ?? null) ? $in['user'] : null;
if (!$user) {
    srma_fail('Chybí data.');
}

$db = srma_db();

// Dítě ukládá jen hvězdičky a samolepky (data.kids); nic jiného, žádné XP, série ani cech
if ($me['role'] === 'Dítě') {
    $kids = $user['kids'] ?? null;
    $okId = fn($id) => is_string($id) && preg_match('/^[a-z0-9-]{1,30}$/', $id) === 1;
    $okInt = fn($v, int $max) => is_int($v) && $v >= 0 && $v <= $max;
    $valid = is_array($kids)
        && is_string($kids['course'] ?? null) && strlen($kids['course']) <= 5
        && is_array($kids['topics'] ?? null) && count($kids['topics']) <= 40
        && is_array($kids['stickers'] ?? null) && array_is_list($kids['stickers']) && count($kids['stickers']) <= 200
        && $okInt($kids['stars'] ?? null, 99999);
    if ($valid) {
        foreach ($kids['topics'] as $tid => $t) {
            if (!$okId((string)$tid) || !is_array($t) || !$okInt($t['lessons'] ?? null, 99) || !$okInt($t['stars'] ?? null, 999)) {
                $valid = false;
                break;
            }
        }
        foreach ($kids['stickers'] as $sid) {
            if (!$okId($sid)) {
                $valid = false;
                break;
            }
        }
    }
    // chybovníček: „idTématu|slovo“ => 1–2, nejvýš 30
    $review = $kids['review'] ?? null;
    if ($valid && $review !== null) {
        $valid = is_array($review) && count($review) <= 30;
        foreach ($valid ? $review : [] as $rk => $rn) {
            if (!preg_match('/^[a-z0-9-]{1,30}\|[A-Za-z][A-Za-z \'-]{0,29}$/', (string)$rk) || !in_array($rn, [1, 2], true)) {
                $valid = false;
                break;
            }
        }
    }
    // adventní kalendář: {y: rok, d: [dny 1–24 bez opakování]}
    $advent = $kids['advent'] ?? null;
    if ($valid && $advent !== null) {
        $d = $advent['d'] ?? null;
        $valid = is_array($advent) && is_int($advent['y'] ?? null) && $advent['y'] >= 2026 && $advent['y'] <= 2100
            && is_array($d) && array_is_list($d) && count($d) <= 24 && count(array_unique($d)) === count($d);
        foreach ($valid ? $d : [] as $day) {
            if (!is_int($day) || $day < 1 || $day > 24) {
                $valid = false;
                break;
            }
        }
    }
    if (!$valid) {
        srma_fail('Neplatná data.', 400);
    }
    $stored = json_decode((string)$me['data'], true);
    if (!is_array($stored)) {
        $stored = [];
    }
    $newKids = [
        'course' => $kids['course'],
        'topics' => array_map(fn($t) => ['lessons' => $t['lessons'], 'stars' => $t['stars']], $kids['topics']),
        'stickers' => $kids['stickers'],
        'stars' => $kids['stars'],
    ];
    // starší zařízení nebo záložka nesmí ubrat hvězdičky, lekce ani nálepky (nikde se neutrácí) – bereme maximum a sjednocení
    $sk = is_array($stored['kids'] ?? null) ? $stored['kids'] : [];
    $newKids['stars'] = max($newKids['stars'], (int)($sk['stars'] ?? 0));
    // nejvýš 600 hvězdiček za den (200 lekcí bez chyby) – počet posílá prohlížeč
    $kg = $stored['_kguard'] ?? null;
    if (!is_array($kg) || ($kg['d'] ?? '') !== srma_today()) {
        $kg = ['d' => srma_today(), 's' => (int)($sk['stars'] ?? 0)];
    }
    $newKids['stars'] = min($newKids['stars'], (int)$kg['s'] + 600);
    $stored['_kguard'] = $kg;
    foreach ((is_array($sk['topics'] ?? null) ? $sk['topics'] : []) as $tid => $t) {
        if (!is_array($t)) {
            continue;
        }
        $n = $newKids['topics'][$tid] ?? ['lessons' => 0, 'stars' => 0];
        $newKids['topics'][$tid] = ['lessons' => max((int)$n['lessons'], (int)($t['lessons'] ?? 0)), 'stars' => max((int)$n['stars'], (int)($t['stars'] ?? 0))];
    }
    if (is_array($sk['stickers'] ?? null)) {
        $newKids['stickers'] = array_slice(array_values(array_unique(array_merge(array_filter($sk['stickers'], 'is_string'), $newKids['stickers']))), 0, 200);
    }
    // id odměněných her kvízu: jen kladná celá čísla bez duplicit, posledních 30; když chybí, zůstane uložené
    $quizzes = $kids['quizzes'] ?? ($stored['kids']['quizzes'] ?? null);
    if (is_array($quizzes) && is_array($sk['quizzes'] ?? null)) {
        $quizzes = array_merge($sk['quizzes'], $quizzes);
    }
    if (is_array($quizzes)) {
        $clean = [];
        foreach ($quizzes as $qid) {
            if (is_int($qid) && $qid > 0 && !in_array($qid, $clean, true)) {
                $clean[] = $qid;
            }
        }
        $newKids['quizzes'] = array_slice($clean, -30);
    }
    // když starší stránka chybovníček nepošle, zůstane uložený
    $review = $review ?? ($stored['kids']['review'] ?? null);
    if (is_array($review) && count($review) > 0) {
        $newKids['review'] = $review;
    }
    // když starší stránka advent nepošle, zůstane uložený
    $advent = $advent ?? ($stored['kids']['advent'] ?? null);
    if (is_array($advent)) {
        $newKids['advent'] = ['y' => (int)$advent['y'], 'd' => array_values($advent['d'])];
    }
    // týdenní přehled pro učitele: jen kladný přírůstek lekcí a hvězdiček oproti uloženému
    $sum = fn($k, string $f) => is_array($k['topics'] ?? null) ? array_sum(array_map(fn($t) => (int)($t[$f] ?? 0), $k['topics'])) : 0;
    $oldKids = $stored['kids'] ?? [];
    try {
        srma_weekly_add($db, (int)$me['id'], 'deti', $sum($newKids, 'lessons') - $sum($oldKids, 'lessons'), 0, $newKids['stars'] - (int)($oldKids['stars'] ?? 0));
    } catch (Throwable $e) {
        error_log('SrmaLingua weekly: ' . $e->getMessage());
    }
    $stored['kids'] = $newKids;
    $db->prepare('UPDATE users SET data = ? WHERE id = ?')->execute([json_encode($stored, JSON_UNESCAPED_UNICODE), $me['id']]);
    srma_json(['ok' => true]);
}

$username = trim((string)($user['username'] ?? $me['username']));
if ($username !== $me['username']) {
    if (!srma_valid_username($username)) {
        $username = $me['username'];
    } else {
        $problem = srma_name_problem($username);
        if ($problem !== null) {
            srma_fail($problem, 422);
        }
        $stmt = $db->prepare('SELECT COUNT(*) FROM users WHERE id <> ? AND (LOWER(username) = LOWER(?) OR LOWER(email) = LOWER(?))');
        $stmt->execute([$me['id'], $username, $username]);
        if ((int)$stmt->fetchColumn() > 0) {
            srma_fail('Uživatel s tímto jménem již existuje.', 409);
        }
    }
}

$clean = srma_clean_progress($user);
$old = json_decode((string)$me['data'], true);
if (!is_array($old)) {
    $old = [];
}

// Odemknutí všech lekcí smí nastavit jen Admin (users.php), ne uživatel sám
unset($clean['unlockedAll'], $clean['testAccount']);
foreach (['unlockedAll', 'testAccount', 'teacherTips', ...SRMA_MAIL_PREFS] as $k) {
    if (array_key_exists($k, $old)) {
        $clean[$k] = $old[$k];
    }
}

// Učivo ze školy: data.ucivo[kurz][téma] = {l: hotové lekce 1–3, t: 0|1}; slučuje se sjednocením a maximem, starší záložka nic neubere
if (!is_array($user['ucivo'] ?? null)) {
    if (array_key_exists('ucivo', $old)) {
        $clean['ucivo'] = $old['ucivo']; // chybí nebo je neplatné: zůstane uložené
    } else {
        unset($clean['ucivo']);
    }
} else {
    $mergedUcivo = [];
    foreach ([$old['ucivo'] ?? null, $user['ucivo']] as $src) {
        foreach (is_array($src) ? $src : [] as $c => $topics) {
            if (!preg_match('/^[a-z]{2}$/', (string)$c) || !is_array($topics)) {
                continue;
            }
            foreach ($topics as $tid => $t) {
                $tid = (string)$tid;
                if (!preg_match('/^[a-z0-9-]{1,24}$/', $tid) || !is_array($t)) {
                    continue;
                }
                if (!isset($mergedUcivo[$c][$tid]) && count($mergedUcivo[$c] ?? []) >= 50) {
                    continue;
                }
                $l = array_merge($mergedUcivo[$c][$tid]['l'] ?? [], is_array($t['l'] ?? null) ? $t['l'] : []);
                $l = array_values(array_unique(array_filter($l, fn($n) => is_int($n) && $n >= 1 && $n <= 3)));
                sort($l);
                $mergedUcivo[$c][$tid] = ['l' => $l, 't' => max((int)($mergedUcivo[$c][$tid]['t'] ?? 0), ($t['t'] ?? 0) == 1 ? 1 : 0)];
            }
        }
    }
    $clean['ucivo'] = $mergedUcivo ?: new stdClass();
}

// --- Ochrana žebříčku: XP a série nesmí skočit víc, než jde za den reálně získat ---
$today = srma_today();
$guard = is_array($old['_guard'] ?? null) ? $old['_guard'] : [];
if (($guard['d'] ?? '') !== $today) {
    $guard = ['d' => $today, 'g' => 0, 's' => is_array($guard['s'] ?? null) ? $guard['s'] : []];
}
$capped = false;

/**
 * Omezí růst XP a série v jednom bloku postupu (celý účet nebo jeden kurz).
 * $allowed = kolik XP smí ještě dnes přibýt; $streakKey = pod jakým klíčem se hlídá série (null = nehlídat).
 */
$limit = function (array &$new, array $prev, int $allowed, ?string $streakKey) use (&$guard, &$capped, $today): int {
    $gain = 0;
    // den poslední lekce nesmí být v budoucnu (jinak by série nikdy nevypršela)
    if ((string)($new['lastLessonDate'] ?? '') > $today) {
        $new['lastLessonDate'] = $today;
    }
    // starý snímek (záložka nebo zařízení otevřené od dřívějška): XP, série a hotové lekce nesmí klesnout
    $prevDay = (string)($prev['lastLessonDate'] ?? '');
    if ($prevDay !== '' && (string)($new['lastLessonDate'] ?? '') < $prevDay) {
        foreach (['xp', 'streak', 'lastLessonDate', 'todayCompletedCount'] as $k) {
            if (array_key_exists($k, $prev)) {
                $new[$k] = $prev[$k];
            }
        }
        foreach (['completedLessons', 'masteredWordIds'] as $k) {
            if (is_array($prev[$k] ?? null)) {
                $new[$k] = array_values(array_unique(array_merge($prev[$k], is_array($new[$k] ?? null) ? $new[$k] : [])));
            }
        }
    }
    if (array_key_exists('xp', $new)) {
        $was = max(0, (int)($prev['xp'] ?? 0));
        $now = max(0, (int)$new['xp']);
        if ($now - $was > $allowed) {
            $now = $was + $allowed;
            $capped = true;
        }
        $new['xp'] = $now;
        $gain = max(0, $now - $was);
    }
    // série se hlídá po kurzech (pole nahoře jen zrcadlí právě otevřený kurz)
    if ($streakKey !== null && array_key_exists('streak', $new)) {
        $key = $streakKey;
        $was = max(0, (int)($prev['streak'] ?? 0));
        $now = max(0, (int)$new['streak']);
        if ($now > $was) {
            // série roste nejvýš o 1 a jen jednou za den
            if (($guard['s'][$key] ?? '') === $today) {
                $now = $was;
                $capped = true;
            } else {
                if ($now > $was + 1) {
                    $capped = true;
                }
                $now = $was + 1;
                $guard['s'][$key] = $today;
            }
        }
        $new['streak'] = $now;
    }
    return $gain;
};

$allowed = max(0, SRMA_XP_PER_DAY - (int)($guard['g'] ?? 0));
// Kurzy, které klient neposlal, zůstávají – bez nich by žebříček četl neomezená pole nahoře
if (is_array($old['courses'] ?? null)) {
    $clean['courses'] = array_merge($old['courses'], is_array($clean['courses'] ?? null) ? $clean['courses'] : []);
}
$hasCourses = is_array($clean['courses'] ?? null);
// Pole nahoře: sérii hlídáme jen u starého účtu bez kurzů (tehdy je to série němčiny)
$gainTop = $limit($clean, $old, $allowed, $hasCourses ? null : 'de');
$gainCourses = 0;
$weekly = []; // kurz => [nové lekce, XP po limitu]
$newLessons = fn($n, $o) => count(array_diff(array_unique(array_filter((array)($n['completedLessons'] ?? []), 'is_string')), array_filter((array)($o['completedLessons'] ?? []), 'is_string')));
if (!$hasCourses) {
    $weekly['de'] = [$newLessons($clean, $old), $gainTop];
}
if ($hasCourses) {
    $oldCourses = is_array($old['courses'] ?? null) ? $old['courses'] : ['de' => $old];
    foreach ($clean['courses'] as $cid => $course) {
        // jen skutečné kurzy – vymyšlené kódy by si přidávaly sérii do žebříčku „všechny jazyky“
        if (!is_array($course) || !preg_match('/^(de|en|es)$/', (string)$cid)) {
            unset($clean['courses'][$cid]);
            continue;
        }
        $prevCourse = is_array($oldCourses[$cid] ?? null) ? $oldCourses[$cid] : [];
        // denní limit je společný pro všechny kurzy
        $gainCourse = $limit($course, $prevCourse, max(0, $allowed - $gainCourses), (string)$cid);
        $gainCourses += $gainCourse;
        $weekly[(string)$cid] = [$newLessons($course, $prevCourse), $gainCourse];
        $clean['courses'][$cid] = $course;
    }
}
// Učivo ze školy: nově hotové lekce a testy témat se počítají do lekcí týdne (completedLessons nemění)
$ucivoCount = fn($topics) => array_sum(array_map(fn($t) => is_array($t) ? count((array)($t['l'] ?? [])) + ((int)($t['t'] ?? 0) === 1 ? 1 : 0) : 0, is_array($topics) ? $topics : []));
foreach ((array)($clean['ucivo'] ?? []) as $cid => $topics) {
    $d = $ucivoCount($topics) - $ucivoCount(is_array($old['ucivo'] ?? null) ? ($old['ucivo'][$cid] ?? []) : []);
    if ($d > 0) {
        $weekly[(string)$cid] = [($weekly[(string)$cid][0] ?? 0) + $d, $weekly[(string)$cid][1] ?? 0];
    }
}
$guard['g'] = (int)($guard['g'] ?? 0) + max($gainTop, $gainCourses);
// Zmrazení série: v aplikaci jde mít nejvýš 2 (prohlížeč by mohl poslat libovolné číslo)
$capFreezes = function (array &$block): void {
    if (array_key_exists('streakFreezes', $block)) {
        $block['streakFreezes'] = max(0, min(2, (int)$block['streakFreezes']));
    }
};
$capFreezes($clean);
if (is_array($clean['courses'] ?? null)) {
    foreach ($clean['courses'] as $cid => $course) {
        if (is_array($course)) {
            $capFreezes($course);
            $clean['courses'][$cid] = $course;
        }
    }
}
$clean['_guard'] = $guard;
// ochrana série za pozvánku (srma_invite_reward): prohlížeč ji nastavit nesmí, jednou ji dostane v odpovědi
unset($clean['_freezeBonus']);
$freezeBonus = (int)($old['_freezeBonus'] ?? 0);
// Dohoda o spolupráci: datum přijetí se zapíše i do bezpečnostního logu (doklad souhlasu)
if ((int)($clean['teamAgreement']['v'] ?? 0) > (int)($old['teamAgreement']['v'] ?? 0)) {
    srma_log('team_agreement', 'u' . $me['id'], 'verze ' . (int)$clean['teamAgreement']['v']);
}
if ($capped) {
    srma_log('progress_capped', 'u' . $me['id'], 'xp/streak');
}

$stmt = $db->prepare('UPDATE users SET username = ?, data = ? WHERE id = ?');
$stmt->execute([$username, json_encode($clean, JSON_UNESCAPED_UNICODE), $me['id']]);
// XP získané od posledního uložení jde i cechu (už po kontrole denního limitu)
try {
    srma_guild_add_xp($db, (int)$me['id'], $gainTop, 'lessons');
} catch (Throwable $e) {
    error_log('SrmaLingua guild xp: ' . $e->getMessage());
}
// týdenní přehled pro učitele (lekce a XP po kurzech)
try {
    foreach ($weekly as $cid => [$wl, $wx]) {
        srma_weekly_add($db, (int)$me['id'], (string)$cid, $wl, $wx, 0);
    }
} catch (Throwable $e) {
    error_log('SrmaLingua weekly: ' . $e->getMessage());
}
srma_json($freezeBonus > 0 ? ['ok' => true, 'freezeBonus' => $freezeBonus] : ['ok' => true]);
