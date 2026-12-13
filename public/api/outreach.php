<?php
/**
 * SrmaLingua – oslovení škol e-mailem (várky 20 / 30 / 40 škol za pracovní den)
 *
 * Odesílá ze schránky skoly@srma.cz přes SMTP Seznamu (DKIM), každé škole zvlášť,
 * s PDF prezentací v příloze a se skrytou kopií do skoly@srma.cz.
 * Heslo schránky: api/mail-config.php  ['skoly@srma.cz' => '…'] (jen na serveru).
 * Seznam škol a PDF: api/oslovovani/ (zablokované .htaccess).
 *
 * Vše chráněno klíčem plánovače (app_content.cron_key):
 *   GET outreach.php?action=run&key=…                pošle další dávku dnešní várky (plánovač po–pá, 8:00–11:50 po 10 min)
 *   GET outreach.php?action=status&key=…             stav, počty, posledních 50 záznamů
 *   GET outreach.php?action=pause&key=…  / resume    zastaví / znovu spustí odesílání
 *   GET outreach.php?action=exclude&key=…&email=…    školu už neoslovovat (odpověděla „ne“)
 *   GET outreach.php?action=test&key=…&to=a,b        zkušební e-mail (jen mail-tester.com, srma.cz, mareksrajer.cz); &reminder=1 = připomínka
 *   GET outreach.php?action=inbox&key=…              zkontroluje odpovědi ve skoly@ (jinak se dělá sám při prvním run dne)
 *   GET outreach.php?action=go                       bez klíče: odkaz z e-mailu, započítá klik a přesměruje na www.srma.cz
 *
 * Připomínka: 14 dní po prvním e-mailu, jen školám, které neodpověděly. Bez přílohy, ve stejném vlákně.
 * Odpovědi: při prvním run dne se přes IMAP projdou odpovědi ve skoly@ (14 dní zpět), škola se označí
 * jako „odpověděla“ (žádná připomínka), nové odpovědi jdou souhrnem na OUT_DIGEST_TO.
 * Vánoční pauza: OUT_PAUSE_FROM – OUT_PAUSE_TO se nic neposílá.
 */

if (!defined('OUT_LIB_ONLY')) {
    define('SRMA_NO_SESSION', true);
}
if (!function_exists('str_starts_with')) {
    function str_starts_with(string $h, string $n): bool {
        return strncmp($h, $n, strlen($n)) === 0;
    }
}
require_once __DIR__ . '/db.php';
require_once __DIR__ . '/outreach-plan.php';

const OUT_FROM = 'skoly@srma.cz';
const OUT_FROM_NAME = 'Marek Šrajer – SrmaLingua';
const OUT_SUBJECT = 'Prosba o předání vyučujícím cizích jazyků: výuková aplikace SrmaLingua';
const OUT_PDF_NAME = 'SrmaLingua-pro-skoly.pdf';
const OUT_PER_RUN = 6;            // e-mailů na jedno spuštění (kvůli časovému limitu PHP)
const OUT_DAY_SIZES = [20, 30, 40, 40, 50, 60, 70, 80, 90, 100];   // náběh po dnech odesílání, potom OUT_DAY_DEFAULT
const OUT_DAY_DEFAULT = 120;
const OUT_REMINDER_FIRST = 1161;  // připomínku dostane jen prvních N škol seznamu (Praha + Středočeský kraj)
const OUT_REMINDER_DAYS = 14;     // kalendářních dní (≈ 10 pracovních) po prvním e-mailu
const OUT_PAUSE_FROM = '2026-12-19';
const OUT_PAUSE_TO = '2027-01-03';
const OUT_DIGEST_TO = 'info@mareksrajer.cz';
const OUT_LINK = 'https://www.srma.cz/api/outreach.php?action=go';
const OUT_FREE_DOMAINS = ['seznam.cz', 'email.cz', 'post.cz', 'centrum.cz', 'atlas.cz', 'volny.cz', 'tiscali.cz', 'quick.cz',
    'gmail.com', 'googlemail.com', 'outlook.com', 'outlook.cz', 'hotmail.com', 'live.com', 'yahoo.com', 'icloud.com', 'me.com', 'azet.sk'];

// Knihovna pro emaily.srma.cz: jen funkce a konstanty, žádná akce
if (defined('OUT_LIB_ONLY')) {
    return;
}

$action = (string)($_GET['action'] ?? '');

// Odkaz z e-mailu: jen započítat a přesměrovat (bez klíče, bez osobních údajů)
if ($action === 'go') {
    try {
        $db = srma_db();
        $db->prepare('INSERT INTO app_content (name, value) VALUES (?, "1") ON DUPLICATE KEY UPDATE value = value + 1')
            ->execute(['outreach_clicks_' . date('Y-m-d')]);
        // kód školy z odkazu (jen náhodný řetězec, nic víc se o návštěvníkovi neukládá)
        $s = (string)($_GET['s'] ?? '');
        if (preg_match('/^[a-f0-9]{12}$/', $s)) {
            $db->prepare('UPDATE outreach_log SET clicks = clicks + 1, clicked_at = COALESCE(clicked_at, NOW()) WHERE click_token = ?')->execute([$s]);
        }
    } catch (Throwable $e) {
    }
    // z=skola: aplikace pak anonymně započítá registraci z rozesílky (funnel reg_ok_skola)
    header('Location: https://www.srma.cz/' . (($_GET['to'] ?? '') === 'ukazka' ? '?ukazka-tridy&z=skola' : '?z=skola'), true, 302);
    exit;
}

$db = srma_db();

function out_dir(): string {
    return __DIR__ . '/oslovovani';
}

function out_key(PDO $db): string {
    $stmt = $db->prepare('SELECT value FROM app_content WHERE name = ?');
    $stmt->execute(['cron_key']);
    return (string)$stmt->fetchColumn();
}

