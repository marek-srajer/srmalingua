<?php
/**
 * SrmaLingua – Přihlášení, registrace, odhlášení, aktuální uživatel
 * GET  auth.php?action=me
 * POST auth.php?action=login     {identifier, password}
 * POST auth.php?action=register  {username, email, password, data}  -> čeká na ověření e-mailu
 * POST auth.php?action=verify    {code}   (kód pošle send-mail.php, typ verify_email)
 * POST auth.php?action=reset_request {email}           -> kód pošle send-mail.php, typ reset_password
 * POST auth.php?action=reset_confirm {code, password}  -> nové heslo + přihlášení
 * POST auth.php?action=logout
 * POST auth.php?action=email_change_request {email, password} -> kód pošle send-mail.php, typ change_email
 * POST auth.php?action=email_change_confirm {code}             -> nový e-mail + upozornění na starou adresu
 * GET  auth.php?action=export          stažení vlastních dat (JSON)
 * POST auth.php?action=delete_account  {password}  smazání vlastního účtu
 */

require __DIR__ . '/db.php';

$action = $_GET['action'] ?? 'me';

if ($action === 'me') {
    $u = srma_current_user();
    srma_json(['ok' => true, 'user' => $u ? srma_user_out($u) : null, 'imp' => $u && !empty($_SESSION['imp'])]);
}

// ============================================================================
// TESTOVACÍ ÚČTY (jen Admin): vytvoření bez hesla a přepnutí do nich a zpět.
// Účty jsou v tabulce test_accounts, jen do nich se dá přepnout.
// ============================================================================
if (in_array($action, ['test_list', 'test_create', 'test_switch', 'test_back'], true)) {
    $db = srma_db();
    $db->exec('CREATE TABLE IF NOT EXISTS test_accounts (user_id INT NOT NULL PRIMARY KEY, created_at DATETIME NOT NULL)');
    $me = srma_require_user();
    $impId = (int)($_SESSION['imp'] ?? 0);
    $adminId = 0;
    if ($impId > 0) {
        $st = $db->prepare('SELECT id, role FROM users WHERE id = ?');
        $st->execute([$impId]);
        $a = $st->fetch();
        if ($a && $a['role'] === 'Admin') {
            $adminId = (int)$a['id'];
        }
    } elseif ($me['role'] === 'Admin') {
        $adminId = (int)$me['id'];
    }
    if (!$adminId) {
        srma_fail('Jen pro administrátora.', 403);
    }
    $list = function () use ($db): array {
        $rows = $db->query('SELECT u.id, u.username, u.email, u.role FROM test_accounts t JOIN users u ON u.id = t.user_id ORDER BY u.id')->fetchAll();
        return array_map(fn($r) => ['id' => (int)$r['id'], 'username' => (string)$r['username'], 'email' => (string)$r['email'], 'role' => (string)$r['role']], $rows);
    };
    if ($action === 'test_list') {
        srma_json(['ok' => true, 'accounts' => $list(), 'imp' => $impId > 0, 'current' => (int)$me['id']]);
    }
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        srma_fail('Neznámá akce.', 404);
    }
    $in = srma_input(2000);
    if ($action === 'test_create') {
        if ($impId > 0) {
            srma_fail('Nejdřív se přepni zpět na Admina.');
        }
        $have = count($list());
        $want = max(1, min(2, (int)($in['count'] ?? 2)));
        if ($have + $want > 5) {
            srma_fail('Testovacích účtů může být nejvýš 5.');
        }
        $made = 0;
        for ($n = 1; $n <= 20 && $made < $want; $n++) {
            $name = 'Tester' . $n;
            $email = 'test' . $n . '@srma.cz';
            $st = $db->prepare('SELECT id, username, email FROM users WHERE LOWER(username) = LOWER(?) OR LOWER(email) = LOWER(?)');
            $st->execute([$name, $email]);
            $ex = $st->fetchAll();
            if ($ex) {
                // Převzít jen účet, který tahle funkce už dřív založila (sedí jméno i e-mail) a chybí v seznamu
                if (count($ex) === 1 && $ex[0]['username'] === $name && strtolower((string)$ex[0]['email']) === $email) {
                    $chk = $db->prepare('SELECT COUNT(*) FROM test_accounts WHERE user_id = ?');
                    $chk->execute([(int)$ex[0]['id']]);
                    if ((int)$chk->fetchColumn() === 0) {
                        $db->prepare('INSERT INTO test_accounts (user_id, created_at) VALUES (?, ?)')->execute([(int)$ex[0]['id'], srma_now()]);
                        $made++;
                    }
                }
                continue;
            }
            $data = ['leaderboardPublic' => false, 'tourDone' => true, 'reminderEmail' => false, 'ageConfirmedAt' => date('c')];
            $db->prepare('INSERT INTO users (username, email, password_hash, role, data) VALUES (?, ?, ?, ?, ?)')
                ->execute([$name, $email, password_hash(bin2hex(random_bytes(24)), PASSWORD_DEFAULT), 'Uživatel', json_encode($data, JSON_UNESCAPED_UNICODE)]);
            $db->prepare('INSERT INTO test_accounts (user_id, created_at) VALUES (?, ?)')->execute([(int)$db->lastInsertId(), srma_now()]);
            $made++;
        }
        srma_log('test_create', (string)$made, (string)$adminId);
        srma_json(['ok' => true, 'accounts' => $list()]);
    }
    if ($action === 'test_switch') {
        $target = (int)($in['userId'] ?? 0);
        $st = $db->prepare('SELECT u.* FROM test_accounts t JOIN users u ON u.id = t.user_id WHERE u.id = ?');
        $st->execute([$target]);
        $row = $st->fetch();
        if (!$row) {
            srma_fail('Do tohoto účtu se přepnout nejde.', 404);
        }
        srma_login_session((int)$row['id'], (string)$row['password_hash']);
        $_SESSION['imp'] = $adminId;
        srma_log('test_switch', (string)$row['id'], (string)$adminId);
        srma_json(['ok' => true, 'user' => srma_user_out($row), 'imp' => true]);
    }
    if ($action === 'test_back') {
        $st = $db->prepare('SELECT * FROM users WHERE id = ?');
        $st->execute([$adminId]);
        $row = $st->fetch();
        if (!$row) {
            srma_fail('Admin nenalezen.', 404);
        }
        srma_login_session((int)$row['id'], (string)$row['password_hash']);
        unset($_SESSION['imp']);
        srma_json(['ok' => true, 'user' => srma_user_out($row), 'imp' => false]);
    }
}

