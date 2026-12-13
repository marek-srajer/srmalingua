<?php
declare(strict_types=1);
date_default_timezone_set('Europe/Prague');
const SRMA_ROLES = ['Uživatel', 'Učitel', 'Helfer', 'Korektor', 'Editor', 'Admin']; // jako public/api/db.php
header('Content-Type: application/json; charset=UTF-8');
function srma_json($data, int $code = 200): void { http_response_code($code); echo json_encode($data, JSON_UNESCAPED_UNICODE); exit; }
function srma_fail(string $message, int $code = 400): void { srma_json(['ok' => false, 'error' => $message], $code); }
// fetchColumn nechá v SQLite otevřený kurzor (sdílený zámek) a souběžný zápis z jiného testu pak končí 'database is locked' (viz tKidsApi login429)
class SrmaTestStmt extends PDOStatement { #[\ReturnTypeWillChange] public function fetchColumn($c=0){ $v=parent::fetchColumn($c); $this->closeCursor(); return $v; } }
class SrmaTestPDO extends PDO {
 #[\ReturnTypeWillChange] public function exec($q){ if(preg_match('/^\s*(CREATE TABLE IF NOT EXISTS school_|ALTER TABLE school_)/',$q)) return 0; return parent::exec($q); }
 #[\ReturnTypeWillChange] public function query($q,...$a){ if(stripos($q,'SHOW COLUMNS')===0) $q='SELECT 1'; return parent::query($q,...$a); }
}
function srma_db(): PDO { static $pdo=null; if($pdo) return $pdo; $pdo=new SrmaTestPDO('sqlite:'.__DIR__.'/../test.db',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_TIMEOUT=>15,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_STATEMENT_CLASS=>['SrmaTestStmt']]);
 $pdo->exec('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, username TEXT, role TEXT, data TEXT)');
 foreach(['email'=>'TEXT','password_hash'=>'TEXT','created_at'=>'TEXT','parent_id'=>'INTEGER','updated_at'=>'TEXT'] as $c=>$t){ $have=array_column($pdo->query('PRAGMA table_info(users)')->fetchAll(),'name'); if(!in_array($c,$have,true)) $pdo->exec("ALTER TABLE users ADD COLUMN $c $t"); }
 @$pdo->sqliteCreateFunction('NOW',fn()=>date('Y-m-d H:i:s'),0);
 $pdo->query('CREATE TABLE IF NOT EXISTS school_classes (id INTEGER PRIMARY KEY AUTOINCREMENT, teacher_id INTEGER, name TEXT, course TEXT, code TEXT UNIQUE, task_lesson TEXT DEFAULT "", task_title TEXT DEFAULT "", task_due TEXT, created TEXT, quiz_code TEXT DEFAULT "", quiz_title TEXT DEFAULT "")');
 if(strpos((string)$pdo->query("SELECT sql FROM sqlite_master WHERE name='school_members'")->fetchColumn(),'user_id INTEGER PRIMARY KEY')!==false) $pdo->query('DROP TABLE school_members'); // starý klíč (jedna třída na žáka)
 $pdo->query('CREATE TABLE IF NOT EXISTS school_members (class_id INTEGER, user_id INTEGER, joined TEXT, PRIMARY KEY (user_id, class_id))');
 $pdo->exec('CREATE TABLE IF NOT EXISTS mail_log (id INTEGER PRIMARY KEY AUTOINCREMENT, rcpt TEXT, subject TEXT, body TEXT)');
 $pdo->exec('CREATE TABLE IF NOT EXISTS bug_reports (id INTEGER PRIMARY KEY, user_id INTEGER, reporter_email TEXT, reporter_name TEXT, category TEXT, description TEXT, status TEXT, comments TEXT, created_at TEXT, resolved_at TEXT)');
 $pdo->exec('CREATE TABLE IF NOT EXISTS security_log (event TEXT, ip TEXT, subject TEXT, detail TEXT, created_at TEXT)'); return $pdo; }
