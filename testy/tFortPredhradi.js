// Předhradí a ozdoby: s hradem V jde postavit Hostinec a ozdoba se uloží; bez hradu V je Předhradí zamčené (funguje i bez three.js)
module.exports = async (p) => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const base = require('./run3.js.user.json');
  let saved = null;
  let fort = null;
  global.apiHook = async (u, r) => {
    if (u.pathname.includes('progress.php') && r.method() === 'POST') {
      try {
        const b = JSON.parse(r.postData());
        if (b.user && b.user.fortress) saved = b.user.fortress;
      } catch (e) {}
      return { ok: true };
    }
    if (u.pathname.includes('auth.php') && u.search.includes('me')) return { ok: true, user: { ...base, tourDone: true, tourV: Number(process.env.TOURV || 4), fortress: fort } };
    return null;
  };
  const open = async (lv) => {
    fort = { v: 2, lv, c: 500, d: 500, fx: [], news: [], orn: [] };
    saved = null;
    await p.setViewport({ width: 1280, height: 900 });
    await p.reload({ waitUntil: 'networkidle0' });
    await sleep(1500);
    await p.evaluate(() => [...document.querySelectorAll('button')].find((x) => x.offsetParent && x.textContent.trim().startsWith('Pevnost'))?.click());
    await sleep(1500);
  };
  const sel = (q) => p.evaluate((q) => { const b = document.querySelector(q); if (b && !b.disabled) { b.click(); return true; } return false; }, q);
  const build = () => p.evaluate(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Postavit' && x.offsetParent); return b ? (b.disabled ? 'disabled' : (b.click(), 'clicked')) : 'none'; });
  const text = () => p.evaluate(() => document.body.innerText);
  const R = {};
  const ok = {};

  // 1) bez hradu V: Předhradí zamčené
  await open({ hrad: 4, farma: 2, lom: 2, pila: 2 });
  R.outer = await p.evaluate(() => [...document.querySelectorAll('[data-fort-outer]')].map((x) => x.textContent.trim()));
  ok.listed = R.outer.length === 5 && R.outer[0].startsWith('Hostinec') && R.outer.every((x) => x.includes('🔒'));
  await sel('[data-fort-outer="hostinec"]');
  await sleep(600);
  const t1 = await text();
  ok.lockedText = /Odemkne se s hradem V/.test(t1) && /Hostinec/.test(t1);
  R.lockedBuild = await build();
  ok.lockedNoBuild = R.lockedBuild === 'disabled';

  // 2) s hradem V: postav Hostinec, přidej ozdobu
  await open({ hrad: 5, farma: 3, lom: 3, pila: 2 });
  R.outer2 = await p.evaluate(() => [...document.querySelectorAll('[data-fort-outer]')].map((x) => x.textContent.trim()));
  ok.unlocked = R.outer2.length === 5 && R.outer2.every((x) => !x.includes('🔒') && x.includes('parcela'));
  await sel('[data-fort-outer="hostinec"]');
  await sleep(600);
  R.build = await build();
  await sleep(1500);
  ok.hostinecBuilt = R.build === 'clicked' && !!saved && saved.lv.hostinec === 1 && saved.d < 500 && /Hostinec · I/.test(await text());
  const c1 = saved ? saved.c : 0;
  const t2 = await text();
  ok.slots = /0 z 8 míst/.test(t2);
  ok.ornClick = await sel('[data-fort-orn="strom"]');
  await sleep(1500);
  const t3 = await text();
  ok.ornSaved = !!saved && Array.isArray(saved.orn) && saved.orn[0] === 'strom' && saved.c === c1 - 40 && /1 z 8 míst/.test(t3) && /Strom stojí na místě 1/.test(t3);

  // 3) 390 px bez vodorovného posunu
  await p.setViewport({ width: 390, height: 844 });
  await sleep(800);
  R.scroll = await p.evaluate(() => [document.documentElement.scrollWidth, document.body.scrollWidth]);
  ok.noHScroll = R.scroll[0] <= 390 && R.scroll[1] <= 390;

  console.log('FORTPRED', JSON.stringify({ R, ok }));
  const bad = Object.keys(ok).filter((k) => !ok[k]);
  if (bad.length) throw new Error('tFortPredhradi selhalo: ' + bad.join(', '));
};
