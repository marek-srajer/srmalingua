<?php
/**
 * Provoz – další kontroly a přehledy (načítá api.php):
 * zkouška obnovy zálohy, domény, místo na hostingu, fronta příspěvků, DMARC, návratnost, nejtěžší věty,
 * odkud lidé přicházejí, výsledky oslovování a tipy pro nové učitele.
 */

/** Limit místa na hostingu v MB (0 = neznámý: hlídá se jen nečekaný nárůst) */
const HL_SPACE_LIMIT_MB = 0;
/** Tipy pro nové učitele chodí jen těm, kdo byli schváleni od tohoto dne (staří učitelé je nedostanou zpětně) */
const PV_TIPS_FROM = '2026-11-30';
/** Tipy: krok => po kolika dnech od schválení */
const PV_TIPS = ['class' => 2, 'quiz' => 5, 'sheets' => 9];

function pv_app_get(PDO $db, string $name): ?array {
    $s = $db->prepare('SELECT value FROM app_content WHERE name = ?');
    $s->execute([$name]);
    $v = json_decode((string)$s->fetchColumn(), true);
    return is_array($v) ? $v : null;
}

function pv_app_set(PDO $db, string $name, array $value): void {
    $db->prepare('REPLACE INTO app_content (name, value) VALUES (?, ?)')->execute([$name, json_encode($value, JSON_UNESCAPED_UNICODE)]);
}

// ---------------------------------------------------------------------------
// Zkouška obnovy zálohy: tabulku users ze zálohy opravdu nahraje do dočasné tabulky (zmizí sama, živá data se nemění)
// ---------------------------------------------------------------------------
function hl_restore_test(PDO $db, string $file, int $liveUsers): array {
    $gz = @gzopen($file, 'rb');
    if (!$gz) {
        return ['bad', 'zálohu nejde otevřít'];
    }
    $first = (string)gzgets($gz);
    if (!str_starts_with($first, '-- SrmaLingua záloha')) {
        gzclose($gz);
        return ['bad', 'záloha nemá správný začátek'];
    }
    // TEMPORARY: nikdy nesmaže skutečnou tabulku (SQLite v testu to slovo nezná)
    $drop = defined('HLIDAC_TEST') ? 'DROP TABLE IF EXISTS hl_obnova_users' : 'DROP TEMPORARY TABLE IF EXISTS hl_obnova_users';
    $db->exec($drop);
    $tables = 0;
    $create = null;
    $rows = 0;
    $last = '';
    while (($line = gzgets($gz)) !== false) {
        if (trim($line) !== '') {
            $last = trim($line);
        }
        if (str_starts_with($line, 'CREATE TABLE `')) {
            $tables++;
            if (str_starts_with($line, 'CREATE TABLE `users`')) {
                $create = 'CREATE TEMPORARY TABLE `hl_obnova_users`' . substr($line, strlen('CREATE TABLE `users`'));
                while (!str_ends_with(rtrim($create), ';') && ($l = gzgets($gz)) !== false) {
                    $create .= $l;
                }
                $db->exec(rtrim(rtrim($create), ';'));
            }
        } elseif ($create !== null && str_starts_with($line, 'INSERT INTO `users` VALUES')) {
            $db->exec('INSERT INTO `hl_obnova_users`' . substr(rtrim(rtrim($line), ';'), strlen('INSERT INTO `users`')));
            $rows++;
        }
    }
    $broken = !gzeof($gz);
    gzclose($gz);
    $restored = $create !== null ? (int)$db->query('SELECT COUNT(*) FROM hl_obnova_users')->fetchColumn() : 0;
    $db->exec($drop);
    if ($broken || $last !== 'SET FOREIGN_KEY_CHECKS=1;') {
        return ['bad', 'záloha je useknutá (chybí konec souboru)'];
    }
    if ($create === null || $restored === 0 || $restored !== $rows) {
        return ['bad', 'účty ze zálohy nejde obnovit'];
    }
    // tabulky se nesrovnávají s webem: nové tabulky vznikají až po záloze
    if ($restored < 0.9 * $liveUsers || $tables < 10) {
        return ['warn', 'v záloze je jen ' . $restored . ' účtů a ' . $tables . ' tabulek (na webu ' . $liveUsers . ' účtů)'];
    }
    return ['ok', 'obnoveno ' . $restored . ' účtů, ' . $tables . ' tabulek v pořádku'];
}

/** Jednou týdně v noci (2–5 h) zkusí nejnovější zálohu obnovit; mezitím vrací poslední výsledek */
function hl_check_restore(PDO $db, int $now): array {
    $last = pv_app_get($db, 'hl_restore');
    $due = !$last || ($last['v'] ?? 1) < 2 || ($now - (int)$last['at'] >= 7 * 86400 && (int)date('G', $now) >= 2 && (int)date('G', $now) < 5);
    if ($due) {
        $files = glob(__DIR__ . '/../../public_html/api/zalohy/*.sql.gz') ?: [];
        usort($files, fn($a, $b) => filemtime($b) <=> filemtime($a));
        if (!$files) {
            return ['bad', 'na serveru není žádná záloha'];
        }
        [$st, $note] = hl_restore_test($db, $files[0], (int)$db->query("SELECT COUNT(*) FROM users")->fetchColumn());
        $last = ['v' => 2, 'at' => $now, 'state' => $st, 'note' => $note . ' (záloha z ' . date('j. n.', filemtime($files[0])) . ')'];
        pv_app_set($db, 'hl_restore', $last);
    }
    return [$last['state'], $last['note'] . ' · zkouška ' . date('j. n. H:i', (int)$last['at'])];
}

