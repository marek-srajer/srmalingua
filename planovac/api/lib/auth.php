<?php
// Jeden uživatel (Marek). Heslo se nastaví při prvním otevření a uloží jako hash v app_settings.

/** Otisk hesla do relace: když se heslo změní, staré relace přestanou platit */
function pw_mark(string $hash): string { return substr(hash('sha256', 'planovac|' . $hash), 0, 24); }

function is_logged_in(): bool { return !empty($_SESSION['uid']) && current_user() !== null; }

function client_ip(): string { return substr((string)($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45); }

function auth_me(): void
{
    json_out([
        'logged_in' => is_logged_in(),
        'needs_setup' => !users_exist(),
        'multi_user' => users_count() > 1, // přihlašovací formulář pak chce i e-mail
    ]);
}

function users_count(): int { return (int)db()->query('SELECT COUNT(*) FROM users')->fetchColumn(); }
function users_exist(): bool { return users_count() > 0; }

function auth_setup(): void
{
    if (users_exist()) fail('Heslo už je nastavené.', 403);
    $code = (string)cfg('setup_code', '');
    if (strlen($code) < 12 || !hash_equals($code, (string)(body()['setup_code'] ?? ''))) {
        log_event('warning', 'auth.setup_fail', 'Špatný kód pro první nastavení');
        fail('Špatný kód pro první nastavení.', 403);
    }
    $pw = (string)(body()['password'] ?? '');
    if (mb_strlen($pw) < 10) fail('Heslo musí mít aspoň 10 znaků.');
    $hash = password_hash($pw, PASSWORD_DEFAULT);
    db()->prepare('INSERT INTO users (name, password_hash, is_admin) VALUES (?, ?, 1)')->execute(['Marek', $hash]);
    session_regenerate_id(true);
    $_SESSION['uid'] = (int)db()->lastInsertId();
    $_SESSION['pwv'] = pw_mark($hash);
    log_event('info', 'auth.setup', 'Heslo nastaveno');
    json_out(['ok' => true]);
}

function auth_login(): void
{
    $db = db();
    $db->prepare('DELETE FROM login_attempts WHERE created_at < ?')->execute([gmdate('Y-m-d H:i:s', time() - 3600)]);
    $st = $db->prepare('SELECT COUNT(*) FROM login_attempts WHERE ip = ? AND created_at > ?');
    $st->execute([client_ip(), gmdate('Y-m-d H:i:s', time() - 900)]);
    if ((int)$st->fetchColumn() >= 5) fail('Příliš mnoho pokusů. Zkus to za 15 minut.', 429);
    $all = $db->prepare('SELECT COUNT(*) FROM login_attempts WHERE created_at > ?');
    $all->execute([gmdate('Y-m-d H:i:s', time() - 900)]);
    if ((int)$all->fetchColumn() >= 20) fail('Přihlášení je dočasně zablokované kvůli mnoha chybným pokusům. Zkus to za 15 minut.', 429);

    // e-mail je potřeba, až bude víc uživatelů; s jediným uživatelem stačí heslo
    $email = mb_strtolower(trim((string)(body()['email'] ?? '')));
    if ($email !== '') {
        $st = $db->prepare('SELECT id, password_hash FROM users WHERE email = ?');
        $st->execute([$email]);
    } else {
        $st = $db->query('SELECT id, password_hash FROM users ORDER BY id LIMIT 2');
    }
    $rows = $st->fetchAll();
    $user = count($rows) === 1 ? $rows[0] : null;
    $pw = (string)(body()['password'] ?? '');
    if (!$user || !password_verify($pw, $user['password_hash'])) {
        $db->prepare('INSERT INTO login_attempts (ip, created_at) VALUES (?, ?)')->execute([client_ip(), now_utc()]);
        log_event('warning', 'auth.fail', 'Chybné heslo');
        fail($email === '' && count($rows) > 1 ? 'Zadej i e-mail.' : 'Špatné heslo.', 401);
    }
    session_regenerate_id(true);
    $_SESSION['uid'] = (int)$user['id'];
    $_SESSION['pwv'] = pw_mark((string)$user['password_hash']);
    unset($_SESSION['project']);
    json_out(['ok' => true]);
}

// ---------- zapomenuté heslo: 6místný kód e-mailem (platí 15 min, 5 pokusů, nejvýš 3 kódy za hodinu) ----------

/** Uživatel pro obnovu: podle e-mailu, s jediným uživatelem i bez něj */
function reset_user(string $email): ?array
{
    if ($email !== '') {
        $st = db()->prepare('SELECT id, email FROM users WHERE email = ?');
        $st->execute([$email]);
        return $st->fetch() ?: null;
    }
    $rows = db()->query('SELECT id, email FROM users ORDER BY id LIMIT 2')->fetchAll();
    return count($rows) === 1 ? $rows[0] : null;
}

function auth_reset_request(): void
{
    $sends = array_values(array_filter((array)json_decode((string)setting_get('pw_reset_sends'), true), fn($t) => is_int($t) && $t > time() - 3600));
    if (count($sends) >= 3) fail('Kód už odešel třikrát za poslední hodinu. Zkus to později.', 429);
    $user = reset_user(mb_strtolower(trim((string)(body()['email'] ?? ''))));
    // odpověď neprozradí, jestli účet existuje
    if ($user && !empty($user['email'])) {
        $code = (string)random_int(100000, 999999);
        setting_set('pw_reset', json_encode(['uid' => (int)$user['id'], 'hash' => password_hash($code, PASSWORD_DEFAULT), 'exp' => time() + 900, 'tries' => 0]));
        $sends[] = time();
        setting_set('pw_reset_sends', json_encode($sends));
        $ok = reset_send_mail((string)$user['email'], $code);
        log_event($ok ? 'info' : 'error', 'auth.reset_request', $ok ? 'Kód pro nové heslo odeslán' : 'Kód se nepodařilo odeslat');
    } else {
        log_event('warning', 'auth.reset_request', 'Obnova hesla pro neznámý účet');
    }
    json_out(['ok' => true]);
}

function reset_send_mail(string $to, string $code): bool
{
    $subject = '=?UTF-8?B?' . base64_encode('Plánovač SrmaLingua: kód pro nové heslo') . '?=';
    $text = "Dobrý den,

Váš kód pro nastavení nového hesla do Plánovače SrmaLingua je:

    $code

Kód platí 15 minut. Pokud jste o nové heslo nežádal(a), tento e-mail ignorujte – heslo zůstává beze změny.

Plánovač SrmaLingua
https://planovac.srma.cz
";
    $headers = "From: =?UTF-8?B?" . base64_encode('Plánovač SrmaLingua') . "?= <noreply@srma.cz>
MIME-Version: 1.0
Content-Type: text/plain; charset=UTF-8
Content-Transfer-Encoding: 8bit";
    return @mail($to, $subject, $text, $headers, '-fnoreply@srma.cz');
}

function auth_reset_confirm(): void
{
    $r = json_decode((string)setting_get('pw_reset'), true);
    if (!is_array($r) || ($r['exp'] ?? 0) < time() || ($r['tries'] ?? 0) >= 5) {
        setting_set('pw_reset', null);
        fail('Kód vypršel nebo byl zadán mockrát špatně. Požádej o nový.', 400);
    }
    $code = preg_replace('/\D/', '', (string)(body()['code'] ?? ''));
    if (!password_verify($code, (string)$r['hash'])) {
        $r['tries'] = (int)$r['tries'] + 1;
        setting_set('pw_reset', json_encode($r));
        log_event('warning', 'auth.reset_fail', 'Špatný kód pro nové heslo');
        fail('Špatný kód.', 400);
    }
    $pw = (string)(body()['password'] ?? '');
    if (mb_strlen($pw) < 10) fail('Heslo musí mít aspoň 10 znaků.');
    $hash = password_hash($pw, PASSWORD_DEFAULT);
    db()->prepare('UPDATE users SET password_hash = ? WHERE id = ?')->execute([$hash, (int)$r['uid']]);
    setting_set('pw_reset', null);
    session_regenerate_id(true);
    $_SESSION['uid'] = (int)$r['uid'];
    $_SESSION['pwv'] = pw_mark($hash);
    unset($_SESSION['project']);
    log_event('info', 'auth.reset', 'Heslo změněno přes zapomenuté heslo');
    json_out(['ok' => true]);
}

function auth_logout(): void
{
    $_SESSION = [];
    session_destroy();
    json_out(['ok' => true]);
}

// Ochrana proti CSRF: každý POST musí mít vlastní hlavičku a Origin z naší domény.
function check_csrf(): void
{
    if (($_SERVER['HTTP_X_PLANOVAC'] ?? '') !== '1') fail('Zakázáno', 403);
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origin !== '' && rtrim($origin, '/') !== rtrim((string)cfg('app_url'), '/')) fail('Zakázáno', 403);
}
