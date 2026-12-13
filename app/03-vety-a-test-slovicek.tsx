function ColorCodedGermanWord({
  text,
  showGenderHint = false
}: {
  text:
    | string
    | {
        article: 'der' | 'die' | 'das';
        noun: string;
        cz: string;
      };
  showGenderHint?: boolean;
}) {
  if (typeof text === 'object' && text !== null) {
    const art = text.article;
    const style = ARTICLE_GENDER_STYLES[art];
    return (
      <span className="inline-flex items-center gap-1.5 flex-wrap">
        <span
          title={style.label}
          className={`px-2 py-0.5 rounded-lg border text-xs font-black tracking-wide ${style.badgeClass}`}
        >
          {art}
        </span>
        <span className="font-black">{text.noun}</span>
        <span className="text-xs font-bold opacity-80">
          – {text.cz}{/rod\)/.test(text.cz) ? '' : ` (${style.label})`}
        </span>
      </span>
    );
  }

  const str = String(text || '');
  const tokens = str.split(/(\s+)/);
  const hasAnyArticle = tokens.some((tok) =>
    /^(der|die|das)$/i.test(tok.replace(/[.,!?;:„“"()]/g, ''))
  );

  if (!hasAnyArticle) {
    return <span>{str}</span>;
  }

  return (
    <span className="inline-flex items-center gap-1 flex-wrap">
      {tokens.map((tok, i) => {
        if (/^\s+$/.test(tok)) {
          return <React.Fragment key={i}> </React.Fragment>;
        }
        const cleaned = tok.replace(/[.,!?;:„“"()]/g, '').toLowerCase();
        if (cleaned === 'der' || cleaned === 'die' || cleaned === 'das') {
          const style = ARTICLE_GENDER_STYLES[cleaned];
          return (
            <span
              key={i}
              title={style.label}
              className={`px-1.5 py-0.5 rounded-md border text-xs font-black tracking-wide ${style.badgeClass}`}
            >
              {tok}
              {showGenderHint
                ? ` (${style.label.split('(')[1]?.replace(')', '')})`
                : ''}
            </span>
          );
        }
        return <span key={i}>{tok}</span>;
      })}
    </span>
  );
}

// ============================================================================
// PART-OF-SPEECH COLOR CODING (LIGHT & DARK MODE)
// ============================================================================
const POS_CONFIG: Record<
  PartOfSpeech,
  {
    label: string;
    shortLabel: string;
    tileClass: string;
    selectedTileClass: string;
    badgeClass: string;
    dotClass: string;
  }
> = {
  noun: {
    label: 'Podstatná jména a zájmena',
    shortLabel: 'Podmět / Jméno',
    tileClass:
      'bg-sky-50 hover:bg-sky-100 text-sky-950 border-2 border-sky-200 border-b-4 border-b-sky-300 dark:bg-sky-950/80 dark:hover:bg-sky-900/90 dark:text-sky-100 dark:border-sky-700 dark:border-b-sky-800',
    selectedTileClass:
      'bg-sky-100 text-sky-950 border-2 border-sky-300 border-b-4 border-b-sky-400 dark:bg-sky-900 dark:text-sky-50 dark:border-sky-600 dark:border-b-sky-700',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950 dark:text-sky-200 dark:border-sky-700',
    dotClass: 'bg-sky-500 dark:bg-sky-400'
  },
  verb: {
    label: 'Slovesa',
    shortLabel: 'Sloveso',
    tileClass:
      'bg-rose-50 hover:bg-rose-100 text-rose-950 border-2 border-rose-200 border-b-4 border-b-rose-300 dark:bg-rose-950/80 dark:hover:bg-rose-900/90 dark:text-rose-100 dark:border-rose-700 dark:border-b-rose-800',
    selectedTileClass:
      'bg-rose-100 text-rose-950 border-2 border-rose-300 border-b-4 border-b-rose-400 dark:bg-rose-900 dark:text-rose-50 dark:border-rose-600 dark:border-b-rose-700',
    badgeClass:
      'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950 dark:text-rose-200 dark:border-rose-700',
    dotClass: 'bg-rose-500 dark:bg-rose-400'
  },
  adj_prep: {
    label: 'Předložky, přídavná jména a příslovce',
    shortLabel: 'Určení / Příd. jm.',
    tileClass:
      'bg-amber-50 hover:bg-amber-100 text-amber-950 border-2 border-amber-200 border-b-4 border-b-amber-300 dark:bg-amber-950/80 dark:hover:bg-amber-900/90 dark:text-amber-100 dark:border-amber-700 dark:border-b-amber-800',
    selectedTileClass:
      'bg-amber-100 text-amber-950 border-2 border-amber-300 border-b-4 border-b-amber-400 dark:bg-amber-900 dark:text-amber-50 dark:border-amber-600 dark:border-b-amber-700',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-700',
    dotClass: 'bg-amber-500 dark:bg-amber-400'
  }
};


// ============================================================================
// LESSONS & EXERCISES (20 LEVELS: 5 PER CEFR SECTION × 10 UNIQUE SENTENCES EACH)
// ============================================================================
interface RawSentenceSpec {
  cz: string;
  de: { text: string; pos: PartOfSpeech }[];
  distractors: { text: string; pos: PartOfSpeech }[];
  articleNote?: { article: 'der' | 'die' | 'das'; noun: string; cz: string };
  formula?: FormulaSlot[];
  formulaLabel?: string;
  rule?: string;
  verbIndex?: number;
}

function buildExercisesForLevel(
  levelId: string,
  cefr: CefrLevel,
  specs: RawSentenceSpec[],
  shuffle = false
): Exercise[] {
  const defaultFormula: Record<CefrLevel, FormulaSlot[]> = {
    A1: [
      { slot: '1. Podmět', guidingQuestion: 'Kdo / Co?', pos: 'noun' },
      { slot: '2. Sloveso', guidingQuestion: 'Co dělá?', pos: 'verb' },
      { slot: '3. Zbytek věty', guidingQuestion: 'Jaké / Co / Kde?', pos: 'any' }
    ],
    A2: [
      { slot: '1. Čas / Místo', guidingQuestion: 'Kdy / Kde?', pos: 'adj_prep' },
      { slot: '2. Sloveso', guidingQuestion: 'Co dělá?', pos: 'verb' },
      { slot: '3. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' },
      { slot: '4. Zbytek věty', guidingQuestion: 'Co / Čím?', pos: 'any' }
    ],
    B1: [
      { slot: '1. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' },
      { slot: '2. Modální sloveso', guidingQuestion: 'Co musí / může / chce?', pos: 'verb' },
      { slot: '3. Střed věty', guidingQuestion: 'Kdy a co?', pos: 'any' },
      { slot: '4. Infinitiv na konci', guidingQuestion: 'Co udělat?', pos: 'verb' }
    ],
    B2: [
      { slot: '1. Příslovce / Čas', guidingQuestion: 'Kdy / Přesto / Proto?', pos: 'adj_prep' },
      { slot: '2. Určité sloveso', guidingQuestion: 'Co musí / může?', pos: 'verb' },
      { slot: '3. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' },
      { slot: '4. Předmět', guidingQuestion: 'Co?', pos: 'noun' },
      { slot: '5. Infinitiv na konci', guidingQuestion: 'Co udělat?', pos: 'verb' }
    ],
    C1: [
      { slot: '1. Úvod / Podmět', guidingQuestion: 'Kdy / Proč / Kdo?', pos: 'any' },
      { slot: '2. Časované sloveso', guidingQuestion: 'Co se (by) děje?', pos: 'verb' },
      { slot: '3. Střed věty', guidingQuestion: 'Kdo a co?', pos: 'any' },
      { slot: '4. Slovesný konec', guidingQuestion: 'Příčestí / infinitiv', pos: 'verb' }
    ]
  };

  const defaultRule: Record<CefrLevel, string> = {
    A1: 'Chyba ve slovosledu (V2): Časované sloveso musí stát v oznamovací větě vždy na 2. místě hned za podmětem.',
    A2: 'Chyba v inverzi (V2): Začne-li věta určením času nebo místa, sloveso zůstává na 2. místě a podmět jde hned za něj na 3. místo.',
    B1: 'Chyba ve větném rámci: Modální sloveso musí stát na 2. místě a druhé sloveso v infinitivu až na samém konci věty.',
    B2: 'Chyba v pokročilé stavbě (V2 + rámec): Po příslovci na 1. místě stojí modální sloveso na 2. místě, podmět na 3. místě a infinitiv na konci.',
    C1: 'Chyba ve stavbě věty: Časované sloveso (hätte, muss, wurde, dürfte) stojí na 2. místě, všechny ostatní slovesné tvary až na konci věty.'
  };

  const formulaLabelMap: Record<CefrLevel, string> = {
    A1: '[1. Podmět (Kdo?)] + [2. Sloveso (Co dělá?)] + [3. Zbytek věty (Co?)]',
    A2: '[1. Čas/Místo (Kdy/Kde?)] + [2. Sloveso (Co dělá?)] + [3. Podmět (Kdo?)] + [4. Zbytek věty]',
    B1: '[1. Podmět (Kdo?)] + [2. Modální sloveso] + [3. Střed věty] + [4. Infinitiv na konci]',
    B2: '[1. Příslovce] + [2. Modální sloveso] + [3. Podmět] + [4. Předmět] + [5. Infinitiv]',
    C1: '[1. Úvod / Podmět] + [2. Časované sloveso] + [3. Střed věty] + [4. Slovesný konec]'
  };

  return specs.map((spec, idx) => {
    const exId = `${levelId}-ex-${idx + 1}`;
    const targetTiles: WordTile[] = spec.de.map((w, wIdx) => ({
      id: `${exId}-t-${wIdx}`,
      text: w.text,
      pos: w.pos
    }));
    const distractorTiles: WordTile[] = spec.distractors.map((d, dIdx) => ({
      id: `${exId}-d-${dIdx}`,
      text: d.text,
      pos: d.pos
    }));
    // Deterministic shuffle of bank tiles so order isn't trivial
    const combined = [...targetTiles, ...distractorTiles];
    let rotated = combined
      .slice((idx % 3) + 1)
      .concat(combined.slice(0, (idx % 3) + 1));
    if (shuffle) {
      const rnd = genRng(genSeed(exId));
      rotated = [...combined];
      for (let i = rotated.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [rotated[i], rotated[j]] = [rotated[j], rotated[i]];
      }
    }

    return {
      id: exId,
      czechPrompt: spec.cz,
      correctGerman: spec.de.map((w) => w.text),
      formulaLabel: spec.formulaLabel || formulaLabelMap[cefr],
      wordOrderRule: spec.rule || defaultRule[cefr],
      formula: spec.formula || defaultFormula[cefr],
      tiles: rotated,
      verbIndex: spec.verbIndex,
      // Make exercises #3, #6, #9 in every level Listening Challenges
      isListeningChallenge: idx === 2 || idx === 5 || idx === 8,
      articleNote: spec.articleNote
    };
  });
}


// ============================================================================
// TEST SLOVÍČEK + ROZŘAZOVACÍ TEST (slovo → význam, 4 možnosti)
// ============================================================================
interface VocabQuestion {
  word: VocabWord;
  dir: 'de2cz' | 'cz2de';
  prompt: string;
  options: string[];
  correct: string;
}

// Náhoda s pevným semínkem – oba hráči výzvy dostanou stejná slovíčka
function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffleWith<T>(arr: T[], rnd: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ---------------------------------------------------------------------------
// Opakování podle zapomínání (Leitnerovy přihrádky): po správné odpovědi se slovo
// vrátí za 1 → 3 → 7 → 14 → 30 dní, po chybě zase zítra.
// ---------------------------------------------------------------------------
const REVIEW_INTERVALS = [1, 3, 7, 14, 30];
const REVIEW_SESSION = 15;
/** Datum v Praze (YYYY-MM-DD): den učení se přepíná o půlnoci českého času, ne UTC */
const pragueDate = (ms = Date.now()) => {
  try {
    return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Prague' }).format(new Date(ms));
  } catch {
    return new Date(ms).toISOString().slice(0, 10);
  }
};
const isoToday = () => pragueDate();
const addDaysIso = (iso: string, days: number) =>
  new Date(Date.parse(iso + 'T00:00:00Z') + days * 86400000).toISOString().slice(0, 10);
function dueReviewIds(u: UserAccount): number[] {
  const today = isoToday();
  const rev = u.wordReviews || {};
  return u.masteredWordIds
    .filter((id) => {
      const r = rev[String(id)];
      return r && r[1] <= today;
    })
    .sort((a, b) => ((rev[String(a)] || [0, ''])[1] < (rev[String(b)] || [0, ''])[1] ? -1 : 1));
}

function makeVocabQuestion(word: VocabWord, levelWords: VocabWord[], rnd: () => number): VocabQuestion {
  const dir: 'de2cz' | 'cz2de' = rnd() < 0.5 ? 'de2cz' : 'cz2de';
  const show = (w: VocabWord) => (dir === 'de2cz' ? w.cz : w.de);
  const correct = show(word);
  const same = levelWords.filter((w) => w.pos === word.pos && w.id !== word.id && w.cz !== word.cz && w.de !== word.de);
  const others = shuffleWith(same.length >= 3 ? same : levelWords.filter((w) => w.id !== word.id), rnd);
  const opts: string[] = [];
  for (const w of others) {
    const t = show(w);
    if (t !== correct && !opts.includes(t)) opts.push(t);
    if (opts.length === 3) break;
  }
  const options = shuffleWith([...opts, correct], rnd);
  return { word, dir, prompt: dir === 'de2cz' ? word.de : word.cz, options, correct };
}

function buildReviewQuestions(pool: VocabWord[], ids: number[]): VocabQuestion[] {
  const byId = new Map(pool.map((w) => [w.id, w]));
  return ids
    .map((id) => byId.get(id))
    .filter((w): w is VocabWord => Boolean(w && w.cz && w.de))
    .map((w) => makeVocabQuestion(w, pool.filter((x) => x.level === w.level && x.cz && x.de), Math.random));
}

function buildVocabQuestions(pool: VocabWord[], level: CefrLevel, count: number, prefer?: Set<number>, rnd: () => number = Math.random): VocabQuestion[] {
  const levelWords = [...pool]
    .filter((w) => w.level === level && w.cz && w.de)
    .sort((x, y) => x.id - y.id);
  const shuffled = shuffleWith(levelWords, rnd);
  // nejdřív slova, která uživatel ještě neovládá
  const picked = prefer
    ? [...shuffled.filter((w) => !prefer.has(w.id)), ...shuffled.filter((w) => prefer.has(w.id))].slice(0, count)
    : shuffled.slice(0, count);
  return picked.map((word) => makeVocabQuestion(word, levelWords, rnd));
}

function VocabTestModal({
  vocabList,
  kind,
  level,
  masteredSet,
  onClose,
  onFinishQuiz,
  onFinishPlacement,
  seed,
  opponentName,
  reviewIds
}: {
  vocabList: VocabWord[];
  reviewIds?: number[];
  kind: 'quiz' | 'placement';
  level: CefrLevel;
  masteredSet: Set<number>;
  seed?: number;
  opponentName?: string;
  onClose: (partial?: { id: number; ok: boolean }[]) => void;
  onFinishQuiz: (results: { id: number; ok: boolean }[]) => void;
  onFinishPlacement: (passed: CefrLevel[]) => void;
}) {
  const PER_LEVEL = 5;
  const [quizLevel, setQuizLevel] = useState<CefrLevel>(kind === 'placement' ? 'A1' : level);
  const [questions, setQuestions] = useState<VocabQuestion[]>(() =>
    reviewIds
      ? buildReviewQuestions(vocabList, reviewIds)
      : seed
      ? buildVocabQuestions(vocabList, level, 10, undefined, seededRandom(seed))
      : buildVocabQuestions(vocabList, kind === 'placement' ? 'A1' : level, kind === 'placement' ? PER_LEVEL : 10, kind === 'quiz' ? masteredSet : undefined)
  );
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [results, setResults] = useState<{ id: number; ok: boolean; q: VocabQuestion }[]>([]);
  const [passed, setPassed] = useState<CefrLevel[]>([]);
  const [done, setDone] = useState(false);

  const q = questions[idx];
  const levelResults = results.filter((r) => r.q.word.level === quizLevel);

  const choose = (opt: string) => {
    if (chosen || !q) return;
    setChosen(opt);
    setResults((prev) => [...prev, { id: q.word.id, ok: opt === q.correct, q }]);
  };

  const next = () => {
    setChosen(null);
    if (idx < questions.length - 1) {
      setIdx(idx + 1);
      return;
    }
    if (kind === 'placement') {
      const okCount = levelResults.filter((r) => r.ok).length;
      const pos = cefrOrder().indexOf(quizLevel);
      if (okCount >= 4) {
        const nextPassed = [...passed, quizLevel];
        setPassed(nextPassed);
        if (pos < cefrOrder().length - 1) {
          const nl = cefrOrder()[pos + 1];
          setQuizLevel(nl);
          setQuestions(buildVocabQuestions(vocabList, nl, PER_LEVEL));
          setIdx(0);
          return;
        }
      }
    }
    setDone(true);
  };

  const okTotal = results.filter((r) => r.ok).length;
  const wrong = results.filter((r) => !r.ok);
  const startLevel = passed.length >= cefrOrder().length ? cefrOrder()[cefrOrder().length - 1] : cefrOrder()[passed.length];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 shadow-2xl overflow-hidden my-8">
        <div className="bg-sky-500 text-white p-5 flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-sky-100">
              {kind === 'placement'
                ? 'Umím slovíčka: test'
                : reviewIds
                ? '🔁 Opakování slovíček'
                : seed
                ? `⚔️ Výzva s ${opponentName || 'kamarádem'} • ${quizLevel}`
                : `Test slovíček ${quizLevel}`}
            </span>
            <h3 className="text-xl font-black leading-tight">
              {done
                ? 'Výsledek'
                : kind === 'placement'
                ? `Obtížnost ${quizLevel} • otázka ${idx + 1}/${questions.length}`
                : `Otázka ${idx + 1}/${questions.length}`}
            </h3>
          </div>
          <button
            type="button"
            onClick={async () => {
              if (seed && !done && results.length > 0) {
                if (!(await srmaConfirm('Test výzvy se ukončí a odešle se dosavadní výsledek. Nezodpovězené otázky se počítají jako chybné. Pokračovat?'))) return;
                onClose(results.map((r) => ({ id: r.id, ok: r.ok })));
                return;
              }
              onClose();
            }}
            className="p-2 rounded-xl bg-white/20 hover:bg-white/30 cursor-pointer"
            aria-label="Zavřít"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          {!done && q && (
            <>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {q.dir === 'de2cz' ? `Co znamená ${LNG.adjN} slovo:` : `Jak se řekne ${LNG.adv}:`}
              </p>
              <div className="flex items-center gap-3">
                <div className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white break-words">{q.prompt}</div>
                {q.dir === 'de2cz' && (
                  <button
                    type="button"
                    onClick={() => speakGerman(q.word.de)}
                    className="shrink-0 p-2.5 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 hover:bg-sky-200 dark:hover:bg-sky-900 cursor-pointer"
                    aria-label="Přehrát výslovnost"
                    title="Přehrát výslovnost"
                  >
                    <Volume2 size={20} />
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt) => {
                  const isCorrect = opt === q.correct;
                  const isChosen = opt === chosen;
                  const cls = !chosen
                    ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white hover:border-sky-400 cursor-pointer'
                    : isCorrect
                    ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                    : isChosen
                    ? 'bg-rose-100 dark:bg-rose-950 border-rose-500 text-rose-800 dark:text-rose-200'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400';
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => choose(opt)}
                      disabled={Boolean(chosen)}
                      className={`px-4 py-3 rounded-2xl border-2 border-b-4 font-extrabold text-sm text-left break-words transition-all ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {chosen && (
                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className={`flex items-center gap-2 text-sm font-black ${chosen === q.correct ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {chosen === q.correct ? 'Správně!' : `Správně je: ${q.correct}`}
                    {q.dir === 'cz2de' && (
                      <button
                        type="button"
                        onClick={() => speakGerman(q.word.de)}
                        className="p-1.5 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 hover:bg-sky-200 dark:hover:bg-sky-900 cursor-pointer"
                        aria-label="Přehrát výslovnost"
                        title="Přehrát výslovnost"
                      >
                        <Volume2 size={16} />
                      </button>
                    )}
                  </span>
                  <button
                    type="button"
                    onClick={next}
                    className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-black text-sm rounded-2xl border-b-4 border-sky-700 cursor-pointer"
                  >
                    Další
                  </button>
                </div>
              )}
            </>
          )}

          {done && kind === 'quiz' && (
            <div className="space-y-3">
              <p className="text-lg font-black text-slate-800 dark:text-white">
                Správně {okTotal} z {results.length}
              </p>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Správně zodpovězená slova se označí jako „Umím“, chybná jako „Procvičuji“.
              </p>
              {wrong.length > 0 && (
                <ul className="text-sm space-y-1">
                  {wrong.map((r) => (
                    <li key={r.id} className="font-bold text-slate-700 dark:text-slate-200">
                      {r.q.word.de} = {r.q.word.cz}
                    </li>
                  ))}
                </ul>
              )}
              <button
                type="button"
                onClick={() => onFinishQuiz(results.map((r) => ({ id: r.id, ok: r.ok })))}
                className="w-full px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm rounded-2xl border-b-4 border-emerald-700 cursor-pointer"
              >
                {seed ? 'Odeslat výsledek výzvy' : 'Uložit a zavřít'}
              </button>
            </div>
          )}

          {done && kind === 'placement' && (
            <div className="space-y-3">
              <p className="text-lg font-black text-slate-800 dark:text-white">
                {passed.length === 0
                  ? 'Doporučujeme začít od A1.'
                  : passed.length >= cefrOrder().length
                  ? `Zvládl(a) jsi slovíčka všech obtížností ${levelRange()}!`
                  : `Doporučená startovní obtížnost: ${startLevel}`}
              </p>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Test zkoušel slovní zásobu (5 slov na obtížnost, postup dál při 4 správných).
                {passed.length > 0 && ` Úrovně obtížnosti ${passed.join(', ')} se označí jako dokončené.`}
              </p>
              {passed.length > 0 ? (
                <button
                  type="button"
                  onClick={() => onFinishPlacement(passed)}
                  className="w-full px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm rounded-2xl border-b-4 border-emerald-700 cursor-pointer"
                >
                  {passed.length >= cefrOrder().length ? 'Odemknout vše' : `Přeskočit na ${startLevel}`}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm rounded-2xl border-b-4 border-emerald-700 cursor-pointer"
                >
                  Začít od A1
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

