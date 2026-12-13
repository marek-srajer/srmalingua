<?php
/**
 * SrmaLingua – týdenní souhrn pro rodiče (spouští cron.php?action=reminders v neděli).
 * Rodič s dětskými profily dostane jednou za týden přehled: lekce a hvězdičky za týden, celkem, slova k opakování.
 * Jen když se aspoň jedno dítě v posledních 4 týdnech učilo. Vypnout: data.parentWeekly = false (Profil nebo odkaz v e-mailu).
 */

function srma_parent_token(string $key, int $uid): string {
    return substr(hash_hmac('sha256', 'unsub-parent' . $uid, $key), 0, 24);
}

/** Řádek jednoho dítěte v e-mailu; $kid = ['name', 'week' => [lekce, hvězdičky], 'stars', 'stickers', 'done', 'review' => [slova]] */
function srma_parent_kid_html(array $kid): string {
    $e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
    [$wl, $ws] = $kid['week'];
    $lekce = $wl === 1 ? '1 lekci' : ($wl >= 2 && $wl <= 4 ? $wl . ' lekce' : $wl . ' lekcí');
    $week = $wl > 0 ? 'Tento týden udělal(a) <strong>' . $lekce . '</strong> a získal(a) <strong>' . $ws . ' ⭐</strong>.' : 'Tento týden se neučil(a).';
    $review = $kid['review'] ? '<br />Slova k opakování: <strong>' . $e(implode(', ', array_slice($kid['review'], 0, 8))) . '</strong>' : '';
    return '<div style="margin:0 0 14px 0;padding:14px 16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">'
        . '<div style="font-size:17px;font-weight:800;margin-bottom:4px;">' . $e($kid['name']) . '</div>'
        . $week . '<br />Celkem ' . (int)$kid['stars'] . ' ⭐, ' . (int)$kid['stickers'] . ' nálepek, hotová témata: ' . (int)$kid['done'] . '.' . $review
        . '</div>';
}

function srma_parent_mail(array $kids, string $unsub): array {
    $subject = '📬 Týden v SrmaLingua: jak se učily Vaše děti';
    $html = '<!DOCTYPE html><html lang="cs"><head><meta charset="utf-8"></head><body style="margin:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;">'
        . '<div style="max-width:560px;margin:0 auto;padding:24px 12px;"><div style="background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">'
        . '<div style="background:#10b981;color:#ffffff;padding:20px 24px;font-size:20px;font-weight:800;">📬 Týdenní souhrn</div>'
        . '<div style="padding:24px;font-size:15px;line-height:1.6;color:#334155;">'
        . '<p style="margin:0 0 14px 0;">Dobrý den,</p>'
        . '<p style="margin:0 0 16px 0;">posíláme krátký přehled, jak se Vaše děti tento týden učily v dětském režimu SrmaLingua.</p>'
        . implode('', array_map('srma_parent_kid_html', $kids))
        . '<p style="margin:16px 0 0 0;">Podrobnosti najdete v Profilu v kartě Moje děti. Tam si můžete vytisknout i pracovní listy.</p>'
        . '<p style="margin:22px 0;text-align:center;"><a href="https://www.srma.cz/" style="display:inline-block;padding:12px 26px;background:#10b981;color:#ffffff;text-decoration:none;font-weight:800;border-radius:12px;">Otevřít SrmaLingua</a></p>'
        . '<p style="margin:18px 0 0 0;">Hezký týden!<br /><strong>Tým SrmaLingua</strong></p></div>'
        . '<div style="padding:14px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">'
        . 'Tento e-mail dostáváte, protože jste ve svém účtu vytvořili dětský profil. '
        . '<a href="' . htmlspecialchars($unsub, ENT_QUOTES, 'UTF-8') . '" style="color:#64748b;">Odhlásit odběr</a> (vypnout jde i v Profilu).</div></div></div></body></html>';
    return [$subject, $html];
}

