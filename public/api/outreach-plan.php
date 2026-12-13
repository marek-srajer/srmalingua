<?php
/**
 * Oslovování škol – pořadí a odhad termínů (čisté funkce bez databáze, sdílí je
 * outreach.php i emaily.srma.cz; test testy/tOutreachPlan.php).
 */

/** Školy v pořadí rozesílání: nejdřív ty s předností (v pořadí přidání), pak zbytek seznamu */
function out_order(array $schools, array $priority): array {
    if (!$priority) {
        return $schools;
    }
    $byId = [];
    foreach ($schools as $s) {
        $byId[(string)$s['id']] = $s;
    }
    $first = [];
    foreach ($priority as $id) {
        if (isset($byId[(string)$id]) && !isset($first[(string)$id])) {
            $first[(string)$id] = $byId[(string)$id];
        }
    }
    return array_merge(array_values($first), array_values(array_filter($schools, fn($s) => !isset($first[(string)$s['id']]))));
}

/**
 * Plán dalších dnů: kolik nových škol který den odejde.
 * $remDue = datum => počet připomínek, které ten den přijdou na řadu (mají přednost a berou z denního limitu;
 * co se nevejde, přechází na další den). Odesílá se jen v pracovní dny dopoledne (do 12:00) mimo pauzu.
 * $eligible[i] = true, když i-tá čekající škola (v pořadí rozesílání) dostane i připomínku – ta se pak
 * naplánuje $remDays dní po jejím prvním e-mailu.
 * Vrací [['day' => 'Y-m-d', 'count' => nové, 'rem' => připomínky], …].
 */
function out_schedule(int $remaining, int $prevDays, int $doneToday, string $today, int $hour, array $remDue, array $sizes, int $default, array $pause, array $eligible = [], int $remDays = 14): array {
    $pos = 0;
    $days = [];
    $d = $today;
    $n = $prevDays;
    $carry = 0;
    foreach ($remDue as $day => $c) {
        if ($day < $today) {
            $carry += (int)$c;
        }
    }
    $guard = 0;
    while ($remaining > 0 && $guard++ < 400) {
        $carry += (int)($remDue[$d] ?? 0);
        $work = (int)date('N', strtotime($d)) <= 5 && !($d >= $pause[0] && $d <= $pause[1]);
        if ($work && !($d === $today && $hour >= 12)) {
            $quota = $sizes[$n] ?? $default;
            $left = $d === $today ? max(0, $quota - $doneToday) : $quota;
            $rem = min($carry, $left);
            $carry -= $rem;
            $count = min($remaining, $left - $rem);
            $later = count(array_filter(array_slice($eligible, $pos, $count)));
            if ($later > 0) {
                $due = date('Y-m-d', strtotime($d . ' +' . $remDays . ' days'));
                $remDue[$due] = ($remDue[$due] ?? 0) + $later;
            }
            $pos += $count;
            if ($count > 0 || $rem > 0) {
                $days[] = ['day' => $d, 'count' => $count, 'rem' => $rem];
            }
            $remaining -= $count;
            $n++;
        }
        $d = date('Y-m-d', strtotime($d . ' +1 day'));
    }
    return $days;
}

/** Odhad dne odeslání pro N-tou čekající školu (0 = první na řadě); null = mimo plán */
function out_eta(array $plan, int $position): ?string {
    foreach ($plan as $p) {
        if ($position < $p['count']) {
            return $p['day'];
        }
        $position -= $p['count'];
    }
    return null;
}

/** Klíč zprávy pro „už ohlášeno“: Message-ID (nemění se ani po přesunu zprávy), bez něj UID */
function out_seen_key(string $messageId, int $uid): string {
    $m = strtolower(trim($messageId, " \t<>"));
    return $m !== '' ? $m : (string)$uid;
}
