<?php
/**
 * Hlídač provozu SrmaLingua (provoz.srma.cz) – kontroluje weby, cron, zálohy, rozesílku, plánovač,
 * chyby aplikace a odesílání e-mailů. Při změně stavu pošle e-mail na HL_TO (a „Spraveno“, když se to spraví).
 *
 * GET  api.php?action=run      kontrola (cron Endory každých 10 min z jejích IP, nebo přihlášený Admin = „Zkontrolovat teď“)
 * GET  api.php?action=status   přehled pro stránku (jen Admin)
 * GET  api.php?action=me / POST login / POST logout   přihlášení účtem Admin (stejné jako emaily.srma.cz)
 */
if (!defined('HLIDAC_TEST')) {
    if (!function_exists('str_contains')) {
        function str_contains(string $h, string $n): bool { return $n === '' || strpos($h, $n) !== false; }
    }
    define('OUT_LIB_ONLY', true);
    define('SRMA_CLIENTERR_LIB', true);
    require_once __DIR__ . '/../../public_html/api/db.php';
    require_once __DIR__ . '/../../public_html/api/outreach.php';
    require_once __DIR__ . '/../../public_html/api/clienterr.php';
    require_once __DIR__ . '/../../public_html/api/imap.php';
}
require_once __DIR__ . '/dalsi.php';

const HL_TO = 'info@mareksrajer.cz';
const HL_CRON_IPS = ['62.109.128.59', '62.109.150.10', '62.109.128.13']; // odkud Endora spouští cron (MyEndora → Cron)
const HL_STATES = ['ok' => 0, 'warn' => 1, 'bad' => 2];
/** Kontroly: id => [skupina, název, kolik špatných běhů za sebou před upozorněním] */
const HL_CHECKS = [
    'srma' => ['Weby', 'srma.cz', 2],
    'emaily' => ['Weby', 'emaily.srma.cz', 2],
    'planovac' => ['Weby', 'planovac.srma.cz', 2],
    'ssl' => ['Weby', 'Certifikáty HTTPS', 1],
    'domain' => ['Weby', 'Domény', 1],
    'cron' => ['Na pozadí', 'Denní cron', 1],
    'backup' => ['Na pozadí', 'Záloha databáze', 1],
    'bmail' => ['Na pozadí', 'Záloha mimo server (e-mail)', 1],
    'restore' => ['Na pozadí', 'Zkouška obnovy zálohy', 1],
    'space' => ['Na pozadí', 'Místo na hostingu', 1],
    'outreach' => ['Na pozadí', 'Rozesílka školám', 1],
    'planner' => ['Na pozadí', 'Plánovač příspěvků', 1],
    'queue' => ['Na pozadí', 'Fronta příspěvků', 1],
    'clienterr' => ['Aplikace', 'Chyby u uživatelů', 1],
    'mail' => ['Aplikace', 'Odesílání e-mailů', 1],
    'dmarc' => ['Aplikace', 'Doručování e-mailů (DMARC)', 1],
    'learning' => ['Aplikace', 'Registrace a učení', 1],
];

function hl_ready(PDO $db): void {
    $db->exec('CREATE TABLE IF NOT EXISTS hlidac_state (id VARCHAR(20) PRIMARY KEY, state VARCHAR(4) NOT NULL, note VARCHAR(255) NOT NULL DEFAULT "",
        since DATETIME NOT NULL, fails INT NOT NULL DEFAULT 0, alerted VARCHAR(4) NOT NULL DEFAULT "ok", updated DATETIME NOT NULL)');
    $db->exec('CREATE TABLE IF NOT EXISTS hlidac_hist (hour DATETIME NOT NULL, id VARCHAR(20) NOT NULL, state INT NOT NULL, PRIMARY KEY (hour, id))');
    $db->exec('CREATE TABLE IF NOT EXISTS hlidac_events (ev INTEGER PRIMARY KEY ' . (defined('HLIDAC_TEST') ? 'AUTOINCREMENT' : 'AUTO_INCREMENT') . ', ts DATETIME NOT NULL,
        id VARCHAR(20) NOT NULL, state VARCHAR(4) NOT NULL, note VARCHAR(255) NOT NULL DEFAULT "")');
}

/**
 * Zpracuje výsledky kontrol: uloží stav a hodinovou historii, zapíše události a vrátí, o čem poslat e-mail.
 * $results: id => [state, note]; vrací [['id','name','state','note','fixed'=>bool], …] k upozornění.
 */
function hl_evaluate(PDO $db, array $results, string $now): array {
    $alerts = [];
    $hour = substr($now, 0, 13) . ':00:00';
    $get = $db->prepare('SELECT * FROM hlidac_state WHERE id = ?');
    foreach ($results as $id => [$state, $note]) {
        if (!isset(HL_CHECKS[$id], HL_STATES[$state])) {
            continue;
        }
        $get->execute([$id]);
        $old = $get->fetch(PDO::FETCH_ASSOC) ?: null;
        $fails = $state === 'ok' ? 0 : (int)($old['fails'] ?? 0) + 1;
        $since = $old && $old['state'] === $state ? $old['since'] : $now;
        $alerted = $old['alerted'] ?? 'ok';
        // upozornit, až když špatný stav trvá dost běhů (weby: 2× po sobě, ať jeden výpadek sítě nebudí)
        if ($state !== 'ok' && $fails >= HL_CHECKS[$id][2] && HL_STATES[$state] > HL_STATES[$alerted]) {
            $alerts[] = ['id' => $id, 'name' => HL_CHECKS[$id][1], 'state' => $state, 'note' => $note, 'fixed' => false];
            $alerted = $state;
        } elseif ($state === 'ok' && $alerted !== 'ok') {
            $alerts[] = ['id' => $id, 'name' => HL_CHECKS[$id][1], 'state' => 'ok', 'note' => $note, 'fixed' => true];
            $alerted = 'ok';
        }
        if (!$old || $old['state'] !== $state) {
            $db->prepare('INSERT INTO hlidac_events (ts, id, state, note) VALUES (?, ?, ?, ?)')->execute([$now, $id, $state, mb_substr($note, 0, 255)]);
        }
        if ($old) {
            $db->prepare('UPDATE hlidac_state SET state = ?, note = ?, since = ?, fails = ?, alerted = ?, updated = ? WHERE id = ?')
                ->execute([$state, mb_substr($note, 0, 255), $since, $fails, $alerted, $now, $id]);
        } else {
            $db->prepare('INSERT INTO hlidac_state (id, state, note, since, fails, alerted, updated) VALUES (?, ?, ?, ?, ?, ?, ?)')
                ->execute([$id, $state, mb_substr($note, 0, 255), $since, $fails, $alerted, $now]);
        }
        // hodinová historie: nejhorší stav v hodině
        $h = $db->prepare('SELECT state FROM hlidac_hist WHERE hour = ? AND id = ?');
        $h->execute([$hour, $id]);
        $prev = $h->fetchColumn();
        if ($prev === false) {
            $db->prepare('INSERT INTO hlidac_hist (hour, id, state) VALUES (?, ?, ?)')->execute([$hour, $id, HL_STATES[$state]]);
        } elseif ((int)$prev < HL_STATES[$state]) {
            $db->prepare('UPDATE hlidac_hist SET state = ? WHERE hour = ? AND id = ?')->execute([HL_STATES[$state], $hour, $id]);
        }
    }
    $db->prepare('DELETE FROM hlidac_hist WHERE hour < ?')->execute([date('Y-m-d H:i:s', strtotime($now) - 8 * 86400)]);
    $db->prepare('DELETE FROM hlidac_events WHERE ts < ?')->execute([date('Y-m-d H:i:s', strtotime($now) - 180 * 86400)]);
    return $alerts;
}

/** E-mail o změnách: [předmět, HTML] */
function hl_mail_body(array $alerts, int $okCount): array {
    $bad = array_values(array_filter($alerts, fn($a) => !$a['fixed']));
    $fixed = array_values(array_filter($alerts, fn($a) => $a['fixed']));
    $esc = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
    if ($bad) {
        $subject = ($bad[0]['state'] === 'bad' ? '⚠ Hlídač: ' : 'Hlídač – pozor: ') . $bad[0]['name'] . ($bad[0]['state'] === 'bad' ? ' nefunguje' : '') . (count($bad) > 1 ? ' (+' . (count($bad) - 1) . ')' : '');
    } else {
        $subject = '✓ Hlídač: spraveno – ' . implode(', ', array_column($fixed, 'name'));
    }
    $rows = '';
    foreach (array_merge($bad, $fixed) as $a) {
        [$label, $bg, $fg] = $a['fixed'] ? ['SPRAVENO', '#DDF6E8', '#1A8A55'] : ($a['state'] === 'bad' ? ['NEFUNGUJE', '#CC3B3B', '#FFFFFF'] : ['POZOR', '#FFC93C', '#1A1D38']);
        $rows .= '<tr><td style="padding:10px 0;border-top:1px solid #F6EFE4"><span style="display:inline-block;font-size:11px;font-weight:bold;letter-spacing:.05em;background:' . $bg . ';color:' . $fg . ';border-radius:99px;padding:3px 10px">' . $label . '</span> '
            . '<b style="font-size:15px">' . $esc($a['name']) . '</b><br><span style="color:#6B7090;font-size:14px">' . $esc($a['note']) . '</span></td></tr>';
    }
    $html = '<div style="font-family:Arial,Helvetica,sans-serif;color:#262A4A;max-width:560px">'
        . '<h2 style="margin:0 0 8px">' . $esc($bad ? 'Něco nefunguje' : 'Spraveno') . '</h2>'
        . '<table style="width:100%;border-collapse:collapse">' . $rows . '</table>'
        . '<p style="font-size:14px">' . ($bad ? 'Až se to spraví, přijde ještě krátký e-mail „Spraveno“. Stejné upozornění znovu nepošlu, dokud porucha trvá.' : 'Vše je zase v pořádku.') . '</p>'
        . '<p><a href="https://provoz.srma.cz/" style="display:inline-block;background:#FFC93C;color:#1A1D38;font-weight:bold;text-decoration:none;border-radius:12px;padding:10px 18px">Otevřít hlídač</a></p>'
        . '<p style="color:#6B7090;font-size:12px">Automatická zpráva z provoz.srma.cz · v pořádku je ' . $okCount . ' z ' . count(HL_CHECKS) . ' kontrol</p></div>';
    return [$subject, $html];
}

