// ============================================================================
// SPOJ DVOJICE: rychlá hra v Trezoru – spoj české slovo s jeho překladem
// Bez soupeře, kdykoli. XP jen za dvojice bez chyby, spletená slovíčka jdou do Opakování.
// ============================================================================
type MatchSource = 'mine' | 'level' | 'review';

interface MatchResult {
  pairs: number;
  secs: number;
  errors: number;
  /** Slovíčka spojená napoprvé (za každé +1 XP) */
  cleanIds: number[];
  /** Slovíčka, která se objevila ve špatném spojení */
  wrongIds: number[];
}

const MATCH_MIN = 4;
const MATCH_PAIR_OPTIONS = [6, 8, 10];

/** Barvy kartiček podle slovního druhu – stejné jako v lekcích */
const MATCH_TILE: Record<PartOfSpeech, string> = {
  noun: 'bg-sky-50 dark:bg-sky-950 border-sky-300 dark:border-sky-700 text-sky-900 dark:text-sky-100',
  verb: 'bg-rose-50 dark:bg-rose-950 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100',
  adj_prep: 'bg-amber-50 dark:bg-amber-950 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-100'
};

/** Český význam bez poznámek v závorce – ty občas prozradí cizí slovo („voda (… „el agua“)“) */
const matchCzLabel = (cz: string): string => {
  const t = cz
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s+([,;])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return t || cz;
};

