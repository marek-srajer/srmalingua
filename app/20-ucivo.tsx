// ============================================================================
// UČIVO ZE ŠKOLY – sestavení lekcí tématu (jazyk = SCHOOL_TOPICS aktivního kurzu)
// ============================================================================
const SCHOOL_LESSON_RE = /^ucivo-([a-z]{2})-([a-z0-9-]+?)-(1|2|3|test|znovu-\d+)$/;

// Převzatá cvičení z úrovní tématu (pořadí podle levels), za nimi extra
function schoolTopicPool(t: SchoolTopic): (Exercise | RawSentenceSpec)[] {
  const curated = t.levels.flatMap((id) => LESSONS_DATA.find((l) => l.id === id)?.exercises || []);
  return [...curated, ...(t.extra || [])];
}
const schoolTopicLevel = (t: SchoolTopic) => LESSONS_DATA.find((l) => l.id === t.levels[0]);

function schoolTopicsFor(opts: { isAdmin: boolean; host: string }): SchoolTopic[] {
  const unverifiedOk = opts.isAdmin || opts.host === 'test.srma.cz';
  return SCHOOL_TOPICS.filter((t) => (t.overeno || unverifiedOk) && ((t.gen || []).length > 0 || schoolTopicPool(t).length >= 30));
}

// Lekce 1–3 tématu: po 10 z poolu, chybějící místa doplní generátor (vzorce tématu, pevné semínko)
function schoolTopicLessons(t: SchoolTopic, cefr: CefrLevel): Exercise[][] {
  const pool = schoolTopicPool(t);
  const seen = new Set<string>();
  return [1, 2, 3].map((n) => {
    const lessonId = `ucivo-${ACTIVE_COURSE}-${t.id}-${n}`;
    const part = pool.slice((n - 1) * 10, n * 10);
    const curated = part.filter((x): x is Exercise => 'id' in x);
    const specs = part.filter((x): x is RawSentenceSpec => !('id' in x));
    const missing = 10 - part.length;
    if (missing > 0 && t.gen && t.gen.length) specs.push(...generateSentenceSpecs(cefr, `ucivo-${t.id}-${n}`, missing, seen, t.gen));
    return [...curated, ...buildExercisesForLevel(lessonId, cefr, specs, true)];
  });
}

function buildSchoolLesson(lessonId: string): LessonNode | null {
  const m = SCHOOL_LESSON_RE.exec(lessonId);
  if (!m || m[1] !== ACTIVE_COURSE) return null;
  const t = SCHOOL_TOPICS.find((x) => x.id === m[2]);
  if (!t) return null;
  const first = schoolTopicLevel(t);
  const cefr: CefrLevel = first?.level || 'A1';
  const kind = m[3];
  let exercises: Exercise[];
  if (kind === '1' || kind === '2' || kind === '3') {
    exercises = schoolTopicLessons(t, cefr)[+kind - 1];
  } else if (kind.startsWith('znovu') && t.gen && t.gen.length) {
    exercises = buildExercisesForLevel(lessonId, cefr, generateSentenceSpecs(cefr, lessonId, 10, new Set(), t.gen), true);
  } else {
    // test a znovu bez generátoru: 10 vět napříč tématem, semínko = id lekce
    const rnd = genRng(genSeed(lessonId));
    exercises = shuffleWith(schoolTopicLessons(t, cefr).flat(), rnd).slice(0, 10);
  }
  if (!exercises.length) return null;
  return {
    id: lessonId,
    sectionId: first?.sectionId || SECTIONS_DATA[0].id,
    level: cefr,
    title: `${t.title} – ${kind === 'test' ? 'test' : /^\d$/.test(kind) ? `lekce ${kind}` : 'opakování'}`,
    subtitle: t.grade,
    xpReward: 20,
    wordsCount: 0,
    vocabRankRange: [1, 0],
    exercises
  };
}

// ============================================================================
// UČIVO ZE ŠKOLY – obrazovky režimu (přepínač, mřížka témat, téma, lišta)
// ============================================================================
type SchoolNavKey = 'temata' | 'opakovani' | 'trida' | 'profil';

function schoolProgress(u: UserAccount, topicId: string): { l: number[]; t: 0 | 1 } {
  const p = u.ucivo?.[ACTIVE_COURSE]?.[topicId];
  return { l: Array.isArray(p?.l) ? p!.l : [], t: p?.t === 1 ? 1 : 0 };
}
const schoolStars = (n: number) => '★'.repeat(n) + '☆'.repeat(Math.max(0, 3 - n));
const SCHOOL_POS: Record<string, PartOfSpeech> = { n: 'noun', v: 'verb', a: 'adj_prep' };

