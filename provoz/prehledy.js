'use strict';
// Provoz SrmaLingua – záložky Čísla, Učitelé a školy, Hlášení (pomocníci z provoz.js: PV.h, PV.call, PV.fmt)
(function () {
  var PV = window.PV, h = PV.h, call = PV.call, fmt = PV.fmt;
  var ui = { period: '12w', issues: 'new', chart: 'weeks' };
  var cz = function (n) { return Number(n || 0).toLocaleString('cs-CZ'); };
  var pct = function (a, b) { return b ? Math.round(a / b * 100) + ' %' : '–'; };
  // český tvar podle počtu: pl(3, 'třída', 'třídy', 'tříd') → „3 třídy“
  var pl = function (n, one, few, many) { return cz(n) + ' ' + (n === 1 ? one : n >= 2 && n <= 4 ? few : many); };

  function kpi(label, value, note) {
    return h('div', { class: 'pv-kpi' }, h('span', { class: 'label' }, label), h('b', null, value), note ? h('span', { class: 'small' }, note) : null);
  }
  function seg(items, cur, onPick, label) {
    return h('div', { class: 'seg', role: 'group', 'aria-label': label }, items.map(function (it) {
      return h('button', { type: 'button', 'aria-pressed': cur === it[0] ? 'true' : 'false', onclick: function () { onPick(it[0]); } }, it[1]);
    }));
  }
  function bar(label, value, total, color) {
    var w = total ? Math.max(2, Math.round(value / total * 100)) : 0;
    return h('div', { class: 'pv-step' }, h('div', { class: 'row' }, h('span', null, label), h('b', null, cz(value))),
      h('div', { class: 'pv-bar' }, h('span', { style: 'width:' + w + '%;background:var(' + color + ')' })));
  }

  // ---------- Čísla ----------
  // weeks: [{label, users, <line>, visits}]; line = 'active' (týdny) nebo 'completes' (dny); popisek každý `step`-tý bod
  function chart(weeks, line, step) {
    line = line || 'active'; step = step || 2;
    var x0 = 34, x1 = 630, y0 = 200, y1 = 14;
    var vis = weeks.map(function (w) { return w.visits / 10; });
    var max = Math.max(4, Math.ceil(Math.max.apply(null, weeks.map(function (w) { return Math.max(w.users, w[line]); }).concat(vis)) / 4) * 4);
    var X = function (i) { return x0 + (x1 - x0) * i / (weeks.length - 1); }, Y = function (v) { return y0 - (y0 - y1) * v / max; };
    var s = h('svg', { viewBox: '0 0 640 230', width: '100%', role: 'img', 'aria-label': 'Po týdnech: noví uživatelé, kdo se učil a návštěvy' });
    [0, max / 4, max / 2, max * 3 / 4, max].forEach(function (v) {
      s.appendChild(h('line', { x1: x0, x2: x1, y1: Y(v), y2: Y(v), stroke: 'var(--line)' }));
      s.appendChild(h('text', { x: x0 - 6, y: Y(v) + 4, 'text-anchor': 'end' }, String(Math.round(v))));
    });
    weeks.forEach(function (w, i) {
      if ((weeks.length - 1 - i) % step === 0) s.appendChild(h('text', { x: X(i), y: y0 + 18, 'text-anchor': i === weeks.length - 1 ? 'end' : 'middle' }, w.label));
      var bw = weeks.length > 20 ? 8 : 12;
      s.appendChild(h('rect', { x: X(i) - bw / 2, y: Y(w.users), width: bw, height: Math.max(0, y0 - Y(w.users)), rx: 3, fill: 'var(--c1)' }));
    });
    [[weeks.map(function (w) { return w[line]; }), 'var(--c2)'], [vis, 'var(--c3)']].forEach(function (l) {
      s.appendChild(h('path', { d: l[0].map(function (v, i) { return (i ? 'L' : 'M') + X(i) + ' ' + Y(v); }).join(' '), fill: 'none', stroke: l[1], 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
      s.appendChild(h('circle', { cx: X(l[0].length - 1), cy: Y(l[0][l[0].length - 1]), r: 5, fill: l[1] }));
    });
    // bublina s čísly při najetí myší / ťuknutí na den nebo týden
    var guide = h('line', { x1: 0, x2: 0, y1: y1, y2: y0, stroke: 'var(--muted)', 'stroke-dasharray': '3 3', visibility: 'hidden' });
    s.appendChild(guide);
    var tip = h('div', { class: 'pv-tip', role: 'status' });
    tip.hidden = true;
    var dx = (x1 - x0) / (weeks.length - 1);
    var show = function (i) {
      var w = weeks[i];
      guide.setAttribute('x1', X(i)); guide.setAttribute('x2', X(i)); guide.setAttribute('visibility', 'visible');
      tip.textContent = '';
      tip.appendChild(h('b', null, line === 'active' ? 'týden od ' + w.label : w.label));
      tip.appendChild(h('span', null, h('i', { class: 'pv-sw', style: 'background:var(--c1)' }), 'Noví uživatelé: ' + cz(w.users)));
      tip.appendChild(h('span', null, h('i', { class: 'pv-sw', style: 'background:var(--c2)' }), (line === 'active' ? 'Učili se: ' : 'Dokončené lekce: ') + cz(w[line])));
      tip.appendChild(h('span', null, h('i', { class: 'pv-sw', style: 'background:var(--c3)' }), 'Návštěvy: ' + cz(w.visits)));
      tip.style.left = (X(i) / 640 * 100) + '%';
      tip.className = 'pv-tip' + (i > weeks.length * 0.7 ? ' left' : i < weeks.length * 0.3 ? ' right' : '');
      tip.hidden = false;
    };
    weeks.forEach(function (w, i) {
      var hit = h('rect', { x: X(i) - dx / 2, y: 0, width: dx, height: y0 + 24, fill: 'transparent', class: 'pv-hit' });
      hit.addEventListener('mouseenter', function () { show(i); });
      hit.addEventListener('pointerdown', function () { show(i); });
      s.appendChild(hit);
    });
    s.addEventListener('mouseleave', function () { tip.hidden = true; guide.setAttribute('visibility', 'hidden'); });
    return h('div', { class: 'pv-chart' }, h('div', { class: 'pv-chart-in' }, s, tip));
  }

  var FLAG = { de: '🇩🇪', en: '🇬🇧', es: '🇪🇸' };
  function dropCard(list, per) {
    return h('div', { class: 'card' }, h('div', { class: 'row' }, h('h2', null, 'Kde lidé odpadají'), h('span', { class: 'small' }, 'lekce s nejnižším dokončením · ' + per)),
      list.length ? h('div', { class: 'pv-tbl' }, h('table', null,
        h('thead', null, h('tr', null, ['Lekce', 'Spuštěno', 'Dokončeno', 'Nejvíc lidí odešlo u věty', 'Srdíčka'].map(function (c, i) { return h('th', { class: i === 1 || i === 2 || i === 4 ? 'n' : null }, c); }))),
        h('tbody', null, list.map(function (l) {
          return h('tr', null,
            h('td', null, h('b', null, (FLAG[l.lang] || '') + ' ' + l.title)),
            h('td', { class: 'n' }, String(l.starts)), h('td', { class: 'n' }, l.completes + ' · ' + pct(l.completes, l.starts)),
            h('td', null, l.step ? [h('b', null, l.step === 1 ? 'hned na začátku (úvod nebo věta 1)' : 'věta ' + l.step), h('span', { class: 'small' }, (l.sentence ? '„' + l.sentence + '“ · ' : '') + 'odešlo ' + l.lost)] : '–'),
            h('td', { class: 'n' }, String(l.hearts)));
        })))) : h('p', { class: 'muted' }, 'Zatím málo dat (počítají se lekce spuštěné aspoň 3×).'),
      h('span', { class: 'small' }, '„Srdíčka“ = kolikrát lekce skončila, protože došly životy.'));
  }

  var LNAME = { de: '🇩🇪 Němčina', en: '🇬🇧 Angličtina', es: '🇪🇸 Španělština' };
  function checksCard(list) {
    return h('div', { class: 'card' }, h('div', { class: 'row' }, h('h2', null, 'Ověřené věty'), h('span', { class: 'small' }, 'korektor je označuje v aplikaci: Admin panel → editor lekcí → „Označit jako ověřené“')),
      list.map(function (l) {
        return h('div', { class: 'pv-step' }, h('div', { class: 'row' }, h('span', null, LNAME[l.lang] || l.lang), h('b', null, cz(l.done) + ' z ' + cz(l.total) + ' · ' + pct(l.done, l.total))),
          h('div', { class: 'pv-bar' }, h('span', { style: 'width:' + (l.total ? Math.max(l.done ? 2 : 0, Math.round(l.done / l.total * 100)) : 0) + '%;background:var(--c1)' })),
          l.last ? h('span', { class: 'small' }, 'naposledy ' + fmt(l.last, true) + (l.who ? ' · ' + l.who : '')) : null);
      }),
      h('span', { class: 'small' }, 'Když se ověřená věta později změní, korektor ji v editoru uvidí jako „Změněno – ověřit znovu“.'));
  }

  function totalsCard(d) {
    var t = d.totals;
    var item = function (label, value, note) { return h('div', { class: 'pv-total' }, h('span', { class: 'label' }, label), h('b', null, cz(value)), note ? h('span', { class: 'small' }, note) : null); };
    return h('div', { class: 'card' }, h('div', { class: 'row' }, h('h2', null, 'Celkem od začátku'), d.since ? h('span', { class: 'small' }, 'statistiky se sbírají od ' + fmt(d.since) + ' ' + d.since.slice(0, 4)) : null),
      h('div', { class: 'pv-totals pv-tot8' },
        item('Uživatelé', t.users, '+ ' + pl(t.kids, 'dětský profil', 'dětské profily', 'dětských profilů')),
        item('Učitelé', t.teachers, pl(t.classes, 'třída', 'třídy', 'tříd') + ' · ' + pl(t.students, 'žák', 'žáci', 'žáků')),
        item('Dokončené lekce', t.completes, 'z ' + cz(t.starts) + ' spuštění · ' + pct(t.completes, t.starts)),
        item('Získané body (XP)', t.xp),
        item('Kvízy', t.quizzes, pl(t.games, 'hra', 'hry', 'her') + ' · ' + pl(t.players, 'hráč', 'hráči', 'hráčů')),
        item('Věta dne a souboje', t.daily + t.duels, pl(t.daily, 'věta dne', 'věty dne', 'vět dne') + ' · ' + pl(t.duels, 'souboj', 'souboje', 'soubojů')),
        item('Návštěvy', t.visits),
        item('Oslovené školy', t.schools)),
      h('span', { class: 'small' }, 'Bez testovacích účtů. Body se počítají od zavedení týdenního přehledu.'));
  }


  // Kolik lidí se vrací: z registrovaných v týdnu kolik se učilo další týden a po 4 týdnech
  function retentionCard(rows) {
    var shown = rows.filter(function (r) { return r.n; }).slice(-8).reverse();
    var cell = function (v, n) { return h('td', { class: 'n' }, v === null ? '–' : v + ' · ' + pct(v, n)); };
    return h('div', { class: 'card' }, h('div', { class: 'row' }, h('h2', null, 'Kolik lidí se vrací'), h('span', { class: 'small' }, 'podle týdne registrace')),
      shown.length ? h('div', { class: 'pv-tbl' }, h('table', null,
        h('thead', null, h('tr', null, ['Týden registrace', 'Nových', 'Učili se další týden', 'Učili se po 4 týdnech'].map(function (c, i) { return h('th', { class: i ? 'n' : null }, c); }))),
        h('tbody', null, shown.map(function (r) {
          return h('tr', null, h('td', null, h('b', null, 'od ' + r.label)), h('td', { class: 'n' }, String(r.n)), cell(r.w1, r.n), cell(r.w4, r.n));
        })))) : h('p', { class: 'muted' }, 'Zatím žádné registrace.'),
      h('span', { class: 'small' }, '„–“ = týden ještě neuběhl. „Po 4 týdnech“ = učil se ve 4. týdnu po registraci nebo později. Bez testovacích účtů a dětských profilů.'));
  }

  var SRCN = { primo: 'Přímo (záložka, aplikace, odkaz bez zdroje)', google: 'Google', seznam: 'Seznam', bing: 'Bing', duckduckgo: 'DuckDuckGo', facebook: 'Facebook',
    instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube', chatgpt: 'ChatGPT', web: 'Jiný web', skola: 'E-mail školám' };
  function sourcesCard(rows, per) {
    var total = rows.reduce(function (a, r) { return a + r.visits; }, 0) || 1;
    return h('div', { class: 'card' }, h('div', { class: 'row' }, h('h2', null, 'Odkud lidé přicházejí'), h('span', { class: 'small' }, per)),
      rows.length ? rows.slice(0, 12).map(function (r) {
        var name = r.src.indexOf('seo:') === 0 ? 'Naše stránka /' + r.src.slice(4) + '/' : (SRCN[r.src] || r.src);
        return bar(name + ' · ' + pl(r.regs, 'registrace', 'registrace', 'registrací'), r.visits, total, r.src.indexOf('seo:') === 0 ? '--c1' : '--c2');
      }) : h('p', { class: 'muted' }, 'Měří se od 30. 11. 2026 – data přibudou s prvními návštěvami.'),
      h('span', { class: 'small' }, 'Počet návštěv a registrací podle zdroje. Ukládá se jen druh zdroje, bez cookies a bez adresy.'));
  }

  function srcRetentionCard(list) {
    var cell = function (v, n) { return h('td', { class: 'n' }, n ? v + ' z ' + n + ' · ' + pct(v, n) : '–'); };
    return h('div', { class: 'card' }, h('div', { class: 'row' }, h('h2', null, 'Kdo se vrací podle zdroje'), h('span', { class: 'small' }, 'registrace za 12 týdnů')),
      list.length ? h('div', { class: 'pv-tbl' }, h('table', null,
        h('thead', null, h('tr', null, ['Odkud přišli', 'Nových', 'Učili se další týden', 'Učili se po 4 týdnech'].map(function (c, i) { return h('th', { class: i ? 'n' : null }, c); }))),
        h('tbody', null, list.map(function (r) {
          return h('tr', null, h('td', null, h('b', null, r.src === 'seo' ? 'Naše stránky (slovíčka, gramatika…)' : (SRCN[r.src] || r.src))), h('td', { class: 'n' }, String(r.n)), cell(r.w1, r.n1), cell(r.w4, r.n4));
        })))) : h('p', { class: 'muted' }, 'Zdroj registrace se ukládá od 30. 11. 2026 – první čísla tu budou po týdnu.'),
      h('span', { class: 'small' }, '„7 z 20“ = z 20 lidí, kteří už ten týden mohli stihnout, se jich 7 učilo. „–“ = ještě nikdo nemohl stihnout. Zdroj se k účtu ukládá jen na 3 měsíce.'));
  }

  function hardestCard(list, per) {
    return h('div', { class: 'card' }, h('div', { class: 'row' }, h('h2', null, 'Nejtěžší věty'), h('span', { class: 'small' }, 'kde lidé nejčastěji chybují · ' + per)),
      list.length ? h('div', { class: 'pv-tbl' }, h('table', null,
        h('thead', null, h('tr', null, ['Věta', 'Lekce', 'Došlo k ní', 'Spletlo se'].map(function (c, i) { return h('th', { class: i >= 2 ? 'n' : null }, c); }))),
        h('tbody', null, list.map(function (l) {
          return h('tr', null, h('td', null, h('b', null, l.sentence ? '„' + l.sentence + '“' : 'věta ' + l.step), h('span', { class: 'small' }, 'věta ' + l.step)),
            h('td', null, (FLAG[l.lang] || '') + ' ' + l.title), h('td', { class: 'n' }, String(l.reached)), h('td', { class: 'n' }, l.missed + ' · ' + pct(l.missed, l.reached)));
        })))) : h('p', { class: 'muted' }, 'Zatím málo dat (věta musí mít aspoň 5 lidí). Měří se od 30. 11. 2026.'),
      h('span', { class: 'small' }, 'Vysoké číslo často znamená chyták, který je ve skutečnosti taky správně, nebo nejasné zadání. Opravíš v Admin panelu → editor lekcí.'));
  }

  PV.views.cisla = function () {
    return Promise.all([call('api.php?action=numbers&period=' + ui.period), call('api.php?action=dropoff&period=' + ui.period), call('api.php?action=checks'), call('api.php?action=totals'),
      call('api.php?action=retention'), call('api.php?action=sources&period=' + ui.period), call('api.php?action=hardest&period=' + ui.period)]).then(function (res) {
      var d = res[0], drop = res[1].lessons, checks = res[2].langs, tot = res[3];
      var k = d.kpi, f = d.funnel, o = d.outreach;
      var starts = d.lessons.reduce(function (a, l) { return a + l.starts; }, 0), done = d.lessons.reduce(function (a, l) { return a + l.completes; }, 0);
      var per = { week: 'tento týden', '12w': 'za 12 týdnů', all: 'celkem' }[d.period];
      var pick = function (p) { ui.period = p; PV.reload(); };
      return { body: [
        h('div', { class: 'row' }, h('h1', null, 'Čísla'), seg([['week', 'Tento týden'], ['12w', '12 týdnů'], ['all', 'Vše']], ui.period, pick, 'Období')),
        h('div', { class: 'pv-kpis' },
          kpi('Teď se učí', cz(tot.totals.now10), 'za 10 min · ' + cz(tot.totals.now60) + ' za hodinu, jen přihlášení'),
          kpi('Noví uživatelé', cz(k.users), per + (k.kids ? ' · + ' + pl(k.kids, 'dětský profil', 'dětské profily', 'dětských profilů') : '')),
          kpi('Dokončili 1. lekci', pct(done, starts), done + ' z ' + starts + ' spuštění'),
          kpi('Učili se', cz(k.active), 'účtů s aspoň 1 lekcí ' + per),
          kpi('Návštěvy', cz(k.visits), per),
          kpi('Aktivní třídy', cz(k.classes), pl(k.teachers, 'učitel', 'učitelé', 'učitelů') + ' · ' + pl(k.students, 'žák', 'žáci', 'žáků'))),
        totalsCard(tot),
        h('div', { class: 'pv-duo' },
          h('div', { class: 'card' }, h('div', { class: 'row' }, h('h2', null, ui.chart === 'days' ? 'Po dnech' : 'Po týdnech'),
            seg([['weeks', 'Po týdnech'], ['days', 'Po dnech']], ui.chart, function (c) { ui.chart = c; PV.reload(); }, 'Graf')),
            h('div', { class: 'legend', style: 'margin:0' }, h('span', null, h('i', { class: 'pv-sw', style: 'background:var(--c1)' }), 'noví uživatelé'),
              h('span', null, h('i', { class: 'pv-sw', style: 'background:var(--c2)' }), ui.chart === 'days' ? 'dokončené lekce' : 'učili se'),
              h('span', null, h('i', { class: 'pv-sw', style: 'background:var(--c3)' }), 'návštěvy ÷ 10')),
            ui.chart === 'days' ? chart(d.daily, 'completes', 5) : chart(d.weeks, 'active', 2),
            h('span', { class: 'small' }, ui.chart === 'days' ? 'Posledních 30 dní. Kdo se učil, ukládáme jen po týdnech, proto u dnů ukazuje graf dokončené lekce.' : 'Posledních 12 týdnů, vždy od pondělí.')),
          h('div', { class: 'card' }, h('h2', null, 'Cesta nováčka'),
            bar('Návštěvy', k.visits, k.visits, '--c2'),
            bar('Zkusili lekci jako host', f.guest || 0, k.visits, '--c2'),
            bar('Otevřeli registraci', f.reg_open || 0, k.visits, '--c2'),
            bar('Zaregistrovali se', f.reg_ok || 0, k.visits, '--c2'),
            bar('Dokončili 1. lekci', done, k.visits, '--c1'),
            h('span', { class: 'small' }, 'Anonymní počty bez cookies, ' + per + '.'))),
        h('div', { class: 'pv-duo' },
          h('div', { class: 'card' }, h('h2', null, 'Rozesílka školám'), h('div', { class: 'pv-kpis pv-mini' },
            kpi('Osloveno', cz(o.sent), 'z ' + cz(o.schools) + ' škol'),
            kpi('Otevřeli odkaz', cz(o.clicked), pct(o.clicked, o.sent)),
            kpi('Odpověděli', cz(o.replied), pct(o.replied, o.sent)),
            kpi('Registrace z odkazu', cz(o.registered), 'měří se od 30. 11. 2026')),
            h('span', { class: 'small' }, 'Rozesílka se počítá celkem, registrace z odkazu ' + per + '.')),
          h('div', { class: 'card' }, h('h2', null, 'První lekce podle jazyka'),
            d.lessons.map(function (l) { return bar(l.name + ' · ' + pct(l.completes, l.starts), l.completes, l.starts || 1, '--c1'); }),
            h('span', { class: 'small' }, 'Kolik z těch, kdo první lekci spustili, ji dokončilo (' + per + ').'))),
        h('div', { class: 'pv-duo' }, retentionCard(res[4].rows), sourcesCard(res[5].rows, per)),
        srcRetentionCard(res[4].bySrc || []),
        dropCard(drop, per),
        hardestCard(res[6].rows, per),
        checksCard(checks)
      ] };
    });
  };

  // ---------- Učitelé a školy ----------
  var STATE = { request: ['Žádost', 'warn'], noclass: ['Bez třídy', 'warn'], idle: ['Neučí se', 'bad'], using: ['Používá', 'ok'] };
  function weekAgo(wk, now) {
    if (!wk) return '–';
    // ISO týden → pořadí týdne od roku 1970 (rok má 52 nebo 53 týdnů)
    var n = function (s) {
      var m = /^(\d{4})-W(\d{2})$/.exec(s); if (!m) return 0;
      var jan4 = Date.UTC(+m[1], 0, 4), mon = jan4 - ((new Date(jan4).getUTCDay() + 6) % 7) * 864e5;
      return Math.round((mon + (+m[2] - 1) * 7 * 864e5) / (7 * 864e5));
    };
    var diff = n(now) - n(wk);
    return diff <= 0 ? 'tento týden' : diff === 1 ? 'minulý týden' : 'před ' + diff + ' týdny';
  }
  function writeLink(email) {
    return h('a', { class: 'btn sm', href: 'https://emaily.srma.cz/#/novy/' + encodeURIComponent(email), target: '_blank', rel: 'noopener' }, 'Napsat e-mail');
  }

  // vlastní zkušební účet: pryč z Učitelů a ze statistik (druhé klepnutí potvrdí)
  function testBtn(id) {
    return h('button', { type: 'button', class: 'btn sm', onclick: function (e) {
      var b = e.currentTarget;
      if (!b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Opravdu? Je to test'; return; }
      b.disabled = true;
      call('api.php?action=mark_test', { user_id: +id }).then(PV.reload).catch(function (x) { b.textContent = x.message; });
    } }, 'Jen můj test');
  }

  function requestsCard(list) {
    if (!list.length) return null;
    return h('div', { class: 'card pv-req' }, h('h2', null, 'Žádosti o učitelský účet'), list.map(function (r) {
      var msg = h('span', { class: 'small', role: 'status' });
      var act = function (approve) {
        return function (e) {
          var b = e.currentTarget;
          if (!approve && !b.dataset.sure) { b.dataset.sure = '1'; b.textContent = 'Opravdu zamítnout?'; return; }
          b.disabled = true;
          call('api.php?action=teacher_decide', { id: +r.id, approve: approve }).then(PV.reload).catch(function (x) { msg.textContent = x.message; b.disabled = false; });
        };
      };
      return h('div', { class: 'pv-todo-item' }, h('div', { class: 'col', style: 'flex:1' }, h('b', null, (r.username || 'Smazaný uživatel') + ' · ' + r.school),
          h('span', { class: 'small' }, [r.email, r.subjects ? 'učí: ' + r.subjects : '', 'žádost ' + fmt(r.created_at, true)].filter(Boolean).join(' · ')),
          r.note ? h('span', { class: 'small' }, '„' + r.note + '“') : null, msg),
        h('button', { class: 'btn sm sun', type: 'button', onclick: act(true) }, 'Schválit'),
        h('button', { class: 'btn sm', type: 'button', onclick: act(false) }, 'Zamítnout'));
    }), h('span', { class: 'small' }, 'Po schválení dostane učitel e-mail s návodem, jak začít.'));
  }
  function noteCell(x) {
    var box = h('div', { class: 'pv-note-cell' });
    var show = function (editing) {
      box.textContent = '';
      if (!editing) {
        if (x.note) box.appendChild(h('span', { class: 'small pv-note-text' }, x.note));
        box.appendChild(h('button', { class: 'linkbtn', type: 'button', onclick: function () { show(true); } }, x.note ? 'Upravit' : '+ Poznámka'));
        return;
      }
      var ta = h('textarea', { rows: '2', maxlength: '1000', 'aria-label': 'Poznámka k učiteli ' + x.name });
      ta.value = x.note || '';
      box.appendChild(ta);
      box.appendChild(h('div', { class: 'row', style: 'justify-content:flex-start;gap:6px' },
        h('button', { class: 'btn sm sun', type: 'button', onclick: function (e) {
          e.currentTarget.disabled = true;
          call('api.php?action=note', { user_id: x.id, note: ta.value }).then(function () { x.note = ta.value.trim(); show(false); }).catch(function (err) { alert(err.message); });
        } }, 'Uložit'),
        h('button', { class: 'btn sm', type: 'button', onclick: function () { show(false); } }, 'Zrušit')));
      ta.focus();
    };
    show(false);
    return box;
  }
  function quizCard(list) {
    return h('div', { class: 'card' }, h('div', { class: 'row' }, h('h2', null, 'Kvízy'), h('span', { class: 'small' }, 'za posledních 30 dní')),
      list.length ? h('div', { class: 'pv-tbl' }, h('table', null,
        h('thead', null, h('tr', null, ['Kvíz', 'Učitel', 'Hry', 'Hráči', 'Úspěšnost', 'Nejtěžší otázka'].map(function (c, i) { return h('th', { class: i >= 2 && i <= 4 ? 'n' : null }, c); }))),
        h('tbody', null, list.map(function (q) {
          return h('tr', null, h('td', null, h('b', null, q.title || '(bez názvu)'), h('span', { class: 'small' }, 'naposledy ' + fmt(q.last))),
            h('td', null, q.teacher || '–'), h('td', { class: 'n' }, q.games + (q.live ? ' (' + q.live + ' živě)' : '')), h('td', { class: 'n' }, String(q.players)),
            h('td', { class: 'n' }, q.success === null ? '–' : q.success + ' %'),
            h('td', null, q.hardest ? [q.hardest, h('span', { class: 'small' }, 'správně ' + q.hardest_rate + ' %')] : '–'));
        })))) : h('p', { class: 'muted' }, 'Za posledních 30 dní se žádný kvíz nehrál.'));
  }


  // Výsledky oslovování po týdnech odeslání + školy, ze kterých se někdo zaregistroval
  function outreachCard(o) {
    return h('div', { class: 'card' }, h('div', { class: 'row' }, h('h2', null, 'Výsledky oslovování'), h('span', { class: 'small' }, 'podle týdne, kdy škola dostala e-mail')),
      o.weeks.length ? h('div', { class: 'pv-tbl' }, h('table', null,
        h('thead', null, h('tr', null, ['Týden', 'Odesláno', 'Otevřeli odkaz', 'Odpověděli', 'Registrace ze školy', 'Z toho učitelé'].map(function (c, i) { return h('th', { class: i ? 'n' : null }, c); }))),
        h('tbody', null, o.weeks.map(function (w) {
          return h('tr', null, h('td', null, h('b', null, 'od ' + fmt(w.start))), h('td', { class: 'n' }, String(w.sent)),
            h('td', { class: 'n' }, w.clicked + ' · ' + pct(w.clicked, w.sent)), h('td', { class: 'n' }, w.replied + ' · ' + pct(w.replied, w.sent)),
            h('td', { class: 'n' }, String(w.users)), h('td', { class: 'n' }, String(w.teachers)));
        })))) : h('p', { class: 'muted' }, 'Zatím nic neodešlo.'),
      o.schools.length ? [h('h2', { style: 'margin-top:6px' }, 'Školy, ze kterých se někdo zaregistroval'), h('div', { class: 'pv-todo' }, o.schools.map(function (x) {
        return h('div', { class: 'pv-todo-item' }, h('div', { class: 'col', style: 'flex:1' }, h('b', null, x.school), h('span', { class: 'small' }, 'osloveno ' + fmt(x.sent) + ' · ' + pl(x.users, 'účet', 'účty', 'účtů') + ' · ' + pl(x.teachers, 'učitel', 'učitelé', 'učitelů') + ' · ' + pl(x.classes, 'třída', 'třídy', 'tříd'))));
      }))] : null,
      h('span', { class: 'small' }, 'Registrace = účet se školní adresou ze stejné domény jako oslovená škola, založený po odeslání e-mailu. Gmail, Seznam apod. poznat nejde, takže skutečné číslo může být vyšší.'));
  }

  PV.views.ucitele = function () {
    return Promise.all([call('api.php?action=teachers'), call('api.php?action=requests'), call('api.php?action=quizzes'), call('api.php?action=outreach_results')]).then(function (res) {
      var d = res[0], t = d.teachers, reqs = res[1].requests, quizzes = res[2].quizzes;
      var count = function (s) { return t.filter(function (x) { return x.state === s; }).length; };
      return { body: [
        h('h1', null, 'Učitelé a školy'),
        h('div', { class: 'pv-kpis' },
          kpi('Žádosti čekají', cz(reqs.length), reqs.length ? 'schválíš níž' : 'nic nečeká'),
          kpi('Učitelé', cz(t.length - count('request')), count('using') ? count('using') + ' s aktivní třídou' : 'zatím nikdo nemá aktivní třídu'),
          kpi('Třídy', cz(t.reduce(function (a, x) { return a + x.classes; }, 0)), pl(t.reduce(function (a, x) { return a + x.students; }, 0), 'žák', 'žáci', 'žáků') + ' celkem'),
          kpi('Odehrané kvízy', cz(t.reduce(function (a, x) { return a + x.games; }, 0)), 'za 30 dní')),
        requestsCard(reqs),
        h('div', { class: 'card' }, h('h2', null, 'Komu se ozvat'),
          d.todo.filter(function (x) { return !x.request; }).length ? h('div', { class: 'pv-todo' }, d.todo.filter(function (x) { return !x.request; }).map(function (x) {
            return h('div', { class: 'pv-todo-item' }, h('div', { class: 'col', style: 'flex:1' }, h('b', null, x.name + (x.school ? ' · ' + x.school : '')), h('span', { class: 'small' }, x.text)),
              h('div', { class: 'col' }, writeLink(x.email), testBtn(x.id)));
          })) : h('p', { class: 'muted' }, 'Nikomu, všichni učitelé jsou v pořádku ✓')),
        h('div', { class: 'card' }, h('h2', null, 'Všichni učitelé'),
          t.length ? h('div', { class: 'pv-tbl' }, h('table', null,
            h('thead', null, h('tr', null, ['Učitel', 'Škola', 'Od', 'Třídy', 'Žáci', 'Naposledy se učilo', 'Kvízy', 'Stav', 'Poznámka'].map(function (c, i) { return h('th', { class: i >= 3 && i <= 4 || i === 6 ? 'n' : null }, c); }))),
            h('tbody', null, t.map(function (x) {
              var st = STATE[x.state];
              return h('tr', null,
                h('td', null, h('b', null, x.name), h('span', { class: 'small' }, x.email)),
                h('td', null, x.school || '–', x.outreach ? h('span', { class: 'small' }, 'oslovená ' + fmt(x.outreach)) : null),
                h('td', null, fmt(x.since)), h('td', { class: 'n' }, String(x.classes)), h('td', { class: 'n' }, String(x.students)),
                h('td', null, weekAgo(x.last_week, d.week)), h('td', { class: 'n' }, String(x.games)),
                h('td', null, h('span', { class: 'pill st-' + st[1] }, st[0])),
                h('td', { class: 'pv-note-td' }, noteCell(x)));
            })))) : h('p', { class: 'muted' }, 'Zatím žádní učitelé.'),
          h('span', { class: 'small' }, 'Škola se pozná podle e-mailu učitele (stejná doména jako škola v seznamu oslovených). U Gmailu, Seznamu apod. je uvedená škola ze žádosti. Poznámky vidíš jen ty.')),
        quizCard(quizzes),
        outreachCard(res[3])
      ] };
    });
  };

  // ---------- Hlášení ----------
  var SRC = { app: ['App', 'Hlášení z aplikace'], err: ['JS', 'Chyba u uživatelů'], mail: ['@', 'E-mail'] };
  PV.views.hlaseni = function () {
    return call('api.php?action=issues').then(function (d) {
      var by = function (s) { return d.items.filter(function (i) { return i.state === s; }); };
      var shown = by(ui.issues);
      var set = function (it, state, btn) {
        btn.disabled = true;
        call('api.php?action=issue_state', { k: it.k, state: state }).then(PV.reload).catch(function (x) { if (x.message !== 'login') { alert(x.message); btn.disabled = false; } });
      };
      var TPL = [['Díky, opraveno', 'Dobrý den,\n\nděkuji za upozornění. Chybu jsme opravili a oprava už je v aplikaci.\n\nS pozdravem'],
        ['Podíváme se', 'Dobrý den,\n\nděkuji za zprávu. Podívám se na to a dám Vám vědět.\n\nS pozdravem'], ['Vlastní', 'Dobrý den,\n\n']];
      var replyForm = function (it, holder) {
        holder.textContent = '';
        var ta = h('textarea', { rows: '6', maxlength: '8000', 'aria-label': 'Text odpovědi' });
        ta.value = TPL[0][1];
        var err = h('p', { class: 'err', role: 'alert' });
        var send = h('button', { class: 'btn sm sun', type: 'button', onclick: function () {
          if (!send.dataset.sure) { send.dataset.sure = '1'; send.textContent = 'Opravdu odeslat z danke@srma.cz?'; return; }
          send.disabled = true; send.textContent = 'Odesílám…';
          call('api.php?action=reply', { k: it.k, text: ta.value }).then(function (j) {
            holder.textContent = ''; holder.appendChild(h('p', { class: 'pv-sent', role: 'status' }, 'Odpověď odešla na ' + j.to + '. Hlášení je mezi vyřešenými.'));
          }).catch(function (x) { err.textContent = x.message; send.disabled = false; send.textContent = 'Odeslat'; delete send.dataset.sure; });
        } }, 'Odeslat');
        holder.appendChild(h('div', { class: 'pv-reply' },
          h('div', { class: 'tpls' }, TPL.map(function (t) { return h('button', { type: 'button', onclick: function () { ta.value = t[1]; } }, t[0]); })),
          ta, h('span', { class: 'small' }, 'Odejde z danke@srma.cz s podpisem Marek Šrajer, SrmaLingua. Vykej, prosím.'), err,
          h('div', { class: 'row', style: 'justify-content:flex-start;gap:6px' }, send, h('button', { class: 'btn sm', type: 'button', onclick: function () { holder.textContent = ''; } }, 'Zrušit'))));
        ta.focus();
      };
      var act = function (it) {
        var b = function (label, state, cls) { var el = h('button', { class: 'btn sm' + (cls ? ' ' + cls : ''), type: 'button', onclick: function () { set(it, state, el); } }, label); return el; };
        var rep = it.reply && it.state !== 'done' ? h('button', { class: 'btn sm', type: 'button', onclick: function (e) { replyForm(it, e.currentTarget.closest('.pv-issue').querySelector('.pv-reply-holder')); } }, 'Odpovědět') : null;
        return it.state === 'new' ? [rep, b('Řeším', 'doing'), b('Vyřešeno', 'done', 'sun')] : it.state === 'doing' ? [rep, b('Vyřešeno', 'done', 'sun'), b('Zpět do nových', 'new')] : [b('Otevřít znovu', 'new')];
      };
      return { body: [
        h('div', { class: 'row' }, h('h1', null, 'Hlášení a připomínky'),
          seg([['new', 'Nové ' + by('new').length], ['doing', 'Řeším ' + by('doing').length], ['done', 'Vyřešené ' + by('done').length]], ui.issues, function (s) { ui.issues = s; PV.reload(); }, 'Stav')),
        d.mail_error ? h('div', { class: 'pv-note' }, d.mail_error) : null,
        h('div', { class: 'card' }, shown.length ? shown.map(function (it) {
          var s = SRC[it.src];
          return h('div', { class: 'pv-issue', 'data-k': it.k },
            h('span', { class: 'pv-src ' + it.src, title: s[1] }, s[0]),
            h('div', { class: 'col' }, h('b', null, it.title || '(bez textu)'), h('span', { class: 'small' }, it.meta + ' · ' + fmt(it.at, true)),
              it.text ? h('details', null, h('summary', { class: 'small' }, 'Zobrazit text'), h('p', { class: 'pv-text' }, it.text)) : null,
              h('div', { class: 'pv-reply-holder' })),
            h('div', { class: 'pv-act' }, act(it)));
        }) : h('p', { class: 'muted' }, ui.issues === 'new' ? 'Nic nového ✓' : 'Tady nic není.')),
        h('span', { class: 'small' }, 'Hlášení z aplikace označené jako vyřešené se vyřeší i v Admin panelu aplikace. Vyřešená chyba u uživatelů se vrátí mezi nové, když se znovu objeví.')
      ] };
    });
  };

  // ---------- Sítě (z databáze plánovače) ----------
  var NET = { youtube: 'YouTube', instagram: 'Instagram', facebook: 'Facebook', tiktok: 'TikTok' };
  var LANG = { de: 'NJ', en: 'AJ', es: 'ŠJ', cs: 'CZ' };
  var DAYS = ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'];
  var dayName = function (ymd) { var d = new Date(ymd + 'T12:00:00'); return DAYS[d.getDay()] + ' ' + d.getDate() + '. ' + (d.getMonth() + 1) + '.'; };
  function ytCard(y) {
    if (!y) return null;
    var delta = function (n) { return n === null || n === undefined ? null : (n >= 0 ? '+' : '') + cz(n) + ' za 7 dní'; };
    var tile = function (label, value, note) { return h('div', { class: 'pv-total' }, h('span', { class: 'label' }, label), h('b', null, value), h('span', { class: 'small' }, note || ' ')); };
    var c = y.channels[0];
    var nextWeek = c && c.since ? fmt(new Date(new Date(c.since + 'T12:00:00').getTime() + 7 * 86400000).toISOString().slice(0, 10)) : '';
    return h('div', { class: 'card' },
      h('div', { class: 'row' }, h('h2', null, 'YouTube celkem'), c ? h('span', { class: 'small' }, 'stav ' + fmt(c.at, true)) : null),
      c ? null : h('p', { class: 'muted' }, 'Čísla kanálu ještě nepřišla. Plánovač je stáhne při nejbližším běhu (do 10 minut).'),
      h('div', { class: 'pv-totals pv-yt' },
        c ? tile('Odběratelé', c.hidden ? 'skryto' : cz(c.subscribers), delta(c.week_subs) || 'změna za týden od ' + nextWeek) : null,
        c ? tile('Zhlédnutí kanálu', cz(c.views), delta(c.week_views)) : null,
        c ? tile('Videí na kanálu', cz(c.videos)) : null,
        tile('Videa z Plánovače', cz(y.ours.videos), 'naplánovaná přes Plánovač'),
        tile('Jejich zhlédnutí', cz(y.ours.views), cz(y.ours.likes) + ' To se mi líbí · ' + cz(y.ours.comments) + ' komentářů')),
      y.top.length ? h('div', { class: 'pv-list' }, h('h3', { class: 'pv-h3' }, 'Nejsledovanější videa'), y.top.map(function (v) {
        return h('div', { class: 'pv-post' }, h('span', { class: 'pill' }, LANG[v.lang] || ''),
          h('div', { class: 'col', style: 'flex:1' }, v.url ? h('a', { href: v.url, target: '_blank', rel: 'noopener' }, v.title || '(bez názvu)') : h('b', null, v.title), h('span', { class: 'small' }, fmt(v.at))),
          h('b', { class: 'pv-views' }, cz(v.views) + ' ×'));
      })) : null,
      h('span', { class: 'small' }, 'Zhlédnutí jednotlivých videí sleduje Plánovač 60 dní po zveřejnění.'));
  }

  PV.views.site = function () {
    return call('api.php?action=social').then(function (d) {
      var keys = Object.keys(d.days || {});
      var gaps = keys.slice(0, 7).filter(function (k) { return !d.days[k]; });
      var views = d.published.reduce(function (a, p) { return a + (p.views || 0); }, 0);
      return { body: [
        h('div', { class: 'row' }, h('h1', null, 'Sítě'), h('a', { class: 'btn sm', href: 'https://planovac.srma.cz/', target: '_blank', rel: 'noopener' }, 'Otevřít Plánovač')),
        d.error ? h('div', { class: 'alert' }, d.error) : null,
        h('div', { class: 'pv-kpis' },
          kpi('Vyšlo za 7 dní', cz(d.published.length), 'příspěvků na všech sítích'),
          kpi('Zhlédnutí YouTube', cz(views), 'u příspěvků za 7 dní'),
          kpi('Naplánováno', cz(d.planned.length), 'na 14 dní dopředu'),
          kpi('Dny bez příspěvku', cz(gaps.length), gaps.length ? 'v příštích 7 dnech' : 'příštích 7 dní je pokryto')),
        ytCard(d.youtube),
        h('div', { class: 'card' }, h('h2', null, 'Příštích 14 dní'),
          h('div', { class: 'pv-days' }, keys.map(function (k, i) {
            return h('div', { class: 'pv-day' + (d.days[k] ? '' : i < 7 ? ' gap' : ' empty') }, h('span', { class: 'small' }, dayName(k)), h('b', null, d.days[k] ? String(d.days[k]) : i < 7 ? 'chybí' : '–'));
          })),
          gaps.length ? h('span', { class: 'small' }, 'Bez příspěvku: ' + gaps.map(dayName).join(', ') + '.') : null),
        h('div', { class: 'pv-duo' },
          h('div', { class: 'card' }, h('h2', null, 'Vyšlo za 7 dní'),
            d.published.length ? d.published.map(function (p) {
              return h('div', { class: 'pv-post' }, h('span', { class: 'pill' }, NET[p.platform] || p.platform),
                h('div', { class: 'col', style: 'flex:1' }, p.url ? h('a', { href: p.url, target: '_blank', rel: 'noopener' }, p.title || '(bez názvu)') : h('b', null, p.title || '(bez názvu)'),
                  h('span', { class: 'small' }, (LANG[p.lang] || '') + ' · ' + fmt(p.at, true))),
                h('b', { class: 'pv-views' }, p.views === null ? '' : cz(p.views) + ' ×'));
            }) : h('p', { class: 'muted' }, 'Za posledních 7 dní nic nevyšlo.'),
            h('span', { class: 'small' }, 'Zhlédnutí jen z YouTube; u Instagramu a Facebooku je Meta zatím neposílá.')),
          h('div', { class: 'card' }, h('h2', null, 'Naplánováno'),
            d.planned.length ? d.planned.map(function (p) {
              return h('div', { class: 'pv-post' }, h('span', { class: 'pill' }, (LANG[p.lang] || '') + (p.kind === 'long' ? ' · dlouhé' : '')),
                h('div', { class: 'col', style: 'flex:1' }, h('b', null, p.title || '(bez popisku)'), h('span', { class: 'small' }, fmt(p.at, true) + ' · ' + p.platforms.map(function (x) { return NET[x] || x; }).join(', '))));
            }) : h('p', { class: 'muted' }, 'Nic není naplánované.')))
      ] };
    });
  };

  PV.ready();
})();
