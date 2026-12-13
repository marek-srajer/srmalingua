<?php
// Hlídač provozu (provoz/api.php): kdy upozornit, „Spraveno“, žádné opakování, nejhorší stav v hodině, text e-mailu.
// Bez sítě a bez odesílání e-mailů (testuje jen hl_evaluate a hl_mail_body).
define('HLIDAC_TEST', true);
require __DIR__ . '/../provoz/api.php';
$db = new PDO('sqlite::memory:', null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
hl_ready($db);
$fail = [];
$chk = function (string $n, bool $ok) use (&$fail) { if (!$ok) $fail[] = $n; };
$ok = array_map(fn() => ['ok', 'v pořádku'], HL_CHECKS);
$run = fn(array $over, string $t) => hl_evaluate($db, array_merge($ok, $over), $t);

$chk('firstOk', $run([], '2026-11-30 10:00:00') === []);
// web: jeden výpadek nebudí, druhý ano, třetí už ne
$chk('web1', $run(['srma' => ['bad', '503']], '2026-11-30 10:10:00') === []);
$a = $run(['srma' => ['bad', '503']], '2026-11-30 10:20:00');
$chk('web2', count($a) === 1 && $a[0]['id'] === 'srma' && !$a[0]['fixed'] && $a[0]['state'] === 'bad');
$chk('web3', $run(['srma' => ['bad', '503']], '2026-11-30 10:30:00') === []);
$a = $run([], '2026-11-30 10:40:00');
$chk('fixed', count($a) === 1 && $a[0]['fixed'] && $a[0]['id'] === 'srma');
$chk('fixedOnce', $run([], '2026-11-30 10:50:00') === []);
// jednorázový výpadek webu po opravě nic nepošle
$run(['srma' => ['bad', 'x']], '2026-11-30 11:00:00');
$chk('blipNoFixMail', $run([], '2026-11-30 11:10:00') === []);
// cron hned; pozor → nefunguje = nové upozornění
$a = $run(['backup' => ['warn', 'stará']], '2026-11-30 11:20:00');
$chk('warnNow', count($a) === 1 && $a[0]['state'] === 'warn');
$a = $run(['backup' => ['bad', 'žádná']], '2026-11-30 11:30:00');
$chk('escalate', count($a) === 1 && $a[0]['state'] === 'bad');
$chk('noDowngradeMail', $run(['backup' => ['warn', 'stará']], '2026-11-30 11:40:00') === []);
// historie: nejhorší stav v hodině 11:00 pro backup = 2, srma = 2 (výpadek v 11:00)
$h = $db->query("SELECT id, state FROM hlidac_hist WHERE hour = '2026-11-30 11:00:00' ORDER BY id")->fetchAll(PDO::FETCH_KEY_PAIR);
$chk('histWorst', ($h['backup'] ?? -1) === 2 && ($h['srma'] ?? -1) === 2 && ($h['cron'] ?? -1) === 0);
$ev = (int)$db->query("SELECT COUNT(*) FROM hlidac_events WHERE id = 'srma'")->fetchColumn();
$chk('events', $ev === 5); // první zápis (ok) + 4 změny: bad, ok, bad, ok
// neznámá kontrola se ignoruje
$chk('unknown', hl_evaluate($db, ['xyz' => ['bad', '?']], '2026-11-30 12:00:00') === []);
// e-mail
[$s, $html] = hl_mail_body([['id' => 'planovac', 'name' => 'planovac.srma.cz', 'state' => 'bad', 'note' => '503', 'fixed' => false]], 9);
$chk('subjBad', $s === '⚠ Hlídač: planovac.srma.cz nefunguje' && str_contains($html, 'NEFUNGUJE') && str_contains($html, '9 z ' . count(HL_CHECKS)));
[$s] = hl_mail_body([['id' => 'srma', 'name' => 'srma.cz', 'state' => 'ok', 'note' => '', 'fixed' => true]], 10);
$chk('subjFixed', $s === '✓ Hlídač: spraveno – srma.cz');
[, $html] = hl_mail_body([['id' => 'x', 'name' => '<b>', 'state' => 'warn', 'note' => '<script>', 'fixed' => false]], 0);
$chk('escape', !str_contains($html, '<script>') && str_contains($html, '&lt;script&gt;'));
// Provoz: týdny, „Komu se ozvat“, stav hlášení
$now = strtotime('2026-11-30 12:00:00'); // pondělí, týden 2026-W49
$w = pv_weeks(12, $now);
$chk('weeks', count($w) === 12 && $w[11]['key'] === '2026-W49' && $w[11]['start'] === '2026-11-30' && $w[0]['key'] === '2026-W38');
$chk('tRequest', pv_teacher_state(true, false, null, [], $now)['state'] === 'request');
$s = pv_teacher_state(false, true, '2026-11-24 10:00:00', [], $now);
$chk('tNoClass', $s['state'] === 'noclass' && count($s['todo']) === 1);
$chk('tNoClassFresh', pv_teacher_state(false, true, '2026-11-29 10:00:00', [], $now)['todo'] === []);
$s = pv_teacher_state(false, true, '2026-11-01', [['name' => 'A', 'created' => '2026-11-20', 'members' => 0, 'last_week' => null]], $now);
$chk('tEmpty', $s['state'] === 'idle' && str_contains($s['todo'][0], 'prázdná'));
$s = pv_teacher_state(false, true, '2026-11-01', [['name' => 'A', 'created' => '2026-11-01', 'members' => 5, 'last_week' => '2026-W48']], $now);
$chk('tUsing', $s['state'] === 'using' && $s['todo'] === []);
$s = pv_teacher_state(false, true, '2026-11-01', [['name' => 'A', 'created' => '2026-11-01', 'members' => 5, 'last_week' => '2026-W45']], $now);
$chk('tIdle', $s['state'] === 'idle' && str_contains($s['todo'][0], '14 dní'));
$chk('iNew', pv_issue_state(null) === 'new');
$chk('iDoing', pv_issue_state(['state' => 'doing', 'updated' => '2026-11-30 10:00:00'], '2026-11-30 11:00:00') === 'doing');
$chk('iDone', pv_issue_state(['state' => 'done', 'updated' => '2026-11-30 10:00:00'], '2026-11-30 09:00:00') === 'done');
$chk('iReopen', pv_issue_state(['state' => 'done', 'updated' => '2026-11-30 10:00:00'], '2026-11-30 11:00:00') === 'new');
// Registrace a učení, Kde lidé odpadají, pondělní souhrn
$chk('lOk', hl_learning_state(2, 1.5, 9)[0] === 'ok');
$chk('lSpike', hl_learning_state(12, 1.5, 9)[0] === 'warn' && str_contains(hl_learning_state(12, 1.5, 9)[1], 'roboti'));
$chk('lSmallDay', hl_learning_state(5, 0.2, 9)[0] === 'ok'); // 5 registrací ještě není poplach
$chk('lNoLessons', hl_learning_state(1, 1, 0)[0] === 'warn');
$chk('drop', pv_drop(20, [1 => 18, 2 => 17, 3 => 9, 4 => 8, 0 => 3]) === ['step' => 3, 'lost' => 8]);
$chk('dropIntro', pv_drop(20, [1 => 5, 2 => 5]) === ['step' => 1, 'lost' => 15]);
$chk('dropNone', pv_drop(0, [])['step'] === null);
[$s, $html] = pv_weekly_mail(['week' => '23. 11.–29. 11.', 'users' => 12, 'kids' => 0, 'active' => 7, 'visits' => 300, 'completes' => 9, 'starts' => 54, 'reg_skola' => 1, 'issues' => 2, 'todo' => ['Meri <b>: bez třídy']]);
$chk('weekly', $s === 'Týden 23. 11.–29. 11.: 12 nových, 7 se učilo' && str_contains($html, 'Komu se ozvat') && str_contains($html, '&lt;b&gt;') && !str_contains($html, 'dětských'));
// Zkouška obnovy zálohy (SQLite: dočasná tabulka)
$gzf = sys_get_temp_dir() . '/hl-test-' . getmypid() . '.sql.gz';
$dump = "-- SrmaLingua záloha 2026-11-30 18:00 UTC\nSET NAMES utf8mb4;\n\nDROP TABLE IF EXISTS `users`;\nCREATE TABLE `users` (\n  `id` INT,\n  `name` TEXT\n);\n"
    . "INSERT INTO `users` VALUES ('1','A;b');\nINSERT INTO `users` VALUES ('2','B\\nC');\n\n" . str_repeat("CREATE TABLE `x` (`a` INT);\n", 10);
file_put_contents($gzf, gzencode($dump . "SET FOREIGN_KEY_CHECKS=1;\n"));
$r = hl_restore_test($db, $gzf, 2);
$chk('restoreOk', $r[0] === 'ok' && str_contains($r[1], 'obnoveno 2 účtů'));
$chk('restoreFew', hl_restore_test($db, $gzf, 10)[0] === 'warn');
file_put_contents($gzf, gzencode($dump));
$chk('restoreCut', hl_restore_test($db, $gzf, 2)[0] === 'bad');
file_put_contents($gzf, substr(gzencode($dump . "SET FOREIGN_KEY_CHECKS=1;\n"), 0, 60));
$chk('restoreBroken', hl_restore_test($db, $gzf, 2)[0] === 'bad');
@unlink($gzf);
$chk('restoreNoTable', !$db->query("SELECT name FROM sqlite_master WHERE name = 'hl_obnova_users'")->fetchColumn());
// Domény, místo, fronta
$chk('domOk', hl_domain_state(['srma.cz' => 300, 'mareksrajer.cz' => 120])[0] === 'ok');
$chk('domWarn', hl_domain_state(['srma.cz' => 20, 'mareksrajer.cz' => 120]) === ['warn', 'srma.cz vyprší za 20 dní – zaplať prodloužení']);
$chk('domBad', hl_domain_state(['srma.cz' => 3])[0] === 'bad');
$chk('domUnknown', hl_domain_state(['srma.cz' => null])[0] === 'warn' && hl_domain_state(['srma.cz' => 300, 'x.cz' => null])[0] === 'warn');
$chk('spaceOk', hl_space_state(['2026-11-20' => [10, 300], '2026-11-30' => [11, 305]], 0) === ['ok', 'databáze 11 MB · soubory 305 MB · za týden +6 MB']);
$chk('spaceJump', hl_space_state(['2026-11-20' => [10, 200], '2026-11-30' => [10, 500]], 0)[0] === 'warn');
$chk('spaceLimit', hl_space_state(['2026-11-30' => [100, 900]], 1100)[0] === 'warn' && hl_space_state(['2026-11-30' => [100, 900]], 5000)[0] === 'ok');
$chk('queueEmpty', hl_queue_state(0, '2026-12-12 10:00')[0] === 'warn' && hl_queue_state(3, '2026-12-01 15:00')[0] === 'ok');
// DMARC: rozbalení přílohy .gz, čtení XML, vyhodnocení
$xml = '<?xml version="1.0"?><feedback><report_metadata><org_name>google.com</org_name><report_id>42</report_id><date_range><begin>1764460800</begin><end>1764547199</end></date_range></report_metadata>'
    . '<record><row><source_ip>195.181.249.126</source_ip><count>12</count><policy_evaluated><disposition>none</disposition><dkim>pass</dkim><spf>pass</spf></policy_evaluated></row><identifiers><header_from>srma.cz</header_from></identifiers></record>'
    . '<record><row><source_ip>203.0.113.9</source_ip><count>3</count><policy_evaluated><disposition>none</disposition><dkim>fail</dkim><spf>fail</spf></policy_evaluated></row><identifiers><header_from>srma.cz</header_from></identifiers></record></feedback>';
$raw = "From: noreply-dmarc-support@google.com\r\nSubject: Report domain: srma.cz\r\nContent-Type: multipart/mixed; boundary=\"b1\"\r\n\r\n--b1\r\nContent-Type: text/plain\r\n\r\nhi\r\n--b1\r\nContent-Type: application/gzip; name=\"a.xml.gz\"\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode(gzencode($xml)), 76, "\r\n") . "--b1--\r\n";
$x = pv_dmarc_extract($raw);
$rows = $x ? pv_dmarc_parse($x[0]) : [];
$chk('dmarcParse', count($rows) === 2 && $rows[0]['ip'] === '195.181.249.126' && $rows[0]['cnt'] === 12 && $rows[1]['dkim'] === 'fail' && $rows[0]['report'] === 'google.com:42');
$chk('dmarcGarbage', pv_dmarc_extract("Subject: x\r\n\r\nahoj") === [] && pv_dmarc_parse('<nic/>') === []);
// cizí server (přeposlaný e-mail) jen uvede, náš server varuje, hodně cizích varuje
$chk('dmarcFwd', hl_dmarc_state($rows)[0] === 'ok' && str_contains(hl_dmarc_state($rows)[1], 'přeposláno jinými servery 3') && str_contains(hl_dmarc_state($rows)[1], 'prošlo 100 %'));
$chk('dmarcState', hl_dmarc_state([['cnt' => 12, 'dkim' => 'pass', 'spf' => 'pass', 'ip' => '1.1.1.1', 'host' => ''], ['cnt' => 3, 'dkim' => 'fail', 'spf' => 'fail', 'ip' => '2a02:598::1', 'host' => 'mxb-1.seznam.cz']])[0] === 'warn'
    && hl_dmarc_state([['cnt' => 5, 'dkim' => 'pass', 'spf' => 'pass'], ['cnt' => 5, 'dkim' => 'fail', 'spf' => 'fail', 'ip' => '203.0.113.9', 'host' => 'x.example']])[0] === 'warn');
$chk('dmarcOk', hl_dmarc_state([['cnt' => 500, 'dkim' => 'pass', 'spf' => 'fail'], ['cnt' => 2, 'dkim' => 'fail', 'spf' => 'fail']])[0] === 'ok' && hl_dmarc_state([])[0] === 'ok');
// Návratnost
$c = pv_cohorts(['W1', 'W2', 'W3', 'W4', 'W5', 'W6'], [[1, 'W1'], [2, 'W1'], [3, 'W5'], [4, 'W0']], [1 => ['W2' => true, 'W5' => true], 2 => ['W1' => true], 3 => ['W6' => true]]);
$chk('cohorts', $c[0] === ['week' => 'W1', 'n' => 2, 'w1' => 1, 'w4' => 1] && $c[4] === ['week' => 'W5', 'n' => 1, 'w1' => 1, 'w4' => null] && $c[5]['w1'] === null);
$r = pv_src_retention(['W1', 'W2', 'W3', 'W4', 'W5', 'W6'], [[1, 'W1', 'google'], [2, 'W1', 'google'], [3, 'W5', 'google'], [5, 'W6', 'tiktok']], [1 => ['W2' => true, 'W5' => true], 3 => ['W6' => true]]);
$chk('srcRetention', $r === [['src' => 'google', 'n' => 3, 'n1' => 3, 'w1' => 2, 'n4' => 2, 'w4' => 1], ['src' => 'tiktok', 'n' => 1, 'n1' => 0, 'w1' => 0, 'n4' => 0, 'w4' => 0]]);
// Záloha mimo server
$T = strtotime('2026-12-07 10:00:00');
$chk('bmailOk', hl_bmail_state($T - 2 * 86400, $T - 2 * 86400 + 5, $T)[0] === 'ok');
$chk('bmailWait', hl_bmail_state($T - 8 * 86400, $T - 3600, $T)[0] === 'ok');
$chk('bmailLost', hl_bmail_state($T - 8 * 86400, $T - 7 * 3600, $T) === ['bad', 'záloha odeslaná 7. 12. do schránky danke@ nedorazila']);
$chk('bmailOld', hl_bmail_state($T - 9 * 86400, $T - 9 * 86400, $T)[0] === 'bad' && hl_bmail_state(null, null, $T)[0] === 'bad');
// Tipy pro nové učitele
$chk('tipEarly', pv_tip_next(1, [], false, false, false) === null);
$chk('tipClass', pv_tip_next(2, [], false, false, false) === ['class', true]);
$chk('tipClassSkip', pv_tip_next(3, [], true, true, false) === ['class', false]);
$chk('tipQuiz', pv_tip_next(6, ['class'], true, true, false) === ['quiz', true] && pv_tip_next(4, ['class'], true, true, false) === null);
$chk('tipQuizSkip', pv_tip_next(6, ['class'], true, true, true) === ['quiz', false]);
$chk('tipSheets', pv_tip_next(9, ['class', 'quiz'], true, true, true) === ['sheets', true] && pv_tip_next(10, ['class', 'quiz', 'sheets'], true, true, true) === null);
$chk('tipLate', pv_tip_next(20, [], false, false, false) === null);
[$s1, $t1] = pv_tip_mail('class', false, 'https://x/u');
[$s2, $t2] = pv_tip_mail('class', true, 'https://x/u');
$chk('tipMail', $s1 !== $s2 && str_contains($t1, 'Založit') && str_contains($t2, 'Kopírovat pozvánku') && str_contains($t1, 'https://x/u') && !preg_match('/paní|pan učitel/u', $t1 . $t2 . pv_tip_mail('quiz', true, '')[1] . pv_tip_mail('sheets', true, '')[1]));
echo $fail ? 'HLIDAC FAIL ' . implode(',', $fail) . ' (events=' . $ev . ")\n" : "HLIDAC ok\n";
exit($fail ? 1 : 0);