function out_tables(PDO $db): void {
    $db->exec("CREATE TABLE IF NOT EXISTS outreach_log (
        school_id VARCHAR(20) NOT NULL PRIMARY KEY,
        email VARCHAR(190) NOT NULL,
        status VARCHAR(12) NOT NULL,
        sent_at DATETIME NULL,
        send_day DATE NULL,
        detail VARCHAR(255) NULL,
        INDEX (send_day), INDEX (email)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $db->exec('ALTER TABLE outreach_log
        ADD COLUMN IF NOT EXISTS msgid VARCHAR(100) NULL,
        ADD COLUMN IF NOT EXISTS reminder_at DATETIME NULL,
        ADD COLUMN IF NOT EXISTS replied_at DATETIME NULL,
        ADD COLUMN IF NOT EXISTS reply VARCHAR(20) NULL');
    // emaily.srma.cz: kdy přišla poslední odpověď a kdy ji Marek vyřídil (odpověděl / změnil stav) – „K vyřízení“
    $db->exec('ALTER TABLE outreach_log
        ADD COLUMN IF NOT EXISTS last_reply_at DATETIME NULL,
        ADD COLUMN IF NOT EXISTS handled_at DATETIME NULL');
    // odkaz z e-mailu s náhodným kódem školy: kdy ho někdo poprvé otevřel a kolikrát (Zásady: nejvýše 1 rok)
    $db->exec('ALTER TABLE outreach_log
        ADD COLUMN IF NOT EXISTS click_token VARCHAR(16) NULL,
        ADD COLUMN IF NOT EXISTS clicked_at DATETIME NULL,
        ADD COLUMN IF NOT EXISTS clicks INT UNSIGNED NOT NULL DEFAULT 0,
        ADD INDEX IF NOT EXISTS idx_click_token (click_token)');
}

/** Odkaz do e-mailu: s kódem školy, když ho má */
function out_link(?string $token): string {
    return $token ? OUT_LINK . '&s=' . $token : OUT_LINK;
}

function out_paused_today(): bool {
    $d = date('Y-m-d');
    return $d >= OUT_PAUSE_FROM && $d <= OUT_PAUSE_TO;
}

function out_state(PDO $db): array {
    $stmt = $db->prepare('SELECT value FROM app_content WHERE name = ?');
    $stmt->execute(['outreach_state']);
    $s = json_decode((string)$stmt->fetchColumn(), true);
    return is_array($s) ? $s : ['paused' => false];
}

function out_save_state(PDO $db, array $s): void {
    $db->prepare('INSERT INTO app_content (name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)')
        ->execute(['outreach_state', json_encode($s, JSON_UNESCAPED_UNICODE)]);
}

/** Školy, které mají jít na řadu dřív (id v pořadí přidání; nastavuje emaily.srma.cz). Zvlášť od out_state, ať ho běžící rozesílání nepřepíše. */
function out_priority(PDO $db): array {
    $stmt = $db->prepare('SELECT value FROM app_content WHERE name = ?');
    $stmt->execute(['outreach_priority']);
    $p = json_decode((string)$stmt->fetchColumn(), true);
    return is_array($p) ? array_values(array_filter($p, 'is_string')) : [];
}

function out_set_priority(PDO $db, array $ids): void {
    $db->prepare('INSERT INTO app_content (name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = VALUES(value)')
        ->execute(['outreach_priority', json_encode(array_slice(array_values(array_unique($ids)), 0, 300))]);
}

function out_schools(): array {
    $list = json_decode((string)@file_get_contents(out_dir() . '/skoly.json'), true);
    return is_array($list) ? $list : [];
}

function out_html_escape(string $s): string {
    return htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8');
}

/** Text e-mailu: [prostý text, HTML] */
function out_body(string $salutation, bool $reminder = false, string $link = OUT_LINK): array {
    $paras = $reminder ? [
        'před dvěma týdny jsem Vám psal o bezplatné aplikaci SrmaLingua pro výuku němčiny, angličtiny a španělštiny. Pokud se zpráva k vyučujícím cizích jazyků zatím nedostala, budu vděčný za její předání.',
        'Aplikaci si lze vyzkoušet bez registrace na www.srma.cz, o učitelský účet požádají vyučující v Profilu. Na dotazy rád odpovím na této adrese.',
        'S pozdravem',
    ] : [
        'dovoluji si Vás oslovit s nabídkou bezplatné výukové aplikace SrmaLingua, kterou jsem vytvořil pro žáky základních a středních škol. Byl bych Vám vděčný za její předání vyučujícím cizích jazyků.',
        'Žáci často znají slovíčka, ale chybí jim jistota ve stavbě věty. V SrmaLingua proto věty skládají z kartiček, kde mají jména, slovesa a ostatní slovní druhy každé svou barvu, a slovosled si tak osvojují názorně, bez psaní na klávesnici.',
        ['Žáci v aplikaci najdou:', [
            'němčinu, angličtinu a španělštinu od úrovně A1 po C1, celkem 169 lekcí',
            'ke každé lekci stručný výklad gramatiky v češtině',
            'zhruba 2 500 nejdůležitějších slovíček v každém jazyce s opakováním v prodlužujících se intervalech',
        ]],
        ['Účet vyučujícího si lze vyžádat v aplikaci v sekci Profil. Po jeho ověření mohou vyučující:', [
            'založit třídu, do které se žáci připojí kódem',
            'zadávat lekce s termínem a sledovat pokrok žáků',
            'používat v hodině kvízy pro společnou práci, které žáci hrají i bez účtu',
        ]],
        'Jak vypadá třída s přehledem žáků po týdnech, si můžete předem a bez registrace prohlédnout na www.srma.cz/?ukazka-tridy.',
        'Aplikace je pro žáky i školu zdarma, bez reklam a bez sledovacích cookies a nevyžaduje licenci. Funguje v prohlížeči na počítači i mobilu a úroveň A1 si lze vyzkoušet bez registrace na www.srma.cz. Žáci mladší 15 let se registrují se souhlasem rodiče.',
        'V příloze zasílám krátkou prezentaci. Pokud by měl některý z vyučujících zájem aplikaci vyzkoušet se svou třídou, může mi napsat na skoly@srma.cz a rád mu pomohu se začátkem.',
        'Děkuji za Váš čas.',
        'S pozdravem',
    ];
    $footer = $reminder
        ? 'Pokud o nabídku nemáte zájem, odpovězte prosím „ne“ a další zprávy už nepošlu.'
        : 'Tuto zprávu jsem poslal na veřejnou kontaktní adresu školy uvedenou v rejstříku škol MŠMT. Pokud si další zprávy nepřejete, odpovězte prosím „ne“ a Vaši adresu už nepoužijeme.';

    $text = $salutation . "\n\n";
    $html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#262A4A">'
        . '<p style="margin:0 0 14px">' . out_html_escape($salutation) . '</p>';
    foreach ($paras as $p) {
        if (is_array($p)) {
            $text .= $p[0] . "\n";
            $html .= '<p style="margin:0 0 4px">' . out_html_escape($p[0]) . '</p><ul style="margin:0 0 14px;padding-left:22px">';
            foreach ($p[1] as $li) {
                $text .= '• ' . $li . "\n";
                $html .= '<li>' . out_html_escape($li) . '</li>';
            }
            $text .= "\n";
            $html .= '</ul>';
        } else {
            $text .= $p . "\n\n";
            // odkaz na ukázkovou třídu i hlavní odkaz vedou přes go (počítá se kliknutí), pak se přesměrují
            $h = str_replace('www.srma.cz/?ukazka-tridy', '<a href="' . out_html_escape($link . '&to=ukazka') . '" style="color:#1A8A55">www.srma.cz/?ukazka-tridy</a>', out_html_escape($p));
            $h = preg_replace('~(?<![/">])www\.srma\.cz(?![/<])~', '<a href="' . out_html_escape($link) . '" style="color:#1A8A55">www.srma.cz</a>', $h);
            $html .= '<p style="margin:0 0 14px">' . $h . '</p>';
        }
    }
    $text .= "-- \nMarek Šrajer\nZakladatel SrmaLingua\nwww.srma.cz · skoly@srma.cz\nNěmčina, angličtina a španělština zdarma a bez reklam\n\n" . $footer . "\n";
    $html .= '<p style="margin:0 0 10px;color:#6B7090">--</p>'
        . '<table cellpadding="0" cellspacing="0" style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#262A4A;border-collapse:collapse"><tr>'
        . ($reminder ? '' : '<td style="padding:0 14px 0 0;vertical-align:top"><a href="' . out_html_escape($link) . '"><img src="https://www.srma.cz/icon-192.png" alt="SrmaLingua" width="56" height="56" style="width:56px;height:56px;border-radius:12px;border:0"></a></td>')
        . '<td style="vertical-align:top;border-left:3px solid #2BB673;padding-left:14px">'
        . '<div style="font-size:16px;font-weight:bold">Marek Šrajer</div>'
        . '<div style="color:#6B7090">Zakladatel SrmaLingua</div>'
        . '<div style="margin-top:6px"><a href="' . out_html_escape($link) . '" style="color:#1A8A55;font-weight:bold;text-decoration:none">www.srma.cz</a> · <a href="mailto:skoly@srma.cz" style="color:#1A8A55;text-decoration:none">skoly@srma.cz</a></div>'
        . '<div style="color:#6B7090;margin-top:2px">Němčina, angličtina a španělština zdarma a bez reklam</div>'
        . '</td></tr></table>'
        . '<p style="font-size:11px;color:#8A8AA0;margin:12px 0 0;max-width:520px">' . out_html_escape($footer) . '</p>'
        . '</div>';
    return [$text, $html];
}

function out_b64(string $s): string {
    return chunk_split(base64_encode($s), 76, "\r\n");
}

function out_enc_header(string $s): string {
    return '=?UTF-8?B?' . base64_encode($s) . '?=';
}

/** Celá MIME zpráva (hlavičky + tělo) pro DATA */
function out_message(string $to, string $salutation, string $msgid, ?string $replyTo = null, string $link = OUT_LINK): string {
    $reminder = $replyTo !== null;
    [$text, $html] = out_body($salutation, $reminder, $link);
    $pdf = $reminder ? '' : (string)@file_get_contents(out_dir() . '/' . OUT_PDF_NAME);
    $mixed = 'srmam_' . bin2hex(random_bytes(8));
    $alt = 'srmaa_' . bin2hex(random_bytes(8));
    $headers = [
        'From: ' . out_enc_header(OUT_FROM_NAME) . ' <' . OUT_FROM . '>',
        'To: <' . $to . '>',
        'Reply-To: <' . OUT_FROM . '>',
        'Subject: ' . out_enc_header(($reminder ? 'Re: ' : '') . OUT_SUBJECT),
        'Date: ' . date('r'),
        'Message-ID: <' . $msgid . '>',
        'List-Unsubscribe: <mailto:' . OUT_FROM . '?subject=ne>',
        'MIME-Version: 1.0',
    ];
    if ($replyTo !== null && $replyTo !== '') {
        $headers[] = 'In-Reply-To: <' . $replyTo . '>';
        $headers[] = 'References: <' . $replyTo . '>';
    }
    $headers = [...$headers,
        'Content-Type: multipart/mixed; boundary="' . $mixed . '"',
    ];
    $body = "--$mixed\r\nContent-Type: multipart/alternative; boundary=\"$alt\"\r\n\r\n"
        . "--$alt\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . out_b64($text)
        . "--$alt\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . out_b64($html)
        . "--$alt--\r\n";
    if ($pdf !== '') {
        $body .= "--$mixed\r\nContent-Type: application/pdf; name=\"" . OUT_PDF_NAME . "\"\r\nContent-Transfer-Encoding: base64\r\n"
            . 'Content-Disposition: attachment; filename="' . OUT_PDF_NAME . "\"\r\n\r\n" . out_b64($pdf);
    }
    $body .= "--$mixed--\r\n";
    return implode("\r\n", $headers) . "\r\n\r\n" . $body;
}

/**
 * Odešle jednu zprávu přes SMTP Seznamu. Příjemci: $to + skrytá kopie do skoly@srma.cz.
 * Vrací null při úspěchu, jinak text chyby. Záměrně bez náhradního PHP mail() (ten nemá DKIM).
 */
function out_new_msgid(): string {
    return bin2hex(random_bytes(12)) . '@srma.cz';
}

function out_smtp(string $to, string $message, bool $bcc = true): ?string {
    if (srma_is_test_env()) {
        srma_log('mail_skipped', $to, 'outreach');
        return null;
    }
    $pass = (string)(srma_mail_config()[OUT_FROM] ?? '');
    if ($pass === '') {
        return 'chybí heslo schránky skoly@srma.cz v api/mail-config.php';
    }
    $fp = @stream_socket_client('ssl://smtp.seznam.cz:465', $eno, $estr, 10);
    if (!$fp) {
        return 'spojení: ' . $estr;
    }
    stream_set_timeout($fp, 20);
    $err = null;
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
            $err = trim(preg_replace('/[A-Za-z0-9+\/=]{20,}/', '…', substr($r, 0, 200)));
            return false;
        }
        return true;
    };
    $data = preg_replace('/^\./m', '..', str_replace(["\r\n", "\n"], ["\n", "\r\n"], $message));
    $ok = $cmd('', '220')
        && $cmd('EHLO srma.cz', '250')
        && $cmd('AUTH LOGIN', '334')
        && $cmd(base64_encode(OUT_FROM), '334')
        && $cmd(base64_encode($pass), '235')
        && $cmd('MAIL FROM:<' . OUT_FROM . '>', '250')
        && $cmd('RCPT TO:<' . $to . '>', '25')
        && (!$bcc || $cmd('RCPT TO:<' . OUT_FROM . '>', '25'))
        && $cmd('DATA', '354')
        && $cmd(rtrim($data, "\r\n") . "\r\n.", '250');
    @fwrite($fp, "QUIT\r\n");
    fclose($fp);
    return $ok ? null : ($err ?: 'neznámá chyba SMTP');
}

function out_valid_email(string $e): bool {
    return (bool)filter_var($e, FILTER_VALIDATE_EMAIL) && !preg_match('/[\r\n<>]/', $e);
}

function out_simple_message(string $to, string $subject, string $text): string {
    $headers = [
        'From: ' . out_enc_header(OUT_FROM_NAME) . ' <' . OUT_FROM . '>',
        'To: <' . $to . '>',
        'Subject: ' . out_enc_header($subject),
        'Date: ' . date('r'),
        'Message-ID: <' . out_new_msgid() . '>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
    ];
    return implode("\r\n", $headers) . "\r\n\r\n" . out_b64($text);
}

/** Dekóduje hlavičku (=?UTF-8?…?=) */
function out_hdr(string $raw, string $name): string {
    if (!preg_match('/^' . $name . ':[ \t]*((?:[^\r\n]*)(?:\r?\n[ \t][^\r\n]*)*)/mi', $raw, $m)) {
        return '';
    }
    $v = preg_replace('/\r?\n[ \t]+/', ' ', $m[1]);
    $d = @iconv_mime_decode($v, ICONV_MIME_DECODE_CONTINUE_ON_ERROR, 'UTF-8');
    return trim($d !== false ? $d : $v);
}

function out_decode_part(string $body, string $cte, string $ctype): string {
    $cte = strtolower(trim($cte));
    if ($cte === 'base64') {
        $b = preg_replace('/[^A-Za-z0-9+\/=]/', '', $body);
        $b = substr($b, 0, intdiv(strlen($b), 4) * 4);
        $body = (string)base64_decode($b);
    } elseif ($cte === 'quoted-printable') {
        $body = quoted_printable_decode($body);
    }
    if (preg_match('/charset="?([A-Za-z0-9_\-]+)/i', $ctype, $m) && strtolower($m[1]) !== 'utf-8') {
        $c = @iconv($m[1], 'UTF-8//IGNORE', $body);
        if ($c !== false) {
            $body = $c;
        }
    }
    if (stripos($ctype, 'text/html') !== false) {
        $body = html_entity_decode(strip_tags(preg_replace('/<(br|\/p|\/div)[^>]*>/i', "\n", $body)), ENT_QUOTES | ENT_HTML5, 'UTF-8');
    }
    return $body;
}

/** Text odpovědi (prostý text, bez citace) z hlaviček a začátku těla */
function out_plain(string $hdr, string $text): string {
    $ctype = out_hdr($hdr, 'Content-Type');
    $cte = out_hdr($hdr, 'Content-Transfer-Encoding');
    $out = '';
    if (stripos($ctype, 'multipart/') === 0) {
        $best = '';
        foreach (preg_split('/\r?\n--[^\r\n]+\r?\n/', "\n" . $text) as $part) {
            $split = preg_split('/\r?\n\r?\n/', $part, 2);
            if (count($split) < 2) {
                continue;
            }
            [$ph, $pb] = $split;
            $pct = out_hdr($ph, 'Content-Type');
            if (stripos($pct, 'text/plain') !== false) {
                $out = out_decode_part($pb, out_hdr($ph, 'Content-Transfer-Encoding'), $pct);
                break;
            }
            if ($best === '' && stripos($pct, 'text/html') !== false) {
                $best = out_decode_part($pb, out_hdr($ph, 'Content-Transfer-Encoding'), $pct);
            }
        }
        if ($out === '') {
            $out = $best;
        }
    } else {
        $out = out_decode_part($text, $cte, $ctype);
    }
    $lines = [];
    foreach (preg_split('/\r?\n/', $out) as $l) {
        $t = trim($l);
        if ($t === '' && !$lines) {
            continue;
        }
        if (str_starts_with($t, '>') || preg_match('/^(-----|Dne .{5,80}napsal|On .{5,80}wrote|Od:|From:)/u', $t)) {
            break;
        }
        $lines[] = $t;
    }
    return trim(preg_replace("/\n{3,}/", "\n\n", implode("\n", $lines)));
}

/** IMAP: odpovědi ve skoly@ za posledních $days dní (mimo vlastní kopie). Vrací pole zpráv, nebo text chyby. */
function out_imap_fetch(int $days) {
    $pass = (string)(srma_mail_config()[OUT_FROM] ?? '');
    if ($pass === '') {
        return 'chybí heslo schránky';
    }
    $fp = @stream_socket_client('ssl://imap.seznam.cz:993', $eno, $estr, 15);
    if (!$fp) {
        return 'IMAP spojení: ' . $estr;
    }
    stream_set_timeout($fp, 30);
    $n = 0;
    $readResp = function (string $tag) use ($fp): array {
        $items = [];
        while (true) {
            $line = fgets($fp);
            if ($line === false) {
                return [['line' => 'EOF', 'lits' => []]];
            }
            $item = ['line' => $line, 'lits' => []];
            while (preg_match('/\{(\d+)\}\r?\n$/', $line, $m)) {
                $len = (int)$m[1];
                $lit = '';
                while (strlen($lit) < $len) {
                    $chunk = fread($fp, $len - strlen($lit));
                    if ($chunk === false || $chunk === '') {
                        break 2;
                    }
                    $lit .= $chunk;
                }
                $item['lits'][] = $lit;
                $line = (string)fgets($fp);
                $item['line'] .= $line;
            }
            $items[] = $item;
            if (str_starts_with($item['line'], $tag . ' ')) {
                return $items;
            }
        }
    };
    $cmd = function (string $c) use ($fp, &$n, $readResp): array {
        $n++;
        $tag = 'S' . $n;
        fwrite($fp, $tag . ' ' . $c . "\r\n");
        $r = $readResp($tag);
        $last = end($r)['line'];
        return ['ok' => str_starts_with($last, $tag . ' OK'), 'items' => $r, 'last' => trim($last)];
    };
    fgets($fp); // pozdrav serveru
    $q = fn(string $v) => '"' . addcslashes($v, "\"\\") . '"';
    $r = $cmd('LOGIN ' . $q(OUT_FROM) . ' ' . $q($pass));
    if (!$r['ok']) {
        fclose($fp);
        return 'IMAP přihlášení selhalo';
    }
    $r = $cmd('SELECT INBOX');
    if (!$r['ok']) {
        fclose($fp);
        return 'IMAP SELECT: ' . mb_substr($r['last'], 0, 120);
    }
    $since = date('d-M-Y', strtotime('-' . $days . ' days'));
    $r = $cmd('UID SEARCH SINCE ' . $since . ' NOT FROM ' . $q(OUT_FROM));
    $uids = [];
    foreach ($r['items'] as $it) {
        if (preg_match('/^\* SEARCH([\d ]*)/', $it['line'], $m)) {
            $uids = array_merge($uids, array_filter(array_map('intval', preg_split('/\s+/', trim($m[1])))));
        }
    }
    $msgs = [];
    foreach (array_chunk($uids, 50) as $chunk) {
        $r = $cmd('UID FETCH ' . implode(',', $chunk) . ' (UID BODY.PEEK[HEADER.FIELDS (FROM SUBJECT MESSAGE-ID CONTENT-TYPE CONTENT-TRANSFER-ENCODING AUTO-SUBMITTED X-AUTOREPLY X-AUTORESPOND PRECEDENCE)] BODY.PEEK[TEXT]<0.6000>)');
        foreach ($r['items'] as $it) {
            if (!preg_match('/^\* \d+ FETCH .*?UID (\d+)/s', $it['line'], $m) || !$it['lits']) {
                continue;
            }
            $hdr = '';
            $text = '';
            foreach ($it['lits'] as $lit) {
                if ($hdr === '' && preg_match('/^(From|Subject|Content-Type):/mi', $lit) && strlen($lit) < 3000 && preg_match('/^(From|Subject):/mi', $lit)) {
                    $hdr = $lit;
                } else {
                    $text = $lit;
                }
            }
            $msgs[] = ['uid' => (int)$m[1], 'hdr' => $hdr, 'text' => $text];
        }
    }
    $cmd('LOGOUT');
    fclose($fp);
    return $msgs;
}

/** Automatická odpověď (mimo kancelář, dovolená…) – nepočítá se jako odpověď školy */
function out_is_auto(string $hdr, string $subject, string $body = ''): bool {
    $as = strtolower(out_hdr($hdr, 'Auto-Submitted'));
    if (($as !== '' && $as !== 'no') || out_hdr($hdr, 'X-Autoreply') !== '' || out_hdr($hdr, 'X-Autorespond') !== ''
        || preg_match('/auto_reply/i', out_hdr($hdr, 'Precedence'))) {
        return true;
    }
    $re = '/automatick\w* (odpov|generovan)|auto[- ]?reply|automatic reply|out of (the )?office|mimo (kancel|úřad|pracovi)|nepřítomn|na dovolen|abwesen/iu';
    return (bool)(preg_match($re, $subject) || preg_match($re, mb_substr($body, 0, 300)));
}

/** Projde schránku a uloží, kdy se to stalo; vrací čerstvý stav. $day = den, za který platí kontrola před odesíláním (jen z běhu rozesílky). */
function out_inbox_refresh(PDO $db, array $state, ?string $day = null): array {
    [, $inboxErr] = out_check_inbox($db, $state);
    // kontrola schránky trvá desítky sekund: mezitím mohl Marek rozesílání pozastavit – uložíme jen údaje o schránce
    $seen = $state['imap_seen'] ?? null;
    $state = out_state($db);
    if ($day !== null) {
        $state['inbox_day'] = $day;
    }
    $state['inbox_ts'] = time();
    $state['inbox_error'] = $inboxErr;
    if ($seen !== null) {
        $state['imap_seen'] = $seen;
    }
    out_save_state($db, $state);
    return $state;
}

/** Projde odpovědi, označí školy, pošle souhrn nových. Vrací [počet nových, chyba|null]. */
function out_check_inbox(PDO $db, array &$state): array {
    $msgs = out_imap_fetch(OUT_REMINDER_DAYS + 7);
    if (is_string($msgs)) {
        return [0, $msgs];
    }
    $byEmail = [];
    $byDomain = [];
    $names = [];
    foreach (out_schools() as $s) {
        $e = mb_strtolower(trim((string)$s['email']));
        $byEmail[$e][] = (string)$s['id'];
        $dom = substr(strrchr($e, '@') ?: '', 1);
        if ($dom !== '' && !in_array($dom, OUT_FREE_DOMAINS, true)) {
            $byDomain[$dom][] = (string)$s['id'];
        }
        $names[(string)$s['id']] = (string)($s['nazev'] ?? $e);
    }
    $seen = array_flip(array_map('strval', $state['imap_seen'] ?? []));
    $digest = [];
    $autoIds = [];
    $realIds = [];
    $upd = $db->prepare('UPDATE outreach_log SET replied_at = COALESCE(replied_at, NOW()), last_reply_at = NOW(), reply = ? WHERE school_id = ? AND (reply IS NULL OR reply = "reply")');
    foreach ($msgs as $msg) {
        $from = out_hdr($msg['hdr'], 'From');
        $subject = out_hdr($msg['hdr'], 'Subject');
        $fromEmail = mb_strtolower(preg_match('/<([^>]+)>/', $from, $m) ? $m[1] : trim($from));
        $body = out_plain($msg['hdr'], $msg['text']);
        $first = mb_strtolower(trim(strtok($body . "\n", "\n")), 'UTF-8');
        $subj = mb_strtolower(trim(preg_replace('/^((re|odp|aw|fw|fwd)\s*:\s*)+/i', '', $subject)), 'UTF-8');
        $ids = [];
        // nedoručitelnost (Seznam ji posílá s Auto-Submitted) musí mít přednost před automatickou odpovědí
        if (preg_match('/mailer-daemon|postmaster|mail delivery/i', $from) || preg_match('/undeliver|nedoru[čc]|delivery status|returned mail|failure notice/i', $subject)) {
            $kind = 'bounce';
            if (preg_match_all('/[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}/', $msg['hdr'] . "\n" . $msg['text'], $mm)) {
                foreach (array_unique(array_map('mb_strtolower', $mm[0])) as $e) {
                    $ids = array_merge($ids, $byEmail[$e] ?? []);
                }
            }
        } elseif (out_is_auto($msg['hdr'], $subject, $body)) {
            $kind = 'auto';
            $ids = $byEmail[$fromEmail] ?? [];
            if (!$ids) {
                $dom = substr(strrchr($fromEmail, '@') ?: '', 1);
                $ids = $byDomain[$dom] ?? [];
            }
        } else {
            $kind = ($subj === 'ne' || preg_match('/^ne\b[\s,.!]*((d[ěe]kuj\w*|nem[áa]me z[áa]jem)[\s,.!]*)?$/u', $first)) ? 'ne' : 'reply';
            $ids = $byEmail[$fromEmail] ?? [];
            if (!$ids) {
                $dom = substr(strrchr($fromEmail, '@') ?: '', 1);
                $ids = $byDomain[$dom] ?? [];
            }
        }
        $ids = array_values(array_unique($ids));
        if ($kind === 'auto') {
            $autoIds = array_merge($autoIds, $ids);
            continue; // do souhrnu ani do stavu školy nejde
        }
        foreach ($ids as $id) {
            $realIds[$id] = true;
        }
        // podle Message-ID: přesunutá zpráva dostane nové UID a jinak by přišla v souhrnu znovu (starší záznamy jsou UID)
        $key = out_seen_key(out_hdr($msg['hdr'], 'Message-ID'), $msg['uid']);
        if (!isset($seen[$key]) && !isset($seen[(string)$msg['uid']])) {
            foreach ($ids as $id) {
                $upd->execute([$kind, $id]);
            }
            $label = ['ne' => 'NE – nechtějí další zprávy', 'bounce' => 'NEDORUČENO', 'reply' => 'ODPOVĚĎ'][$kind];
            $schoolNames = $ids ? implode('; ', array_map(fn($i) => $names[$i] ?? $i, $ids)) : 'škola nerozpoznána (připomínku případně vyřadit ručně)';
            $digest[] = $label . "\nOd: " . $from . "\nPředmět: " . $subject . "\nŠkola: " . $schoolNames
                . ($kind === 'bounce' ? '' : "\n\n" . mb_substr($body, 0, 600)) . "\n";
        }
        $seen[$key] = true;
    }
    // škola, které přišla jen automatická odpověď (do 27. 11. 2026 se brala jako odpověď), se vrátí mezi čekající na připomínku; ruční stavy zůstanou.
    // Jen odpovědi zapsané před opravou – novější „odpověď“ je skutečná, i když ji už někdo ze schránky přesunul.
    $reset = $db->prepare('UPDATE outreach_log SET reply = NULL, replied_at = NULL WHERE school_id = ? AND reply = "reply" AND replied_at >= NOW() - INTERVAL 21 DAY AND replied_at < "2026-11-28" AND (detail IS NULL OR detail NOT LIKE "ručně%")');
    foreach (array_unique($autoIds) as $id) {
        if (!isset($realIds[$id])) {
            $reset->execute([$id]);
        }
    }
    $state['imap_seen'] = array_slice(array_keys($seen), -2000);
    if ($digest) {
        $text = "Nové odpovědi ve schránce skoly@srma.cz (" . date('j. n. Y') . "):\n\n"
            . implode("\n----------------------------------------\n\n", $digest)
            . "\nŠkolám, které odpověděly nebo e-mail nedostaly, se připomínka nepošle.\nCelé odpovědi jsou ve schránce skoly@srma.cz.\n";
        out_smtp(OUT_DIGEST_TO, out_simple_message(OUT_DIGEST_TO, 'SrmaLingua – odpovědi škol (' . count($digest) . ')', $text), false);
    }
    return [count($digest), null];
}

// ---------------------------------------------------------------------------
// Ověření klíče plánovače (stejný jako u cron.php)
// ---------------------------------------------------------------------------
$key = out_key($db);
if ($key === '' || !hash_equals($key, (string)($_GET['key'] ?? ''))) {
    srma_fail('Neplatný klíč.', 403);
}
out_tables($db);
@set_time_limit(120);

if ($action === 'status') {
    $state = out_state($db);
    $counts = $db->query('SELECT status, COUNT(*) c FROM outreach_log GROUP BY status')->fetchAll(PDO::FETCH_KEY_PAIR);
    $days = $db->query('SELECT send_day, COUNT(*) c FROM outreach_log WHERE status = "sent" GROUP BY send_day ORDER BY send_day')->fetchAll(PDO::FETCH_KEY_PAIR);
    $last = $db->query('SELECT school_id, email, status, sent_at, reminder_at, replied_at, reply, detail FROM outreach_log ORDER BY COALESCE(sent_at, "1970-01-01") DESC LIMIT 50')->fetchAll();
    srma_json([
        'ok' => true,
        'paused' => !empty($state['paused']),
        'schools' => count(out_schools()),
        'pdf' => is_file(out_dir() . '/' . OUT_PDF_NAME),
        'smtp_configured' => (string)(srma_mail_config()[OUT_FROM] ?? '') !== '',
        'counts' => $counts,
        'per_day' => $days,
        'reminders' => (int)$db->query('SELECT COUNT(*) FROM outreach_log WHERE reminder_at IS NOT NULL')->fetchColumn(),
        'replies' => $db->query('SELECT reply, COUNT(*) c FROM outreach_log WHERE reply IS NOT NULL GROUP BY reply')->fetchAll(PDO::FETCH_KEY_PAIR),
        'clicks' => $db->query('SELECT SUBSTRING(name, 17) d, value FROM app_content WHERE name LIKE "outreach_clicks_%" ORDER BY name')->fetchAll(PDO::FETCH_KEY_PAIR),
        'inbox' => ['day' => $state['inbox_day'] ?? null, 'error' => $state['inbox_error'] ?? null],
        'pause' => [OUT_PAUSE_FROM, OUT_PAUSE_TO],
        'last' => $last,
    ]);
}

if ($action === 'pause' || $action === 'resume') {
    $state = out_state($db);
    $state['paused'] = ($action === 'pause');
    out_save_state($db, $state);
    srma_json(['ok' => true, 'paused' => $state['paused']]);
}

if ($action === 'exclude') {
    $email = mb_strtolower(trim((string)($_GET['email'] ?? '')));
    if (!out_valid_email($email)) {
        srma_fail('Neplatný e-mail.');
    }
    $n = 0;
    foreach (out_schools() as $s) {
        if (mb_strtolower((string)$s['email']) === $email) {
            $db->prepare('INSERT INTO outreach_log (school_id, email, status, detail) VALUES (?, ?, "excluded", "neoslovovat")
                ON DUPLICATE KEY UPDATE status = IF(status = "sent", status, "excluded"), detail = "neoslovovat",
                    replied_at = COALESCE(replied_at, NOW()), reply = "ne"')
                ->execute([(string)$s['id'], $email]);
            $n++;
        }
    }
    srma_json(['ok' => true, 'matched' => $n]);
}

if ($action === 'test') {
    $sent = [];
    foreach (array_filter(array_map('trim', explode(',', (string)($_GET['to'] ?? '')))) as $to) {
        $to = mb_strtolower($to);
        if (!out_valid_email($to) || !preg_match('/@(srv\d+\.mail-tester\.com|srma\.cz|mareksrajer\.cz)$/', $to)) {
            $sent[$to] = 'nepovolená adresa pro test';
            continue;
        }
        $rem = !empty($_GET['reminder']);
        $sent[$to] = out_smtp($to, out_message($to, 'Vážený pane řediteli,', out_new_msgid(), $rem ? '' : null)) ?? 'ok';
    }
    srma_log('outreach_test', implode(',', array_keys($sent)), json_encode($sent, JSON_UNESCAPED_UNICODE));
    srma_json(['ok' => true, 'result' => $sent]);
}

if ($action === 'inbox') {
    $state = out_state($db);
    [$new, $err] = out_check_inbox($db, $state);
    $state['inbox_error'] = $err;
    out_save_state($db, $state);
    srma_json(['ok' => $err === null, 'new' => $new, 'error' => $err]);
}

if ($action === 'run') {
    // dva běhy cronu naráz by stejné škole poslaly e-mail dvakrát
    if ($db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql' && !$db->query("SELECT GET_LOCK('outreach_run', 0)")->fetchColumn()) {
        srma_json(['ok' => true, 'skipped' => 'běží']);
    }
    $state = out_state($db);
    if (!empty($state['paused'])) {
        srma_json(['ok' => true, 'skipped' => 'pozastaveno']);
    }
    $dow = (int)date('N');
    $hour = (int)date('G');
    $sendTime = $dow < 6 && $hour >= 8 && $hour < 12;
    $today = date('Y-m-d');
    // odpovědi projít před prvním odesíláním dne (kdo odpověděl, nedostane připomínku); mimo dopoledne to dělá Hlídač (out_inbox_refresh)
    if ($sendTime && ($state['inbox_day'] ?? '') !== $today) {
        $state = out_inbox_refresh($db, $state, $today);
        if (!empty($state['paused'])) {
            srma_json(['ok' => true, 'skipped' => 'pozastaveno']);
        }
    }
    if (!$sendTime) {
        srma_json(['ok' => true, 'skipped' => 'mimo pracovní dopoledne']);
    }
    if (out_paused_today()) {
        srma_json(['ok' => true, 'skipped' => 'vánoční pauza']);
    }
    if (!is_file(out_dir() . '/' . OUT_PDF_NAME)) {
        srma_fail('Chybí PDF prezentace.', 500);
    }
    $remindersOk = empty($state['inbox_error']);
    // Zásady: údaje o otevření odkazu nejvýše 1 rok od odeslání
    $db->exec('UPDATE outreach_log SET clicked_at = NULL, clicks = 0 WHERE clicks > 0 AND sent_at < DATE_SUB(NOW(), INTERVAL 1 YEAR)');
    // kolikátý den odesíláme → velikost dnešní várky
    $prevDays = (int)$db->query('SELECT COUNT(DISTINCT send_day) FROM outreach_log WHERE status = "sent" AND send_day < CURDATE()')->fetchColumn();
    $quota = OUT_DAY_SIZES[$prevDays] ?? OUT_DAY_DEFAULT;
    $stmt = $db->prepare('SELECT (SELECT COUNT(*) FROM outreach_log WHERE status IN ("sent", "failed") AND send_day = ?)
        + (SELECT COUNT(*) FROM outreach_log WHERE DATE(reminder_at) = ?)');
    $stmt->execute([$today, $today]);
    $doneToday = (int)$stmt->fetchColumn();
    $left = min(OUT_PER_RUN, $quota - $doneToday);
    if ($left <= 0) {
        srma_json(['ok' => true, 'skipped' => 'dnešní várka hotová', 'quota' => $quota]);
    }
    $result = [];
    $failsInRow = 0;
    $salutations = [];
    $remindIds = [];
    foreach (out_schools() as $i => $s) {
        $salutations[(string)$s['id']] = (string)$s['osloveni'];
        if ($i < OUT_REMINDER_FIRST) {
            $remindIds[(string)$s['id']] = true;
        }
    }
    // 1) připomínky (mají přednost, počítají se do dnešní várky)
    if ($remindersOk) {
        $stmt = $db->prepare('SELECT school_id, email, msgid, click_token FROM outreach_log WHERE status = "sent" AND reminder_at IS NULL
            AND replied_at IS NULL AND send_day <= DATE_SUB(CURDATE(), INTERVAL ' . OUT_REMINDER_DAYS . ' DAY) ORDER BY send_day, sent_at');
        $stmt->execute();
        foreach ($stmt->fetchAll() as $row) {
            $id = (string)$row['school_id'];
            if (empty($remindIds[$id])) {
                continue;
            }
            if ($left <= 0) {
                break;
            }
            $sal = $salutations[$id] ?? 'Dobrý den,';
            $err = out_smtp((string)$row['email'], out_message((string)$row['email'], $sal, out_new_msgid(), (string)($row['msgid'] ?? ''), out_link($row['click_token'] ?? null)));
            $db->prepare('UPDATE outreach_log SET reminder_at = NOW(), detail = ? WHERE school_id = ?')
                ->execute([$err === null ? 'připomínka odeslána' : mb_substr('připomínka: ' . $err, 0, 250), $id]);
            $result[] = ['id' => $id, 'email' => $row['email'], 'reminder' => true, 'ok' => $err === null, 'error' => $err];
            $left--;
            $failsInRow = $err === null ? 0 : $failsInRow + 1;
            if ($failsInRow >= 3) {
                $state['paused'] = true;
                $state['paused_reason'] = '3 chyby po sobě: ' . mb_substr((string)$err, 0, 150);
                out_save_state($db, $state);
                srma_json(['ok' => false, 'paused' => true, 'result' => $result]);
            }
            sleep(2);
        }
    }
    // 2) nové školy
    $handled = $db->query('SELECT school_id FROM outreach_log')->fetchAll(PDO::FETCH_COLUMN);
    $handled = array_flip(array_map('strval', $handled));
    foreach (out_order(out_schools(), out_priority($db)) as $s) {
        if ($left <= 0) {
            break;
        }
        $id = (string)$s['id'];
        if (isset($handled[$id])) {
            continue;
        }
        $email = mb_strtolower(trim((string)$s['email']));
        if (!out_valid_email($email)) {
            $db->prepare('INSERT INTO outreach_log (school_id, email, status, detail) VALUES (?, ?, "skipped", "neplatná adresa")')->execute([$id, $email]);
            continue;
        }
        $msgid = out_new_msgid();
        $token = bin2hex(random_bytes(6));
        $err = out_smtp($email, out_message($email, (string)$s['osloveni'], $msgid, null, out_link($token)));
        $db->prepare('INSERT INTO outreach_log (school_id, email, status, sent_at, send_day, detail, msgid, click_token) VALUES (?, ?, ?, NOW(), ?, ?, ?, ?)')
            ->execute([$id, $email, $err === null ? 'sent' : 'failed', $today, $err === null ? null : mb_substr($err, 0, 250), $msgid, $token]);
        $result[] = ['id' => $id, 'email' => $email, 'ok' => $err === null, 'error' => $err];
        $left--;
        $failsInRow = $err === null ? 0 : $failsInRow + 1;
        if ($failsInRow >= 3) {
            // něco je špatně (heslo, blokace) – raději zastavit a nic dalšího nezkoušet
            $state['paused'] = true;
            $state['paused_reason'] = '3 chyby po sobě: ' . mb_substr((string)$err, 0, 150);
            out_save_state($db, $state);
            break;
        }
        sleep(2);
    }
    srma_log('outreach_run', $today, json_encode(['sent' => count(array_filter($result, fn($r) => $r['ok'])), 'quota' => $quota, 'inbox_error' => $state['inbox_error'] ?? null], JSON_UNESCAPED_UNICODE));
    srma_json(['ok' => true, 'quota' => $quota, 'result' => $result]);
}

srma_fail('Neznámá akce.');
