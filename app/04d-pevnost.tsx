// ============================================================================
// PEVNOST (3D stavění za učení) – pro všechny přihlášené (ne Host)
// Cihly a dřevo přibývají jen za učení (věta, slovíčko, lekce, denní truhla,
// denní úkoly); stavba je hotová hned. Stav se ukládá do účtu (pole fortress,
// v: 2) a počítá se v prohlížeči. 3D kreslí three.js r128 z našeho serveru
// (./three.min.js, nahráno ručně – CSP nepustí cizí skripty).
// Spuštění pro všechny: FORTRESS_PREVIEW = false.
// ============================================================================
const FORTRESS_PREVIEW = false;
const canFortress = (u?: { role?: string } | null) => !!u && u.role !== 'Host' && u.role !== 'Dítě' && (!FORTRESS_PREVIEW || u.role === 'Admin');

type FortId = 'hrad' | 'farma' | 'lom' | 'pila' | 'skola' | 'akademie' | 'pekarna' | 'kovarna' | 'trziste' | 'pristav' | 'hostinec' | 'stale' | 'vez' | 'zahrada' | 'studna';
type FortTask = 'lekce' | 'cil' | 'slovicka' | 'veta' | 'chyby' | 'spoj';
interface FortressState {
  v: 2;
  lv: Record<FortId, number>;
  /** cihly, dřevo (desetinná čísla, zobrazuje se dolů zaokrouhleno) */
  c: number;
  d: number;
  /** den (místní), cvičení/slovíčka, která už dnes dala suroviny, kolik se dnes získalo (do stropu) */
  fd: string;
  fx: string[];
  fe: { c: number; d: number };
  /** akademie: kdy naposledy dala ochranu série (ms) */
  ak: number;
  /** dokončené stavby, které hráč ještě neviděl (oslava) */
  news: string[];
  /** dnešní úkoly, dnes splněné, den vyzvednuté truhly */
  tq: FortTask[];
  td: FortTask[];
  chest: string;
  /** série dní se všemi úkoly a poslední takový den */
  ser: number;
  serDay: string;
  /** ozdoby v pořadí míst */
  orn: string[];
}

const FORT_EARN_CAP = 400;
const FORT_INFO: Record<FortId, { name: string; max: number; tiers: string[]; perk: string; base: [number, number]; need: number }> = {
  hrad: { name: 'Hrad', max: 5, tiers: ['Palisáda', 'Dřevěná tvrz', 'Kamenná tvrz', 'Hrad', 'Královský hrad'], perk: 'Určuje nejvyšší úroveň ostatních budov a velikost skladu. Od úrovně III máš 4. denní úkol (od dalšího dne), úroveň V odemkne Předhradí.', base: [40, 30], need: 1 },
  farma: { name: 'Farma', max: 3, tiers: ['Pole', 'Pole a stodola', 'Statek s mlýnem'], perk: 'Každá úroveň přidá 10 % cihel i dřeva za učení', base: [25, 10], need: 1 },
  lom: { name: 'Lom', max: 3, tiers: ['Lom', 'Lom s chatou', 'Lom s jeřábem'], perk: 'Každá úroveň přidá 10 % cihel za učení', base: [20, 15], need: 1 },
  pila: { name: 'Pila', max: 2, tiers: ['Kůlna', 'Vodní pila'], perk: 'Každá úroveň přidá 10 % dřeva za učení', base: [15, 20], need: 1 },
  skola: { name: 'Škola', max: 2, tiers: ['Škola', 'Velká škola'], perk: 'Každá úroveň přidá 5 % cihel i dřeva za učení', base: [30, 30], need: 1 },
  pekarna: { name: 'Pekárna', max: 2, tiers: ['Pekárna', 'Velká pekárna'], perk: 'Každá úroveň ti dá +1 život v každé lekci', base: [20, 20], need: 1 },
  akademie: { name: 'Akademie', max: 2, tiers: ['Akademie', 'Velká akademie'], perk: 'Dává ochranu série (zmrazení): úroveň I každých 7 dní, úroveň II každé 4 dny', base: [35, 25], need: 2 },
  trziste: { name: 'Tržiště', max: 1, tiers: ['Tržiště'], perk: 'Směna surovin: 20 dřeva za 10 cihel, nebo 20 cihel za 10 dřeva', base: [30, 30], need: 2 },
  kovarna: { name: 'Kovárna', max: 2, tiers: ['Kovárna', 'Velká kovárna'], perk: 'Každá úroveň zlevní další stavby o 10 %', base: [40, 40], need: 3 },
  pristav: { name: 'Přístav', max: 2, tiers: ['Přístav', 'Velký přístav'], perk: 'Každá úroveň zvětší sklad o 25 %', base: [60, 40], need: 4 },
  // Předhradí (od hradu V): celé ≈ 4200 dřeva + 3200 cihel, každá úroveň přidá 2 místa pro ozdoby
  hostinec: { name: 'Hostinec', max: 3, tiers: ['Hostinec', 'Velký hostinec', 'Hostinec s dvorem'], perk: 'Předhradí: každá úroveň přidá 2 místa pro ozdoby', base: [150, 110], need: 5 },
  stale: { name: 'Stáje', max: 3, tiers: ['Stáje', 'Velké stáje', 'Stáje s jízdárnou'], perk: 'Předhradí: každá úroveň přidá 2 místa pro ozdoby', base: [140, 100], need: 5 },
  vez: { name: 'Strážní věž', max: 3, tiers: ['Strážní věž', 'Vysoká věž', 'Věž s hláskou'], perk: 'Předhradí: každá úroveň přidá 2 místa pro ozdoby', base: [130, 120], need: 5 },
  zahrada: { name: 'Zahrada', max: 3, tiers: ['Zahrada', 'Zahrada s altánem', 'Zámecká zahrada'], perk: 'Předhradí: každá úroveň přidá 2 místa pro ozdoby', base: [130, 90], need: 5 },
  studna: { name: 'Studna', max: 3, tiers: ['Studna', 'Studna se stříškou', 'Kamenná kašna'], perk: 'Předhradí: každá úroveň přidá 2 místa pro ozdoby', base: [150, 110], need: 5 }
};
const FORT_IDS = Object.keys(FORT_INFO) as FortId[];
const FORT_OUTER: FortId[] = ['hostinec', 'stale', 'vez', 'zahrada', 'studna'];
const FORT_START: Record<FortId, number> = { hrad: 1, farma: 1, lom: 1, pila: 1, skola: 0, pekarna: 0, akademie: 0, trziste: 0, kovarna: 0, pristav: 0, hostinec: 0, stale: 0, vez: 0, zahrada: 0, studna: 0 };
const FORT_TASKS: FortTask[] = ['lekce', 'cil', 'slovicka', 'veta', 'chyby', 'spoj'];
// 'vanoce' (vánoční stromek) se nekupuje, dává ho adventní kalendář 24. 12.
const FORT_ORN_KINDS = ['strom', 'vlajka', 'socha', 'lucerna', 'kvetiny', 'vanoce'];
const FORT_ORN_SHOP = FORT_ORN_KINDS.filter((k) => k !== 'vanoce');
const FORT_ORN_TEXT: Record<string, string> = { strom: '🌳 Strom', vlajka: '🚩 Vlajka', socha: '🗿 Socha', lucerna: '🏮 Lucerna', kvetiny: '🌷 Květiny', vanoce: '🎄 Vánoční stromek' };
/** Názvy budov v jazyce kurzu (výslovnost hlasem kurzu) */
const FORT_WORDS: Record<string, Record<string, string>> = {
  de: { hrad: 'die Burg', farma: 'der Bauernhof', lom: 'der Steinbruch', pila: 'das Sägewerk', skola: 'die Schule', akademie: 'die Akademie', pekarna: 'die Bäckerei', kovarna: 'die Schmiede', trziste: 'der Markt', pristav: 'der Hafen', hostinec: 'das Gasthaus', stale: 'der Stall', vez: 'der Wachturm', zahrada: 'der Garten', studna: 'der Brunnen' },
  en: { hrad: 'the castle', farma: 'the farm', lom: 'the quarry', pila: 'the sawmill', skola: 'the school', akademie: 'the academy', pekarna: 'the bakery', kovarna: 'the forge', trziste: 'the market', pristav: 'the harbour', hostinec: 'the inn', stale: 'the stable', vez: 'the watchtower', zahrada: 'the garden', studna: 'the well' },
  es: { hrad: 'el castillo', farma: 'la granja', lom: 'la cantera', pila: 'el aserradero', skola: 'la escuela', akademie: 'la academia', pekarna: 'la panadería', kovarna: 'la herrería', trziste: 'el mercado', pristav: 'el puerto', hostinec: 'la posada', stale: 'el establo', vez: 'la torre de vigilancia', zahrada: 'el jardín', studna: 'el pozo' }
};
function fortWord(id: string): string {
  const lang = typeof ACTIVE_COURSE === 'string' && FORT_WORDS[ACTIVE_COURSE] ? ACTIVE_COURSE : 'de';
  return FORT_WORDS[lang][id] || '';
}
const FORT_LANG_TAG: Record<string, string> = { de: 'de', en: 'en', es: 'es' };
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];
const DAY_MS = 86400000;

