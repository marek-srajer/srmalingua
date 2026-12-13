<?php
/**
 * SrmaLingua – Sdílené připojení k MySQL, session a pomocné funkce API
 */

declare(strict_types=1);

date_default_timezone_set('Europe/Prague');

// array_is_list je až od PHP 8.1
if (!function_exists('array_is_list')) {
    function array_is_list(array $a): bool {
        return $a === [] || array_keys($a) === range(0, count($a) - 1);
    }
}

// Produkce: chyby nikdy nevypisovat návštěvníkům, jen do logu serveru
ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');

function srma_is_https(): bool {
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (string)($_SERVER['SERVER_PORT'] ?? '') === '443'
        || strtolower((string)($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')) === 'https';
}

/**
 * Relace v databázi: přihlášení vydrží 30 dní od poslední návštěvy.
 * Hosting si vlastní soubory relací maže po pár desítkách minut a jiné místo nepovolí.
 * Starší relace ze souborů hostingu se při první návštěvě převezmou (nikoho to neodhlásí).
 */
const SRMA_SESSION_DAYS = 30;

class SrmaDbSession extends SessionHandler implements SessionUpdateTimestampHandlerInterface {
    /** @var int kdy byla relace naposledy uložená (kvůli řidšímu obnovování) */
    private $seen = 0;

    private static function key($id): string {
        return hash('sha256', (string)$id); // v databázi není samotné id relace, jen jeho otisk
    }

    private function run(callable $fn) {
        try {
            return $fn(srma_db());
        } catch (PDOException $e) {
            if ($e->getCode() !== '42S02') {
                throw $e;
            }
            srma_db()->exec("CREATE TABLE IF NOT EXISTS user_sessions (
                id CHAR(64) NOT NULL PRIMARY KEY,
                data MEDIUMBLOB NOT NULL,
                updated INT UNSIGNED NOT NULL,
                KEY updated (updated)
            ) ENGINE=InnoDB");
            return $fn(srma_db());
        }
    }

    private function row($id) {
        return $this->run(function (PDO $db) use ($id) {
            $st = $db->prepare('SELECT data, updated FROM user_sessions WHERE id = ? AND updated >= ?');
            $st->execute([self::key($id), time() - SRMA_SESSION_DAYS * 86400]);
            return $st->fetch(PDO::FETCH_ASSOC);
        });
    }

    /** Stará relace ze souborů hostingu (převezme se do databáze) */
    private function oldFile($id): string {
        $old = @parent::read($id);
        return is_string($old) ? $old : '';
    }

    #[\ReturnTypeWillChange]
    public function read($id) {
        $row = $this->row($id);
        if ($row) {
            $this->seen = (int)$row['updated'];
            return (string)$row['data'];
        }
        $this->seen = 0;
        return $this->oldFile($id);
    }

    #[\ReturnTypeWillChange]
    public function write($id, $data) {
        // Prázdnou relaci (host, robot, návštěva bez přihlášení) do databáze nezapisujeme,
        // jinak by každý požadavek bez cookie založil řádek, který by tam visel 30 dní.
        if ((string)$data === '') {
            if ($this->seen > 0) {
                $this->destroyRow($id);
            }
            $this->seen = 0;
            return true;
        }
        $this->run(function (PDO $db) use ($id, $data) {
            $db->prepare('REPLACE INTO user_sessions (id, data, updated) VALUES (?, ?, ?)')
                ->execute([self::key($id), (string)$data, time()]);
        });
        $this->seen = time();
        return true;
    }

    /** Nezměněná relace: v databázi se obnoví nejvýš jednou za hodinu */
    #[\ReturnTypeWillChange]
    public function updateTimestamp($id, $data) {
        if ((string)$data === '') {
            return true;
        }
        return $this->seen > time() - 3600 ? true : $this->write($id, $data);
    }

    private function destroyRow($id): void {
        $this->run(function (PDO $db) use ($id) {
            $db->prepare('DELETE FROM user_sessions WHERE id = ?')->execute([self::key($id)]);
        });
    }

    /** Přísný režim: cizí nebo neznámé id relace se nepřijme */
    #[\ReturnTypeWillChange]
    public function validateId($id) {
        return (bool)$this->row($id) || $this->oldFile($id) !== '';
    }

    #[\ReturnTypeWillChange]
    public function destroy($id) {
        $this->run(function (PDO $db) use ($id) {
            $db->prepare('DELETE FROM user_sessions WHERE id = ?')->execute([self::key($id)]);
        });
        @parent::destroy($id);
        return true;
    }

    #[\ReturnTypeWillChange]
    public function gc($max_lifetime) {
        return (int)$this->run(function (PDO $db) {
            // staré relace a prázdné relace, které se sem zapisovaly do 19. 11. 2026
            $st = $db->prepare("DELETE FROM user_sessions WHERE updated < ? OR data = ''");
            $st->execute([time() - SRMA_SESSION_DAYS * 86400]);
            return $st->rowCount();
        });
    }
}

// visit.php (počítadlo návštěv) relaci ani cookie nepoužívá
if (!defined('SRMA_NO_SESSION') && session_status() !== PHP_SESSION_ACTIVE) {
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.gc_probability', '1');
    ini_set('session.gc_divisor', '500');
    session_set_save_handler(new SrmaDbSession(), true);
    session_name('SRMASESSID');
    session_set_cookie_params([
        'lifetime' => 60 * 60 * 24 * 30,
        'path' => '/',
        'secure' => srma_is_https(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_start();
}

/**
 * Ochrana proti CSRF: každý zapisující požadavek musí přijít z naší stránky.
 * Vlastní hlavičku X-SRMA-Request cizí web bez povolení CORS poslat nemůže
 * (a CORS nikomu nepovolujeme); navíc kontrolujeme Origin/Referer.
 */
function srma_check_csrf(): void {
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    if ($method === 'GET' || $method === 'HEAD') {
        return;
    }
    $host = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
    $origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
    if ($origin === '') {
        $origin = (string)($_SERVER['HTTP_REFERER'] ?? '');
    }
    $originHost = strtolower((string)parse_url($origin, PHP_URL_HOST));
    $originPort = parse_url($origin, PHP_URL_PORT);
    if ($originPort) {
        $originHost .= ':' . $originPort;
    }
    // potvrzení odhlášení z e-mailu je obyčejný formulář (bez skriptu); odkaz je podepsaný tokenem
    $plainForm = basename((string)($_SERVER['SCRIPT_NAME'] ?? '')) === 'cron.php' && ($_GET['action'] ?? '') === 'unsubscribe';
    if ((($_SERVER['HTTP_X_SRMA_REQUEST'] ?? '') !== '1' && !$plainForm) || $origin === '' || $originHost !== $host) {
        srma_log('csrf_blocked', $origin, substr((string)($_SERVER['REQUEST_URI'] ?? ''), 0, 200));
        srma_fail('Požadavek byl zablokován z bezpečnostních důvodů.', 403);
    }
}

function srma_config(): array {
    static $cfg = null;
    if ($cfg === null) {
        $cfg = require __DIR__ . '/config.php';
    }
    return $cfg;
}

/** Testovací prostředí (test.srma.cz): v jeho api/config.php je 'test_env' => true */
function srma_is_test_env(): bool {
    return !empty(srma_config()['test_env']);
}

function srma_json($data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function srma_fail(string $message, int $code = 400): void {
    srma_json(['ok' => false, 'error' => $message], $code);
}

function srma_db(): PDO {
    static $pdo = null;
    if ($pdo !== null) {
        return $pdo;
    }
    $cfg = srma_config();
    if (strpos($cfg['db_name'], 'DOPLNTE') === 0) {
        srma_fail('Databáze ještě není nastavena (api/config.php).', 503);
    }
    try {
        $pdo = new PDO(
            'mysql:host=' . $cfg['db_host'] . ';dbname=' . $cfg['db_name'] . ';charset=utf8mb4',
            $cfg['db_user'],
            $cfg['db_pass'],
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]
        );
    } catch (Throwable $e) {
        srma_fail('Nepodařilo se připojit k databázi.', 503);
    }
    return $pdo;
}

function srma_input(int $maxBytes = 8000000): array {
    $raw = file_get_contents('php://input', false, null, 0, $maxBytes + 1);
    if (is_string($raw) && strlen($raw) > $maxBytes) {
        srma_fail('Odesílaná data jsou příliš velká.', 413);
    }
    $data = json_decode((string)$raw, true);
    return is_array($data) ? $data : [];
}

/** Aktuální čas ve formátu DATETIME */
function srma_now(): string {
    return date('Y-m-d H:i:s');
}

/**
 * Sloupec users.role musí umět uložit všechny role (i novou „Učitel“).
 * Kdyby byl v databázi ENUM bez této hodnoty, jednou ho převedeme na VARCHAR.
 */
function srma_ensure_role_column(PDO $db): void {
    static $done = false;
    if ($done) {
        return;
    }
    $done = true;
    if ($db->getAttribute(PDO::ATTR_DRIVER_NAME) !== 'mysql') {
        return;
    }
    try {
        $col = $db->query("SHOW COLUMNS FROM users LIKE 'role'")->fetch(PDO::FETCH_ASSOC);
        if (!$col) {
            return;
        }
        $type = strtolower((string)$col['Type']);
        $short = preg_match('/^(var)?char\((\d+)\)/', $type, $m) && (int)$m[2] < 12;
        if ((strpos($type, 'enum(') === 0 && (strpos((string)$col['Type'], 'Učitel') === false || strpos((string)$col['Type'], 'Dítě') === false)) || $short) {
            $db->exec("ALTER TABLE users MODIFY role VARCHAR(20) NOT NULL DEFAULT 'Uživatel'");
        }
    } catch (Throwable $e) {
        error_log('srma_ensure_role_column: ' . $e->getMessage());
    }
}

/** Dětské profily: users.parent_id (id rodiče) se přidá sám, když chybí */
function srma_ensure_parent_column(PDO $db): void {
    static $done = false;
    if ($done) {
        return;
    }
    $done = true;
    if ($db->getAttribute(PDO::ATTR_DRIVER_NAME) !== 'mysql') {
        return;
    }
    try {
        if (!$db->query("SHOW COLUMNS FROM users LIKE 'parent_id'")->fetch(PDO::FETCH_ASSOC)) {
            $db->exec('ALTER TABLE users ADD COLUMN parent_id INT NULL, ADD KEY parent_id (parent_id)');
        }
    } catch (Throwable $e) {
        error_log('srma_ensure_parent_column: ' . $e->getMessage());
    }
}

/** Role & permissions (mirror of ROLE_CONFIG in the frontend) */
const SRMA_ROLES = ['Uživatel', 'Učitel', 'Helfer', 'Korektor', 'Editor', 'Admin'];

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

/** Dětský profil (role Dítě) nesmí do veřejných a sociálních funkcí */
function srma_forbid_child(array $me): void {
    if (($me['role'] ?? '') === 'Dítě') {
        srma_fail('Tohle dětský profil nemůže.', 403);
    }
}

/** Člen týmu (mimo Admina) musí mít přijatou Dohodu o spolupráci a licenci, jinak nesmí pracovat s obsahem ani hlášeními */
function srma_require_team_agreement(array $me): void {
    if ($me['role'] === 'Admin') {
        return;
    }
    $d = json_decode((string)$me['data'], true);
    if ((int)($d['teamAgreement']['v'] ?? 0) < 1) {
        srma_fail('Nejdřív prosím v aplikaci přijmi Dohodu o spolupráci a licenci (sekce Tým).', 403);
    }
}

/** Converts a DB row into the UserAccount shape used by the React app */
function srma_user_out(array $row): array {
    $data = json_decode((string)$row['data'], true);
    if (!is_array($data)) {
        $data = [];
    }
    unset($data['password'], $data['id'], $data['email'], $data['username'], $data['role'], $data['patron'], $data['_guard']);
    return array_merge($data, [
        'id' => 'u' . $row['id'],
        'username' => $row['username'],
        'email' => $row['email'],
        'password' => '',
        'role' => $row['role'],
        'createdAt' => substr((string)$row['created_at'], 0, 10),
    ]);
}

/** Otisk hesla v relaci: po změně hesla přestanou platit všechna ostatní přihlášení */
function srma_pw_fp(string $hash): string {
    return substr(hash('sha256', $hash), 0, 16);
}

/** Přihlásí uživatele do této relace (nové ID relace + otisk hesla) */
function srma_login_session(int $uid, string $passwordHash): void {
    session_regenerate_id(true);
    $_SESSION['uid'] = $uid;
    $_SESSION['pwv'] = srma_pw_fp($passwordHash);
    unset($_SESSION['kid_until'], $_SESSION['parent'], $_SESSION['imp']); // dětské příznaky nastavuje až kids.php, přepnutí Admina až test_switch
}

/**
 * Přihlášení Admina z nového zařízení: e-mail na adresu Admina. Zařízení pozná podle trvalé cookie
 * srma_dev (jen náhodný token, v DB je jeho hash v app_content „admin_dev_<id>“, max. 20 zařízení).
 */
function srma_admin_device_check(PDO $db, array $row): void {
    if (($row['role'] ?? '') !== 'Admin') {
        return;
    }
    $name = 'admin_dev_' . (int)$row['id'];
    $st = $db->prepare('SELECT value FROM app_content WHERE name = ?');
    $st->execute([$name]);
    $known = json_decode((string)$st->fetchColumn(), true);
    $known = is_array($known) ? $known : [];
    $tok = (string)($_COOKIE['srma_dev'] ?? '');
    if (preg_match('/^[a-f0-9]{48}$/', $tok) && in_array(hash('sha256', $tok), $known, true)) {
        return;
    }
    $tok = bin2hex(random_bytes(24));
    // na test.srma.cz jen pro tu subdoménu, ať test nepřepíše zařízení ostrého webu
    setcookie('srma_dev', $tok, ['expires' => time() + 400 * 86400, 'path' => '/', 'domain' => srma_is_test_env() ? '' : '.srma.cz', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
    $known = array_slice(array_merge($known, [hash('sha256', $tok)]), -20);
    $db->prepare('REPLACE INTO app_content (name, value) VALUES (?, ?)')->execute([$name, json_encode($known)]);
    srma_log('admin_new_device', 'u' . (int)$row['id'], mb_substr((string)($_SERVER['HTTP_USER_AGENT'] ?? ''), 0, 200));
    $when = (new DateTime('now', new DateTimeZone('Europe/Prague')))->format('j. n. Y H:i');
    $text = "Dobrý den,\n\ndo účtu {$row['username']} (role Admin) se právě někdo přihlásil z nového zařízení nebo prohlížeče.\n\n"
        . "Čas: {$when}\nIP adresa: " . srma_ip() . "\nProhlížeč: " . mb_substr((string)($_SERVER['HTTP_USER_AGENT'] ?? 'neznámý'), 0, 200) . "\n\n"
        . "Pokud jste to byli Vy, nemusíte nic dělat.\nPokud ne, hned si v Profilu změňte heslo – tím se odhlásí všechna ostatní zařízení.\n\nTým SrmaLingua\n";
    $headers = implode("\r\n", [
        'MIME-Version: 1.0',
        'From: =?UTF-8?B?' . base64_encode('SrmaLingua') . '?= <noreply@srma.cz>',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
    ]);
    srma_send_mail('noreply@srma.cz', (string)$row['email'], '=?UTF-8?B?' . base64_encode('Přihlášení do Admina z nového zařízení | SrmaLingua') . '?=', chunk_split(base64_encode($text)), $headers);
}

function srma_current_user(): ?array {
    if (empty($_SESSION['uid'])) {
        return null;
    }
    if (isset($_SESSION['kid_until']) && (int)$_SESSION['kid_until'] < time()) {
        $_SESSION = []; // přihlášení dítěte PINem platí 8 hodin
        return null;
    }
    $stmt = srma_db()->prepare('SELECT * FROM users WHERE id = ?');
    $stmt->execute([(int)$_SESSION['uid']]);
    $row = $stmt->fetch();
    if (!$row) {
        return null;
    }
    $fp = srma_pw_fp((string)$row['password_hash']);
    if (!isset($_SESSION['pwv'])) {
        $_SESSION['pwv'] = $fp; // relace z doby před touto kontrolou
    } elseif (!hash_equals((string)$_SESSION['pwv'], $fp)) {
        $_SESSION = [];
        return null; // heslo se mezitím změnilo – tahle relace už neplatí
    }
    srma_touch_seen($row);
    return $row;
}

/** Datum poslední návštěvy přihlášeného (Admin panel „V aplikaci“): zapíše se nejvýš jednou denně, updated_at se nemění */
function srma_touch_seen(array $row): void {
    static $done = false;
    $today = srma_today();
    if ($done || ($row['last_seen'] ?? null) === $today) {
        return;
    }
    $done = true;
    $db = srma_db();
    $sql = 'UPDATE users SET last_seen = ?, updated_at = updated_at WHERE id = ?';
    try {
        $db->prepare($sql)->execute([$today, (int)$row['id']]);
    } catch (Throwable $e) {
        if ($db->getAttribute(PDO::ATTR_DRIVER_NAME) !== 'mysql') {
            return; // testovací SQLite
        }
        try {
            $db->exec('ALTER TABLE users ADD COLUMN last_seen DATE NULL'); // první návštěva po nasazení
            $db->prepare($sql)->execute([$today, (int)$row['id']]);
        } catch (Throwable $e2) {
            error_log('srma_touch_seen: ' . $e2->getMessage());
        }
    }
}

function srma_require_user(): array {
    $u = srma_current_user();
    if (!$u) {
        srma_fail('Nejprve se přihlas.', 401);
    }
    return $u;
}

/** Strips server-managed fields from client progress payload */
function srma_clean_progress(array $data): array {
    unset($data['password'], $data['id'], $data['email'], $data['username'], $data['role'], $data['createdAt'], $data['patron'], $data['_guard']);
    return $data;
}

/** Odstraní diakritiku a sjednotí znaky, aby šla porovnat jména („Ádmín“ = „admin“) */
function srma_name_key(string $name, string $sep = ''): string {
    $t = mb_strtolower($name);
    $t = strtr($t, ['á' => 'a', 'č' => 'c', 'ď' => 'd', 'é' => 'e', 'ě' => 'e', 'í' => 'i', 'ň' => 'n', 'ó' => 'o', 'ř' => 'r', 'š' => 's', 'ť' => 't', 'ú' => 'u', 'ů' => 'u', 'ý' => 'y', 'ž' => 'z', 'ä' => 'a', 'ö' => 'o', 'ü' => 'u', 'ß' => 'ss', '0' => 'o', '1' => 'i', '3' => 'e', '4' => 'a', '5' => 's', '@' => 'a', '$' => 's']);
    return preg_replace('/[^a-z]+/', $sep, $t);
}

/**
 * Přezdívka je veřejná (žebříček, přátelé): nesmí se vydávat za tým ani být vulgární.
 * Vrací chybovou hlášku, nebo null, když je jméno v pořádku.
 */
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
        return 'Přezdívka obsahuje nevhodné slovo. Zvol prosím jinou.';
    }
    return null;
}

/**
 * Obsahuje text vulgaritu? Porovnává se bez diakritiky a záměn číslic, ale po slovech:
 * vulgarita musí stát na začátku slova (nebo celého textu), aby neblokovala jména jako „Yoshitaka“.
 */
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

function srma_user_db_id(string $clientId): int {
    return (int)ltrim($clientId, 'u');
}

/** IP adresa návštěvníka (pro log a omezení počtu pokusů) */
function srma_ip(): string {
    return substr((string)($_SERVER['REMOTE_ADDR'] ?? '?'), 0, 64);
}

/** Bezpečnostní log (tabulka security_log se založí sama) */
function srma_log_table(PDO $db): void {
    static $ready = false;
    if ($ready) {
        return;
    }
    $db->exec("CREATE TABLE IF NOT EXISTS security_log (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        event VARCHAR(40) NOT NULL,
        ip VARCHAR(64) NOT NULL,
        subject VARCHAR(190) NOT NULL DEFAULT '',
        detail VARCHAR(255) NOT NULL DEFAULT '',
        created_at DATETIME NOT NULL,
        KEY event_subject (event, subject, created_at),
        KEY event_ip (event, ip, created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci");
    $ready = true;
}

function srma_log(string $event, string $subject = '', string $detail = ''): void {
    try {
        $db = srma_db();
        srma_log_table($db);
        $db->prepare('INSERT INTO security_log (event, ip, subject, detail, created_at) VALUES (?, ?, ?, ?, ?)')
            ->execute([$event, srma_ip(), mb_substr($subject, 0, 190), mb_substr($detail, 0, 255), date('Y-m-d H:i:s')]);
        if (random_int(1, 200) === 1) {
            $db->prepare('DELETE FROM security_log WHERE created_at < ?')->execute([date('Y-m-d H:i:s', time() - 90 * 86400)]);
        }
    } catch (Throwable $e) {
        error_log('SrmaLingua security_log: ' . $e->getMessage());
    }
}

/** Kolik událostí daného typu proběhlo za posledních X minut (podle IP nebo podle subjektu) */
function srma_recent(string $event, string $by, string $value, int $minutes): int {
    $col = $by === 'ip' ? 'ip' : 'subject';
    try {
        $db = srma_db();
        srma_log_table($db);
        $stmt = $db->prepare("SELECT COUNT(*) FROM security_log WHERE event = ? AND $col = ? AND created_at >= ?");
        $stmt->execute([$event, $value, date('Y-m-d H:i:s', time() - $minutes * 60)]);
        return (int)$stmt->fetchColumn();
    } catch (Throwable $e) {
        return 0;
    }
}

/** Kolik událostí proběhlo za posledních X minut pro kombinaci subjekt + IP */
function srma_recent_pair(string $event, string $subject, string $ip, int $minutes): int {
    try {
        $db = srma_db();
        srma_log_table($db);
        $stmt = $db->prepare('SELECT COUNT(*) FROM security_log WHERE event = ? AND subject = ? AND ip = ? AND created_at >= ?');
        $stmt->execute([$event, $subject, $ip, date('Y-m-d H:i:s', time() - $minutes * 60)]);
        return (int)$stmt->fetchColumn();
    } catch (Throwable $e) {
        return 0;
    }
}

/** Tabulka podporovatelů (Síň slávy) se založí sama */
function srma_support_table(PDO $db): void {
    static $ready = false;
    if ($ready) {
        return;
    }
    $db->exec("CREATE TABLE IF NOT EXISTS supporters (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        user_id INT UNSIGNED NULL,
        display_name VARCHAR(80) NOT NULL,
        email VARCHAR(190) NOT NULL DEFAULT '',
        amount INT UNSIGNED NOT NULL DEFAULT 0,
        tier VARCHAR(10) NOT NULL DEFAULT 'kaffee',
        message VARCHAR(300) NOT NULL DEFAULT '',
        hide_amount TINYINT(1) NOT NULL DEFAULT 0,
        sponsored_level_id VARCHAR(40) NOT NULL DEFAULT '',
        status VARCHAR(10) NOT NULL DEFAULT 'pending',
        created_at DATETIME NOT NULL,
        approved_at DATETIME NULL,
        KEY user_status (user_id, status),
        KEY status_tier (status, tier)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci");
    $ready = true;
}

/** Dnešní datum v Praze (Y-m-d), posunuté o $days dní: den učení končí o půlnoci českého času, ne UTC */
function srma_today(int $days = 0): string {
    $d = new DateTime('now', new DateTimeZone('Europe/Prague'));
    if ($days !== 0) {
        $d->modify(($days > 0 ? '+' : '') . $days . ' day');
    }
    return $d->format('Y-m-d');
}

/** Aktuální série dní (den podle Prahy); každý vynechaný den pokryje jedno „zmrazení série“ */
function srma_eff_streak_f($streak, $last, int $freezes = 0): int {
    $last = (string)$last;
    if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $last)) {
        return 0;
    }
    $diff = (int)round((strtotime(srma_today() . ' 00:00:00 UTC') - strtotime($last . ' 00:00:00 UTC')) / 86400);
    return $diff - 1 <= max(0, $freezes) ? max(0, (int)$streak) : 0;
}

/**
 * Postup po jazycích: data.courses = { de: {xp, streak, lastLessonDate, streakFreezes, …}, en: {…} }.
 * Starší účty bez „courses“ mají celý postup v němčině (pole nahoře).
 * Vrací [kurz => ['xp' => int, 'streak' => efektivní série, 'last' => datum]].
 */
function srma_course_stats(array $d): array {
    $courses = is_array($d['courses'] ?? null) ? $d['courses'] : ['de' => $d];
    $out = [];
    foreach ($courses as $id => $c) {
        if (!is_array($c) || !preg_match('/^(de|en|es)$/', (string)$id)) {
            continue;
        }
        $out[(string)$id] = [
            'xp' => max(0, (int)($c['xp'] ?? 0)),
            'streak' => srma_eff_streak_f($c['streak'] ?? 0, $c['lastLessonDate'] ?? '', (int)($c['streakFreezes'] ?? 0)),
            'last' => (string)($c['lastLessonDate'] ?? ''),
        ];
    }
    return $out;
}

/** Výmaz účtu: třídy (vlastní i členství) a výsledky Věty dne */
function srma_school_cleanup(PDO $db, int $userId): void {
    srma_weekly_forget($db, $userId);
    try {
        $db->prepare('DELETE FROM school_members WHERE user_id = ? OR class_id IN (SELECT id FROM school_classes WHERE teacher_id = ?)')->execute([$userId, $userId]);
        $db->prepare('DELETE FROM school_classes WHERE teacher_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulky ještě neexistují
    }
    try {
        $db->prepare('DELETE FROM daily_results WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
    try {
        $db->prepare('DELETE FROM inactive_mail WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
    try {
        $db->prepare('DELETE FROM reminders WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
    try {
        $db->prepare('DELETE FROM parent_weekly WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
    try {
        $db->prepare('DELETE FROM learner_weekly WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
    try {
        $db->prepare('DELETE FROM push_subs WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
    try {
        $db->prepare('DELETE FROM league_members WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
    // kvízy: vlastní kvízy a hry (i s hráči a odpověďmi), účast ve hrách, žádost o učitelský účet
    try {
        $games = $db->prepare('SELECT id FROM quiz_games WHERE owner_id = ?');
        $games->execute([$userId]);
        foreach ($games->fetchAll(PDO::FETCH_COLUMN) as $gid) {
            $db->prepare('DELETE FROM quiz_answers WHERE game_id = ?')->execute([(int)$gid]);
            $db->prepare('DELETE FROM quiz_players WHERE game_id = ?')->execute([(int)$gid]);
        }
        $db->prepare('DELETE FROM quiz_games WHERE owner_id = ?')->execute([$userId]);
        $db->prepare('DELETE FROM quizzes WHERE owner_id = ?')->execute([$userId]);
        $db->prepare('DELETE FROM quiz_answers WHERE player_id IN (SELECT id FROM quiz_players WHERE user_id = ?)')->execute([$userId]);
        $db->prepare('DELETE FROM quiz_players WHERE user_id = ?')->execute([$userId]);
        $db->prepare('DELETE FROM teacher_requests WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulky kvízů ještě neexistují
    }
    try {
        // ověření vět zůstane, jen bez jména korektora; poznámka z Provozu se smaže
        $db->prepare('UPDATE content_checks SET user_id = 0 WHERE user_id = ?')->execute([$userId]);
        $db->prepare('DELETE FROM provoz_notes WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulky ještě neexistují
    }
    try {
        $db->prepare('DELETE FROM teacher_tips WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
    try {
        $db->prepare('DELETE FROM user_sources WHERE user_id = ?')->execute([$userId]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
}

/** Hodnota pro žebříček: course = all | de | en …, type = xp | streak (u „all“ součet sérií) */
function srma_board_value(array $d, string $type, string $course): int {
    $st = srma_course_stats($d);
    if ($course === 'all') {
        return $type === 'xp' ? max(0, (int)($d['xp'] ?? 0)) : array_sum(array_column($st, 'streak'));
    }
    return (int)($st[$course][$type] ?? 0);
}

/** Přátelé a výzvy (tabulky se založí samy) */
function srma_social_tables(PDO $db): void {
    static $ready = false;
    if ($ready) {
        return;
    }
    $db->exec("CREATE TABLE IF NOT EXISTS friendships (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        user_a INT UNSIGNED NOT NULL,
        user_b INT UNSIGNED NOT NULL,
        requested_by INT UNSIGNED NOT NULL,
        status VARCHAR(10) NOT NULL DEFAULT 'pending',
        created_at DATETIME NOT NULL,
        UNIQUE KEY pair (user_a, user_b),
        KEY user_b (user_b)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci");
    $db->exec("CREATE TABLE IF NOT EXISTS challenges (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        from_id INT UNSIGNED NOT NULL,
        to_id INT UNSIGNED NOT NULL,
        kind VARCHAR(6) NOT NULL,
        status VARCHAR(10) NOT NULL DEFAULT 'pending',
        days TINYINT UNSIGNED NOT NULL DEFAULT 7,
        level VARCHAR(4) NOT NULL DEFAULT '',
        seed INT UNSIGNED NOT NULL DEFAULT 0,
        from_start INT NOT NULL DEFAULT 0,
        to_start INT NOT NULL DEFAULT 0,
        from_score INT NULL,
        to_score INT NULL,
        created_at DATETIME NOT NULL,
        start_at DATETIME NULL,
        end_at DATETIME NULL,
        KEY from_status (from_id, status),
        KEY to_status (to_id, status)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci");
    $db->exec("CREATE TABLE IF NOT EXISTS invites (
        code VARCHAR(16) NOT NULL PRIMARY KEY,
        user_id INT UNSIGNED NOT NULL,
        uses INT UNSIGNED NOT NULL DEFAULT 0,
        created_at DATETIME NOT NULL,
        UNIQUE KEY user_id (user_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci");
    $ready = true;
}

function srma_valid_invite($code): bool {
    return is_string($code) && preg_match('/^[A-Za-z0-9]{10}$/', $code) === 1;
}

/** Pozvánka: rovnou propojí nového (nebo přihlášeného) uživatele s tím, kdo ho pozval */
function srma_use_invite(PDO $db, int $uid, $code, bool $countUse): ?string {
    if (!srma_valid_invite($code)) {
        return null;
    }
    srma_social_tables($db);
    $stmt = $db->prepare('SELECT i.user_id, u.username FROM invites i JOIN users u ON u.id = i.user_id WHERE i.code = ?');
    $stmt->execute([$code]);
    $inv = $stmt->fetch();
    if (!$inv || (int)$inv['user_id'] === $uid) {
        return null;
    }
    $a = min($uid, (int)$inv['user_id']);
    $b = max($uid, (int)$inv['user_id']);
    $db->prepare("INSERT INTO friendships (user_a, user_b, requested_by, status, created_at) VALUES (?, ?, ?, 'accepted', NOW())
        ON DUPLICATE KEY UPDATE status = 'accepted'")->execute([$a, $b, (int)$inv['user_id']]);
    if ($countUse) {
        // odměna za registraci přes pozvánku: oběma ochrana série (jen prvních SRMA_INVITE_REWARDS registrací na jednu pozvánku)
        $uses = $db->prepare('SELECT uses FROM invites WHERE code = ?');
        $uses->execute([$code]);
        if ((int)$uses->fetchColumn() < SRMA_INVITE_REWARDS) {
            srma_invite_reward($db, $uid);
            srma_invite_reward($db, (int)$inv['user_id']);
        }
        $db->prepare('UPDATE invites SET uses = uses + 1 WHERE code = ?')->execute([$code]);
    }
    return $inv['username'];
}

const SRMA_INVITE_REWARDS = 10;

/**
 * Zamkne účet stejným zámkem jako progress.php a vrátí čerstvá data (users.data). Zámek drží do konce požadavku,
 * takže souběžné uložení postupu nepřepíše změnu (ani naopak).
 */
/** Pojmenovaný zámek do konce požadavku: souběžné požadavky na totéž (vstup do hry, cechu, hádání PINu) jdou po jednom */
function srma_lock(PDO $db, string $name): void {
    if ($db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql') {
        $db->query('SELECT GET_LOCK(' . $db->quote($name) . ', 10)');
    }
}

function srma_lock_user_data(PDO $db, int $uid): array {
    if ($db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql') {
        $db->query('SELECT GET_LOCK(' . $db->quote('srma_progress_' . $uid) . ', 10)');
    }
    $st = $db->prepare('SELECT data FROM users WHERE id = ?');
    $st->execute([$uid]);
    $d = json_decode((string)$st->fetchColumn(), true);
    return is_array($d) ? $d : [];
}

/**
 * Ochrana série navíc čeká v data._freezeBonus: aplikace postup ukládá celý, takže by ji přepsala.
 * progress.php ji při dalším uložení vrátí aplikaci (freezeBonus) a smaže; aplikace ji přičte aktivnímu jazyku.
 */
function srma_invite_reward(PDO $db, int $uid): void {
    $d = srma_lock_user_data($db, $uid);
    $d['_freezeBonus'] = min(5, (int)($d['_freezeBonus'] ?? 0) + 1);
    $db->prepare('UPDATE users SET data = ? WHERE id = ?')->execute([json_encode($d, JSON_UNESCAPED_UNICODE), $uid]);
}

// ============================================================================
// CECHY (guilds): tabulky, ceník míst a připsání XP
// Příspěvky mají „source“ (lessons = vlastní úrovně, později guild_level apod.)
// a události cechu jdou do guild_log (podklad pro budoucí výzvy mezi cechy).
// ============================================================================
const SRMA_GUILD_CREATE_COST = 100;
const SRMA_GUILD_START_CAPACITY = 10;
const SRMA_GUILD_MAX_CAPACITY = 50;

function srma_guild_tables(PDO $db): void {
    static $ready = false;
    if ($ready) {
        return;
    }
    $db->exec("CREATE TABLE IF NOT EXISTS guilds (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(40) NOT NULL,
        description VARCHAR(200) NOT NULL DEFAULT '',
        owner_id INT UNSIGNED NOT NULL,
        capacity TINYINT UNSIGNED NOT NULL DEFAULT 10,
        xp_total INT UNSIGNED NOT NULL DEFAULT 0,
        xp_bank INT UNSIGNED NOT NULL DEFAULT 0,
        created_at DATETIME NOT NULL,
        UNIQUE KEY name (name),
        KEY xp_total (xp_total)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci");
    $db->exec("CREATE TABLE IF NOT EXISTS guild_members (
        user_id INT UNSIGNED NOT NULL PRIMARY KEY,
        guild_id INT UNSIGNED NOT NULL,
        role VARCHAR(10) NOT NULL DEFAULT 'member',
        xp_contrib INT UNSIGNED NOT NULL DEFAULT 0,
        joined_at DATETIME NOT NULL,
        KEY guild_id (guild_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci");
    $db->exec("CREATE TABLE IF NOT EXISTS guild_requests (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        guild_id INT UNSIGNED NOT NULL,
        user_id INT UNSIGNED NOT NULL,
        created_at DATETIME NOT NULL,
        UNIQUE KEY pair (guild_id, user_id),
        KEY user_id (user_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci");
    $db->exec("CREATE TABLE IF NOT EXISTS guild_contrib (
        guild_id INT UNSIGNED NOT NULL,
        user_id INT UNSIGNED NOT NULL,
        week_key CHAR(8) NOT NULL,
        source VARCHAR(16) NOT NULL DEFAULT 'lessons',
        xp INT UNSIGNED NOT NULL DEFAULT 0,
        PRIMARY KEY (guild_id, user_id, week_key, source),
        KEY week_guild (week_key, guild_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci");
    $db->exec("CREATE TABLE IF NOT EXISTS guild_log (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        guild_id INT UNSIGNED NOT NULL,
        user_id INT UNSIGNED NULL,
        kind VARCHAR(20) NOT NULL,
        detail VARCHAR(120) NOT NULL DEFAULT '',
        created_at DATETIME NOT NULL,
        KEY guild_id (guild_id, id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_czech_ci");
    $ready = true;
}

/** Týden pro týdenní tabulku (ISO týden v českém čase), např. 2026-W47 */
function srma_week_key(?int $ts = null): string {
    return date('o-\\WW', $ts ?? time());
}

/** Cena jednoho dalšího místa: místa 11–20 po 100 XP, 21–30 po 200, 31–40 po 300, 41–50 po 400 */
function srma_guild_slot_price(int $capacity): ?int {
    if ($capacity >= SRMA_GUILD_MAX_CAPACITY) {
        return null;
    }
    return 100 * intdiv($capacity, 10);
}

function srma_guild_log(PDO $db, int $guildId, ?int $userId, string $kind, string $detail = ''): void {
    $db->prepare('INSERT INTO guild_log (guild_id, user_id, kind, detail, created_at) VALUES (?, ?, ?, ?, NOW())')
        ->execute([$guildId, $userId, $kind, mb_substr($detail, 0, 120)]);
    if (random_int(1, 20) === 1) {
        // drží se posledních 200 událostí na cech
        $stmt = $db->prepare('SELECT id FROM guild_log WHERE guild_id = ? ORDER BY id DESC LIMIT 1 OFFSET 200');
        $stmt->execute([$guildId]);
        $cut = (int)$stmt->fetchColumn();
        if ($cut) {
            $db->prepare('DELETE FROM guild_log WHERE guild_id = ? AND id <= ?')->execute([$guildId, $cut]);
        }
    }
}

/** Připíše XP člena jeho cechu (celkové skóre, pokladna, týden, osobní příspěvek) */
function srma_guild_add_xp(PDO $db, int $userId, int $xp, string $source = 'lessons'): void {
    if ($xp <= 0) {
        return;
    }
    srma_guild_tables($db);
    $stmt = $db->prepare('SELECT guild_id FROM guild_members WHERE user_id = ?');
    $stmt->execute([$userId]);
    $gid = (int)$stmt->fetchColumn();
    if (!$gid) {
        return;
    }
    $db->prepare('INSERT INTO guild_contrib (guild_id, user_id, week_key, source, xp) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE xp = xp + VALUES(xp)')
        ->execute([$gid, $userId, srma_week_key(), $source, $xp]);
    $db->prepare('UPDATE guilds SET xp_total = xp_total + ?, xp_bank = xp_bank + ? WHERE id = ?')->execute([$xp, $xp, $gid]);
    $db->prepare('UPDATE guild_members SET xp_contrib = xp_contrib + ? WHERE user_id = ?')->execute([$xp, $userId]);
}

/**
 * Odchod člena (i při smazání účtu). Odchází-li zakladatel, vedení převezme zástupce
 * nebo nejdéle působící člen; poslední člen cech zruší. Body zůstávají cechu.
 */
function srma_guild_remove_member(PDO $db, int $userId, string $kind = 'leave'): void {
    srma_guild_tables($db);
    $stmt = $db->prepare('SELECT guild_id, role FROM guild_members WHERE user_id = ?');
    $stmt->execute([$userId]);
    $m = $stmt->fetch();
    $db->prepare('DELETE FROM guild_requests WHERE user_id = ?')->execute([$userId]);
    if ($kind === 'deleted') {
        // smazaný účet: zrušíme i vazbu jeho příspěvků na osobu (součet XP v cechu zůstává)
        $db->prepare('DELETE FROM guild_contrib WHERE user_id = ?')->execute([$userId]);
    }
    if (!$m) {
        return;
    }
    $gid = (int)$m['guild_id'];
    $db->prepare('DELETE FROM guild_members WHERE user_id = ?')->execute([$userId]);
    $stmt = $db->prepare("SELECT user_id FROM guild_members WHERE guild_id = ? ORDER BY role = 'officer' DESC, joined_at ASC LIMIT 1");
    $stmt->execute([$gid]);
    $next = (int)$stmt->fetchColumn();
    if (!$next) {
        foreach (['guild_requests', 'guild_contrib', 'guild_log'] as $t) {
            $db->prepare("DELETE FROM $t WHERE guild_id = ?")->execute([$gid]);
        }
        $db->prepare('DELETE FROM guilds WHERE id = ?')->execute([$gid]);
        return;
    }
    if ($m['role'] === 'leader') {
        $db->prepare("UPDATE guild_members SET role = 'leader' WHERE user_id = ?")->execute([$next]);
        $db->prepare('UPDATE guilds SET owner_id = ? WHERE id = ?')->execute([$next, $gid]);
        srma_guild_log($db, $gid, $next, 'new_leader');
    }
    srma_guild_log($db, $gid, $userId, $kind);
}

/** Jméno nesmí obsahovat zavináč (zaměnilo by se s e-mailem při přihlášení) ani řídicí znaky */
function srma_valid_username(string $name): bool {
    return $name !== '' && mb_strlen($name) <= 80 && !preg_match('/[@<>\x00-\x1F\x7F]/u', $name);
}

srma_check_csrf();

// ============================================================================
// ODESÍLÁNÍ E-MAILŮ: přednostně přes SMTP Seznamu (DKIM podpis), jinak PHP mail()
// Hesla schránek jsou jen v api/mail-config.php na serveru:
//   <?php return ['noreply@srma.cz' => 'heslo', 'danke@srma.cz' => 'heslo'];
// ============================================================================

function srma_mail_config(): array {
    static $cfg = null;
    if ($cfg === null) {
        $f = __DIR__ . '/mail-config.php';
        $cfg = is_file($f) ? (array)(require $f) : [];
    }
    return $cfg;
}

/** Vrací true/false = výsledek SMTP, null = SMTP pro tuto adresu není nastavené */
function srma_smtp_send(string $from, string $to, string $encSubject, string $body, string $headers, ?string &$err = null): ?bool {
    $pass = (string)(srma_mail_config()[mb_strtolower($from)] ?? '');
    if ($pass === '') {
        return null;
    }
    $fp = @stream_socket_client('ssl://smtp.seznam.cz:465', $eno, $estr, 10);
    if (!$fp) {
        $err = 'connect: ' . $estr;
        return false;
    }
    stream_set_timeout($fp, 15);
    $read = function () use ($fp): string {
        $out = '';
        while (($line = fgets($fp, 1024)) !== false) {
            $out .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        return $out;
    };
    $cmd = function (string $c, string $expect) use ($fp, $read, &$err): bool {
        if ($c !== '') {
            fwrite($fp, $c . "\r\n");
        }
        $r = $read();
        if (strncmp($r, $expect, strlen($expect)) !== 0) {
            $err = trim(preg_replace('/AUTH.*|[A-Za-z0-9+\/=]{20,}/', '…', substr($r, 0, 160)));
            return false;
        }
        return true;
    };
    $msg = 'To: <' . $to . ">\r\nSubject: " . $encSubject . "\r\nDate: " . date('r') . "\r\nMessage-ID: <" . bin2hex(random_bytes(12)) . "@srma.cz>\r\n" . $headers . "\r\n\r\n" . $body;
    $msg = preg_replace('/^\./m', '..', str_replace(["\r\n", "\n"], ["\n", "\r\n"], $msg));
    $ok = $cmd('', '220')
        && $cmd('EHLO srma.cz', '250')
        && $cmd('AUTH LOGIN', '334')
        && $cmd(base64_encode($from), '334')
        && $cmd(base64_encode($pass), '235')
        && $cmd('MAIL FROM:<' . $from . '>', '250')
        && $cmd('RCPT TO:<' . $to . '>', '25')
        && $cmd('DATA', '354');
    if ($ok && !$cmd(rtrim($msg, "\r\n") . "\r\n.", '250')) {
        // Server zprávu výslovně odmítl (odpověděl chybou) → chyba, zkusí se náhradní cesta.
        // Server mlčí (např. pomalá kontrola velké přílohy) → zpráva nejspíš odešla, druhé odeslání přes mail() by ji zdvojilo.
        if ((string)$err !== '') {
            $ok = false;
        } else {
            srma_log('smtp_unconfirmed', mb_strtolower($from), 'bez odpovědi po DATA');
        }
    }
    @fwrite($fp, "QUIT\r\n");
    fclose($fp);
    return $ok;
}

/** Jednotné odeslání: SMTP (když je nastavené), jinak / při chybě PHP mail() */
function srma_send_mail(string $from, string $to, string $encSubject, string $body, string $headers): bool {
    // testovací prostředí (test.srma.cz): nic neodesílat, jen zapsat do logu
    if (srma_is_test_env()) {
        srma_log('mail_skipped', mb_strtolower($to), mb_substr($encSubject, 0, 200));
        return true;
    }
    $err = null;
    $smtp = srma_smtp_send($from, $to, $encSubject, $body, $headers, $err);
    if ($smtp === true) {
        return true;
    }
    if ($smtp === false) {
        srma_log('smtp_failed', mb_strtolower($from), (string)$err);
    }
    $sent = @mail($to, $encSubject, $body, $headers, '-f' . $from);
    if (!$sent) {
        $sent = @mail($to, $encSubject, $body, $headers);
    }
    return (bool)$sent;
}

require_once __DIR__ . '/weekly.php';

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

/** Odkud návštěva přišla (anonymně, jen druh zdroje nebo naše stránka): visit.php počítá návštěvy, stats.php registrace */
const SRMA_SOURCE_RE = '/^(skola|primo|web|google|seznam|bing|duckduckgo|facebook|instagram|tiktok|youtube|chatgpt|seo:[a-z0-9-]{1,50})$/';

/** Zdroj nové registrace jen jako druh (stránky webu = „seo“), k účtu nejvýš na 92 dní – pro návratnost podle zdroje v Provozu */
function srma_user_source(PDO $db, int $userId, string $src): void {
    if (!preg_match(SRMA_SOURCE_RE, $src)) {
        return;
    }
    $db->exec('CREATE TABLE IF NOT EXISTS user_sources (user_id INT NOT NULL PRIMARY KEY, src VARCHAR(12) NOT NULL, created DATE NOT NULL)');
    $db->prepare('INSERT IGNORE INTO user_sources (user_id, src, created) VALUES (?, ?, CURDATE())')->execute([$userId, str_starts_with($src, 'seo:') ? 'seo' : $src]);
}

function srma_source_hit(PDO $db, string $src, string $col): void {
    if (!preg_match(SRMA_SOURCE_RE, $src) || !in_array($col, ['visits', 'regs'], true)) {
        return;
    }
    $sql = "INSERT INTO visit_sources (day, src, $col) VALUES (CURDATE(), ?, 1) ON DUPLICATE KEY UPDATE $col = $col + 1";
    try {
        $db->prepare($sql)->execute([$src]);
    } catch (PDOException $e) {
        if ($e->getCode() !== '42S02') {
            throw $e;
        }
        $db->exec('CREATE TABLE IF NOT EXISTS visit_sources (day DATE NOT NULL, src VARCHAR(60) NOT NULL, visits INT UNSIGNED NOT NULL DEFAULT 0,
            regs INT UNSIGNED NOT NULL DEFAULT 0, PRIMARY KEY (day, src)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
        $db->prepare($sql)->execute([$src]);
    }
}

/** Odkaz „Nechci další tipy“ v e-mailech pro nové učitele (provoz/api.php, cron.php?action=unsubscribe&k=tt) */
function srma_tips_token(string $key, int $uid): string {
    return substr(hash_hmac('sha256', 'tips' . $uid, $key), 0, 24);
}