/** Přepínač „Celý kurz / Učivo ze školy“ (výběr jazyka a Profil) */
function SchoolModeSwitch({ on, onChange }: { on: boolean; onChange: (on: boolean) => void }) {
  const btn = (v: boolean, label: string) => (
    <button
      type="button"
      data-ucivo-switch={v ? 'ucivo' : 'kurz'}
      aria-pressed={on === v}
      onClick={() => onChange(v)}
      className={`flex-1 px-2 py-2.5 rounded-xl text-sm font-black cursor-pointer transition-colors ${
        on === v ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'
      }`}
    >
      {label}
    </button>
  );
  return (
    <div className="flex gap-1 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
      {btn(false, `🗺️ Celý kurz ${levelRange()}`)}
      {btn(true, '🎒 Učivo ze školy')}
    </div>
  );
}

/** Lišta režimu: v bočním panelu (side) nebo dole na mobilu */
function SchoolNav({ active, onPick, side, mistakes }: { active: SchoolNavKey | null; onPick: (k: SchoolNavKey) => void; side?: boolean; mistakes: number }) {
  const items: [SchoolNavKey, string, string][] = [
    ['temata', '🎒', 'Témata'],
    ['opakovani', '🔁', 'Opakování'],
    ['trida', '👥', 'Třída'],
    ['profil', '👤', 'Profil']
  ];
  return (
    <>
      {items.map(([k, icon, label]) => (
        <button
          key={k}
          type="button"
          data-ucivo-nav={k}
          aria-current={active === k ? 'page' : undefined}
          onClick={() => onPick(k)}
          className={
            side
              ? `w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl font-extrabold text-left transition-all cursor-pointer border-2 ${
                  active === k
                    ? 'bg-emerald-100 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                    : 'bg-transparent border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                }`
              : `flex-1 min-w-0 flex flex-col items-center justify-center px-1.5 py-1.5 rounded-2xl transition-all cursor-pointer ${
                  active === k ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-black' : 'text-slate-400 dark:text-slate-500 font-bold'
                }`
          }
        >
          <span className={side ? 'text-xl' : 'text-lg leading-none'} aria-hidden="true">{icon}</span>
          <span className={side ? '' : 'text-[10px] mt-0.5 truncate max-w-full'}>
            {label}
            {k === 'opakovani' && mistakes > 0 ? ` (${mistakes})` : ''}
          </span>
        </button>
      ))}
    </>
  );
}