function srma_input(int $maxBytes = 8000000): array { $d=json_decode((string)file_get_contents('php://input'),true); return is_array($d)?$d:[]; }
if (session_status()!==PHP_SESSION_ACTIVE) session_start();
if(!empty($_SERVER['HTTP_X_TEST_IMP'])) $_SESSION['imp']=1; // jen test: simulace přepnutí Admina
function srma_login_session(int $uid, string $passwordHash): void { session_regenerate_id(true); $_SESSION['uid']=$uid; unset($_SESSION['kid_until'],$_SESSION['parent']); }
function srma_ensure_parent_column(PDO $db): void {}
function srma_clean_progress(array $d): array { unset($d['password'],$d['id'],$d['email'],$d['username'],$d['role'],$d['createdAt'],$d['patron'],$d['_guard']); return $d; }
function srma_user_db_id(string $c): int { return (int)ltrim($c,'u'); }
function srma_guild_add_xp(PDO $db, int $uid, int $xp, string $src): void {}
function srma_guild_remove_member(PDO $db, int $uid, string $why): void {}
function srma_school_cleanup(PDO $db, int $uid): void { srma_weekly_forget($db,$uid); }
function srma_week_key(?int $ts = null): string { return date('o-\\WW', $ts ?? time()); }
require_once __DIR__ . '/weekly.php';
function srma_valid_username(string $n): bool { return mb_strlen($n)>=1 && mb_strlen($n)<=80 && !preg_match('/[@<>]/',$n); }
function srma_current_user(): ?array { $id=(int)($_SERVER['HTTP_X_TEST_USER']??0); if(!$id && !empty($_SESSION['kid_until']) && (int)$_SESSION['kid_until']<time()){ $_SESSION=[]; return null; } if(!$id) $id=(int)($_SESSION['uid']??0); if(!$id) return null; $st=srma_db()->prepare('SELECT * FROM users WHERE id=?'); $st->execute([$id]); $r=$st->fetch(); return $r?:null; }
function srma_require_user(): array { $u=srma_current_user(); if(!$u) srma_fail('Nejste přihlášeni.',401); return $u; }
function srma_ip(): string { return '1.2.3.4'; }
function srma_today(int $days = 0): string { $d = new DateTime('now', new DateTimeZone('Europe/Prague')); if ($days) $d->modify(($days > 0 ? '+' : '') . $days . ' day'); return $d->format('Y-m-d'); }
function srma_log_table(PDO $db): void {}
function srma_log(string $event, string $subject = '', string $detail = ''): void { srma_db()->prepare('INSERT INTO security_log (event,ip,subject,detail,created_at) VALUES (?,?,?,?,?)')->execute([$event,srma_ip(),$subject,$detail,date('Y-m-d H:i:s')]); }
function srma_recent(string $event, string $by, string $value, int $minutes): int { $col=$by==='ip'?'ip':'subject'; $st=srma_db()->prepare("SELECT COUNT(*) FROM security_log WHERE event=? AND $col=? AND created_at>=?"); $st->execute([$event,$value,date('Y-m-d H:i:s',time()-$minutes*60)]); return (int)$st->fetchColumn(); }

function srma_forbid_child(array $me): void { if (($me['role'] ?? '') === 'Dítě') srma_fail('Tohle dětský profil nemůže.', 403); }
function srma_can(string $role, string $perm): bool {
    $map = [
        'manage_users'  => ['Admin'],
        'view_bugs'     => ['Helfer', 'Editor', 'Admin'],
        'comment_bugs'  => ['Helfer', 'Editor', 'Admin'],
        'resolve_bugs'  => ['Admin'],
        'reject_bugs'   => ['Helfer', 'Editor', 'Admin'],
        'edit_lessons'  => ['Korektor', 'Editor', 'Admin'],
        'create_lessons' => ['Editor', 'Admin'],
        'edit_vocab'    => ['Korektor', 'Editor', 'Admin'],
        'publish_news'  => ['Admin'],
        'teach'         => ['Učitel', 'Admin'],
    ];
    return in_array($role, $map[$perm] ?? [], true);
}

function srma_name_key(string $name, string $sep = ''): string {
    $t = mb_strtolower($name);
    $t = strtr($t, ['á' => 'a', 'č' => 'c', 'ď' => 'd', 'é' => 'e', 'ě' => 'e', 'í' => 'i', 'ň' => 'n', 'ó' => 'o', 'ř' => 'r', 'š' => 's', 'ť' => 't', 'ú' => 'u', 'ů' => 'u', 'ý' => 'y', 'ž' => 'z', 'ä' => 'a', 'ö' => 'o', 'ü' => 'u', 'ß' => 'ss', '0' => 'o', '1' => 'i', '3' => 'e', '4' => 'a', '5' => 's', '@' => 'a', '$' => 's']);
    return preg_replace('/[^a-z]+/', $sep, $t);
}

