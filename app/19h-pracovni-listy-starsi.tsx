// Pracovní listy pro starší: z lekcí a slovíček aktivního kurzu, trénink k maturitě B1, nebo z vlastních slov a vět.
// Úlohy: překlad, pořadí slov, doplňování, výběr ze 3 možností (jako jazyková část maturity), spojování. Řešení na další stránce.

type WsTask = 'cz2x' | 'x2cz' | 'poradi' | 'doplnit' | 'vyber' | 'spoj';
interface WsSentence { cz: string; words: string[]; extra: { text: string; pos: string }[]; pos: string[]; end?: string }
interface WsPair { x: string; cz: string }

const WS_LEVELS: CefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
const wsEnd = (cz: string, own?: string) => own || (/[?!]$/.test(cz.trim()) ? cz.trim().slice(-1) : '.');
const wsSentenceText = (s: WsSentence) => s.words.join(' ') + wsEnd(s.cz, s.end);

/** Věty z lekcí (bez generovaných úrovní) */
function wsSentencesFromLessons(lessons: LessonNode[]): WsSentence[] {
  return lessons.flatMap((l) =>
    l.exercises
      .filter((e) => e.correctGerman.length >= 3)
      .map((e) => ({
        cz: e.czechPrompt,
        words: e.correctGerman,
        pos: e.correctGerman.map((w) => (e.tiles.find((t) => t.text === w) || { pos: 'any' }).pos),
        extra: e.tiles.filter((t) => !e.correctGerman.includes(t.text)).map((t) => ({ text: t.text, pos: t.pos }))
      }))
  );
}

/** Vlastní obsah: řádky „slovo = překlad“; věta = řádek s mezerou (volitelně „= český překlad“) */
function wsParseOwn(text: string): { pairs: WsPair[]; sentences: WsSentence[] } {
  const pairs: WsPair[] = [];
  const sentences: WsSentence[] = [];
  text.split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 60).forEach((line) => {
    const [a, b = ''] = line.split(/\s*[=–]\s*/);
    const x = a.trim().replace(/[.!?]+$/, '');
    // vlastní interpunkci na konci věty (Wie geht es dir?) zachová
    const end = (a.trim().match(/[.!?]$/) || [''])[0];
    if (x.split(/\s+/).length >= 3) sentences.push({ cz: b.trim(), words: x.split(/\s+/), extra: [], pos: [], end });
    else if (x && b.trim()) pairs.push({ x, cz: b.trim() });
  });
  return { pairs, sentences };
}

interface WsBuilt {
  task: WsTask;
  items: { q: string; a: string; opts?: string[] }[];
  bank?: string[];
}