/** Domov režimu: mřížka témat (Časy / Další), nebo otevřené téma */
function SchoolModeHome({ user, topics, topicId, onOpenTopic, onStartLesson }: { user: UserAccount; topics: SchoolTopic[]; topicId: string | null; onOpenTopic: (id: string | null) => void; onStartLesson: (lessonId: string) => void }) {
  const open = topics.find((t) => t.id === topicId);
  if (open) return <SchoolTopicView user={user} topic={open} onBack={() => onOpenTopic(null)} onStartLesson={onStartLesson} />;
  const groups: [SchoolTopic['group'], string][] = [
    ['casy', 'Časy a podmínkové věty'],
    ['dalsi', 'Další']
  ];
  return (
    <div data-ucivo-home="" className="w-full max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center gap-2 mb-1">
        <h1 className="text-2xl font-black text-slate-800 dark:text-white">Co právě probíráte?</h1>
        <span className="ml-auto px-2.5 py-1 rounded-full text-xs font-black bg-amber-50 dark:bg-amber-950/60 border-2 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300">
          🎒 Učivo ze školy
        </span>
      </div>
      <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-4">
        {COURSES[ACTIVE_COURSE]?.flag} {COURSES[ACTIVE_COURSE]?.name} · Vyber téma. Ročník je jen orientační.
      </p>
      {groups.map(([g, label]) => {
        const list = topics.filter((t) => t.group === g);
        if (!list.length) return null;
        return (
          <section key={g} className="mb-5">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">{label}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {list.map((t) => {
                const p = schoolProgress(user, t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    data-ucivo-topic={t.id}
                    data-stars={p.l.length}
                    data-done={p.t ? '1' : '0'}
                    onClick={() => onOpenTopic(t.id)}
                    className={`text-left p-3 rounded-2xl border-2 border-b-4 cursor-pointer active:translate-y-0.5 ${
                      p.t
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 dark:border-emerald-700'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-500'
                    }`}
                  >
                    <span className="block font-black text-sm leading-tight text-slate-800 dark:text-white">{t.title}</span>
                    <span className="block text-[11px] font-bold text-slate-400 dark:text-slate-500 mt-1">obvykle {t.grade}</span>
                    <span className="block text-sm text-amber-500 mt-1 tracking-wider" aria-label={`${p.l.length} ze 3 lekcí`}>
                      {schoolStars(p.l.length)}
                    </span>
                    {p.t ? <span className="block text-xs font-black text-emerald-700 dark:text-emerald-300">✓ Hotovo</span> : null}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/** Téma: vysvětlení s barevnými bloky, 3 lekce a závěrečný test */
function SchoolTopicView({ user, topic, onBack, onStartLesson }: { user: UserAccount; topic: SchoolTopic; onBack: () => void; onStartLesson: (lessonId: string) => void }) {
  const p = schoolProgress(user, topic.id);
  const lid = (k: string) => `ucivo-${ACTIVE_COURSE}-${topic.id}-${k}`;
  const next = [1, 2, 3].find((n) => !p.l.includes(n));
  const rows: [string, string, boolean][] = [
    ['1', 'Lekce 1', p.l.includes(1)],
    ['2', 'Lekce 2', p.l.includes(2)],
    ['3', 'Lekce 3', p.l.includes(3)],
    ['test', 'Závěrečný test tématu', p.t === 1]
  ];
  return (
    <div data-ucivo-topic-view={topic.id} className="w-full max-w-xl mx-auto">
      <button type="button" onClick={onBack} className="text-sm font-black text-emerald-700 dark:text-emerald-300 mb-2 cursor-pointer">
        ← Témata
      </button>
      <h1 className="text-2xl font-black text-slate-800 dark:text-white">{topic.title}</h1>
      <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-3">obvykle {topic.grade}</p>
      <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sm font-semibold text-slate-700 dark:text-slate-200 leading-relaxed mb-4">
        <b>Jak se tvoří:</b> {topic.explain}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {topic.example.split('|').map((part, i) => {
            const cut = part.lastIndexOf(':');
            const pos = SCHOOL_POS[part.slice(cut + 1)] || 'noun';
            return (
              <span key={i} className={`px-2.5 py-1 rounded-xl font-black text-sm ${POS_CONFIG[pos].tileClass}`}>
                {cut > 0 ? part.slice(0, cut) : part}
              </span>
            );
          })}
        </div>
      </div>
      <div className="space-y-2 mb-4">
        {rows.map(([k, label, done]) => (
          <button
            key={k}
            type="button"
            data-ucivo-lesson={k}
            onClick={() => onStartLesson(lid(k))}
            className="w-full flex items-center gap-3 p-3 rounded-2xl bg-white dark:bg-slate-900 border-2 border-b-4 border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-left font-black text-sm text-slate-800 dark:text-white cursor-pointer"
          >
            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shrink-0 ${done ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}`}>
              {k === 'test' ? '✓' : k}
            </span>
            <span>{label}</span>
            <span className="ml-auto text-amber-500">{done ? (k === 'test' ? 'Hotovo' : '★') : ''}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onStartLesson(lid(next ? String(next) : 'test'))}
        className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black border-b-4 border-emerald-700 cursor-pointer"
      >
        {next ? `Pokračovat – lekce ${next}` : 'Závěrečný test'}
      </button>
      {p.t === 1 && (
        <button
          type="button"
          onClick={() => onStartLesson(lid(`znovu-${Date.now() % 100000}`))}
          className="w-full mt-2 py-3 rounded-2xl bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-black text-sm border-2 border-b-4 border-slate-200 dark:border-slate-800 cursor-pointer"
        >
          🔁 Procvičit znovu (nové věty)
        </button>
      )}
    </div>
  );
}

/** Profil v režimu: hvězdičky témat, kolik je hotových a nejlepší téma */
function SchoolDoneCard({ user, topics }: { user: UserAccount; topics: SchoolTopic[] }) {
  const rows = topics.map((t) => ({ t, p: schoolProgress(user, t.id) })).filter((r) => r.p.l.length > 0 || r.p.t);
  const done = rows.filter((r) => r.p.t).length;
  const best = [...rows].sort((a, b) => b.p.t - a.p.t || b.p.l.length - a.p.l.length)[0];
  return (
    <div data-ucivo-done-card="" className="p-4 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800">
      <b className="font-black text-slate-800 dark:text-white">Moje témata</b>
      {rows.length > 0 && (
        <ul className="mt-2 space-y-1">
          {rows.map((r) => (
            <li key={r.t.id} className="flex items-center justify-between gap-3 text-sm font-bold text-slate-700 dark:text-slate-200">
              <span className="min-w-0 truncate">{r.t.title}</span>
              <span className="shrink-0 text-amber-500 tracking-wider">{schoolStars(r.p.l.length)}{r.p.t ? ' ✓' : ''}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1">
        {done} z {topics.length}
        {best ? ` · nejlíp: ${best.t.title}` : ''}
      </p>
    </div>
  );
}
