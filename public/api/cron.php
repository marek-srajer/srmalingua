<?php
/**
 * SrmaLingua – večerní připomínka série e-mailem
 * GET cron.php?action=reminders&key=…   spouští plánovač 1× denně (cca 19:00)
 * GET cron.php?action=unsubscribe&u=…&t=…  odkaz „Vypnout připomínky“ z e-mailu (&k=in = e-mail po týdnu bez učení, inactive.php; &k=pw = týdenní souhrn pro rodiče, parentmail.php)
 * GET cron.php?action=info               (jen Admin) adresa pro plánovač + stav
 * Zálohy databáze: vytvoří se při každém spuštění plánovače (1× denně), drží se 14 posledních.
 * GET  cron.php?action=backups                  (Admin) seznam záloh
 * POST cron.php?action=backup_now               (Admin) vytvořit zálohu hned
 * GET  cron.php?action=backup_download&file=…   (Admin) stáhnout zálohu (.sql.gz, import přes phpMyAdmin)
 */

require __DIR__ . '/db.php';
require __DIR__ . '/inactive.php';
require __DIR__ . '/parentmail.php';
require __DIR__ . '/learnermail.php';
define('SRMA_PUSH_LIB', true);
require __DIR__ . '/push.php';

$action = (string)($_GET['action'] ?? '');
$db = srma_db();

function srma_cron_key(PDO $db, bool $create): string {
    $stmt = $db->prepare('SELECT value FROM app_content WHERE name = ?');
    $stmt->execute(['cron_key']);
    $key = (string)$stmt->fetchColumn();
    if ($key === '' && $create) {
        $key = bin2hex(random_bytes(20));
        $db->prepare('INSERT INTO app_content (name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)')
            ->execute(['cron_key', $key]);
    }
    return $key;
}

function srma_unsub_token(string $key, int $uid): string {
    return substr(hash_hmac('sha256', 'unsub' . $uid, $key), 0, 24);
}

function srma_reminder_table(PDO $db): void {
    $db->exec("CREATE TABLE IF NOT EXISTS reminders (
        user_id INT UNSIGNED NOT NULL PRIMARY KEY,
        last_sent DATE NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
}

const SRMA_BACKUP_KEEP = 14;

function srma_backup_dir(): string {
    $dir = __DIR__ . '/zalohy';
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }
    if (!is_file($dir . '/.htaccess')) {
        @file_put_contents($dir . '/.htaccess', "Require all denied\nDeny from all\n");
    }
    return $dir;
}

/** Celá databáze jako SQL (CREATE TABLE + INSERT), zabalená do .sql.gz */
function srma_backup(PDO $db): string {
    $dir = srma_backup_dir();
    $name = 'srma-' . gmdate('Y-m-d') . '.sql.gz';
    $tmp = $dir . '/' . $name . '.part';
    $gz = gzopen($tmp, 'wb6');
    if (!$gz) {
        throw new RuntimeException('Zálohu nejde zapsat.');
    }
    gzwrite($gz, "-- SrmaLingua záloha " . gmdate('Y-m-d H:i') . " UTC\nSET NAMES utf8mb4;\nSET FOREIGN_KEY_CHECKS=0;\n\n");
    $tables = $db->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN);
    foreach ($tables as $t) {
        $t = (string)$t;
        $create = $db->query('SHOW CREATE TABLE `' . str_replace('`', '', $t) . '`')->fetch(PDO::FETCH_NUM);
        gzwrite($gz, 'DROP TABLE IF EXISTS `' . $t . "`;\n" . $create[1] . ";\n");
        // přihlášení a živé návštěvy se nezálohují: k obnově nejsou potřeba a obsahují rozpracované kódy
        if (in_array($t, ['user_sessions', 'visit_live'], true)) {
            gzwrite($gz, "\n");
            continue;
        }
        // řádky po jednom, ne celá tabulka najednou v paměti (velká tabulka by jinak zálohu shodila)
        $mysql = $db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql';
        if ($mysql) {
            $db->setAttribute(PDO::MYSQL_ATTR_USE_BUFFERED_QUERY, false);
        }
        $rows = $db->query('SELECT * FROM `' . str_replace('`', '', $t) . '`', PDO::FETCH_NUM);
        foreach ($rows as $r) {
            $vals = array_map(fn($v) => $v === null ? 'NULL' : $db->quote((string)$v), $r);
            gzwrite($gz, 'INSERT INTO `' . $t . '` VALUES (' . implode(',', $vals) . ");\n");
        }
        $rows = null;
        if ($mysql) {
            $db->setAttribute(PDO::MYSQL_ATTR_USE_BUFFERED_QUERY, true);
        }
        gzwrite($gz, "\n");
    }
    gzwrite($gz, "SET FOREIGN_KEY_CHECKS=1;\n");
    gzclose($gz);
    rename($tmp, $dir . '/' . $name);
    $all = glob($dir . '/srma-*.sql.gz') ?: [];
    sort($all);
    while (count($all) > SRMA_BACKUP_KEEP) {
        @unlink(array_shift($all));
    }
    return $name;
}

