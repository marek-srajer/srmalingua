'use strict';
// Provoz SrmaLingua – provoz.srma.cz (jen účet Admin). Záložky: Hlídač, Čísla, Učitelé a školy, Hlášení.
// Tenhle soubor: společné pomocníky (window.PV), horní lišta, přepínač vzhledu, přihlášení a Hlídač.
// Ostatní záložky jsou v prehledy.js (PV.views).
(function () {
  var app = document.getElementById('app');
  var GROUPS = ['Weby', 'Na pozadí', 'Aplikace'];
  var TABS = [['hlidac', 'Hlídač'], ['cisla', 'Čísla'], ['ucitele', 'Učitelé a školy', 'todo'], ['site', 'Sítě'], ['hlaseni', 'Hlášení', 'issues']];
  var PV = window.PV = { views: {}, counts: null };

  function h(tag, attrs) {
    var el = tag === 'svg' || tag === 'path' || tag === 'rect' || tag === 'line' || tag === 'circle' || tag === 'text' || tag === 'g'
      ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') el.setAttribute('class', v);
      else if (k === 'style') el.style.cssText = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2).toLowerCase(), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
  }
  function render() { app.textContent = ''; for (var i = 0; i < arguments.length; i++) add(app, arguments[i]); }
  function call(url, body) {
    var opt = { credentials: 'same-origin', headers: {} };
    if (body !== undefined) { opt.method = 'POST'; opt.headers['Content-Type'] = 'application/json'; opt.headers['X-SRMA-Request'] = '1'; opt.body = JSON.stringify(body); }
    return fetch(url, opt).then(function (r) {
      return r.json().catch(function () { return { ok: false, error: 'Neplatná odpověď serveru (' + r.status + ').' }; }).then(function (j) {
        if (r.status === 401 && url.indexOf('login') < 0) { showLogin(); throw new Error('login'); }
        if (!j.ok) throw new Error(j.error || 'Chyba');
        return j;
      });
    });
  }
  function fmt(s, time) {
    if (!s) return '–';
    var d = new Date(String(s).replace(' ', 'T'));
    var t = d.getDate() + '. ' + (d.getMonth() + 1) + '.';
    return time ? t + ' ' + d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0') : t;
  }
  PV.h = h; PV.call = call; PV.fmt = fmt; PV.reload = load;

  // ---------- vzhled: světlý / tmavý (volba se pamatuje v tomhle prohlížeči) ----------
  function theme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function themeBtn() {
    return h('button', { class: 'btn', type: 'button', 'aria-label': theme() === 'dark' ? 'Přepnout na světlý vzhled' : 'Přepnout na tmavý vzhled', onclick: function () {
      var t = theme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', t);
      try { localStorage.setItem('pv_theme', t); } catch (e) { /* bez paměti */ }
      load();
    } }, theme() === 'dark' ? 'Světlý' : 'Tmavý');
  }

  function showLogin() {
    var err = h('p', { class: 'err', role: 'alert' });
    var idI = h('input', { id: 'lid', autocomplete: 'username', required: true });
    var pwI = h('input', { id: 'lpw', type: 'password', autocomplete: 'current-password', required: true });
    var btn = h('button', { class: 'btn sun', type: 'submit' }, 'Přihlásit');
    render(h('div', { class: 'login' }, h('form', { class: 'card', onsubmit: function (e) {
      e.preventDefault(); btn.disabled = true; err.textContent = '';
      call('api.php?action=login', { identifier: idI.value, password: pwI.value }).then(load).catch(function (x) { err.textContent = x.message; btn.disabled = false; });
    } },
      h('h1', null, 'Provoz SrmaLingua'), h('p', { class: 'muted' }, 'Přihlas se účtem Admin ze SrmaLingua.'),
      h('div', { class: 'field' }, h('label', { for: 'lid' }, 'Jméno nebo e-mail'), idI),
      h('div', { class: 'field' }, h('label', { for: 'lpw' }, 'Heslo'), pwI), err, btn)));
    idI.focus();
  }

  function current() { var t = location.hash.slice(1); return TABS.some(function (x) { return x[0] === t; }) ? t : 'hlidac'; }

  function header(extra) {
    var cur = current();
    return h('header', { class: 'top' },
      h('span', { class: 'brand' }, 'Provoz'),
      h('nav', { class: 'tabs', 'aria-label': 'Části' }, TABS.map(function (t) {
        var n = t[2] && PV.counts ? PV.counts[t[2]] : 0;
        return h('a', { class: 'tab' + (cur === t[0] ? ' on' : ''), href: '#' + t[0], 'aria-current': cur === t[0] ? 'page' : null, 'data-tab': t[0] },
          t[1], n ? h('sup', { class: 'badge' }, String(n)) : null);
      })),
      extra || null,
      themeBtn(),
      h('a', { class: 'btn', href: 'https://emaily.srma.cz/' }, 'E-maily'),
      h('a', { class: 'btn', href: 'https://planovac.srma.cz/' }, 'Plánovač'),
      h('a', { class: 'out', href: '#', onclick: function (e) { e.preventDefault(); call('api.php?action=logout', {}).finally(showLogin); } }, 'Odhlásit'));
  }

  // ---------- Hlídač ----------
  var WDAY = ['Neděle', 'Pondělí', 'Úterý', 'Středa', 'Čtvrtek', 'Pátek', 'Sobota'];
  var MONTH = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];
  var WORD = { ok: 'v pořádku', warn: 'pozor', bad: 'nefunguje', unknown: 'bez údaje' };
  var pl = function (n, one, few, many) { return n + ' ' + (n === 1 ? one : n >= 2 && n <= 4 ? few : many); };
  function parse(s) { return new Date(String(s).replace(' ', 'T')); }
  function hm(d) { return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); }

  // posledních 7 dní po 4 hodinách: nejhorší stav v úseku → {id: {cells, pct}}
  function histories(d) {
    var now = parse(d.now).getTime(), slot = 4 * 3600000, n = 42, start = now - n * slot, by = {}, out = {};
    d.hist.forEach(function (r) {
      var i = Math.floor((parse(r.hour).getTime() - start) / slot);
      if (i < 0 || i >= n) return;
      (by[r.id] = by[r.id] || [])[i] = Math.max((by[r.id] || [])[i] || 0, +r.state);
    });
    var cls = ['ok', 'warn', 'bad'];
    d.checks.forEach(function (c) {
      var cells = by[c.id] || [], known = cells.filter(function (x) { return x !== undefined; }), good = known.filter(function (x) { return x === 0; }).length, els = [];
      for (var i = 0; i < n; i++) els.push(h('span', { class: 'hl-cell ' + (cells[i] === undefined ? 'none' : 'st-' + cls[cells[i]]) }));
      out[c.id] = { cells: els, pct: known.length ? Math.round(good / known.length * 100) + ' %' : '–' };
    });
    return out;
  }

  function lead(d) {
    var bad = d.checks.filter(function (c) { return c.state === 'bad'; });
    var warn = d.checks.filter(function (c) { return c.state === 'warn'; });
    var ok = d.checks.filter(function (c) { return c.state === 'ok'; }).length, all = d.checks.length;
    var st = bad.length ? 'bad' : warn.length ? 'warn' : ok ? 'ok' : 'unknown';
    var parts = st === 'unknown' ? ['Hlídač ještě nekontroloval.'] : [ok === all ? 'Všech ' + all + ' kontrol je v pořádku.' : ok + ' z ' + all + ' kontrol je v pořádku.'];
    bad.forEach(function (c) { parts.push(' Nefunguje ', h('b', { class: 'bad' }, c.name), ': ' + c.note + '.'); });
    warn.forEach(function (c) { parts.push(' Pozor potřebuje ', h('span', { class: 'hl' }, c.name), ': ' + c.note + '.'); });
    var first = bad[0] || warn[0];
    var note = st === 'unknown' ? 'Klikni na „Zkontrolovat teď“, nebo počkej na cron (každých 10 minut).'
      : first ? first.name + ' je ve stavu ' + WORD[first.state] + (first.since ? ' od ' + fmt(first.since, true) : '') + '. Upozornění jde na ' + d.to + ', až bude spraveno, přijde další.'
      : 'Když se něco pokazí, přijde e-mail na ' + d.to + '.';
    return { st: st, first: first, parts: parts, note: note, planner: d.checks.some(function (c) { return (c.id === 'planner' || c.id === 'queue') && (c.state === 'warn' || c.state === 'bad'); }) };
  }

  function sections(d) {
    var hist = histories(d);
    return GROUPS.map(function (g) {
      return [h('h2', null, g), h('div', { role: 'list' }, d.checks.filter(function (c) { return c.group === g; }).map(function (c) {
        var mark = h('span', { class: 'm' + (c.state === 'warn' ? ' w' : c.state === 'bad' ? ' b' : c.state === 'ok' ? '' : ' u'), role: 'img', 'aria-label': WORD[c.state] || c.state });
        var note = c.state === 'warn' ? h('span', { class: 'ul' }, 'pozor: ' + c.note) : c.state === 'bad' ? h('span', { class: 'bad' }, 'nefunguje: ' + c.note) : h('span', { class: 'd' }, c.note);
        return h('div', { class: 'hl-row', role: 'listitem', 'data-check': c.id, 'data-state': c.state }, mark,
          h('span', null, h('span', { class: 'n' }, c.name), ' ', note),
          h('span', { class: 'hl-cells', 'aria-hidden': 'true' }, hist[c.id].cells), h('span', { class: 'hl-pct' }, hist[c.id].pct));
      }))];
    });
  }

  function events(d) {
    return [h('h2', null, 'Co se změnilo'),
      d.events.length ? h('ul', { class: 'hl-list' }, d.events.map(function (e) {
        return h('li', null, fmt(e.ts, true) + ': ', h('span', { class: 'n' }, e.name), ' – ', e.state === 'warn' ? h('span', { class: 'ul' }, 'pozor') : e.state === 'bad' ? h('b', { class: 'bad' }, 'nefunguje') : 'v pořádku', e.note ? ' · ' + e.note : '');
      })) : h('p', { class: 'muted' }, 'Zatím žádné změny.'),
      h('p', { class: 'note' }, 'Upozornění i „Spraveno“ chodí e-mailem na ' + d.to + '.')];
  }

  function today(L, counts) {
    var items = [];
    if (L.planner) items.push(h('li', null, h('a', { href: 'https://planovac.srma.cz/' }, 'Naplánovat příspěvky'), ', ať se fronta zase naplní.'));
    if (counts && counts.todo) items.push(h('li', null, h('a', { href: '#ucitele' }, pl(counts.todo, 'úkol', 'úkoly', 'úkolů') + ' u učitelů'), ': žádosti o účet a komu se ozvat.'));
    if (counts && counts.issues) items.push(h('li', null, h('a', { href: '#hlaseni' }, pl(counts.issues, 'nové hlášení', 'nová hlášení', 'nových hlášení')), ' čeká na vyřízení.'));
    return h('section', null, h('h2', { class: 'today' }, 'Na dnešek'), items.length ? h('ul', { class: 'hl-list' }, items) : h('p', { class: 'muted' }, 'Dnes nic nečeká.'));
  }

  // Doručování e-mailů (DMARC) a místo na hostingu
  function mailCard(d) {
    return h('section', { 'aria-label': 'Doručování e-mailů' }, h('h2', null, 'Doručování e-mailů (DMARC)'), h('p', null, 'Za 30 dní podle odesílajícího serveru.'),
      d.dmarc.length ? h('div', { class: 'pv-tbl' }, h('table', null,
        h('thead', null, h('tr', null, ['Server', 'E-mailů', 'Prošlo'].map(function (c, i) { return h('th', { class: i ? 'n' : null }, c); }))),
        h('tbody', null, d.dmarc.map(function (r) {
          var st = r.pass === r.cnt ? 'ok' : r.pass === 0 ? 'bad' : 'warn', p = Math.round(r.pass / r.cnt * 100) + ' %';
          return h('tr', null, h('td', null, h('b', null, r.host || r.ip), h('span', { class: 'small' }, (r.host ? r.ip + ' · ' : '') + 'hlásí ' + r.orgs)),
            h('td', { class: 'n' }, String(r.cnt)), h('td', { class: 'n' }, st === 'ok' ? p : st === 'bad' ? h('b', { class: 'bad' }, p) : h('span', { class: 'ul' }, p)));
        })))) : h('p', null, 'Zatím žádná zpráva (poskytovatelé je posílají jednou denně na danke@srma.cz).'),
      h('p', { class: 'small', style: 'margin-top:.5rem' }, 'Server Endory (195.181.249.126) a Seznamu má mít 100 %. Neznámý server s 0 % se nejspíš za nás vydává – s p=none ještě projde, proto stojí za to hlídat.'));
  }
  function spaceCard(d) {
    var days = Object.keys(d.space).sort();
    if (days.length < 2) return null; // graf má smysl až od 2. dne
    var sum = function (k) { return d.space[k][0] + d.space[k][1]; };
    var max = Math.max.apply(null, days.map(sum)) || 1, last = d.space[days[days.length - 1]];
    return h('section', { 'aria-label': 'Místo na hostingu' }, h('h2', null, 'Místo na hostingu'), h('p', null, 'Měří se jednou denně.'),
      h('div', { class: 'hl-space', role: 'img', 'aria-label': 'Sloupcový graf využití místa za posledních ' + Math.min(60, days.length) + ' dní' }, days.slice(-60).map(function (k) {
        return h('i', { title: fmt(k) + ': ' + Math.round(sum(k)) + ' MB', style: 'height:' + Math.max(4, Math.round(sum(k) / max * 56)) + 'px' });
      })),
      h('p', { class: 'space-note' }, 'Teď ', h('span', { class: 'hl' }, 'databáze ' + Math.round(last[0]) + ' MB'), ' a soubory ' + Math.round(last[1]) + ' MB.'));
  }

  PV.views.hlidac = function () {
    return Promise.all([call('api.php?action=status'), call('api.php?action=counts').catch(function () { return PV.counts; })]).then(function (res) {
      var d = res[0], counts = res[1]; if (counts) PV.counts = counts;
      var runBtn = h('button', { class: 'btn', type: 'button', 'data-run': '', onclick: function () {
        runBtn.disabled = true; runBtn.textContent = 'Kontroluji…';
        call('api.php?action=run').then(load).catch(function (x) { if (x.message !== 'login') { alert(x.message); runBtn.disabled = false; runBtn.textContent = 'Zkontrolovat teď'; } });
      } }, 'Zkontrolovat teď');
      var L = lead(d), when = parse(d.last_run || d.now);
      var sheet = h('article', { class: 'sheet', 'aria-label': 'Celkový stav', 'data-overall': L.st },
        h('h1', null, WDAY[when.getDay()] + ' ' + when.getDate() + '. ' + MONTH[when.getMonth()] + ', ' + hm(when)),
        h('p', { class: 'sub' }, d.last_run ? 'Poslední kontrola proběhla ' + when.getDate() + '. ' + (when.getMonth() + 1) + '. v ' + hm(when) + '. Kontroly běží každých deset minut.' : 'Zatím nekontroloval. Kontroly běží každých deset minut.'),
        h('p', { class: 'hl-lead' }, L.parts),
        h('div', { class: 'hl-acts' }, L.planner ? h('a', { class: 'btn pri', href: 'https://planovac.srma.cz/' }, 'Otevřít Plánovač') : null, runBtn),
        h('p', { class: 'note' }, L.note),
        sections(d),
        h('p', { class: 'note' }, 'Pruh u každé kontroly ukazuje posledních 7 dní, jeden dílek jsou 4 hodiny. Zeleně v pořádku, žlutě pozor, červeně nefunguje, šedě bez kontroly.'),
        events(d));
      return { extra: null, body: [h('div', { class: 'hl-cols' }, sheet, h('aside', { class: 'hl-side', 'aria-label': 'Poznámky na okraji' }, today(L, counts), mailCard(d), spaceCard(d)))] };
    });
  };

  // ---------- načtení záložky ----------
  function load() {
    var tab = current();
    PV.lastExtra = null;
    render(header(null), h('p', { class: 'loading' }, 'Načítám…'));
    call('api.php?action=counts').then(function (c) { PV.counts = c; var top = app.querySelector('.top'); if (top && current() === tab) top.replaceWith(header(PV.lastExtra)); }).catch(function () { /* odznaky nejsou nutné */ });
    PV.views[tab]().then(function (v) {
      if (current() !== tab) return;
      PV.lastExtra = v.extra || null;
      render(header(PV.lastExtra), h('main', { class: 'wrap' }, v.body));
    }).catch(function (x) { if (x.message !== 'login') render(header(null), h('main', { class: 'wrap' }, h('div', { class: 'alert' }, x.message))); });
  }
  PV.ready = function () {
    window.addEventListener('hashchange', load);
    load();
    setInterval(function () { if (document.visibilityState === 'visible' && current() === 'hlidac' && !document.querySelector('.login')) load(); }, 5 * 60000);
  };
})();
