<?php
// Plánovač – zapomenuté heslo (planovac/api/lib/auth.php, SQLite v paměti): php testy/tPlanovacReset.php
$db = new PDO('sqlite::memory:', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
$db->exec('CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT, name TEXT, password_hash TEXT, is_admin INT)');
$db->exec('CREATE TABLE app_settings (k TEXT PRIMARY KEY, v TEXT)');
$db->exec('CREATE TABLE login_attempts (ip TEXT, created_at TEXT)');
$db->prepare('INSERT INTO users (id, email, name, password_hash, is_admin) VALUES (1, ?, ?, ?, 1)')->execute(['danke@srma.cz', 'Marek', password_hash('stareheslo123', PASSWORD_DEFAULT)]);
class Out extends Exception { public $data; public $code2; function __construct($d, $c) { $this->data = $d; $this->code2 = $c; parent::__construct(''); } }
function db() { global $db; return $db; }
$BODY = [];
function body(): array { global $BODY; return $BODY; }
function json_out($d, int $c = 200): void { throw new Out($d, $c); }
function fail(string $m, int $c = 400): void { throw new Out(['error' => $m], $c); }
function log_event(...$a): void {}
function now_utc(): string { return gmdate('Y-m-d H:i:s'); }
function setting_get(string $k): ?string { $s = db()->prepare('SELECT v FROM app_settings WHERE k = ?'); $s->execute([$k]); $v = $s->fetchColumn(); return $v === false ? null : $v; }
function setting_set(string $k, ?string $v): void { db()->prepare('DELETE FROM app_settings WHERE k = ?')->execute([$k]); if ($v !== null) db()->prepare('INSERT INTO app_settings (k, v) VALUES (?, ?)')->execute([$k, $v]); }
function current_user() { return null; }
$_SESSION = [];
$src = file_get_contents(__DIR__ . '/../planovac/api/lib/auth.php');
// mail() se v testu nesmí volat doopravdy (Mac poštu skutečně odešle) – nahradit zachycením
$MAILS = [];
function test_mail($to, $subj, $body, $h = '', $p = '') { global $MAILS; $MAILS[] = $to; return true; }
$src = str_replace(['session_regenerate_id(true);', '@mail('], ['', 'test_mail('], $src);
// zbylo by skutečné mail() (např. bez @) → test by poslal e-mail, proto hned konec
if (preg_match('/(?<![A-Za-z_])mail\s*\(/', $src)) { echo "PLANOVACRESET FAIL: v auth.php zůstalo skutečné mail()\n"; exit(1); }
eval('?>' . $src);

$call = function (string $fn, array $b) use (&$BODY) { $BODY = $b; try { $fn(); } catch (Out $o) { return [$o->code2, $o->data]; } return [0, null]; };
$fail = [];
$chk = function (string $n, bool $ok) use (&$fail) { if (!$ok) $fail[] = $n; };

// žádost: odpověď ok, uloží se kód s platností a počet odeslání
[$c] = $call('auth_reset_request', []);
$r = json_decode(setting_get('pw_reset'), true);
$chk('request', $c === 200 && $r['uid'] === 1 && $r['exp'] > time() && $r['tries'] === 0 && $MAILS === ['danke@srma.cz']);
// neznámý e-mail: stejná odpověď, kód se nevymění
$before = setting_get('pw_reset');
[$c] = $call('auth_reset_request', ['email' => 'nekdo@jinde.cz']);
$chk('unknownSame', $c === 200 && setting_get('pw_reset') === $before);
// 3 kódy za hodinu, čtvrtý ne
$call('auth_reset_request', []); $call('auth_reset_request', []);
[$c] = $call('auth_reset_request', []);
$chk('rateLimit', $c === 429);

// potvrzení se známým kódem
setting_set('pw_reset', json_encode(['uid' => 1, 'hash' => password_hash('123456', PASSWORD_DEFAULT), 'exp' => time() + 900, 'tries' => 0]));
[$c, $d] = $call('auth_reset_confirm', ['code' => '654321', 'password' => 'noveheslo123']);
$chk('wrongCode', $c === 400 && json_decode(setting_get('pw_reset'), true)['tries'] === 1);
[$c] = $call('auth_reset_confirm', ['code' => '123456', 'password' => 'kratke']);
$chk('shortPw', $c === 400);
[$c] = $call('auth_reset_confirm', ['code' => '123 456', 'password' => 'noveheslo123']);
$hash = db()->query('SELECT password_hash FROM users WHERE id = 1')->fetchColumn();
$chk('confirm', $c === 200 && password_verify('noveheslo123', $hash) && setting_get('pw_reset') === null && $_SESSION['uid'] === 1 && $_SESSION['pwv'] === pw_mark($hash));
// staré relace s otiskem starého hesla už neplatí
$chk('pwMark', pw_mark($hash) !== pw_mark(password_hash('stareheslo123', PASSWORD_DEFAULT)));
// po 5 špatných pokusech kód propadne
setting_set('pw_reset', json_encode(['uid' => 1, 'hash' => password_hash('111111', PASSWORD_DEFAULT), 'exp' => time() + 900, 'tries' => 5]));
[$c] = $call('auth_reset_confirm', ['code' => '111111', 'password' => 'noveheslo456']);
$chk('maxTries', $c === 400 && setting_get('pw_reset') === null);
// vypršelý kód
setting_set('pw_reset', json_encode(['uid' => 1, 'hash' => password_hash('222222', PASSWORD_DEFAULT), 'exp' => time() - 1, 'tries' => 0]));
[$c] = $call('auth_reset_confirm', ['code' => '222222', 'password' => 'noveheslo456']);
$chk('expired', $c === 400);

echo $fail ? 'PLANOVACRESET FAIL ' . implode(',', $fail) . "\n" : "PLANOVACRESET ok\n";
exit($fail ? 1 : 0);