function srma_backup_list(): array {
    $out = [];
    foreach (array_reverse(glob(srma_backup_dir() . '/srma-*.sql.gz') ?: []) as $f) {
        $out[] = ['file' => basename($f), 'size' => filesize($f), 'date' => gmdate('j. n. Y H:i', filemtime($f)) . ' UTC'];
    }
    return $out;
}

if (in_array($action, ['backups', 'backup_now', 'backup_download'], true)) {
    $me = srma_require_user();
    if ($me['role'] !== 'Admin') {
        srma_fail('Nemáš oprávnění.', 403);
    }
    if ($action === 'backup_now') {
        if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
            srma_fail('Použij POST.', 405);
        }
        $name = srma_backup($db);
        srma_log('backup', 'admin', $name);
        srma_json(['ok' => true, 'file' => $name, 'backups' => srma_backup_list()]);
    }
    if ($action === 'backup_download') {
        $file = basename((string)($_GET['file'] ?? ''));
        $path = srma_backup_dir() . '/' . $file;
        if (!preg_match('/^srma-\d{4}-\d{2}-\d{2}\.sql\.gz$/', $file) || !is_file($path)) {
            srma_fail('Záloha nenalezena.', 404);
        }
        header('Content-Type: application/gzip');
        header('Content-Disposition: attachment; filename="' . $file . '"');
        header('Content-Length: ' . filesize($path));
        header('Cache-Control: no-store');
        readfile($path);
        exit;
    }
    srma_json(['ok' => true, 'backups' => srma_backup_list()]);
}

/**
 * Týdenní záloha e-mailem jen ZAŠIFROVANÁ veřejným klíčem (api/backup-cert.pem).
 * Otevřít ji jde jen soukromým klíčem, který má provozovatel u sebe (na serveru není):
 *   openssl smime -decrypt -binary -in srma-….sql.gz.p7m -inkey srma-zalohy-klic.pem -out srma-….sql.gz
 * Bez certifikátu nebo bez rozšíření openssl se záloha e-mailem neposílá vůbec.
 */
function srma_mail_backup(string $file): bool {
    $path = srma_backup_dir() . '/' . $file;
    $cert = __DIR__ . '/backup-cert.pem';
    if (!is_file($path) || filesize($path) > 8 * 1024 * 1024) {
        return false;
    }
    if (!is_file($cert) || !function_exists('openssl_pkcs7_encrypt')) {
        srma_log('backup_mail_skipped', $file, 'chybi sifrovaci certifikat');
        return false;
    }
    $tmp = srma_backup_dir() . '/' . $file . '.p7m.part';
    $ok = @openssl_pkcs7_encrypt($path, $tmp, (string)file_get_contents($cert), [], PKCS7_BINARY, OPENSSL_CIPHER_AES_256_CBC);
    if (!$ok || !is_file($tmp)) {
        @unlink($tmp);
        srma_log('backup_mail_skipped', $file, 'sifrovani selhalo');
        return false;
    }
    $encrypted = (string)file_get_contents($tmp);
    @unlink($tmp);
    $name = $file . '.p7m';
    $b = 'srma_' . bin2hex(random_bytes(10));
    $headers = implode("\r\n", [
        'MIME-Version: 1.0',
        'From: =?UTF-8?B?' . base64_encode('SrmaLingua') . '?= <noreply@srma.cz>',
        'Content-Type: multipart/mixed; boundary="' . $b . '"',
    ]);
    $text = "Dobrý den,\n\nv příloze je týdenní ZAŠIFROVANÁ záloha databáze SrmaLingua ($name).\n"
        . "Otevřít ji jde jen soukromým klíčem srma-zalohy-klic.pem, který máte u sebe:\n"
        . "openssl smime -decrypt -binary -in $name -inkey srma-zalohy-klic.pem -out $file\n"
        . "Výsledný soubor $file pak importujte v phpMyAdminu na Endoře.\n";
    $body = "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text), 76, "\r\n")
        . "--$b\r\nContent-Type: application/octet-stream; name=\"$name\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"$name\"\r\n\r\n"
        . chunk_split(base64_encode($encrypted), 76, "\r\n") . "--$b--\r\n";
    $ok = srma_send_mail('noreply@srma.cz', 'danke@srma.cz', '=?UTF-8?B?' . base64_encode('💾 Týdenní záloha SrmaLingua (šifrovaná)') . '?=', $body, $headers);
    srma_log('backup_mailed', $file, $ok ? 'ok' : 'fail');
    return $ok;
}