// ---------------------------------------------------------------------------
// Domény (RDAP CZ.NIC), jednou denně
// ---------------------------------------------------------------------------
/** $days: doména => dní do vypršení (null = nejde zjistit) */
function hl_domain_state(array $days): array {
    $unknown = array_keys(array_filter($days, fn($d) => $d === null));
    $known = array_filter($days, fn($d) => $d !== null);
    if (!$known) {
        return ['warn', 'platnost domén nejde zjistit'];
    }
    asort($known);
    $dom = array_key_first($known);
    $d = $known[$dom];
    $st = $d < 7 ? 'bad' : ($d < 30 ? 'warn' : 'ok');
    $note = $st === 'ok' ? 'všechny platí ještě aspoň ' . $d . ' dní (' . $dom . ')' : $dom . ' vyprší za ' . $d . ' dní – zaplať prodloužení';
    return [$st === 'ok' && $unknown ? 'warn' : $st, $note . ($unknown ? ' · nejde zjistit: ' . implode(', ', $unknown) : '')];
}

function hl_check_domain(PDO $db, int $now): array {
    $c = pv_app_get($db, 'hl_domain');
    if (!$c || $c['day'] !== date('Y-m-d', $now)) {
        $days = [];
        foreach (['srma.cz', 'mareksrajer.cz'] as $dom) {
            [$code, , $body] = hl_http('https://rdap.nic.cz/domain/' . $dom, 10);
            $exp = null;
            foreach ((json_decode($body, true)['events'] ?? []) as $e) {
                if (($e['eventAction'] ?? '') === 'expiration') {
                    $exp = strtotime((string)$e['eventDate']);
                }
            }
            $days[$dom] = $code === 200 && $exp ? (int)floor(($exp - $now) / 86400) : null;
        }
        $c = ['day' => date('Y-m-d', $now), 'days' => $days];
        pv_app_set($db, 'hl_domain', $c);
    }
    return hl_domain_state($c['days']);
}

// ---------------------------------------------------------------------------
// Místo na hostingu: databáze + soubory, měří se jednou denně, historie 120 dní
// ---------------------------------------------------------------------------
/** $hist: den => [db MB, soubory MB] (od nejstaršího) */
function hl_space_state(array $hist, int $limitMb): array {
    if (!$hist) {
        return ['warn', 'zatím neměřeno'];
    }
    ksort($hist);
    $today = end($hist);
    $total = $today[0] + $today[1];
    $old = null;
    foreach ($hist as $day => $v) {
        if ($day <= date('Y-m-d', strtotime(array_key_last($hist)) - 7 * 86400)) {
            $old = $v; // nejnovější měření staré aspoň 7 dní
        }
    }
    $grow = $old ? $total - ($old[0] + $old[1]) : null;
    $mb = fn($v) => str_replace('.', ',', (string)round($v, $v < 10 ? 1 : 0)) . ' MB';
    $note = 'databáze ' . $mb($today[0]) . ' · soubory ' . $mb($today[1]) . ($grow !== null ? ' · za týden ' . ($grow >= 0 ? '+' : '−') . $mb(abs($grow)) : '');
    if ($limitMb > 0) {
        $p = $total / $limitMb;
        return [$p >= 0.95 ? 'bad' : ($p >= 0.8 ? 'warn' : 'ok'), $note . ' · ' . round($p * 100) . ' % limitu'];
    }
    if ($grow !== null && $grow > 100 && $grow > 0.5 * ($total - $grow)) {
        return ['warn', $note . ' – nečekaně rychlý nárůst'];
    }
    return ['ok', $note];
}

function hl_dir_mb(string $dir): float {
    $sum = 0;
    try {
        $it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS), RecursiveIteratorIterator::LEAVES_ONLY, RecursiveIteratorIterator::CATCH_GET_CHILD);
        foreach ($it as $f) {
            if ($f->isFile() && !$f->isLink()) {
                $sum += $f->getSize();
            }
        }
    } catch (Throwable $e) {
        // nečitelná složka se nepočítá
    }
    return $sum / 1048576;
}

function hl_check_space(PDO $db, int $now): array {
    $c = pv_app_get($db, 'hl_space') ?? ['hist' => []];
    $day = date('Y-m-d', $now);
    if (!isset($c['hist'][$day])) {
        $dbMb = (float)$db->query('SELECT COALESCE(SUM(data_length + index_length), 0) / 1048576 FROM information_schema.TABLES WHERE table_schema = DATABASE()')->fetchColumn();
        $c['hist'][$day] = [round($dbMb, 1), round(hl_dir_mb(dirname(__DIR__, 2)), 1)];
        ksort($c['hist']);
        $c['hist'] = array_slice($c['hist'], -120, null, true);
        pv_app_set($db, 'hl_space', $c);
    }
    return hl_space_state($c['hist'], HL_SPACE_LIMIT_MB);
}

// ---------------------------------------------------------------------------
// Fronta příspěvků v plánovači na 7 dní
// ---------------------------------------------------------------------------
function hl_queue_state(int $n7, ?string $next): array {
    if ($n7 === 0) {
        return ['warn', 'na příštích 7 dní není naplánovaný žádný příspěvek' . ($next ? ' (další až ' . date('j. n.', strtotime($next)) . ')' : '')];
    }
    return ['ok', 'na 7 dní naplánováno ' . $n7 . ' · nejbližší ' . date('j. n. H:i', strtotime((string)$next))];
}