function srma_name_problem(string $name): ?string {
    if (strncmp(strtolower(trim($name)), 'dite_', 5) === 0) {
        return 'Tohle jméno nejde použít.';
    }
    $k = srma_name_key($name);
    foreach (['admin', 'srmaling', 'moderator', 'podpora', 'support', 'helfer', 'korektor', 'spravce', 'provozovatel'] as $r) {
        if (strpos($k, $r) !== false) {
            return 'Tuhle přezdívku nelze použít, mohla by vypadat jako účet týmu SrmaLingua.';
        }
    }
    if (srma_text_vulgar($name)) {
        return 'Přezdívka obsahuje nevhodné slovo. Zvolte prosím jinou.';
    }
    return null;
}

function srma_text_vulgar(string $text): bool {
    // „BigShit“ → „Big Shit“, aby šlo poznat začátek slova i bez mezery
    $spaced = (string)preg_replace('/(\p{Ll})(\p{Lu})/u', '$1 $2', $text);
    $tokens = array_filter(explode(' ', srma_name_key($spaced, ' ')));
    $tokens[] = srma_name_key($text); // celý text bez mezer a teček („f.u.c.k“)
    foreach (['kurv', 'kurev', 'picus', 'kokot', 'curak', 'mrd', 'zmrd', 'hovno', 'prdel', 'fuck', 'shit', 'bitch', 'nigger', 'nigga', 'cunt', 'scheisse', 'arschloch', 'fotze', 'hitler'] as $w) {
        foreach ($tokens as $t) {
            if (strncmp($t, $w, strlen($w)) === 0) {
                return true;
            }
        }
    }
    return false;
}
function srma_require_team_agreement(array $me): void { $d=json_decode((string)$me["data"],true); if($me["role"]!=="Admin" && (int)($d["teamAgreement"]["v"]??0)<1) srma_fail("Nejdřív Dohoda.",403); }
function srma_ensure_role_column(PDO $db): void {}
function srma_now(): string { return date('Y-m-d H:i:s'); }

function srma_user_out(array $row): array { $d=json_decode((string)$row['data'],true); if(!is_array($d)) $d=[]; return array_merge($d,['id'=>'u'.$row['id'],'username'=>$row['username'],'email'=>$row['email']??'','password'=>'','role'=>$row['role'],'createdAt'=>substr((string)($row['created_at']??''),0,10)]); }
function srma_recent_pair(string $event, string $subject, string $ip, int $minutes): int { $st=srma_db()->prepare('SELECT COUNT(*) FROM security_log WHERE event=? AND subject=? AND ip=? AND created_at>=?'); $st->execute([$event,$subject,$ip,date('Y-m-d H:i:s',time()-$minutes*60)]); return (int)$st->fetchColumn(); }
function srma_social_tables(PDO $db): void {}

function srma_send_mail(string $from, string $to, string $encSubject, string $body, string $headers): bool { srma_db()->prepare('INSERT INTO mail_log (rcpt,subject,body) VALUES (?,?,?)')->execute([$to,$encSubject,$body]); return true; }
// skutečná série a postup po jazycích – stejné funkce jako public/api/db.php (načtou se přímo odtamtud)
(function () { $src = file_get_contents(__DIR__ . '/../../../public/api/db.php');
 foreach (['srma_eff_streak_f', 'srma_course_stats'] as $fn) { if (!preg_match('/function ' . $fn . '\(.*?\n}\n/s', $src, $m)) { srma_fail('test: chybí ' . $fn, 500); } eval($m[0]); } })();