/** Přehled jednoho dítěte z jeho dat a týdnů (posledních 4) */
function srma_parent_kid(array $data, array $weeks): array {
    $k = is_array($data['kids'] ?? null) ? $data['kids'] : [];
    $topics = is_array($k['topics'] ?? null) ? $k['topics'] : [];
    $last = end($weeks) ?: ['lessons' => 0, 'stars' => 0];
    return [
        'name' => (string)($data['kidName'] ?? ''),
        'week' => [(int)$last['lessons'], (int)$last['stars']],
        'month' => array_sum(array_map(fn($w) => (int)$w['lessons'], $weeks)),
        'stars' => max(0, (int)($k['stars'] ?? 0)),
        'stickers' => is_array($k['stickers'] ?? null) ? count($k['stickers']) : 0,
        // hry (pexeso, protiklady, vybarvi, balonky, zmizelo, domecek) nejsou témata – stejně jako přehled v Profilu
        'done' => count(array_filter($topics, fn($t, $id) => is_array($t) && (int)($t['lessons'] ?? 0) >= 3 && !in_array((string)$id, ['pexeso', 'protiklady', 'vybarvi', 'balonky', 'zmizelo', 'domecek'], true), ARRAY_FILTER_USE_BOTH)),
        'review' => is_array($k['review'] ?? null) ? array_map(fn($key) => (string)(explode('|', (string)$key)[1] ?? ''), array_keys($k['review'])) : [],
    ];
}

/** Rozešle souhrny rodičům, kteří ho tento týden ještě nedostali. Vrací počet odeslaných. */
function srma_parent_run(PDO $db, string $key, int $limit = 100): int {
    $db->exec("CREATE TABLE IF NOT EXISTS parent_weekly (
        user_id INT UNSIGNED NOT NULL PRIMARY KEY,
        week_key VARCHAR(10) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    $week = srma_week_key();
    $st = $db->prepare("SELECT p.id, p.email, p.data FROM users p
        LEFT JOIN parent_weekly w ON w.user_id = p.id
        WHERE p.role <> 'Dítě' AND (w.week_key IS NULL OR w.week_key <> ?)
          AND EXISTS (SELECT 1 FROM users c WHERE c.parent_id = p.id AND c.role = 'Dítě')
          AND p.data NOT LIKE '%\"parentWeekly\":false%' AND p.data NOT LIKE '%\"testAccount\":true%'
        ORDER BY p.id LIMIT 300");
    $st->execute([$week]);
    $kidsSt = $db->prepare("SELECT id, data FROM users WHERE parent_id = ? AND role = 'Dítě' ORDER BY id");
    $sent = 0;
    $start = time();
    foreach ($st->fetchAll(PDO::FETCH_ASSOC) as $p) {
        if ($sent >= $limit || time() - $start > 20) {
            break;
        }
        $pd = json_decode((string)$p['data'], true);
        if (!is_array($pd) || ($pd['parentWeekly'] ?? true) === false || !empty($pd['testAccount']) || !filter_var($p['email'], FILTER_VALIDATE_EMAIL)) {
            continue;
        }
        $kidsSt->execute([(int)$p['id']]);
        $kids = [];
        foreach ($kidsSt->fetchAll(PDO::FETCH_ASSOC) as $c) {
            $cd = json_decode((string)$c['data'], true);
            $kids[] = srma_parent_kid(is_array($cd) ? $cd : [], srma_weekly_get($db, (int)$c['id'], 'deti'));
        }
        // nikdo se 4 týdny neučil: e-mail neposíláme (týden se ale zapíše, ať se to nekontroluje znovu)
        $active = array_filter($kids, fn($k) => $k['month'] > 0);
        $uid = (int)$p['id'];
        $ok = true;
        if ($active) {
            $unsub = 'https://www.srma.cz/api/cron.php?action=unsubscribe&k=pw&u=' . $uid . '&t=' . srma_parent_token($key, $uid);
            [$subject, $html] = srma_parent_mail($kids, $unsub);
            $headers = implode("\r\n", [
                'MIME-Version: 1.0',
                'From: =?UTF-8?B?' . base64_encode('SrmaLingua') . '?= <noreply@srma.cz>',
                'Reply-To: <noreply@srma.cz>',
                'List-Unsubscribe: <' . $unsub . '>',
                'Content-Type: text/html; charset=UTF-8',
                'Content-Transfer-Encoding: base64',
            ]);
            $ok = srma_send_mail('noreply@srma.cz', $p['email'], '=?UTF-8?B?' . base64_encode($subject) . '?=', chunk_split(base64_encode($html), 76, "\r\n"), $headers);
            if ($ok) {
                $sent++;
            }
        }
        if ($ok) {
            $db->prepare('INSERT INTO parent_weekly (user_id, week_key) VALUES (?, ?) ON DUPLICATE KEY UPDATE week_key = VALUES(week_key)')->execute([$uid, $week]);
        }
    }
    return $sent;
}
