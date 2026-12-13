<?php
declare(strict_types=1);

require __DIR__ . '/lib/bootstrap.php';
require __DIR__ . '/lib/projects.php';
require __DIR__ . '/lib/auth.php';
require __DIR__ . '/lib/tokens.php';
require __DIR__ . '/lib/google.php';
require __DIR__ . '/lib/meta.php';
require __DIR__ . '/lib/drive.php';
require __DIR__ . '/lib/accounts.php';
require __DIR__ . '/lib/posts.php';

// cesta => [metoda, handler, vyžaduje přihlášení]
const ROUTES = [
    'me'                    => ['GET',  'auth_me', false],
    'setup'                 => ['POST', 'auth_setup', false],
    'login'                 => ['POST', 'auth_login', false],
    'reset/request'         => ['POST', 'auth_reset_request', false],
    'reset/confirm'         => ['POST', 'auth_reset_confirm', false],
    'logout'                => ['POST', 'auth_logout', true],
    'projects'              => ['GET',  'projects_list', true],
    'projects/select'       => ['POST', 'projects_select', true],
    'projects/create'       => ['POST', 'projects_create', true],
    'projects/update'       => ['POST', 'projects_update', true],
    'accounts'              => ['GET',  'accounts_list', true],
    'accounts/disconnect'   => ['POST', 'accounts_disconnect', true],
    'cron/url'              => ['GET',  'cron_url', true],
    'logs/recent'           => ['GET',  'logs_recent', true],
    'oauth/google/start'    => ['GET',  'oauth_google_start', true],
    'oauth/google/callback' => ['GET',  'oauth_google_callback', true],
    'oauth/meta/start'      => ['GET',  'oauth_meta_start', true],
    'oauth/meta/callback'   => ['GET',  'oauth_meta_callback', true],
    'meta/pages'            => ['GET',  'meta_pages', true],
    'meta/choose'           => ['POST', 'meta_choose', true],
    'drive/videos'          => ['GET',  'drive_videos', true],
    'drive/thumb'           => ['GET',  'drive_thumb', true],
    'drive/set'             => ['GET',  'drive_set', true],
    'posts'                 => ['GET',  'posts_list', true],
    'posts/create'          => ['POST', 'posts_create', true],
    'posts/delete'          => ['POST', 'posts_delete', true],
    'posts/retry'           => ['POST', 'posts_retry', true],
    'posts/logs'            => ['GET',  'posts_logs', true],
];

start_session();
try { migrate(); } catch (Throwable $e) {
    error_log('planovac migrate: ' . $e->getMessage());
    fail('Úprava databáze se nepovedla. Podrobnosti jsou v logu serveru.', 500);
}
$route = (string)($_GET['r'] ?? '');
if (!isset(ROUTES[$route])) fail('Neznámá akce', 404);
[$method, $handler, $needsAuth] = ROUTES[$route];
if ($_SERVER['REQUEST_METHOD'] !== $method) fail('Špatná metoda', 405);
if ($method === 'POST') check_csrf();
if ($needsAuth && !is_logged_in()) {
    if ($method === 'GET' && str_starts_with($route, 'oauth/')) redirect('/#/prihlaseni');
    fail('Nejsi přihlášený', 401);
}

try {
    $handler();
} catch (Throwable $e) {
    error_log('planovac ' . $route . ': ' . $e->getMessage());
    log_event('error', 'api.' . $route, $e->getMessage());
    // návštěvník bez přihlášení nesmí vidět detaily (např. chybu připojení k DB)
    fail(is_logged_in() && !($e instanceof PDOException) ? $e->getMessage() : 'Chyba serveru. Podrobnosti jsou v logu.', 500);
}
