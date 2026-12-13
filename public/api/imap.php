<?php
/**
 * IMAP pro emaily.srma.cz (skoly@) a provoz.srma.cz (danke@). Jen knihovna, žádná akce.
 * Potřebuje db.php (srma_mail_config) a outreach.php (OUT_FROM, out_hdr, out_plain).
 */

/** Jednoduchý IMAP klient pro schránky @srma.cz (heslo z mail-config.php; výchozí skoly@srma.cz) */
final class EmImap {
    private $fp;
    private int $n = 0;

    public function __construct(string $user = OUT_FROM) {
        $pass = (string)(srma_mail_config()[$user] ?? '');
        if ($pass === '') {
            throw new RuntimeException('chybí heslo schránky');
        }
        $this->fp = @stream_socket_client('ssl://imap.seznam.cz:993', $eno, $estr, 15);
        if (!$this->fp) {
            throw new RuntimeException('IMAP spojení: ' . $estr);
        }
        stream_set_timeout($this->fp, 30);
        fgets($this->fp);
        if (!$this->cmd('LOGIN ' . self::q($user) . ' ' . self::q($pass))['ok']) {
            throw new RuntimeException('IMAP přihlášení selhalo');
        }
    }

    public static function q(string $v): string {
        return '"' . addcslashes($v, "\"\\") . '"';
    }

    /** Pošle příkaz; $literal = data pro APPEND */
    public function cmd(string $c, ?string $literal = null): array {
        $this->n++;
        $tag = 'E' . $this->n;
        if ($literal !== null) {
            fwrite($this->fp, $tag . ' ' . $c . ' {' . strlen($literal) . "}\r\n");
            $cont = (string)fgets($this->fp);
            if ($cont === '' || $cont[0] !== '+') {
                return ['ok' => false, 'items' => [], 'last' => trim($cont)];
            }
            fwrite($this->fp, $literal . "\r\n");
        } else {
            fwrite($this->fp, $tag . ' ' . $c . "\r\n");
        }
        $items = [];
        while (true) {
            $line = fgets($this->fp);
            if ($line === false) {
                return ['ok' => false, 'items' => $items, 'last' => 'EOF'];
            }
            $item = ['line' => $line, 'lits' => []];
            while (preg_match('/\{(\d+)\}\r?\n$/', $line, $m)) {
                $len = (int)$m[1];
                $lit = '';
                while (strlen($lit) < $len) {
                    $chunk = fread($this->fp, $len - strlen($lit));
                    if ($chunk === false || $chunk === '') {
                        break 2;
                    }
                    $lit .= $chunk;
                }
                $item['lits'][] = $lit;
                $line = (string)fgets($this->fp);
                $item['line'] .= $line;
            }
            $items[] = $item;
            if (str_starts_with($item['line'], $tag . ' ')) {
                return ['ok' => str_starts_with($item['line'], $tag . ' OK'), 'items' => $items, 'last' => trim($item['line'])];
            }
        }
    }

    /** Složky podle významu: inbox, sent, drafts → název */
    public function folders(): array {
        $out = ['inbox' => 'INBOX', 'sent' => null, 'drafts' => null, 'trash' => null];
        foreach ($this->cmd('LIST "" "*"')['items'] as $it) {
            if (!preg_match('/^\* LIST \(([^)]*)\) (?:"[^"]*"|NIL) (.+)$/', trim($it['line']), $m)) {
                continue;
            }
            $flags = strtolower($m[1]);
            $name = trim($m[2]);
            if ($name !== '' && $name[0] === '"') {
                $name = stripcslashes(substr($name, 1, -1));
            }
            $low = strtolower($name);
            if (str_contains($flags, '\\sent') || ($out['sent'] === null && preg_match('/^(sent|odeslan)/', $low))) {
                $out['sent'] = $name;
            }
            if (str_contains($flags, '\\drafts') || ($out['drafts'] === null && preg_match('/^(drafts?|rozepsan|koncept)/', $low))) {
                $out['drafts'] = $name;
            }
            if (str_contains($flags, '\\trash') || ($out['trash'] === null && preg_match('/^(trash|ko[sš])/u', $low))) {
                $out['trash'] = $name;
            }
        }
        return $out;
    }

    /** Zprávy ve složce od/pro adresu za posledních $days dní */
    /** Nejnovější zprávy ve složce za $days dní (nejvýš $max): hlavičky + začátek textu */
    public function recent(string $folder, int $days, int $max = 60): array {
        if (!$this->cmd('SELECT ' . self::q($folder))['ok']) {
            return [];
        }
        $uids = [];
        foreach ($this->cmd('UID SEARCH SINCE ' . date('d-M-Y', strtotime('-' . $days . ' days')))['items'] as $it) {
            if (preg_match('/^\* SEARCH([\d ]*)/', $it['line'], $m)) {
                $uids = array_merge($uids, array_filter(array_map('intval', preg_split('/\s+/', trim($m[1])))));
            }
        }
        $uids = array_slice($uids, -$max);
        if (!$uids) {
            return [];
        }
        $r = $this->cmd('UID FETCH ' . implode(',', $uids) . ' (UID BODY.PEEK[HEADER.FIELDS (FROM SUBJECT DATE MESSAGE-ID CONTENT-TYPE CONTENT-TRANSFER-ENCODING LIST-UNSUBSCRIBE AUTO-SUBMITTED PRECEDENCE)] BODY.PEEK[TEXT]<0.8000>)');
        $out = [];
        foreach ($r['items'] as $it) {
            if (!preg_match('/^\* \d+ FETCH .*?UID (\d+)/s', $it['line'], $m) || !$it['lits']) {
                continue;
            }
            $hdr = '';
            $text = '';
            foreach ($it['lits'] as $lit) {
                if ($hdr === '' && strlen($lit) < 4000 && preg_match('/^(From|Subject|Date):/mi', $lit)) {
                    $hdr = $lit;
                } else {
                    $text = $lit;
                }
            }
            $out[] = ['uid' => (int)$m[1], 'hdr' => $hdr, 'text' => $text];
        }
        return $out;
    }