const matchShuffle = <T,>(xs: T[]): T[] => {
  const a = xs.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Vybere slovíčka do kola: bez stejných českých významů i překladů, přednostně ta, co nebyla v minulém kole */
function pickMatchRound(pool: VocabWord[], n: number, avoid: Set<number>): VocabWord[] {
  const picked: VocabWord[] = [];
  const seenCz = new Set<string>();
  const seenTarget = new Set<string>();
  const ordered = [...matchShuffle(pool.filter((w) => !avoid.has(w.id))), ...matchShuffle(pool.filter((w) => avoid.has(w.id)))];
  for (const w of ordered) {
    if (picked.length >= n) break;
    const cz = matchCzLabel(w.cz).toLowerCase();
    const target = w.de.trim().toLowerCase();
    if (seenCz.has(cz) || seenTarget.has(target)) continue;
    seenCz.add(cz);
    seenTarget.add(target);
    picked.push(w);
  }
  return picked;
}

const fmtMatchTime = (secs: number) => `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;

function WordMatchGame({
  pool,
  pairs,
  best,
  canReview,
  speak,
  onRoundEnd,
  onClose
}: {
  pool: VocabWord[];
  pairs: number;
  /** Dosavadní nejlepší čas pro tento počet dvojic (sekundy) */
  best?: number;
  /** Uživatel má Opakování slovíček (host ne) */
  canReview: boolean;
  speak: boolean;
  onRoundEnd: (r: MatchResult) => void;
  onClose: () => void;
}) {
  const newRound = (avoid: Set<number>) => {
    const words = pickMatchRound(pool, pairs, avoid);
    let right = matchShuffle(words.map((w) => w.id));
    // pravý sloupec nesmí jít ve stejném pořadí jako levý
    if (words.length > 1 && right.every((id, i) => id === words[i].id)) right = [...right.slice(1), right[0]];
    return { words, right, start: Date.now() };
  };
  const [round, setRound] = useState(() => newRound(new Set()));
  const [selL, setSelL] = useState<number | null>(null);
  const [selR, setSelR] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [wrong, setWrong] = useState<{ l: number; r: number } | null>(null);
  const [errors, setErrors] = useState(0);
  const [wrongIds, setWrongIds] = useState<number[]>([]);
  const [result, setResult] = useState<(MatchResult & { newBest: boolean; prevBest?: number }) | null>(null);
  const [bestNow, setBestNow] = useState<number | undefined>(best);
  const timer = React.useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const total = round.words.length;
  const byId = useMemo(() => new Map(round.words.map((w) => [w.id, w])), [round]);

  const tryMatch = (l: number | null, r: number | null) => {
    if (l === null || r === null) return;
    if (l === r) {
      const w = byId.get(l);
      if (speak && w) speakGerman(w.de);
      const nextDone = [...done, l];
      setDone(nextDone);
      setSelL(null);
      setSelR(null);
      if (nextDone.length === total) {
        const secs = Math.max(1, Math.round((Date.now() - round.start) / 1000));
        const res: MatchResult = {
          pairs: total,
          secs,
          errors,
          cleanIds: round.words.map((x) => x.id).filter((id) => !wrongIds.includes(id)),
          wrongIds
        };
        const newBest = bestNow === undefined || secs < bestNow;
        setResult({ ...res, newBest, prevBest: bestNow });
        if (newBest) setBestNow(secs);
        onRoundEnd(res);
      }
    } else {
      setWrong({ l, r });
      setErrors((e) => e + 1);
      setWrongIds((ids) => Array.from(new Set([...ids, l, r])));
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        setWrong(null);
        setSelL(null);
        setSelR(null);
      }, 650);
    }
  };

  const pick = (side: 'l' | 'r', id: number) => {
    if (wrong || done.includes(id)) return;
    if (side === 'l') {
      setSelL(id);
      tryMatch(id, selR);
    } else {
      setSelR(id);
      tryMatch(selL, id);
    }
  };

  const nextRound = () => {
    setRound(newRound(new Set(round.words.map((w) => w.id))));
    setSelL(null);
    setSelR(null);
    setDone([]);
    setWrong(null);
    setErrors(0);
    setWrongIds([]);
    setResult(null);
  };

  const tileClass = (side: 'l' | 'r', w: VocabWord) => {
    const isDone = done.includes(w.id);
    const isSel = side === 'l' ? selL === w.id : selR === w.id;
    const isWrong = !!wrong && (side === 'l' ? wrong.l === w.id : wrong.r === w.id);
    const base =
      'w-full min-h-[52px] sm:min-h-[60px] px-3 sm:px-5 py-2 rounded-2xl border-2 border-b-4 text-[15px] sm:text-lg font-extrabold leading-tight text-left flex items-center justify-between gap-2 transition-all break-words';
    if (isDone) return `${base} bg-emerald-50 dark:bg-emerald-950 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100 opacity-60 cursor-default`;
    if (isWrong) return `${base} bg-rose-100 dark:bg-rose-950 border-rose-600 text-rose-900 dark:text-rose-100 translate-x-0.5 cursor-pointer`;
    const look = side === 'l' ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white' : MATCH_TILE[w.pos];
    return `${base} ${look} ${isSel ? 'ring-4 ring-sky-200 dark:ring-sky-800 border-sky-600 dark:border-sky-400 -translate-y-0.5' : 'hover:-translate-y-0.5'} cursor-pointer`;
  };

  const confused = result ? result.wrongIds.map((id) => byId.get(id)).filter((w): w is VocabWord => Boolean(w)) : [];

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 dark:bg-slate-950 overflow-y-auto" role="dialog" aria-modal="true" aria-label="Spoj dvojice">
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-8 py-4 sm:py-6 min-h-full flex flex-col">
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            aria-label="Zavřít"
            title="Ukončit hru"
            onClick={onClose}
            className="w-11 h-11 shrink-0 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-300 flex items-center justify-center cursor-pointer"
          >
            <X size={20} />
          </button>
          <div
            className="flex-1 h-3.5 sm:h-4 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"
            role="progressbar"
            aria-label="Spojené dvojice"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done.length}
          >
            <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${total ? Math.round((done.length / total) * 100) : 0}%` }} />
          </div>
          <p className="text-sm sm:text-base font-black text-slate-800 dark:text-white tabular-nums">
            {done.length}/{total}
          </p>
        </div>

        {!result ? (
          <>
            <div className="mt-5 sm:mt-7 mb-4 sm:mb-6 text-center">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white">Spoj dvojice</h1>
              <p className="mt-1 text-sm sm:text-base font-semibold text-slate-500 dark:text-slate-400">
                Klepni na české slovo a pak na jeho překlad ({LNG.name.toLowerCase()}).
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-8">
              <div className="flex flex-col gap-2.5 sm:gap-3.5 min-w-0">
                <p className="text-xs font-extrabold text-slate-500 dark:text-slate-400">Česky</p>
                {round.words.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    data-match-side="l"
                    data-match-id={w.id}
                    disabled={done.includes(w.id)}
                    aria-pressed={selL === w.id}
                    onClick={() => pick('l', w.id)}
                    className={tileClass('l', w)}
                  >
                    <span className="min-w-0">{matchCzLabel(w.cz)}</span>
                    {done.includes(w.id) && <Check size={18} className="shrink-0 text-emerald-700 dark:text-emerald-300" />}
                  </button>
                ))}
              </div>
              <div className="flex flex-col gap-2.5 sm:gap-3.5 min-w-0">
                <p className="text-xs font-extrabold text-slate-500 dark:text-slate-400">{LNG.name}</p>
                {round.right.map((id) => {
                  const w = byId.get(id)!;
                  return (
                    <button
                      key={id}
                      type="button"
                      data-match-side="r"
                      data-match-id={id}
                      disabled={done.includes(id)}
                      aria-pressed={selR === id}
                      onClick={() => pick('r', id)}
                      className={tileClass('r', w)}
                    >
                      <span className="min-w-0">{w.de}</span>
                      {done.includes(id) && <Check size={18} className="shrink-0 text-emerald-700 dark:text-emerald-300" />}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400">
              <span data-match-errors className="text-rose-700 dark:text-rose-300 font-extrabold">
                Chyby: {errors}
              </span>
              <span>Za každou dvojici bez chyby +1 XP</span>
            </div>
          </>
        ) : (
          <div data-match-result className="mt-6 sm:mt-10 flex flex-col gap-4 sm:gap-5 flex-1">
            <div className="text-center">
              <div className="mx-auto w-20 h-20 rounded-full bg-emerald-500 border-b-[6px] border-emerald-700 flex items-center justify-center text-white">
                <Check size={40} />
              </div>
              <h2 className="mt-3 text-2xl sm:text-3xl font-black text-slate-800 dark:text-white">
                {result.errors === 0 ? 'Bez chyby, paráda!' : 'Hotovo!'}
              </h2>
              <p className="mt-1 text-sm sm:text-base font-semibold text-slate-500 dark:text-slate-400">
                Spojil(a) jsi {result.pairs} dvojic ({LNG.name.toLowerCase()}).
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
              {(
                [
                  ['Čas', fmtMatchTime(result.secs), 'text-slate-800 dark:text-white'],
                  ['Chyby', String(result.errors), 'text-rose-700 dark:text-rose-300'],
                  ['XP', `+${result.cleanIds.length}`, 'text-sky-700 dark:text-sky-300']
                ] as [string, string, string][]
              ).map(([label, value, color]) => (
                <div key={label} className="p-3 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 text-center">
                  <p className="text-xs font-extrabold text-slate-500 dark:text-slate-400">{label}</p>
                  <p className={`text-2xl sm:text-3xl font-black ${color}`}>{value}</p>
                </div>
              ))}
            </div>
            {confused.length > 0 && (
              <section className="p-4 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 space-y-2.5">
                <h3 className="text-base font-black text-slate-800 dark:text-white">Tohle si zopakuj</h3>
                {confused.map((w) => (
                  <div key={w.id} className="px-3 py-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border-2 border-rose-200 dark:border-rose-800 flex items-center justify-between gap-3 text-sm sm:text-base font-extrabold text-slate-800 dark:text-white">
                    <span className="min-w-0">{matchCzLabel(w.cz)}</span>
                    <span className="min-w-0 text-right">{w.de}</span>
                  </div>
                ))}
                <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
                  {canReview ? 'Tato slovíčka si zapíšeme mezi problémová slova v Trezoru.' : 'Po registraci se ti spletená slovíčka uloží k opakování.'}
                </p>
              </section>
            )}
            <div className="px-4 py-3 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-300 dark:border-amber-800 flex items-center justify-between gap-3">
              <p className="text-sm font-extrabold text-slate-800 dark:text-white">
                {result.newBest && result.prevBest !== undefined ? 'Nový rekord!' : `Tvůj nejlepší čas (${result.pairs} dvojic)`}
              </p>
              <p className="text-lg font-black text-slate-800 dark:text-white tabular-nums">{fmtMatchTime(bestNow ?? result.secs)}</p>
            </div>
            <div className="mt-auto pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={nextRound}
                className="flex-1 min-h-[52px] rounded-2xl bg-amber-400 hover:bg-amber-300 border-b-4 border-amber-600 text-slate-900 text-base sm:text-lg font-black cursor-pointer active:translate-y-0.5 active:border-b-2"
              >
                Další kolo
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 min-h-[52px] rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 border-b-4 text-slate-800 dark:text-white text-base font-extrabold cursor-pointer"
              >
                Zpět do Trezoru
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Karta hry v Trezoru: odkud slovíčka a kolik dvojic */
function WordMatchCard({
  counts,
  levels,
  onStart
}: {
  /** Kolik slovíček je k dispozici pro „moje“ a „k opakování“ */
  counts: { mine: number; review: number; level: Record<string, number> };
  levels: CefrLevel[];
  onStart: (source: MatchSource, level: CefrLevel, pairs: number) => void;
}) {
  const [source, setSource] = useState<MatchSource>(counts.mine >= MATCH_MIN ? 'mine' : 'level');
  const [level, setLevel] = useState<CefrLevel>(levels[0] || 'A1');
  const [pairs, setPairs] = useState(6);
  const avail = source === 'mine' ? counts.mine : source === 'review' ? counts.review : counts.level[level] || 0;
  const canPlay = avail >= MATCH_MIN;
  const pill = (on: boolean, disabled = false) =>
    `px-4 py-2.5 rounded-2xl border-2 border-b-4 text-sm font-extrabold transition-colors ${
      on
        ? 'bg-sky-50 dark:bg-sky-950 border-sky-600 dark:border-sky-400 text-slate-800 dark:text-white'
        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
    } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`;
  const sources: [MatchSource, string, number][] = [
    ['mine', `Moje slovíčka (${counts.mine})`, counts.mine],
    ['level', 'Celá úroveň', counts.level[level] || 0],
    ['review', `K opakování (${counts.review})`, counts.review]
  ];
  return (
    <section data-match-card aria-labelledby="match-title" className="w-full min-w-0 bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-5 sm:p-7 space-y-4">
      <div className="flex items-start gap-4">
        <div className="hidden sm:flex flex-col gap-1.5 pt-1" aria-hidden="true">
          <div className="flex gap-1.5">
            <span className="w-10 h-5 rounded-lg bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600" />
            <span className="w-10 h-5 rounded-lg bg-sky-50 dark:bg-sky-950 border-2 border-sky-300 dark:border-sky-700" />
          </div>
          <div className="flex gap-1.5">
            <span className="w-10 h-5 rounded-lg bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-600" />
            <span className="w-10 h-5 rounded-lg bg-rose-50 dark:bg-rose-950 border-2 border-rose-300 dark:border-rose-700" />
          </div>
        </div>
        <div className="min-w-0">
          <h2 id="match-title" className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
            Spoj dvojice
          </h2>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
            Rychlá hra na slovíčka: spoj české slovo s překladem, kdykoli a bez soupeře. Za každou dvojici bez chyby +1 XP.
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-extrabold text-slate-500 dark:text-slate-400">Která slovíčka</p>
        <div role="group" aria-label="Která slovíčka" className="flex flex-wrap gap-2">
          {sources.map(([id, label, n]) => (
            <button key={id} type="button" aria-pressed={source === id} disabled={id !== 'level' && n < MATCH_MIN} onClick={() => setSource(id)} className={pill(source === id, id !== 'level' && n < MATCH_MIN)}>
              {label}
            </button>
          ))}
        </div>
        {source === 'level' && (
          <div role="group" aria-label="Úroveň" className="flex flex-wrap gap-2 pt-1">
            {levels.map((l) => (
              <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} className={`w-14 h-11 rounded-2xl border-2 border-b-4 text-sm font-black cursor-pointer ${level === l ? 'bg-sky-50 dark:bg-sky-950 border-sky-600 dark:border-sky-400 text-slate-800 dark:text-white' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'}`}>
                {l}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-extrabold text-slate-500 dark:text-slate-400">Dvojic v kole</p>
          <div role="group" aria-label="Dvojic v kole" className="flex gap-2">
            {MATCH_PAIR_OPTIONS.map((n) => (
              <button key={n} type="button" aria-pressed={pairs === n} onClick={() => setPairs(n)} className={`w-14 h-11 rounded-2xl border-2 border-b-4 text-base font-black cursor-pointer ${pairs === n ? 'bg-sky-50 dark:bg-sky-950 border-sky-600 dark:border-sky-400 text-slate-800 dark:text-white' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'}`}>
                {n}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-1.5">
          <button
            type="button"
            disabled={!canPlay}
            onClick={() => onStart(source, level, Math.min(pairs, avail))}
            className="px-8 py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed border-b-4 border-amber-600 text-slate-900 text-base sm:text-lg font-black cursor-pointer active:translate-y-0.5 active:border-b-2"
          >
            Hrát
          </button>
          {!canPlay ? (
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Potřebuješ aspoň {MATCH_MIN} slovíčka.</p>
          ) : avail < pairs ? (
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Máš jen {avail} {avail < 5 ? 'slovíčka' : 'slovíček'}, kolo bude kratší.</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
