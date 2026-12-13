<?php
// Oslovování škol: pořadí s předností a plán dnů s připomínkami (public/api/outreach-plan.php): php testy/tOutreachPlan.php
require __DIR__ . '/../public/api/outreach-plan.php';
$fail = [];
$chk = function (string $n, bool $ok) use (&$fail) { if (!$ok) $fail[] = $n; };

// pořadí: přednost nahoře v pořadí přidání, neznámá a dvojitá id se ignorují
$schools = [['id' => 'a'], ['id' => 'b'], ['id' => 'c'], ['id' => 'd']];
$ids = fn($l) => implode(',', array_map(fn($s) => $s['id'], $l));
$chk('order', $ids(out_order($schools, ['c', 'x', 'a', 'c'])) === 'c,a,b,d');
$chk('orderNone', $ids(out_order($schools, [])) === 'a,b,c,d');

$sizes = [20, 30, 40];
$pause = ['2026-12-19', '2027-01-03'];
// pondělí 30. 11. 2026 ráno, 2 dny už odesláno → limit 40; 15 připomínek v pondělí, 50 v úterý (limit 120)
$p = out_schedule(100, 2, 0, '2026-11-30', 9, ['2026-11-30' => 15, '2026-12-01' => 50], $sizes, 120, $pause);
$chk('day1', $p[0] == ['day' => '2026-11-30', 'count' => 25, 'rem' => 15]);
$chk('day2', $p[1] == ['day' => '2026-12-01', 'count' => 70, 'rem' => 50]);
$chk('day3', $p[2] == ['day' => '2026-12-02', 'count' => 5, 'rem' => 0]);
// po 12:00 se dnes už nic nepošle; víkend a vánoční pauza se přeskakují
$p = out_schedule(10, 0, 0, '2026-12-18', 13, [], $sizes, 120, $pause);
$chk('pauseSkip', $p[0]['day'] === '2027-01-04');
// dnes už část várky odešla
$p = out_schedule(50, 0, 15, '2026-11-30', 8, [], $sizes, 120, $pause);
$chk('doneToday', $p[0]['count'] === 5 && $p[1]['day'] === '2026-12-01' && $p[1]['count'] === 30);
// zpožděné připomínky se přenesou
$p = out_schedule(30, 0, 0, '2026-11-30', 8, ['2026-11-20' => 25], $sizes, 120, $pause);
$chk('carry', $p[0]['rem'] === 20 && $p[0]['count'] === 0 && $p[1]['rem'] === 5 && $p[1]['count'] === 25);
// připomínky pro nově oslovené školy (první 2 z fronty) přijdou za 14 dní a vezmou místo novým
$p = out_schedule(5000, 3, 0, '2026-11-30', 8, [], $sizes, 120, $pause, [true, true, false]);
$hit = array_values(array_filter($p, fn($x) => $x['day'] === '2026-12-14'));
$chk('futureRem', $hit && $hit[0]['rem'] === 2);
// odhad dne podle pozice
$plan = [['day' => 'A', 'count' => 2, 'rem' => 0], ['day' => 'B', 'count' => 0, 'rem' => 9], ['day' => 'C', 'count' => 3, 'rem' => 0]];
$chk('eta', out_eta($plan, 0) === 'A' && out_eta($plan, 1) === 'A' && out_eta($plan, 2) === 'C' && out_eta($plan, 4) === 'C' && out_eta($plan, 5) === null);

// zpráva ohlášená jednou: stejný klíč i po přesunu (jiné UID), bez Message-ID podle UID
$chk('seenKey', out_seen_key(' <AbC@x.cz>', 5) === out_seen_key('<abc@x.cz>', 1084) && out_seen_key('', 7) === '7');
echo $fail ? 'OUTREACHPLAN FAIL ' . implode(',', $fail) . "\n" : "OUTREACHPLAN ok\n";
exit($fail ? 1 : 0);
