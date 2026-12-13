<?php
/**
 * SrmaLingua – e-mail po 7 a po 30 dnech bez učení (spouští cron.php?action=reminders).
 * Nečinnost = poslední změna účtu (users.updated_at). Za jednu pauzu nejvýš 2 e-maily;
 * když se člověk vrátí (updated_at je novější než při odeslání), počítá se znovu.
 * Vypnout: data.inactiveEmail = false (Profil nebo odkaz v e-mailu). Děti a testovací účty nic nedostanou.
 */

/** Který e-mail poslat teď: 0 = žádný, 1 = po 7 dnech (ne po 60+), 2 = po 30 dnech (aspoň 14 dní po prvním) */
function srma_inactive_next(int $stage, bool $returned, int $idleDays, int $daysSinceSent): int {
    if ($returned) {
        $stage = 0;
    }
    // kdo se neučí déle než 60 dní a e-mail ještě nedostal, už ho nedostane (text by neseděl)
    if ($stage === 0 && $idleDays >= 7 && $idleDays < 60) {
        return 1;
    }
    if ($stage === 1 && $idleDays >= 30 && $daysSinceSent >= 14) {
        return 2;
    }
    return 0;
}

function srma_inactive_token(string $key, int $uid): string {
    return substr(hash_hmac('sha256', 'unsub-inactive' . $uid, $key), 0, 24);
}

/** Předmět a HTML e-mailu. $course = id jazyka, kde má člověk nejvíc XP; $lessons = dokončené lekce v něm */
function srma_inactive_mail(int $stage, string $course, int $lessons, string $unsub): array {
    $lang = ['de' => 'němčina', 'en' => 'angličtina', 'es' => 'španělština'][$course] ?? '';
    $lang4 = ['de' => 'němčinu', 'en' => 'angličtinu', 'es' => 'španělštinu'][$course] ?? '';
    $url = 'https://www.srma.cz/' . ($lang ? '?kurz=' . $course : '');
    $done = $lessons === 1 ? '1 dokončenou lekci' : ($lessons >= 2 && $lessons <= 4 ? $lessons . ' dokončené lekce' : $lessons . ' dokončených lekcí');
    $where = $lang4 && $lessons > 0 ? ' Naposledy jste se učili ' . $lang4 . ' a máte za sebou ' . $done . '.' : '';
    if ($stage === 1) {
        $subject = '👋 Chybíte nám | SrmaLingua';
        $title = '👋 Chybíte nám';
        $text = 'už týden jste se v <strong>SrmaLingua</strong> neučili.' . $where
            . ' Stačí jedna krátká lekce a navážete tam, kde jste skončili.';
    } else {
        $subject = ($lang ? '📚 Vaše ' . $lang . ' na Vás čeká' : '📚 Vaše slovíčka na Vás čekají') . ' | SrmaLingua';
        $title = '📚 Pořád na Vás čekáme';
        $text = 'už měsíc jste se v <strong>SrmaLingua</strong> neučili.' . $where
            . ' Vaše slovíčka a postup zůstávají uložené, stačí se vrátit. Tohle je poslední připomínka, dokud se zase nezačnete učit.';
    }
    $html = '<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"></head><body style="margin:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">'
        . '<div style="max-width:560px;margin:0 auto;padding:24px 12px;"><div style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">'
        . '<div style="background:#10b981;color:#ffffff;padding:20px 24px;font-size:20px;font-weight:800;">' . $title . '</div>'
        . '<div style="padding:24px;font-size:15px;line-height:1.6;color:#334155;">'
        . '<p style="margin:0 0 14px 0;">Dobrý den,</p>'
        . '<p style="margin:0 0 14px 0;">' . $text . '</p>'
        . '<p style="margin:22px 0;text-align:center;"><a href="' . htmlspecialchars($url, ENT_QUOTES, 'UTF-8') . '" style="display:inline-block;padding:12px 26px;background:#10b981;color:#ffffff;text-decoration:none;font-weight:800;border-radius:12px;">Pokračovat ve výuce</a></p>'
        . '<p style="margin:18px 0 0 0;">Hodně štěstí!<br /><strong>Tým SrmaLingua</strong></p></div>'
        . '<div style="padding:14px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">'
        . 'Tento e-mail dostáváte, protože máte účet v SrmaLingua a delší dobu jste se neučili. '
        . '<a href="' . htmlspecialchars($unsub, ENT_QUOTES, 'UTF-8') . '" style="color:#64748b;">Odhlásit odběr</a> (vypnout jde i v Profilu).</div></div></div></body></html>';
    return [$subject, $html];
}