function hl_check_queue(): array {
    $pdo = pv_planner_db();
    if (!$pdo) {
        return ['warn', 'nastavení plánovače nenalezeno'];
    }
    $n = (int)$pdo->query("SELECT COUNT(*) FROM scheduled_posts WHERE status IN ('scheduled', 'processing') AND publish_at >= UTC_TIMESTAMP() AND publish_at < UTC_TIMESTAMP() + INTERVAL 7 DAY")->fetchColumn();
    $next = $pdo->query("SELECT MIN(publish_at) FROM scheduled_posts WHERE status IN ('scheduled', 'processing') AND publish_at >= UTC_TIMESTAMP()")->fetchColumn();
    $local = $next ? (new DateTime((string)$next, new DateTimeZone('UTC')))->setTimezone(new DateTimeZone('Europe/Prague'))->format('Y-m-d H:i') : null;
    return hl_queue_state($n, $local);
}

// ---------------------------------------------------------------------------
// DMARC: souhrnné zprávy od poskytovatelů (Google, Seznam…) ve schránce danke@
// ---------------------------------------------------------------------------
function pv_dmarc_ready(PDO $db): void {
    $db->exec('CREATE TABLE IF NOT EXISTS dmarc_seen (uid INT NOT NULL PRIMARY KEY)');
    $db->exec('CREATE TABLE IF NOT EXISTS dmarc_rows (report VARCHAR(120) NOT NULL, n INT NOT NULL, org VARCHAR(100) NOT NULL, day DATE NOT NULL, ip VARCHAR(45) NOT NULL,
        host VARCHAR(190) NOT NULL DEFAULT "", cnt INT NOT NULL, dkim VARCHAR(8) NOT NULL, spf VARCHAR(8) NOT NULL, disp VARCHAR(12) NOT NULL, hfrom VARCHAR(100) NOT NULL,
        PRIMARY KEY (report, n), KEY (day))');
}

/** Řádky souhrnné zprávy DMARC (XML) */
function pv_dmarc_parse(string $xml): array {
    $prev = libxml_use_internal_errors(true);
    $x = simplexml_load_string($xml, 'SimpleXMLElement', LIBXML_NONET);
    libxml_use_internal_errors($prev);
    if (!$x || !isset($x->report_metadata)) {
        return [];
    }
    $id = mb_substr((string)$x->report_metadata->org_name . ':' . (string)$x->report_metadata->report_id, 0, 120);
    $day = date('Y-m-d', (int)$x->report_metadata->date_range->begin ?: time());
    $out = [];
    foreach ($x->record as $r) {
        $pe = $r->row->policy_evaluated;
        // pořadí záznamu ve zprávě: stejná zpráva poslaná víckrát se nezapočítá dvakrát
        $out[] = ['n' => count($out), 'report' => $id, 'org' => mb_substr((string)$x->report_metadata->org_name, 0, 100), 'day' => $day,
            'ip' => (string)$r->row->source_ip, 'cnt' => (int)$r->row->count, 'dkim' => (string)$pe->dkim ?: 'none', 'spf' => (string)$pe->spf ?: 'none',
            'disp' => (string)$pe->disposition ?: 'none', 'hfrom' => mb_substr((string)$r->identifiers->header_from, 0, 100)];
    }
    return $out;
}

/** Ze surového e-mailu vytáhne XML zpráv DMARC (příloha .zip, .gz nebo .xml) */
function pv_dmarc_extract(string $raw): array {
    [$head, $body] = array_pad(preg_split("/\r?\n\r?\n/", $raw, 2), 2, '');
    $head = preg_replace("/\r?\n[ \t]+/", ' ', $head);
    $ctype = preg_match('/^Content-Type:\s*([^\r\n]+)/mi', $head, $m) ? $m[1] : 'text/plain';
    if (preg_match('/multipart\/[^;]+;.*boundary="?([^";\r\n]+)"?/i', $ctype, $m)) {
        $out = [];
        foreach (array_slice(explode('--' . $m[1], $body), 1) as $part) {
            if (str_starts_with($part, '--')) {
                break;
            }
            $out = array_merge($out, pv_dmarc_extract(ltrim($part, "\r\n")));
        }
        return $out;
    }
    $cte = preg_match('/^Content-Transfer-Encoding:\s*(\S+)/mi', $head, $m) ? strtolower($m[1]) : '';
    $data = $cte === 'base64' ? (string)base64_decode(preg_replace('/\s+/', '', $body)) : ($cte === 'quoted-printable' ? quoted_printable_decode($body) : $body);
    if (str_starts_with($data, "\x1f\x8b")) {
        $data = (string)@gzdecode($data);
    } elseif (str_starts_with($data, "PK\x03\x04") && class_exists('ZipArchive')) {
        $tmp = tempnam(sys_get_temp_dir(), 'dm');
        file_put_contents($tmp, $data);
        $zip = new ZipArchive();
        $data = '';
        if ($zip->open($tmp) === true) {
            $data = (string)$zip->getFromIndex(0);
            $zip->close();
        }
        @unlink($tmp);
    }
    return preg_match('/<feedback[\s>]/', $data) ? [$data] : [];
}

