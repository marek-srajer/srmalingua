// ============================================================================
// KVÍZY PRO TŘÍDY (jako Kahoot) A UČITELSKÝ ÚČET
// Učitelské funkce má role Učitel a Admin; hrát může kdokoli s kódem
// (přes odkaz srma.cz/?kviz=KÓD).
// ============================================================================
const canTeach = (u?: { role?: string } | null) => !!u && (u.role === 'Admin' || u.role === 'Učitel');

/** Kód z odkazu ?kviz=123456 (přečte se jednou při načtení) */
const QUIZ_LINK_CODE: string = (() => {
  try {
    const c = (new URLSearchParams(window.location.search).get('kviz') || '').replace(/\D/g, '');
    return c.length === 6 ? c : '';
  } catch {
    return '';
  }
})();

/** Výsledek kvízu hráče bez účtu – po registraci nabídneme přeskočit lekce (jen v paměti stránky) */
let quizBonus: { course: string; level: CefrLevel; correct: number; count: number } | null = null;

interface QuizQ {
  p: string;
  o: string[];
  c: number;
  t: number;
  s?: string;
  k?: 'pic'; // obrázková otázka (kvíz pro malé): p = anglické slovo, o = id obrázků
}
interface QuizItem {
  id: number;
  title: string;
  course: string;
  level: CefrLevel;
  questions: QuizQ[];
  updatedAt: string;
}
interface QuizGameRow {
  id: number;
  quizId: number;
  code: string;
  mode: 'self' | 'live';
  status: 'lobby' | 'running' | 'open' | 'done';
  title: string;
  course: string;
  createdAt: string;
  closesAt: string;
  players: number;
}
interface QuizBoardRow {
  rank: number;
  id: number;
  nick: string;
  score: number;
  correct: number;
  answered: number;
  finished: boolean;
  online?: boolean;
}

const QUIZ_COLORS = [
  { bg: 'bg-rose-500 border-rose-700 text-white', mark: '▲' },
  { bg: 'bg-sky-500 border-sky-700 text-white', mark: '◆' },
  { bg: 'bg-amber-400 border-amber-600 text-slate-900', mark: '●' },
  { bg: 'bg-emerald-500 border-emerald-700 text-white', mark: '■' }
];
const quizFlag = (course: string) => COURSES[course]?.flag || '';
const fmtCzDateTime = (d: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(d || '');
  return m ? `${parseInt(m[3], 10)}. ${parseInt(m[2], 10)}. ${m[4]}:${m[5]}` : d;
};
const errText = (e: unknown, fallback: string) => (e instanceof Error ? e.message : fallback);
const QUIZ_CARD = 'bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4';
const QUIZ_PANEL = `${QUIZ_CARD} border-b-slate-300 dark:border-b-slate-950 p-5 space-y-3`;
const QUIZ_BTN_GREY = 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-black text-sm border-2 border-slate-200 dark:border-slate-700 border-b-4 cursor-pointer';
const QUIZ_BTN_GREEN = 'bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white font-black border-b-4 border-emerald-700 cursor-pointer';
const quizChip = (on: boolean) =>
  `px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer border-2 ${
    on ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
  }`;
const QUIZ_EMPTY_Q: QuizQ = { p: '', o: ['', '', '', ''], c: 0, t: 20 };
const QUIZ_RESULT_HEAD = ['Pořadí', 'Hráč', 'Správně', 'Body', 'Stav'];

/** Hotový kvíz z lekce: slovíčka z rozsahu lekce + věty z lekce */
function lessonQuiz(lesson: LessonNode, vocab: VocabWord[]): QuizQ[] {
  const [a, b] = lesson.vocabRankRange || [0, 0];
  const usable = vocab.filter((w) => w.cz && w.de);
  const words = shuffleWith(usable.filter((w) => w.rank >= a && w.rank <= b), Math.random).slice(0, 6);
  const out: QuizQ[] = words.map((w) => {
    const pool = usable.filter((x) => x.level === w.level);
    const q = makeVocabQuestion(w, pool.length >= 4 ? pool : usable, Math.random);
    return {
      p: q.dir === 'de2cz' ? `Co znamená „${w.de}“?` : `Jak se řekne ${LNG.adv} „${w.cz}“?`,
      o: q.options,
      c: q.options.indexOf(q.correct),
      t: 20,
      s: w.de
    };
  });
  const sentences = lesson.exercises.filter((e) => e.czechPrompt && e.correctGerman && e.correctGerman.length > 1);
  const picked = shuffleWith(sentences, Math.random).slice(0, Math.max(0, 10 - out.length));
  for (const ex of picked) {
    const right = ex.correctGerman.join(' ');
    const others = shuffleWith(
      sentences.filter((e) => e.id !== ex.id).map((e) => e.correctGerman.join(' ')).filter((t) => t !== right),
      Math.random
    );
    const opts = Array.from(new Set([right, ...others])).slice(0, 4);
    if (opts.length < 2) continue;
    const o = shuffleWith(opts, Math.random);
    out.push({ p: `Jak se řekne ${LNG.adv}: „${ex.czechPrompt}“`, o, c: o.indexOf(right), t: 30, s: right });
  }
  return out;
}

// ----------------------------------------------------------------------------
// Karta „Máš kód?“ (úvodní stránka a Komunita)
// ----------------------------------------------------------------------------
const QUIZ_CODE_MISSING = 'Kvíz s tímto kódem neexistuje nebo už skončil.';

/** Jedno okénko na kódy: 6 číslic = kvíz (když neexistuje, zkusí dětskou třídu), kód s písmenem = dětská třída (host) */
async function resolveJoinCode(code: string, onQuiz: (code: string) => void, onKidGuest: (g: { code: string; topicId: string | null }) => void, adult = false): Promise<string | void> {
  const kidGuest = async () => {
    const r = await srmaApi<{ topicId: string | null }>(`classes.php?action=kid_guest&code=${encodeURIComponent(code)}`);
    onKidGuest({ code, topicId: r.topicId || null });
  };
  try {
    if (!/^\d+$/.test(code)) return await kidGuest();
    try {
      await srmaApi(`quiz.php?action=join&code=${encodeURIComponent(code)}`);
    } catch (e) {
      if ((e as { status?: number }).status !== 404) throw e;
      try {
        await kidGuest();
      } catch (e2) {
        if ((e2 as { status?: number }).status === 404) return QUIZ_CODE_MISSING;
        throw e2;
      }
      return;
    }
    onQuiz(code);
  } catch (e) {
    const msg = (e as Error).message;
    // přihlášený dospělý mohl zadat kód školní třídy (ta je dole v části Třída)
    return adult && !/^\d+$/.test(code) && (e as { status?: number }).status === 404 ? `${msg} Kód školní třídy pro dospělé zadej níže v části Třída.` : msg;
  }
}

function QuizCodeCard({ onJoin, initialCode = '' }: { onJoin: (code: string) => void | Promise<string | void>; initialCode?: string }) {
  const [code, setCode] = useState(initialCode);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const clean = code.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  const ok = clean.length === 6;
  return (
    <form
      className="w-full mb-4 p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 border-b-4"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!ok || busy) return;
        setBusy(true);
        setErr('');
        const r = await onJoin(clean);
        setBusy(false);
        if (typeof r === 'string') setErr(r);
      }}
    >
      <label htmlFor="quiz-code" className="block text-base font-black text-slate-800 dark:text-white mb-1">
        Máš kód od učitele?
      </label>
      <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-3">Zadej ho a hraj kvíz nebo dětskou třídu hned, i bez účtu.</p>
      <div className="flex gap-2">
        <input
          id="quiz-code"
          autoComplete="off"
          autoCapitalize="characters"
          maxLength={7}
          value={code}
          onChange={(e) => {
            setCode(e.target.value.replace(/[^A-Za-z0-9 ]/g, '').toUpperCase());
            setErr('');
          }}
          placeholder="123456"
          className="flex-1 min-w-0 px-3 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-black text-xl text-center tracking-widest text-slate-800 dark:text-white focus:outline-none focus:border-slate-500"
        />
        <button
          type="submit"
          disabled={!ok || busy}
          className="px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 dark:bg-white dark:hover:bg-slate-200 disabled:opacity-40 text-white dark:text-slate-900 text-sm font-black border-b-4 border-slate-950 dark:border-slate-300 cursor-pointer"
        >
          Hrát
        </button>
      </div>
      {err && (
        <p role="alert" data-quiz-code-error="" className="mt-3 text-sm font-bold text-rose-700 dark:text-rose-300">
          {err}
        </p>
      )}
    </form>
  );
}