function fortDay(now: number) {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function fortYesterday(now: number) {
  const d = new Date(now);
  d.setDate(d.getDate() - 1);
  return fortDay(d.getTime());
}
function newFortress(now = Date.now()): FortressState {
  return { v: 2, lv: { ...FORT_START }, c: 100, d: 100, fd: fortDay(now), fx: [], fe: { c: 0, d: 0 }, ak: 0, news: [], tq: [], td: [], chest: '', ser: 0, serDay: '', orn: [] };
}
/** v1 → v2: dopočítá výrobu a stavby podle starých pravidel k okamžiku now, pak rozestavěné dokončí hned */
function fortMigrateV1(f: FortressState, raw: any, now: number) {
  const num = (x: any, d: number) => (Number.isFinite(Number(x)) ? Number(x) : d);
  let t = Math.min(now, num(raw.t, now));
  const rawBuilds: any[] = Array.isArray(raw.bs) ? raw.bs : raw.b ? [raw.b] : [];
  const bs = rawBuilds
    .filter((b) => b && FORT_IDS.includes(b.id) && !FORT_OUTER.includes(b.id))
    .slice(0, 2)
    .map((b) => ({ id: b.id as FortId, to: Math.max(1, Math.min(FORT_INFO[b.id as FortId].max, Math.floor(num(b.to, 1)))), end: num(b.end, now) }))
    .filter((b, i, arr) => arr.findIndex((x) => x.id === b.id) === i)
    .sort((a, b) => a.end - b.end);
  const step = (until: number) => {
    const h = Math.max(0, until - t) / 3600000;
    const bonus = 1 + 0.1 * f.lv.farma + 0.05 * f.lv.skola;
    const cap = fortCap(f);
    if (f.c < cap) f.c = Math.min(cap, f.c + 6 * f.lv.lom * bonus * h);
    if (f.d < cap) f.d = Math.min(cap, f.d + 8 * f.lv.pila * bonus * h);
    t = Math.max(t, until);
  };
  for (const b of bs) {
    step(Math.min(b.end, now));
    f.lv[b.id] = Math.max(f.lv[b.id], b.to);
    f.news = [...f.news, b.id].slice(-5);
  }
  step(now);
}
/** Bezpečné načtení z účtu (cokoli divného = výchozí hodnoty) */
function sanitizeFortress(raw: any): FortressState | undefined {
  if (!raw || typeof raw !== 'object' || (raw.v !== 1 && raw.v !== 2)) return undefined;
  const now = Date.now();
  const f = newFortress(now);
  FORT_IDS.forEach((id) => {
    const n = Math.floor(Number(raw.lv?.[id]));
    if (Number.isFinite(n)) f.lv[id] = Math.max(FORT_START[id] ? 1 : 0, Math.min(FORT_INFO[id].max, n));
  });
  const num = (x: any, d: number) => (Number.isFinite(Number(x)) ? Number(x) : d);
  const day = (x: any) => (typeof x === 'string' ? x.slice(0, 10) : '');
  const strs = (x: any, ok: (s: string) => boolean, max: number) => (Array.isArray(x) ? x.filter((s: any) => typeof s === 'string' && ok(s)).slice(-max) : []);
  f.c = Math.max(0, num(raw.c, 60));
  f.d = Math.max(0, num(raw.d, 60));
  f.fd = day(raw.fd) || f.fd;
  f.fx = strs(raw.fx, () => true, 800);
  f.ak = Math.max(0, Math.min(now, num(raw.ak, 0)));
  f.news = strs(raw.news, (x) => FORT_IDS.includes(x as FortId), 5);
  if (raw.v === 1) fortMigrateV1(f, raw, now);
  else {
    f.fe = { c: Math.max(0, Math.min(FORT_EARN_CAP, num(raw.fe?.c, 0))), d: Math.max(0, Math.min(FORT_EARN_CAP, num(raw.fe?.d, 0))) };
    f.tq = strs(raw.tq, (x) => FORT_TASKS.includes(x as FortTask), 4) as FortTask[];
    f.td = strs(raw.td, (x) => f.tq.includes(x as FortTask), 4) as FortTask[];
    f.chest = day(raw.chest);
    f.ser = Math.max(0, Math.min(7, Math.floor(num(raw.ser, 0))));
    f.serDay = day(raw.serDay);
    f.orn = strs(raw.orn, (x) => FORT_ORN_KINDS.includes(x), 6 + 2 * 3 * FORT_OUTER.length);
  }
  return f;
}

function fortCap(f: FortressState) {
  return Math.round((50 + 100 * f.lv.hrad) * (1 + 0.25 * f.lv.pristav));
}
/** Bonus budov k surovinám za učení */
function fortMult(f: FortressState) {
  const both = 1 + 0.1 * f.lv.farma + 0.05 * f.lv.skola;
  return { c: both + 0.1 * f.lv.lom, d: both + 0.1 * f.lv.pila };
}
function fortCost(id: FortId, to: number, f?: FortressState) {
  const [d, c] = FORT_INFO[id].base;
  const k = f ? 1 - 0.1 * f.lv.kovarna : 1;
  return { d: Math.round(d * to * k), c: Math.round(c * to * k) };
}
/** Nový den: vynuluje dnešní pojistky a úkoly; série končí, když včera nebyla celá sada */
function fortTick(f0: FortressState, now = Date.now()): FortressState {
  const f: FortressState = { ...f0, lv: { ...f0.lv }, fe: { ...f0.fe } };
  const day = fortDay(now);
  if (f.fd !== day) {
    if (f.serDay !== day && f.serDay !== fortYesterday(now)) f.ser = 0;
    f.fd = day;
    f.fx = [];
    f.fe = { c: 0, d: 0 };
    f.tq = [];
    f.td = [];
  }
  return f;
}
/** Přičte suroviny (sklad je strop) a vrátí, kolik celých přibylo */
function fortAdd(f: FortressState, c: number, d: number) {
  const cap = fortCap(f);
  const c0 = Math.floor(f.c);
  const d0 = Math.floor(f.d);
  const ac = Math.max(0, Math.min(c, cap - f.c));
  const ad = Math.max(0, Math.min(d, cap - f.d));
  f.c += ac;
  f.d += ad;
  return { ac, ad, c: Math.floor(f.c) - c0, d: Math.floor(f.d) - d0 };
}
/** Odměna za učení: jen jednou za klíč a den, denní strop, bonus budov */
function fortEarn(f0: FortressState, key: string, kind: 'veta' | 'slovo' | 'lekce', now = Date.now()): { f: FortressState; c: number; d: number } {
  const f = fortTick(f0, now);
  if (f.fx.includes(key)) return { f, c: 0, d: 0 };
  const base = kind === 'lekce' ? 5 : 1;
  const m = fortMult(f);
  const wc = Math.min(kind === 'slovo' ? 0 : base * m.c, FORT_EARN_CAP - f.fe.c);
  const wd = Math.min(base * m.d, FORT_EARN_CAP - f.fe.d);
  const r = fortAdd(f, wc, wd);
  // plný sklad: klíč nespotřebuj, ať cvičení dá suroviny, až se místo uvolní
  if (wc + wd > 0 && !r.ac && !r.ad) return { f, c: 0, d: 0 };
  f.fx = [...f.fx, key].slice(-800);
  f.fe.c += r.ac;
  f.fe.d += r.ad;
  return { f, c: r.c, d: r.d };
}
/** Denní truhla za splněný denní cíl (jednou za den) */
function fortChest(f0: FortressState, goalDone: boolean, now = Date.now()): { f: FortressState; got: boolean } {
  const f = fortTick(f0, now);
  if (!goalDone || f.chest === f.fd) return { f, got: false };
  f.chest = f.fd;
  fortAdd(f, 30, 30);
  return { f, got: true };
}
/** Úkoly dne: lekce vždy + další podle data (stejné pro všechny), jen ty, které jde splnit */
function fortDayTasks(f0: FortressState, avail: { slovicka: boolean; chyby: boolean }, now = Date.now()): FortressState {
  const f = fortTick(f0, now);
  if (f.tq.length) return f;
  const pool = FORT_TASKS.filter((t) => t !== 'lekce' && (t !== 'slovicka' || avail.slovicka) && (t !== 'chyby' || avail.chyby));
  let seed = 0;
  for (const ch of f.fd) seed = (seed * 31 + ch.charCodeAt(0)) % 2147483647;
  for (let i = pool.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  f.tq = ['lekce', ...pool.slice(0, (f.lv.hrad >= 3 ? 4 : 3) - 1)];
  f.td = [];
  return f;
}
/** Splněný úkol: +15/+15; celá sada dne prodlouží sérii (3 dny +50/+50, 7 dní +150/+150, pak znovu od 1) */
function fortTaskDone(f0: FortressState, task: string, now = Date.now()): { f: FortressState; reward: { c: number; d: number } | null; streakBonus: { c: number; d: number } | null } {
  const f = fortTick(f0, now);
  const t = task as FortTask;
  if (!f.tq.includes(t) || f.td.includes(t)) return { f, reward: null, streakBonus: null };
  f.td = [...f.td, t];
  fortAdd(f, 15, 15);
  let streakBonus: { c: number; d: number } | null = null;
  if (f.tq.every((x) => f.td.includes(x)) && f.serDay !== f.fd) {
    f.ser = (f.ser >= 7 ? 0 : f.ser) + 1;
    f.serDay = f.fd;
    const b = f.ser === 7 ? 150 : f.ser === 3 ? 50 : 0;
    if (b) {
      fortAdd(f, b, b);
      streakBonus = { c: b, d: b };
    }
  }
  return { f, reward: { c: 15, d: 15 }, streakBonus };
}
const FORT_TASK_TEXT: Record<FortTask, string> = { lekce: 'Dokonči lekci', cil: 'Splň denní cíl', slovicka: 'Zopakuj aspoň 5 slovíček', veta: 'Zahraj Větu dne', chyby: 'Oprav chybu v Chybovníku', spoj: 'Zahraj Spoj dvojice' };
/** Které úkoly dnes jde splnit (opakování se spouští jen s naplánovanými slovíčky, Chybovník jen s chybami) */
function fortAvail(u: UserAccount) {
  return { slovicka: dueReviewIds(u).length >= 5, chyby: dueMistakeIds(u).length > 0 };
}
/** Denní cíl aplikace je dnes splněný (lastLessonDate je datum v Praze; když se liší od místního dne pevnosti, cíl počká) */
function fortGoalDone(u: UserAccount, now = Date.now()) {
  const day = pragueDate(now);
  return day === fortDay(now) && u.lastLessonDate === day && (u.todayCompletedCount || 0) >= (u.dailyGoalTarget || 2);
}
/** Pevnost účtu s dnešními úkoly (založí je) a odškrtnutým denním cílem, když je splněný */
function fortSync(u: UserAccount, now = Date.now()): FortressState | undefined {
  if (!u.fortress) return undefined;
  const f = fortDayTasks(u.fortress, fortAvail(u), now);
  return fortGoalDone(u) ? fortTaskDone(f, 'cil', now).f : f;
}
/** Splní úkol dne v účtu (úkoly dne nejdřív založí podle stavu před změnou) */
function fortUserTask(u: UserAccount, task: FortTask, now = Date.now()): UserAccount {
  if (!u.fortress || !canFortress(u)) return u;
  return { ...u, fortress: fortTaskDone(fortSync(u, now)!, task, now).f };
}
/** Text „+N 🧱 +N 🪵“ jen s tím, co opravdu přibylo */
function fortGain(c: number, d: number) {
  return [c ? `+${c} 🧱` : '', d ? `+${d} 🪵` : ''].filter(Boolean).join(' ');
}
function fortDaysWord(n: number) {
  return n === 1 ? 'den' : n >= 2 && n <= 4 ? 'dny' : 'dní';
}
function fortCanUpgrade(f: FortressState, id: FortId): string | null {
  const info = FORT_INFO[id];
  const to = f.lv[id] + 1;
  if (to > info.max) return 'Nejvyšší úroveň';
  if (f.lv[id] === 0 && f.lv.hrad < info.need && FORT_OUTER.includes(id)) return 'Odemkne se s hradem V';
  if (f.lv[id] === 0 && f.lv.hrad < info.need) return `Postavíš, až bude hrad na úrovni ${ROMAN[info.need]}`;
  if (id !== 'hrad' && to > f.lv.hrad) return `Nejdřív vylepši hrad na ${ROMAN[to]}`;
  const cost = fortCost(id, to, f);
  if (f.d < cost.d || f.c < cost.c) return 'Málo surovin';
  return null;
}
/** Stavba je hotová hned (oslava přes news) */
function fortStart(f0: FortressState, id: FortId, now = Date.now()): FortressState {
  const f = fortTick(f0, now);
  if (fortCanUpgrade(f, id)) return f;
  const to = f.lv[id] + 1;
  const c = fortCost(id, to, f);
  f.d -= c.d;
  f.c -= c.c;
  f.lv[id] = to;
  f.news = [...f.news, id].slice(-5);
  return f;
}
/** Ozdoby: 6 míst + 2 za každou úroveň předhradí, cena 40/40 a +10 % s každou další */
function fortOrnSlots(f: FortressState) {
  return 6 + 2 * FORT_OUTER.reduce((s, id) => s + f.lv[id], 0);
}
function fortOrnCost(f: FortressState) {
  // cena roste o 10 %, ale nikdy nad velikost skladu (jinak by poslední místa nešla koupit)
  const n = Math.min(Math.round(40 * Math.pow(1.1, f.orn.length)), Math.floor(fortCap(f)));
  return { c: n, d: n };
}
function fortAddOrn(f0: FortressState, kind: string, now = Date.now()): FortressState {
  const f = fortTick(f0, now);
  const cost = fortOrnCost(f);
  if (!FORT_ORN_SHOP.includes(kind) || f.orn.length >= fortOrnSlots(f) || f.c < cost.c || f.d < cost.d) return f;
  f.c -= cost.c;
  f.d -= cost.d;
  f.orn = [...f.orn, kind];
  return f;
}
/** Akademie: za kolik ms bude další ochrana série (0 = hned) */
function fortAkademieWait(f: FortressState, now = Date.now()) {
  if (!f.lv.akademie) return -1;
  const every = (f.lv.akademie >= 2 ? 4 : 7) * DAY_MS;
  return Math.max(0, f.ak + every - now);
}
/** Tržiště: směna 20 → 10 */
function fortTrade(f0: FortressState, give: 'c' | 'd', now = Date.now()): FortressState {
  const f = fortTick(f0, now);
  if (!f.lv.trziste || f[give] < 20) return f;
  const get = give === 'c' ? 'd' : 'c';
  const cap = fortCap(f);
  if (f[get] >= cap) return f;
  f[give] -= 20;
  f[get] = Math.min(cap, f[get] + 10);
  return f;
}
/** Kolik životů má hráč v lekci (5 + pekárna) */
function fortHearts(u?: { fortress?: FortressState } | null) {
  return 5 + (u?.fortress ? u.fortress.lv.pekarna || 0 : 0);
}
function fortFmtDays(ms: number) {
  const h = Math.ceil(ms / 3600000);
  return h >= 48 ? `${Math.ceil(h / 24)} dní` : h >= 24 ? '1 den' : `${h} h`;
}

// ---------------------------------------------------------------------------
// three.js: načte se až při otevření pevnosti
// ---------------------------------------------------------------------------
let threePromise: Promise<any> | null = null;
function loadThree(): Promise<any> {
  const w = window as any;
  if (w.THREE) return Promise.resolve(w.THREE);
  if (!threePromise) {
    threePromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = './three.min.js?v=r128';
      s.async = true;
      s.onload = () => (w.THREE ? resolve(w.THREE) : reject(new Error('three')));
      s.onerror = () => {
        threePromise = null;
        reject(new Error('three'));
      };
      document.head.appendChild(s);
    });
  }
  return threePromise;
}