/** Načte nové zprávy DMARC ze schránky (nejvýš 30 za běh); vrací počet zpracovaných e-mailů */
function pv_dmarc_fetch(PDO $db): int {
    pv_dmarc_ready($db);
    $imap = new EmImap(PV_DANKE);
    if (!$imap->cmd('SELECT "INBOX"')['ok']) {
        return 0;
    }
    $uids = [];
    foreach ($imap->cmd('UID SEARCH SINCE ' . date('d-M-Y', strtotime('-30 days')) . ' SUBJECT "Report"')['items'] as $it) {
        if (preg_match('/^\* SEARCH([\d ]*)/', $it['line'], $m)) {
            $uids = array_merge($uids, array_filter(array_map('intval', preg_split('/\s+/', trim($m[1])))));
        }
    }
    $seen = array_flip(array_map('intval', $db->query('SELECT uid FROM dmarc_seen')->fetchAll(PDO::FETCH_COLUMN)));
    $todo = array_slice(array_values(array_filter($uids, fn($u) => !isset($seen[$u]))), 0, 30);
    $ins = $db->prepare('INSERT IGNORE INTO dmarc_rows (report, n, org, day, ip, host, cnt, dkim, spf, disp, hfrom) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
    $hosts = [];
    foreach ($todo as $uid) {
        $r = $imap->cmd('UID FETCH ' . $uid . ' (BODY.PEEK[])');
        foreach ($r['items'] as $it) {
            foreach ($it['lits'] as $raw) {
                foreach (pv_dmarc_extract($raw) as $xml) {
                    foreach (pv_dmarc_parse($xml) as $row) {
                        $hosts[$row['ip']] ??= mb_substr((string)@gethostbyaddr($row['ip']), 0, 190);
                        $ins->execute([$row['report'], $row['n'], $row['org'], $row['day'], $row['ip'], $hosts[$row['ip']] === $row['ip'] ? '' : $hosts[$row['ip']],
                            $row['cnt'], $row['dkim'], $row['spf'], $row['disp'], $row['hfrom']]);
                    }
                }
            }
        }
        $db->prepare('INSERT IGNORE INTO dmarc_seen (uid) VALUES (?)')->execute([$uid]);
    }
    $imap->close();
    $db->exec('DELETE FROM dmarc_rows WHERE day < CURDATE() - INTERVAL 90 DAY');
    return count($todo);
}

/** Prošlo = DKIM nebo SPF v pořádku (podle pravidel DMARC). $rows: [cnt, dkim, spf] */
function hl_dmarc_state(array $rows): array {
    $all = array_sum(array_column($rows, 'cnt'));
    if (!$all) {
        return ['ok', 'za 14 dní zatím žádná zpráva DMARC'];
    }
    // naše odesílací servery: SMTP Seznamu a Endora (stejné jako v SPF). Odjinud = přeposlaný e-mail
    // (škola ho přepošle kolegům přes Google Groups a podpis se tím rozbije), nebo se za nás někdo vydává.
    $ours = fn($r) => preg_match('/\.seznam\.cz$/', (string)($r['host'] ?? '')) || in_array($r['ip'] ?? '', ['195.181.249.126', '195.181.248.46'], true);
    $bad = fn($r) => $r['dkim'] !== 'pass' && $r['spf'] !== 'pass';
    $fail = array_sum(array_map(fn($r) => $bad($r) && $ours($r) ? (int)$r['cnt'] : 0, $rows));
    $fwd = array_sum(array_map(fn($r) => $bad($r) && !$ours($r) ? (int)$r['cnt'] : 0, $rows));
    $note = 'za 14 dní ' . $all . ' e-mailů, z našich serverů prošlo ' . ($all - $fwd ? floor(($all - $fwd - $fail) / ($all - $fwd) * 100) : 100) . ' %';
    if ($fail && ($fail >= 10 || $fail / $all > 0.05)) {
        return ['warn', $note . ' · neprošlo ' . $fail . ' (náš server má špatné nastavení)'];
    }
    if ($fwd / $all > 0.4) {
        return ['warn', $note . ' · odjinud neprošlo ' . $fwd . ' (někdo se za nás možná vydává)'];
    }
    return ['ok', $note . ($fail ? ' · neprošlo ' . $fail : '') . ($fwd ? ' · přeposláno jinými servery ' . $fwd : '')];
}

function hl_check_dmarc(PDO $db, int $now): array {
    if ((string)(srma_mail_config()[PV_DANKE] ?? '') === '') {
        return ['warn', 'schránka danke@ není připojená'];
    }
    $c = pv_app_get($db, 'hl_dmarc') ?? [];
    // jednou za den, při velké zásobě nezpracovaných zpráv každý běh
    if (($c['day'] ?? '') !== date('Y-m-d', $now) || !empty($c['more'])) {
        $n = pv_dmarc_fetch($db);
        pv_app_set($db, 'hl_dmarc', ['day' => date('Y-m-d', $now), 'more' => $n >= 30]);
    }
    pv_dmarc_ready($db);
    return hl_dmarc_state($db->query('SELECT cnt, dkim, spf, ip, host FROM dmarc_rows WHERE day >= CURDATE() - INTERVAL 14 DAY')->fetchAll(PDO::FETCH_ASSOC));
}

/** Záloha mimo server: $arrived = kdy poslední dorazila do danke@, $sent = kdy ji server naposledy odeslal (časy, null = nikdy) */
function hl_bmail_state(?int $arrived, ?int $sent, int $now): array {
    $d = fn(int $t) => date('j. n.', $t);
    if ($sent && (!$arrived || $sent > $arrived + 3600)) {
        if ($now - $sent < 6 * 3600) {
            return ['ok', 'odeslaná ' . $d($sent) . ', čeká se na doručení'];
        }
        return ['bad', 'záloha odeslaná ' . $d($sent) . ' do schránky danke@ nedorazila'];
    }
    if ($arrived && $now - $arrived <= 8 * 86400) {
        return ['ok', 'poslední dorazila do danke@ ' . $d($arrived)];
    }
    return ['bad', $arrived ? 'poslední záloha dorazila ' . $d($arrived) . ', od té doby žádná' : 'do schránky danke@ zatím nedorazila žádná záloha'];
}

/** Kdy naposledy dorazil e-mail se zálohou (Doručené nebo Archiv), null = žádný za 30 dní */
function pv_bmail_arrived(): ?int {
    $imap = new EmImap(PV_DANKE);
    $last = null;
    foreach (['INBOX', 'archive'] as $box) {
        if (!$imap->cmd('SELECT "' . $box . '"')['ok']) {
            continue;
        }
        $uids = [];
        foreach ($imap->cmd('UID SEARCH SINCE ' . date('d-M-Y', strtotime('-30 days')) . ' FROM "noreply@srma.cz"')['items'] as $it) {
            if (preg_match('/^\* SEARCH([\d ]*)/', $it['line'], $m)) {
                $uids = array_merge($uids, array_filter(array_map('intval', preg_split('/\s+/', trim($m[1])))));
            }
        }
        if (!$uids) {
            continue;
        }
        foreach ($imap->cmd('UID FETCH ' . implode(',', array_slice($uids, -200)) . ' (BODY.PEEK[HEADER.FIELDS (SUBJECT DATE)])')['items'] as $it) {
            foreach ($it['lits'] as $hdr) {
                $hdr = preg_replace('/\r?\n[ \t]+/', ' ', $hdr);
                preg_match('/^Subject:\s*(.*)$/mi', $hdr, $sm);
                preg_match('/^Date:\s*(.*)$/mi', $hdr, $dm);
                $subj = (string)@iconv_mime_decode(trim($sm[1] ?? ''), ICONV_MIME_DECODE_CONTINUE_ON_ERROR, 'UTF-8');
                $t = strtotime(trim($dm[1] ?? '')) ?: 0;
                if (mb_stripos($subj, 'záloha') !== false && $t > (int)$last) {
                    $last = $t;
                }
            }
        }
    }
    $imap->close();
    return $last;
}

function hl_check_bmail(PDO $db, int $now): array {
    if ((string)(srma_mail_config()[PV_DANKE] ?? '') === '') {
        return ['warn', 'schránka danke@ není připojená'];
    }
    $sent = strtotime((string)$db->query("SELECT MAX(created_at) FROM security_log WHERE event = 'backup_mailed' AND detail = 'ok'")->fetchColumn()) ?: null;
    $c = pv_app_get($db, 'hl_bmail') ?? [];
    $arrived = $c['arrived'] ?? null;
    // jednou denně; když je odeslaná novější než doručená, každou hodinu, dokud nedorazí
    if (($c['day'] ?? '') !== date('Y-m-d', $now) || ($sent && $sent > (int)$arrived + 3600 && $now - (int)($c['at'] ?? 0) >= 3600)) {
        $arrived = pv_bmail_arrived() ?? $arrived;
        pv_app_set($db, 'hl_bmail', ['day' => date('Y-m-d', $now), 'at' => $now, 'arrived' => $arrived]);
    }
    return hl_bmail_state($arrived, $sent, $now);
}

/** Přehled podle odesílajících serverů za 30 dní (Hlídač → Doručování e-mailů) */
function pv_dmarc_sources(PDO $db): array {
    try {
        pv_dmarc_ready($db);
    } catch (Throwable $e) {
        return [];
    }
    return array_map(fn($r) => ['ip' => $r['ip'], 'host' => $r['host'], 'orgs' => $r['orgs'], 'cnt' => (int)$r['n'], 'pass' => (int)$r['ok'], 'last' => $r['last']],
        $db->query("SELECT ip, MAX(host) host, GROUP_CONCAT(DISTINCT org) orgs, SUM(cnt) n, SUM(IF(dkim = 'pass' OR spf = 'pass', cnt, 0)) ok, MAX(day) last
            FROM dmarc_rows WHERE day >= CURDATE() - INTERVAL 30 DAY GROUP BY ip ORDER BY n DESC LIMIT 20")->fetchAll(PDO::FETCH_ASSOC));
}

// ---------------------------------------------------------------------------
// Návratnost: kolik lidí z týdne registrace se učilo další týden a po 4 týdnech
// ---------------------------------------------------------------------------
/** $weeks: klíče týdnů od nejstaršího; $users: [[id, week]]; $acts: id => [week => true]. Pro týden bez dat null. */
function pv_cohorts(array $weeks, array $users, array $acts): array {
    $pos = array_flip($weeks);
    $last = count($weeks) - 1;
    $out = [];
    foreach ($weeks as $i => $wk) {
        $out[$wk] = ['week' => $wk, 'n' => 0, 'w1' => $i + 1 <= $last ? 0 : null, 'w4' => $i + 4 <= $last ? 0 : null];
    }
    foreach ($users as [$id, $wk]) {
        if (!isset($pos[$wk])) {
            continue;
        }
        $i = $pos[$wk];
        $out[$wk]['n']++;
        $seen = array_map(fn($w) => $pos[$w] ?? -1, array_keys($acts[$id] ?? []));
        if ($out[$wk]['w1'] !== null && in_array($i + 1, $seen, true)) {
            $out[$wk]['w1']++;
        }
        if ($out[$wk]['w4'] !== null && array_filter($seen, fn($p) => $p >= $i + 4)) {
            $out[$wk]['w4']++;
        }
    }
    return array_values($out);
}

/** Návratnost podle zdroje registrace. $users: [id, týden, zdroj]; n1/n4 = kolik lidí už mohlo „další týden“ / „po 4 týdnech“ stihnout */
function pv_src_retention(array $weeks, array $users, array $acts): array {
    $groups = [];
    foreach ($users as [$id, $wk, $src]) {
        $groups[$src][] = [$id, $wk];
    }
    $out = [];
    foreach ($groups as $src => $list) {
        $r = ['src' => (string)$src, 'n' => 0, 'n1' => 0, 'w1' => 0, 'n4' => 0, 'w4' => 0];
        foreach (pv_cohorts($weeks, $list, $acts) as $c) {
            $r['n'] += $c['n'];
            if ($c['w1'] !== null) {
                $r['n1'] += $c['n'];
                $r['w1'] += $c['w1'];
            }
            if ($c['w4'] !== null) {
                $r['n4'] += $c['n'];
                $r['w4'] += $c['w4'];
            }
        }
        if ($r['n']) {
            $out[] = $r;
        }
    }
    usort($out, fn($a, $b) => $b['n'] <=> $a['n']);
    return $out;
}

/** ['rows' => po týdnech registrace, 'bySrc' => podle zdroje (jen registrace od 30. 11. 2026, kdy se zdroj začal ukládat)] */
function pv_retention(PDO $db): array {
    $weeks = pv_weeks(12, time());
    $keys = array_column($weeks, 'key');
    try {
        $db->query('SELECT 1 FROM user_sources LIMIT 1');
        $join = 'LEFT JOIN user_sources s ON s.user_id = u.id';
        $srcCol = 's.src';
    } catch (Throwable $e) {
        $join = '';
        $srcCol = 'NULL'; // tabulka vznikne s první registrací
    }
    $st = $db->prepare("SELECT u.id, u.created_at, $srcCol src FROM users u $join WHERE u.role NOT IN ('Dítě', 'Admin') AND u.created_at >= ? AND u.id NOT IN (SELECT user_id FROM test_accounts)");
    $st->execute([$weeks[0]['start']]);
    $all = array_map(fn($r) => [(int)$r['id'], date('o-\WW', strtotime($r['created_at'])), $r['src']], $st->fetchAll(PDO::FETCH_ASSOC));
    $acts = [];
    $st = $db->prepare('SELECT user_id, week_key FROM weekly_activity WHERE week_key >= ?');
    $st->execute([$keys[0]]);
    foreach ($st->fetchAll(PDO::FETCH_NUM) as [$id, $wk]) {
        $acts[(int)$id][$wk] = true;
    }
    $rows = pv_cohorts($keys, array_map(fn($u) => [$u[0], $u[1]], $all), $acts);
    foreach ($rows as $i => &$r) {
        $r['label'] = $weeks[$i]['label'];
    }
    unset($r);
    return ['rows' => $rows, 'bySrc' => pv_src_retention($keys, array_values(array_filter($all, fn($u) => $u[2] !== null)), $acts)];
}

// ---------------------------------------------------------------------------
// Nejtěžší věty: ve kterých větách lidé nejčastěji chybují (podíl z těch, kdo k větě došli)
// ---------------------------------------------------------------------------
function pv_hardest(PDO $db, string $from): array {
    try {
        $st = $db->prepare('SELECT lesson, step, SUM(hits) h FROM lesson_misses WHERE day >= ? GROUP BY lesson, step');
        $st->execute([$from]);
        $miss = $st->fetchAll(PDO::FETCH_ASSOC);
    } catch (Throwable $e) {
        return []; // zatím žádná chyba
    }
    $st = $db->prepare('SELECT lesson, step, SUM(hits) h FROM lesson_steps WHERE day >= ? AND step > 0 GROUP BY lesson, step');
    $st->execute([$from]);
    $reach = [];
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $reach[$r['lesson']][(int)$r['step']] = (int)$r['h'];
    }
    $titles = json_decode((string)@file_get_contents(__DIR__ . '/../../public_html/api/lekce.json'), true) ?: [];
    $out = [];
    foreach ($miss as $r) {
        $n = $reach[$r['lesson']][(int)$r['step']] ?? 0;
        if ($n < 5) {
            continue; // málo dat
        }
        $id = (string)$r['lesson'];
        $info = $titles[$id] ?? null;
        $out[] = ['lang' => preg_match('/^([a-z]{2})-/', $id, $m) ? $m[1] : 'de', 'title' => $info ? $info['level'] . ' · ' . $info['t'] : $id,
            'step' => (int)$r['step'], 'sentence' => $info['s'][(int)$r['step'] - 1] ?? '', 'reached' => $n, 'missed' => min($n, (int)$r['h'])];
    }
    usort($out, fn($a, $b) => $b['missed'] / $b['reached'] <=> $a['missed'] / $a['reached'] ?: $b['reached'] <=> $a['reached']);
    return array_slice($out, 0, 15);
}

// ---------------------------------------------------------------------------
// Odkud lidé přicházejí
// ---------------------------------------------------------------------------
function pv_sources(PDO $db, string $from): array {
    try {
        $st = $db->prepare('SELECT src, SUM(visits) v, SUM(regs) r FROM visit_sources WHERE day >= ? GROUP BY src ORDER BY v DESC');
        $st->execute([$from]);
        return array_map(fn($r) => ['src' => $r['src'], 'visits' => (int)$r['v'], 'regs' => (int)$r['r']], $st->fetchAll(PDO::FETCH_ASSOC));
    } catch (Throwable $e) {
        return []; // měří se teprve od nasazení
    }
}

// ---------------------------------------------------------------------------
// Výsledky oslovování: po týdnech odeslání (odkaz, odpověď, registrace a učitelé ze stejné domény)
// ---------------------------------------------------------------------------
function pv_outreach_results(PDO $db): array {
    $dom = fn(string $e) => strtolower((string)substr(strrchr($e, '@') ?: '', 1));
    $school = [];
    foreach (out_schools() as $sc) {
        $school[(string)$sc['id']] = ['name' => (string)($sc['nazev'] ?? ''), 'domain' => $dom((string)$sc['email'])];
    }
    $people = [];
    foreach ($db->query("SELECT u.email, u.created_at, u.role, (SELECT COUNT(*) FROM school_classes c WHERE c.teacher_id = u.id) classes
        FROM users u WHERE u.role NOT IN ('Dítě', 'Admin') AND u.id NOT IN (SELECT user_id FROM test_accounts)")->fetchAll(PDO::FETCH_ASSOC) as $u) {
        $d = $dom((string)$u['email']);
        if ($d !== '' && !in_array($d, PV_FREEMAIL, true)) {
            $people[$d][] = $u;
        }
    }
    $weeks = [];
    $hits = [];
    foreach ($db->query("SELECT school_id, sent_at, clicked_at, replied_at, status, reply FROM outreach_log WHERE sent_at IS NOT NULL")->fetchAll(PDO::FETCH_ASSOC) as $o) {
        $wk = date('o-\WW', strtotime($o['sent_at']));
        $w = &$weeks[$wk];
        $w['week'] = $wk;
        $w['start'] = date('Y-m-d', strtotime('monday this week', strtotime($o['sent_at'])));
        $w['sent'] = ($w['sent'] ?? 0) + 1;
        $w['clicked'] = ($w['clicked'] ?? 0) + ($o['clicked_at'] ? 1 : 0);
        $w['replied'] = ($w['replied'] ?? 0) + ($o['replied_at'] && $o['status'] !== 'bounce' ? 1 : 0);
        $w['users'] = $w['users'] ?? 0;
        $w['teachers'] = $w['teachers'] ?? 0;
        $sc = $school[(string)$o['school_id']] ?? null;
        $after = array_filter($people[$sc['domain'] ?? ''] ?? [], fn($u) => $u['created_at'] >= $o['sent_at']);
        if ($sc && $sc['domain'] !== '' && !in_array($sc['domain'], PV_FREEMAIL, true) && $after) {
            $t = count(array_filter($after, fn($u) => $u['role'] === 'Učitel'));
            $w['users'] += count($after);
            $w['teachers'] += $t;
            $hits[] = ['school' => $sc['name'], 'sent' => $o['sent_at'], 'users' => count($after), 'teachers' => $t,
                'classes' => array_sum(array_map(fn($u) => (int)$u['classes'], $after)), 'reply' => (string)$o['reply']];
        }
        unset($w);
    }
    krsort($weeks);
    usort($hits, fn($a, $b) => strcmp($b['sent'], $a['sent']));
    return ['weeks' => array_values($weeks), 'schools' => $hits];
}

// ---------------------------------------------------------------------------
// Tipy pro nové učitele (nejvýš 3 e-maily: 2., 5. a 9. den po schválení, jeden za den)
// ---------------------------------------------------------------------------
/** Který tip poslat dnes: $days od schválení, $done = už vyřízené kroky. Vrací [krok, poslat?] nebo null. Krok bez smyslu se jen označí. */
function pv_tip_next(int $days, array $done, bool $hasClass, bool $hasMembers, bool $hasQuiz): ?array {
    if ($days > 14) {
        return null; // pozdě, nic neposílat
    }
    foreach (PV_TIPS as $step => $after) {
        if (in_array($step, $done, true)) {
            continue;
        }
        if ($days < $after) {
            return null;
        }
        $useful = $step === 'class' ? !$hasMembers : ($step === 'quiz' ? !$hasQuiz : true);
        return [$step, $useful];
    }
    return null;
}

/** [předmět, text] tipu; $step 'class' rozliší „bez třídy“ a „prázdná třída“ podle $hasClass */
function pv_tip_mail(string $step, bool $hasClass, string $unsub): array {
    $end = "\n\nKdyž si nebudete vědět rady, stačí odpovědět na tento e-mail.\n\nS pozdravem\nMarek Šrajer\nSrmaLingua\n\n"
        . "Další tipy pro učitele nechcete dostávat? Odhlásit: " . $unsub . "\n";
    if ($step === 'class' && !$hasClass) {
        return ['Tip pro učitele: první třída v SrmaLingua za dvě minuty', "Dobrý den,\n\n"
            . "děkujeme, že jste si založili učitelský účet v SrmaLingua. Nejrychlejší začátek se žáky je založit třídu:\n\n"
            . "1. Přihlaste se na www.srma.cz a v menu otevřete Učitelský profil.\n"
            . "2. Na záložce Třídy napište název třídy (např. 8.A angličtina), vyberte jazyk a klikněte na Založit. Nabízí se jazyk, který máte v aplikaci právě zapnutý, nebo Angličtina pro malé.\n"
            . "3. Žákům pošlete kód třídy. Zadají ho po přihlášení v Komunitě v části Třída.\n\n"
            . "Pak uvidíte přezdívky a postup žáků a můžete jim zadávat úkoly." . $end];
    }
    if ($step === 'class') {
        return ['Tip pro učitele: jak dostat žáky do třídy', "Dobrý den,\n\n"
            . "Vaše třída v SrmaLingua je připravená, jen do ní zatím nikdo nevstoupil. Žákům stačí poslat kód třídy:\n\n"
            . "1. V Učitelském profilu na záložce Třídy najdete u třídy její kód a tlačítko Kopírovat pozvánku – text pozvánky pak stačí žákům poslat.\n"
            . "2. Žák se na www.srma.cz přihlásí (účet je zdarma), otevře Komunitu, v části Třída zadá kód a je ve třídě.\n\n"
            . "Pro nejmenší je třída Angličtina pro malé: děti do ní vstupují přes dětský profil, který jim založí rodič." . $end];
    }
    if ($step === 'quiz') {
        return ['Tip pro učitele: kvíz do hodiny bez přípravy', "Dobrý den,\n\n"
            . "v SrmaLingua si můžete pustit kvíz na tabuli, nebo ho dát žákům na doma. Nemusíte nic připravovat:\n\n"
            . "1. V Učitelském profilu otevřete záložku Hotové kvízy a vyberte lekci. Kvíz se sestaví ze slovíček a vět té lekce.\n"
            . "2. Spusťte ho živě: žáci se připojí kódem na svých zařízeních, i bez účtu, a výsledky vidíte hned.\n"
            . "3. Nebo ho dejte na doma: žáci dostanou odkaz a hrát ho můžou 7 dní.\n\n"
            . "Vlastní kvíz vytvoříte tlačítkem ＋ Nový kvíz." . $end];
    }
    return ['Tip pro učitele: pracovní listy a výsledky třídy', "Dobrý den,\n\n"
        . "ještě dva tipy, které učitelům šetří čas:\n\n"
        . "• Pracovní listy k tisku: pro menší děti www.srma.cz/?pracovni-listy, pro starší žáky www.srma.cz/?pracovni-listy=starsi (je potřeba být přihlášený).\n"
        . "• Výsledky třídy do Excelu: v Učitelském profilu na záložce Třídy otevřete třídu a klikněte na Stáhnout výsledky třídy.\n\n"
        . "Aplikace je pro Vás i Vaše žáky zdarma a bez reklam." . $end];
}

/** Volá hl_run: mezi 9. a 18. hodinou pošle dnešní tipy (každý učitel nejvýš jeden e-mail za den) */
function pv_tips_send(PDO $db, int $now): int {
    $h = (int)date('G', $now);
    if ($h < 9 || $h >= 18) {
        return 0;
    }
    $db->exec('CREATE TABLE IF NOT EXISTS teacher_tips (user_id INT NOT NULL, step VARCHAR(10) NOT NULL, sent_at DATETIME NOT NULL, sent TINYINT NOT NULL DEFAULT 1, PRIMARY KEY (user_id, step))');
    $key = (string)$db->query("SELECT value FROM app_content WHERE name = 'cron_key'")->fetchColumn();
    if ($key === '') {
        return 0;
    }
    $st = $db->prepare("SELECT u.id, u.email, u.data, MAX(r.decided_at) approved FROM teacher_requests r JOIN users u ON u.id = r.user_id
        WHERE r.status = 'approved' AND u.role = 'Učitel' AND r.decided_at >= ? AND u.id NOT IN (SELECT user_id FROM test_accounts) GROUP BY u.id, u.email, u.data");
    $st->execute([PV_TIPS_FROM]);
    $sent = 0;
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $u) {
        $id = (int)$u['id'];
        $data = json_decode((string)$u['data'], true) ?: [];
        if (($data['teacherTips'] ?? true) === false || !filter_var($u['email'], FILTER_VALIDATE_EMAIL)) {
            continue;
        }
        $q = $db->prepare('SELECT step, sent_at FROM teacher_tips WHERE user_id = ?');
        $q->execute([$id]);
        $rows = $q->fetchAll(PDO::FETCH_KEY_PAIR);
        if (array_filter($rows, fn($at) => substr((string)$at, 0, 10) === date('Y-m-d', $now))) {
            continue; // dnes už něco dostal
        }
        $one = function (string $sql) use ($db, $id) {
            $s = $db->prepare($sql);
            $s->execute([$id]);
            return (int)$s->fetchColumn();
        };
        $hasClass = $one('SELECT COUNT(*) FROM school_classes WHERE teacher_id = ?') > 0;
        $hasMembers = $one('SELECT COUNT(*) FROM school_members m JOIN school_classes c ON c.id = m.class_id WHERE c.teacher_id = ?') > 0;
        $hasQuiz = $one('SELECT COUNT(*) FROM quizzes WHERE owner_id = ?') + $one('SELECT COUNT(*) FROM quiz_games WHERE owner_id = ?') > 0;
        $next = pv_tip_next((int)floor(($now - strtotime((string)$u['approved'])) / 86400), array_keys($rows), $hasClass, $hasMembers, $hasQuiz);
        if (!$next) {
            continue;
        }
        [$step, $useful] = $next;
        $ok = false;
        if ($useful) {
            [$subject, $text] = pv_tip_mail($step, $hasClass, 'https://www.srma.cz/api/cron.php?action=unsubscribe&k=tt&u=' . $id . '&t=' . srma_tips_token($key, $id));
            $headers = implode("\r\n", ['MIME-Version: 1.0', 'From: =?UTF-8?B?' . base64_encode('SrmaLingua') . '?= <noreply@srma.cz>', 'Reply-To: ' . PV_DANKE,
                'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64']);
            $ok = srma_send_mail('noreply@srma.cz', (string)$u['email'], '=?UTF-8?B?' . base64_encode($subject) . '?=', chunk_split(base64_encode($text)), $headers);
            $sent += $ok ? 1 : 0;
        }
        if ($ok || !$useful) {
            $db->prepare('INSERT IGNORE INTO teacher_tips (user_id, step, sent_at, sent) VALUES (?, ?, ?, ?)')->execute([$id, $step, date('Y-m-d H:i:s', $now), $useful ? 1 : 0]);
        }
    }
    return $sent;
}
