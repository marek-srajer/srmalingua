<?php
/**
 * SrmaLingua – anonymní hlášení chyb aplikace z prohlížeče (pro hlídač provozu).
 * Ukládá jen text chyby, soubor:řádek a verzi aplikace; žádné ID uživatele, IP ani cookie. Mazání po 30 dnech.
 *
 * POST clienterr.php {m, s, v}
 */
require_once __DIR__ . '/db.php';

const SRMA_CLIENTERR_DAY_MAX = 500; // strop za den pro celý web (bez IP nejde omezit po uživatelích)

function srma_clienterr_ready(PDO $db): void {
    $db->exec('CREATE TABLE IF NOT EXISTS client_errors (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        created_at DATETIME NOT NULL,
        msg VARCHAR(300) NOT NULL,
        src VARCHAR(160) NOT NULL DEFAULT "",
        ver VARCHAR(24) NOT NULL DEFAULT "",
        INDEX (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
}

if (defined('SRMA_CLIENTERR_LIB')) {
    return;
}

$in = srma_input(4000);
$clean = fn($v, int $n) => mb_substr(trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)$v)), 0, $n);
$msg = $clean($in['m'] ?? '', 300);
if ($msg === '') {
    srma_fail('Prázdné hlášení.');
}
// z adresy souboru jen cesta (bez domény a parametrů kromě verze)
$src = $clean(preg_replace('#^https?://[^/]+#', '', (string)($in['s'] ?? '')), 160);
$ver = $clean(preg_replace('/[^A-Za-z0-9._-]/', '', (string)($in['v'] ?? '')), 24);
$db = srma_db();
srma_clienterr_ready($db);
$today = (int)$db->query('SELECT COUNT(*) FROM client_errors WHERE created_at >= CURDATE()')->fetchColumn();
if ($today < SRMA_CLIENTERR_DAY_MAX) {
    $db->prepare('INSERT INTO client_errors (created_at, msg, src, ver) VALUES (?, ?, ?, ?)')->execute([date('Y-m-d H:i:s'), $msg, $src, $ver]);
}
if (random_int(1, 50) === 1) {
    $db->exec('DELETE FROM client_errors WHERE created_at < DATE_SUB(NOW(), INTERVAL 30 DAY)');
}
srma_json(['ok' => true]);
