// ============================================================================
// 5C. PROFILE VIEW ("PROFIL") WITH CALM MODE, DAILY GOAL, DARK MODE & RBAC BADGE
// ============================================================================
/** Admin: adresa, kterou má plánovač volat 1× denně kolem 19:00 */
/** Anonymní statistika: jen id úrovně a událost (step = došel k větě č. N), žádný uživatel ani cookie. Chyby ignorujeme. */
/** Testovací účet nebo Admin: nic se do statistiky neposílá (nastaví se po načtení přihlášení) */
let statsOff = false;
function trackLessonEvent(lessonId: string, event: 'start' | 'done' | 'step' | 'hearts' | 'miss', step?: number) {
  if (statsOff) return;
  try {
    srmaApi('stats.php', { lesson: (ACTIVE_COURSE === 'de' ? '' : ACTIVE_COURSE + '-') + lessonId, event, step }).catch(() => undefined);
  } catch {
    /* nic */
  }
}

/** Oficiální profily SrmaLinguy na sociálních sítích (jen odkazy, žádné vložené skripty sítí) */
const SOCIAL_LINKS: [string, string][] = [
  ['Facebook', 'https://www.facebook.com/profile.php?id=61596492007553'],
  ['Instagram', 'https://www.instagram.com/srmalingua/'],
  ['TikTok', 'https://www.tiktok.com/@srmalingua'],
  ['YouTube', 'https://www.youtube.com/@srmalingua']
];

/** Postup hosta, který se po odhlášení přenese do nového účtu (jen v paměti, nic se neukládá) */
let guestCarry: (Partial<UserAccount> & { xp?: number; completedLessons?: string[] }) | null = null;
/** Po odhlášení hosta otevřít rovnou registraci */
let openRegisterNext = false;

/** Ukázková věta na úvodní stránce: vyzkoušení bez registrace */
type DemoPos = 'n' | 'v' | 'a';
const DEMO_SENTENCES: Record<'de' | 'en' | 'es', { cz: string; correct: string[]; extra: string[]; pos: Record<string, DemoPos> }> = {
  de: { cz: 'Piju (já) kávu.', correct: ['Ich', 'trinke', 'Kaffee'], extra: ['trinkst'], pos: { Ich: 'a', trinke: 'v', Kaffee: 'n', trinkst: 'v' } },
  en: { cz: 'Piju kávu.', correct: ['I', 'drink', 'coffee'], extra: ['drinks'], pos: { I: 'a', drink: 'v', coffee: 'n', drinks: 'v' } },
  es: { cz: 'Moje sestra pije horký čaj.', correct: ['Mi hermana', 'bebe', 'té', 'caliente'], extra: ['bebo'], pos: { 'Mi hermana': 'n', bebe: 'v', té: 'n', caliente: 'a', bebo: 'v' } }
};
/** Barvy kartiček podle slovního druhu – stejné jako v lekcích */
/**
 * Skládání věty z kartiček: po vrácení slova ze středu věty zůstane prázdné místo (gap)
 * a další vybraná kartička se vloží tam (stejně jako v lekcích, app/11-lekce.tsx).
 */
function useGapPicker() {
  const [picked, setPicked] = useState<number[]>([]);
  const [gap, setGap] = useState<number | null>(null);
  const g = gap !== null && gap < picked.length ? gap : null;
  return {
    picked,
    gap: g,
    add: (i: number) => {
      setPicked(g === null ? [...picked, i] : [...picked.slice(0, g), i, ...picked.slice(g)]);
      setGap(null);
    },
    remove: (i: number) => {
      const k = picked.indexOf(i);
      setGap(k >= 0 && k < picked.length - 1 ? k : null);
      setPicked(picked.filter((x) => x !== i));
    },
    clear: () => {
      setPicked([]);
      setGap(null);
    }
  };
}

const DEMO_TILE: Record<DemoPos, string> = {
  n: 'bg-sky-50 dark:bg-sky-950 border-sky-300 dark:border-sky-700 text-sky-900 dark:text-sky-100',
  v: 'bg-rose-50 dark:bg-rose-950 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100',
  a: 'bg-amber-50 dark:bg-amber-950 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-100'
};
type DemoLang = keyof typeof DEMO_SENTENCES;