function wsBuild(task: WsTask, count: number, pairs: WsPair[], sentences: WsSentence[], rng: () => number): WsBuilt | null {
  const P = shuffleWith(pairs, rng).slice(0, count);
  const S = shuffleWith(sentences, rng);
  if (task === 'cz2x' || task === 'x2cz') {
    if (P.length < 3) return null;
    return { task, items: P.map((p) => (task === 'cz2x' ? { q: p.cz, a: p.x } : { q: p.x, a: p.cz })) };
  }
  if (task === 'spoj') {
    const list = P.slice(0, 8);
    if (list.length < 3) return null;
    const right = shuffleWith(list, rng);
    return { task, items: list.map((p) => ({ q: p.x, a: String.fromCharCode(97 + right.indexOf(p)) })), bank: right.map((p) => p.cz) };
  }
  if (task === 'poradi') {
    const list = S.filter((s) => s.words.length >= 3 && s.words.length <= 9).slice(0, count);
    if (list.length < 2) return null;
    return {
      task,
      items: list.map((s) => {
        let mix = shuffleWith(s.words, rng);
        for (let i = 0; i < 5 && mix.join(' ') === s.words.join(' '); i++) mix = shuffleWith(s.words, rng);
        return { q: (s.cz ? s.cz + '\n' : '') + mix.join(' / '), a: wsSentenceText(s) };
      })
    };
  }
  // doplnit (nabídka slov nahoře) a vyber (a/b/c u každé věty): vynechá se sloveso, jinak podstatné jméno (ne první slovo věty)
  const byPos: Record<string, string[]> = {};
  sentences.forEach((s) => s.words.forEach((w, i) => (byPos[s.pos[i]] = byPos[s.pos[i]] || []).push(w)));
  const items: WsBuilt['items'] = [];
  for (const s of S) {
    if (items.length >= count) break;
    const verbs = s.words.map((_, i) => i).filter((i) => s.pos[i] === 'verb');
    const nouns = s.words.map((_, i) => i).filter((i) => i > 0 && s.pos[i] === 'noun');
    const cand = verbs.length ? verbs : nouns.length ? nouns : s.words.map((_, i) => i).filter((i) => i > 0);
    if (!cand.length) continue;
    const at = cand[Math.floor(rng() * cand.length)];
    // čárka za slovem zůstane ve větě za mezerou, do možností ani řešení nepatří
    const bare = (w: string) => w.replace(/[,;:]+$/, '');
    const ans = bare(s.words[at]);
    const q = (s.cz ? s.cz + '\n' : '') + s.words.map((w, i) => (i === at ? '__________' + w.slice(bare(w).length) : w)).join(' ') + wsEnd(s.cz, s.end);
    if (task === 'vyber') {
      // chytáky stejného druhu: nejdřív z téže věty, pak z ostatních vět; nikdy slovo, které ve větě už je
      const okWrong = (w: string) => w !== ans && !s.words.map(bare).includes(w) && w.toLowerCase() !== ans.toLowerCase();
      const own = s.extra.filter((t) => t.pos === s.pos[at]).map((t) => bare(t.text)).filter(okWrong);
      const wrong = [...new Set([...own, ...shuffleWith((byPos[s.pos[at]] || []).map(bare).filter(okWrong), rng)])].slice(0, 2);
      if (wrong.length < 2 || !s.pos[at] || s.pos[at] === 'any') continue; // vlastní věty nemají druhy slov – výběr z možností jen u našich
      items.push({ q, a: ans, opts: shuffleWith([ans, ...wrong], rng) });
    } else items.push({ q, a: ans });
  }
  if (items.length < 2) return null;
  return task === 'doplnit' ? { task, items, bank: shuffleWith(items.map((i) => i.a), rng) } : { task, items };
}

const WS_TASKS: { id: WsTask; label: string }[] = [
  { id: 'vyber', label: 'Vyber správnou možnost (a, b, c)' },
  { id: 'doplnit', label: 'Doplň slova z nabídky' },
  { id: 'poradi', label: 'Seřaď slova do věty' },
  { id: 'cz2x', label: 'Přelož z češtiny' },
  { id: 'x2cz', label: 'Přelož do češtiny' },
  { id: 'spoj', label: 'Spoj slovo s překladem' }
];