if ($action === 'mail_check' || $action === 'backup_mail') {
    $me = srma_require_user();
    if ($me['role'] !== 'Admin') {
        srma_fail('Nemáš oprávnění.', 403);
    }
    if ($action === 'backup_mail') {
        if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
            srma_fail('Použij POST.', 405);
        }
        $list = srma_backup_list();
        $file = $list ? $list[0]['file'] : srma_backup($db);
        srma_json(['ok' => srma_mail_backup($file), 'file' => $file]);
    }
    $cfg = srma_mail_config();
    $out = ['ok' => true, 'configured' => array_keys(array_filter($cfg, fn($v) => (string)$v !== '')), 'smtp' => null];
    $fp = @stream_socket_client('ssl://smtp.seznam.cz:465', $eno, $estr, 8);
    if ($fp) {
        stream_set_timeout($fp, 8);
        $out['smtp'] = trim((string)fgets($fp, 512));
        fclose($fp);
    } else {
        $out['smtp'] = 'Nelze se připojit: ' . $estr;
    }
    srma_json($out);
}

// --- Admin: adresa pro plánovač ---
if ($action === 'info') {
    $me = srma_require_user();
    if ($me['role'] !== 'Admin') {
        srma_fail('Nemáš oprávnění.', 403);
    }
    srma_reminder_table($db);
    $key = srma_cron_key($db, true);
    $count = (int)$db->query("SELECT COUNT(*) FROM users WHERE data LIKE '%\"reminderEmail\":true%'")->fetchColumn();
    $last = $db->query('SELECT MAX(last_sent) FROM reminders')->fetchColumn();
    srma_json(['ok' => true, 'url' => 'https://www.srma.cz/api/cron.php?action=reminders&key=' . $key,
        'subscribers' => $count, 'lastSent' => $last ?: null]);
}