// ---------------------------------------------------------------------------
// Jednotlivé kontroly (na serveru)
// ---------------------------------------------------------------------------
function hl_http(string $url, int $timeout = 12): array {
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => true, CURLOPT_MAXREDIRS => 3, CURLOPT_TIMEOUT => $timeout,
        CURLOPT_USERAGENT => 'SrmaLingua-hlidac/1.0', CURLOPT_HTTPHEADER => ['Cache-Control: no-cache']]);
    $t = microtime(true);
    $body = (string)curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err = curl_error($ch);
    curl_close($ch);
    return [$code, round(microtime(true) - $t, 1), $body, $err];
}

function hl_web(string $url, string $must = ''): array {
    [$code, $s, $body, $err] = hl_http($url);
    if ($code !== 200) {
        return ['bad', $code ? 'server vrátil chybu ' . $code : 'neodpovídá (' . ($err ?: 'bez odpovědi') . ')'];
    }
    if ($must !== '' && strpos($body, $must) === false) {
        return ['bad', 'stránka se načetla, ale chybí v ní ' . $must];
    }
    return [$s > 5 ? 'warn' : 'ok', 'odpověď ' . str_replace('.', ',', (string)$s) . ' s' . ($s > 5 ? ' – pomalé' : '')];
}

function hl_check_srma(): array {
    $r = hl_web('https://www.srma.cz/', 'boot.js');
    if ($r[0] === 'bad') {
        return $r;
    }
    // aplikace samotná (app.js s verzí z boot.js)
    [$code, , $boot] = hl_http('https://www.srma.cz/boot.js');
    if ($code !== 200 || !preg_match('#app\.js\?v=([A-Za-z0-9]+)#', $boot, $m)) {
        return ['bad', 'boot.js se nenačetl'];
    }
    [$code, , $app] = hl_http('https://www.srma.cz/app.js?v=' . $m[1], 20);
    if ($code !== 200 || strlen($app) < 100000) {
        return ['bad', 'aplikace (app.js) se nenačetla'];
    }
    return [$r[0], $r[1] . ' · aplikace se načetla'];
}

function hl_check_ssl(): array {
    $worst = ['ok', ''];
    $min = null;
    foreach (['www.srma.cz', 'emaily.srma.cz', 'planovac.srma.cz', 'provoz.srma.cz'] as $host) {
        $ctx = stream_context_create(['ssl' => ['capture_peer_cert' => true, 'SNI_enabled' => true, 'peer_name' => $host]]);
        $fp = @stream_socket_client('ssl://' . $host . ':443', $en, $es, 10, STREAM_CLIENT_CONNECT, $ctx);
        if (!$fp) {
            return ['bad', $host . ': certifikát nejde ověřit (' . $es . ')'];
        }
        $cert = openssl_x509_parse(stream_context_get_params($fp)['options']['ssl']['peer_certificate']);
        fclose($fp);
        $days = (int)floor(((int)$cert['validTo_time_t'] - time()) / 86400);
        if ($min === null || $days < $min[1]) {
            $min = [$host, $days];
        }
    }
    [$host, $days] = $min;
    // Let's Encrypt se obnovuje 30 dní předem – pod 21 dní už obnova nejspíš selhala
    $st = $days < 3 ? 'bad' : ($days < 21 ? 'warn' : 'ok');
    return [$st, $st === 'ok' ? 'všechny platí ještě aspoň ' . $days . ' dní' : $host . ': certifikát vyprší za ' . $days . ' dní (Endora ho má obnovit sama)'];
}

function hl_check_cron(PDO $db): array {
    $last = $db->query("SELECT MAX(created_at) FROM security_log WHERE event = 'cron_reminders'")->fetchColumn();
    if (!$last) {
        return ['bad', 'denní cron zatím nikdy neběžel'];
    }
    $h = (time() - strtotime((string)$last)) / 3600;
    return $h <= 26 ? ['ok', 'naposledy ' . date('j. n. H:i', strtotime((string)$last))] : ['bad', 'neběžel ' . floor($h) . ' h (naposledy ' . date('j. n. H:i', strtotime((string)$last)) . ')'];
}

function hl_check_backup(): array {
    $files = glob(__DIR__ . '/../../public_html/api/zalohy/*.sql.gz') ?: [];
    if (!$files) {
        return ['bad', 'na serveru není žádná záloha'];
    }
    usort($files, fn($a, $b) => filemtime($b) <=> filemtime($a));
    $h = (time() - filemtime($files[0])) / 3600;
    $size = round(filesize($files[0]) / 1048576, 1);
    return $h <= 26 ? ['ok', 'poslední ' . date('j. n. H:i', filemtime($files[0])) . ' · ' . str_replace('.', ',', (string)$size) . ' MB'] : ['bad', 'poslední záloha je ' . floor($h) . ' h stará'];
}

function hl_check_outreach(PDO $db): array {
    $s = out_state($db);
    if (!empty($s['paused'])) {
        return !empty($s['paused_reason']) ? ['bad', 'zastavila se sama: ' . mb_substr((string)$s['paused_reason'], 0, 150)] : ['warn', 'ručně pozastavená'];
    }
    if (out_paused_today()) {
        return ['ok', 'vánoční pauza'];
    }
    $sent = (int)$db->query('SELECT COUNT(*) FROM outreach_log WHERE status = "sent" AND send_day = CURDATE()')->fetchColumn();
    $done = count(out_schools()) - (int)$db->query('SELECT COUNT(*) FROM outreach_log')->fetchColumn() <= 0;
    $weekday = (int)date('N') <= 5;
    if ($weekday && (int)date('G') >= 12 && !$sent && !$done) {
        return ['bad', 'dnes po 12:00 ještě nic neodešlo'];
    }
    return ['ok', $done ? 'všechny školy osloveny' : ($weekday ? 'dnes odešlo ' . $sent : 'víkend – neodesílá se')];
}

/** Databáze plánovače (jeho config.php na serveru); null = nastavení chybí, výjimka = DB nejde otevřít */
function pv_planner_db(): ?PDO {
    $cfgFile = __DIR__ . '/../planovac/api/config.php';
    if (!is_file($cfgFile)) {
        return null;
    }
    $c = include $cfgFile;
    return new PDO(sprintf('mysql:host=%s;dbname=%s;charset=utf8mb4', $c['db']['host'], $c['db']['name']), $c['db']['user'], $c['db']['pass'],
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_TIMEOUT => 8]);
}

function hl_check_planner(): array {
    try {
        $pdo = pv_planner_db();
    } catch (Throwable $e) {
        return ['bad', 'databáze plánovače nejde otevřít'];
    }
    if (!$pdo) {
        return ['warn', 'nastavení plánovače nenalezeno'];
    }
    $err = (int)$pdo->query("SELECT COUNT(*) FROM post_targets WHERE status = 'error' AND updated_at >= UTC_TIMESTAMP() - INTERVAL 3 DAY")->fetchColumn();
    $late = (int)$pdo->query("SELECT COUNT(*) FROM scheduled_posts WHERE status IN ('scheduled', 'processing') AND publish_at < UTC_TIMESTAMP() - INTERVAL 2 HOUR")->fetchColumn();
    $done = (int)$pdo->query("SELECT COUNT(*) FROM post_targets WHERE status = 'published' AND published_at >= UTC_TIMESTAMP() - INTERVAL 1 DAY")->fetchColumn();
    if ($err) {
        return ['bad', $err . ' ' . ($err === 1 ? 'zveřejnění skončilo' : 'zveřejnění skončila') . ' chybou (posl. 3 dny)'];
    }
    if ($late) {
        return ['warn', $late . ' ' . ($late === 1 ? 'příspěvek je' : 'příspěvky jsou') . ' přes 2 h po čase zveřejnění'];
    }
    return ['ok', 'vše, co mělo vyjít, vyšlo · za 24 h zveřejněno ' . $done];
}

function hl_check_clienterr(PDO $db): array {
    srma_clienterr_ready($db);
    $n = (int)$db->query('SELECT COUNT(*) FROM client_errors WHERE created_at >= NOW() - INTERVAL 1 DAY')->fetchColumn();
    $top = $n ? (string)$db->query('SELECT msg FROM client_errors WHERE created_at >= NOW() - INTERVAL 1 DAY GROUP BY msg ORDER BY COUNT(*) DESC LIMIT 1')->fetchColumn() : '';
    $st = $n >= 100 ? 'bad' : ($n >= 20 ? 'warn' : 'ok');
    return [$st, $n . ' za 24 h' . ($top !== '' && $st !== 'ok' ? ' · nejčastější: ' . mb_substr($top, 0, 120) : ' (hranice 20)')];
}

function hl_check_mail(PDO $db): array {
    $n = (int)$db->query("SELECT COUNT(*) FROM security_log WHERE event = 'smtp_failed' AND created_at >= NOW() - INTERVAL 1 DAY")->fetchColumn();
    return $n ? ['warn', 'SMTP Seznamu selhalo ' . $n . '× za 24 h (posílá se náhradní cestou)'] : ['ok', 'žádná chyba odeslání za 24 h'];
}

/** Registrace a učení: nezvykle hodně registrací dnes (rekord nebo roboti), nebo týden bez dokončené lekce */
function hl_learning_state(int $regToday, float $regAvg, int $completes7): array {
    if ($regToday >= max(8, 3 * $regAvg)) {
        return ['warn', 'dnes ' . $regToday . ' registrací (běžně ' . round($regAvg, 1) . ' za den) – rekord, nebo roboti?'];
    }
    if ($completes7 === 0) {
        return ['warn', 'za 7 dní nikdo nedokončil lekci'];
    }
    return ['ok', 'dnes ' . $regToday . ' registrací · za 7 dní dokončeno ' . $completes7 . ' lekcí'];
}