// ----------------------------------------------------------------------------
// Hráč: vstup, otázky a výsledky (na doma i živě)
// ----------------------------------------------------------------------------
interface QuizPlayState {
  gameId?: number;
  mode: 'self' | 'live';
  status: string;
  title: string;
  course: string;
  level: CefrLevel;
  count: number;
  me: { nick: string; score: number; correct: number; answered: number; finished: boolean };
  questions?: { p: string; o: string[]; t: number; s: string; k?: 'pic' }[];
  answers?: Record<string, { choice: number; ok: boolean; points: number; correct: number }>;
  phase?: 'lobby' | 'question' | 'reveal' | 'done';
  leftMs?: number;
  q?: number;
  question?: { p: string; o: string[]; t: number; s: string; k?: 'pic' };
  myAnswer?: { choice: number; ok?: boolean; points?: number; correct?: number } | null;
  correct?: number;
  rank?: number;
  players?: number;
  board?: QuizBoardRow[];
}

function QuizAnswerGrid({
  options,
  onPick,
  picked,
  correct,
  disabled,
  pics
}: {
  options: string[];
  pics?: boolean;
  onPick: (i: number) => void;
  picked: number | null;
  correct: number | null;
  disabled: boolean;
}) {
  return (
    <div className={`grid ${pics ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'} gap-3`}>
      {options.map((o, i) => {
        const c = QUIZ_COLORS[i % 4];
        const dim = correct !== null ? i !== correct : picked !== null && i !== picked;
        if (pics)
          return (
            <button
              key={i}
              type="button"
              disabled={disabled}
              onClick={() => onPick(i)}
              aria-label={o}
              className={`p-3 rounded-2xl border-b-4 transition-all flex items-center justify-center relative ${c.bg} ${dim ? 'opacity-40' : ''} ${disabled ? '' : 'cursor-pointer hover:brightness-105'}`}
            >
              <KidQuizPic id={o} />
              {correct === i && <span className="absolute top-2 right-3 text-2xl font-black">✓</span>}
            </button>
          );
        return (
          <button
            key={i}
            type="button"
            disabled={disabled}
            onClick={() => onPick(i)}
            className={`px-4 py-5 rounded-2xl border-b-4 font-black text-left break-words transition-all flex items-center gap-3 ${c.bg} ${
              dim ? 'opacity-40' : ''
            } ${disabled ? '' : 'cursor-pointer hover:brightness-105'}`}
          >
            <span className="text-lg" aria-hidden="true">
              {c.mark}
            </span>
            <span>{o}</span>
            {correct === i && <span className="ml-auto">✓</span>}
          </button>
        );
      })}
    </div>
  );
}

function QuizBoard({ board, meNick }: { board: QuizBoardRow[]; meNick?: string }) {
  return (
    <div className={`${QUIZ_CARD} p-4 space-y-1.5`}>
      {board.map((b) => (
        <div
          key={b.id}
          className={`flex justify-between gap-2 text-sm font-extrabold px-2 py-1 rounded-xl ${
            b.nick === meNick ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200' : 'text-slate-700 dark:text-slate-200'
          }`}
        >
          <span className="truncate">
            {b.rank === 1 ? '🥇' : b.rank === 2 ? '🥈' : b.rank === 3 ? '🥉' : `${b.rank}.`} {b.nick}
          </span>
          <span>{b.score.toLocaleString('cs-CZ')}</span>
        </div>
      ))}
    </div>
  );
}

