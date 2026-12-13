// Pevnost v2 v aplikaci: denní úkoly, okamžitá stavba, suroviny a úkol za lekci, truhla jednou, bez three.js, 390 px
module.exports = async (p) => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const base = require('./run3.js.user.json');
  let saved = null;
  global.apiHook = async (u, r) => {
    if (u.pathname.includes('progress.php') && r.method() === 'POST') {
      try {
        const b = JSON.parse(r.postData());
        if (b.user && b.user.fortress) saved = b.user.fortress;
      } catch (e) {}
      return { ok: true };
    }
    if (u.pathname.includes('auth.php') && u.search.includes('me')) return { ok: true, user: { ...base, tourDone: true, tourV: Number(process.env.TOURV || 4), dailyGoalTarget: 1, todayCompletedCount: 0 } };
    return null;
  };
  const click = (t) => p.evaluate((t) => { const b = [...document.querySelectorAll('button')].filter((x) => x.textContent.trim().includes(t) && !x.disabled && x.offsetParent); const x = b[b.length - 1]; if (x) { x.click(); return true; } return false; }, t);
  const nav = (t) => p.evaluate((t) => { const b = [...document.querySelectorAll('button')].find((x) => x.offsetParent && x.textContent.trim().startsWith(t)); if (b) { b.click(); return true; } return false; }, t);
  const tasks = () => p.evaluate(() => [...document.querySelectorAll('[data-fort-task]')].map((x) => x.getAttribute('data-fort-task') + (x.getAttribute('data-done') === '1' ? '+' : '')));
  const text = () => p.evaluate(() => document.body.innerText);
  const R = {};
  const ok = {};
  await p.setViewport({ width: 1280, height: 900 });
  await p.reload({ waitUntil: 'networkidle0' });
  await sleep(1800);

  // 1) Pevnost: Dnešní úkoly (3), bez truhly, stavba hned
  R.nav = await nav('Pevnost');
  await sleep(1500);
  const t1 = await text();
  R.tasks1 = await tasks();
  ok.tasksShown = /Dnešní úkoly/.test(t1) && R.tasks1.length === 3 && R.tasks1.includes('lekce');
  ok.noChestYet = !/Otevřít truhlu/.test(t1);
  ok.threeMissingButUsable = /Vylepšit/.test(t1);
  await click('Vylepšit');
  await sleep(1800);
  const t2 = await text();
  ok.builtNow = /Dřevěná tvrz/.test(t2) && !!saved && saved.v === 2 && saved.lv.hrad === 2 && !('bs' in saved);
  R.afterBuild = saved && { c: saved.c, d: saved.d, lv: saved.lv.hrad };
  const c0 = saved ? saved.c : 0;
  const d0 = saved ? saved.d : 0;

  // 2) 390 px bez vodorovného posunu
  await p.setViewport({ width: 390, height: 844 });
  await sleep(800);
  R.scroll = await p.evaluate(() => [document.documentElement.scrollWidth, document.body.scrollWidth]);
  ok.noHScroll = R.scroll[0] <= 390 && R.scroll[1] <= 390;
  await p.setViewport({ width: 1280, height: 900 });
  await sleep(600);

  // 3) Lekce se správnými větami
  await nav('Cesta');
  await sleep(1200);
  const lid = await p.evaluate(() => { const b = [...document.querySelectorAll('button[title]')].find((x) => !x.disabled && x.className.includes('emerald-500')); if (!b) return null; const t = b.title.split(' – ')[0]; const l = LESSONS_DATA.find((l) => l.title === t); b.click(); return l && l.id; });
  R.lid = lid;
  await sleep(1200);
  await click('Rozumím, začít');
  await sleep(600);
  let good = 0;
  R.notes = [];
  for (let k = 0; k < 20; k++) {
    const ex = await p.evaluate((lid) => { const l = LESSONS_DATA.find((l) => l.id === lid); const m = document.body.innerText.match(/Věta (\d+)\/(\d+)/); if (!m) return null; return { corr: l.exercises[Number(m[1]) - 1].correctGerman }; }, lid);
    if (!ex) break;
    for (const w of ex.corr) { await p.evaluate((w) => { const b = [...document.querySelectorAll('button')].reverse().find((x) => x.textContent.trim() === w); b && b.click(); }, w); await sleep(120); }
    await p.evaluate(() => [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Zkontrolovat')?.click());
    await sleep(600);
    const tt = await text();
    if (/Naprosto správn|Muy bien/.test(tt)) good++;
    const n = (tt.match(/🏰[^\n]*/) || [])[0];
    if (n && R.notes.length < 2) R.notes.push(n);
    await p.evaluate(() => [...document.querySelectorAll('button')].find((b) => /^(POKRAČOVAT|Pokračovat|Další|Rozumím)/i.test(b.textContent.trim()))?.click());
    await sleep(600);
  }
  R.good = good;
  await sleep(1500);
  R.afterLesson = saved && { c: saved.c, d: saved.d, tq: saved.tq, td: saved.td };
  ok.lessonEarned = good > 0 && !!saved && saved.c > c0 + good && saved.d > d0 + good && saved.td.includes('lekce');
  ok.noteBricks = R.notes.length > 0 && R.notes.every((x) => /🧱/.test(x) && /🪵/.test(x) && !/min/.test(x));

  // 4) Truhla po splnění denního cíle, jen jednou
  await nav('Pevnost');
  await sleep(1500);
  R.tasks2 = await tasks();
  ok.lessonTaskTicked = R.tasks2.includes('lekce+');
  const t3 = await text();
  // mimo Prahu může být místní den jiný než den učení (lastLessonDate je datum v Praze): cíl i truhla počkají
  R.midnightWindow = await p.evaluate(() => pragueDate() !== fortDay(Date.now()));
  ok.chestShown = R.midnightWindow ? !/Otevřít truhlu/.test(t3) : /Otevřít truhlu/.test(t3);
  const cBefore = saved ? saved.c : 0;
  await click('Otevřít truhlu');
  await sleep(1800);
  const t4 = await text();
  R.chestNote = (t4.match(/[^\n]*truhl[^\n]*/gi) || []).slice(0, 3);
  ok.chestClaimed = R.midnightWindow || !!saved && saved.chest.length === 10 && saved.c > cBefore && !/Otevřít truhlu/.test(t4);
  await nav('Cesta');
  await sleep(800);
  await nav('Pevnost');
  await sleep(1200);
  ok.chestOnce = !/Otevřít truhlu/.test(await text());

  console.log('FORTUI', JSON.stringify({ R, ok }));
  const bad = Object.keys(ok).filter((k) => !ok[k]);
  if (bad.length) throw new Error('tFortUi selhalo: ' + bad.join(', '));
};
