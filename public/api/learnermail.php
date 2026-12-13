<?php
/**
 * SrmaLingua – týdenní přehled pro dospělé (spouští cron.php?action=reminders v neděli).
 * Dostane ho jen ten, kdo se tento týden učil (weekly_activity, lekce > 0): lekce a XP po jazycích a série.
 * Vypnout: data.learnerWeekly = false (Profil nebo odkaz v e-mailu, k=lw).
 */

function srma_learner_token(string $key, int $uid): string {
    return substr(hash_hmac('sha256', 'unsub-learner' . $uid, $key), 0, 24);
}

/** $week = [kurz => ['lessons' => n, 'xp' => n]] (jen jazyky, ve kterých se učil) */
function srma_learner_mail(array $week, int $streak, string $unsub): array {
    $names = ['de' => 'Němčina', 'en' => 'Angličtina', 'es' => 'Španělština'];
    $lessons = array_sum(array_column($week, 'lessons'));
    $xp = array_sum(array_column($week, 'xp'));
    $lekce = $lessons === 1 ? '1 lekci' : ($lessons >= 2 && $lessons <= 4 ? $lessons . ' lekce' : $lessons . ' lekcí');
    $rows = '';
    foreach ($week as $c => $w) {
        $rows .= '<tr><td style="padding:6px 0;">' . htmlspecialchars($names[$c] ?? $c, ENT_QUOTES, 'UTF-8') . '</td>'
            . '<td style="padding:6px 0;text-align:right;"><strong>' . (int)$w['lessons'] . '</strong> × lekce · <strong>' . (int)$w['xp'] . '</strong> XP</td></tr>';
    }
    $dny = $streak === 1 ? '1 den' : ($streak >= 2 && $streak <= 4 ? $streak . ' dny' : $streak . ' dní');
    $streakLine = $streak > 1
        ? 'Vaše série má <strong>' . $dny . '</strong> v řadě. Stačí jedna lekce denně a poroste dál.'
        : 'Zkuste se učit každý den aspoň chvilku – série dní v řadě motivuje víc, než by se zdálo.';
    $subject = '📈 Váš týden v SrmaLingua: ' . $lekce . ' a ' . $xp . ' XP';
    $html = '<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"></head><body style="margin:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">'
        . '<div style="max-width:560px;margin:0 auto;padding:24px 12px;"><div style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">'
        . '<div style="background:#10b981;color:#ffffff;padding:20px 24px;font-size:20px;font-weight:800;">📈 Váš týden v SrmaLingua</div>'
        . '<div style="padding:24px;font-size:15px;line-height:1.6;color:#334155;">'
        . '<p style="margin:0 0 14px 0;">Dobrý den,</p>'
        . '<p style="margin:0 0 16px 0;">tento týden jste udělal(a) <strong>' . $lekce . '</strong> a získal(a) <strong>' . $xp . ' XP</strong>. Skvělá práce!</p>'
        . '<table style="width:100%;border-collapse:collapse;margin:0 0 16px 0;font-size:15px;">' . $rows . '</table>'
        . '<p style="margin:0 0 16px 0;">' . $streakLine . '</p>'
        . '<p style="margin:22px 0;text-align:center;"><a href="https://www.srma.cz/" style="display:inline-block;padding:12px 26px;background:#10b981;color:#ffffff;text-decoration:none;font-weight:800;border-radius:12px;">Pokračovat v učení</a></p>'
        . '<p style="margin:18px 0 0 0;">Hezký týden!<br /><strong>Tým SrmaLingua</strong></p></div>'
        . '<div style="padding:14px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">'
        . 'Tento přehled chodí jen v týdnech, kdy se učíte. '
        . '<a href="' . htmlspecialchars($unsub, ENT_QUOTES, 'UTF-8') . '" style="color:#64748b;">Odhlásit odběr</a> (vypnout jde i v Profilu).</div></div></div></body></html>';
    return [$subject, $html];
}

/** Nejdelší aktuální série ze všech jazyků účtu */
function srma_learner_streak(array $data): int {
    // skutečná série (už přerušená se nepočítá), stejně jako u večerních připomínek
    return (int)max([0, ...array_column(srma_course_stats($data), 'streak')]);
}

/** Rozešle přehledy těm, kdo se tento týden učili a přehled ještě nedostali. Vrací počet odeslaných. */
function srma_learner_run(PDO $db, string $key, int $limit = 150): int {
    $db->exec("CREATE TABLE IF NOT EXISTS learner_weekly (
        user_id INT UNSIGNED NOT NULL PRIMARY KEY,
        week_key VARCHAR(10) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    srma_weekly_ready($db);
    $week = srma_week_key();
    $st = $db->prepare("SELECT a.user_id, a.course, a.lessons, a.xp FROM weekly_activity a
        LEFT JOIN learner_weekly w ON w.user_id = a.user_id
        WHERE a.week_key = ? AND a.lessons > 0 AND a.course IN ('de','en','es') AND (w.week_key IS NULL OR w.week_key <> ?)
        ORDER BY a.user_id");
    $st->execute([$week, $week]);
    $by = [];
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $r) {
        $by[(int)$r['user_id']][$r['course']] = ['lessons' => (int)$r['lessons'], 'xp' => (int)$r['xp']];
    }
    $userSt = $db->prepare("SELECT email, role, data FROM users WHERE id = ?");
    $sent = 0;
    $start = time();
    foreach ($by as $uid => $courses) {
        if ($sent >= $limit || time() - $start > 20) {
            break;
        }
        $userSt->execute([$uid]);
        $u = $userSt->fetch(PDO::FETCH_ASSOC);
        $d = $u ? json_decode((string)$u['data'], true) : null;
        $skip = !$u || $u['role'] === 'Dítě' || !is_array($d) || ($d['learnerWeekly'] ?? true) === false || !empty($d['testAccount'])
            || !filter_var($u['email'], FILTER_VALIDATE_EMAIL);
        $ok = true;
        if (!$skip) {
            $unsub = 'https://www.srma.cz/api/cron.php?action=unsubscribe&k=lw&u=' . $uid . '&t=' . srma_learner_token($key, $uid);
            [$subject, $html] = srma_learner_mail($courses, srma_learner_streak($d), $unsub);
            $headers = implode("\r\n", [
                'MIME-Version: 1.0',
                'From: =?UTF-8?B?' . base64_encode('SrmaLingua') . '?= <noreply@srma.cz>',
                'Reply-To: <noreply@srma.cz>',
                'List-Unsubscribe: <' . $unsub . '>',
                'Content-Type: text/html; charset=UTF-8',
                'Content-Transfer-Encoding: base64',
            ]);
            $ok = srma_send_mail('noreply@srma.cz', $u['email'], '=?UTF-8?B?' . base64_encode($subject) . '?=', chunk_split(base64_encode($html), 76, "\r\n"), $headers);
            if ($ok) {
                $sent++;
            }
        }
        if ($ok) {
            $db->prepare('INSERT INTO learner_weekly (user_id, week_key) VALUES (?, ?) ON DUPLICATE KEY UPDATE week_key = VALUES(week_key)')->execute([$uid, $week]);
        }
    }
    return $sent;
}