type FortScene = { setLevels: (lv: Record<string, number>, builds: { id: string; p: number }[], orn?: string[]) => void; focus: (id: string) => void; dispose: () => void; bump: () => void };

/** Postaví 3D scénu do canvasu; štítky budov kreslí do tagsEl */
function createFortScene(T: any, canvas: HTMLCanvasElement, tagsEl: HTMLElement, onPick: (id: string) => void): FortScene {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  const lin = (c: string) => new T.Color(c).convertSRGBToLinear();
  const scene = new T.Scene();
  scene.background = new T.Color('#1a2148');
  scene.fog = new T.Fog('#1a2148', 60, 130);
  const camera = new T.PerspectiveCamera(38, 1, 0.1, 200);
  scene.add(new T.HemisphereLight(lin('#8fa2e8'), lin('#2a1f22'), 0.7));
  const sun = new T.DirectionalLight(lin('#ffc890'), 2.6);
  sun.position.set(-18, 22, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 90 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  const rim = new T.DirectionalLight(lin('#6d7cff'), 0.35);
  rim.position.set(16, 8, -14);
  scene.add(rim);

  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const M = (c: string, o: any = {}) => new T.MeshStandardMaterial(Object.assign({ color: lin(c), roughness: 0.9, metalness: 0, flatShading: true }, o));
  const mat: Record<string, any> = {
    stone: M('#8d8a96'), stoneD: M('#6d6a78'), stoneL: M('#a6a3ad'), slate: M('#3c4157'), slateB: M('#4a3f52'),
    wood: M('#6b4a33'), woodL: M('#8a6545'), plaster: M('#cfc2a8'), grass: M('#5d7046'), grassD: M('#4c5d3a'), dirt: M('#7a6650'),
    rock: M('#4a4652'), rockD: M('#3a3742'), leaf: M('#3f5a3a'), leafD: M('#34482f'), water: M('#3c6f8f', { roughness: 0.25, metalness: 0.1 }),
    win: new T.MeshStandardMaterial({ color: '#ffcf7a', emissive: '#ffa531', emissiveIntensity: 2.2, flatShading: true }),
    gold: M('#d9a849', { metalness: 0.4, roughness: 0.45 }), cloth: M('#2e7d5b'), thatch: M('#8f7547'), red: M('#7c3b2e'),
    wheat: M('#c9a64a'), crop: M('#6f8a3c'), wool: M('#e6e1d6'), soil: M('#5e4a36'), lock: M('#5b5d6b')
  };
  const world = new T.Group();
  scene.add(world);
  const mesh = (geo: any, m: any, x = 0, y = 0, z = 0, p: any = world) => {
    const o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = true;
    o.receiveShadow = true;
    p.add(o);
    return o;
  };
  const box = (w: number, h: number, d: number, m: any, x: number, y: number, z: number, p?: any) => mesh(new T.BoxGeometry(w, h, d), m, x, y + h / 2, z, p);
  const cyl = (r: number, h: number, m: any, x: number, y: number, z: number, p?: any, seg = 10, rb?: number) =>
    mesh(new T.CylinderGeometry(r, rb === undefined ? r : rb, h, seg), m, x, y + h / 2, z, p);
  const cone = (r: number, h: number, m: any, x: number, y: number, z: number, p?: any, seg = 10) => mesh(new T.ConeGeometry(r, h, seg), m, x, y + h / 2, z, p);
  const gable = (w: number, h: number, d: number, m: any, x: number, y: number, z: number, p?: any) => {
    const s = new T.Shape();
    s.moveTo(-w / 2, 0);
    s.lineTo(0, h);
    s.lineTo(w / 2, 0);
    s.lineTo(-w / 2, 0);
    const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
    g.translate(0, 0, -d / 2);
    return mesh(g, m, x, y, z, p);
  };
  const crenels = (w: number, d: number, y: number, p: any, size = 0.32) => {
    const n = Math.round(w / (size * 2));
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + size / 2 + (i * (w - size)) / (n - 1 || 1);
      box(size, size, size, mat.stoneL, x, y, d / 2 - size / 2, p);
      box(size, size, size, mat.stoneL, x, y, -d / 2 + size / 2, p);
    }
    const m = Math.round(d / (size * 2));
    for (let i = 1; i < m - 1; i++) {
      const z = -d / 2 + size / 2 + (i * (d - size)) / (m - 1);
      box(size, size, size, mat.stoneL, w / 2 - size / 2, y, z, p);
      box(size, size, size, mat.stoneL, -w / 2 + size / 2, y, z, p);
    }
  };
  const windows = (p: any, list: number[][]) =>
    list.forEach(([x, y, z, w, h]) => {
      const o = box(w || 0.18, h || 0.3, 0.06, mat.win, x, y, z, p);
      o.castShadow = false;
    });

  // --- ostrov ---
  const ISL = 15.5;
  const island = (R: number, cx: number, cz: number, deep: number, seg: number) => {
    const top = new T.CylinderGeometry(R, R - 0.6, 1.1, seg, 1);
    const tp = top.attributes.position;
    for (let i = 0; i < tp.count; i++) {
      const x = tp.getX(i), z = tp.getZ(i);
      if (Math.hypot(x, z) > R - 2) {
        const k = 1 + (rnd() - 0.5) * 0.07;
        tp.setX(i, x * k);
        tp.setZ(i, z * k);
      }
    }
    top.computeVertexNormals();
    const t = mesh(top, mat.grass, cx, -0.55, cz);
    const under = new T.ConeGeometry(R - 0.6, deep, seg, 3, true);
    const up = under.attributes.position;
    for (let i = 0; i < up.count; i++) {
      const y = up.getY(i);
      if (y < deep / 2 - 0.1) {
        const k = 1 + (rnd() - 0.5) * 0.35;
        up.setX(i, up.getX(i) * k);
        up.setZ(i, up.getZ(i) * k);
        up.setY(i, y + (rnd() - 0.5) * 0.9);
      }
    }
    under.computeVertexNormals();
    mesh(under, mat.rock, cx, -1.1 - deep / 2, cz).rotation.x = Math.PI;
    return t;
  };
  island(ISL, 0, 0, 12, 18);
  mesh(new T.CylinderGeometry(5.6, 7.6, 1.6, 14), mat.grassD, 0, 0.8, -5);
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const s = box(1.2, 0.04, 1.1, mat.dirt, Math.sin(t * 3) * 1.4, t > 0.8 ? (1.55 * (t - 0.8)) / 0.2 : 0, 13 - t * 13);
    s.rotation.y = t;
    s.castShadow = false;
  }
  for (let i = 0; i < 30; i++) {
    const a = rnd() * Math.PI * 2, r = ISL - 2.2 + rnd() * 2;
    const o = mesh(new T.DodecahedronGeometry(0.25 + rnd() * 0.5, 0), rnd() > 0.5 ? mat.rock : mat.stoneD, Math.cos(a) * r, 0.1, Math.sin(a) * r);
    o.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
  }
  const river = new T.PlaneGeometry(1.6, 22, 1, 10);
  const rp = river.attributes.position;
  for (let i = 0; i < rp.count; i++) rp.setX(i, rp.getX(i) + Math.sin(rp.getY(i) * 0.45) * 1.1);
  const rv = mesh(river, mat.water, 12.6, 0.03, 0);
  rv.rotation.x = -Math.PI / 2;
  rv.castShadow = false;
  const tree = (x: number, z: number, s = 1) => {
    const g = new T.Group();
    g.position.set(x, 0, z);
    world.add(g);
    cyl(0.09 * s, 0.6 * s, mat.wood, 0, 0, 0, g, 6);
    cone(0.55 * s, 1.3 * s, rnd() > 0.5 ? mat.leaf : mat.leafD, 0, 0.45 * s, 0, g, 7);
    cone(0.42 * s, 1 * s, mat.leaf, 0, 1.1 * s, 0, g, 7);
  };
  [[-13, -3], [-12, -8.6], [-7.4, -12], [-3, -13.4], [1.6, -13.8], [9, -11.2], [12.2, -9], [-14, 2], [-13.4, 8.4], [-9.6, 12], [7.6, 12.8], [11, 11], [14.2, 4], [-1.4, -9.6], [3.4, -9.4], [-11.6, -1], [8.4, -4], [-6, -9.4]].forEach(
    ([x, z]) => tree(x, z, 0.8 + rnd() * 0.6)
  );

  // --- předhradí: menší ostrov na západě, most přes mezeru (do hradu V šedý a zavřený) ---
  const OX = -25.5, OZ = 5, OR = 8;
  const outerTop = island(OR, OX, OZ, 8, 14);
  const bridge = new T.Group();
  bridge.position.set(-16.5, 0.02, OZ);
  world.add(bridge);
  for (let i = 0; i < 9; i++) box(0.36, 0.1, 1.5, mat.woodL, -1.9 + i * 0.44, 0, 0, bridge);
  [-0.72, 0.72].forEach((z) => {
    box(4.2, 0.08, 0.08, mat.wood, 0, 0.62, z, bridge);
    [-1.9, 0, 1.9].forEach((x) => cyl(0.06, 0.66, mat.wood, x, 0, z, bridge, 5));
  });
  const gate = new T.Group();
  gate.position.set(-17.6, 0, OZ);
  world.add(gate);
  box(0.14, 0.9, 1.6, mat.wood, 0, 0, 0, gate);
  box(0.16, 0.12, 1.7, mat.red, 0, 0.55, 0, gate);
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    box(0.9, 0.04, 1, mat.dirt, OX + 7 - t * 5.2, 0, OZ + Math.sin(t * 3) * 0.3).castShadow = false;
  }

  // --- budovy ---
  const palisade = (g: any, r: number, h: number) => {
    const n = Math.round(r * 9);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const d = Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2));
      if (Math.abs(d) < 0.5) continue;
      const hh = h * (0.9 + rnd() * 0.2);
      cyl(0.15, hh, mat.wood, Math.cos(a) * r, 0, Math.sin(a) * r, g, 6);
      cone(0.15, 0.3, mat.woodL, Math.cos(a) * r, hh, Math.sin(a) * r, g, 6);
    }
  };
  const watchtower = (g: any, x: number, z: number, h = 3) => {
    [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]].forEach(([a, b]) => cyl(0.08, h, mat.wood, x + a, 0, z + b, g, 5));
    box(1.3, 0.12, 1.3, mat.woodL, x, h, z, g);
    box(1.3, 0.45, 0.06, mat.wood, x, h + 0.12, z + 0.62, g);
    box(1.3, 0.45, 0.06, mat.wood, x, h + 0.12, z - 0.62, g);
    cone(1.05, 0.9, mat.thatch, x, h + 0.55, z, g, 4).rotation.y = Math.PI / 4;
  };
  const parcel = (g: any) => {
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      box(0.5, 0.05, 0.18, mat.dirt, Math.cos(a) * 1.4, 0, Math.sin(a) * 1.4, g).rotation.y = -a;
    }
    cyl(0.06, 1, mat.wood, 0, 0, 0, g, 5);
    box(0.8, 0.45, 0.06, mat.woodL, 0, 0.75, 0, g);
    return 1.8;
  };
  const BUILD: Record<string, (g: any, lv: number) => number> = {
    hrad(g, lv) {
      seed = 21;
      if (lv <= 2) {
        palisade(g, 3.6, lv === 1 ? 1.5 : 1.9);
        watchtower(g, -2, -1.6, lv === 1 ? 2.6 : 3.2);
        if (lv === 1) {
          box(1.8, 1.1, 1.4, mat.woodL, 0.9, 0, -0.6, g);
          gable(2.1, 0.9, 1.6, mat.thatch, 0.9, 1.1, -0.6, g).rotation.y = Math.PI / 2;
          windows(g, [[0.9, 0.5, 0.11]]);
          return 4.4;
        }
        watchtower(g, 2.2, -1.6, 3.2);
        box(2.4, 2.6, 2.2, mat.woodL, 0, 0, -0.4, g);
        box(2.6, 0.15, 2.4, mat.wood, 0, 1.3, -0.4, g);
        cone(2, 1.6, mat.thatch, 0, 2.6, -0.4, g, 4).rotation.y = Math.PI / 4;
        windows(g, [[-0.5, 1.8, 0.71], [0.5, 1.8, 0.71], [0, 0.7, 0.71, 0.4, 0.6]]);
        cyl(0.04, 1.1, mat.wood, 0, 4.2, -0.4, g, 6);
        box(0.6, 0.35, 0.03, mat.cloth, 0.3, 4.9, -0.4, g);
        return 5.8;
      }
      if (lv === 3) {
        box(5, 1.8, 3.6, mat.stone, 0, 0, 0, g);
        crenels(5, 3.6, 1.8, g);
        box(2.2, 3.8, 2.2, mat.stoneL, 0, 0, -0.3, g);
        crenels(2.2, 2.2, 3.8, g, 0.28);
        gable(2.5, 1.2, 2.5, mat.slate, 0, 4.1, -0.3, g);
        [[-2.6, 1.9], [2.6, 1.9]].forEach(([x, z]) => watchtower(g, x, z, 2.6));
        box(1, 1.3, 0.25, mat.wood, 0, 0, 1.82, g);
        windows(g, [[-0.5, 2.5, 0.81], [0.5, 2.5, 0.81], [0, 3.2, 0.81]]);
        return 6.2;
      }
      box(5.2, 2.4, 3.6, mat.stone, 0, 0, 0, g);
      crenels(5.2, 3.6, 2.4, g);
      box(2.2, 4.2, 2.2, mat.stoneL, 0, 0, -0.2, g);
      crenels(2.2, 2.2, 4.2, g, 0.28);
      cone(1.7, 1.8, mat.slate, 0, 4.5, -0.2, g, 4).rotation.y = Math.PI / 4;
      [[-2.7, 1.9], [2.7, 1.9], [-2.7, -1.9], [2.7, -1.9]].forEach(([tx, tz]) => {
        cyl(0.75, 3.3, mat.stoneD, tx, 0, tz, g, 10);
        cyl(0.86, 0.3, mat.stone, tx, 3.3, tz, g, 10);
        cone(0.95, 1.5, lv === 5 ? mat.gold : mat.slate, tx, 3.6, tz, g, 10);
      });
      box(1.1, 1.5, 0.25, mat.wood, 0, 0, 1.82, g);
      windows(g, [[-0.5, 2.5, 0.92], [0.5, 2.5, 0.92], [0, 3.4, 0.92], [-2.7, 2.2, 0.76], [2.7, 2.2, 0.76], [-1.6, 1.4, 1.82], [1.6, 1.4, 1.82]]);
      cyl(0.04, 1.2, mat.wood, 0, 6.3, -0.2, g, 6);
      g.userData.flag = box(0.7, 0.4, 0.03, mat.cloth, 0.36, 7.05, -0.2, g);
      if (lv === 5) {
        const W = 8.6, D = 7.4;
        box(W, 1.3, 0.5, mat.stone, 0, 0, D / 2, g);
        box(W, 1.3, 0.5, mat.stone, 0, 0, -D / 2, g);
        box(0.5, 1.3, D, mat.stone, W / 2, 0, 0, g);
        box(0.5, 1.3, D, mat.stone, -W / 2, 0, 0, g);
        [[-W / 2, D / 2], [W / 2, D / 2], [-W / 2, -D / 2], [W / 2, -D / 2]].forEach(([x, z]) => {
          cyl(0.6, 2.2, mat.stoneD, x, 0, z, g, 8);
          cone(0.75, 1.2, mat.gold, x, 2.2, z, g, 8);
        });
        box(1.8, 2.2, 1, mat.stoneL, 0, 0, D / 2, g);
        box(0.9, 1.3, 0.1, mat.wood, 0, 0, D / 2 + 0.52, g);
        crenels(1.8, 1, 2.2, g, 0.24);
        return 8.6;
      }
      return 8.2;
    },
    farma(g, lv) {
      const field = (x: number, z: number, w: number, d: number, m2: any) => {
        box(w, 0.06, d, mat.soil, x, 0, z, g).castShadow = false;
        for (let i = 0; i < Math.floor(w / 0.35); i++) box(0.18, 0.22, d - 0.2, m2, x - w / 2 + 0.25 + i * 0.35, 0.06, z, g);
      };
      field(-1.6, 1.2, 2.6, 2.2, mat.wheat);
      field(1.4, 1.2, 2.4, 2.2, mat.crop);
      for (let i = 0; i < 14; i++) cyl(0.05, 0.6, mat.wood, -3 + i * 0.46, 0, 2.6, g, 5);
      box(6.2, 0.06, 0.06, mat.woodL, -0.03, 0.45, 2.6, g);
      box(6.2, 0.06, 0.06, mat.woodL, -0.03, 0.25, 2.6, g);
      box(1.2, 0.9, 1, mat.woodL, -2.4, 0, -1.1, g);
      gable(1.4, 0.6, 1.2, mat.thatch, -2.4, 0.9, -1.1, g);
      if (lv >= 2) {
        box(2.4, 1.6, 1.8, mat.red, 1.2, 0, -1.4, g);
        gable(2.7, 1.1, 2, mat.slateB, 1.2, 1.6, -1.4, g).rotation.y = Math.PI / 2;
        box(0.9, 1.1, 0.05, mat.wood, 1.2, 0, -0.48, g);
        [[3.4, 0.2], [3.9, -0.6], [3.2, -1]].forEach(([x, z]) => {
          box(0.45, 0.32, 0.28, mat.wool, x, 0.15, z, g);
          box(0.14, 0.14, 0.14, mat.rockD, x + 0.27, 0.32, z, g);
        });
      }
      if (lv >= 3) {
        field(-0.2, -3.6, 3.4, 1.6, mat.wheat);
        const m = new T.Group();
        m.position.set(-3.6, 0, -3.4);
        g.add(m);
        cyl(0.55, 2.8, mat.plaster, 0, 0, 0, m, 8, 0.8);
        cone(0.7, 0.9, mat.thatch, 0, 2.8, 0, m, 8);
        const bl = new T.Group();
        bl.position.set(0, 2.4, 0.75);
        m.add(bl);
        for (let i = 0; i < 4; i++) {
          const b = box(0.22, 1.9, 0.05, mat.woodL, 0, 0, 0, bl);
          b.geometry.translate(0, 0.95, 0);
          b.position.set(0, 0, 0);
          b.rotation.z = (i * Math.PI) / 2;
        }
        g.userData.blades = bl;
      }
      return lv >= 3 ? 4.4 : 3;
    },
    lom(g, lv) {
      seed = 11;
      for (let i = 0; i < 7; i++) {
        const o = mesh(new T.DodecahedronGeometry(0.5 + rnd() * 0.6, 0), rnd() > 0.5 ? mat.stoneD : mat.stone, (rnd() - 0.5) * 2.6, 0.3, (rnd() - 0.5) * 2, g);
        o.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
      }
      box(1.6, 0.5, 1, mat.stoneL, 1.4, 0, 1.2, g);
      box(0.9, 0.4, 0.6, mat.stoneL, 1.3, 0.5, 1.2, g);
      if (lv >= 2) {
        box(1.3, 1, 1.1, mat.plaster, 1.6, 0, -1.1, g);
        gable(1.5, 0.7, 1.3, mat.slateB, 1.6, 1, -1.1, g);
        windows(g, [[1.6, 0.45, -0.53]]);
      }
      if (lv >= 3) {
        cyl(0.08, 2.6, mat.wood, -1.2, 0, 1.2, g, 6);
        box(2, 0.1, 0.1, mat.wood, -0.4, 2.5, 1.2, g).rotation.z = -0.15;
      }
      return 3;
    },
    pila(g, lv) {
      box(2.4, 1.3, 1.6, mat.woodL, 0, 0, 0, g);
      gable(2.7, 0.9, 1.8, mat.slate, 0, 1.3, 0, g).rotation.y = Math.PI / 2;
      windows(g, [[-0.6, 0.6, 0.82], [0.6, 0.6, 0.82]]);
      for (let i = 0; i < 4; i++) {
        const l = cyl(0.16, 1.6, mat.wood, -0.4 + i * 0.05, 0, 1.4 + (i % 2) * 0.3, g, 7);
        l.rotation.z = Math.PI / 2;
        l.position.y = 0.16 + (i > 1 ? 0.28 : 0);
      }
      if (lv >= 2) {
        const wheel = new T.Group();
        wheel.position.set(1.45, 0.9, 0);
        g.add(wheel);
        mesh(new T.TorusGeometry(0.8, 0.08, 6, 14), mat.wood, 0, 0, 0, wheel).rotation.y = Math.PI / 2;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const p = box(0.3, 0.06, 0.06, mat.woodL, 0, 0, 0, wheel);
          p.position.set(0, Math.sin(a) * 0.8, Math.cos(a) * 0.8);
          p.rotation.x = a;
        }
        g.userData.wheel = wheel;
      }
      return 2.8;
    },
    skola(g, lv) {
      if (lv === 0) return parcel(g);
      box(2.8, 0.2, 2, mat.stoneD, 0, 0, 0, g);
      box(2.6, lv === 2 ? 2.4 : 1.6, 1.8, mat.plaster, 0, 0.2, 0, g);
      const h = (lv === 2 ? 2.4 : 1.6) + 0.2;
      gable(2.9, 1, 2.1, mat.slate, 0, h, 0, g).rotation.y = Math.PI / 2;
      windows(g, [[-0.7, 0.8, 0.91, 0.3, 0.4], [0, 0.8, 0.91, 0.3, 0.4], [0.7, 0.8, 0.91, 0.3, 0.4]].concat(lv === 2 ? [[-0.7, 1.7, 0.91, 0.3, 0.4], [0.7, 1.7, 0.91, 0.3, 0.4]] : []));
      if (lv === 2) {
        box(0.6, 0.8, 0.6, mat.plaster, 0, h + 0.6, 0, g);
        cone(0.5, 0.7, mat.gold, 0, h + 1.4, 0, g, 6);
      }
      return h + 2;
    },
    akademie(g, lv) {
      if (lv === 0) return parcel(g);
      if (lv >= 2) {
        box(1.4, 2.6, 1.4, mat.stoneL, 1.9, 0, -0.4, g);
        cone(1.05, 1.3, mat.slateB, 1.9, 2.6, -0.4, g, 4).rotation.y = Math.PI / 4;
        windows(g, [[1.9, 1.7, 0.31, 0.25, 0.45]]);
      }
      box(3, 0.25, 2, mat.stoneL, 0, 0, 0, g);
      box(2.6, 1.5, 1.6, mat.plaster, 0, 0.25, -0.1, g);
      for (let i = 0; i < 4; i++) cyl(0.1, 1.5, mat.stoneL, -1 + i * 0.66, 0.25, 0.85, g, 8);
      gable(3.1, 0.8, 2.1, mat.slateB, 0, 1.75, 0, g).rotation.y = Math.PI / 2;
      box(0.6, 0.6, 0.6, mat.stoneL, 0, 2.45, 0, g);
      cone(0.45, 0.6, mat.gold, 0, 3.05, 0, g, 8);
      windows(g, [[-0.7, 0.9, 0.71, 0.25, 0.45], [0, 0.9, 0.71, 0.25, 0.45], [0.7, 0.9, 0.71, 0.25, 0.45]]);
      return 3.6;
    },
    pekarna(g, lv) {
      if (lv === 0) return parcel(g);
      if (lv >= 2) {
        box(1.2, 0.9, 1.1, mat.plaster, -1.4, 0, 0, g);
        gable(1.4, 0.7, 1.3, mat.thatch, -1.4, 0.9, 0, g).rotation.y = Math.PI / 2;
        cyl(0.35, 0.5, mat.stoneD, 1.3, 0, 0.5, g, 8);
      }
      box(1.6, 1.1, 1.3, mat.plaster, 0, 0, 0, g);
      gable(1.9, 0.9, 1.5, mat.slate, 0, 1.1, 0, g).rotation.y = Math.PI / 2;
      box(0.28, 0.8, 0.28, mat.stoneD, 0.45, 1.3, -0.25, g);
      windows(g, [[-0.4, 0.35, 0.66, 0.3, 0.3], [0.4, 0.35, 0.66, 0.3, 0.3]]);
      return 2.7;
    },
    kovarna(g, lv) {
      if (lv === 0) return parcel(g);
      box(2, 1.3, 1.6, mat.stoneD, 0, 0, 0, g);
      gable(2.3, 0.8, 1.8, mat.slate, 0, 1.3, 0, g).rotation.y = Math.PI / 2;
      box(0.45, 1.4, 0.45, mat.stone, 0.6, 1.3, -0.4, g);
      const fire = box(0.6, 0.4, 0.06, mat.win, 0, 0.3, 0.81, g);
      fire.castShadow = false;
      box(0.5, 0.35, 0.3, mat.rockD, 1.5, 0, 1, g);
      box(0.7, 0.12, 0.3, mat.stoneD, 1.5, 0.35, 1, g);
      if (lv >= 2) {
        box(1.6, 0.08, 1.2, mat.woodL, -1.8, 1.1, 0.6, g);
        [[-2.5, 0.1], [-1.1, 0.1], [-2.5, 1.1], [-1.1, 1.1]].forEach(([x, z]) => cyl(0.06, 1.1, mat.wood, x, 0, z, g, 5));
        box(0.4, 0.5, 0.4, mat.gold, -1.8, 0, 0.6, g);
      }
      return 3.2;
    },
    trziste(g, lv) {
      if (lv === 0) return parcel(g);
      const cloths = [mat.cloth, mat.red, mat.thatch];
      [[-1.4, 0], [0, -0.6], [1.4, 0]].forEach(([x, z], i) => {
        box(1.1, 0.6, 0.7, mat.woodL, x, 0, z, g);
        [[-0.5, -0.3], [0.5, -0.3], [-0.5, 0.3], [0.5, 0.3]].forEach(([a, b]) => cyl(0.04, 1.4, mat.wood, x + a, 0, z + b, g, 5));
        gable(1.3, 0.4, 0.9, cloths[i], x, 1.4, z, g);
        box(0.3, 0.2, 0.3, i === 1 ? mat.wheat : mat.crop, x - 0.2, 0.6, z, g);
      });
      return 2.6;
    },
    pristav(g, lv) {
      if (lv === 0) return parcel(g);
      box(0.9, 0.12, 3.6, mat.woodL, 0, 0.1, 0, g);
      [-1.6, -0.5, 0.6, 1.7].forEach((z) => {
        cyl(0.07, 0.8, mat.wood, -0.45, -0.5, z, g, 5);
        cyl(0.07, 0.8, mat.wood, 0.45, -0.5, z, g, 5);
      });
      const boat = new T.Group();
      boat.position.set(1.4, 0.05, 0.6);
      g.add(boat);
      box(0.7, 0.3, 2, mat.wood, 0, 0, 0, boat);
      cyl(0.04, 1.6, mat.woodL, 0, 0.3, 0, boat, 5);
      box(0.04, 1, 0.8, mat.wool, 0, 0.6, 0.2, boat);
      if (lv >= 2) {
        box(1.6, 1.1, 1.4, mat.woodL, -1.4, 0, -1.6, g);
        gable(1.8, 0.7, 1.6, mat.slate, -1.4, 1.1, -1.6, g).rotation.y = Math.PI / 2;
        box(0.4, 0.4, 0.4, mat.woodL, -0.2, 0.22, -1.8, g);
      }
      return 2.4;
    },
    hostinec(g, lv) {
      if (lv === 0) return parcel(g);
      const h = lv >= 2 ? 2.4 : 1.3;
      box(2.6, 1.3, 1.8, mat.plaster, 0, 0, 0, g);
      if (lv >= 2) {
        box(2.8, 1.1, 2, mat.woodL, 0, 1.3, 0, g);
        box(0.3, 1, 0.3, mat.stoneD, 0.8, h + 0.2, -0.4, g);
        windows(g, [[-0.8, 1.75, 1.01], [0, 1.75, 1.01], [0.8, 1.75, 1.01]]);
      }
      gable(2.3, 1, 3.1, mat.thatch, 0, h, 0, g).rotation.y = Math.PI / 2;
      box(0.5, 0.8, 0.06, mat.wood, 0, 0, 0.91, g);
      windows(g, [[-0.8, 0.5, 0.91], [0.8, 0.5, 0.91]]);
      cyl(0.04, 1.3, mat.wood, 1.6, 0, 1.1, g, 5);
      box(0.5, 0.34, 0.05, mat.gold, 1.6, 0.85, 1.1, g);
      if (lv >= 3) {
        box(1.4, 1, 1.4, mat.plaster, -2.1, 0, -0.2, g);
        gable(1.6, 0.6, 1.6, mat.thatch, -2.1, 1, -0.2, g);
        [[2.4, -0.5], [2.4, 0.8]].forEach(([x, z]) => {
          box(0.9, 0.06, 0.5, mat.woodL, x, 0.45, z, g);
          cyl(0.05, 0.45, mat.wood, x, 0, z, g, 5);
          box(0.9, 0.2, 0.16, mat.wood, x, 0, z + 0.45, g);
          box(0.9, 0.2, 0.16, mat.wood, x, 0, z - 0.45, g);
        });
      }
      return h + 1.6;
    },
    stale(g, lv) {
      if (lv === 0) return parcel(g);
      const horse = (x: number, z: number, r = 0) => {
        const hg = new T.Group();
        hg.position.set(x, 0, z);
        hg.rotation.y = r;
        g.add(hg);
        box(0.75, 0.32, 0.26, mat.red, 0, 0.4, 0, hg);
        [[-0.28, -0.08], [0.28, -0.08], [-0.28, 0.08], [0.28, 0.08]].forEach(([a, b]) => box(0.07, 0.4, 0.07, mat.wood, a, 0, b, hg));
        box(0.16, 0.36, 0.16, mat.red, 0.38, 0.6, 0, hg).rotation.z = -0.35;
        box(0.06, 0.3, 0.06, mat.rockD, -0.4, 0.42, 0, hg).rotation.z = 0.5;
      };
      const W = lv >= 2 ? 4.2 : 3;
      box(W, 1.1, 1.6, mat.woodL, 0, 0, 0, g);
      gable(1.9, 0.8, W + 0.3, lv >= 2 ? mat.slate : mat.thatch, 0, 1.1, 0, g).rotation.y = Math.PI / 2;
      const n = lv >= 2 ? 4 : 3;
      for (let i = 0; i < n; i++) box(0.6, 0.75, 0.05, mat.rockD, -W / 2 + W / n / 2 + (i * W) / n, 0, 0.81, g);
      cyl(0.3, 0.5, mat.wheat, W / 2 + 0.5, 0, 0.6, g, 8);
      horse(0.9, 1.3, 0.3);
      if (lv >= 2) horse(W / 2 + 0.4, -0.4, -1.4);
      if (lv >= 3) {
        const R = 1.1;
        const pad = new T.Group();
        pad.position.set(-1.3, 0, -2.3);
        g.add(pad);
        box(2 * R, 0.04, 2 * R, mat.dirt, 0, 0, 0, pad).castShadow = false;
        mesh(new T.TorusGeometry(R, 0.04, 4, 20), mat.woodL, 0, 0.5, 0, pad).rotation.x = Math.PI / 2;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          cyl(0.05, 0.6, mat.wood, Math.cos(a) * R, 0, Math.sin(a) * R, pad, 5);
        }
        horse(-1.3, -2.3, 1);
      }
      return 2.8;
    },
    vez(g, lv) {
      if (lv === 0) return parcel(g);
      if (lv === 1) {
        watchtower(g, 0, 0, 3);
        return 5;
      }
      const H = lv >= 3 ? 5.4 : 4.2;
      cyl(0.9, H, mat.stone, 0, 0, 0, g, 8, 1.1);
      cyl(1.1, 0.3, mat.stoneL, 0, H, 0, g, 8);
      windows(g, [[0, H * 0.45, 0.97, 0.2, 0.4], [0, H * 0.75, 0.93, 0.2, 0.35]]);
      box(0.5, 0.8, 0.1, mat.wood, 0, 0, 1.02, g);
      if (lv >= 3) {
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          box(0.3, 0.32, 0.3, mat.stoneL, Math.cos(a) * 0.95, H + 0.3, Math.sin(a) * 0.95, g).rotation.y = -a;
        }
        cyl(0.45, 0.9, mat.stoneL, 0, H + 0.3, 0, g, 8);
        cone(0.6, 1, mat.gold, 0, H + 1.2, 0, g, 8);
        cyl(0.03, 0.9, mat.wood, 0, H + 2.1, 0, g, 5);
        box(0.5, 0.3, 0.03, mat.cloth, 0.26, H + 2.6, 0, g);
        return H + 3.4;
      }
      cone(1.25, 1.5, mat.slate, 0, H + 0.3, 0, g, 8);
      return H + 2.4;
    },
    zahrada(g, lv) {
      if (lv === 0) return parcel(g);
      box(3.8, 0.04, 3.8, mat.grassD, 0, 0, 0, g).castShadow = false;
      [[0, 1.75, 3.6, 0.3], [0, -1.75, 3.6, 0.3], [1.75, 0, 0.3, 3.2], [-1.75, 0, 0.3, 3.2]].forEach(([x, z, w, d]) => {
        if (z > 0) {
          box(1.4, 0.5, d, mat.leafD, -1.1, 0, z, g);
          box(1.4, 0.5, d, mat.leafD, 1.1, 0, z, g);
        } else box(w, 0.5, d, mat.leafD, x, 0, z, g);
      });
      const flowers = [mat.red, mat.gold, mat.wool];
      [[-0.9, 0.9], [0.9, 0.9], [-0.9, -0.9], [0.9, -0.9]].forEach(([x, z], i) => {
        box(0.9, 0.1, 0.9, mat.soil, x, 0, z, g).castShadow = false;
        for (let k = 0; k < 4; k++) box(0.16, 0.16, 0.16, flowers[(i + k) % 3], x - 0.22 + (k % 2) * 0.44, 0.1, z - 0.22 + Math.floor(k / 2) * 0.44, g);
      });
      if (lv >= 2) {
        cyl(0.75, 0.12, mat.stoneL, 0, 0, 0, g, 8);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          cyl(0.05, 1.2, mat.stoneL, Math.cos(a) * 0.6, 0.12, Math.sin(a) * 0.6, g, 5);
        }
        cone(0.9, 0.7, mat.slateB, 0, 1.32, 0, g, 6);
      }
      if (lv >= 3)
        [[-1.75, 1.75], [1.75, 1.75], [-1.75, -1.75], [1.75, -1.75]].forEach(([x, z]) => {
          cyl(0.08, 0.3, mat.wood, x, 0, z, g, 5);
          cone(0.35, 1.3, mat.leaf, x, 0.3, z, g, 7);
        });
      return lv >= 2 ? 2.8 : 1.4;
    },
    studna(g, lv) {
      if (lv === 0) return parcel(g);
      if (lv >= 3) {
        cyl(1.4, 0.5, mat.stoneL, 0, 0, 0, g, 8);
        mesh(new T.CylinderGeometry(1.25, 1.25, 0.04, 8), mat.water, 0, 0.47, 0, g).castShadow = false;
        cyl(0.18, 1.2, mat.stone, 0, 0, 0, g, 8);
        cyl(0.6, 0.18, mat.stoneL, 0, 1.2, 0, g, 8, 0.3);
        cone(0.18, 0.5, mat.gold, 0, 1.38, 0, g, 8);
        return 2.6;
      }
      cyl(0.6, 0.55, mat.stone, 0, 0, 0, g, 10);
      mesh(new T.CylinderGeometry(0.48, 0.48, 0.04, 10), mat.water, 0, 0.5, 0, g).castShadow = false;
      if (lv >= 2) {
        [-0.55, 0.55].forEach((x) => cyl(0.05, 1.3, mat.wood, x, 0.4, 0, g, 5));
        gable(1.6, 0.55, 1, mat.slate, 0, 1.7, 0, g);
        cyl(0.06, 1.1, mat.woodL, 0, 0.75, 0, g, 6).rotation.z = Math.PI / 2;
        box(0.18, 0.2, 0.18, mat.wood, 0, 0.75, 0, g);
        return 3;
      }
      return 1.6;
    }
  };
  // ozdoby: malé a levné na geometrii, kreslí se jen změněná místa
  const ORN: Record<string, (g: any) => void> = {
    strom(g) {
      cyl(0.08, 0.5, mat.wood, 0, 0, 0, g, 6);
      mesh(new T.DodecahedronGeometry(0.45, 0), mat.leaf, 0, 0.85, 0, g);
    },
    vlajka(g) {
      cyl(0.035, 1.8, mat.wood, 0, 0, 0, g, 5);
      box(0.6, 0.36, 0.03, mat.cloth, 0.31, 1.4, 0, g);
    },
    socha(g) {
      box(0.55, 0.4, 0.55, mat.stone, 0, 0, 0, g);
      cyl(0.13, 0.6, mat.stoneL, 0, 0.4, 0, g, 6, 0.2);
      mesh(new T.DodecahedronGeometry(0.15, 0), mat.stoneL, 0, 1.15, 0, g);
    },
    lucerna(g) {
      cyl(0.04, 1.3, mat.wood, 0, 0, 0, g, 5);
      box(0.2, 0.24, 0.2, mat.win, 0, 1.3, 0, g).castShadow = false;
      cone(0.18, 0.2, mat.slate, 0, 1.54, 0, g, 4).rotation.y = Math.PI / 4;
    },
    vanoce(g) {
      cyl(0.08, 0.3, mat.wood, 0, 0, 0, g, 6);
      cone(0.55, 0.6, mat.leaf, 0, 0.25, 0, g, 8);
      cone(0.42, 0.5, mat.leaf, 0, 0.65, 0, g, 8);
      cone(0.28, 0.45, mat.leaf, 0, 1.0, 0, g, 8);
      mesh(new T.DodecahedronGeometry(0.1, 0), mat.win, 0, 1.52, 0, g).castShadow = false;
      [[0.32, 0.45, 0.2], [-0.3, 0.5, -0.15], [0.12, 0.85, -0.25], [-0.2, 0.9, 0.18], [0.1, 1.15, 0.15]].forEach(([x, y, z]) => (mesh(new T.DodecahedronGeometry(0.06, 0), mat.win, x, y, z, g).castShadow = false));
    },
    kvetiny(g) {
      box(0.9, 0.12, 0.6, mat.soil, 0, 0, 0, g).castShadow = false;
      [mat.red, mat.gold, mat.wool, mat.gold, mat.red, mat.wool].forEach((m, i) => box(0.14, 0.14, 0.14, m, -0.3 + (i % 3) * 0.3, 0.12, i < 3 ? -0.12 : 0.12, g));
    }
  };
  // 6 míst na hlavním ostrově, dalších 30 dokola po okraji předhradí (mimo most)
  const ORN_POS: number[][] = [[-2.8, 4], [3, 4.4], [-3.4, 7.4], [3.6, 6.4], [-7.2, 3.2], [7.6, 4.6]];
  for (let i = 0; i < 30; i++) {
    const a = 0.45 + (i / 29) * (Math.PI * 2 - 0.9);
    ORN_POS.push([OX + Math.cos(a) * 6.9, OZ + Math.sin(a) * 6.9]);
  }
  const POS: Record<string, number[]> = {
    hrad: [0, -5, 0, 1.6], farma: [-9.4, -5.6, 0.5], lom: [-11, 3.4, 0.4], pila: [10.2, 1.5, -0.3],
    skola: [6.4, 8.8, -0.35], akademie: [-6, 9, 0.25], pekarna: [0.6, 11.2, -0.1],
    kovarna: [6, -10.6, 0.2], trziste: [-4.6, 13, 0.3], pristav: [11.4, -7.4, -0.2], studna: [OX, OZ, 0]
  };
  // budovy předhradí dokola kolem studny, čelem ven (kamera se na ně dívá zvenku), věž u mostu
  ([['hostinec', -100, 4.4], ['stale', 180, 5], ['vez', 35, 4.6], ['zahrada', 100, 4.4]] as [string, number, number][]).forEach(([id, deg, r]) => {
    const a = (deg * Math.PI) / 180, dx = Math.cos(a) * r, dz = Math.sin(a) * r;
    POS[id] = [OX + dx, OZ + dz, Math.atan2(dx, dz)];
  });
  const B: Record<string, any> = {};
  const tagY: Record<string, number> = {};
  Object.keys(POS).forEach((id) => {
    const p = POS[id];
    const g = new T.Group();
    g.position.set(p[0], p[3] || 0, p[1]);
    g.rotation.y = p[2];
    g.userData.id = id;
    world.add(g);
    B[id] = g;
  });
  // lešení nad rozestavěnými budovami (dva stavitelé)
  const makeScaffold = () => {
    const scaffold = new T.Group();
    world.add(scaffold);
    [[-1.7, -1.3], [1.7, -1.3], [-1.7, 1.3], [1.7, 1.3]].forEach(([x, z]) => cyl(0.05, 3.2, mat.woodL, x, 0, z, scaffold, 5));
    [1.1, 2.1, 3.1].forEach((y) => {
      box(3.5, 0.05, 0.05, mat.woodL, 0, y, 1.3, scaffold);
      box(3.5, 0.05, 0.05, mat.woodL, 0, y, -1.3, scaffold);
      box(0.05, 0.05, 2.7, mat.woodL, 1.7, y, 0, scaffold);
      box(0.05, 0.05, 2.7, mat.woodL, -1.7, y, 0, scaffold);
    });
    cyl(0.09, 4.4, mat.gold, 2.3, 0, -1.6, scaffold, 6);
    box(3.2, 0.12, 0.12, mat.gold, 1.2, 4.3, -1.6, scaffold);
    scaffold.visible = false;
    return scaffold;
  };
  const scaffolds = [makeScaffold(), makeScaffold()];

  const clear = (g: any) => {
    while (g.children.length) {
      const c = g.children.pop();
      c.traverse((o: any) => o.geometry && o.geometry.dispose());
    }
    g.userData.flag = g.userData.wheel = g.userData.blades = null;
  };
  const shown: Record<string, number> = {};
  let buildIds: string[] = [];
  let outerLocked = true;
  const ornG: any[] = [];
  const ornShown: string[] = [];
  const setLevels = (lv: Record<string, number>, builds: { id: string; p: number }[], orn: string[] = []) => {
    outerLocked = !(lv.hrad >= 5);
    outerTop.material = outerLocked ? mat.lock : mat.grass;
    gate.visible = outerLocked;
    Object.keys(POS).forEach((id) => {
      const outer = FORT_OUTER.includes(id as FortId);
      const l = outer && outerLocked ? 0 : id in lv ? lv[id] : outer ? 0 : 1;
      if (shown[id] !== l) {
        clear(B[id]);
        tagY[id] = BUILD[id](B[id], l);
        shown[id] = l;
      }
    });
    ORN_POS.forEach(([x, z], i) => {
      const k = ORN[orn[i]] ? orn[i] : '';
      if (ornShown[i] === k) return;
      if (!ornG[i]) {
        ornG[i] = new T.Group();
        ornG[i].position.set(x, 0, z);
        ornG[i].rotation.y = i * 1.3;
        world.add(ornG[i]);
      }
      clear(ornG[i]);
      if (k) ORN[k](ornG[i]);
      ornShown[i] = k;
    });
    buildIds = builds.map((b) => b.id);
    scaffolds.forEach((sc, i) => {
      const build = builds[i];
      if (build && B[build.id]) {
        const g = B[build.id];
        sc.visible = true;
        sc.position.copy(g.position);
        sc.rotation.y = g.rotation.y;
        const s = build.id === 'hrad' ? 2.1 : 1;
        sc.scale.set(s, s * (0.6 + 0.4 * build.p), s);
      } else sc.visible = false;
    });
  };

  // --- štítky ---
  const tagEls: Record<string, HTMLButtonElement> = {};
  const labels: Record<string, string> = {};
  Object.keys(POS).forEach((id) => (labels[id] = FORT_INFO[id as FortId]?.name || id));
  Object.keys(POS).forEach((id) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'fort-tag';
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      onPick(id);
    });
    tagsEl.appendChild(b);
    tagEls[id] = b;
  });

  // --- kamera ---
  let theta = 0.55, phi = 0.92, radius = 44, targetRadius = 44;
  const focus = new T.Vector3(0, 1, 0.5);
  let focusTarget = focus.clone();
  let thetaTarget: number | null = null;
  let touched = false;
  let drag: any = null;
  let pinch = 0;
  const onDown = (e: PointerEvent) => {
    thetaTarget = null;
    drag = { x: e.clientX, y: e.clientY, t: theta, p: phi, moved: false, id: e.pointerId };
    canvas.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
    theta = drag.t - dx * 0.006;
    phi = Math.min(1.35, Math.max(0.45, drag.p - dy * 0.004));
    touched = true;
  };
  const ray = new T.Raycaster();
  const ndc = new T.Vector2();
  const onUp = (e: PointerEvent) => {
    if (drag && !drag.moved) {
      const r = canvas.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      const hits = ray.intersectObjects(Object.values(B), true);
      for (const h of hits) {
        let o = h.object;
        while (o && !o.userData.id) o = o.parent;
        if (o) {
          onPick(o.userData.id);
          break;
        }
      }
    }
    drag = null;
  };
  const onWheel = (e: WheelEvent) => {
    e.preventDefault();
    targetRadius = Math.min(72, Math.max(14, targetRadius + e.deltaY * 0.02));
  };
  const onTouchStart = (e: TouchEvent) => {
    if (e.touches.length === 2) {
      pinch = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      drag = null;
    }
  };
  const onTouchMove = (e: TouchEvent) => {
    if (e.touches.length === 2 && pinch) {
      const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      targetRadius = Math.min(72, Math.max(14, (targetRadius * pinch) / d));
      pinch = d;
    }
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('touchstart', onTouchStart, { passive: true });
  canvas.addEventListener('touchmove', onTouchMove, { passive: true });

  const resize = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < h ? 50 : 36;
    camera.updateProjectionMatrix();
  };
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
  if (ro) ro.observe(canvas);
  else window.addEventListener('resize', resize);
  resize();

  const v = new T.Vector3();
  let last = performance.now();
  let time = 0;
  let raf = 0;
  let bumpT = -1;
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    if (!touched) theta += dt * 0.05;
    if (thetaTarget !== null) {
      let d = thetaTarget - theta;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      theta += d * Math.min(1, dt * 3);
      if (Math.abs(d) < 0.002) thetaTarget = null;
    }
    radius += (targetRadius - radius) * Math.min(1, dt * 6);
    focus.lerp(focusTarget, Math.min(1, dt * 2.5));
    const portrait = canvas.clientWidth < canvas.clientHeight;
    const off = portrait ? 3 : 1.2;
    camera.position.set(focus.x + radius * Math.sin(phi) * Math.sin(theta), focus.y + radius * Math.cos(phi) - off, focus.z + radius * Math.sin(phi) * Math.cos(theta));
    camera.lookAt(focus.x, focus.y - off, focus.z);
    if (B.pila.userData.wheel) B.pila.userData.wheel.rotation.x += dt * 1.2;
    if (B.farma.userData.blades) B.farma.userData.blades.rotation.z += dt * 0.8;
    if (B.hrad.userData.flag) B.hrad.userData.flag.rotation.y = Math.sin(time * 2) * 0.25;
    if (bumpT >= 0 && buildIds.length === 0) bumpT = -1;
    renderer.render(scene, camera);
    const W = canvas.clientWidth, H = canvas.clientHeight;
    Object.keys(POS).forEach((id) => {
      const el = tagEls[id];
      v.set(0, tagY[id] || 3, 0);
      B[id].localToWorld(v);
      v.project(camera);
      const vis = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
      // štítky nesmí lézt pod horní lištu se surovinami
      el.style.display = vis && ((1 - v.y) / 2) * H > 76 ? 'block' : 'none';
      el.style.top = ((1 - v.y) / 2) * H + 'px';
      const lvl = shown[id];
      const building = buildIds.includes(id);
      const locked = outerLocked && FORT_OUTER.includes(id as FortId);
      // zamčené předhradí: jen jeden štítek uprostřed
      if (locked && id !== 'studna') el.style.display = 'none';
      el.textContent = locked ? 'Předhradí · od hradu V' : labels[id] + (building ? ' · staví se' : lvl ? ' · ' + ROMAN[lvl] : W < 520 ? '' : ' · parcela');
      // na úzkém displeji bez „parcela“ a štítek nesmí přesáhnout okraj plátna
      const half = el.offsetWidth / 2 + 4;
      el.style.left = Math.min(Math.max(((v.x + 1) / 2) * W, half), W - half) + 'px';
      el.classList.toggle('build', building);
    });
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return {
    setLevels,
    focus(id: string) {
      Object.keys(tagEls).forEach((k) => tagEls[k].classList.toggle('on', k === id));
      const g = B[id];
      if (!g) return;
      focusTarget = g.position.clone();
      focusTarget.y += 1;
      touched = true;
      // předhradí: kamera zvenku ostrova předhradí, ať je vidět průčelí
      if (FORT_OUTER.includes(id as FortId) && id !== 'studna') thetaTarget = Math.atan2(g.position.x - OX, g.position.z - OZ);
      else if (Math.hypot(g.position.x, g.position.z) > 2) thetaTarget = Math.atan2(g.position.x, g.position.z);
      targetRadius = id === 'hrad' ? 34 : 26;
    },
    bump() {
      bumpT = 0;
    },
    dispose() {
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      tagsEl.innerHTML = '';
      scene.traverse((o: any) => o.geometry && o.geometry.dispose());
      Object.values(mat).forEach((m: any) => m.dispose());
      renderer.dispose();
    }
  };
}

