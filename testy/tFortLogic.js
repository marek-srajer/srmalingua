// Pevnost v2: čisté funkce (suroviny za učení, okamžité stavby, truhla, úkoly, série, převod v1, předhradí, ozdoby)
module.exports = async (p) => {
  const r = await p.evaluate(() => {
    const N = new Date(2026, 10, 25, 12).getTime();
    const DAY = 86400000;
    const A = { slovicka: true, chyby: true };
    const mk = (lv, extra) => Object.assign(newFortress(N), extra || {}, { lv: Object.assign({}, newFortress(N).lv, lv || {}) });
    const out = {};
    // earnOnce
    {
      const a = fortEarn(mk(), 'x1', 'veta', N);
      const b = fortEarn(a.f, 'x1', 'veta', N);
      out.earnOnce = a.c === 1 && a.d === 1 && b.c === 0 && b.d === 0 && b.f.c === a.f.c && b.f.d === a.f.d;
    }
    // fullStore: plný sklad nespotřebuje klíč, věta zaplatí později ten den
    {
      const full = mk({}, { c: 150, d: 150 });
      const a = fortEarn(full, 'fs', 'veta', N);
      const freed = Object.assign({}, a.f, { c: 100, d: 100 });
      const b = fortEarn(freed, 'fs', 'veta', N);
      out.fullStore = a.c === 0 && a.d === 0 && !a.f.fx.includes('fs') && b.c === 1 && b.d === 1 && b.f.fx.includes('fs');
    }
    // goalLocalDay: 00:30 místního času, UTC je ještě včera → včerejší cíl se nepočítá
    {
      const M = new Date(2026, 10, 26, 0, 30).getTime();
      const utc = new Date(M).toISOString().slice(0, 10);
      out.goalLocalDay = utc === fortDay(M) ? 'skip (UTC)' : fortGoalDone({ lastLessonDate: utc, todayCompletedCount: 2, dailyGoalTarget: 2 }, M) === false;
      // den učení je podle Prahy: lekce v 0:30 českého času patří už k novému dni
      out.goalPragueDay = fortGoalDone({ lastLessonDate: pragueDate(M), todayCompletedCount: 2, dailyGoalTarget: 2 }, M) === true;
      out.pragueAfterMidnight = pragueDate(Date.UTC(2026, 10, 25, 23, 30)) === '2026-11-26' && pragueDate(Date.UTC(2026, 6, 25, 22, 30)) === '2026-07-26';
    }
    // cap
    {
      let f = mk({ hrad: 5, pristav: 2 }, { c: 0, d: 0 });
      for (let i = 0; i < 500; i++) f = fortEarn(f, 'v' + i, 'veta', N).f;
      out.cap = Math.abs(f.fe.c - 400) < 1e-9 && Math.abs(f.fe.d - 400) < 1e-9 && Math.floor(f.c + 1e-9) === 400;
    }
    // bonus
    {
      let f = mk({ hrad: 5, lom: 3, farma: 3 }, { c: 0, d: 0 });
      let sum = 0;
      for (let i = 0; i < 10; i++) {
        const x = fortEarn(f, 'b' + i, 'veta', N);
        sum += x.c;
        f = x.f;
      }
      out.bonus = sum > 10;
    }
    // instantBuild
    {
      const f = fortStart(mk(), 'skola', N);
      const g = fortStart(mk({ hrad: 2 }), 'lom', N);
      out.instantBuild = f.lv.skola === 1 && f.d === 70 && f.c === 70 && f.news.includes('skola') && !('bs' in f) && g.lv.lom === 2 && g.d === 60 && g.c === 70;
    }
    // kovarna
    {
      const c = fortCost('lom', 2, mk({ kovarna: 2 }));
      out.kovarna = c.d === 32 && c.c === 24;
    }
    // migrate
    {
      const now = Date.now();
      const raw = { v: 1, lv: { hrad: 2, farma: 1, lom: 1, pila: 1, skola: 0, pekarna: 2, akademie: 0, trziste: 0, kovarna: 0, pristav: 0 }, c: 50, d: 50, t: now, bs: [{ id: 'lom', to: 2, end: now + 3600000, total: 3600000 }], fd: fortDay(now), fm: 0, fx: [], ak: 0, news: [] };
      const f = sanitizeFortress(raw);
      out.migrate = !!f && f.v === 2 && f.lv.lom === 2 && f.lv.pekarna === 2 && f.c >= 50 && f.d >= 50 && !('bs' in f) && f.news.includes('lom') && f.lv.hostinec === 0;
    }
    // chestOnce
    {
      const a = fortChest(mk(), true, N);
      const b = fortChest(a.f, true, N);
      const z = fortChest(mk(), false, N);
      out.chestOnce = a.got && a.f.c === 130 && a.f.d === 130 && !b.got && b.f.c === 130 && !z.got;
    }
    // tasks
    {
      const t3 = fortDayTasks(mk(), A, N).tq;
      const t4 = fortDayTasks(mk({ hrad: 3 }), A, N).tq;
      const again = fortDayTasks(fortDayTasks(mk(), A, N), { slovicka: false, chyby: false }, N).tq;
      let noRev = true;
      for (let i = 0; i < 30; i++) {
        const tq = fortDayTasks(mk(), { slovicka: false, chyby: false }, N + i * DAY).tq;
        if (tq.includes('slovicka') || tq.includes('chyby') || tq.length !== 3 || !tq.includes('lekce')) noRev = false;
      }
      out.tasks = t3.length === 3 && t3.includes('lekce') && new Set(t3).size === 3 && t4.length === 4 && t4.includes('lekce') && JSON.stringify(again) === JSON.stringify(t3) && JSON.stringify(fortDayTasks(mk(), A, N).tq) === JSON.stringify(t3) && noRev;
    }
    // taskReward
    {
      const f = fortDayTasks(mk(), A, N);
      const a = fortTaskDone(f, 'lekce', N);
      const b = fortTaskDone(a.f, 'lekce', N);
      const notToday = ['cil', 'slovicka', 'veta', 'chyby', 'spoj'].find((t) => !f.tq.includes(t));
      const c = fortTaskDone(f, notToday, N);
      out.taskReward = !!a.reward && a.reward.c === 15 && a.reward.d === 15 && a.f.c === 115 && a.f.d === 115 && !b.reward && b.f.c === 115 && !c.reward && c.f.c === 100;
    }
    // streak
    {
      let f = mk({ hrad: 5 });
      const bonuses = [];
      for (let i = 0; i < 7; i++) {
        const now = N + i * DAY;
        f = fortDayTasks(f, A, now);
        let bonus = null;
        for (const t of f.tq) {
          const x = fortTaskDone(f, t, now);
          f = x.f;
          if (x.streakBonus) bonus = x.streakBonus;
        }
        bonuses.push(bonus ? bonus.c + '/' + bonus.d : '-');
      }
      const ser7 = f.ser;
      const skipped = fortTick(f, N + 8 * DAY);
      out.streak = bonuses.join(',') === '-,-,50/50,-,-,-,150/150' && ser7 === 7 && skipped.ser === 0;
      out.streakDetail = bonuses.join(',') + ' ser7=' + ser7 + ' skip=' + skipped.ser;
    }
    // midnight
    {
      let f = fortDayTasks(mk(), A, N);
      f = fortEarn(f, 'm1', 'veta', N).f;
      f = fortTaskDone(f, 'lekce', N).f;
      const t = fortTick(f, N + DAY);
      const n = fortDayTasks(t, A, N + DAY);
      out.midnight = f.fx.length === 1 && f.fe.c > 0 && t.fx.length === 0 && t.fe.c === 0 && t.fe.d === 0 && t.tq.length === 0 && t.td.length === 0 && n.tq.length === 3 && fortEarn(n, 'm1', 'veta', N + DAY).c > 0;
    }
    // predhradi
    {
      const rich = { c: 800, d: 800 };
      const f4 = mk({ hrad: 4, pristav: 2 }, rich);
      const f5 = mk({ hrad: 5, pristav: 2 }, rich);
      out.predhradi = !!fortCanUpgrade(f4, 'hostinec') && fortStart(f4, 'hostinec', N).lv.hostinec === 0 && fortCanUpgrade(f5, 'hostinec') === null && fortStart(f5, 'hostinec', N).lv.hostinec === 1;
    }
    // ornaments
    {
      let f = mk({ hrad: 5, pristav: 2 }, { c: 800, d: 800 });
      const slots0 = fortOrnSlots(f);
      const cost0 = fortOrnCost(f);
      f = fortAddOrn(f, 'strom', N);
      const cost1 = fortOrnCost(f);
      for (let i = 0; i < 5; i++) f = fortAddOrn(f, 'vlajka', N);
      const six = f.orn.length;
      const c6 = f.c;
      f = fortAddOrn(f, 'socha', N);
      const blocked = f.orn.length === 6 && f.c === c6;
      { const g = mk({ hrad: 5, pristav: 2 }, { c: 800, d: 800 }); g.orn = Array(35).fill('strom'); out.ornCapCost = fortOrnCost(g).c <= fortCap(g); }
      const bad = fortAddOrn(mk({ hrad: 5, pristav: 2 }, { c: 800, d: 800 }), 'drak', N).orn.length === 0;
      f = fortStart(f, 'hostinec', N);
      out.ornaments = slots0 === 6 && cost0.c === 40 && cost0.d === 40 && cost1.c === 44 && six === 6 && blocked && bad && fortOrnSlots(f) === 8 && fortAddOrn(f, 'socha', N).orn.length === 7;
    }
    return out;
  });
  console.log('FORTLOGIC', JSON.stringify(r));
  const bad = Object.keys(r).filter((k) => r[k] === false);
  if (bad.length) throw new Error('tFortLogic selhalo: ' + bad.join(', '));
};