/** Rozešle e-maily těm, kdo jsou na řadě. Vrací počet odeslaných. */
function srma_inactive_run(PDO $db, string $key, int $limit = 50): int {
    $db->exec("CREATE TABLE IF NOT EXISTS inactive_mail (
        user_id INT UNSIGNED NOT NULL PRIMARY KEY,
        stage TINYINT UNSIGNED NOT NULL,
        active_at DATETIME NOT NULL,
        sent_at DATE NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $rows = $db->query("SELECT u.id, u.email, u.data, u.updated_at, COALESCE(m.stage, 0) AS stage,
            (m.active_at IS NULL OR u.updated_at > m.active_at) AS returned,
            TIMESTAMPDIFF(DAY, u.updated_at, NOW()) AS idle,
            COALESCE(DATEDIFF(CURDATE(), m.sent_at), 0) AS since_sent
        FROM users u LEFT JOIN inactive_mail m ON m.user_id = u.id
        WHERE u.role <> 'Dítě' AND u.updated_at < NOW() - INTERVAL 7 DAY
          AND ((m.user_id IS NULL OR u.updated_at > m.active_at) AND u.updated_at > NOW() - INTERVAL 60 DAY
            OR m.stage = 1 AND u.updated_at <= m.active_at AND u.updated_at < NOW() - INTERVAL 30 DAY AND m.sent_at <= CURDATE() - INTERVAL 14 DAY)
          AND u.data NOT LIKE '%\"inactiveEmail\":false%' AND u.data NOT LIKE '%\"testAccount\":true%'
        ORDER BY u.updated_at DESC LIMIT 200")->fetchAll();
    $sent = 0;
    $start = time();
    foreach ($rows as $r) {
        // freehosting má časový limit: zbytek se pošle zítra
        if ($sent >= $limit || time() - $start > 20) {
            break;
        }
        $next = srma_inactive_next((int)$r['stage'], (bool)$r['returned'], (int)$r['idle'], (int)$r['since_sent']);
        $d = json_decode((string)$r['data'], true);
        if ($next === 0 || !is_array($d) || ($d['inactiveEmail'] ?? true) === false || !empty($d['testAccount'])
            || !filter_var($r['email'], FILTER_VALIDATE_EMAIL)) {
            continue;
        }
        // jazyk s nejvíc XP a počet dokončených lekcí v něm
        $courses = is_array($d['courses'] ?? null) ? $d['courses'] : ['de' => $d];
        $course = '';
        $best = -1;
        foreach ($courses as $id => $c) {
            if (is_array($c) && (int)($c['xp'] ?? 0) > $best) {
                $best = (int)($c['xp'] ?? 0);
                $course = (string)$id;
            }
        }
        $lessons = is_array($courses[$course]['completedLessons'] ?? null) ? count($courses[$course]['completedLessons']) : 0;
        $uid = (int)$r['id'];
        $unsub = 'https://www.srma.cz/api/cron.php?action=unsubscribe&k=in&u=' . $uid . '&t=' . srma_inactive_token($key, $uid);
        [$subject, $html] = srma_inactive_mail($next, $course, $lessons, $unsub);
        $headers = implode("\r\n", [
            'MIME-Version: 1.0',
            'From: =?UTF-8?B?' . base64_encode('SrmaLingua') . '?= <noreply@srma.cz>',
            'Reply-To: <noreply@srma.cz>',
            'List-Unsubscribe: <' . $unsub . '>',
            'Content-Type: text/html; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ]);
        $ok = srma_send_mail('noreply@srma.cz', $r['email'], '=?UTF-8?B?' . base64_encode($subject) . '?=', chunk_split(base64_encode($html), 76, "\r\n"), $headers);
        if ($ok) {
            $db->prepare('INSERT INTO inactive_mail (user_id, stage, active_at, sent_at) VALUES (?, ?, ?, CURDATE())
                ON DUPLICATE KEY UPDATE stage = VALUES(stage), active_at = VALUES(active_at), sent_at = VALUES(sent_at)')
                ->execute([$uid, $next, $r['updated_at']]);
            $sent++;
        }
    }
    return $sent;
}
