<?php
declare(strict_types=1);

$CONFIG = require __DIR__ . '/../config.php';
date_default_timezone_set('UTC'); // v DB vše v UTC, převod na Prahu dělá frontend / to_utc()

function cfg(string $path, $default = null)
{
    global $CONFIG;
    $v = $CONFIG;
    foreach (explode('.', $path) as $k) {
        if (!is_array($v) || !array_key_exists($k, $v)) return $default;
        $v = $v[$k];
    }
    return $v;
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo) return $pdo;
    $dsn = getenv('PLANOVAC_TEST_DSN') ?: sprintf('mysql:host=%s;dbname=%s;charset=utf8mb4', cfg('db.host'), cfg('db.name'));
    $pdo = new PDO($dsn, cfg('db.user'), cfg('db.pass'), [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    if (str_starts_with($dsn, 'mysql')) $pdo->exec("SET time_zone = '+00:00'");
    return $pdo;
}

function now_utc(): string { return gmdate('Y-m-d H:i:s'); }

function json_out($data, int $code = 200): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(string $msg, int $code = 400): void { json_out(['error' => $msg], $code); }

function body(): array
{
    static $b = null;
    if ($b !== null) return $b;
    $raw = file_get_contents('php://input');
    $b = $raw ? (json_decode($raw, true) ?: []) : [];
    return $b;
}

function redirect(string $url): void { header('Location: ' . $url, true, 302); exit; }

function setting_get(string $k): ?string
{
    $st = db()->prepare('SELECT v FROM app_settings WHERE k = ?');
    $st->execute([$k]);
    $v = $st->fetchColumn();
    return $v === false ? null : $v;
}

function setting_set(string $k, ?string $v): void
{
    db()->prepare('DELETE FROM app_settings WHERE k = ?')->execute([$k]);
    if ($v !== null) db()->prepare('INSERT INTO app_settings (k, v) VALUES (?, ?)')->execute([$k, $v]);
}

function start_session(): void
{
    if (session_status() === PHP_SESSION_ACTIVE || PHP_SAPI === 'cli') return;
    session_name('PLANOVACSID');
    session_set_cookie_params([
        'lifetime' => 60 * 60 * 24 * 30,
        'path' => '/',
        'secure' => str_starts_with((string)cfg('app_url'), 'https'),
        'httponly' => true,
        'samesite' => 'Lax', // Lax: návrat z přihlášení u Googlu/Mety je GET z jiné domény
    ]);
    ini_set('session.gc_maxlifetime', (string)(60 * 60 * 24 * 30));
    $dir = __DIR__ . '/../sessions';
    if (is_dir($dir) && is_writable($dir)) session_save_path($dir);
    session_start();
}

require __DIR__ . '/crypto.php';
require __DIR__ . '/http.php';
require __DIR__ . '/log.php';