// ---------------------------------------------------------------------------
// Obrazovka Pevnost
// ---------------------------------------------------------------------------
const FORT_CSS = `
.fort-tag{pointer-events:auto;position:absolute;transform:translate(-50%,-100%);padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;letter-spacing:.04em;white-space:nowrap;cursor:pointer;color:#ECEDF6;border:1px solid rgba(120,132,190,.35);background:rgba(12,17,42,.75);font-family:inherit}
.fort-tag.on{color:#1B1608;background:#E2B65A;border-color:#E2B65A}
.fort-tag.build{border-color:#E2B65A;color:#E2B65A}
.fort-tag.on.build{color:#1B1608}
.fort-btn{flex:1;padding:12px 14px;border-radius:12px;font-family:inherit;font-weight:900;font-size:14px;cursor:pointer;border:1.5px solid #E2B65A;border-bottom:3px solid #B88A2E;background:#E2B65A;color:#1B1608}
.fort-btn:disabled{opacity:.45;cursor:not-allowed}
.fort-btn.ghost{background:transparent;color:#ECEDF6;border-color:rgba(160,170,220,.45)}
`;

function FortressView({
  currentUser,
  onChange,
  onFreeze
}: {
  currentUser: UserAccount;
  onChange: (f: FortressState) => void;
  /** Akademie dala ochranu série */
  onFreeze: () => boolean;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const tagsRef = React.useRef<HTMLDivElement>(null);
  const sceneRef = React.useRef<FortScene | null>(null);
  const [failed, setFailed] = React.useState(false);
  const [loading, setLoading] = React.useState(true);
  const [selected, setSelected] = React.useState<string>('hrad');
  const [now, setNow] = React.useState(Date.now());
  const [note, setNote] = React.useState('');
  const [party, setParty] = React.useState<string[]>([]);
  const [chestNote, setChestNote] = React.useState('');
  const [ornNote, setOrnNote] = React.useState('');
  const stored = currentUser.fortress;
  const f = fortTick(stored || newFortress(), now);

  // první otevření: založ pevnost v účtu
  React.useEffect(() => {
    if (!stored) onChange(newFortress());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // dokončené stavby: oslav; nový den: ulož vynulované dnešní údaje a nové úkoly (+ splněný denní cíl)
  React.useEffect(() => {
    if (!stored) return;
    const t = fortSync({ ...currentUser, fortress: stored }, now)!;
    if (t.fd !== stored.fd || t.news.length || t.tq.length !== stored.tq.length || t.td.length !== stored.td.length) {
      if (t.news.length) setParty(t.news);
      onChange({ ...t, news: [] });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now, stored]);
  React.useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);
  React.useEffect(() => {
    let alive = true;
    loadThree()
      .then((T) => {
        if (!alive || !canvasRef.current || !tagsRef.current) return;
        try {
          sceneRef.current = createFortScene(T, canvasRef.current, tagsRef.current, (id) => setSelected(id));
          setLoading(false);
        } catch {
          setFailed(true);
        }
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
      if (sceneRef.current) sceneRef.current.dispose();
      sceneRef.current = null;
    };
  }, []);
  const lvKey = JSON.stringify(f.lv) + f.orn.join();
  React.useEffect(() => {
    if (sceneRef.current) sceneRef.current.setLevels(f.lv as any, [], f.orn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lvKey, loading]);
  React.useEffect(() => {
    if (sceneRef.current) sceneRef.current.focus(selected);
    setNote('');
  }, [selected, loading]);

  const cap = fortCap(f);
  const id = selected as FortId;
  const info = FORT_INFO[id];
  const lv = f.lv[id];
  const to = lv + 1;
  const cost = to <= info.max ? fortCost(id, to, f) : null;
  const block = fortCanUpgrade(f, id);
  const nextBuilding = () => setSelected(FORT_IDS[(FORT_IDS.indexOf(id) + 1) % FORT_IDS.length]);
  const res = (label: string, v: number) => (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 5, padding: '6px 10px', borderRadius: 10, background: 'rgba(16,22,52,.8)', border: '1px solid rgba(120,132,190,.3)', fontWeight: 800, fontSize: 13, color: '#ECEDF6', fontVariantNumeric: 'tabular-nums' }}>
      {label} {Math.floor(v)}
      <span style={{ color: '#A9AFD0', fontSize: 11 }}>
        / {cap}
      </span>
    </span>
  );
  const small = { fontSize: 12, fontWeight: 700, color: '#A9AFD0' } as const;
  const goalDone = fortGoalDone(currentUser);
  const chestReady = goalDone && f.chest !== f.fd;
  const storeFull = Math.floor(f.c) >= cap && Math.floor(f.d) >= cap;
  const openChest = () => {
    const r = fortChest(f, true);
    if (!r.got) return;
    onChange(r.f);
    const gain = fortGain(Math.floor(r.f.c) - Math.floor(f.c), Math.floor(r.f.d) - Math.floor(f.d));
    setChestNote(gain ? `🎁 Truhla: ${gain}` : '🎁 Sklad je plný, z truhly se nic nevešlo.');
  };
  const akWait = id === 'akademie' && lv ? fortAkademieWait(f, now) : -1;
  const ornSlots = fortOrnSlots(f);
  const ornCost = fortOrnCost(f);
  const ornFull = f.orn.length >= ornSlots;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <style>{FORT_CSS}</style>
      <div style={{ position: 'relative', height: 'min(78vh, 760px)', minHeight: 520, borderRadius: 24, overflow: 'hidden', background: '#1a2148', color: '#ECEDF6', fontFamily: 'inherit' }}>
        <canvas ref={canvasRef} aria-label="3D pevnost: otáčej tažením, budovu vyber klepnutím" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', touchAction: 'none' }} />
        <div ref={tagsRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', left: 14, right: 14, top: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, pointerEvents: 'none', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', color: '#E2B65A' }}>
              Pevnost
            </div>
            <div style={{ fontSize: 20, fontWeight: 900 }}>{FORT_INFO.hrad.tiers[f.lv.hrad - 1]}</div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {res('Cihly', f.c)}
            {res('Dřevo', f.d)}
          </div>
        </div>
        {(loading || failed) && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center', color: '#A9AFD0', fontWeight: 700 }}>
            {failed ? '3D zobrazení se nepodařilo načíst. Zkus obnovit stránku nebo jiný prohlížeč.' : 'Načítám pevnost…'}
          </div>
        )}
        {party.length > 0 && (
          <div role="status" style={{ position: 'absolute', left: '50%', top: 84, transform: 'translateX(-50%)', width: 'min(360px, calc(100% - 24px))', borderRadius: 16, padding: '12px 14px', background: '#E2B65A', color: '#1B1608', textAlign: 'center', boxShadow: '0 8px 30px rgba(0,0,0,.35)' }}>
            <div style={{ fontSize: 22 }}>🎉</div>
            <div style={{ fontWeight: 900, fontSize: 15 }}>
              Dostavěno: {party.map((x) => `${FORT_INFO[x as FortId].name} ${ROMAN[f.lv[x as FortId]]}`).join(', ')}
            </div>
            <button type="button" onClick={() => setParty([])} style={{ marginTop: 6, background: 'rgba(0,0,0,.12)', border: 0, borderRadius: 10, padding: '6px 12px', fontWeight: 900, cursor: 'pointer', fontFamily: 'inherit', color: '#1B1608' }}>
              Super!
            </button>
          </div>
        )}
        <div
          role="region"
          aria-live="polite"
          style={{ position: 'absolute', left: '50%', bottom: 12, transform: 'translateX(-50%)', width: 'min(440px, calc(100% - 24px))', borderRadius: 18, padding: 16, background: 'rgba(16,22,52,.86)', border: '1px solid rgba(120,132,190,.3)', backdropFilter: 'blur(10px)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', color: '#E2B65A' }}>
                {lv ? `Úroveň ${ROMAN[lv]} z ${ROMAN[info.max]} · ${info.tiers[lv - 1]}` : 'Volná parcela'}
              </div>
              <div style={{ fontSize: 22, fontWeight: 900 }}>{info.name}</div>
              <button type="button" onClick={() => speakGerman(fortWord(id))} style={{ background: 'none', border: 0, padding: 0, color: '#8FCBF5', fontWeight: 700, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' }} lang={FORT_LANG_TAG[ACTIVE_COURSE] || 'de'}>
                {fortWord(id)} 🔊
              </button>
            </div>
          </div>
          <p style={{ margin: '8px 0 0', fontSize: 13, fontWeight: 700, color: '#A9AFD0' }}>{info.perk}</p>
          {cost ? (
            <>
              <div style={{ marginTop: 10, fontSize: 13, fontWeight: 700, color: '#ECEDF6' }}>
                {lv ? `Vylepšit na ${ROMAN[to]} (${info.tiers[to - 1]})` : 'Postavit'}: {cost.d} dřeva · {cost.c} cihel
              </div>
              {block && <div style={{ marginTop: 4, fontSize: 12, fontWeight: 800, color: '#F2A07B' }}>{block}</div>}
            </>
          ) : (
            <div style={{ marginTop: 10, fontSize: 12, fontWeight: 800, color: '#47C38A' }}>Nejvyšší úroveň</div>
          )}
          {id === 'akademie' && lv > 0 && (
            <div style={{ marginTop: 10, ...small }}>
              {akWait === 0 ? 'Ochrana série je připravená.' : `Další ochrana série za ${fortFmtDays(akWait)}.`}
            </div>
          )}
          {note && <div style={{ marginTop: 8, fontSize: 12, fontWeight: 800, color: '#47C38A' }}>{note}</div>}
          <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
            {id === 'akademie' && lv > 0 && akWait === 0 && (
              <button
                type="button"
                className="fort-btn"
                onClick={() => {
                  if (onFreeze()) {
                    onChange({ ...fortTick(f, Date.now()), ak: Date.now() });
                    setNote('🧊 Získal(a) jsi ochranu série.');
                  } else setNote('Máš už plný počet ochran série.');
                }}
              >
                Vyzvednout ochranu série
              </button>
            )}
            {id === 'trziste' && lv > 0 && (
              <>
                <button type="button" className="fort-btn ghost" disabled={f.d < 20 || f.c >= cap} onClick={() => onChange(fortTrade(f, 'd'))}>
                  20 dřeva → 10 cihel
                </button>
                <button type="button" className="fort-btn ghost" disabled={f.c < 20 || f.d >= cap} onClick={() => onChange(fortTrade(f, 'c'))}>
                  20 cihel → 10 dřeva
                </button>
              </>
            )}
            {cost && (
              <button type="button" className="fort-btn" disabled={!!block} onClick={() => onChange(fortStart(f, id))}>
                {lv ? 'Vylepšit' : 'Postavit'}
              </button>
            )}
            <button type="button" className="fort-btn ghost" onClick={nextBuilding}>
              Další budova
            </button>
          </div>
        </div>
      </div>
      <section aria-label="Dnešní úkoly" style={{ marginTop: 12, borderRadius: 20, padding: 16, background: '#1a2148', color: '#ECEDF6' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', alignItems: 'baseline' }}>
          <div style={{ fontSize: 16, fontWeight: 900 }}>Dnešní úkoly</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#E2B65A' }}>
            🔥 Série: {f.ser} {fortDaysWord(f.ser)}
          </div>
        </div>
        <ul style={{ listStyle: 'none', margin: '10px 0 0', padding: 0, display: 'grid', gap: 6 }}>
          {f.tq.map((t) => {
            const done = f.td.includes(t);
            return (
              <li key={t} data-fort-task={t} data-done={done ? '1' : '0'} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', fontSize: 14, fontWeight: 800, color: done ? '#47C38A' : '#ECEDF6' }}>
                <span>
                  {done ? '✅' : '⬜'} {FORT_TASK_TEXT[t]}
                </span>
                <span style={{ color: '#A9AFD0' }}>+15 🧱 +15 🪵</span>
              </li>
            );
          })}
        </ul>
        <p style={{ margin: '8px 0 0', ...small }}>Splň všechny úkoly dne: 3 dny v řadě +50 🧱 +50 🪵, 7 dní v řadě +150 🧱 +150 🪵.</p>
        <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {chestReady ? (
            <>
              <button type="button" className="fort-btn" style={{ flex: '0 1 auto' }} disabled={storeFull} onClick={openChest}>
                🎁 Otevřít truhlu
              </button>
              <span style={small}>{storeFull ? 'Sklad je plný – nejdřív něco postav.' : 'Za splněný denní cíl: +30 🧱 +30 🪵'}</span>
            </>
          ) : (
            <span style={small}>{f.chest === f.fd ? '🎁 Dnešní truhlu už máš.' : '🎁 Splň denní cíl a otevři truhlu (+30 🧱 +30 🪵).'}</span>
          )}
        </div>
        {chestNote && <div role="status" style={{ marginTop: 8, fontSize: 13, fontWeight: 800, color: '#47C38A' }}>{chestNote}</div>}
      </section>
      <section aria-label="Předhradí a ozdoby" style={{ marginTop: 12, borderRadius: 20, padding: 16, background: '#1a2148', color: '#ECEDF6' }}>
        <div style={{ fontSize: 16, fontWeight: 900 }}>Předhradí</div>
        {f.lv.hrad < 5 && <p style={{ margin: '4px 0 0', ...small }}>🔒 Odemkne se s hradem V.</p>}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
          {FORT_OUTER.map((x) => (
            <button
              key={x}
              type="button"
              data-fort-outer={x}
              className={'fort-tag' + (x === id ? ' on' : '')}
              style={{ position: 'static', transform: 'none', fontSize: 12 }}
              onClick={() => {
                setSelected(x);
                canvasRef.current?.parentElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              {FORT_INFO[x].name} · {f.lv.hrad < 5 ? '🔒' : f.lv[x] ? ROMAN[f.lv[x]] : 'parcela'}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', alignItems: 'baseline', marginTop: 14 }}>
          <div style={{ fontSize: 16, fontWeight: 900 }}>Ozdoby</div>
          <div style={small}>
            {f.orn.length} z {ornSlots} míst{ornFull ? '' : ` · další ${ornCost.c} 🧱 ${ornCost.d} 🪵`}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
          {FORT_ORN_SHOP.map((k) => (
            <button
              key={k}
              type="button"
              data-fort-orn={k}
              className="fort-btn ghost"
              style={{ flex: '1 1 30%', padding: '8px 10px', fontSize: 13 }}
              disabled={ornFull || f.c < ornCost.c || f.d < ornCost.d}
              onClick={() => {
                const n = fortAddOrn(f, k);
                if (n.orn.length === f.orn.length) return;
                onChange(n);
                setOrnNote(`${FORT_ORN_TEXT[k]} stojí na místě ${n.orn.length}.`);
              }}
            >
              {FORT_ORN_TEXT[k]}
            </button>
          ))}
        </div>
        <p style={{ margin: '8px 0 0', ...small }}>{ornFull ? 'Všechna místa jsou obsazená. Každá úroveň budovy v Předhradí přidá 2 další.' : 'Vyber ozdobu, postaví se na další volné místo ostrova.'}</p>
        {ornNote && <div role="status" style={{ marginTop: 8, fontSize: 13, fontWeight: 800, color: '#47C38A' }}>{ornNote}</div>}
      </section>
      <p className="mt-3 text-xs font-bold text-slate-500 dark:text-slate-400 text-center">
        Každá správně složená věta v lekci ti dá cihlu a dřevo, každé zopakované slovíčko v Trezoru dřevo a dokončená lekce 5 cihel a 5 dřeva (za každé jednou denně, nejvýš 400 cihel a 400 dřeva denně). Stavba je hotová hned.
      </p>
    </div>
  );
}

/** Karta pevnosti na Cestě: suroviny, úkoly dne, truhla */
function FortressPathCard({ currentUser, onOpen }: { currentUser: UserAccount; onOpen: () => void }) {
  const [now, setNow] = React.useState(Date.now());
  React.useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(t);
  }, []);
  if (!canFortress(currentUser)) return null;
  const st = currentUser.fortress;
  const f = st ? fortTick(st, now) : null;
  let title = '🏰 Postav si pevnost';
  let text = 'Za cihly a dřevo stavíš hrad. Suroviny dostáváš za správné věty a slovíčka.';
  if (f) {
    const t = fortSync({ ...currentUser, fortress: f }, now)!;
    title = `🏰 ${FORT_INFO.hrad.tiers[f.lv.hrad - 1]}`;
    text = `Cihly ${Math.floor(f.c)} · dřevo ${Math.floor(f.d)} · úkoly dne ${t.td.length}/${t.tq.length}${fortGoalDone(currentUser) && t.chest !== t.fd ? ' · 🎁 truhla čeká' : ''}`;
  }
  return (
    <button
      type="button"
      onClick={onOpen}
      className="w-full text-left bg-slate-800 hover:bg-slate-700 dark:bg-slate-900 rounded-3xl border-2 border-slate-700 border-b-4 border-b-slate-950 p-4 cursor-pointer"
      aria-label="Otevřít pevnost"
    >
      <p className="font-black text-amber-300">{title}</p>
      <p className="text-sm font-bold text-slate-300">{text}</p>
    </button>
  );
}

/** Admin: jak lidé v pevnosti postupují (z načtených účtů) */
function FortressAdminStats({ users }: { users: UserAccount[] }) {
  const now = Date.now();
  const forts = users.map((u) => u.fortress).filter((f): f is FortressState => !!f);
  if (forts.length === 0) return <p className="text-sm font-bold text-slate-500 mt-3">Pevnost zatím nikdo nezaložil.</p>;
  const byHrad = [1, 2, 3, 4, 5].map((l) => forts.filter((f) => f.lv.hrad === l).length);
  const today = forts.filter((f) => f.fd === fortDay(now));
  const avg = (id: FortId) => (forts.reduce((s, f) => s + f.lv[id], 0) / forts.length).toFixed(1);
  return (
    <div className="mt-3 space-y-2 text-sm font-bold text-slate-700 dark:text-slate-200">
      <p>
        Pevností: <strong>{forts.length}</strong> · dnes získáno cihel celkem:{' '}
        <strong>{Math.floor(today.reduce((s, f) => s + f.fe.c, 0))}</strong>
      </p>
      <p>Hrad podle úrovní: {byHrad.map((n, i) => `${ROMAN[i + 1]}: ${n}`).join(' · ')}</p>
      <p>
        S Předhradím (hrad V): <strong>{byHrad[4]}</strong> · dnes splněné úkoly: <strong>{today.reduce((s, f) => s + f.td.length, 0)}</strong> · všechny úkoly dnes: <strong>{today.filter((f) => f.tq.length && f.tq.every((t) => f.td.includes(t))).length}</strong> · série 3+ dní:{' '}
        <strong>{forts.filter((f) => f.ser >= 3 && (f.serDay === fortDay(now) || f.serDay === fortYesterday(now))).length}</strong>
      </p>
      <p>Průměrné úrovně: {FORT_IDS.map((id) => `${FORT_INFO[id].name} ${avg(id)}`).join(' · ')}</p>
      <p className="text-xs text-slate-500 dark:text-slate-400">Počítá se z účtů, které má admin panel načtené.</p>
    </div>
  );
}