// --- Odhlášení z připomínek (odkaz v e-mailu) ---
if ($action === 'unsubscribe') {
    $uid = (int)($_GET['u'] ?? 0);
    $key = srma_cron_key($db, false);
    $inactive = ($_GET['k'] ?? '') === 'in';
    $parent = ($_GET['k'] ?? '') === 'pw';
    $learner = ($_GET['k'] ?? '') === 'lw';
    $tips = ($_GET['k'] ?? '') === 'tt';
    $token = $key === '' ? '' : ($tips ? srma_tips_token($key, $uid) : ($inactive ? srma_inactive_token($key, $uid) : ($parent ? srma_parent_token($key, $uid) : ($learner ? srma_learner_token($key, $uid) : srma_unsub_token($key, $uid)))));
    $ok = $uid > 0 && $token !== '' && hash_equals($token, (string)($_GET['t'] ?? ''));
    // otevření odkazu jen zeptá (e-mailové filtry škol odkazy samy otevírají); odhlásí až tlačítko
    if ($ok && ($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
        $what = $tips ? 'tipy pro učitele' : ($learner ? 'týdenní přehled o Vašem učení' : ($parent ? 'týdenní souhrn o učení dětí' : ($inactive ? 'e-maily po delší pauze v učení' : 'večerní připomínky')));
        header('Content-Type: text/html; charset=UTF-8');
        echo '<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>SrmaLingua</title></head>'
            . '<body style="font-family:Arial,sans-serif;background:#f8fafc;color:#0f172a;padding:40px 16px;text-align:center">'
            . '<h1 style="font-size:22px">Odhlásit odběr?</h1><p>Přestanou Vám chodit ' . $what . '.</p>'
            . '<form method="post" action="' . htmlspecialchars((string)($_SERVER['REQUEST_URI'] ?? ''), ENT_QUOTES) . '">'
            . '<button type="submit" style="font-size:16px;font-weight:bold;padding:12px 24px;border:0;border-radius:12px;background:#10b981;color:#fff;cursor:pointer">Ano, odhlásit</button></form>'
            . '<p style="margin-top:24px"><a href="https://www.srma.cz/" style="color:#10b981;font-weight:bold">Zpět do SrmaLingua</a></p></body></html>';
        exit;
    }
    if ($ok) {
        $data = srma_lock_user_data($db, $uid);
        // i účet s prázdnými daty; u neexistujícího účtu UPDATE nic nezmění
        if ($uid > 0) {
            $data[$tips ? 'teacherTips' : ($inactive ? 'inactiveEmail' : ($parent ? 'parentWeekly' : ($learner ? 'learnerWeekly' : 'reminderEmail')))] = false;
            // odhlášení není návrat k učení: updated_at se nemění
            $db->prepare('UPDATE users SET data = ?, updated_at = updated_at WHERE id = ?')->execute([json_encode($data, JSON_UNESCAPED_UNICODE), $uid]);
            if ($inactive) {
                try {
                    $db->prepare('DELETE FROM inactive_mail WHERE user_id = ?')->execute([$uid]);
                } catch (Throwable $e) {
                    // tabulka ještě neexistuje
                }
            }
        }
    }
    header('Content-Type: text/html; charset=UTF-8');
    echo '<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SrmaLingua</title></head>'
        . '<body style="font-family:Arial,sans-serif;background:#f8fafc;color:#0f172a;padding:40px 16px;text-align:center">'
        . ($ok && $tips ? '<h1 style="font-size:22px">Odhlášeno ✓</h1><p>Další tipy pro učitele už Vám chodit nebudou.</p>' : '')
        . ($ok && !$tips ? ($learner ? '<h1 style="font-size:22px">Odběr je odhlášený ✓</h1><p>Týdenní přehled o Vašem učení už Vám chodit nebude. Zapnout ho můžete kdykoli v Profilu.</p>' : '')
               . ($learner ? '' : ($parent ? '<h1 style="font-size:22px">Odběr je odhlášený ✓</h1><p>Týdenní souhrn o učení dětí už Vám chodit nebude. Zapnout ho můžete kdykoli v Profilu v kartě Moje děti.</p>'
               : ($inactive ? '<h1 style="font-size:22px">Odběr je odhlášený ✓</h1><p>E-maily po delší pauze v učení už Vám chodit nebudou. Zapnout je můžete kdykoli v Profilu.</p>'
                            : '<h1 style="font-size:22px">Připomínky jsou vypnuté ✓</h1><p>Večerní e-maily už Vám chodit nebudou. Zapnout je můžete kdykoli v Profilu.</p>')))
               : ($ok ? '' : '<h1 style="font-size:22px">Odkaz není platný</h1><p>' . ($tips ? 'Napište nám odpovědí na e-mail s tipem a tipy Vám vypneme.' : 'Připomínky můžete vypnout v aplikaci v Profilu.') . '</p>'))
        . '<p><a href="https://www.srma.cz/" style="color:#10b981;font-weight:bold">Zpět do SrmaLingua</a></p></body></html>';
    exit;
}

// --- Rozeslání připomínek (plánovač) ---
if ($action === 'reminders') {
    $key = srma_cron_key($db, false);
    if ($key === '' || !hash_equals($key, (string)($_GET['key'] ?? ''))) {
        srma_fail('Nemáš oprávnění.', 403);
    }
    srma_reminder_table($db);
    // jednou denně uklidit staré a prázdné relace (ať tabulka neroste)
    try {
        $db->prepare("DELETE FROM user_sessions WHERE updated < ? OR data = ''")->execute([time() - SRMA_SESSION_DAYS * 86400]);
    } catch (Throwable $e) {
        // tabulka ještě neexistuje
    }
    $backup = null;
    try {
        $backup = srma_backup($db);
    } catch (Throwable $e) {
        srma_log('backup_failed', 'cron', substr($e->getMessage(), 0, 200));
    }
    $today = srma_today();
    $rows = $db->query("SELECT u.id, u.email, u.data FROM users u
        LEFT JOIN reminders r ON r.user_id = u.id
        WHERE u.role <> 'Dítě' AND u.data LIKE '%\"reminderEmail\":true%' AND (r.last_sent IS NULL OR r.last_sent < CURDATE())")->fetchAll();
    $sent = 0;
    $skipped = 0;
    $start = time();
    foreach ($rows as $r) {
        // freehosting má časový limit: záloha, e-maily po pauze a souhrn rodičům musí ještě stihnout proběhnout
        if ($sent >= 300 || time() - $start > 20) {
            break;
        }
        $d = json_decode((string)$r['data'], true);
        if (!is_array($d) || ($d['reminderEmail'] ?? false) !== true || !filter_var($r['email'], FILTER_VALIDATE_EMAIL)) {
            $skipped++;
            continue;
        }
        // připomenout nejdelší sérii, která dnes ještě nebyla prodloužena (série jsou po jazycích)
        $streak = 0;
        foreach (srma_course_stats($d) as $cs) {
            if ($cs['last'] !== $today && $cs['streak'] > $streak) {
                $streak = $cs['streak'];
            }
        }
        if ($streak < 1) {
            $skipped++;
            continue;
        }
        $uid = (int)$r['id'];
        $unsub = 'https://www.srma.cz/api/cron.php?action=unsubscribe&u=' . $uid . '&t=' . srma_unsub_token($key, $uid);
        $days = $streak === 1 ? '1 den' : ($streak < 5 ? $streak . ' dny' : $streak . ' dní');
        $subject = '🔥 Nepřijďte o sérii ' . $days . ' | SrmaLingua';
        $html = '<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"></head><body style="margin:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">'
            . '<div style="max-width:560px;margin:0 auto;padding:24px 12px;"><div style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">'
            . '<div style="background:#f97316;color:#ffffff;padding:20px 24px;font-size:20px;font-weight:800;">🔥 Vaše série: ' . $days . '</div>'
            . '<div style="padding:24px;font-size:15px;line-height:1.6;color:#334155;">'
            . '<p style="margin:0 0 14px 0;">Dobrý den,</p>'
            . '<p style="margin:0 0 14px 0;">dnes jste v <strong>SrmaLingua</strong> ještě nedokončili žádnou lekci. Stačí jedna krátká lekce a Vaše série <strong>' . $days . '</strong> pokračuje.</p>'
            . '<p style="margin:22px 0;text-align:center;"><a href="https://www.srma.cz/" style="display:inline-block;padding:12px 26px;background:#10b981;color:#ffffff;text-decoration:none;font-weight:800;border-radius:12px;">Pokračovat ve výuce</a></p>'
            . '<p style="margin:18px 0 0 0;">Viel Erfolg!<br /><strong>Tým SrmaLingua</strong></p></div>'
            . '<div style="padding:14px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">'
            . 'Tento e-mail dostáváte, protože jste si v Profilu zapnuli večerní připomínky. '
            . '<a href="' . htmlspecialchars($unsub, ENT_QUOTES, 'UTF-8') . '" style="color:#64748b;">Vypnout připomínky</a></div></div></div></body></html>';
        $headers = implode("\r\n", [
            'MIME-Version: 1.0',
            'From: =?UTF-8?B?' . base64_encode('SrmaLingua') . '?= <noreply@srma.cz>',
            'Reply-To: <noreply@srma.cz>',
            'List-Unsubscribe: <' . $unsub . '>',
            'Content-Type: text/html; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ]);
        $body = chunk_split(base64_encode($html), 76, "\r\n");
        $encSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $ok = srma_send_mail('noreply@srma.cz', $r['email'], $encSubject, $body, $headers);
        if ($ok) {
            $db->prepare('INSERT INTO reminders (user_id, last_sent) VALUES (?, CURDATE()) ON DUPLICATE KEY UPDATE last_sent = CURDATE()')->execute([$uid]);
            $sent++;
        }
    }
    // v neděli pošle nejnovější zálohu adminovi (záloha mimo server); když Endora nedělní cron vynechá (22. 11. 2026), dožene to další den
    $lastMailed = (string)$db->query("SELECT MAX(created_at) FROM security_log WHERE event = 'backup_mailed' AND detail = 'ok'")->fetchColumn();
    // v neděli jen jednou (druhý běh cronu ji neposílá znovu)
    $ago = $lastMailed === '' ? PHP_INT_MAX : time() - strtotime($lastMailed);
    $mailDue = $ago > 7 * 86400 - 3 * 3600 || (gmdate('N') === '7' && $ago > 2 * 86400);
    if ($backup && $mailDue) {
        srma_mail_backup($backup);
    }
    // až po záloze: e-maily po pauze v učení (kdyby došel čas, záloha už je odeslaná)
    $inactiveSent = 0;
    try {
        $inactiveSent = srma_inactive_run($db, $key);
    } catch (Throwable $e) {
        srma_log('cron_inactive_failed', 'cron', substr($e->getMessage(), 0, 200));
    }
    // v neděli týdenní souhrn rodičům dětských profilů
    $parentSent = 0;
    if (gmdate('N') === '7') {
        try {
            $parentSent = srma_parent_run($db, $key);
        } catch (Throwable $e) {
            srma_log('cron_parent_failed', 'cron', substr($e->getMessage(), 0, 200));
        }
    }
    // v neděli týdenní přehled dospělým, kteří se tento týden učili
    $learnerSent = 0;
    if (gmdate('N') === '7') {
        try {
            $learnerSent = srma_learner_run($db, $key);
        } catch (Throwable $e) {
            srma_log('cron_learner_failed', 'cron', substr($e->getMessage(), 0, 200));
        }
    }
    // hlídač provozu (provoz.srma.cz) musí kontrolovat každých 10 minut – když stojí, ať o tom Marek ví
    try {
        $hl = (string)$db->query("SELECT value FROM app_content WHERE name = 'hlidac_last_run'")->fetchColumn();
        if ($hl !== '' && time() - strtotime($hl) > 2 * 3600) {
            $text = "Hlídač provozu naposledy kontroloval " . date('j. n. Y H:i', strtotime($hl)) . " (má každých 10 minut).\n"
                . "Zkontroluj cron v MyEndoře (úloha provoz.srma.cz/api.php?action=run).\n\nhttps://provoz.srma.cz/\n";
            $headers = implode("\r\n", ['MIME-Version: 1.0', 'From: =?UTF-8?B?' . base64_encode('Hlídač SrmaLingua') . '?= <noreply@srma.cz>',
                'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64']);
            srma_send_mail('noreply@srma.cz', 'info@mareksrajer.cz', '=?UTF-8?B?' . base64_encode('⚠ Hlídač provozu nekontroluje') . '?=', chunk_split(base64_encode($text)), $headers);
        }
    } catch (Throwable $e) {
        // hlídač ještě nikdy neběžel
    }
    // večerní upozornění v mobilu: série a dnes ještě žádná lekce
    $pushSent = 0;
    try {
        $pushSent = srma_push_run($db);
    } catch (Throwable $e) {
        srma_log('cron_push_failed', 'cron', substr($e->getMessage(), 0, 200));
    }
    srma_log('cron_reminders', 'sent ' . $sent . ', inactive ' . $inactiveSent . ', parents ' . $parentSent . ', learners ' . $learnerSent . ', push ' . $pushSent);
    srma_json(['ok' => true, 'sent' => $sent, 'inactive' => $inactiveSent, 'parents' => $parentSent, 'learners' => $learnerSent, 'push' => $pushSent, 'skipped' => $skipped, 'backup' => $backup]);
}

srma_fail('Neznámá akce.', 404);