    public function thread(string $folder, string $email, int $days): array {
        if (!$this->cmd('SELECT ' . self::q($folder))['ok']) {
            return [];
        }
        $since = date('d-M-Y', strtotime('-' . $days . ' days'));
        $r = $this->cmd('UID SEARCH SINCE ' . $since . ' OR FROM ' . self::q($email) . ' TO ' . self::q($email));
        $uids = [];
        foreach ($r['items'] as $it) {
            if (preg_match('/^\* SEARCH([\d ]*)/', $it['line'], $m)) {
                $uids = array_merge($uids, array_filter(array_map('intval', preg_split('/\s+/', trim($m[1])))));
            }
        }
        $uids = array_slice($uids, -30);
        if (!$uids) {
            return [];
        }
        $r = $this->cmd('UID FETCH ' . implode(',', $uids) . ' (UID BODY.PEEK[HEADER.FIELDS (FROM TO SUBJECT DATE MESSAGE-ID CONTENT-TYPE CONTENT-TRANSFER-ENCODING)] BODY.PEEK[TEXT]<0.40000>)');
        $msgs = [];
        foreach ($r['items'] as $it) {
            if (!preg_match('/^\* \d+ FETCH .*?UID (\d+)/s', $it['line'], $m) || !$it['lits']) {
                continue;
            }
            $hdr = '';
            $text = '';
            foreach ($it['lits'] as $lit) {
                if ($hdr === '' && strlen($lit) < 4000 && preg_match('/^(From|Subject|Date):/mi', $lit)) {
                    $hdr = $lit;
                } else {
                    $text = $lit;
                }
            }
            $msgs[] = ['uid' => (int)$m[1], 'hdr' => $hdr, 'text' => $text];
        }
        return $msgs;
    }

    /** Koncepty ve složce (nejnovějších 50): text, adresát, přílohy podle BODYSTRUCTURE, příznak \\Answered = odesláno z aplikace */
    public function drafts(string $folder): array {
        if (!$this->cmd('SELECT ' . self::q($folder))['ok']) {
            return [];
        }
        $uids = [];
        foreach ($this->cmd('UID SEARCH ALL')['items'] as $it) {
            if (preg_match('/^\* SEARCH([\d ]*)/', $it['line'], $m)) {
                $uids = array_merge($uids, array_filter(array_map('intval', preg_split('/\s+/', trim($m[1])))));
            }
        }
        $uids = array_slice($uids, -50);
        if (!$uids) {
            return [];
        }
        $r = $this->cmd('UID FETCH ' . implode(',', $uids) . ' (UID FLAGS BODYSTRUCTURE BODY.PEEK[HEADER.FIELDS (TO SUBJECT DATE IN-REPLY-TO CONTENT-TYPE CONTENT-TRANSFER-ENCODING)] BODY.PEEK[TEXT]<0.40000>)');
        $out = [];
        foreach ($r['items'] as $it) {
            if (!preg_match('/^\* \d+ FETCH .*?UID (\d+)/s', $it['line'], $m) || !$it['lits']) {
                continue;
            }
            $hdr = '';
            $text = '';
            foreach ($it['lits'] as $lit) {
                if ($hdr === '' && strlen($lit) < 4000 && preg_match('/^(To|Subject|Date):/mi', $lit)) {
                    $hdr = $lit;
                } else {
                    $text = $lit;
                }
            }
            preg_match_all('/"(?:file)?name" "([^"]+)"/i', $it['line'], $fm);
            $plain = out_plain($hdr, $text);
            $plain = preg_split('/\n--\s*(\n|$)/', "\n" . $plain, 2)[0]; // bez podpisu (přidá se znovu při odeslání)
            $to = out_hdr($hdr, 'To');
            $out[] = [
                'uid' => (int)$m[1],
                'to' => mb_strtolower(preg_match('/<([^>]+)>/', $to, $tm) ? $tm[1] : trim($to)),
                'subject' => out_hdr($hdr, 'Subject'),
                'date' => ($ts = strtotime(out_hdr($hdr, 'Date'))) ? date('c', $ts) : null,
                'inReplyTo' => trim(out_hdr($hdr, 'In-Reply-To'), '<> '),
                'text' => trim($plain),
                'files' => $fm[1],
                'sent' => stripos($it['line'], '\\Answered') !== false,
            ];
        }
        usort($out, fn($a, $b) => strcmp((string)$b['date'], (string)$a['date']));
        return $out;
    }

    /** Koncept odeslaný z aplikace označí \\Answered (nic se nemaže) */
    public function markSent(string $folder, int $uid): void {
        if ($this->cmd('SELECT ' . self::q($folder))['ok']) {
            $this->cmd('UID STORE ' . $uid . ' +FLAGS (\\Answered)');
        }
    }

    public function close(): void {
        @$this->cmd('LOGOUT');
        @fclose($this->fp);
    }
}