function srma_admin_device_check(PDO $db, array $row): void {} // jen test: upozornění Admina testuje tAdminDevice
// stejné jako public/api/db.php (schválení učitele sdílí aplikace a Provoz)
/** Potvrzení učiteli po schválení žádosti; nepovedené odeslání schválení neblokuje */
function srma_teacher_approved_mail(PDO $db, int $userId): void {
    try {
        $st = $db->prepare('SELECT email FROM users WHERE id = ?');
        $st->execute([$userId]);
        $to = trim((string)$st->fetchColumn());
        if ($to === '' || !filter_var($to, FILTER_VALIDATE_EMAIL)) {
            return;
        }
        $text = "Dobrý den,\n\n"
            . "Vaše žádost o učitelský účet v aplikaci SrmaLingua byla schválena. Po přihlášení na www.srma.cz najdete v menu novou položku Učitelský profil.\n\n"
            . "Co můžete hned vyzkoušet:\n"
            . "• Třídy: založte třídu (i „Angličtina pro malé“ pro nejmenší) a pošlete žákům kód.\n"
            . "• Kvízy: vytvořte vlastní kvíz nebo použijte hotový z libovolné lekce a spusťte ho živě na tabuli, nebo na doma odkazem.\n"
            . "• Úkoly: zadávejte třídě lekce, témata a kvízy a sledujte, kdo je splnil.\n\n"
            . "Aplikace je pro Vás i Vaše žáky zdarma a bez reklam. S jakýmkoli dotazem nám napište na danke@srma.cz.\n\n"
            . "S pozdravem\nMarek Šrajer\nSrmaLingua\n";
        $headers = implode("\r\n", [
            'MIME-Version: 1.0',
            'From: =?UTF-8?B?' . base64_encode('SrmaLingua') . '?= <noreply@srma.cz>',
            'Reply-To: danke@srma.cz',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ]);
        srma_send_mail('noreply@srma.cz', $to, '=?UTF-8?B?' . base64_encode('Váš učitelský účet v SrmaLingua je schválený') . '?=', chunk_split(base64_encode($text)), $headers);
    } catch (Throwable $e) {
        error_log('teacher_approved mail: ' . $e->getMessage());
    }
}

/** Schválení / zamítnutí žádosti o učitelský účet (aplikace: quiz.php, Provoz). null = hotovo, jinak [text chyby, HTTP kód] */
function srma_teacher_decide(PDO $db, int $id, bool $approve): ?array {
    $st = $db->prepare("SELECT * FROM teacher_requests WHERE id = ? AND status = 'pending'");
    $st->execute([$id]);
    $r = $st->fetch(PDO::FETCH_ASSOC);
    if (!$r) {
        return ['Žádost už je vyřízená.', 404];
    }
    $db->prepare('UPDATE teacher_requests SET status = ?, decided_at = ? WHERE id = ?')->execute([$approve ? 'approved' : 'rejected', srma_now(), $id]);
    if ($approve) {
        // jen běžný uživatel se mění na učitele – členům týmu roli nebereme
        srma_ensure_role_column($db);
        $db->prepare("UPDATE users SET role = 'Učitel' WHERE id = ? AND role = 'Uživatel'")->execute([(int)$r['user_id']]);
        $chk = $db->prepare('SELECT role FROM users WHERE id = ?');
        $chk->execute([(int)$r['user_id']]);
        $now = (string)$chk->fetchColumn();
        if ($now !== 'Učitel' && $now !== '' && !in_array($now, ['Helfer', 'Korektor', 'Editor', 'Admin'], true)) {
            error_log('teacher_decide: role not stored, got ' . $now);
            return ['Žádost je schválená, ale roli Učitel se nepodařilo uložit. Napiš prosím provozovateli.', 500];
        }
        srma_teacher_approved_mail($db, (int)$r['user_id']);
    }
    return null;
}
// jako public/api/db.php (zámek v SQLite není potřeba)
function srma_lock(PDO $db, string $name): void {} // SQLite zámky nemá, testy běží po jednom
function srma_lock_user_data(PDO $db, int $uid): array { $st = $db->prepare('SELECT data FROM users WHERE id = ?'); $st->execute([$uid]); $d = json_decode((string)$st->fetchColumn(), true); return is_array($d) ? $d : []; }
// ochrana proti podvrženým požadavkům jako v public/api/db.php (srma_check_csrf): bez hlavičky X-SRMA-Request 403;
// Origin testy z Node neposílají – když ho ale prohlížeč pošle, musí sedět s hostitelem
(function () {
    $m = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    if ($m === 'GET' || $m === 'HEAD') return;
    $origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
    $oh = strtolower((string)parse_url($origin, PHP_URL_HOST)) . (parse_url($origin, PHP_URL_PORT) ? ':' . parse_url($origin, PHP_URL_PORT) : '');
    if (($_SERVER['HTTP_X_SRMA_REQUEST'] ?? '') !== '1' || ($origin !== '' && $origin !== 'null' && $oh !== strtolower((string)($_SERVER['HTTP_HOST'] ?? '')))) {
        srma_fail('Požadavek byl zablokován z bezpečnostních důvodů.', 403);
    }
})();