function WorksheetOlder() {
  const course = COURSES[ACTIVE_COURSE] || COURSES.de;
  const [source, setSource] = useState<'lekce' | 'uroven' | 'maturita' | 'vlastni'>(WORKSHEET_LINK === 'maturita' ? 'maturita' : 'lekce');
  const [level, setLevel] = useState<CefrLevel>('A1');
  const curated = useMemo(() => LESSONS_DATA.filter((l) => !GEN_LESSON_RE.test(l.id)), []);
  const levelLessons = curated.filter((l) => l.level === level);
  const [lessonId, setLessonId] = useState('');
  const lesson = levelLessons.find((l) => l.id === lessonId) || levelLessons[0];
  const [tasks, setTasks] = useState<WsTask[]>(['vyber', 'poradi', 'cz2x']);
  const [count, setCount] = useState(8);
  const [title, setTitle] = useState('');
  const [own, setOwn] = useState('');
  const [key, setKey] = useState(true);
  const [seed, setSeed] = useState(() => Date.now());
  const vocab = useMemo(() => buildFull2000Vocabulary(), []);
  const lang = course.gen; // Přelož do němčiny
  const btn = 'px-4 py-2 rounded-xl font-black text-sm cursor-pointer';
  const sel = 'px-3 py-2 rounded-xl border-2 border-slate-200 font-bold text-sm bg-white text-slate-800';

  const built = useMemo(() => {
    const rng = seededRandom(seed);
    let pairs: WsPair[] = [];
    let sentences: WsSentence[] = [];
    let taskList = tasks;
    if (source === 'vlastni') ({ pairs, sentences } = wsParseOwn(own));
    else {
      const lv: CefrLevel = source === 'maturita' ? 'B1' : level;
      const ls = source === 'lekce' && lesson ? [lesson] : curated.filter((l) => l.level === lv);
      sentences = wsSentencesFromLessons(ls);
      const inRange = source === 'lekce' && lesson ? vocab.filter((v) => v.rank >= lesson.vocabRankRange[0] && v.rank <= lesson.vocabRankRange[1]) : [];
      pairs = (inRange.length >= 6 ? inRange : vocab.filter((v) => v.level === lv)).map((v) => ({ x: v.de, cz: v.cz }));
      if (source === 'maturita') taskList = ['vyber', 'doplnit', 'poradi', 'cz2x'];
    }
    return taskList.map((t) => wsBuild(t, source === 'maturita' ? 10 : count, pairs, sentences, rng)).filter((b): b is WsBuilt => !!b);
  }, [source, level, lesson && lesson.id, tasks, count, own, seed]);

  const heading = (t: WsTask) =>
    t === 'cz2x' ? `Přelož do ${lang}.` : t === 'x2cz' ? 'Přelož do češtiny.' : WS_TASKS.find((x) => x.id === t)!.label + '.';
  const sheetTitle =
    title.trim() ||
    (source === 'maturita' ? 'Trénink k maturitě B1' : source === 'lekce' && lesson ? lesson.title : source === 'uroven' ? `${course.name} ${level}` : 'Pracovní list');
  const toggleTask = (t: WsTask) => setTasks((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  return (
    <>
      <div className="no-print ws-panel" data-ws-older="">
        <div className="ws-kinds">
          <select value={ACTIVE_COURSE} onChange={(e) => switchCourse(e.target.value, null, { 'pracovni-listy': 'starsi' })} aria-label="Jazyk listu" className={sel}>
            {Object.values(COURSES).filter((c) => !PREVIEW_COURSES.includes(c.id)).map((c) => <option key={c.id} value={c.id}>{c.flag} {c.name}</option>)}
          </select>
          <select value={source} onChange={(e) => setSource(e.target.value as typeof source)} aria-label="Z čeho list složit" className={sel}>
            <option value="lekce">Z jedné lekce</option>
            <option value="uroven">Z celé úrovně</option>
            <option value="maturita">Trénink k maturitě B1</option>
            <option value="vlastni">Z vlastních slov a vět</option>
          </select>
          {(source === 'lekce' || source === 'uroven') && (
            <select value={level} onChange={(e) => { setLevel(e.target.value as CefrLevel); setLessonId(''); }} aria-label="Úroveň" className={sel}>
              {WS_LEVELS.filter((l) => curated.some((x) => x.level === l)).map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          )}
          {source === 'lekce' && (
            <select value={lesson ? lesson.id : ''} onChange={(e) => setLessonId(e.target.value)} aria-label="Lekce" className={sel}>
              {levelLessons.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
            </select>
          )}
        </div>
        {source === 'vlastni' && (
          <textarea
            value={own}
            onChange={(e) => setOwn(e.target.value.slice(0, 4000))}
            rows={6}
            aria-label="Vlastní slova a věty"
            placeholder={'Každé slovo nebo větu na nový řádek.\nder Hund = pes\ndie Katze = kočka\nIch trinke gern Tee = Rád piju čaj'}
            className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 font-bold text-sm bg-white text-slate-800"
          />
        )}
        {source !== 'maturita' && (
          <div className="ws-kinds">
            {WS_TASKS.map((t) => (
              <label key={t.id} className="ws-check">
                <input type="checkbox" data-ws-task={t.id} checked={tasks.includes(t.id)} onChange={() => toggleTask(t.id)} /> {t.id === 'cz2x' ? `Přelož do ${lang}` : t.label}
              </label>
            ))}
          </div>
        )}
        <div className="ws-kinds">
          <input value={title} maxLength={50} onChange={(e) => setTitle(e.target.value)} placeholder="Vlastní nadpis (nepovinné)" aria-label="Nadpis listu" className={sel} />
          {source !== 'maturita' && (
            <select value={count} onChange={(e) => setCount(Number(e.target.value))} aria-label="Počet úloh" className={sel}>
              {[5, 8, 10].map((n) => <option key={n} value={n}>{n} úloh v každém cvičení</option>)}
            </select>
          )}
          <label className="ws-check"><input type="checkbox" checked={key} onChange={() => setKey(!key)} /> Řešení na další stránce</label>
        </div>
        <div className="ws-actions">
          <button type="button" onClick={() => setSeed(Date.now())} className={`${btn} bg-slate-100 text-slate-700`}>🔀 Zamíchat</button>
          <button type="button" data-ws-print="" disabled={built.length === 0} onClick={() => window.print()} className={`${btn} bg-emerald-500 text-white disabled:opacity-50`}>🖨 Vytisknout</button>
        </div>
        {ACTIVE_COURSE === 'es' && <p className="ws-hint">Španělské věty ještě nezkontroloval rodilý mluvčí ani učitel.</p>}
        {source === 'maturita' && <p className="ws-hint">Typy úloh jako v jazykové části maturity (úroveň B1), věty a slovíčka jsou naše vlastní.</p>}
      </div>
      {built.length === 0 ? (
        <p className="no-print ws-hint" data-ws-empty="">{source === 'vlastni' ? 'Napiš aspoň 3 slova (slovo = překlad) nebo 2 věty a vyber cvičení.' : 'Vyber aspoň jedno cvičení.'}</p>
      ) : (
        <div className="ws-print ws-doc" data-ws-doc="">
          <div className="ws-sheet">
            <div className="ws-top">
              <div>
                <h1>{sheetTitle}</h1>
                <div className="ws-sub">{course.name} · pracovní list</div>
              </div>
              <div className="ws-name">Jméno: ________________</div>
            </div>
            {built.map((b, n) => (
              <div key={n} className="ws-ex ws-ex-o" data-ws-task-ex={b.task}>
                <h2><span className="ws-num">{n + 1}</span>{heading(b.task)}</h2>
                {b.bank && b.task === 'doplnit' && <div className="ws-bank">{b.bank.map((w, i) => <span key={i} className="ws-chip ws-chip-s">{w}</span>)}</div>}
                {b.task === 'spoj' ? (
                  <div className="ws-spoj">
                    <ol>{b.items.map((it, i) => <li key={i}>{it.q} <span className="ws-blank">___</span></li>)}</ol>
                    <ol type="a">{b.bank!.map((w, i) => <li key={i}>{w}</li>)}</ol>
                  </div>
                ) : (
                  <ol className="ws-olist">
                    {b.items.map((it, i) => (
                      <li key={i}>
                        {it.q.split('\n').map((line, k, arr) => (
                          <div key={k} className={arr.length > 1 && k === 0 ? 'ws-czline' : ''}>{line}</div>
                        ))}
                        {it.opts && <div className="ws-abc">{it.opts.map((o, k) => <span key={k}>{String.fromCharCode(97 + k)}) {o}</span>)}</div>}
                        {(b.task === 'cz2x' || b.task === 'x2cz' || b.task === 'poradi') && <div className="ws-wline" />}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            ))}
            <div className="ws-foot"><span>Zdarma na www.srma.cz</span><span>{course.name}</span></div>
          </div>
          {key && (
            <div className="ws-sheet ws-key" data-ws-key="">
              <h2>Řešení: {sheetTitle}</h2>
              {built.map((b, n) => (
                <div key={n}>
                  <h3>{n + 1}. {heading(b.task)}</h3>
                  <ol className="ws-keylist">
                    {b.items.map((it, i) => <li key={i}>{it.opts ? `${String.fromCharCode(97 + it.opts.indexOf(it.a))}) ${it.a}` : it.a}</li>)}
                  </ol>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