function hl_check_learning(PDO $db): array {
    // data se zapisují v pražském čase (PHP date / srma_today), proto hranice dnů z PHP, ne CURDATE()
    $q = function (string $sql, array $a) use ($db) {
        $s = $db->prepare($sql);
        $s->execute($a);
        return (int)$s->fetchColumn();
    };
    $d0 = date('Y-m-d');
    $today = $q("SELECT COUNT(*) FROM users WHERE role <> 'Dítě' AND created_at >= ?", [$d0]);
    $prev = $q("SELECT COUNT(*) FROM users WHERE role <> 'Dítě' AND created_at >= ? AND created_at < ?", [date('Y-m-d', strtotime('-28 days')), $d0]);
    $done = $q('SELECT COALESCE(SUM(completes), 0) FROM lesson_stats WHERE day >= ?', [date('Y-m-d', strtotime('-7 days'))]);
    return hl_learning_state($today, $prev / 28, $done);
}

function hl_run(PDO $db): array {
    $safe = function (callable $f) {
        try {
            return $f();
        } catch (Throwable $e) {
            return ['bad', 'kontrola selhala: ' . mb_substr($e->getMessage(), 0, 150)];
        }
    };
    $results = [
        'srma' => $safe('hl_check_srma'),
        'emaily' => $safe(fn() => hl_web('https://emaily.srma.cz/')),
        'planovac' => $safe(fn() => hl_web('https://planovac.srma.cz/')),
        'ssl' => $safe('hl_check_ssl'),
        'domain' => $safe(fn() => hl_check_domain($db, time())),
        'cron' => $safe(fn() => hl_check_cron($db)),
        'backup' => $safe('hl_check_backup'),
        'bmail' => $safe(fn() => hl_check_bmail($db, time())),
        'restore' => $safe(fn() => hl_check_restore($db, time())),
        'space' => $safe(fn() => hl_check_space($db, time())),
        'outreach' => $safe(fn() => hl_check_outreach($db)),
        'planner' => $safe('hl_check_planner'),
        'queue' => $safe('hl_check_queue'),
        'clienterr' => $safe(fn() => hl_check_clienterr($db)),
        'mail' => $safe(fn() => hl_check_mail($db)),
        'dmarc' => $safe(fn() => hl_check_dmarc($db, time())),
        'learning' => $safe(fn() => hl_check_learning($db)),
    ];
    $alerts = hl_evaluate($db, $results, date('Y-m-d H:i:s'));
    if ($alerts) {
        $ok = count(array_filter($results, fn($r) => $r[0] === 'ok'));
        [$subject, $html] = hl_mail_body($alerts, $ok);
        $headers = implode("\r\n", ['MIME-Version: 1.0', 'From: =?UTF-8?B?' . base64_encode('Hlídač SrmaLingua') . '?= <noreply@srma.cz>',
            'Content-Type: text/html; charset=UTF-8', 'Content-Transfer-Encoding: base64']);
        srma_send_mail('noreply@srma.cz', HL_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', chunk_split(base64_encode($html)), $headers);
    }
    $db->prepare('REPLACE INTO app_content (name, value) VALUES (?, ?)')->execute(['hlidac_last_run', date('Y-m-d H:i:s')]);
    try {
        pv_weekly_send($db, time());
    } catch (Throwable $e) {
        error_log('Provoz weekly: ' . $e->getMessage()); // souhrn nesmí zastavit tipy a úklid
    }
    try {
        pv_tips_send($db, time());
    } catch (Throwable $e) {
        error_log('provoz tips: ' . $e->getMessage());
    }
    try {
        $db->exec('DELETE FROM user_sources WHERE created < CURDATE() - INTERVAL 92 DAY'); // zdroj registrace jen na 3 měsíce (Zásady)
    } catch (Throwable $e) {
        // tabulka vznikne s první registrací
    }
    return $results;
}


// ---------------------------------------------------------------------------
// Čísla, Učitelé a školy, Hlášení (záložky provoz.srma.cz)
// ---------------------------------------------------------------------------
const PV_FIRST_LESSONS = ['en-en1' => '🇬🇧 Angličtina', 'l1' => '🇩🇪 Němčina', 'es-es1' => '🇪🇸 Španělština'];
const PV_DANKE = 'danke@srma.cz';
/** Domény, podle kterých nejde poznat školu */
const PV_FREEMAIL = ['seznam.cz', 'email.cz', 'post.cz', 'centrum.cz', 'atlas.cz', 'volny.cz', 'tiscali.cz', 'gmail.com', 'googlemail.com', 'outlook.com', 'outlook.cz', 'hotmail.com', 'live.com', 'icloud.com', 'me.com', 'yahoo.com', 'proton.me', 'protonmail.com'];

/** Posledních $n týdnů (pondělí–neděle), od nejstaršího: [key 2026-W49, start Y-m-d, label 30. 11.] */
function pv_weeks(int $n, int $now): array {
    $mon = strtotime('monday this week', $now);
    $out = [];
    for ($i = $n - 1; $i >= 0; $i--) {
        $t = strtotime('-' . $i . ' weeks', $mon);
        $out[] = ['key' => date('o-\WW', $t), 'start' => date('Y-m-d', $t), 'label' => date('j. n.', $t)];
    }
    return $out;
}

/** Stav učitele a co mu chybí. $classes: [name, created, members, last_week (2026-W48 | null)] */
function pv_teacher_state(bool $pending, bool $approved, ?string $approvedAt, array $classes, int $now): array {
    $todo = [];
    $days = fn(?string $d) => $d ? (int)floor(($now - strtotime($d)) / 86400) : 0;
    $recent = [date('o-\WW', $now), date('o-\WW', strtotime('-1 week', $now))];
    if ($pending && !$approved) {
        return ['state' => 'request', 'todo' => ['Čeká na schválení žádost o učitelský účet.']];
    }
    if (!$classes) {
        if ($days($approvedAt) >= 3) {
            $todo[] = 'Učitelský účet má ' . $days($approvedAt) . ' dní, třídu zatím nezaložil(a).';
        }
        return ['state' => 'noclass', 'todo' => $todo];
    }
    $using = false;
    foreach ($classes as $c) {
        if ((int)$c['members'] === 0) {
            if ($days($c['created']) >= 3) {
                $todo[] = 'Třída „' . $c['name'] . '“ je ' . $days($c['created']) . ' dní prázdná.';
            }
        } elseif ($c['last_week'] !== null && in_array($c['last_week'], $recent, true)) {
            $using = true;
        } elseif ($days($c['created']) >= 7) {
            $todo[] = 'Ve třídě „' . $c['name'] . '“ se přes 14 dní neučilo.';
        }
    }
    return ['state' => $using ? 'using' : 'idle', 'todo' => $todo];
}

/** Stav hlášení: uložený stav z Provozu, u chyb se vyřešená znovu otevře, když se znovu objevila */
function pv_issue_state(?array $stored, ?string $lastSeen = null): string {
    if (!$stored) {
        return 'new';
    }
    if ($stored['state'] === 'done' && $lastSeen !== null && strtotime($lastSeen) > strtotime($stored['updated'])) {
        return 'new';
    }
    return $stored['state'];
}

function pv_ready(PDO $db): void {
    $db->exec('CREATE TABLE IF NOT EXISTS provoz_issues (k VARCHAR(100) PRIMARY KEY, state VARCHAR(5) NOT NULL, updated DATETIME NOT NULL)');
}

function pv_numbers(PDO $db, string $period): array {
    $now = time();
    $weeks = pv_weeks(12, $now);
    $from = $period === 'week' ? $weeks[11]['start'] : ($period === 'all' ? '2000-01-01' : $weeks[0]['start']);
    $idx = array_flip(array_column($weeks, 'key'));
    $series = array_map(fn($w) => ['label' => $w['label'], 'users' => 0, 'active' => 0, 'visits' => 0], $weeks);
    $st = $db->prepare("SELECT created_at FROM users WHERE role <> 'Dítě' AND created_at >= ?");
    $st->execute([$weeks[0]['start']]);
    foreach ($st->fetchAll(PDO::FETCH_COLUMN) as $d) {
        $k = date('o-\WW', strtotime($d));
        if (isset($idx[$k])) {
            $series[$idx[$k]]['users']++;
        }
    }
    foreach ($db->query('SELECT week_key, COUNT(DISTINCT user_id) n FROM weekly_activity GROUP BY week_key')->fetchAll(PDO::FETCH_ASSOC) as $r) {
        if (isset($idx[$r['week_key']])) {
            $series[$idx[$r['week_key']]]['active'] = (int)$r['n'];
        }
    }
    $st = $db->prepare('SELECT day, visits FROM visit_stats WHERE day >= ?');
    $st->execute([$weeks[0]['start']]);
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $k = date('o-\WW', strtotime($r['day']));
        if (isset($idx[$k])) {
            $series[$idx[$k]]['visits'] += (int)$r['visits'];
        }
    }
    // po dnech: posledních 30 dní (učení po dnech neukládáme, proto dokončené lekce)
    $dayIdx = [];
    $daily = [];
    for ($i = 29; $i >= 0; $i--) {
        $d = date('Y-m-d', strtotime('-' . $i . ' days', $now));
        $dayIdx[$d] = count($daily);
        $daily[] = ['label' => date('j. n.', strtotime($d)), 'users' => 0, 'completes' => 0, 'visits' => 0];
    }
    $d0 = array_key_first($dayIdx);
    $s = $db->prepare("SELECT DATE(created_at) d, COUNT(*) n FROM users WHERE role <> 'Dítě' AND created_at >= ? GROUP BY DATE(created_at)");
    $s->execute([$d0]);
    foreach ($s->fetchAll(PDO::FETCH_ASSOC) as $r) {
        if (isset($dayIdx[$r['d']])) {
            $daily[$dayIdx[$r['d']]]['users'] = (int)$r['n'];
        }
    }
    foreach ([['visit_stats', 'visits', 'visits'], ['lesson_stats', 'completes', 'completes']] as [$tbl, $col, $key]) {
        $s = $db->prepare("SELECT day, SUM($col) n FROM $tbl WHERE day >= ? GROUP BY day");
        $s->execute([$d0]);
        foreach ($s->fetchAll(PDO::FETCH_ASSOC) as $r) {
            if (isset($dayIdx[$r['day']])) {
                $daily[$dayIdx[$r['day']]][$key] = (int)$r['n'];
            }
        }
    }
    $one = function (string $sql, array $args = []) use ($db) {
        $s = $db->prepare($sql);
        $s->execute($args);
        return (int)$s->fetchColumn();
    };
    $fromKey = date('o-\WW', strtotime($from));
    $funnel = [];
    $s = $db->prepare('SELECT event, SUM(hits) FROM funnel_stats WHERE day >= ? GROUP BY event');
    $s->execute([$from]);
    foreach ($s->fetchAll(PDO::FETCH_NUM) as [$e, $n]) {
        $funnel[$e] = (int)$n;
    }
    $lessons = [];
    $s = $db->prepare('SELECT lesson, SUM(starts), SUM(completes) FROM lesson_stats WHERE day >= ? AND lesson IN (' . implode(',', array_fill(0, count(PV_FIRST_LESSONS), '?')) . ') GROUP BY lesson');
    $s->execute(array_merge([$from], array_keys(PV_FIRST_LESSONS)));
    $ls = [];
    foreach ($s->fetchAll(PDO::FETCH_NUM) as [$l, $a, $c]) {
        $ls[$l] = [(int)$a, (int)$c];
    }
    foreach (PV_FIRST_LESSONS as $id => $name) {
        $lessons[] = ['name' => $name, 'starts' => $ls[$id][0] ?? 0, 'completes' => $ls[$id][1] ?? 0];
    }
    $out = $db->query("SELECT SUM(sent_at IS NOT NULL), SUM(clicked_at IS NOT NULL), SUM(replied_at IS NOT NULL AND status <> 'bounce') FROM outreach_log")->fetch(PDO::FETCH_NUM);
    return [
        'period' => $period,
        'weeks' => $series,
        'daily' => $daily,
        'kpi' => [
            'users' => $one("SELECT COUNT(*) FROM users WHERE role <> 'Dítě' AND created_at >= ?", [$from]),
            'kids' => $one("SELECT COUNT(*) FROM users WHERE role = 'Dítě' AND created_at >= ?", [$from]),
            'active' => $one('SELECT COUNT(DISTINCT user_id) FROM weekly_activity WHERE week_key >= ?', [$fromKey]),
            'visits' => $one('SELECT COALESCE(SUM(visits), 0) FROM visit_stats WHERE day >= ?', [$from]),
            // bez testovacích účtů (učitel i žáci)
            'classes' => $one('SELECT COUNT(DISTINCT m.class_id) FROM school_members m JOIN school_classes c ON c.id = m.class_id WHERE c.teacher_id NOT IN (SELECT user_id FROM test_accounts) AND m.user_id NOT IN (SELECT user_id FROM test_accounts)'),
            'teachers' => $one('SELECT COUNT(DISTINCT c.teacher_id) FROM school_classes c JOIN school_members m ON m.class_id = c.id WHERE c.teacher_id NOT IN (SELECT user_id FROM test_accounts) AND m.user_id NOT IN (SELECT user_id FROM test_accounts)'),
            'students' => $one('SELECT COUNT(DISTINCT m.user_id) FROM school_members m JOIN school_classes c ON c.id = m.class_id WHERE c.teacher_id NOT IN (SELECT user_id FROM test_accounts) AND m.user_id NOT IN (SELECT user_id FROM test_accounts)'),
        ],
        'funnel' => $funnel,
        'lessons' => $lessons,
        'outreach' => ['sent' => (int)$out[0], 'clicked' => (int)$out[1], 'replied' => (int)$out[2], 'schools' => count(out_schools()), 'registered' => $funnel['reg_ok_skola'] ?? 0],
    ];
}