// Export vlastních dat (GDPR – přístup a přenositelnost), stáhne se jako soubor JSON
if ($action === 'export') {
    $me = srma_require_user();
    srma_forbid_child($me);
    $db = srma_db();
    $stmt = $db->prepare('SELECT id, reporter_email, reporter_name, category, description, status, comments, created_at, resolved_at FROM bug_reports WHERE user_id = ? OR (reporter_email <> \'\' AND LOWER(reporter_email) = LOWER(?)) ORDER BY id');
    $stmt->execute([$me['id'], $me['email']]);
    $bugs = $stmt->fetchAll();
    $log = [];
    try {
        srma_log_table($db);
        // přezdívka jen u přihlašovacích událostí: jinak by jméno „anon“ nebo „105“ vrátilo cizí záznamy (hosté, dětské profily)
        $stmt = $db->prepare("SELECT event, ip, detail, created_at FROM security_log
            WHERE subject IN (?, ?) OR (subject = ? AND event IN ('login_fail', 'login_ok', 'login_blocked')) ORDER BY id");
        $stmt->execute([mb_strtolower($me['email']), 'u' . $me['id'], mb_strtolower($me['username'])]);
        $log = $stmt->fetchAll();
    } catch (Throwable $e) {
        $log = [];
    }
    $support = [];
    try {
        // i dar odeslaný bez přihlášení na vlastní e-mail
        $stmt = $db->prepare('SELECT display_name, email, amount, tier, message, hide_amount, status, created_at, approved_at FROM supporters WHERE user_id = ? OR (user_id IS NULL AND LOWER(email) = LOWER(?)) ORDER BY id');
        $stmt->execute([$me['id'], $me['email']]);
        $support = $stmt->fetchAll();
    } catch (Throwable $e) {
        $support = [];
    }
    $social = ['pratele' => [], 'vyzvy' => []];
    try {
        $stmt = $db->prepare('SELECT f.status, f.created_at, u.username AS kamarad FROM friendships f JOIN users u ON u.id = IF(f.user_a = ?, f.user_b, f.user_a) WHERE f.user_a = ? OR f.user_b = ? ORDER BY f.id');
        $stmt->execute([$me['id'], $me['id'], $me['id']]);
        $social['pratele'] = $stmt->fetchAll();
        $stmt = $db->prepare('SELECT kind, status, days, level, from_score, to_score, created_at, end_at, IF(from_id = ?, \'vyzyvatel\', \'vyzvany\') AS moje_role FROM challenges WHERE from_id = ? OR to_id = ? ORDER BY id');
        $stmt->execute([$me['id'], $me['id'], $me['id']]);
        $social['vyzvy'] = $stmt->fetchAll();
        $stmt = $db->prepare('SELECT code AS kod, uses AS pocet_registraci, created_at FROM invites WHERE user_id = ?');
        $stmt->execute([$me['id']]);
        $social['pozvanka'] = $stmt->fetch() ?: null;
    } catch (Throwable $e) {
        // tabulky ještě neexistují
    }
    $guild = null;
    try {
        srma_guild_tables($db);
        $stmt = $db->prepare('SELECT g.name AS cech, m.role AS role, m.xp_contrib AS prispevek_xp, m.joined_at AS clenem_od FROM guild_members m JOIN guilds g ON g.id = m.guild_id WHERE m.user_id = ?');
        $stmt->execute([$me['id']]);
        $guild = $stmt->fetch() ?: null;
    } catch (Throwable $e) {
        $guild = null;
    }
    $school = null;
    try {
        $stmt = $db->prepare('SELECT c.name AS trida, c.course AS jazyk, m.joined AS clenem_od FROM school_members m JOIN school_classes c ON c.id = m.class_id WHERE m.user_id = ?');
        $stmt->execute([$me['id']]);
        $school = ['zak_ve_tridach' => $stmt->fetchAll()];
        $stmt = $db->prepare('SELECT name AS trida, course AS jazyk, created AS zalozena FROM school_classes WHERE teacher_id = ?');
        $stmt->execute([$me['id']]);
        $school['moje_tridy'] = $stmt->fetchAll();
    } catch (Throwable $e) {
        $school = null;
    }
    $children = [];
    try {
        srma_ensure_parent_column($db);
        $stmt = $db->prepare('SELECT id, data FROM users WHERE parent_id = ? ORDER BY id');
        $stmt->execute([$me['id']]);
        $cst = $db->prepare('SELECT c.name, t.username AS teacher FROM school_members m JOIN school_classes c ON c.id = m.class_id JOIN users t ON t.id = c.teacher_id WHERE m.user_id = ?');
        foreach ($stmt->fetchAll() as $row) {
            $cst->execute([(int)$row['id']]);
            $cls = [];
            foreach ($cst->fetchAll() as $cr) {
                $cls[] = ['name' => (string)$cr['name'], 'teacher' => (string)$cr['teacher']];
            }
            $cd = json_decode((string)$row['data'], true);
            $cd = is_array($cd) ? $cd : [];
            $quizzes = [];
            try {
                $qst = $db->prepare('SELECT g.title, g.questions, p.score, p.correct, p.finished_at, p.joined_at FROM quiz_players p JOIN quiz_games g ON g.id = p.game_id WHERE p.user_id = ? ORDER BY p.id');
                $qst->execute([(int)$row['id']]);
                foreach ($qst->fetchAll() as $qr) {
                    $qs = json_decode((string)$qr['questions'], true);
                    $quizzes[] = ['title' => (string)$qr['title'], 'score' => (int)$qr['score'], 'correct' => (int)$qr['correct'],
                        'total' => is_array($qs) ? count($qs) : 0, 'date' => (string)($qr['finished_at'] ?: $qr['joined_at'])];
                }
            } catch (Throwable $e) {
                $quizzes = [];
            }
            $children[] = [
                'quizzes' => $quizzes,
                'name' => (string)($cd['kidName'] ?? ''),
                'grade' => (string)($cd['kidGrade'] ?? ''),
                'kids' => $cd['kids'] ?? null,
                'consentAt' => (string)($cd['consentAt'] ?? ''),
                'classes' => $cls,
                'weekly' => srma_weekly_export($db, (int)$row['id']),
            ];
        }
    } catch (Throwable $e) {
        $children = [];
    }
    $data = json_decode((string)$me['data'], true);
    $export = [
        'export_vytvoren' => date('c'),
        'spravce' => 'Marek Šrajer, Malá Bělá 134, Bakov nad Jizerou, IČO 19177682, info@mareksrajer.cz',
        'ucet' => [
            'prezdivka' => $me['username'],
            'email' => $me['email'],
            'role' => $me['role'],
            'zalozen' => $me['created_at'],
            'naposledy_zmenen' => $me['updated_at'],
            'posledni_navsteva' => $me['last_seen'] ?? null,
            'heslo' => 'ukládá se jen jako jednosměrný otisk (hash), proto není součástí exportu',
        ],
        'studijni_postup' => is_array($data) ? $data : [],
        'tydenni_aktivita' => srma_weekly_export($db, (int)$me['id']),
        'email_po_pauze' => (function () use ($db, $me) {
            try {
                $st = $db->prepare('SELECT stage AS kolikaty_email, sent_at AS odeslan FROM inactive_mail WHERE user_id = ?');
                $st->execute([(int)$me['id']]);
                return $st->fetch(PDO::FETCH_ASSOC) ?: null;
            } catch (Throwable $e) {
                return null;
            }
        })(),
        'tydenni_souhrn_rodici' => (function () use ($db, $me) {
            try {
                $st = $db->prepare('SELECT week_key AS posledni_odeslany_tyden FROM parent_weekly WHERE user_id = ?');
                $st->execute([(int)$me['id']]);
                return $st->fetch(PDO::FETCH_ASSOC) ?: null;
            } catch (Throwable $e) {
                return null;
            }
        })(),
        'tydenni_prehled' => (function () use ($db, $me) {
            try {
                $st = $db->prepare('SELECT week_key AS posledni_odeslany_tyden FROM learner_weekly WHERE user_id = ?');
                $st->execute([(int)$me['id']]);
                return $st->fetch(PDO::FETCH_ASSOC) ?: null;
            } catch (Throwable $e) {
                return null;
            }
        })(),
        'zdroj_registrace' => (function () use ($db, $me) {
            try {
                $st = $db->prepare('SELECT src AS zdroj, created AS datum FROM user_sources WHERE user_id = ?');
                $st->execute([(int)$me['id']]);
                return $st->fetch(PDO::FETCH_ASSOC) ?: null;
            } catch (Throwable $e) {
                return null;
            }
        })(),
        // další tabulky s údaji o uživateli (každá zvlášť – když tabulka ještě neexistuje, je null)
        'ucitelsky_ucet' => (function () use ($db, $me) {
            try {
                $st = $db->prepare('SELECT school AS skola, subjects AS predmety, note AS poznamka, status AS stav, created_at AS zadano, decided_at AS rozhodnuto FROM teacher_requests WHERE user_id = ? ORDER BY id');
                $st->execute([(int)$me['id']]);
                return $st->fetchAll(PDO::FETCH_ASSOC);
            } catch (Throwable $e) {
                return null;
            }
        })(),
        'moje_kvizy' => (function () use ($db, $me) {
            try {
                $st = $db->prepare('SELECT title AS nazev, course AS jazyk, level AS uroven, created_at AS vytvoren FROM quizzes WHERE owner_id = ? ORDER BY id');
                $st->execute([(int)$me['id']]);
                return $st->fetchAll(PDO::FETCH_ASSOC);
            } catch (Throwable $e) {
                return null;
            }
        })(),
        'vysledky_kvizu' => (function () use ($db, $me) {
            try {
                $st = $db->prepare('SELECT g.title AS kviz, p.nick AS prezdivka, p.score AS body, p.correct AS spravne, p.joined_at AS hrano FROM quiz_players p JOIN quiz_games g ON g.id = p.game_id WHERE p.user_id = ? ORDER BY p.id');
                $st->execute([(int)$me['id']]);
                return $st->fetchAll(PDO::FETCH_ASSOC);
            } catch (Throwable $e) {
                return null;
            }
        })(),
        'veta_dne' => (function () use ($db, $me) {
            try {
                $st = $db->prepare('SELECT day AS den, course AS jazyk, ms AS cas_ms, first_try AS napoprve FROM daily_results WHERE user_id = ? ORDER BY day');
                $st->execute([(int)$me['id']]);
                return $st->fetchAll(PDO::FETCH_ASSOC);
            } catch (Throwable $e) {
                return null;
            }
        })(),
        'liga' => (function () use ($db, $me) {
            try {
                $st = $db->prepare('SELECT week_key AS tyden, tier AS liga, grp AS skupina FROM league_members WHERE user_id = ? ORDER BY week_key');
                $st->execute([(int)$me['id']]);
                return $st->fetchAll(PDO::FETCH_ASSOC);
            } catch (Throwable $e) {
                return null;
            }
        })(),
        'upozorneni_v_zarizeni' => (function () use ($db, $me) {
            try {
                $st = $db->prepare('SELECT created AS zapnuto FROM push_subs WHERE user_id = ?');
                $st->execute([(int)$me['id']]);
                return $st->fetchAll(PDO::FETCH_ASSOC);
            } catch (Throwable $e) {
                return null;
            }
        })(),
        'overene_vety' => (function () use ($db, $me) {
            try {
                $st = $db->prepare('SELECT lang AS jazyk, ex_id AS veta, checked_at AS overeno FROM content_checks WHERE user_id = ?');
                $st->execute([(int)$me['id']]);
                return $st->fetchAll(PDO::FETCH_ASSOC);
            } catch (Throwable $e) {
                return null;
            }
        })(),
        'children' => $children,
        'hlaseni_chyb' => $bugs,
        'podpora_projektu' => $support,
        'pratele_a_vyzvy' => $social,
        'cech' => $guild,
        'skola' => $school,
        'bezpecnostni_zaznamy' => $log,
    ];
    srma_log('data_export', mb_strtolower($me['email']));
    header('Content-Disposition: attachment; filename="srmalingua-moje-data.json"');
    echo json_encode($export, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    srma_fail('Použij POST.', 405);
}
$in = srma_input(2000000);

// Smazání vlastního účtu (GDPR – výmaz); vyžaduje heslo
if ($action === 'delete_account') {
    $me = srma_require_user();
    srma_forbid_child($me);
    if (!password_verify((string)($in['password'] ?? ''), $me['password_hash'])) {
        srma_log('delete_fail', mb_strtolower($me['email']));
        usleep(400000);
        srma_fail('Heslo nesouhlasí.', 401);
    }
    if ($me['role'] === 'Admin') {
        srma_fail('Účet administrátora nelze smazat tímto tlačítkem.', 403);
    }
    $db = srma_db();
    // dětské profily patří rodiči – zmizí s ním
    srma_ensure_parent_column($db);
    $kidIds = [];
    try {
        $stmt = $db->prepare('SELECT id FROM users WHERE parent_id = ?');
        $stmt->execute([$me['id']]);
        $kidIds = array_map('intval', $stmt->fetchAll(PDO::FETCH_COLUMN));
    } catch (Throwable $e) {
        // sloupec parent_id se nepodařilo přidat – dětské profily ještě nejsou
    }
    $db->beginTransaction();
    foreach ($kidIds as $kid) {
        $db->prepare('DELETE FROM users WHERE id = ?')->execute([$kid]);
    }
    // hlášení chyb zůstanou kvůli opravám aplikace, ale bez vazby na osobu
    $db->prepare("UPDATE bug_reports SET user_id = NULL, reporter_email = '', reporter_name = 'Smazaný uživatel' WHERE user_id = ? OR LOWER(reporter_email) = LOWER(?)")
        ->execute([$me['id'], $me['email']]);
    $db->prepare('DELETE FROM users WHERE id = ?')->execute([$me['id']]);
    $db->commit();
    // záznamy v Síni slávy patří k účtu – při výmazu účtu zmizí i ony
    try {
        $db->prepare('DELETE FROM supporters WHERE user_id = ? OR (user_id IS NULL AND LOWER(email) = LOWER(?))')->execute([$me['id'], $me['email']]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
    try {
        $db->prepare('DELETE FROM friendships WHERE user_a = ? OR user_b = ?')->execute([$me['id'], $me['id']]);
        $db->prepare('DELETE FROM challenges WHERE from_id = ? OR to_id = ?')->execute([$me['id'], $me['id']]);
        $db->prepare('DELETE FROM invites WHERE user_id = ?')->execute([$me['id']]);
    } catch (Throwable $e) {
        // tabulky ještě neexistují
    }
    try {
        srma_guild_remove_member($db, (int)$me['id'], 'deleted');
    } catch (Throwable $e) {
        error_log('SrmaLingua guild delete: ' . $e->getMessage());
    }
    srma_school_cleanup($db, (int)$me['id']);
    foreach ($kidIds as $kid) {
        srma_school_cleanup($db, $kid);
        try {
            $db->prepare('DELETE FROM friendships WHERE user_a = ? OR user_b = ?')->execute([$kid, $kid]);
        } catch (Throwable $e) {
            // tabulka přátelství ještě neexistuje
        }
    }
    srma_log('account_deleted', 'u' . $me['id']);
    $_SESSION = [];
    $cp = session_get_cookie_params();
    setcookie(session_name(), '', [
        'expires' => time() - 3600,
        'path' => $cp['path'],
        'secure' => $cp['secure'],
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_destroy();
    srma_json(['ok' => true]);
}

if ($action === 'logout') {
    $_SESSION = [];
    $cp = session_get_cookie_params();
    setcookie(session_name(), '', [
        'expires' => time() - 3600,
        'path' => $cp['path'],
        'secure' => $cp['secure'],
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_destroy();
    srma_json(['ok' => true]);
}

if ($action === 'login') {
    $id = mb_substr(trim((string)($in['identifier'] ?? '')), 0, 190);
    $pass = (string)($in['password'] ?? '');
    $key = mb_strtolower($id);
    // max. 5 chybných pokusů na účet z jedné IP adresy, 20 z jedné IP a 50 na účet celkem za 15 minut
    // (cizí člověk tak jiný účet zablokovat nemůže, hromadné zkoušení hesel ano)
    $stmt = srma_db()->prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?) OR LOWER(username) = LOWER(?) LIMIT 1');
    $stmt->execute([$id, $id]);
    $row = $stmt->fetch();
    if ($row && $row['role'] === 'Dítě') {
        $row = false; // děti se přihlašují jen přes kids.php (PIN, omezení pokusů, 8 h)
    }
    if ($row) {
        $key = mb_strtolower((string)$row['username']); // jeden limit na účet, ať je zadané jméno, nebo e-mail
    }
    if (srma_recent_pair('login_fail', $key, srma_ip(), 15) >= 5 || srma_recent('login_fail', 'ip', srma_ip(), 15) >= 20 || srma_recent('login_fail', 'subject', $key, 15) >= 50) {
        srma_log('login_blocked', $key);
        srma_fail('Příliš mnoho neúspěšných pokusů o přihlášení. Zkus to prosím znovu za 15 minut.', 429);
    }
    // Heslo zkusíme přesně i bez mezer na okrajích (registrace je ořezávala, obnova hesla dřív ne)
    $usedPass = null;
    if (!$row) {
        // jeden výpočet hashe = stejná doba jako ověření hesla u existujícího účtu; neobvyklé heslo (dlouhé, s nulovým znakem) nesmí skončit chybou
        try {
            password_hash(substr(str_replace("\0", '', $pass), 0, 72), PASSWORD_DEFAULT);
        } catch (Throwable $e) {
        }
    }
    if ($row && password_verify($pass, $row['password_hash'])) {
        $usedPass = $pass;
    } elseif ($row && trim($pass) !== $pass && password_verify(trim($pass), $row['password_hash'])) {
        $usedPass = trim($pass);
    }
    if ($usedPass === null) {
        srma_log('login_fail', $key, $row ? 'spatne heslo' : 'neznamy ucet');
        usleep(400000);
        srma_fail('Neplatné přihlašovací údaje. Zkontroluj heslo nebo si vytvoř nový účet v záložce Registrace.', 401);
    }
    if (password_needs_rehash($row['password_hash'], PASSWORD_DEFAULT)) {
        $row['password_hash'] = password_hash($usedPass, PASSWORD_DEFAULT);
        srma_db()->prepare('UPDATE users SET password_hash = ? WHERE id = ?')->execute([$row['password_hash'], $row['id']]);
    }
    srma_login_session((int)$row['id'], (string)$row['password_hash']);
    srma_log('login_ok', $key, $row['role']);
    srma_admin_device_check(srma_db(), $row);
    srma_json(['ok' => true, 'user' => srma_user_out($row)]);
}

if ($action === 'register') {
    $email = trim((string)($in['email'] ?? ''));
    $username = trim((string)($in['username'] ?? ''));
    $pass = (string)($in['password'] ?? '');
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        srma_fail('Zadej prosím platnou e-mailovou adresu.');
    }
    if ($username === '') {
        $username = explode('@', $email)[0];
    }
    if (!srma_valid_username($username)) {
        srma_fail('Jméno může mít nejvýš 80 znaků a nesmí obsahovat @, < ani >.');
    }
    $problem = srma_name_problem($username);
    if ($problem !== null) {
        srma_fail($problem, 422);
    }
    if (mb_strlen($email) > 190) {
        srma_fail('E-mail je příliš dlouhý.');
    }
    if (mb_strlen($pass) < 8 || strlen($pass) > 72) {
        srma_fail('Heslo musí mít alespoň 8 znaků (nejvýš 72).');
    }
    if (srma_recent('register', 'ip', srma_ip(), 60) >= 5 || srma_recent('register_pending', 'ip', srma_ip(), 60) >= 15) {
        srma_fail('Z této adresy bylo založeno příliš mnoho účtů. Zkus to prosím později.', 429);
    }
    $db = srma_db();
    // přezdívky jsou veřejné (žebříček), proto obsazené jméno hlásíme hned
    $stmt = $db->prepare('SELECT COUNT(*) FROM users WHERE LOWER(username) = LOWER(?) OR LOWER(email) = LOWER(?)');
    $stmt->execute([$username, $username]);
    if ((int)$stmt->fetchColumn() > 0) {
        srma_fail('Tuto přezdívku už někdo používá. Zvol prosím jinou.', 409);
    }
    // obsazený e-mail ale navenek neprozradíme: majiteli adresy místo kódu přijde upozornění
    $stmt = $db->prepare('SELECT COUNT(*) FROM users WHERE LOWER(email) = LOWER(?)');
    $stmt->execute([$email]);
    $emailTaken = (int)$stmt->fetchColumn() > 0;
    $data = is_array($in['data'] ?? null) ? srma_clean_progress($in['data']) : [];
    unset($data['unlockedAll'], $data['testAccount']);
    // potvrzení 15+ / souhlasu rodiče (zaškrtávátko v registraci) musí být uložené
    if (!is_string($data['ageConfirmedAt'] ?? null) || $data['ageConfirmedAt'] === '') {
        srma_fail('Potvrď prosím, že je ti alespoň 15 let, nebo že máš souhlas rodiče.');
    }
    // Převzatý postup (host / starý účet v prohlížeči) se nedá nafouknout: nejvýš denní limit XP a série 1 den
    $capStart = function (array &$d): void {
        if (isset($d['xp'])) {
            $d['xp'] = max(0, min(3000, (int)$d['xp']));
        }
        if (isset($d['streak'])) {
            $d['streak'] = max(0, min(1, (int)$d['streak']));
        }
    };
    $capStart($data);
    if (is_array($data['courses'] ?? null)) {
        foreach ($data['courses'] as $cid => $c) {
            if (is_array($c)) {
                $capStart($c);
                $data['courses'][$cid] = $c;
            }
        }
    }
    // Účet se založí až po zadání kódu z e-mailu (auth.php?action=verify).
    // Kód vytváří a posílá server (send-mail.php, typ verify_email) – prohlížeč ho nikdy nezná.
    $_SESSION['pending_reg'] = [
        'email' => $email,
        'username' => $username,
        'password_hash' => password_hash($pass, PASSWORD_DEFAULT),
        'data' => $data,
        'code_hash' => '',
        'expires' => 0,
        'sent_at' => 0,
        'attempts' => 0,
        'invite' => srma_valid_invite($in['invite'] ?? null) ? $in['invite'] : '',
        'exists' => $emailTaken,
    ];
    srma_log('register_pending', mb_strtolower($email));
    srma_json(['ok' => true, 'pending' => true, 'email' => $email]);
}

// ---------------------------------------------------------------------------
// Zapomenuté heslo: kód e-mailem (vytváří ho server, prohlížeč ho nikdy nevidí).
// Odpověď je vždy stejná, aby z ní nešlo poznat, jestli účet s e-mailem existuje.
// ---------------------------------------------------------------------------
if ($action === 'reset_request') {
    $email = trim((string)($in['email'] ?? ''));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 190) {
        srma_fail('Zadej prosím platnou e-mailovou adresu.');
    }
    if (srma_recent('pwreset_request', 'ip', srma_ip(), 60) >= 10) {
        srma_fail('Příliš mnoho pokusů. Zkus to prosím později.', 429);
    }
    $stmt = srma_db()->prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(?) AND role <> \'Dítě\'');
    $stmt->execute([$email]);
    $uid = (int)$stmt->fetchColumn();
    $prev = $_SESSION['pwreset'] ?? null;
    $same = is_array($prev) && mb_strtolower((string)$prev['email']) === mb_strtolower($email);
    $_SESSION['pwreset'] = $same ? $prev : [
        'email' => $email,
        'uid' => $uid,
        'code' => '',
        'code_hash' => '',
        'expires' => 0,
        'sent_at' => 0,
        'attempts' => 0,
    ];
    srma_log('pwreset_request', mb_strtolower($email));
    srma_json(['ok' => true, 'email' => $email]);
}

if ($action === 'reset_confirm') {
    $p = $_SESSION['pwreset'] ?? null;
    if (!is_array($p) || empty($p['code_hash'])) {
        srma_fail('Platnost žádosti vypršela. Nech si prosím poslat nový kód.', 410);
    }
    $key = mb_strtolower((string)$p['email']);
    if (time() > (int)$p['expires']) {
        srma_fail('Platnost kódu vypršela (10 minut). Nech si poslat nový kód.', 410);
    }
    if ((int)$p['attempts'] >= 5) {
        srma_log('pwreset_blocked', $key);
        srma_fail('Příliš mnoho chybných pokusů. Nech si poslat nový kód.', 429);
    }
    // počítadlo v relaci jde obejít souběžnými požadavky – pokus se proto nejdřív zapíše do databáze a pak spočítá
    srma_log('pwreset_try', $key);
    if (srma_recent('pwreset_try', 'subject', $key, 10) > 10) {
        srma_fail('Příliš mnoho pokusů. Zkus to prosím za 10 minut.', 429);
    }
    $pass = trim((string)($in['password'] ?? ''));
    if (mb_strlen($pass) < 8 || strlen($pass) > 72) {
        srma_fail('Heslo musí mít alespoň 8 znaků (nejvýš 72).');
    }
    $code = preg_replace('/\D/', '', (string)($in['code'] ?? ''));
    if (strlen($code) !== 6 || !(int)$p['uid'] || !password_verify($code, (string)$p['code_hash'])) {
        $_SESSION['pwreset']['attempts'] = (int)$p['attempts'] + 1;
        srma_log('pwreset_fail', $key);
        srma_fail('Neplatný kód.', 400);
    }
    $db = srma_db();
    $newHash = password_hash($pass, PASSWORD_DEFAULT);
    $db->prepare('UPDATE users SET password_hash = ? WHERE id = ? AND LOWER(email) = ? AND role <> \'Dítě\'')
        ->execute([$newHash, (int)$p['uid'], $key]);
    unset($_SESSION['pwreset']);
    // nové heslo = ostatní přihlášená zařízení se odhlásí (otisk hesla v jejich relaci nesedí)
    srma_login_session((int)$p['uid'], $newHash);
    srma_log('pwreset_done', $key);
    $user = srma_current_user();
    if (!$user) {
        srma_fail('Účet se nepodařilo najít.', 404);
    }
    srma_admin_device_check($db, $user);
    srma_json(['ok' => true, 'user' => srma_user_out($user)]);
}

if ($action === 'verify') {
    $p = $_SESSION['pending_reg'] ?? null;
    if (!is_array($p) || empty($p['code_hash'])) {
        srma_fail('Registrace vypršela. Vyplň prosím registrační formulář znovu.', 410);
    }
    $key = mb_strtolower($p['email']);
    if (time() > (int)$p['expires']) {
        srma_fail('Platnost kódu vypršela (10 minut). Nech si poslat nový kód.', 410);
    }
    if ((int)$p['attempts'] >= 5) {
        srma_log('verify_blocked', $key);
        srma_fail('Příliš mnoho chybných pokusů. Nech si poslat nový kód.', 429);
    }
    srma_log('verify_try', $key);
    if (srma_recent('verify_try', 'subject', $key, 10) > 10) {
        srma_fail('Příliš mnoho pokusů. Zkus to prosím za 10 minut.', 429);
    }
    $code = preg_replace('/\D/', '', (string)($in['code'] ?? ''));
    if (strlen($code) !== 6 || !password_verify($code, (string)$p['code_hash'])) {
        $_SESSION['pending_reg']['attempts'] = (int)$p['attempts'] + 1;
        srma_log('verify_fail', $key);
        srma_fail('Neplatný kód.', 400);
    }
    $db = srma_db();
    $stmt = $db->prepare('SELECT COUNT(*) FROM users WHERE LOWER(email) = LOWER(?) OR LOWER(username) = LOWER(?)');
    $stmt->execute([$p['email'], $p['username']]);
    if ((int)$stmt->fetchColumn() > 0) {
        unset($_SESSION['pending_reg']);
        srma_fail('Uživatel s tímto jménem nebo e-mailem již existuje.', 409);
    }
    $stmt = $db->prepare('INSERT INTO users (username, email, password_hash, role, data) VALUES (?, ?, ?, ?, ?)');
    $stmt->execute([$p['username'], $p['email'], $p['password_hash'], 'Uživatel', json_encode($p['data'], JSON_UNESCAPED_UNICODE)]);
    $newId = (int)$db->lastInsertId();
    $newHash = (string)$p['password_hash'];
    if (!empty($p['invite'])) {
        try {
            srma_use_invite($db, $newId, $p['invite'], true);
        } catch (Throwable $e) {
            // pozvánka je jen bonus – registrace kvůli ní nesmí selhat
        }
    }
    try {
        srma_user_source($db, $newId, (string)($in['src'] ?? ''));
    } catch (Throwable $e) {
        // jen statistika – registrace kvůli ní nesmí selhat
    }
    unset($_SESSION['pending_reg']);
    srma_login_session($newId, $newHash);
    srma_log('register', $key);
    srma_json(['ok' => true, 'user' => srma_user_out(srma_current_user())]);
}

// ---------------------------------------------------------------------------
// Změna e-mailu: jen s heslem a kódem poslaným na NOVOU adresu, stará dostane upozornění.
// ---------------------------------------------------------------------------
if ($action === 'email_change_request') {
    $me = srma_require_user();
    srma_forbid_child($me);
    $email = trim((string)($in['email'] ?? ''));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 190) {
        srma_fail('Zadej prosím platnou e-mailovou adresu.');
    }
    if (mb_strtolower($email) === mb_strtolower((string)$me['email'])) {
        srma_fail('Tohle už je tvoje současná adresa.');
    }
    $uidKey = 'u' . $me['id'];
    if (srma_recent('email_change_fail', 'subject', $uidKey, 15) >= 5) {
        srma_fail('Příliš mnoho pokusů. Zkus to prosím znovu za 15 minut.', 429);
    }
    if (!password_verify((string)($in['password'] ?? ''), (string)$me['password_hash'])) {
        srma_log('email_change_fail', $uidKey, 'heslo');
        usleep(400000);
        srma_fail('Heslo nesouhlasí.', 401);
    }
    $stmt = srma_db()->prepare('SELECT COUNT(*) FROM users WHERE id <> ? AND LOWER(email) = LOWER(?)');
    $stmt->execute([$me['id'], $email]);
    $_SESSION['email_change'] = [
        'uid' => (int)$me['id'],
        'email' => $email,
        'exists' => (int)$stmt->fetchColumn() > 0,
        'code' => '',
        'code_hash' => '',
        'expires' => 0,
        'sent_at' => 0,
        'attempts' => 0,
    ];
    srma_log('email_change_request', $uidKey, mb_substr(mb_strtolower($email), 0, 200));
    srma_json(['ok' => true, 'email' => $email]);
}

if ($action === 'email_change_confirm') {
    $me = srma_require_user();
    srma_forbid_child($me);
    $p = $_SESSION['email_change'] ?? null;
    if (!is_array($p) || empty($p['code_hash']) || (int)$p['uid'] !== (int)$me['id']) {
        srma_fail('Platnost žádosti vypršela. Zadej prosím nový e-mail znovu.', 410);
    }
    if (time() > (int)$p['expires']) {
        srma_fail('Platnost kódu vypršela (10 minut). Nech si poslat nový kód.', 410);
    }
    if ((int)$p['attempts'] >= 5) {
        srma_fail('Příliš mnoho chybných pokusů. Nech si poslat nový kód.', 429);
    }
    srma_log('email_change_try', 'u' . $me['id']);
    if (srma_recent('email_change_try', 'subject', 'u' . $me['id'], 10) > 10) {
        srma_fail('Příliš mnoho pokusů. Zkus to prosím za 10 minut.', 429);
    }
    $code = preg_replace('/\D/', '', (string)($in['code'] ?? ''));
    if (strlen($code) !== 6 || !empty($p['exists']) || !password_verify($code, (string)$p['code_hash'])) {
        $_SESSION['email_change']['attempts'] = (int)$p['attempts'] + 1;
        srma_log('email_change_fail', 'u' . $me['id'], 'kod');
        srma_fail('Neplatný kód.', 400);
    }
    $db = srma_db();
    $stmt = $db->prepare('SELECT COUNT(*) FROM users WHERE id <> ? AND LOWER(email) = LOWER(?)');
    $stmt->execute([$me['id'], $p['email']]);
    if ((int)$stmt->fetchColumn() > 0) {
        unset($_SESSION['email_change']);
        srma_fail('Tuto adresu mezitím začal používat jiný účet.', 409);
    }
    $oldEmail = (string)$me['email'];
    $db->prepare('UPDATE users SET email = ? WHERE id = ?')->execute([$p['email'], $me['id']]);
    unset($_SESSION['email_change']);
    srma_log('email_changed', 'u' . $me['id'], mb_substr(mb_strtolower($oldEmail) . ' -> ' . mb_strtolower((string)$p['email']), 0, 250));
    // upozornění na původní adresu (kdyby změnu neprovedl majitel účtu)
    $text = "Dobrý den,\n\ne-mail u Vašeho účtu SrmaLingua ({$me['username']}) byl právě změněn na novou adresu.\n\n"
        . "Pokud jste to nebyli Vy, napište nám prosím hned na danke@srma.cz.\n\nTým SrmaLingua\n";
    $headers = implode("\r\n", [
        'MIME-Version: 1.0',
        'From: =?UTF-8?B?' . base64_encode('SrmaLingua') . '?= <noreply@srma.cz>',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
    ]);
    srma_send_mail('noreply@srma.cz', $oldEmail, '=?UTF-8?B?' . base64_encode('E-mail u Vašeho účtu byl změněn | SrmaLingua') . '?=', chunk_split(base64_encode($text)), $headers);
    srma_json(['ok' => true, 'user' => srma_user_out(srma_current_user())]);
}

srma_fail('Neznámá akce.', 404);