function QuizPlayModal({
  code,
  currentUser,
  onClose,
  onRegister,
  kidDone
}: {
  code: string;
  currentUser: UserAccount | null;
  onClose: () => void;
  onRegister?: () => void;
  /** Dětský režim: bez přezdívky, po dohrání vrátí hvězdičky za hru (jen jednou za hru) */
  kidDone?: (gameId: number, correct: number, total: number) => number | null;
}) {
  const guest = !currentUser || normalizeRole(currentUser.role) === 'Host';
  const [info, setInfo] = useState<{ title: string; course: string; level: CefrLevel; count: number; mode: string; status: string; teacher: string } | null>(null);
  const [err, setErr] = useState('');
  const [nick, setNick] = useState('');
  const [token, setToken] = useState('');
  const [st, setSt] = useState<QuizPlayState | null>(null);
  const [busy, setBusy] = useState(false);
  const [kidStars, setKidStars] = useState<number | null>(null);
  const [kidRepeat, setKidRepeat] = useState(false);
  // na doma: aktuální otázka a odpočet
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [selfClosed, setSelfClosed] = useState(false); // kvíz na doma mezitím skončil
  const [reveal, setReveal] = useState<{ correct: number; points: number } | null>(null);
  const [left, setLeft] = useState(0);
  const qStart = React.useRef(0);

  useEffect(() => {
    srmaApi<{ ok: boolean; game: any }>(`quiz.php?action=join&code=${code}`)
      .then((r) => setInfo(r.game))
      .catch((e) => setErr(errText(e, 'Kvíz se nepodařilo načíst.')));
  }, [code]);

  const load = (t = token) =>
    srmaApi<QuizPlayState & { ok: boolean }>(`quiz.php?action=play&token=${t}`)
      .then((r) => {
        setSt(r);
        return r;
      })
      .catch((e) => {
        setErr(errText(e, 'Spojení se serverem se nepodařilo.'));
        return null;
      });

  const entering = React.useRef(false);
  const enter = async () => {
    // dvojklik nesmí založit dva hráče
    if (entering.current) return;
    entering.current = true;
    setBusy(true);
    setErr('');
    try {
      const r = await srmaApi<{ ok: boolean; token: string; nick: string }>('quiz.php?action=enter', { code, nick: nick.trim() });
      setToken(r.token);
      const s = await load(r.token);
      if (s && s.mode === 'self' && s.answers) {
        const done = Object.keys(s.answers).length;
        setIdx(done);
        qStart.current = Date.now();
      }
    } catch (e) {
      setErr(kidDone && (e as { status?: number }).status === 403 ? 'Tenhle kvíz je pro dospělé.' : errText(e, 'Do kvízu se nepodařilo vstoupit.'));
      if (kidDone) setInfo(null);
    } finally {
      entering.current = false;
      setBusy(false);
    }
  };

  useEffect(() => {
    if (kidDone && info && !token) enter();
  }, [info]);

  // živě: ptáme se serveru každou vteřinu
  const live = st?.mode === 'live';
  const liveOver = live && st?.phase === 'done';
  useEffect(() => {
    if (!token || !live || liveOver) return;
    const t = window.setInterval(() => load(), 1000);
    return () => window.clearInterval(t);
  }, [token, live, liveOver]);
  const liveQ = live ? st?.q : undefined;
  useEffect(() => {
    setPicked(null);
  }, [liveQ]);

  // na doma: odpočet aktuální otázky
  const selfQ = st && st.mode === 'self' && st.questions && !st.me.finished ? st.questions[idx] : undefined;
  useEffect(() => {
    if (!selfQ || reveal || picked !== null) return;
    qStart.current = Date.now();
    setLeft(selfQ.t);
    const t = window.setInterval(() => {
      const l = Math.max(0, selfQ.t - Math.floor((Date.now() - qStart.current) / 1000));
      setLeft(l);
      if (l <= 0) {
        window.clearInterval(t);
        answerSelf(-1);
      }
    }, 250);
    return () => window.clearInterval(t);
  }, [idx, Boolean(selfQ), Boolean(reveal), picked !== null]);

  useEffect(() => {
    if (st && st.mode === 'self' && !st.me.finished && st.questions && idx >= st.questions.length && token) {
      srmaApi('quiz.php?action=finish', { token })
        .catch(() => undefined)
        .then(() => load());
    }
  }, [idx, st?.me.finished, token]);

  const answerSelf = async (choice: number) => {
    if (!st || !selfQ || picked !== null) return;
    setPicked(choice);
    try {
      const r = await srmaApi<{ ok: boolean; correct: number; points: number }>('quiz.php?action=answer', {
        token,
        q: idx,
        choice,
        ms: Date.now() - qStart.current
      });
      setReveal({ correct: r.correct, points: r.points });
    } catch (e) {
      // 409: otázka už je zodpovězená (druhá záložka) nebo kvíz skončil – jinak by se otázka donekonečna opakovala
      if ((e as { status?: number }).status === 409) {
        const s = await load();
        const n = s?.answers ? Object.keys(s.answers).length : idx;
        if (n > idx) {
          setPicked(null);
          setIdx(n);
        } else setSelfClosed(true);
        return;
      }
      setPicked(null); // odpověď neodešla: hráč může odpovědět znovu
      setErr(errText(e, 'Odpověď se nepodařilo odeslat.'));
    }
  };
  const nextSelf = () => {
    setReveal(null);
    setPicked(null);
    setIdx(idx + 1); // za poslední otázkou kvíz ukončí efekt výše
  };

  const answerLive = async (choice: number) => {
    if (!st || st.q === undefined || picked !== null) return;
    setPicked(choice);
    try {
      await srmaApi('quiz.php?action=answer', { token, q: st.q, choice });
      load();
    } catch (e) {
      setPicked(null); // jinak by svítilo „Odpověď odeslána“
      setErr(errText(e, 'Odpověď se nepodařilo odeslat.'));
    }
  };

  const speakBtn = (text?: string) =>
    text && st ? (
      <button type="button" onClick={() => speakGerman(text, false, COURSES[st.course]?.speech || COURSE_LANG)} className="shrink-0 p-2.5 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 cursor-pointer" aria-label="Přehrát výslovnost">
        <Volume2 size={20} />
      </button>
    ) : null;

  const finished = st && ((st.mode === 'self' && (st.me.finished || st.status === 'done' || selfClosed)) || (st.mode === 'live' && st.phase === 'done'));
  useEffect(() => {
    if (finished && guest && st) quizBonus = { course: st.course, level: st.level, correct: st.me.correct, count: st.count };
  }, [finished]);
  useEffect(() => {
    if (finished && kidDone && st) {
      const r = kidDone(st.gameId || 0, st.me.correct, st.count); // null = hra už byla odměněna
      setKidRepeat(r === null);
      setKidStars(r ?? kidQuizStars(st.me.correct, st.count));
    }
  }, [finished]);

  const btnGreen = `w-full py-3.5 rounded-2xl text-center ${QUIZ_BTN_GREEN}`;
  const btnGrey = `w-full py-3 rounded-2xl text-center ${QUIZ_BTN_GREY}`;
  const close = async () => {
    if (st && !finished && st.me.answered > 0 && !(await srmaConfirm('Opustit kvíz? Odpovědi, které už máš, zůstanou započítané.'))) return;
    onClose();
  };

  let body: React.ReactNode = <p className="text-center font-bold text-slate-500 dark:text-slate-400 py-6">Načítám kvíz…</p>;
  if (err && !info) {
    body = (
      <div className="text-center space-y-3 py-4">
        <div className="text-5xl">🤔</div>
        <p className="font-black text-slate-800 dark:text-white">{err}</p>
        <button type="button" onClick={onClose} className={btnGrey}>
          Zavřít
        </button>
      </div>
    );
  } else if (kidDone && !token) {
    body = <p className="text-center font-bold text-slate-500 py-6">Načítám kvíz…</p>;
  } else if (info && !token) {
    body = (
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          enter();
        }}
      >
        <div className="text-center">
          <div className="text-5xl mb-2">{quizFlag(info.course)}</div>
          <h3 className="text-xl font-black text-slate-800 dark:text-white">{info.title}</h3>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            {info.count} otázek · {info.level} · {info.teacher} · {info.mode === 'live' ? 'živě ve třídě' : 'každý svým tempem'}
          </p>
        </div>
        {guest ? (
          <>
            <div>
              <label htmlFor="quiz-nick" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Tvoje přezdívka
              </label>
              <input
                id="quiz-nick"
                value={nick}
                maxLength={20}
                autoComplete="off"
                onChange={(e) => setNick(e.target.value)}
                placeholder="Třeba Lucka"
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-bold text-slate-800 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
              />
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1">Nepiš celé jméno – stačí přezdívka, kterou pozná učitel.</p>
            </div>
            <div className="p-3 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border-2 border-amber-200 dark:border-amber-800">
              <p className="text-sm font-black text-amber-800 dark:text-amber-200">⚠️ Nejsi přihlášený</p>
              <p className="text-xs font-bold text-amber-800 dark:text-amber-200 mt-1">
                Můžeš hrát i tak, ale body se ti neuloží do účtu. Po kvízu si můžeš účet založit jedním klikem.
              </p>
            </div>
          </>
        ) : (
          <p className="text-sm font-extrabold text-slate-600 dark:text-slate-300 text-center">Hraješ jako {currentUser?.username}.</p>
        )}
        {err && <p className="text-sm font-bold text-rose-600 text-center">{err}</p>}
        <button type="submit" disabled={busy || (guest && nick.trim().length < 2)} className={btnGreen}>
          {guest ? 'Hrát jako host' : 'Hrát'}
        </button>
        {guest && onRegister && (
          <button type="button" onClick={onRegister} className={btnGrey}>
            Přihlásit se nebo založit účet
          </button>
        )}
      </form>
    );
  } else if (st && finished && kidDone) {
    body = (
      <div className="space-y-4 text-center" data-kid-quiz-end="" data-stars={kidStars ?? 0}>
        <p className="text-2xl font-black text-slate-800 dark:text-white">{st.me.correct} z {st.count} správně</p>
        <div className="kid-bigstars" aria-label={`${kidStars ?? 0} ze 3 hvězdiček`}>
          {[1, 2, 3].map((n) => <span key={n}><KidSvg html={n <= (kidStars ?? 0) ? KID_STAR_SVG : KID_STAR_OFF_SVG} /></span>)}
        </div>
        {kidRepeat ? <p className="text-sm font-bold text-slate-500">Tenhle kvíz už máš splněný.</p> : kidStars === 0 && <p className="text-sm font-bold text-slate-500">Tentokrát bez hvězdičky, zkus to příště.</p>}
        <button type="button" onClick={onClose} className={btnGreen}>Zpátky domů</button>
      </div>
    );
  } else if (st && finished) {
    const ratio = st.count ? st.me.correct / st.count : 0;
    body = (
      <div className="space-y-4">
        <div className="text-center">
          <div className="text-6xl">{st.rank === 1 ? '🏆' : st.rank && st.rank <= 3 ? '🎉' : '💪'}</div>
          <h3 className="text-2xl font-black text-slate-800 dark:text-white">{st.rank ? `${st.rank}. místo` : 'Hotovo!'}</h3>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            {st.me.correct} z {st.count} správně · {st.me.score.toLocaleString('cs-CZ')} bodů{st.players ? ` · hráčů: ${st.players}` : ''}
          </p>
        </div>
        {st.board && st.board.length > 0 && <QuizBoard board={st.board} meNick={st.me.nick} />}
        {st.mode === 'self' && <p className="text-xs font-bold text-center text-slate-500 dark:text-slate-400">Pořadí se ještě může změnit, dokud hrají ostatní.</p>}
        {guest && onRegister ? (
          <>
            <div className="p-4 rounded-3xl bg-emerald-50 dark:bg-emerald-950/60 border-2 border-emerald-200 dark:border-emerald-800">
              <p className="text-sm font-black text-emerald-800 dark:text-emerald-200">
                {ratio >= 0.8 ? `🎉 Úroveň ${st.level} už zvládáš!` : '📚 Chceš se zlepšit?'}
              </p>
              <p className="text-xs font-bold text-emerald-800 dark:text-emerald-200 mt-1">
                {ratio >= 0.8
                  ? `Založ si účet zdarma a po registraci ti nabídneme přeskočit lekce ${st.level}, které už umíš.`
                  : 'Založ si účet zdarma – SrmaLingua tě naučí slovíčka i skládání vět bez psaní.'}
              </p>
            </div>
            <button type="button" onClick={onRegister} className={btnGreen}>
              Založit účet zdarma
            </button>
            <button type="button" onClick={onClose} className={btnGrey}>
              Teď ne
            </button>
          </>
        ) : (
          <button type="button" onClick={onClose} className={btnGreen}>
            Zavřít
          </button>
        )}
      </div>
    );
  } else if (st && st.mode === 'self' && selfQ) {
    body = (
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-3 rounded-full bg-emerald-500" style={{ width: `${(idx / st.count) * 100}%` }} />
          </div>
          <span className="text-xs font-black text-slate-500">
            {idx + 1}/{st.count}
          </span>
          <span className={`px-2.5 py-1 rounded-xl text-xs font-black border-2 ${left <= 5 ? 'bg-rose-50 dark:bg-rose-950 border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-300' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}`}>
            ⏱ {left} s
          </span>
        </div>
        <div className="flex items-center gap-3">
          {selfQ.k === 'pic' ? <div className="flex-1"><React.Fragment key={idx}><KidQuizWord word={selfQ.p} /></React.Fragment></div> : <p className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white break-words flex-1">{selfQ.p}</p>}
          {speakBtn(selfQ.s)}
        </div>
        <QuizAnswerGrid pics={selfQ.k === 'pic'} options={selfQ.o} picked={picked} correct={reveal ? reveal.correct : null} disabled={picked !== null} onPick={answerSelf} />
        {reveal && (
          <div className="flex items-center justify-between gap-3">
            <span className={`text-sm font-black ${reveal.points > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {reveal.points > 0 ? `Správně! +${reveal.points}` : picked === -1 ? 'Čas vypršel' : 'Tohle nebylo ono'}
            </span>
            <button type="button" onClick={nextSelf} className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white font-black text-sm rounded-2xl border-b-4 border-sky-700 cursor-pointer">
              {idx + 1 >= st.count ? 'Výsledky' : 'Další'}
            </button>
          </div>
        )}
      </div>
    );
  } else if (st && st.mode === 'live') {
    if (st.phase === 'lobby') {
      body = (
        <div className="text-center space-y-3 py-4">
          <div className="text-5xl animate-pulse">⏳</div>
          <p className="text-lg font-black text-slate-800 dark:text-white">Jsi ve hře jako {st.me.nick}!</p>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Počkej, až učitel spustí první otázku.</p>
        </div>
      );
    } else if (st.question) {
      const answered = st.myAnswer ? st.myAnswer.choice : picked;
      const isReveal = st.phase === 'reveal';
      body = (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-black text-slate-500 dark:text-slate-400">
            <span>
              Otázka {(st.q || 0) + 1}/{st.count}
            </span>
            <span>{isReveal ? 'Výsledek' : `⏱ ${Math.ceil((st.leftMs || 0) / 1000)} s`}</span>
          </div>
          <div className="flex items-center gap-3">
            {st.question.k === 'pic' ? <div className="flex-1"><React.Fragment key={st.q}><KidQuizWord word={st.question.p} auto={false} /></React.Fragment></div> : <p className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white break-words flex-1">{st.question.p}</p>}
            {speakBtn(st.question.s)}
          </div>
          <QuizAnswerGrid
            pics={st.question.k === 'pic'}
            options={st.question.o}
            picked={answered ?? null}
            correct={isReveal && st.correct !== undefined ? st.correct : null}
            disabled={isReveal || answered !== null}
            onPick={answerLive}
          />
          {!isReveal && answered !== null && <p className="text-center text-sm font-black text-slate-500 dark:text-slate-400">Odpověď odeslána ✓ Čekáme na ostatní…</p>}
          {isReveal && (
            <div className="space-y-3">
              <p className={`text-center text-lg font-black ${st.myAnswer?.ok ? 'text-emerald-600' : 'text-rose-600'}`}>
                {st.myAnswer ? (st.myAnswer.ok ? `Správně! +${st.myAnswer.points}` : 'Tentokrát ne') : 'Nestihl(a) jsi odpovědět'}
              </p>
              <p className="text-center text-xs font-bold text-slate-500 dark:text-slate-400">
                Jsi {st.rank}. z {st.players} · {st.me.score.toLocaleString('cs-CZ')} bodů
              </p>
            </div>
          )}
        </div>
      );
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 shadow-2xl overflow-hidden my-8">
        <div className="bg-violet-500 text-white p-5 flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-violet-100">🎮 Kvíz {code}</span>
            <h3 className="text-xl font-black leading-tight">{info ? `${quizFlag(info.course)} ${info.title}` : 'Kvíz'}</h3>
          </div>
          <button type="button" onClick={close} className="p-2 rounded-xl bg-white/20 hover:bg-white/30 cursor-pointer" aria-label="Zavřít">
            <X size={18} />
          </button>
        </div>
        <div className="p-5 sm:p-6 space-y-3">
          {body}
          {err && info && token && <p className="text-xs font-bold text-center text-rose-600">{err}</p>}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// Učitel: obrazovka na tabuli (živě) a výsledky (na doma)
// ----------------------------------------------------------------------------
interface QuizHostData {
  game: { id: number; code: string; mode: 'self' | 'live'; status: string; title: string; course: string; level: string; closesAt: string; questions: QuizQ[]; curQ: number };
  players: QuizBoardRow[];
  stats: Record<string, { answers: number; good: number; choices: Record<string, number> }>;
  phase?: 'lobby' | 'question' | 'reveal' | 'done';
  leftMs?: number;
}

function QuizHostScreen({ gameId, onClose, onChange }: { gameId: number; onClose: () => void; onChange?: () => void }) {
  const [d, setD] = useState<QuizHostData | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const load = () =>
    srmaApi<QuizHostData & { ok: boolean }>(`quiz.php?action=host&id=${gameId}`)
      .then((r) => {
        setD(r);
        setErr('');
      })
      .catch((e) => setErr(errText(e, 'Hru se nepodařilo načíst.')));
  const isLive = d?.game.mode === 'live';
  const over = d?.game.status === 'done';
  useEffect(() => {
    load();
    if (over) return;
    const t = window.setInterval(load, d && !isLive ? 5000 : 1000);
    return () => window.clearInterval(t);
  }, [gameId, over, isLive]);

  const act = async (action: string, confirmText?: string) => {
    if (confirmText && !(await srmaConfirm(confirmText))) return;
    setBusy(true);
    try {
      await srmaApi(`quiz.php?action=${action}`, { id: gameId });
      await load();
      onChange?.();
    } catch (e) {
      setErr(errText(e, 'Akce se nepovedla.'));
    } finally {
      setBusy(false);
    }
  };

  const del = async () => {
    if (!(await srmaConfirm(`Smazat hru „${d?.game.title}“ i s výsledky žáků? Nejde to vrátit.`))) return;
    setBusy(true);
    try {
      await srmaApi('quiz.php?action=delete_game', { id: gameId });
      onClose();
    } catch (e) {
      setErr(errText(e, 'Hru se nepodařilo smazat.'));
      setBusy(false);
    }
  };

  const link = d ? `${siteUrl()}/?kviz=${d.game.code}` : '';
  const g = d?.game;
  const q = g && g.curQ >= 0 ? g.questions[g.curQ] : null;
  const qStats = g && d ? d.stats[String(g.curQ)] : undefined;
  const online = d ? d.players.filter((p) => p.online).length : 0;
  const btnBig = 'px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white text-lg font-black border-b-4 border-emerald-700 cursor-pointer disabled:opacity-50';

  let body: React.ReactNode = <p className="text-center font-bold text-slate-500 py-10">{err || 'Načítám…'}</p>;
  if (d && g) {
    if (isLive && d.phase === 'lobby') {
      body = (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`${QUIZ_CARD} p-6 text-center`}>
            <p className="text-sm font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Jdi na srma.cz a zadej kód</p>
            <p className="font-black text-violet-600 dark:text-violet-300 my-4 text-6xl tracking-widest">{g.code}</p>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 break-all">nebo otevři {link}</p>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 mt-1">Účet není potřeba.</p>
          </div>
          <div className={`${QUIZ_CARD} p-6`}>
            <p className="text-sm font-black uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">👥 Připojeno: {d.players.length}</p>
            <div className="flex flex-wrap gap-1.5">
              {d.players.length === 0 && <p className="text-sm font-bold text-slate-400">Zatím nikdo…</p>}
              {d.players.map((p) => (
                <span key={p.id} className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 border-b-4 text-sm font-extrabold text-slate-700 dark:text-slate-200">
                  {p.nick}
                </span>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2 text-center">
            <button type="button" disabled={busy || d.players.length === 0} onClick={() => act('host_next')} className={btnBig}>
              ▶ Začít kvíz
            </button>
          </div>
        </div>
      );
    } else if (isLive && q && (d.phase === 'question' || d.phase === 'reveal')) {
      const reveal = d.phase === 'reveal';
      const total = Math.max(1, d.players.length);
      body = (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3 text-sm font-black text-slate-500 dark:text-slate-400">
            <span>
              Otázka {g.curQ + 1}/{g.questions.length}
            </span>
            <span>
              Odpovědí: {qStats?.answers || 0}/{d.players.length}
              {!reveal && ` · ⏱ ${Math.ceil((d.leftMs || 0) / 1000)} s`}
            </span>
          </div>
          {q.k === 'pic' ? <React.Fragment key={g.curQ}><KidQuizWord word={q.p} /></React.Fragment> : <p className="text-3xl sm:text-4xl font-black text-slate-800 dark:text-white text-center break-words">{q.p}</p>}
          <div className={`grid ${q.k === 'pic' ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'} gap-3`}>
            {q.o.map((o, i) => {
              const c = QUIZ_COLORS[i % 4];
              const n = qStats?.choices?.[String(i)] || 0;
              return (
                <div key={i} className={`px-5 py-5 rounded-2xl border-b-4 font-black text-xl flex items-center gap-3 ${c.bg} ${reveal && i !== q.c ? 'opacity-40' : ''}`}>
                  <span aria-hidden="true">{c.mark}</span>
                  {q.k === 'pic' ? <span className="flex-1 flex justify-center" aria-label={o}><KidQuizPic id={o} /></span> : <span className="flex-1 break-words">{o}</span>}
                  {reveal && (
                    <span className="text-base">
                      {i === q.c ? '✓ ' : ''}
                      {Math.round((n / total) * 100)} %
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          {reveal && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
              <QuizBoard board={d.players.slice(0, 5)} />
              <div className="text-center">
                <button type="button" disabled={busy} onClick={() => act('host_next')} className={btnBig}>
                  {g.curQ + 1 >= g.questions.length ? '🏁 Výsledky' : 'Další otázka ▶'}
                </button>
              </div>
            </div>
          )}
          {!reveal && (
            <div className="text-center">
              <button type="button" disabled={busy} onClick={() => act('host_next', 'Přeskočit na další otázku? Kdo ještě neodpověděl, nedostane body.')} className={`px-4 py-2 rounded-2xl ${QUIZ_BTN_GREY}`}>
                Přeskočit
              </button>
            </div>
          )}
        </div>
      );
    } else {
      // konec živé hry, nebo kvíz na doma (průběžné výsledky)
      body = (
        <div className="space-y-5">
          {!isLive && !over && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-violet-200 dark:border-violet-800 border-b-4 p-5 text-center space-y-1">
              <p className="text-sm font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Kód pro žáky (platí do {fmtCzDateTime(g.closesAt)})</p>
              <p className="font-black text-violet-600 dark:text-violet-300 text-5xl tracking-widest">{g.code}</p>
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400 break-all">{link}</p>
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(link).catch(() => undefined)}
                className="mt-2 px-4 py-2 rounded-2xl bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-black text-sm border-2 border-sky-200 dark:border-sky-800 cursor-pointer"
              >
                📋 Zkopírovat odkaz
              </button>
            </div>
          )}
          {over && <p className="text-center text-3xl font-black text-slate-800 dark:text-white">🏁 Výsledky</p>}
          {d.players.length === 0 ? (
            <p className="text-center font-bold text-slate-500 dark:text-slate-400">Zatím nikdo nehrál.</p>
          ) : (
            <div className={`${QUIZ_CARD} p-4 overflow-x-auto`}>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs font-black uppercase text-slate-500 dark:text-slate-400">
                    <th className="py-1 pr-2">#</th>
                    <th className="py-1 pr-2">Hráč</th>
                    <th className="py-1 pr-2">Správně</th>
                    <th className="py-1 pr-2">Body</th>
                    {!isLive && <th className="py-1">Stav</th>}
                  </tr>
                </thead>
                <tbody>
                  {d.players.map((p) => (
                    <tr key={p.id} className="border-t border-slate-100 dark:border-slate-800 font-extrabold text-slate-700 dark:text-slate-200">
                      <td className="py-1.5 pr-2">{p.rank}</td>
                      <td className="py-1.5 pr-2">{p.nick}</td>
                      <td className="py-1.5 pr-2">
                        {p.correct}/{g.questions.length}
                      </td>
                      <td className="py-1.5 pr-2">{p.score.toLocaleString('cs-CZ')}</td>
                      {!isLive && <td className="py-1.5 text-xs">{p.finished ? '✅ hotovo' : p.answered ? `rozehráno ${p.answered}/${g.questions.length}` : 'zatím nehrál(a)'}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {d.players.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2">
              <button type="button" onClick={() => quizExportCsv(g, d)} className="px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-black text-sm border-2 border-slate-200 dark:border-slate-700 border-b-4 cursor-pointer">
                ⬇️ Stáhnout výsledky (CSV)
              </button>
              <button type="button" onClick={() => quizPrint(g, d)} className="px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-black text-sm border-2 border-slate-200 dark:border-slate-700 border-b-4 cursor-pointer">
                🖨️ Vytisknout
              </button>
            </div>
          )}
          <div className={`${QUIZ_CARD} p-4 space-y-2`}>
            <p className="text-xs font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Úspěšnost otázek</p>
            {g.questions.map((qq, i) => {
              const s = d.stats[String(i)];
              const pct = s && s.answers ? Math.round((s.good / s.answers) * 100) : null;
              return (
                <div key={i} className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
                  <span className="w-6 text-slate-400">{i + 1}.</span>
                  <span className="flex-1 min-w-0 truncate">{qq.p}</span>
                  <span className={`font-black ${pct === null ? 'text-slate-400' : pct >= 70 ? 'text-emerald-600' : pct >= 40 ? 'text-amber-600' : 'text-rose-600'}`}>
                    {pct === null ? '–' : `${pct} %`}
                  </span>
                </div>
              );
            })}
          </div>
          {!over && (
            <div className="text-center">
              <button type="button" disabled={busy} onClick={() => act('close', 'Ukončit kvíz? Kód přestane platit a nikdo už nebude moct hrát.')} className="px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-300 font-black text-sm border-2 border-slate-200 dark:border-slate-700 border-b-4 cursor-pointer">
                Ukončit kvíz
              </button>
            </div>
          )}
          {over && (
            <div className="text-center">
              <button type="button" disabled={busy} onClick={del} className="px-4 py-2 rounded-2xl bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-300 font-black text-sm border-2 border-slate-200 dark:border-slate-700 border-b-4 cursor-pointer">
                🗑 Smazat výsledky
              </button>
            </div>
          )}
        </div>
      );
    }
  }

  return (
    <div className="fixed inset-0 bg-[#F7F9FC] dark:bg-slate-950 overflow-y-auto" style={{ zIndex: 70 }}>
      <div className="max-w-5xl mx-auto p-4 sm:p-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white tracking-tight min-w-0 truncate">
            Srma<span className="text-emerald-500">Lingua</span> <span className="text-slate-400">·</span> {g ? `${quizFlag(g.course)} ${g.title}` : 'Kvíz'}
          </h2>
          <div className="flex items-center gap-2 shrink-0">
            {isLive && !over && <span className="text-xs font-black text-slate-500 dark:text-slate-400">🟢 {online} online</span>}
            <button type="button" onClick={onClose} className="p-2.5 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer" aria-label="Zavřít">
              <X size={18} />
            </button>
          </div>
        </div>
        {body}
      </div>
    </div>
  );
}

/** Výsledky kvízu pro učitele: CSV (Excel) a tisk */
function quizResultRows(g: { questions: QuizQ[] }, d: { players: QuizBoardRow[] }) {
  return d.players.map((p) => [String(p.rank), p.nick, `${p.correct}/${g.questions.length}`, String(p.score), p.finished === false ? `${p.answered}/${g.questions.length}` : 'hotovo']);
}
function quizExportCsv(g: { title: string; code: string; questions: QuizQ[] }, d: { players: QuizBoardRow[] }) {
  // přezdívky píšou hráči: text začínající = + - @ by Excel spustil jako vzorec
  const esc = (v0: string) => {
    const v = /^[=+\-@\t\r]/.test(v0) ? `'${v0}` : v0;
    return /[";\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
  };
  const lines = [QUIZ_RESULT_HEAD, ...quizResultRows(g, d)].map((r) => r.map(esc).join(';'));
  const blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `kviz-${g.code}-${(g.title || 'vysledky').replace(/[^\p{L}\p{N}]+/gu, '-').slice(0, 40)}.csv`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 1000);
}
function quizPrint(g: { title: string; code: string; questions: QuizQ[] }, d: { players: QuizBoardRow[] }) {
  const h = (v: string) => v.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' } as Record<string, string>)[c]);
  const rows = quizResultRows(g, d)
    .map((r) => `<tr>${r.map((c) => `<td>${h(c)}</td>`).join('')}</tr>`)
    .join('');
  const w = window.open('', '_blank');
  if (!w) {
    srmaAlert('Tisk zablokoval prohlížeč. Povol prosím vyskakovací okna, nebo stáhni CSV.');
    return;
  }
  w.document.write(
    `<!doctype html><html lang="cs"><head><meta charset="utf-8"><title>${h(g.title)} – výsledky</title><style>body{font-family:Arial,sans-serif;padding:24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:6px 8px;text-align:left}</style></head><body><h1>${h(g.title)}</h1><p>Kód kvízu ${h(g.code)} · SrmaLingua</p><table><thead><tr>${QUIZ_RESULT_HEAD.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></body></html>`
  );
  w.document.close();
  w.focus();
  w.print();
}

// ----------------------------------------------------------------------------
// Učitel: editor kvízu
// ----------------------------------------------------------------------------
function QuizEditor({
  initial,
  vocabList,
  lessons,
  onSaved,
  onCancel
}: {
  initial: QuizItem | null;
  vocabList: VocabWord[];
  lessons: LessonNode[];
  onSaved: () => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initial?.title || '');
  const [course, setCourse] = useState(initial?.course || ACTIVE_COURSE);
  const [level, setLevel] = useState<CefrLevel>(initial?.level || 'A1');
  const [qs, setQs] = useState<QuizQ[]>(initial?.questions || [QUIZ_EMPTY_Q]);
  const [lessonId, setLessonId] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const setQ = (i: number, patch: Partial<QuizQ>) => setQs((prev) => prev.map((q, k) => (k === i ? { ...q, ...patch } : q)));
  const input = 'w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-bold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500';

  const addFromLesson = () => {
    const l = lessons.find((x) => x.id === lessonId);
    if (!l) return;
    const add = lessonQuiz(l, vocabList);
    setQs((prev) => [...prev.filter((q) => q.p.trim() !== ''), ...add].slice(0, 40));
    if (!title.trim()) setTitle(l.title.replace(/^\d+\.\s*/, ''));
    setLevel(l.level);
    setCourse(ACTIVE_COURSE);
    setMsg(`Přidáno ${add.length} otázek z lekce. Můžeš je upravit.`);
  };

  const save = async () => {
    setBusy(true);
    setMsg('');
    try {
      const questions = qs.map((q) => {
        const filled = q.o.map((o, i) => ({ o: o.trim(), i })).filter((x) => x.o !== '');
        return { ...q, o: filled.map((x) => x.o), c: Math.max(0, filled.findIndex((x) => x.i === q.c)) };
      });
      await srmaApi('quiz.php?action=save', { id: initial?.id, title, course, level, questions });
      onSaved();
    } catch (e) {
      setMsg(errText(e, 'Kvíz se nepodařilo uložit.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className={`${QUIZ_CARD} p-5 space-y-3`}>
        <label htmlFor="quiz-title" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Název kvízu
        </label>
        <input id="quiz-title" value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} placeholder="Rodina – slovíčka A1" className={input} />
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Jazyk kvízu">
          {Object.keys(COURSES).map((id) => (
            <button key={id} type="button" aria-pressed={course === id} onClick={() => setCourse(id)} className={quizChip(course === id)}>
              {COURSES[id].flag} {COURSES[id].name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Úroveň kvízu">
          {(['A1', 'A2', 'B1', 'B2', 'C1'] as CefrLevel[]).map((l) => (
            <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)} className={quizChip(level === l)}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-sky-50 dark:bg-sky-950/60 rounded-3xl border-2 border-sky-200 dark:border-sky-800 p-4 space-y-2">
        <label htmlFor="quiz-lesson" className="block text-sm font-black text-sky-800 dark:text-sky-200">
          ✨ Doplnit otázky ze slovíček a vět lekce ({LNG.name})
        </label>
        <div className="flex gap-2">
          <select id="quiz-lesson" value={lessonId} onChange={(e) => setLessonId(e.target.value)} className={`${input} flex-1 min-w-0`}>
            <option value="">Vyber lekci…</option>
            {lessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.level} · {l.title}
              </option>
            ))}
          </select>
          <button type="button" disabled={!lessonId} onClick={addFromLesson} className="px-4 py-2 rounded-2xl bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white font-black text-sm border-b-4 border-sky-700 cursor-pointer">
            Přidat
          </button>
        </div>
      </div>

      {qs.map((q, i) => (
        <div key={i} className={`${QUIZ_CARD} p-4 space-y-2`}>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-black uppercase text-slate-500 dark:text-slate-400">Otázka {i + 1}</p>
            <div className="flex items-center gap-2">
              <select value={q.t} onChange={(e) => setQ(i, { t: Number(e.target.value) })} aria-label="Čas na odpověď" className="px-2 py-1 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-black text-slate-600 dark:text-slate-300">
                {[10, 20, 30, 60].map((t) => (
                  <option key={t} value={t}>
                    {t} s
                  </option>
                ))}
              </select>
              <button type="button" onClick={() => setQs((prev) => prev.filter((_, k) => k !== i))} className="p-1.5 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 cursor-pointer" aria-label={`Smazat otázku ${i + 1}`}>
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          <input value={q.p} maxLength={200} onChange={(e) => setQ(i, { p: e.target.value })} placeholder="Zadání otázky" aria-label={`Zadání otázky ${i + 1}`} className={input} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((k) => (
              <label key={k} className={`flex items-center gap-2 px-2 py-1.5 rounded-2xl border-2 ${q.c === k ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60' : 'border-slate-200 dark:border-slate-700'}`}>
                <input type="radio" name={`quiz-c-${i}`} checked={q.c === k} onChange={() => setQ(i, { c: k })} aria-label={`Správná odpověď ${k + 1}`} />
                <input
                  value={q.o[k] || ''}
                  maxLength={100}
                  onChange={(e) => setQ(i, { o: [0, 1, 2, 3].map((x) => (x === k ? e.target.value : q.o[x] || '')) })}
                  placeholder={k < 2 ? `Odpověď ${k + 1}` : `Odpověď ${k + 1} (nepovinná)`}
                  className="flex-1 min-w-0 bg-transparent text-sm font-bold text-slate-800 dark:text-white focus:outline-none"
                />
              </label>
            ))}
          </div>
        </div>
      ))}
      {([['＋ Přidat vlastní otázku', QUIZ_EMPTY_Q], ['＋ Přidat otázku pravda / nepravda', { ...QUIZ_EMPTY_Q, o: ['Pravda', 'Nepravda', '', ''] }]] as [string, QuizQ][]).map(([label, q]) => (
        <button key={label} type="button" disabled={qs.length >= 40} onClick={() => setQs((prev) => [...prev, q])} className={`w-full py-3 rounded-2xl ${QUIZ_BTN_GREY}`}>
          {label}
        </button>
      ))}
      {msg && <p className="text-sm font-bold text-center text-slate-600 dark:text-slate-300">{msg}</p>}
      <div className="flex gap-2">
        <button type="button" onClick={onCancel} className={`flex-1 py-3 rounded-2xl ${QUIZ_BTN_GREY}`}>
          Zpět
        </button>
        <button type="button" disabled={busy} onClick={save} className={`flex-[2] py-3 rounded-2xl ${QUIZ_BTN_GREEN}`}>
          Uložit kvíz
        </button>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------------
// Učitelský profil (nová stránka v menu)
// ----------------------------------------------------------------------------
interface TeacherRequestRow {
  id: number;
  name: string;
  role: string;
  school: string;
  subjects: string;
  note: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

function TeacherRequestsAdmin() {
  const [rows, setRows] = useState<TeacherRequestRow[] | null>(null);
  const [err, setErr] = useState('');
  const load = () =>
    srmaApi<{ ok: boolean; requests: TeacherRequestRow[] }>('quiz.php?action=teacher_requests')
      .then((r) => setRows(Array.isArray(r.requests) ? r.requests : []))
      .catch((e) => setErr(errText(e, 'Žádosti se nepodařilo načíst.')));
  useEffect(() => {
    load();
  }, []);
  const decide = async (id: number, approve: boolean) => {
    try {
      await srmaApi('quiz.php?action=teacher_decide', { id, approve });
      load();
    } catch (e) {
      setErr(errText(e, 'Akce se nepovedla.'));
    }
  };
  if (err) return <p className="text-sm font-bold text-rose-600">{err}</p>;
  if (!rows) return <p className="text-sm font-bold text-slate-500">Načítám…</p>;
  if (rows.length === 0) return <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Zatím žádné žádosti.</p>;
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.id} className={`${QUIZ_CARD} p-4 space-y-1`}>
          <p className="font-black text-slate-800 dark:text-white">
            {r.name} <span className="text-xs text-slate-400">({r.role})</span>
          </p>
          <p className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
            {r.school} · {r.subjects.split(',').map(quizFlag).join(' ')} · {fmtCzDateTime(r.createdAt)}
          </p>
          {r.note && <p className="text-sm font-bold text-slate-600 dark:text-slate-300">„{r.note}“</p>}
          {r.status === 'pending' ? (
            <div className="flex gap-2 pt-1">
              <button type="button" onClick={() => decide(r.id, true)} className="flex-1 py-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-black border-b-4 border-emerald-700 cursor-pointer">
                ✓ Schválit
              </button>
              <button type="button" onClick={() => decide(r.id, false)} className="flex-1 py-2 rounded-2xl bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-300 text-sm font-black border-2 border-slate-200 dark:border-slate-700 cursor-pointer">
                ✕ Zamítnout
              </button>
            </div>
          ) : (
            <p className={`text-xs font-black ${r.status === 'approved' ? 'text-emerald-600' : 'text-rose-600'}`}>{r.status === 'approved' ? '✓ Schváleno' : '✕ Zamítnuto'}</p>
          )}
        </div>
      ))}
    </div>
  );
}

/** Žádost o učitelský účet (v Profilu) */
function TeacherRequestCard({ currentUser }: { currentUser: UserAccount }) {
  const [state, setState] = useState<{ request: { status: string; school: string } | null; isTeacher: boolean } | null>(null);
  const [school, setSchool] = useState('');
  const [subjects, setSubjects] = useState<string[]>([ACTIVE_COURSE]);
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const load = () =>
    srmaApi<{ ok: boolean; request: any; isTeacher: boolean }>('quiz.php?action=teacher_request_mine')
      .then((r) => setState({ request: r.request, isTeacher: r.isTeacher }))
      .catch(() => setState({ request: null, isTeacher: false }));
  useEffect(() => {
    load();
  }, [currentUser.id]);
  if (!state) return null;
  if (state.isTeacher || currentUser.role === 'Učitel') {
    return (
      <div className={QUIZ_PANEL}>
        <p className="font-black text-slate-800 dark:text-white">🎓 Učitelský účet</p>
        <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
          {canTeach(currentUser) ? 'Kvízy i třídy najdeš v menu v Učitelském profilu.' : 'Školní třídy zakládáš v Komunitě → Třída.'}
        </p>
      </div>
    );
  }
  if (state.request && state.request.status === 'pending') {
    return (
      <div className={QUIZ_PANEL}>
        <p className="font-black text-slate-800 dark:text-white">🎓 Žádost o učitelský účet</p>
        <p className="text-sm font-black text-sky-700 dark:text-sky-300">⏳ Čeká na schválení ({state.request.school}).</p>
      </div>
    );
  }
  const send = async () => {
    setBusy(true);
    setMsg('');
    try {
      await srmaApi('quiz.php?action=teacher_request', { school, subjects, note });
      load();
    } catch (e) {
      setMsg(errText(e, 'Žádost se nepodařilo odeslat.'));
    } finally {
      setBusy(false);
    }
  };
  const input = 'w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-bold text-slate-800 dark:text-white text-sm focus:outline-none focus:border-emerald-500';
  return (
    <div className={QUIZ_PANEL}>
      <p className="font-black text-slate-800 dark:text-white">🎓 Jsi učitel(ka)?</p>
      <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
        Učitelský účet může zakládat školní třídy, vytvářet kvízy (živě ve třídě i na doma) a sledovat výsledky žáků. Žádost schvaluje tým SrmaLingua.
      </p>
      {state.request?.status === 'rejected' && <p className="text-xs font-black text-rose-600">Minulá žádost nebyla schválena. Můžeš poslat novou.</p>}
      <div>
        <label htmlFor="teacher-school" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
          Škola
        </label>
        <input id="teacher-school" value={school} maxLength={120} onChange={(e) => setSchool(e.target.value)} placeholder="ZŠ Komenského, Mladá Boleslav" className={input} />
      </div>
      <div>
        <p className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Co učíš</p>
        <div className="flex flex-wrap gap-1.5">
          {Object.keys(COURSES).map((id) => {
            const on = subjects.includes(id);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => setSubjects((prev) => (on ? prev.filter((x) => x !== id) : [...prev, id]))}
                className={quizChip(on)}
              >
                {COURSES[id].flag} {COURSES[id].name}
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <label htmlFor="teacher-note" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
          Poznámka (nepovinné)
        </label>
        <textarea id="teacher-note" value={note} maxLength={300} rows={2} onChange={(e) => setNote(e.target.value)} placeholder="Chci kvízy pro 7. a 8. třídu…" className={input} />
      </div>
      {msg && <p className="text-sm font-bold text-rose-600">{msg}</p>}
      <button type="button" disabled={busy || school.trim().length < 3 || subjects.length === 0} onClick={send} className={`w-full py-3.5 rounded-2xl ${QUIZ_BTN_GREEN}`}>
        Odeslat žádost
      </button>
    </div>
  );
}

function TeacherView({
  currentUser,
  vocabList,
  lessons
}: {
  currentUser: UserAccount;
  vocabList: VocabWord[];
  lessons: LessonNode[];
}) {
  const [tab, setTab] = useState<'kvizy' | 'hotove' | 'tridy' | 'zadosti'>('kvizy');
  const [data, setData] = useState<{ quizzes: QuizItem[]; games: QuizGameRow[] } | null>(null);
  const [err, setErr] = useState('');
  const [editing, setEditing] = useState<QuizItem | null | 'new' | 'kid'>(null);
  const [hostId, setHostId] = useState<number | null>(null);
  const [msg, setMsg] = useState('');
  const isAdmin = currentUser.role === 'Admin';
  const load = () =>
    srmaApi<{ ok: boolean; quizzes: QuizItem[]; games: QuizGameRow[] }>('quiz.php?action=mine')
      .then((r) => {
        setData({ quizzes: Array.isArray(r.quizzes) ? r.quizzes : [], games: Array.isArray(r.games) ? r.games : [] });
        setErr('');
      })
      .catch((e) => setErr(errText(e, 'Kvízy se nepodařilo načíst.')));
  useEffect(() => {
    load();
  }, []);

  const start = async (quizId: number, mode: 'self' | 'live') => {
    setMsg('');
    try {
      const r = await srmaApi<{ ok: boolean; id: number; code: string }>('quiz.php?action=start', { quizId, mode, days: 7 });
      await load();
      setHostId(r.id);
    } catch (e) {
      setMsg(errText(e, 'Kvíz se nepodařilo spustit.'));
    }
  };
  const remove = async (q: QuizItem) => {
    if (!(await srmaConfirm(`Smazat kvíz „${q.title}“? Spuštěné hry a jejich výsledky zůstanou.`))) return;
    await srmaApi('quiz.php?action=delete', { id: q.id }).catch(() => undefined);
    load();
  };
  const removeGame = async (g: QuizGameRow) => {
    if (!(await srmaConfirm(`Smazat hru „${g.title}“ i s výsledky žáků? Nejde to vrátit.`))) return;
    try {
      await srmaApi('quiz.php?action=delete_game', { id: g.id });
    } catch (e) {
      setMsg(errText(e, 'Hru se nepodařilo smazat.'));
    }
    load();
  };
  const fromLesson = async (l: LessonNode) => {
    setMsg('');
    try {
      const questions = lessonQuiz(l, vocabList);
      await srmaApi('quiz.php?action=save', { title: l.title.replace(/^\d+\.\s*/, ''), course: ACTIVE_COURSE, level: l.level, questions });
      await load();
      setTab('kvizy');
      setMsg(`Kvíz z lekce „${l.title}“ je mezi tvými kvízy. Můžeš ho upravit nebo rovnou spustit.`);
    } catch (e) {
      setMsg(errText(e, 'Kvíz se nepodařilo vytvořit.'));
    }
  };

  if (editing) {
    const done = () => {
      setEditing(null);
      load();
    };
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <h2 className="text-3xl font-black text-slate-800 dark:text-white">{editing === 'new' ? 'Nový kvíz' : editing === 'kid' ? 'Nový kvíz pro malé' : 'Upravit kvíz'}</h2>
        {editing === 'kid' || (editing !== 'new' && editing.course === 'en-deti') ? (
          <KidQuizEditor initial={editing === 'kid' ? null : editing} onCancel={() => setEditing(null)} onSaved={done} />
        ) : (
          <QuizEditor initial={editing === 'new' ? null : editing} vocabList={vocabList} lessons={lessons} onCancel={() => setEditing(null)} onSaved={done} />
        )}
      </div>
    );
  }

  const btn = 'px-3 py-2 rounded-2xl font-black text-xs cursor-pointer';
  const running = (data?.games || []).filter((g) => g.status !== 'done');
  const finishedGames = (data?.games || []).filter((g) => g.status === 'done');
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h2 className="text-3xl font-black text-slate-800 dark:text-white">Učitelský profil 🎓</h2>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Kvízy do hodiny i na doma. Žáci se připojí kódem, i bez účtu.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setEditing('kid')} className="px-4 py-2.5 rounded-2xl bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border-2 border-sky-200 dark:border-sky-800 font-black text-sm cursor-pointer">
            ＋ Kvíz pro malé
          </button>
          <button type="button" onClick={() => setEditing('new')} className="px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm border-b-4 border-emerald-700 cursor-pointer">
            ＋ Nový kvíz
          </button>
        </div>
      </div>
      <div className={`sl-seg grid ${isAdmin ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'} gap-1`}>
        {(
          [
            ['kvizy', '📝 Moje kvízy'],
            ['hotove', '⭐ Hotové kvízy'],
            ['tridy', '🏫 Třídy'],
            ...(isAdmin ? [['zadosti', '🛡️ Žádosti']] : [])
          ] as [typeof tab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3 py-2.5 rounded-2xl font-black text-sm cursor-pointer transition-colors ${
              tab === id ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-sm' : 'bg-transparent text-slate-500 dark:text-slate-400'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {msg && <p className="px-4 py-2.5 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border-2 border-sky-200 dark:border-sky-800 text-sm font-extrabold text-sky-800 dark:text-sky-200">{msg}</p>}
      {err && <p className="text-sm font-bold text-rose-600">{err}</p>}

      {tab === 'kvizy' && data && (
        <>
          {running.length > 0 && (
            <div className={QUIZ_PANEL}>
              <p className="font-black text-slate-800 dark:text-white">▶ Právě běží</p>
              {running.map((g) => (
                <div key={g.id} className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-sm font-extrabold text-slate-700 dark:text-slate-200">
                    {quizFlag(g.course)} {g.title} · <span className="tracking-widest">{g.code}</span> · {g.mode === 'live' ? 'živě' : `na doma do ${fmtCzDateTime(g.closesAt)}`} · 👥 {g.players}
                  </span>
                  <button type="button" onClick={() => setHostId(g.id)} className={`${btn} bg-violet-500 text-white border-b-4 border-violet-700`}>
                    {g.mode === 'live' ? 'Otevřít tabuli' : 'Výsledky'}
                  </button>
                </div>
              ))}
            </div>
          )}
          {data.quizzes.length === 0 ? (
            <div className={`${QUIZ_PANEL} text-center`}>
              <div className="text-4xl">📝</div>
              <p className="font-black text-slate-800 dark:text-white">Zatím nemáš žádný kvíz</p>
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Vytvoř vlastní, nebo si vezmi hotový kvíz k libovolné lekci.</p>
              <button type="button" onClick={() => setTab('hotove')} className={`${btn} bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border-2 border-sky-200 dark:border-sky-800`}>
                ⭐ Hotové kvízy
              </button>
            </div>
          ) : (
            data.quizzes.map((q) => (
              <div key={q.id} className={QUIZ_PANEL}>
                <div>
                  <p className="font-black text-slate-800 dark:text-white">
                    {quizFlag(q.course)} {q.title}
                    {q.course === 'en-deti' && <span className="ml-2 px-2 py-0.5 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-xs font-black">🧸 Pro malé</span>}
                  </p>
                  <p className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
                    {q.level} · {q.questions.length} otázek · upraveno {fmtCzDateTime(q.updatedAt)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => start(q.id, 'live')} className={`${btn} bg-violet-500 hover:bg-violet-400 text-white border-b-4 border-violet-700`}>
                    ▶ Spustit živě
                  </button>
                  <button type="button" onClick={() => start(q.id, 'self')} className={`${btn} bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border-2 border-sky-200 dark:border-sky-800`}>
                    🔗 Kód na doma (7 dní)
                  </button>
                  <button type="button" onClick={() => setEditing(q)} className={`${btn} bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-2 border-slate-200 dark:border-slate-700`}>
                    ✏️ Upravit
                  </button>
                  <button type="button" onClick={() => remove(q)} className={`${btn} bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-300 border-2 border-slate-200 dark:border-slate-700`}>
                    🗑 Smazat
                  </button>
                </div>
              </div>
            ))
          )}
          {finishedGames.length > 0 && (
            <div className={QUIZ_PANEL}>
              <p className="font-black text-slate-800 dark:text-white">📊 Odehrané kvízy</p>
              {finishedGames.map((g) => (
                <div key={g.id} className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-extrabold text-slate-700 dark:text-slate-200 min-w-0 truncate">
                    {quizFlag(g.course)} {g.title} · {fmtCzDateTime(g.createdAt)} · 👥 {g.players}
                  </span>
                  <button type="button" onClick={() => setHostId(g.id)} className={`${btn} bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-2 border-slate-200 dark:border-slate-700`}>
                    Výsledky
                  </button>
                  <button type="button" onClick={() => removeGame(g)} className={`${btn} bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-300 border-2 border-slate-200 dark:border-slate-700`}>
                    🗑 Smazat výsledky
                  </button>
                </div>
              ))}
            </div>
          )}
          <button type="button" onClick={() => setTab('tridy')} className="w-full py-3 rounded-2xl bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 font-black text-sm border-2 border-sky-200 dark:border-sky-800 border-b-4 cursor-pointer">
            🏫 Moje třídy a úkoly
          </button>
        </>
      )}

      {tab === 'hotove' && (
        <div className={QUIZ_PANEL}>
          <p className="font-black text-slate-800 dark:text-white">⭐ Hotové kvízy SrmaLingua – {LNG.flag} {LNG.name}</p>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            Ke každé lekci kvíz ze slovíček a vět (pokaždé trochu jiný). Jazyk přepneš nahoře na Cestě.
          </p>
          {lessons.map((l) => (
            <div key={l.id} className="flex items-center justify-between gap-2 py-1.5 border-t border-slate-100 dark:border-slate-800">
              <span className="text-sm font-extrabold text-slate-700 dark:text-slate-200 min-w-0">
                <span className="text-xs text-slate-400 mr-1">{l.level}</span>
                {l.title}
              </span>
              <button type="button" onClick={() => fromLesson(l)} className={`${btn} shrink-0 bg-emerald-500 hover:bg-emerald-400 text-white border-b-4 border-emerald-700`}>
                Vzít si
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === 'tridy' && <ClassPanel currentUser={currentUser} />}
      {tab === 'zadosti' && isAdmin && <TeacherRequestsAdmin />}

      {hostId && (
        <QuizHostScreen
          gameId={hostId}
          onChange={load}
          onClose={() => {
            setHostId(null);
            load();
          }}
        />
      )}
    </div>
  );
}