function TryDemo({ onStart }: { onStart: (lang: DemoLang) => void }) {
  const [lang, setLang] = useState<DemoLang>(ACTIVE_COURSE in DEMO_SENTENCES ? (ACTIVE_COURSE as DemoLang) : 'de');
  const demo = DEMO_SENTENCES[lang];
  const pool = useMemo(() => {
    const all = [...demo.correct, ...demo.extra];
    // pevné zamíchání, ať se kartičky při každém vykreslení nepřeskupují
    return [all[2], all[4], all[0], all[3], all[1]].filter((w) => w !== undefined); // de/en mají jen 4 kartičky
  }, [lang]);
  const { picked, gap, add, remove, clear } = useGapPicker();
  const [state, setState] = useState<'idle' | 'ok' | 'bad'>('idle');
  const reset = (l: DemoLang) => {
    setLang(l);
    clear();
    setState('idle');
  };
  const check = () => {
    const ok = picked.map((i) => pool[i]).join(' ') === demo.correct.join(' ');
    setState(ok ? 'ok' : 'bad');
    if (ok) trackFunnel('demo_ok');
    if (ok) speakGerman(demo.correct.join(' '), false, COURSES[lang].speech);
  };
  return (
    <section data-demo aria-label="Vyzkoušej si jednu větu" className="w-full p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 border-b-[6px] border-b-slate-300 dark:border-b-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <p className="text-sm font-black text-slate-500 dark:text-slate-400">Vyzkoušej si jednu větu</p>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Jazyk ukázky">
          {(Object.keys(DEMO_SENTENCES) as DemoLang[]).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => reset(l)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer border-2 ${lang === l ? 'bg-slate-800 dark:bg-white border-slate-800 dark:border-white text-white dark:text-slate-900' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}`}
            >
              {COURSES[l].name}
            </button>
          ))}
        </div>
      </div>
      <p className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white mb-4">„{demo.cz}“</p>
      <div className="min-h-[60px] mb-4 p-2.5 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-wrap gap-2">
        {picked.map((i, k) => (
          <React.Fragment key={i}>
            {gap === k && <span data-gap className="px-3.5 py-2 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-base font-extrabold text-slate-400">{k + 1}. ?</span>}
            <button type="button" onClick={() => { remove(i); setState('idle'); }} className={`px-3.5 py-2 rounded-xl border-2 border-b-4 text-base font-extrabold cursor-pointer ${DEMO_TILE[demo.pos[pool[i]] || 'a']}`}>
              {pool[i]}
            </button>
          </React.Fragment>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {pool.map((w, i) =>
          picked.includes(i) ? null : (
            <button key={i} type="button" onClick={() => { add(i); setState('idle'); trackFunnel('demo_try'); }} className={`px-3.5 py-2 rounded-xl border-2 border-b-4 text-base font-extrabold cursor-pointer ${DEMO_TILE[demo.pos[w] || 'a']}`}>
              {w}
            </button>
          )
        )}
      </div>
      {state === 'ok' ? (
        <div className="space-y-2">
          <p className="text-sm font-black text-emerald-700 dark:text-emerald-300">Správně. Takhle vypadá každá lekce, nic se nepíše.</p>
          <button type="button" onClick={() => onStart(lang)} className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black border-b-4 border-emerald-700 cursor-pointer">
            Pokračovat první lekcí zdarma
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <button type="button" disabled={picked.length === 0} onClick={check} className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white text-sm font-black border-b-4 border-emerald-700 cursor-pointer">
            Zkontrolovat
          </button>
          {state === 'bad' && <p className="text-xs font-extrabold text-rose-600 dark:text-rose-300">Ještě ne. Zkus jiné pořadí nebo jiný tvar slovesa.</p>}
        </div>
      )}
    </section>
  );
}

/** Úvodní stránka: vysvětlení barev kartiček na příkladu z aktivního kurzu */
const LANDING_COLOR_EXAMPLES: Record<string, { n: string; v: string; a: string; vText: string }> = {
  de: { n: 'der Kaffee', v: 'trinke', a: 'morgens', vText: 'Sloveso. V oznamovací větě stojí na druhém místě.' },
  en: { n: 'coffee', v: 'drink', a: 'in the morning', vText: 'Sloveso. Stojí hned za tím, kdo něco dělá.' },
  es: { n: 'el té', v: 'bebe', a: 'caliente', vText: 'Sloveso. Jeho koncovka ukáže, kdo něco dělá.' }
};
function LandingColors() {
  const ex = LANDING_COLOR_EXAMPLES[ACTIVE_COURSE] || LANDING_COLOR_EXAMPLES.de;
  const rows: [DemoPos, string, string][] = [
    ['n', ex.n, ACTIVE_COURSE === 'de' ? 'Podstatné jméno. Ve větách se rovnou učíš i člen der, die, das.' : 'Podstatné jméno. Věc, osoba nebo místo.'],
    ['v', ex.v, ex.vText],
    ['a', ex.a, 'Ostatní slova: zájmena, příslovce, přídavná jména a spojky.']
  ];
  return (
    <section className="w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 min-w-0">
      <h2 className="text-3xl sm:text-[34px] leading-tight font-black text-slate-800 dark:text-white max-w-2xl mb-8">Tři barvy ti ukážou, kam které slovo ve větě patří</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rows.map(([pos, word, text]) => (
          <div key={pos} className="flex flex-col items-start gap-3 min-w-0">
            <span className={`px-4 py-2.5 rounded-xl border-2 border-b-4 text-lg font-extrabold ${DEMO_TILE[pos]}`}>{word}</span>
            <p className="text-base leading-relaxed font-semibold text-slate-600 dark:text-slate-300">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Úvodní stránka: cesta úrovněmi A1–C1 */
const LANDING_LEVELS: [string, string][] = [
  ['A1', 'Začátečník'],
  ['A2', 'Mírně pokročilý'],
  ['B1', 'Středně pokročilý'],
  ['B2', 'Pokročilý'],
  ['C1', 'Velmi pokročilý']
];
function LandingLevels() {
  return (
    <section className="w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-14 min-w-0">
      <h2 className="text-3xl sm:text-[34px] leading-tight font-black text-slate-800 dark:text-white mb-3">Od první věty v kavárně po C1</h2>
      <p className="text-base leading-relaxed font-semibold text-slate-600 dark:text-slate-300 max-w-2xl mb-8">
        {LESSONS_DATA.length} lekcí jde po sobě od nejčastějších slov k těžším větám. Každá lekce má krátký úvod a pak skládáš věty, dokud ti nejdou samy.
      </p>
      <ol className="grid grid-cols-5 gap-2 sm:gap-4">
        {LANDING_LEVELS.map(([lvl, label], i) => (
          <li key={lvl} className="flex flex-col items-center text-center gap-2 min-w-0">
            <span className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center text-base sm:text-xl font-black border-b-4 ${i === 0 ? 'bg-emerald-500 border-emerald-700 text-white' : 'bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white'}`}>
              {lvl}
            </span>
            <span className="text-[11px] sm:text-sm font-bold leading-tight text-slate-500 dark:text-slate-400">{label}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Opakování opravených chyb: po 1, 3 a 7 dnech se věta vrátí do Chybovníku */
const MISTAKE_REVIEW_DAYS = [1, 3, 7];
const addDays = (iso: string, n: number) => {
  const d = new Date(iso + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
/** Věty v Chybovníku: aktuální chyby + opravené chyby, kterým dnes vychází opakování */
const dueMistakeIds = (u: UserAccount, today = isoToday()) => {
  const due = Object.entries(u.mistakeReview || {})
    .filter(([, [, day]]) => day <= today)
    .map(([id]) => id);
  // věty od učitele (tc-…) se v Chybovníku procvičit nedají
  return Array.from(new Set([...(u.mistakeExerciseIds || []), ...due])).filter((id) => !id.startsWith('tc-'));
};

/** Věta dne: těžší věta (B1/B2) vybraná podle data – stejná pro všechny v daném jazyce */
const localDayNumber = () => {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
};
function pickDailyExercise(): { exercise: Exercise; lesson: LessonNode } | null {
  const pool: { exercise: Exercise; lesson: LessonNode }[] = [];
  LESSONS_DATA.filter((l) => l.level === 'B1' || l.level === 'B2').forEach((l) =>
    l.exercises.forEach((exercise) => pool.push({ exercise, lesson: l }))
  );
  if (pool.length === 0) return null;
  return pool[(localDayNumber() * 7919) % pool.length];
}
const formatSeconds = (ms: number) => `${(ms / 1000).toLocaleString('cs-CZ', { maximumFractionDigits: 1 })} s`;

/** Anonymní počítadlo hostů: jen událost a den. Příznaky platí do obnovení stránky, nic se neukládá. */
let funnelWasGuest = false;
let funnelGuestDone = false;
let funnelUcivoDone = false;
const funnelOnce = new Set<string>();
/** Přišel z odkazu v e-mailu školám (outreach.php přidá ?z=skola) – jen pro počet registrací z rozesílky */
const funnelFromSchool = (() => {
  try {
    return new URLSearchParams(window.location.search).get('z') === 'skola';
  } catch {
    return false;
  }
})();
/** Odkud návštěva přišla: jen druh zdroje (vyhledávač, síť…) nebo naše stránka, ze které přišla; nic se neukládá do prohlížeče */
const visitSource = (() => {
  try {
    if (funnelFromSchool) return 'skola';
    if (!document.referrer) return 'primo';
    const u = new URL(document.referrer);
    const host = u.hostname.replace(/^www\./, '');
    if (host === window.location.hostname.replace(/^www\./, '')) {
      const page = u.pathname.split('/').filter(Boolean)[0] || '';
      return /^[a-z0-9-]{1,50}$/.test(page) ? 'seo:' + page : 'primo';
    }
    const known: [RegExp, string][] = [
      [/(^|\.)google\./, 'google'],
      [/(^|\.)seznam\.cz$/, 'seznam'],
      [/(^|\.)bing\.com$/, 'bing'],
      [/(^|\.)duckduckgo\.com$/, 'duckduckgo'],
      [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, 'facebook'],
      [/(^|\.)instagram\.com$/, 'instagram'],
      [/(^|\.)tiktok\.com$/, 'tiktok'],
      [/(^|\.)(youtube\.com|youtu\.be)$/, 'youtube'],
      [/(^|\.)(chatgpt\.com|openai\.com)$/, 'chatgpt']
    ];
    for (const [re, src] of known) if (re.test(host)) return src;
    return 'web';
  } catch {
    return 'primo';
  }
})();
function trackFunnel(event: 'guest' | 'guest_done' | 'guest_reg' | 'demo_try' | 'demo_ok' | 'reg_open' | 'reg_sent' | 'reg_ok' | 'reg_ok_skola' | 'ucivo-guest' | 'ucivo-done') {
  if (statsOff) return;
  // kroky ukázky a registrace se počítají jednou za načtení stránky
  if (event.startsWith('demo_') || event.startsWith('reg_')) {
    if (funnelOnce.has(event)) return;
    funnelOnce.add(event);
  }
  try {
    srmaApi('stats.php', event === 'reg_ok' ? { funnel: event, src: visitSource } : { funnel: event }).catch(() => undefined);
  } catch {
    /* nic */
  }
}

/**
 * Počítadlo návštěv bez cookies: náhodné číslo návštěvy žije jen v paměti stránky
 * (nic se neukládá do prohlížeče), server si nechá jen denní součty. Ping každou minutu,
 * jen když je záložka vidět.
 */
let visitCounterOn = false;
function startVisitCounter(notLogged: boolean) {
  if (visitCounterOn || statsOff) return;
  visitCounterOn = true;
  try {
    const b = new Uint8Array(8);
    window.crypto.getRandomValues(b);
    const v = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
    const send = (t: 'start' | 'ping') =>
      window
        .fetch('./api/visit.php', {
          method: 'POST',
          credentials: 'omit',
          keepalive: true,
          headers: { 'Content-Type': 'application/json', 'X-SRMA-Request': '1' },
          body: JSON.stringify(t === 'start' ? { v, t, g: notLogged ? 1 : 0, r: visitSource } : { v, t, g: notLogged ? 1 : 0 })
        })
        .catch(() => undefined);
    send('start');
    window.setInterval(() => {
      if (document.visibilityState === 'visible') send('ping');
    }, 60000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') send('ping');
    });
  } catch {
    /* nic */
  }
}

/** Statistika: úrovně jiných jazyků mají předponu „en-“ (němčina bez předpony) */
function statsOwnId(id: string): string | null {
  const m = /^([a-z]{2})-(.+)$/.exec(id);
  const course = m && COURSES[m[1]] ? m[1] : 'de';
  if (course !== ACTIVE_COURSE) return null;
  return m && COURSES[m[1]] ? m[2] : id;
}

function lessonLabelForStats(rawId: string): string {
  const id = statsOwnId(rawId);
  if (id === null) {
    const m = /^([a-z]{2})-(.+)$/.exec(rawId);
    return m && COURSES[m[1]] ? `${COURSES[m[1]].flag} ${m[2]}` : `${COURSES.de.flag} ${rawId}`;
  }
  const l = LESSONS_DATA.find((x) => x.id === id);
  if (l) return `${l.level} • ${l.title}`;
  const sec = SECTIONS_DATA.find((x) => 'gen-' + x.id === id);
  return sec ? `${sec.level} • ♾️ nekonečné úrovně` : id;
}

