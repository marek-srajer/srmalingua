<?php
// Spouští plánovač v MyEndora každých 5 minut: https://planovac.srma.cz/api/cron.php?key=…
// (klíč je v config.php → cron_key). Jde pustit i z příkazové řádky: php api/cron.php
declare(strict_types=1);

require __DIR__ . '/lib/bootstrap.php';
require __DIR__ . '/lib/projects.php';
require __DIR__ . '/lib/tokens.php';
require __DIR__ . '/lib/google.php';
require __DIR__ . '/lib/meta.php';
require __DIR__ . '/lib/drive.php';
require __DIR__ . '/lib/publish.php';
require __DIR__ . '/lib/stats.php';

header('Content-Type: text/plain; charset=utf-8');
header('Cache-Control: no-store');
$key = (string)cfg('cron_key');
if (PHP_SAPI !== 'cli' && (strlen($key) < 20 || !hash_equals($key, (string)($_GET['key'] ?? '')))) {
    http_response_code(404);
    exit;
}

@set_time_limit(85);
ignore_user_abort(true);

// jen jeden běh najednou
$lock = fopen(__DIR__ . '/sessions/cron.lock', 'c');
if (!$lock || !flock($lock, LOCK_EX | LOCK_NB)) { echo "Běží jiný běh.\n"; exit; }

try {
    migrate();
    $r = cron_run();
    try { $r['stats'] = stats_refresh(); } catch (Throwable $e) { log_event('warning', 'stats', $e->getMessage()); }
    try { $r['channels'] = stats_channels(); } catch (Throwable $e) { log_event('warning', 'stats', $e->getMessage()); }
    echo 'OK ' . json_encode($r) . "\n";
} catch (Throwable $e) {
    error_log('planovac cron: ' . $e->getMessage());
    log_event('error', 'cron', $e->getMessage());
    http_response_code(500);
    echo "Chyba, podrobnosti jsou v logu.\n";
} finally {
    flock($lock, LOCK_UN);
    fclose($lock);
}
