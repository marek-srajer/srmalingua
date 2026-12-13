// Podvržené API Provozu (jen místní náhled). Všechna jména, školy i e-maily jsou smyšlené.
(function () {
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var ts = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':00'; };
  var day = function (d) { return ts(d).slice(0, 10); };
  var NOW = new Date(2026, 11, 7, 17, 20);
  var ago = function (h) { return new Date(NOW.getTime() - h * 3600e3); };
  var CH = [
    ['srma', 'Weby', 'srma.cz', 'ok', 'odpověď 0,7 s'], ['emaily', 'Weby', 'emaily.srma.cz', 'ok', 'odpověď 0,8 s'], ['planovac', 'Weby', 'planovac.srma.cz', 'ok', 'odpověď 0,9 s'],
    ['ssl', 'Weby', 'Certifikáty HTTPS', 'ok', 'nejbližší vyprší za 48 dní'], ['domain', 'Weby', 'Domény', 'ok', 'všechny platné'],
    ['cron', 'Na pozadí', 'Denní cron', 'ok', 'naposledy 7. 12. 3:00'], ['backup', 'Na pozadí', 'Záloha databáze', 'ok', 'poslední 7. 12. 2:30 · 18,4 MB'],
    ['bmail', 'Na pozadí', 'Záloha mimo server (e-mail)', 'ok', 'poslední dorazila 7. 12. 3:10'], ['restore', 'Na pozadí', 'Zkouška obnovy zálohy', 'ok', 'poslední zkouška prošla'],
    ['space', 'Na pozadí', 'Místo na hostingu', 'ok', '520 MB · 41 % limitu'], ['outreach', 'Na pozadí', 'Rozesílka školám', 'ok', 'dnes po 12:00 už něco odešlo'],
    ['planner', 'Na pozadí', 'Plánovač příspěvků', 'ok', 'poslední zveřejnění bez chyby'], ['queue', 'Na pozadí', 'Fronta příspěvků', 'warn', 'na příštích 7 dní není naplánovaný žádný příspěvek'],
    ['clienterr', 'Aplikace', 'Chyby u uživatelů', 'ok', '3 chyby za 24 h'], ['mail', 'Aplikace', 'Odesílání e-mailů', 'ok', 'žádná chyba odeslání za 24 h'],
    ['dmarc', 'Aplikace', 'Doručování e-mailů (DMARC)', 'ok', 'Endora i Seznam prošly na 100 %'], ['learning', 'Aplikace', 'Registrace a učení', 'ok', 'dnes se někdo registroval i učil']];
  var hist = [];
  CH.forEach(function (c, ci) {
    for (var i = 0; i < 42; i++) {
      var st = c[0] === 'queue' && i > 36 ? 1 : (ci === 9 && i === 20 ? 1 : 0);
      if (i < 2 && ci % 5 === 0) continue;
      hist.push({ id: c[0], hour: ts(new Date(NOW.getTime() - (42 - i) * 4 * 3600e3)), state: st });
    }
  });
  var space = {};
  for (var i = 0; i < 20; i++) space[day(new Date(NOW.getTime() - (19 - i) * 864e5))] = [90 + i * 1.5 + (i > 17 ? 2 * (i - 17) : 0), 380 + i * 5];
  var status = { ok: true, to: 'provoz@example.invalid', last_run: ts(NOW), now: ts(NOW), hist: hist, space: space,
    checks: CH.map(function (c) { return { id: c[0], group: c[1], name: c[2], state: c[3], note: c[4], since: c[3] === 'warn' ? '2026-12-07 09:20:00' : null }; }),
    events: [{ ts: '2026-12-07 09:20:00', id: 'queue', name: 'Fronta příspěvků', state: 'warn', note: 'nic není naplánované' },
      { ts: '2026-12-07 04:10:00', id: 'space', name: 'Místo na hostingu', state: 'ok', note: 'využito 41 % limitu' },
      { ts: '2026-12-06 04:10:00', id: 'space', name: 'Místo na hostingu', state: 'warn', note: '520 MB · 82 % limitu' }],
    dmarc: [{ host: 'Endora', ip: '203.0.113.10', orgs: 'Seznam, Google', cnt: 412, pass: 412 }, { host: 'Seznam', ip: '203.0.113.20', orgs: 'Google', cnt: 236, pass: 236 }, { host: 'neznámý-server.example', ip: '198.51.100.7', orgs: 'Google', cnt: 4, pass: 0 }] };
  var weeks = [], daily = [];
  for (var w = 0; w < 12; w++) weeks.push({ label: (1 + w * 7 % 28) + '. ' + (9 + Math.floor(w / 4)) + '.', users: 6 + (w * 7) % 15, active: 40 + (w * 13) % 50, visits: 300 + (w * 97) % 400 });
  for (var k = 0; k < 30; k++) daily.push({ label: (k % 28 + 1) + '. 11.', users: (k * 3) % 9, completes: 10 + (k * 7) % 30, visits: 40 + (k * 11) % 90 });
  var R = {
    status: function () { return status; },
    run: function () { return status; },
    counts: function () { return { ok: true, todo: 2, issues: 3 }; },
    numbers: function (q) { return { ok: true, period: q.get('period') || '12w', kpi: { users: 148, kids: 6, active: 212, visits: 6400, classes: 14, teachers: 9, students: 260 }, funnel: { guest: 1900, reg_open: 420, reg_ok: 148 },
      outreach: { sent: 320, schools: 1400, clicked: 41, replied: 9, registered: 5 }, weeks: weeks, daily: daily,
      lessons: [{ name: 'Němčina', starts: 400, completes: 250 }, { name: 'Angličtina', starts: 110, completes: 55 }, { name: 'Španělština', starts: 24, completes: 5 }] }; },
    dropoff: function () { return { ok: true, lessons: [{ lang: 'de', title: 'A1 · Pozdravy', starts: 80, completes: 41, step: 3, sentence: 'Ich habe gestern einen Apfel gegessen', lost: 14, hearts: 6 }, { lang: 'en', title: 'A1 · Rodina', starts: 40, completes: 30, step: 1, sentence: '', lost: 5, hearts: 0 }] }; },
    checks: function () { return { ok: true, langs: [{ lang: 'de', done: 1240, total: 2000, last: '2026-12-05 10:00:00', who: 'Korektor' }, { lang: 'en', done: 300, total: 2000 }, { lang: 'es', done: 0, total: 2000 }] }; },
    totals: function () { return { ok: true, since: '2026-11-23', totals: { now10: 6, now60: 23, users: 1850, kids: 12, teachers: 9, classes: 14, students: 260, completes: 310, starts: 534, xp: 420000, quizzes: 95, games: 140, players: 1800, daily: 600, duels: 90, visits: 6400, schools: 320 } }; },
    retention: function () { return { ok: true, rows: [{ label: '30. 11.', n: 31, w1: 14, w4: null }, { label: '23. 11.', n: 28, w1: 12, w4: 5 }, { label: '16. 11.', n: 22, w1: 8, w4: 4 }], bySrc: [{ src: 'google', n: 40, w1: 12, n1: 38, w4: 4, n4: 30 }, { src: 'primo', n: 22, w1: 6, n1: 20, w4: 2, n4: 15 }, { src: 'seo', n: 14, w1: 3, n1: 14, w4: 1, n4: 9 }] }; },
    sources: function () { return { ok: true, rows: [{ src: 'primo', visits: 2400, regs: 40 }, { src: 'google', visits: 1900, regs: 52 }, { src: 'seznam', visits: 800, regs: 14 }, { src: 'seo:slovicka-anglictina', visits: 600, regs: 9 }, { src: 'skola', visits: 300, regs: 5 }] }; },
    hardest: function () { return { ok: true, rows: [{ sentence: 'Ich habe gestern einen Apfel gegessen', step: 4, lang: 'de', title: 'A2 · Perfekt', reached: 82, missed: 31 }, { sentence: 'She has lived here since 2010', step: 2, lang: 'en', title: 'B1 · Present perfect', reached: 40, missed: 12 }] }; },
    teachers: function () { return { ok: true, week: '2026-W50',
      teachers: [{ id: 1, name: 'p. uč. Nováková', email: 'novakova@example.invalid', school: 'ZŠ Lipová', outreach: '2026-11-10', since: '2026-11-12', classes: 2, students: 48, last_week: '2026-W49', games: 6, state: 'using', note: 'Ráda by měla pracovní listy.' },
        { id: 2, name: 'p. uč. Dvořák', email: 'dvorak@example.invalid', school: 'Gymnázium Javorová', outreach: null, since: '2026-11-20', classes: 0, students: 0, last_week: null, games: 0, state: 'noclass', note: '' },
        { id: 3, name: 'p. uč. Svobodová', email: 'svobodova@example.invalid', school: 'ZŠ Dubová', outreach: '2026-11-11', since: '2026-11-14', classes: 1, students: 20, last_week: '2026-W46', games: 1, state: 'idle', note: '' },
        { id: 4, name: 'p. uč. Černý', email: 'cerny@example.invalid', school: 'ZŠ Bukovka', outreach: null, since: '2026-12-06', classes: 0, students: 0, last_week: null, games: 0, state: 'request', note: '' }],
      todo: [{ id: 2, name: 'p. uč. Dvořák', email: 'dvorak@example.invalid', school: 'Gymnázium Javorová', text: 'Založil účet před 17 dny, ale nemá žádnou třídu.', request: false }, { id: 3, name: 'p. uč. Svobodová', email: 'svobodova@example.invalid', school: 'ZŠ Dubová', text: 'Poslední žáci se učili před 3 týdny.', request: false }] }; },
    requests: function () { return { ok: true, requests: [{ id: 11, username: 'p. uč. Černý', school: 'ZŠ Bukovka', email: 'cerny@example.invalid', subjects: 'AJ, NJ', created_at: '2026-12-06 19:00:00', note: 'Chci to zkusit ve dvou třídách.' }, { id: 12, username: 'p. uč. Malá', school: 'ZŠ Březová', email: 'mala@example.invalid', subjects: 'ŠJ', created_at: '2026-12-07 08:10:00', note: '' }] }; },
    quizzes: function () { return { ok: true, quizzes: [{ title: 'Nepravidelná slovesa', teacher: 'p. uč. Nováková', games: 4, live: 1, players: 62, success: 71, last: '2026-12-04', hardest: 'Jak se řekne „šel jsem“?', hardest_rate: 38 }] }; },
    outreach_results: function () { return { ok: true, weeks: [{ start: '2026-11-30', sent: 120, clicked: 18, replied: 4, users: 3, teachers: 2 }, { start: '2026-11-23', sent: 200, clicked: 23, replied: 5, users: 2, teachers: 1 }], schools: [{ school: 'ZŠ Lipová', sent: '2026-11-10', users: 3, teachers: 1, classes: 2 }] }; },
    issues: function () { return { ok: true, mail_error: null, items: [
      { k: 'a1', src: 'app', state: 'new', title: 'Nejde přehrát poslech v lekci A2', meta: 'Chyba · Jana K.', at: '2026-12-06 18:20:00', text: 'Po kliknutí na reproduktor se nic nestane.', reply: true },
      { k: 'e1', src: 'err', state: 'new', title: 'TypeError v lekci A1-3', meta: 'JS · 4× za 24 h', at: '2026-12-07 07:00:00', text: '', reply: false },
      { k: 'm1', src: 'mail', state: 'new', title: 'Dotaz od školy', meta: 'ZŠ Dubová', at: '2026-12-07 09:30:00', text: 'Dobrý den, jak funguje přihlášení žáků?', reply: true },
      { k: 'a2', src: 'app', state: 'doing', title: 'Překlep ve slovíčku', meta: 'Nápad · Petr', at: '2026-12-05 12:00:00', text: '', reply: false }] }; },
    social: function () { var days = {}; for (var i = 0; i < 14; i++) days[day(new Date(NOW.getTime() + i * 864e5))] = i < 2 ? 1 : i < 5 ? 0 : (i % 3 ? 1 : 0);
      return { ok: true, days: days,
        published: [{ platform: 'youtube', title: 'Proč je holka v němčině TO?', url: 'https://example.invalid/v1', lang: 'de', at: '2026-12-06 15:30:00', views: 4800 }, { platform: 'instagram', title: 'Ser, nebo estar?', url: '', lang: 'es', at: '2026-12-05 17:30:00', views: null }],
        planned: [{ lang: 'de', kind: 'short', title: 'Bin, bist, nebo ist?', at: '2026-12-08 15:30:00', platforms: ['youtube', 'instagram'] }, { lang: 'en', kind: 'long', title: '10 chyb v angličtině', at: '2026-12-09 17:00:00', platforms: ['youtube'] }],
        youtube: { channels: [{ at: '2026-12-07 06:00:00', since: '2026-11-30', hidden: false, subscribers: 1280, views: 84000, videos: 96, week_subs: 14, week_views: 2300 }], ours: { videos: 40, views: 52000, likes: 1900, comments: 120 }, top: [{ lang: 'de', url: 'https://example.invalid/v1', title: 'Proč Němci počítají pozpátku?', at: '2026-11-20 15:30:00', views: 9400 }] } }; }
  };
  var me = false;
  window.fetch = function (url, opts) {
    var u = new URL(url, location.origin), a = u.searchParams.get('action'), q = u.searchParams;
    var out = { ok: true };
    if ((opts && opts.method) === 'POST') out = { ok: true, to: 'jana@example.invalid' };
    else if (location.search.indexOf('login') >= 0 && !me) return Promise.resolve(new Response(JSON.stringify({ ok: false, error: 'Nejsi přihlášený.' }), { status: 401 }));
    else if (R[a]) out = R[a](q);
    return new Promise(function (r) { setTimeout(function () { r(new Response(JSON.stringify(out), { status: 200 })); }, 10); });
  };
})();