function pv_teachers(PDO $db): array {
    $now = time();
    $users = [];
    foreach ($db->query("SELECT id, username, email, role, created_at FROM users WHERE (role = 'Učitel' OR id IN (SELECT user_id FROM teacher_requests) OR id IN (SELECT teacher_id FROM school_classes)) AND role <> 'Admin' AND id NOT IN (SELECT user_id FROM test_accounts)")->fetchAll(PDO::FETCH_ASSOC) as $u) {
        $users[(int)$u['id']] = $u + ['pending' => false, 'approved_at' => null, 'school_text' => '', 'classes' => []];
    }
    foreach ($db->query('SELECT user_id, school, status, created_at, decided_at FROM teacher_requests ORDER BY id')->fetchAll(PDO::FETCH_ASSOC) as $r) {
        if (!isset($users[(int)$r['user_id']])) {
            continue;
        }
        $u = &$users[(int)$r['user_id']];
        $u['school_text'] = (string)$r['school'];
        $u['requested_at'] = $r['created_at'];
        if ($r['status'] === 'pending') {
            $u['pending'] = true;
        } elseif ($r['status'] === 'approved') {
            $u['approved_at'] = $r['decided_at'] ?: $r['created_at'];
        }
        unset($u);
    }
    $last = [];
    foreach ($db->query('SELECT m.class_id, MAX(w.week_key) wk FROM school_members m JOIN weekly_activity w ON w.user_id = m.user_id WHERE m.user_id NOT IN (SELECT user_id FROM test_accounts) GROUP BY m.class_id')->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $last[(int)$r['class_id']] = $r['wk'];
    }
    foreach ($db->query('SELECT c.id, c.teacher_id, c.name, c.course, c.created, COUNT(m.user_id) members FROM school_classes c LEFT JOIN school_members m ON m.class_id = c.id AND m.user_id NOT IN (SELECT user_id FROM test_accounts) GROUP BY c.id, c.teacher_id, c.name, c.course, c.created')->fetchAll(PDO::FETCH_ASSOC) as $c) {
        if (isset($users[(int)$c['teacher_id']])) {
            $users[(int)$c['teacher_id']]['classes'][] = ['name' => $c['name'], 'course' => $c['course'], 'created' => $c['created'], 'members' => (int)$c['members'], 'last_week' => $last[(int)$c['id']] ?? null];
        }
    }
    $games = [];
    $s = $db->prepare('SELECT owner_id, COUNT(*) FROM quiz_games WHERE created_at >= ? GROUP BY owner_id');
    $s->execute([date('Y-m-d H:i:s', $now - 30 * 86400)]);
    foreach ($s->fetchAll(PDO::FETCH_NUM) as [$o, $n]) {
        $games[(int)$o] = (int)$n;
    }
    // škola podle domény e-mailu (jen u školních adres) + kdy jsme ji oslovili
    $sent = [];
    foreach ($db->query('SELECT school_id, sent_at FROM outreach_log WHERE sent_at IS NOT NULL')->fetchAll(PDO::FETCH_NUM) as [$sid, $at]) {
        $sent[(string)$sid] = $at;
    }
    $byDomain = [];
    foreach (out_schools() as $sc) {
        $d = strtolower((string)substr(strrchr((string)$sc['email'], '@') ?: '', 1));
        if ($d !== '' && !in_array($d, PV_FREEMAIL, true) && !isset($byDomain[$d])) {
            $byDomain[$d] = ['name' => (string)($sc['nazev'] ?? ''), 'sent' => $sent[(string)$sc['id']] ?? null];
        }
    }
    $list = [];
    $todo = [];
    foreach ($users as $id => $u) {
        $approved = $u['role'] !== 'Uživatel'; // Učitel, nebo tým (Admin…) s vlastní třídou
        if (!$u['pending'] && !$approved && !$u['classes']) {
            continue; // zamítnutá žádost
        }
        $st = pv_teacher_state($u['pending'], $approved, $u['approved_at'] ?? $u['created_at'], $u['classes'], $now);
        $d = strtolower((string)substr(strrchr((string)$u['email'], '@') ?: '', 1));
        $school = $byDomain[$d] ?? null;
        $row = [
            'id' => $id, 'name' => $u['username'], 'email' => $u['email'],
            'school' => $school['name'] ?? $u['school_text'], 'outreach' => $school['sent'] ?? null,
            'since' => $u['approved_at'] ?? ($u['requested_at'] ?? $u['created_at']),
            'classes' => count($u['classes']), 'students' => array_sum(array_column($u['classes'], 'members')),
            'last_week' => $u['classes'] ? max(array_map(fn($c) => (string)$c['last_week'], $u['classes'])) ?: null : null,
            'games' => $games[$id] ?? 0, 'state' => $st['state'],
        ];
        $list[] = $row;
        foreach ($st['todo'] as $t) {
            $todo[] = ['id' => $id, 'name' => $u['username'], 'email' => $u['email'], 'school' => $row['school'], 'text' => $t, 'request' => $st['state'] === 'request'];
        }
    }
    $order = ['request' => 0, 'noclass' => 1, 'idle' => 2, 'using' => 3];
    usort($list, fn($a, $b) => [$order[$a['state']], $b['since']] <=> [$order[$b['state']], $a['since']]);
    $notes = pv_notes($db);
    foreach ($list as &$row) {
        $row['note'] = $notes[$row['id']]['note'] ?? '';
    }
    unset($row);
    return ['teachers' => $list, 'todo' => $todo, 'week' => date('o-\WW', $now)];
}

function pv_issues(PDO $db, bool $withMail): array {
    pv_ready($db);
    srma_clienterr_ready($db);
    $stored = [];
    foreach ($db->query('SELECT k, state, updated FROM provoz_issues')->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $stored[$r['k']] = $r;
    }
    $items = [];
    foreach ($db->query('SELECT id, reporter_name, reporter_email, category, description, status, created_at FROM bug_reports ORDER BY id DESC LIMIT 200')->fetchAll(PDO::FETCH_ASSOC) as $b) {
        $k = 'bug:' . $b['id'];
        $state = in_array($b['status'], ['Vyřešeno', 'Zamítnuto'], true) ? 'done' : pv_issue_state($stored[$k] ?? null);
        $items[] = ['k' => $k, 'src' => 'app', 'title' => mb_substr(trim((string)$b['description']), 0, 160),
            'meta' => 'Hlášení z aplikace · ' . ($b['category'] ?: 'bez kategorie') . ($b['reporter_name'] ? ' · ' . $b['reporter_name'] : ''),
            'at' => $b['created_at'], 'state' => $state, 'reply' => (bool)filter_var((string)$b['reporter_email'], FILTER_VALIDATE_EMAIL),
            'text' => mb_strlen(trim((string)$b['description'])) > 160 ? trim((string)$b['description']) : null];
    }
    foreach ($db->query('SELECT msg, COUNT(*) n, MAX(created_at) last, MAX(src) src FROM client_errors WHERE created_at >= NOW() - INTERVAL 14 DAY GROUP BY msg ORDER BY last DESC LIMIT 100')->fetchAll(PDO::FETCH_ASSOC) as $e) {
        $k = 'err:' . md5((string)$e['msg']);
        $items[] = ['k' => $k, 'src' => 'err', 'title' => mb_substr((string)$e['msg'], 0, 160),
            'meta' => 'Chyba u uživatelů · ' . $e['n'] . '× za 14 dní' . ($e['src'] ? ' · ' . mb_substr((string)$e['src'], 0, 60) : ''),
            'at' => $e['last'], 'state' => pv_issue_state($stored[$k] ?? null, $e['last'])];
    }
    $mailErr = null;
    if ($withMail) {
        if ((string)(srma_mail_config()[PV_DANKE] ?? '') === '') {
            $mailErr = 'Schránka danke@srma.cz zatím není připojená (chybí heslo v mail-config.php).';
        } else {
            try {
                $imap = new EmImap(PV_DANKE);
                foreach ($imap->recent('INBOX', 30) as $m) {
                    $from = out_hdr($m['hdr'], 'From');
                    $subj = out_hdr($m['hdr'], 'Subject');
                    // DMARC hlášení, kopie z naší aplikace (@srma.cz) a hromadné / automatické zprávy sem nepatří
                    if (preg_match('/dmarc|mailer-daemon|postmaster|no-?reply|@srma\.cz/i', $from) || preg_match('/^Report domain|DMARC/i', $subj)
                        || out_hdr($m['hdr'], 'List-Unsubscribe') !== '' || preg_match('/^auto-/i', out_hdr($m['hdr'], 'Auto-Submitted'))
                        || preg_match('/bulk|list|junk/i', out_hdr($m['hdr'], 'Precedence'))) {
                        continue;
                    }
                    $k = 'mail:' . md5(trim(out_hdr($m['hdr'], 'Message-ID')) ?: (string)$m['uid']);
                    $items[] = ['k' => $k, 'src' => 'mail', 'title' => $subj !== '' ? $subj : '(bez předmětu)',
                        'meta' => 'E-mail na danke@srma.cz · ' . $from, 'text' => mb_substr(out_plain($m['hdr'], $m['text']), 0, 400),
                        'at' => ($t = strtotime(out_hdr($m['hdr'], 'Date'))) ? date('Y-m-d H:i:s', $t) : null,
                        'state' => pv_issue_state($stored[$k] ?? null), 'reply' => true];
                }
                $imap->close();
            } catch (Throwable $e) {
                $mailErr = 'Schránka danke@srma.cz: ' . $e->getMessage();
            }
        }
    }
    usort($items, fn($a, $b) => strcmp((string)$b['at'], (string)$a['at']));
    return ['items' => $items, 'mail_error' => $mailErr];
}


// ---------------------------------------------------------------------------
// Pondělní souhrn, Kde lidé odpadají, kvízy, Sítě, poznámky, odpovědi
// ---------------------------------------------------------------------------
/** Text pondělního souhrnu (čistá funkce kvůli testu). $d: week label, users, kids, active, visits, completes, starts, reg_skola, issues, todo[] */
function pv_weekly_mail(array $d): array {
    $e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
    $row = fn($label, $val) => '<tr><td style="padding:6px 16px 6px 0;color:#6B7090">' . $e($label) . '</td><td style="padding:6px 0;font-weight:bold;font-size:18px">' . $e($val) . '</td></tr>';
    $html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#262A4A;max-width:560px">'
        . '<h2 style="margin:0 0 4px">Týden ' . $e($d['week']) . '</h2><p style="margin:0 0 14px;color:#6B7090">Souhrn z provoz.srma.cz</p><table cellpadding="0" cellspacing="0">'
        . $row('Noví uživatelé', $d['users'] . ($d['kids'] ? ' (+ ' . $d['kids'] . ' dětských profilů)' : ''))
        . $row('Učili se', $d['active'])
        . $row('Návštěvy', $d['visits'])
        . $row('Dokončené 1. lekce', $d['completes'] . ' z ' . $d['starts'] . ' spuštění')
        . $row('Registrace z e-mailu školám', $d['reg_skola'])
        . $row('Nová hlášení', $d['issues'])
        . '</table>';
    if ($d['todo']) {
        $html .= '<h3 style="margin:18px 0 6px">Komu se ozvat</h3><ul style="margin:0;padding-left:18px">';
        foreach ($d['todo'] as $t) {
            $html .= '<li>' . $e($t) . '</li>';
        }
        $html .= '</ul>';
    }
    $html .= '<p style="margin:20px 0"><a href="https://provoz.srma.cz/#cisla" style="display:inline-block;background:#FFC93C;color:#1A1D38;font-weight:bold;text-decoration:none;border-radius:12px;padding:10px 18px">Otevřít Provoz</a></p></div>';
    return ['Týden ' . $d['week'] . ': ' . $d['users'] . ' nových, ' . $d['active'] . ' se učilo', $html];
}

/** V pondělí od 7:00 jednou pošle souhrn minulého týdne na HL_TO (volá hl_run každých 10 min) */
function pv_weekly_send(PDO $db, int $now): void {
    if (date('N', $now) !== '1' || (int)date('G', $now) < 7) {
        return;
    }
    $mon = strtotime('monday last week', $now);
    $key = date('o-\WW', $mon);
    if ((string)$db->query("SELECT value FROM app_content WHERE name = 'provoz_weekly'")->fetchColumn() === $key) {
        return;
    }
    $from = date('Y-m-d', $mon);
    $to = date('Y-m-d', strtotime('+7 days', $mon));
    $one = function (string $sql, array $a) use ($db) {
        $s = $db->prepare($sql);
        $s->execute($a);
        return (int)$s->fetchColumn();
    };
    $ls = $db->prepare('SELECT COALESCE(SUM(starts), 0), COALESCE(SUM(completes), 0) FROM lesson_stats WHERE day >= ? AND day < ? AND lesson IN (' . implode(',', array_fill(0, count(PV_FIRST_LESSONS), '?')) . ')');
    $ls->execute(array_merge([$from, $to], array_keys(PV_FIRST_LESSONS)));
    [$starts, $completes] = array_map('intval', $ls->fetch(PDO::FETCH_NUM));
    $issues = count(array_filter(pv_issues($db, false)['items'], fn($i) => $i['state'] === 'new'));
    [$subject, $html] = pv_weekly_mail([
        'week' => date('j. n.', $mon) . '–' . date('j. n.', strtotime('+6 days', $mon)),
        'users' => $one("SELECT COUNT(*) FROM users WHERE role <> 'Dítě' AND created_at >= ? AND created_at < ?", [$from, $to]),
        'kids' => $one("SELECT COUNT(*) FROM users WHERE role = 'Dítě' AND created_at >= ? AND created_at < ?", [$from, $to]),
        'active' => $one('SELECT COUNT(DISTINCT user_id) FROM weekly_activity WHERE week_key = ?', [$key]),
        'visits' => $one('SELECT COALESCE(SUM(visits), 0) FROM visit_stats WHERE day >= ? AND day < ?', [$from, $to]),
        'starts' => $starts, 'completes' => $completes,
        'reg_skola' => $one("SELECT COALESCE(SUM(hits), 0) FROM funnel_stats WHERE event = 'reg_ok_skola' AND day >= ? AND day < ?", [$from, $to]),
        'issues' => $issues,
        'todo' => array_map(fn($x) => $x['name'] . ($x['school'] ? ' (' . $x['school'] . ')' : '') . ': ' . $x['text'], pv_teachers($db)['todo']),
    ]);
    $headers = implode("\r\n", ['MIME-Version: 1.0', 'From: =?UTF-8?B?' . base64_encode('Provoz SrmaLingua') . '?= <noreply@srma.cz>',
        'Content-Type: text/html; charset=UTF-8', 'Content-Transfer-Encoding: base64']);
    // odesláno = až po úspěchu (při chybě to zkusí další běh za 10 minut; běhy se nepřekrývají díky zámku)
    if (srma_send_mail('noreply@srma.cz', HL_TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', chunk_split(base64_encode($html)), $headers)) {
        $db->prepare('REPLACE INTO app_content (name, value) VALUES (?, ?)')->execute(['provoz_weekly', $key]);
    }
}

/** Kde lidé lekci opouštějí: $steps = [krok => kolik lidí k němu došlo] (0 = došla srdíčka). Vrací největší propad mezi větami. */
function pv_drop(int $starts, array $steps): array {
    $prev = $starts;
    $worst = ['step' => null, 'lost' => 0];
    for ($i = 1; $i <= 10; $i++) {
        if (!isset($steps[$i])) {
            continue;
        }
        $lost = $prev - $steps[$i];
        if ($lost > $worst['lost']) {
            $worst = ['step' => $i, 'lost' => $lost];
        }
        $prev = $steps[$i];
    }
    return $worst;
}

function pv_dropoff(PDO $db, string $from): array {
    $titles = json_decode((string)@file_get_contents(__DIR__ . '/../../public_html/api/lekce.json'), true) ?: [];
    $st = $db->prepare('SELECT lesson, SUM(starts) s, SUM(completes) c FROM lesson_stats WHERE day >= ? GROUP BY lesson HAVING SUM(starts) >= 3');
    $st->execute([$from]);
    $rows = $st->fetchAll(PDO::FETCH_ASSOC);
    $sp = $db->prepare('SELECT lesson, step, SUM(hits) h FROM lesson_steps WHERE day >= ? GROUP BY lesson, step');
    $sp->execute([$from]);
    $steps = [];
    foreach ($sp->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $steps[$r['lesson']][(int)$r['step']] = (int)$r['h'];
    }
    $out = [];
    foreach ($rows as $r) {
        $id = (string)$r['lesson'];
        $info = $titles[$id] ?? null;
        $w = pv_drop((int)$r['s'], $steps[$id] ?? []);
        $lang = preg_match('/^([a-z]{2})-/', $id, $m) ? $m[1] : 'de';
        $out[] = [
            'id' => $id, 'lang' => $lang, 'title' => $info ? $info['level'] . ' · ' . $info['t'] : $id,
            'starts' => (int)$r['s'], 'completes' => (int)$r['c'], 'hearts' => $steps[$id][0] ?? 0,
            'step' => $w['step'], 'lost' => $w['lost'],
            'sentence' => $w['step'] && $info ? ($info['s'][$w['step'] - 1] ?? '') : '',
        ];
    }
    usort($out, fn($a, $b) => ($a['completes'] / max(1, $a['starts'])) <=> ($b['completes'] / max(1, $b['starts'])) ?: $b['starts'] <=> $a['starts']);
    return array_slice($out, 0, 15);
}

/** Kvízy za 30 dní: hry, hráči, úspěšnost, nejtěžší otázka */
function pv_quizzes(PDO $db): array {
    $since = date('Y-m-d H:i:s', time() - 30 * 86400);
    $st = $db->prepare("SELECT g.id, g.title, g.questions, g.mode, g.created_at, u.username
        FROM quiz_games g LEFT JOIN users u ON u.id = g.owner_id
        WHERE g.created_at >= ? AND g.owner_id NOT IN (SELECT user_id FROM test_accounts) ORDER BY g.id DESC LIMIT 100");
    $st->execute([$since]);
    $games = $st->fetchAll(PDO::FETCH_ASSOC);
    if (!$games) {
        return [];
    }
    $ids = array_map(fn($g) => (int)$g['id'], $games);
    $in = implode(',', $ids);
    $players = [];
    foreach ($db->query("SELECT game_id, COUNT(*) n FROM quiz_players WHERE game_id IN ($in) GROUP BY game_id")->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $players[(int)$r['game_id']] = (int)$r['n'];
    }
    $ans = [];
    foreach ($db->query("SELECT game_id, q, COUNT(*) n, SUM(ok) ok FROM quiz_answers WHERE game_id IN ($in) GROUP BY game_id, q")->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $ans[(int)$r['game_id']][(int)$r['q']] = [(int)$r['n'], (int)$r['ok']];
    }
    $by = [];
    foreach ($games as $g) {
        $k = mb_strtolower(trim((string)$g['title'])) . '|' . $g['username'];
        $qs = json_decode((string)$g['questions'], true) ?: [];
        $b = &$by[$k];
        $b['title'] = (string)$g['title'];
        $b['teacher'] = (string)($g['username'] ?? '');
        $b['games'] = ($b['games'] ?? 0) + 1;
        $b['live'] = ($b['live'] ?? 0) + ($g['mode'] === 'live' ? 1 : 0);
        $b['players'] = ($b['players'] ?? 0) + ($players[(int)$g['id']] ?? 0);
        $b['last'] = max((string)($b['last'] ?? ''), (string)$g['created_at']);
        foreach ($ans[(int)$g['id']] ?? [] as $q => [$n, $ok]) {
            $b['n'] = ($b['n'] ?? 0) + $n;
            $b['ok'] = ($b['ok'] ?? 0) + $ok;
            $text = (string)($qs[$q]['p'] ?? ('otázka ' . ($q + 1)));
            $b['q'][$text] = [($b['q'][$text][0] ?? 0) + $n, ($b['q'][$text][1] ?? 0) + $ok];
        }
        unset($b);
    }
    $out = [];
    foreach ($by as $b) {
        $hard = null;
        foreach ($b['q'] ?? [] as $text => [$n, $ok]) {
            if ($n >= 3 && ($hard === null || $ok / $n < $hard['rate'])) {
                $hard = ['text' => $text, 'rate' => $ok / $n];
            }
        }
        $out[] = ['title' => $b['title'], 'teacher' => $b['teacher'], 'games' => $b['games'], 'live' => $b['live'], 'players' => $b['players'], 'last' => $b['last'],
            'success' => !empty($b['n']) ? round($b['ok'] / $b['n'] * 100) : null,
            'hardest' => $hard ? $hard['text'] : null, 'hardest_rate' => $hard ? round($hard['rate'] * 100) : null];
    }
    usort($out, fn($a, $b) => $b['players'] <=> $a['players']);
    return $out;
}

/** Sítě z databáze plánovače: co vyšlo za 7 dní (se zhlédnutími z YouTube), co je naplánované na 14 dní a dny bez příspěvku */
function pv_social(): array {
    $pdo = pv_planner_db();
    if (!$pdo) {
        return ['error' => 'Nastavení plánovače nenalezeno.', 'published' => [], 'planned' => [], 'days' => []];
    }
    $tz = new DateTimeZone('Europe/Prague');
    $local = fn($utc) => $utc ? (new DateTime($utc, new DateTimeZone('UTC')))->setTimezone($tz)->format('Y-m-d H:i') : null;
    $pub = $pdo->query("SELECT t.platform, t.title, t.remote_url, t.published_at, t.stats, p.caption, p.lang, p.kind
        FROM post_targets t JOIN scheduled_posts p ON p.id = t.post_id
        WHERE t.status = 'published' AND t.published_at >= UTC_TIMESTAMP() - INTERVAL 7 DAY ORDER BY t.published_at DESC LIMIT 60")->fetchAll(PDO::FETCH_ASSOC);
    $plan = $pdo->query("SELECT p.id, p.publish_at, p.lang, p.kind, p.caption, GROUP_CONCAT(t.platform ORDER BY t.platform) platforms
        FROM scheduled_posts p LEFT JOIN post_targets t ON t.post_id = p.id
        WHERE p.status IN ('scheduled', 'processing') AND p.publish_at >= UTC_TIMESTAMP() AND p.publish_at < UTC_TIMESTAMP() + INTERVAL 14 DAY
        GROUP BY p.id, p.publish_at, p.lang, p.kind, p.caption ORDER BY p.publish_at")->fetchAll(PDO::FETCH_ASSOC);
    $days = [];
    for ($i = 0; $i < 14; $i++) {
        $days[(new DateTime('today', $tz))->modify("+$i day")->format('Y-m-d')] = 0;
    }
    $planned = [];
    foreach ($plan as $p) {
        $at = $local($p['publish_at']);
        if (isset($days[substr($at, 0, 10)])) {
            $days[substr($at, 0, 10)]++;
        }
        $planned[] = ['at' => $at, 'lang' => $p['lang'], 'kind' => $p['kind'], 'platforms' => $p['platforms'] ? explode(',', $p['platforms']) : [],
            'title' => mb_substr(trim(strtok((string)$p['caption'], "\n")), 0, 100)];
    }
    $published = array_map(function ($r) use ($local) {
        $s = json_decode((string)$r['stats'], true) ?: [];
        return ['at' => $local($r['published_at']), 'platform' => $r['platform'], 'lang' => $r['lang'], 'url' => $r['remote_url'],
            'title' => mb_substr((string)($r['title'] ?: trim(strtok((string)$r['caption'], "\n"))), 0, 100), 'views' => isset($s['views']) ? (int)$s['views'] : null];
    }, $pub);
    // YouTube celkem: kanál (stahuje cron plánovače, stats_channels) + naše videa sledovaná plánovačem
    $channels = [];
    $set = [];
    foreach ($pdo->query("SELECT k, v FROM app_settings WHERE k LIKE 'yt\\_channel\\_%'")->fetchAll(PDO::FETCH_NUM) as [$k, $v]) {
        $set[$k] = json_decode((string)$v, true);
    }
    foreach ($set as $k => $c) {
        if (!preg_match('/^yt_channel_(\d+)$/', $k, $m) || !is_array($c)) {
            continue;
        }
        $hist = $set['yt_channel_hist_' . $m[1]] ?? [];
        $weekAgo = null;
        foreach ($hist as $day => $row) {
            if ($day <= gmdate('Y-m-d', time() - 7 * 86400)) {
                $weekAgo = $row; // nejnovější záznam starý aspoň 7 dní
            }
        }
        $channels[] = $c + ['at' => $local($c['at'] ?? null), 'week_subs' => $weekAgo ? $c['subscribers'] - $weekAgo[0] : null,
            'week_views' => $weekAgo ? $c['views'] - $weekAgo[1] : null, 'since' => $hist ? array_key_first($hist) : null];
    }
    $yt = $pdo->query("SELECT t.title, t.remote_url, t.published_at, t.stats, p.caption, p.lang FROM post_targets t JOIN scheduled_posts p ON p.id = t.post_id
        WHERE t.platform = 'youtube' AND t.status = 'published'")->fetchAll(PDO::FETCH_ASSOC);
    $sum = ['videos' => count($yt), 'views' => 0, 'likes' => 0, 'comments' => 0];
    $top = [];
    foreach ($yt as $r) {
        $s = json_decode((string)$r['stats'], true) ?: [];
        foreach (['views', 'likes', 'comments'] as $f) {
            $sum[$f] += (int)($s[$f] ?? 0);
        }
        if (isset($s['views'])) {
            $top[] = ['title' => mb_substr((string)($r['title'] ?: trim(strtok((string)$r['caption'], "\n"))), 0, 100), 'url' => $r['remote_url'],
                'at' => $local($r['published_at']), 'lang' => $r['lang'], 'views' => (int)$s['views'], 'likes' => (int)($s['likes'] ?? 0)];
        }
    }
    usort($top, fn($a, $b) => $b['views'] <=> $a['views']);
    return ['published' => $published, 'planned' => $planned, 'days' => $days, 'error' => null,
        'youtube' => ['channels' => $channels, 'ours' => $sum, 'top' => array_slice($top, 0, 5)]];
}

function pv_notes(PDO $db): array {
    $db->exec('CREATE TABLE IF NOT EXISTS provoz_notes (user_id INT PRIMARY KEY, note TEXT NOT NULL, updated DATETIME NOT NULL)');
    return $db->query('SELECT user_id, note, updated FROM provoz_notes')->fetchAll(PDO::FETCH_UNIQUE | PDO::FETCH_ASSOC);
}

/** Komu jde odpověď na hlášení: u hlášení z aplikace e-mail hlásitele, u e-mailu odesílatel (ze schránky danke@) */
function pv_reply_target(PDO $db, string $k): ?array {
    if (preg_match('/^bug:(\d+)$/', $k, $m)) {
        $s = $db->prepare('SELECT reporter_email, description FROM bug_reports WHERE id = ?');
        $s->execute([(int)$m[1]]);
        $r = $s->fetch(PDO::FETCH_ASSOC);
        return $r && filter_var($r['reporter_email'], FILTER_VALIDATE_EMAIL) ? ['to' => $r['reporter_email'], 'subject' => 'Vaše hlášení v SrmaLingua', 'msgid' => ''] : null;
    }
    if (str_starts_with($k, 'mail:')) {
        $imap = new EmImap(PV_DANKE);
        foreach ($imap->recent('INBOX', 30) as $m) {
            $mid = trim(out_hdr($m['hdr'], 'Message-ID'));
            if ('mail:' . md5($mid ?: (string)$m['uid']) === $k) {
                $from = out_hdr($m['hdr'], 'From');
                $to = mb_strtolower(preg_match('/<([^>]+)>/', $from, $fm) ? $fm[1] : trim($from));
                $subj = out_hdr($m['hdr'], 'Subject');
                $imap->close();
                return filter_var($to, FILTER_VALIDATE_EMAIL) ? ['to' => $to, 'subject' => (preg_match('/^re:/i', $subj) ? '' : 'Re: ') . $subj, 'msgid' => preg_replace('/[^A-Za-z0-9.@_\-+$=%]/', '', trim($mid, '<> '))] : null;
            }
        }
        $imap->close();
    }
    return null;
}

if (defined('HLIDAC_TEST')) {
    return;
}

header('X-Robots-Tag: noindex, nofollow');
$db = srma_db();
hl_ready($db);
$action = (string)($_GET['action'] ?? '');
$u = srma_current_user();
$admin = $u && ($u['role'] ?? '') === 'Admin';

// Přihlášení účtem Admin (stejně jako emaily.srma.cz)
if ($action === 'me') {
    srma_json(['ok' => true, 'user' => $admin ? ['name' => $u['username']] : null]);
}
if ($action === 'login') {
    $in = srma_input();
    $id = mb_substr(trim((string)($in['identifier'] ?? '')), 0, 190);
    $pass = (string)($in['password'] ?? '');
    $key = mb_strtolower($id);
    if (srma_recent_pair('login_fail', $key, srma_ip(), 15) >= 5 || srma_recent('login_fail', 'ip', srma_ip(), 15) >= 20 || srma_recent('login_fail', 'subject', $key, 15) >= 50) {
        srma_log('login_blocked', $key, 'provoz');
        srma_fail('Příliš mnoho pokusů. Zkus to znovu za 15 minut.', 429);
    }
    $stmt = $db->prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?) OR LOWER(username) = LOWER(?) LIMIT 1');
    $stmt->execute([$id, $id]);
    $row = $stmt->fetch();
    if (!$row || !password_verify($pass, (string)$row['password_hash']) || ($row['role'] ?? '') !== 'Admin') {
        srma_log('login_fail', $key, 'provoz');
        usleep(400000);
        srma_fail('Neplatné údaje nebo účet nemá přístup.', 401);
    }
    srma_login_session((int)$row['id'], (string)$row['password_hash']);
    srma_log('login_ok', $key, 'provoz');
    srma_admin_device_check($db, $row);
    srma_json(['ok' => true, 'user' => ['name' => $row['username']]]);
}
if ($action === 'logout') {
    $_SESSION = [];
    session_destroy();
    srma_json(['ok' => true]);
}

if ($action === 'run') {
    // Endora při ukládání cronu jen ověří, že skript existuje (HEAD) – nic nespouštět
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'HEAD') {
        srma_json(['ok' => true]);
    }
    if (!$admin && !in_array(srma_ip(), HL_CRON_IPS, true)) {
        srma_fail('Nepovoleno.', 403);
    }
    $last = (string)$db->query("SELECT value FROM app_content WHERE name = 'hlidac_last_run'")->fetchColumn();
    if (!$admin && $last !== '' && time() - strtotime($last) < 240) {
        srma_json(['ok' => true, 'skipped' => true]);
    }
    if (!$db->query("SELECT GET_LOCK('hlidac_run', 0)")->fetchColumn()) {
        srma_json(['ok' => true, 'skipped' => true]);
    }
    @set_time_limit(90);
    hl_run($db);
    // odpovědi škol: schránku skoly@ projít každé 3 hodiny i mimo dopolední rozesílku (ta běží jen v pracovní dny),
    // ať je odpověď v přehledu ještě ten den; zámek rozesílky = nikdy naráz s ní
    try {
        $os = out_state($db);
        if (empty($os['paused']) && time() - (int)($os['inbox_ts'] ?? 0) >= 3 * 3600 && $db->query("SELECT GET_LOCK('outreach_run', 0)")->fetchColumn()) {
            @set_time_limit(120);
            out_inbox_refresh($db, $os);
        }
    } catch (Throwable $e) {
        error_log('SrmaLingua provoz – odpovědi škol: ' . $e->getMessage());
    }
    srma_json(['ok' => true]);
}

if (!$admin) {
    srma_fail('Nejsi přihlášený.', 401);
}

if ($action === 'status') {
    $state = [];
    foreach ($db->query('SELECT * FROM hlidac_state')->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $state[$r['id']] = $r;
    }
    $checks = [];
    foreach (HL_CHECKS as $id => [$group, $name]) {
        $r = $state[$id] ?? null;
        $checks[] = ['id' => $id, 'group' => $group, 'name' => $name, 'state' => $r['state'] ?? 'unknown', 'note' => $r['note'] ?? 'zatím neproběhla', 'since' => $r['since'] ?? null];
    }
    $hist = $db->prepare('SELECT hour, id, state FROM hlidac_hist WHERE hour >= ? ORDER BY hour');
    $hist->execute([date('Y-m-d H:00:00', time() - 7 * 86400)]);
    $events = $db->query('SELECT ts, id, state, note FROM hlidac_events ORDER BY ts DESC LIMIT 30')->fetchAll(PDO::FETCH_ASSOC);
    srma_json([
        'ok' => true,
        'now' => date('Y-m-d H:i:s'),
        'last_run' => (string)$db->query("SELECT value FROM app_content WHERE name = 'hlidac_last_run'")->fetchColumn() ?: null,
        'to' => HL_TO,
        'checks' => $checks,
        'hist' => $hist->fetchAll(PDO::FETCH_ASSOC),
        'events' => array_map(fn($e) => $e + ['name' => HL_CHECKS[$e['id']][1] ?? $e['id']], $events),
        'dmarc' => pv_dmarc_sources($db),
        'space' => (pv_app_get($db, 'hl_space') ?? ['hist' => []])['hist'],
    ]);
}

if ($action === 'counts') {
    $is = pv_issues($db, false)['items'];
    srma_json(['ok' => true, 'todo' => count(pv_teachers($db)['todo']), 'issues' => count(array_filter($is, fn($i) => $i['state'] === 'new'))]);
}

if ($action === 'numbers') {
    $p = (string)($_GET['period'] ?? '12w');
    srma_json(['ok' => true] + pv_numbers($db, in_array($p, ['week', '12w', 'all'], true) ? $p : '12w'));
}

if ($action === 'teachers') {
    srma_json(['ok' => true] + pv_teachers($db));
}

if ($action === 'issues') {
    srma_json(['ok' => true] + pv_issues($db, true));
}

if ($action === 'issue_state') {
    $in = srma_input();
    $k = (string)($in['k'] ?? '');
    $state = (string)($in['state'] ?? '');
    if (!preg_match('/^(bug:\d+|err:[0-9a-f]{32}|mail:[0-9a-f]{32})$/', $k) || !in_array($state, ['new', 'doing', 'done'], true)) {
        srma_fail('Neplatný požadavek.');
    }
    pv_ready($db);
    $db->prepare('REPLACE INTO provoz_issues (k, state, updated) VALUES (?, ?, ?)')->execute([$k, $state, date('Y-m-d H:i:s')]);
    // vyřešené hlášení z aplikace = vyřešené i v Admin panelu aplikace
    if ($state === 'done' && str_starts_with($k, 'bug:')) {
        $db->prepare("UPDATE bug_reports SET status = 'Vyřešeno', resolved_at = NOW() WHERE id = ? AND status NOT IN ('Vyřešeno', 'Zamítnuto')")->execute([(int)substr($k, 4)]);
    }
    srma_json(['ok' => true]);
}

if ($action === 'dropoff') {
    $p = (string)($_GET['period'] ?? '12w');
    $w = pv_weeks(12, time());
    srma_json(['ok' => true, 'lessons' => pv_dropoff($db, $p === 'week' ? $w[11]['start'] : ($p === 'all' ? '2000-01-01' : $w[0]['start']))]);
}

if (in_array($action, ['retention', 'hardest', 'sources'], true)) {
    $p = (string)($_GET['period'] ?? '12w');
    $w = pv_weeks(12, time());
    $from = $p === 'week' ? $w[11]['start'] : ($p === 'all' ? '2000-01-01' : $w[0]['start']);
    srma_json(['ok' => true] + ($action === 'retention' ? pv_retention($db) : ['rows' => $action === 'hardest' ? pv_hardest($db, $from) : pv_sources($db, $from)]));
}

if ($action === 'outreach_results') {
    srma_json(['ok' => true] + pv_outreach_results($db));
}

if ($action === 'checks') {
    // Korektury: věty ověřené korektorem v editoru aplikace (content_checks) proti počtu vět v kurzu
    $titles = json_decode((string)@file_get_contents(__DIR__ . '/../../public_html/api/lekce.json'), true) ?: [];
    $total = [];
    foreach ($titles as $id => $l) {
        $lang = preg_match('/^([a-z]{2})-/', (string)$id, $m) ? $m[1] : 'de';
        $total[$lang] = ($total[$lang] ?? 0) + count($l['s']);
    }
    $db->exec('CREATE TABLE IF NOT EXISTS content_checks (lang VARCHAR(2) NOT NULL, ex_id VARCHAR(60) NOT NULL, txt VARCHAR(800) NOT NULL,
        user_id INT NOT NULL, checked_at DATETIME NOT NULL, PRIMARY KEY (lang, ex_id))');
    $done = [];
    foreach ($db->query('SELECT c.lang, COUNT(*) n, MAX(c.checked_at) last, GROUP_CONCAT(DISTINCT u.username) who FROM content_checks c LEFT JOIN users u ON u.id = c.user_id GROUP BY c.lang')->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $done[$r['lang']] = $r;
    }
    $out = [];
    foreach (['de', 'en', 'es'] as $l) {
        $out[] = ['lang' => $l, 'total' => $total[$l] ?? 0, 'done' => (int)($done[$l]['n'] ?? 0), 'last' => $done[$l]['last'] ?? null, 'who' => (string)($done[$l]['who'] ?? '')];
    }
    srma_json(['ok' => true, 'langs' => $out]);
}

if ($action === 'totals') {
    // celkem od spuštění (bez testovacích účtů tam, kde jde o lidi)
    $n = function (string $sql) use ($db) {
        try {
            return (int)$db->query($sql)->fetchColumn();
        } catch (Throwable $e) {
            return 0; // tabulka ještě neexistuje
        }
    };
    $noTest = 'NOT IN (SELECT user_id FROM test_accounts)';
    srma_json(['ok' => true, 'since' => (string)$db->query('SELECT MIN(day) FROM visit_stats')->fetchColumn(), 'totals' => [
        'users' => $n("SELECT COUNT(*) FROM users WHERE role NOT IN ('Dítě', 'Admin') AND id $noTest"),
        'kids' => $n("SELECT COUNT(*) FROM users WHERE role = 'Dítě' AND id $noTest"),
        'teachers' => $n("SELECT COUNT(*) FROM users WHERE role = 'Učitel' AND id $noTest"),
        'classes' => $n("SELECT COUNT(*) FROM school_classes WHERE teacher_id $noTest"),
        'students' => $n("SELECT COUNT(DISTINCT user_id) FROM school_members WHERE user_id $noTest"),
        'starts' => $n('SELECT COALESCE(SUM(starts), 0) FROM lesson_stats'),
        'completes' => $n('SELECT COALESCE(SUM(completes), 0) FROM lesson_stats'),
        'xp' => $n("SELECT COALESCE(SUM(xp), 0) FROM weekly_activity WHERE user_id $noTest"),
        'quizzes' => $n("SELECT COUNT(*) FROM quizzes WHERE owner_id $noTest"),
        'games' => $n("SELECT COUNT(*) FROM quiz_games WHERE owner_id $noTest"),
        'players' => $n("SELECT COUNT(*) FROM quiz_players p JOIN quiz_games g ON g.id = p.game_id WHERE g.owner_id $noTest"),
        'daily' => $n('SELECT COUNT(*) FROM daily_results'),
        'duels' => $n('SELECT COUNT(*) FROM challenges'),
        'visits' => $n('SELECT COALESCE(SUM(visits), 0) FROM visit_stats'),
        'schools' => $n('SELECT COUNT(*) FROM outreach_log WHERE sent_at IS NOT NULL'),
        // „Teď se učí“: přihlášení (i děti), kterým se uložil postup – updated_at se mění jen učením
        'now10' => $n("SELECT COUNT(*) FROM users WHERE updated_at >= NOW() - INTERVAL 10 MINUTE AND role <> 'Admin' AND id $noTest"),
        'now60' => $n("SELECT COUNT(*) FROM users WHERE updated_at >= NOW() - INTERVAL 1 HOUR AND role <> 'Admin' AND id $noTest"),
    ]]);
}

if ($action === 'quizzes') {
    srma_json(['ok' => true, 'quizzes' => pv_quizzes($db)]);
}

if ($action === 'social') {
    try {
        srma_json(['ok' => true] + pv_social());
    } catch (Throwable $e) {
        srma_json(['ok' => true, 'error' => 'Databáze plánovače nejde otevřít.', 'published' => [], 'planned' => [], 'days' => []]);
    }
}

if ($action === 'requests') {
    $rows = $db->query("SELECT r.id, r.user_id, r.school, r.subjects, r.note, r.created_at, u.username, u.email FROM teacher_requests r
        LEFT JOIN users u ON u.id = r.user_id WHERE r.status = 'pending' ORDER BY r.id")->fetchAll(PDO::FETCH_ASSOC);
    srma_json(['ok' => true, 'requests' => $rows]);
}

if ($action === 'teacher_decide') {
    $in = srma_input();
    $err = srma_teacher_decide($db, (int)($in['id'] ?? 0), !empty($in['approve']));
    if ($err !== null) {
        srma_fail($err[0], $err[1]);
    }
    srma_log('provoz_teacher_decide', (string)(int)($in['id'] ?? 0), !empty($in['approve']) ? 'approved' : 'rejected');
    srma_json(['ok' => true]);
}

// vlastní zkušební účet (např. Markův učitelský) zmizí z Učitelů a ze statistik
if ($action === 'mark_test') {
    $in = srma_input();
    $uid = (int)($in['user_id'] ?? 0);
    $st = $db->prepare("SELECT role FROM users WHERE id = ?");
    $st->execute([$uid]);
    $role = $st->fetchColumn();
    if ($role === false || in_array($role, ['Admin', 'Dítě'], true)) {
        srma_fail('Tento účet nejde označit.', 400);
    }
    $db->exec('CREATE TABLE IF NOT EXISTS test_accounts (user_id INT NOT NULL PRIMARY KEY, created_at DATETIME NOT NULL)');
    $db->prepare('INSERT IGNORE INTO test_accounts (user_id, created_at) VALUES (?, ?)')->execute([$uid, srma_now()]);
    srma_log('provoz_mark_test', (string)$uid);
    srma_json(['ok' => true]);
}

if ($action === 'note') {
    $in = srma_input();
    $uid = (int)($in['user_id'] ?? 0);
    $note = trim(mb_substr((string)($in['note'] ?? ''), 0, 1000));
    pv_notes($db);
    if ($note === '') {
        $db->prepare('DELETE FROM provoz_notes WHERE user_id = ?')->execute([$uid]);
    } else {
        $db->prepare('REPLACE INTO provoz_notes (user_id, note, updated) VALUES (?, ?, ?)')->execute([$uid, $note, date('Y-m-d H:i:s')]);
    }
    srma_json(['ok' => true]);
}

if ($action === 'reply') {
    $in = srma_input();
    $k = (string)($in['k'] ?? '');
    $text = trim(mb_substr((string)($in['text'] ?? ''), 0, 8000));
    if (!preg_match('/^(bug:\d+|mail:[0-9a-f]{32})$/', $k) || $text === '') {
        srma_fail('Napiš text odpovědi.');
    }
    if (srma_recent('provoz_reply', 'ip', srma_ip(), 60) >= 30) {
        srma_fail('Za poslední hodinu odešlo příliš mnoho odpovědí.', 429);
    }
    $tg = pv_reply_target($db, $k);
    if (!$tg) {
        srma_fail('Na tohle hlášení nejde odpovědět (chybí e-mail).', 404);
    }
    $body = $text . "\n\n-- \nMarek Šrajer\nSrmaLingua · www.srma.cz\n";
    $headers = ['MIME-Version: 1.0', 'From: =?UTF-8?B?' . base64_encode('Marek Šrajer – SrmaLingua') . '?= <' . PV_DANKE . '>',
        'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64'];
    if ($tg['msgid'] !== '') {
        $headers[] = 'In-Reply-To: <' . $tg['msgid'] . '>';
        $headers[] = 'References: <' . $tg['msgid'] . '>';
    }
    $ok = srma_send_mail(PV_DANKE, $tg['to'], '=?UTF-8?B?' . base64_encode($tg['subject']) . '?=', chunk_split(base64_encode($body)), implode("\r\n", $headers));
    srma_log('provoz_reply', $tg['to'], $ok ? 'ok' : 'fail');
    if (!$ok) {
        srma_fail('Odpověď se nepodařilo odeslat.', 502);
    }
    pv_ready($db);
    $db->prepare('REPLACE INTO provoz_issues (k, state, updated) VALUES (?, ?, ?)')->execute([$k, 'done', date('Y-m-d H:i:s')]);
    if (str_starts_with($k, 'bug:')) {
        $db->prepare("UPDATE bug_reports SET status = 'Vyřešeno', resolved_at = NOW() WHERE id = ? AND status NOT IN ('Vyřešeno', 'Zamítnuto')")->execute([(int)substr($k, 4)]);
    }
    srma_json(['ok' => true, 'to' => $tg['to']]);
}

srma_fail('Neznámá akce.');
