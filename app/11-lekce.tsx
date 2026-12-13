// ============================================================================
// GRAMMAR GUIDEBOOK MODAL ("PRŮVODCE SKLADBOU")
// ============================================================================
function GrammarGuidebookModal({
  section,
  onClose,
  onStartSectionLesson
}: {
  section: Section;
  onClose: () => void;
  onStartSectionLesson: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-emerald-500 text-white p-5 sm:p-6 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-white/20">
              <BookOpen size={26} />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-emerald-100">
                Vizuální průvodce skladbou • Úroveň {section.level}
              </span>
              <h3 className="text-xl sm:text-2xl font-black leading-tight">
                {section.guidebook.title}
              </h3>
            </div>
          </div>
          <button aria-label="Zavřít"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          <p className="text-slate-600 dark:text-slate-300 font-semibold text-sm sm:text-base leading-relaxed">
            {section.guidebook.ruleSummary}
          </p>

          {/* Visual Formula Blocks */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
              Vizuální vzorec věty:
            </h4>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 bg-slate-50 dark:bg-slate-800/70 p-4 rounded-2xl border-2 border-slate-200 dark:border-slate-700">
              {section.guidebook.formulaBlocks.map((block, i) => (
                <React.Fragment key={block.label}>
                  <div
                    className={`px-3.5 py-2.5 rounded-2xl border-2 border-b-4 font-extrabold text-sm ${
                      POS_CONFIG[block.pos].tileClass
                    }`}
                  >
                    <div className="text-[10px] uppercase tracking-wider opacity-75">
                      {block.label}
                    </div>
                    <div className="text-sm sm:text-base font-black">
                      {block.example}
                    </div>
                  </div>
                  {i < section.guidebook.formulaBlocks.length - 1 && (
                    <span className="font-black text-slate-400 text-lg">+</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Example Sentences with Audio */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">
              Vzorové věty s přirozeným českým překladem:
            </h4>
            <div className="space-y-3">
              {section.guidebook.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border-2 border-slate-200 dark:border-slate-700 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
                      🇨🇿 {ex.cz}
                    </span>
                    <button
                      onClick={() =>
                        speakGerman(ex.de.map((w) => w.text).join(' '))
                      }
                      className="p-1.5 rounded-xl bg-sky-100 dark:bg-sky-900/70 hover:bg-sky-200 text-sky-700 dark:text-sky-300 transition-colors cursor-pointer"
                      title="Přehrát výslovnost"
                    >
                      <Volume2 size={16} />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ex.de.map((word, wIdx) => (
                      <span
                        key={wIdx}
                        className={`px-3 py-1.5 rounded-xl text-sm font-extrabold ${
                          POS_CONFIG[word.pos].tileClass
                        }`}
                      >
                        {word.text}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-amber-50 dark:bg-amber-950/50 border-2 border-amber-200 dark:border-amber-800 rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-black text-sm">
              <Lightbulb size={18} className="text-amber-600 dark:text-amber-400" />
              <span>Tipy pro skládání bez chyb:</span>
            </div>
            <ul className="list-disc list-inside text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200 space-y-1">
              {section.guidebook.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-800/80 border-t-2 border-slate-200 dark:border-slate-800 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-extrabold text-sm border-2 border-slate-200 dark:border-slate-700 cursor-pointer"
          >
            Zavřít
          </button>
          <button
            onClick={onStartSectionLesson}
            className="px-6 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all cursor-pointer"
          >
            Procvičit v lekci
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 4. INTERACTIVE LESSON VIEW (NO-TYPING SENTENCE BUILDER + LISTENING + HEARTS)
// ============================================================================

function introKeyFor(lesson: LessonNode): string {
  return lesson.id.startsWith('gen-') ? 'gen-' + lesson.sectionId : lesson.id;
}

function LessonIntroPanel({ lesson, onStart }: { lesson: LessonNode; onStart: () => void }) {
  const sec = SECTION_INTROS[lesson.level] || SECTION_INTROS.A1;
  const isGen = lesson.id.startsWith('gen-');
  const storyNote = STORY_INTRO_NOTE[lesson.id.split('-')[0]];
  const news = LEVEL_INTROS[lesson.id] || [];
  const articles: { article: string; noun: string; cz: string }[] = [];
  for (const ex of lesson.exercises) {
    const a = (ex as any).articleNote;
    if (a && a.noun && !articles.some((x) => x.noun === a.noun)) articles.push(a);
  }
  const box = 'bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-700 p-5 space-y-2';
  const h = 'text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400';
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 overflow-y-auto">
      <div className="max-w-3xl mx-auto my-6 px-4">
        <div className="bg-[#F7F9FC] dark:bg-slate-950 rounded-3xl border-2 border-slate-200 dark:border-slate-700 p-5 sm:p-7 space-y-4 text-slate-700 dark:text-slate-200">
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              ℹ️ Než začneš • {lesson.level}
            </p>
            <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">{lesson.title}</h2>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{lesson.subtitle}</p>
          </div>

          {(storyNote || news.length > 0 || isGen) && (
            <div className="bg-emerald-50 dark:bg-emerald-950/60 rounded-3xl border-2 border-emerald-200 dark:border-emerald-800 p-5 space-y-2">
              <p className="text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                {storyNote ? '📖 O čem je tato lekce' : '✨ Co je v této lekci nového'}
              </p>
              {isGen && (
                <p className="text-sm font-semibold">
                  Nekonečná lekce: věty skládá generátor podle stejného vzorce jako celá kapitola, takže je pokaždé můžeš procvičovat znovu. Generované věty jsou jednodušší a někdy méně přirozené než ručně psané lekce.
                </p>
              )}
              {storyNote && <p className="text-sm font-semibold">{storyNote}</p>}
              {news.map((t, i) => (
                <p key={i} className="text-sm font-semibold">{t}</p>
              ))}
            </div>
          )}

          <div className={box}>
            <p className={h}>🧩 Větná skladba: {sec.title}</p>
            {sec.paragraphs.map((t, i) => (
              <p key={i} className="text-sm leading-relaxed">{t}</p>
            ))}
            <p className="text-sm font-bold pt-2 flex flex-wrap items-center gap-2">
              <span>Vzor: „{sec.example.cz}“</span>
              <button type="button" onClick={() => speakGerman(sec.example.chunks.map((c) => c.text).join(' '))} className="px-2.5 py-1 rounded-lg bg-sky-100 dark:bg-sky-900 text-sky-800 dark:text-sky-200 text-xs font-extrabold cursor-pointer" title="Přečíst celou větu německy">
                🔊 Přečíst větu
              </button>
            </p>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Klikni na kartičku nebo slovíčko a uslyšíš ho {LNG.adv}.</p>
            <div className="flex flex-wrap gap-2">
              {sec.example.chunks.map((c, i) => (
                <div key={i} className="flex flex-col items-center gap-1">
                  <button type="button" onClick={() => speakGerman(c.text)} title="Přečíst" className={`px-3 py-1.5 rounded-xl font-extrabold text-sm cursor-pointer ${POS_CONFIG[c.pos].tileClass}`}>{c.text}</button>
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">{c.slot}</span>
                </div>
              ))}
            </div>
            <ul className="list-disc pl-5 space-y-1 pt-2">
              {sec.tips.map((t, i) => (
                <li key={i} className="text-sm">{t}</li>
              ))}
            </ul>
          </div>

          {articles.length > 0 && (
            <div className={box}>
              <p className={h}>🏷️ Podstatná jména s členem v této lekci</p>
              <div className="flex flex-wrap gap-2">
                {articles.map((a, i) => (
                  <button type="button" key={i} onClick={() => speakGerman(a.noun)} title="Přečíst" className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-sm font-bold text-left cursor-pointer">
                    🔊 {a.noun} <span className="font-semibold text-slate-500 dark:text-slate-400">– {a.cz}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className={box}>
            <p className={h}>🎮 Jak lekce funguje</p>
            <ul className="list-disc pl-5 space-y-1">
              {LESSON_HOW_IT_WORKS.map((t, i) => (
                <li key={i} className="text-sm">{lesson.exercises.length === 10 ? t : t.replace('10 vět', `${lesson.exercises.length} vět`).replace('č. 3, 6 a 9', 'č. 3 a 6')}</li>
              ))}
            </ul>
          </div>

          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Tento úvod se sám ukáže jen při prvním otevření lekce. Kdykoliv ho vyvoláš znovu otazníkem vpravo nahoře v lekci.
          </p>
          <div className="flex flex-wrap gap-3 justify-end">
            <button type="button" onClick={onStart} className="px-4 py-2.5 rounded-2xl border-2 border-slate-300 dark:border-slate-600 font-extrabold text-sm text-slate-600 dark:text-slate-300 cursor-pointer">
              Přeskočit
            </button>
            <button type="button" onClick={onStart} className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-sm border-b-4 border-emerald-700 cursor-pointer">
              Rozumím, začít ▶
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Klepací slovníček: překlad slova ve větě z vlastního seznamu slovíček kurzu
let TAP_DICT: Map<string, VocabWord> | null = null;
const tapNorm = (x: string) => x.toLowerCase().replace(/[.,!?;:„“"()«»¿¡…]/g, '').trim();
const TAP_SKIP = new Set(['am', 'ist', 'hat', 'sich', 'zu', 'the', 'to', 'a', 'an', 'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'has', 'is']);
function tapDict(): Map<string, VocabWord> {
  if (TAP_DICT) return TAP_DICT;
  const m = new Map<string, VocabWord>();
  const add = (k: string, v: VocabWord) => { const n = tapNorm(k); if (n && !m.has(n)) m.set(n, v); };
  const vocab = buildFull2000Vocabulary();
  for (const v of vocab) {
    const paren = v.de.match(/\(([^)]*)\)/);
    const main = v.de.replace(/\([^)]*\)/g, ' ');
    for (const alt of main.split('/')) add(alt.replace(/^\s*(der|die|das|to|the)\s+/i, ''), v);
    if (paren) for (const t of paren[1].split(/[\/,]/)) add(t, v);
  }
  for (const v of vocab) {
    const src = v.forms || '';
    for (const t of src.split(/[^A-Za-zÄÖÜäöüß'’-]+/)) if (t.length > 1 && !TAP_SKIP.has(t.toLowerCase())) add(t, v);
  }
  TAP_DICT = m;
  return m;
}

const TAP_SUFFIXES = ['e', 'st', 't', 'et', 'en', 'n', 'em', 'er', 'es', 's', 'ed', 'ing', 'd'];
function tapLookup(dict: Map<string, VocabWord>, raw: string): VocabWord | null {
  const n = tapNorm(raw);
  const tries = [n, ...n.split(/\s+/)];
  for (const t of [...tries]) {
    for (const suf of TAP_SUFFIXES) {
      if (t.length > suf.length + 2 && t.endsWith(suf)) {
        const st = t.slice(0, -suf.length);
        tries.push(st, st + 'en', st + 'n', st + 'e');
      }
    }
  }
  for (const t of tries) { const h = dict.get(t); if (h) return h; }
  return null;
}

function TapTranslateSentence({ words }: { words: string[] }) {
  const [sel, setSel] = useState<number | null>(null);
  const dict = useMemo(() => tapDict(), []);
  const sentKey = words.join(' ');
  useEffect(() => setSel(null), [sentKey]);
  const hit = sel === null ? null : tapLookup(dict, words[sel] || '');
  return (
    <div className="space-y-1.5">
      <p className="text-[11px] font-extrabold uppercase tracking-wide text-slate-500 dark:text-slate-400">👆 Klepni na slovo – ukážu překlad</p>
      <div className="flex flex-wrap gap-1.5">
        {words.map((w, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setSel(sel === i ? null : i)}
            className={`px-2 py-0.5 rounded-lg border text-sm font-bold cursor-pointer transition-colors ${
              sel === i
                ? 'bg-sky-500 border-sky-600 text-white'
                : 'bg-white/80 dark:bg-slate-900/80 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-sky-400'
            }`}
          >
            {w}
          </button>
        ))}
      </div>
      {sel !== null && (
        <div className="text-sm font-bold text-slate-700 dark:text-slate-200 bg-white/80 dark:bg-slate-900/80 rounded-xl border border-sky-200 dark:border-sky-800 px-3 py-2">
          {hit ? (
            <>
              <span className="font-black">{words[sel]}</span> = {hit.cz}
              {tapNorm(hit.de.replace(/^(der|die|das|to|the)\s+/i, '')) !== tapNorm(words[sel]) && (
                <span className="text-slate-500 dark:text-slate-400"> (ze slova {hit.de})</span>
              )}
              {hit.forms && <span className="block text-xs text-sky-700 dark:text-sky-300">{hit.forms}</span>}
            </>
          ) : (
            <>Tohle slovo (nebo tento tvar) v seznamu slovíček zatím nemám.</>
          )}
        </div>
      )}
    </div>
  );
}

function LessonView({
  lesson,
  mode,
  calmMode,
  listeningMutedUntil,
  darkMode,
  onToggleDarkMode,
  onToggleCalmMode,
  onMuteListening15Min,
  onRecordMistake,
  onResolveMistake,
  onClose,
  onComplete,
  introSeen = true,
  onIntroSeen,
  stages = [],
  onLevelCheckEnd,
  onCorrectAnswer,
  maxHearts = 5,
  onProgress
}: {
  lesson: LessonNode;
  mode: 'standard' | 'mistakes' | 'placement' | 'levelcheck' | 'practice';
  stages?: number[];
  onLevelCheckEnd?: (passedStages: number) => void;
  calmMode: boolean;
  listeningMutedUntil: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onToggleCalmMode: () => void;
  onMuteListening15Min: () => void;
  onRecordMistake: (exerciseId: string, words: string[]) => void;
  onResolveMistake: (exerciseId: string, words: string[]) => void;
  onClose: () => void;
  onComplete: () => void;
  introSeen?: boolean;
  onIntroSeen?: () => void;
  /** Správná odpověď (pevnost): vrátí krátkou poznámku k zobrazení, nebo null */
  onCorrectAnswer?: (exerciseId: string) => string | null;
  /** životy v lekci (5 + pekárna v pevnosti) */
  maxHearts?: number;
  /** anonymní statistika průběhu: došel k větě č. N / došla srdíčka */
  onProgress?: (event: 'step' | 'hearts' | 'miss', step?: number) => void;
}) {
  const [exIndex, setExIndex] = useState(0);
  const [showIntro, setShowIntro] = useState<boolean>(mode === 'standard' && !introSeen);
  useEffect(() => {
    setShowIntro(mode === 'standard' && !introSeen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id]);
  const [selectedTiles, setSelectedTiles] = useState<WordTile[]>([]);
  const [bankTiles, setBankTiles] = useState<WordTile[]>([]);
  // Místo ve větě, odkud se naposledy vrátilo slovo – další vybrané slovo se vloží sem
  const [gapIdx, setGapIdx] = useState<number | null>(null);
  // Hidden by default per requirement 2!
  const [showFormulaHint, setShowFormulaHint] = useState(false);
  const [status, setStatus] = useState<'idle' | 'correct' | 'error'>('idle');
  const [buildNote, setBuildNote] = useState<string | null>(null);
  const [errorBadge, setErrorBadge] = useState<string>(COURSE_TEXT.v2Badge);
  const [errorExplanation, setErrorExplanation] = useState<string>('');
  const [hearts, setHearts] = useState<number>(maxHearts);
  /** Věty, u kterých už statistika dostala chybu (jednou za spuštění lekce) */
  const missSent = React.useRef<Set<number>>(new Set());
  const [placementMistakes, setPlacementMistakes] = useState<number>(0);
  const [placementFailed, setPlacementFailed] = useState<boolean>(false);
  const [stageMistakes, setStageMistakes] = useState<number>(0);
  const [levelResult, setLevelResult] = useState<number | null>(null);

  const currentExercise = lesson.exercises[exIndex];
  // Vzorec má u krátkých vět někdy víc políček než kartiček – přebytečné „Zbytek“ na konci nezobrazujeme
  const formulaSteps = (currentExercise?.formula || []).filter(
    (st, i) => !(i >= (currentExercise?.correctGerman.length ?? 0) && st.pos === 'any')
  );
  const germanVoice = useGermanVoice();
  const isListeningActive =
    Boolean(currentExercise?.isListeningChallenge) &&
    Date.now() > listeningMutedUntil &&
    germanVoice !== 'no';

  // Reset tiles and hide hint when switching exercise
  useEffect(() => {
    if (currentExercise) {
      setBankTiles(currentExercise.tiles);
      setSelectedTiles([]);
      setGapIdx(null);
      setShowFormulaHint(false);
      setStatus('idle');
      setErrorBadge(COURSE_TEXT.v2Badge);
      setErrorExplanation('');
      if (
        currentExercise.isListeningChallenge &&
        Date.now() > listeningMutedUntil
      ) {
        speakGerman(currentExercise.correctGerman.join(' '));
      }
    }
  }, [currentExercise, listeningMutedUntil]);

  const handleSelectFromBank = (tile: WordTile) => {
    if (status !== 'idle') setStatus('idle');
    setBankTiles((prev) => prev.filter((t) => t.id !== tile.id));
    setSelectedTiles((prev) => {
      if (gapIdx === null || gapIdx >= prev.length) return [...prev, tile];
      return [...prev.slice(0, gapIdx), tile, ...prev.slice(gapIdx)];
    });
    setGapIdx(null);
    speakGerman(tile.text);
  };

  const handleRemoveFromAnswer = (tile: WordTile) => {
    if (status !== 'idle') setStatus('idle');
    const idx = selectedTiles.findIndex((t) => t.id === tile.id);
    setGapIdx(idx >= 0 && idx < selectedTiles.length - 1 ? idx : null);
    setSelectedTiles((prev) => prev.filter((t) => t.id !== tile.id));
    setBankTiles((prev) => [...prev, tile]);
  };

  const handleTriggerDemoWordOrderError = () => {
    if (!currentExercise) return;
    const allTiles = [...selectedTiles, ...bankTiles];
    const nouns = allTiles.filter((t) => t.pos === 'noun');
    const adjs = allTiles.filter((t) => t.pos === 'adj_prep');
    const verbs = allTiles.filter((t) => t.pos === 'verb');

    const wrongOrder: WordTile[] = [];
    if (nouns[0]) wrongOrder.push(nouns[0]);
    if (adjs[0]) wrongOrder.push(adjs[0]);
    if (verbs[0]) wrongOrder.push(verbs[0]);
    if (nouns[1]) wrongOrder.push(nouns[1]);

    const usedIds = new Set(wrongOrder.map((t) => t.id));
    setSelectedTiles(wrongOrder);
    setGapIdx(null);
    setBankTiles(allTiles.filter((t) => !usedIds.has(t.id)));
    setErrorBadge(COURSE_TEXT.v2Badge);
    setErrorExplanation(
      COURSE_TEXT.demoError
    );
    setStatus('error');
  };

  // Multi-step dynamic error validation
  const handleCheckAnswer = () => {
    if (!currentExercise || selectedTiles.length === 0) return;

    const userWords = selectedTiles.map((t) => t.text);
    const targetWords = currentExercise.correctGerman;

    const isExactMatch =
      userWords.length === targetWords.length &&
      userWords.every((w, i) => w === targetWords[i]);

    if (isExactMatch) {
      setStatus('correct');
      setBuildNote(onCorrectAnswer ? onCorrectAnswer(currentExercise.id) : null);
      speakGerman(targetWords.join(' '));
      if (mode === 'mistakes') {
        onResolveMistake(currentExercise.id, currentExercise.correctGerman);
      }
      return;
    }

    if (mode === 'levelcheck') {
      // Test úrovně: bez srdíček a Chybovníku; 2 chyby v jedné kapitole test ukončí
      const next = stageMistakes + 1;
      setStageMistakes(next);
      if (next >= 2) {
        const stageIdx = stages[exIndex] ?? 0;
        setLevelResult(stageIdx);
      }
    }

    // Record mistake in Chybovník
    if (mode !== 'levelcheck') onRecordMistake(currentExercise.id, currentExercise.correctGerman);
    // Statistika „Nejtěžší věty“: chyba ve větě č. N nejvýš jednou za spuštění lekce
    if (onProgress && exIndex < 60 && !missSent.current.has(exIndex + 1)) {
      missSent.current.add(exIndex + 1);
      onProgress('miss', exIndex + 1);
    }

    // Deduct heart if not in Calm Mode
    if (!calmMode && mode !== 'levelcheck') {
      setHearts((prev) => Math.max(0, prev - 1));
    }

    // Track placement test mistakes (max 2 allowed)
    if (mode === 'placement') {
      setPlacementMistakes((prev) => {
        const next = prev + 1;
        if (next > 2) {
          setPlacementFailed(true);
        }
        return next;
      });
    }

    const verbIdx = currentExercise.verbIndex ?? 1;
    const secondTile = selectedTiles[verbIdx];
    const targetConjugatedVerb = targetWords[verbIdx];
    const isConjugatedVerbInSecondPos =
      Boolean(secondTile) && secondTile.text === targetConjugatedVerb;

    if (!isConjugatedVerbInSecondPos && secondTile && !userWords.includes(targetConjugatedVerb)) {
      // Sloveso ve větě vůbec není (místo něj chyták) – nejde o pořadí, ale o tvar / slovíčko
      setErrorBadge('ŠPATNÝ TVAR / CHYTÁK');
      setErrorExplanation(
        `Na ${verbIdx + 1}. místě má být „${targetConjugatedVerb}“, ne „${secondTile.text}“. Zkontroluj tvar slova – v nabídce je i chyták.`
      );
    } else if (!isConjugatedVerbInSecondPos) {
      // Case A: V2 Rule Violated
      setErrorBadge(verbIdx === 1 ? COURSE_TEXT.v2Badge : 'CHYBA V POŘADÍ SLOVESA');
      setErrorExplanation(
        `Chyba ve slovosledu: Časované sloveso „${targetConjugatedVerb}“ musí být ${verbIdx + 1}. kartičkou ve větě! Na tuto pozici jsi dal(a) „${
          secondTile ? secondTile.text : 'nic'
        }“.`
      );
    } else if (userWords.length > targetWords.length) {
      // Case B: Extra / Distractor Word Used
      setErrorBadge('SLOVO NAVÍC');
      setErrorExplanation(
        COURSE_TEXT.extraWord
      );
    } else {
      // Case C: Wrong Vocabulary / Word Order
      setErrorBadge('CHYBA VE SLOVÍČKU / POŘADÍ');
      setErrorExplanation(
        'Časované sloveso máš na správném místě, ale použil(a) jsi nesprávné slovíčko (chyták) nebo jsi přehodil(a) zbytek věty.'
      );
    }

    setStatus('error');
  };

  const handleNextExercise = () => {
    if (mode === 'levelcheck') {
      if (exIndex < lesson.exercises.length - 1) {
        if ((stages[exIndex + 1] ?? 0) !== (stages[exIndex] ?? 0)) setStageMistakes(0);
        setExIndex((prev) => prev + 1);
      } else {
        setLevelResult(Math.max(...stages, 0) + 1);
      }
      return;
    }
    if (exIndex < lesson.exercises.length - 1) {
      setExIndex((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleRetryCurrent = () => {
    if (!currentExercise) return;
    setBankTiles(currentExercise.tiles);
    setSelectedTiles([]);
    setGapIdx(null);
    setStatus('idle');
    setErrorBadge(COURSE_TEXT.v2Badge);
    setErrorExplanation('');
  };

  const handleRestartLessonWithFullHearts = () => {
    setHearts(maxHearts);
    setPlacementMistakes(0);
    setPlacementFailed(false);
    setExIndex(0);
    if (lesson.exercises[0]) {
      setBankTiles(lesson.exercises[0].tiles);
    }
    setSelectedTiles([]);
    setGapIdx(null);
    setStatus('idle');
  };

  const progressPercent = Math.round(
    ((exIndex + (status === 'correct' ? 1 : 0.25)) / lesson.exercises.length) *
      100
  );

  const outOfHearts = !calmMode && hearts <= 0 && mode !== 'levelcheck';

  // Statistika průběhu: každá věta nejvýš jednou za spuštění lekce (restart po srdíčkách se nepočítá znovu)
  const stepSent = React.useRef(0);
  useEffect(() => {
    stepSent.current = 0;
    missSent.current = new Set();
  }, [lesson.id]);
  useEffect(() => {
    const n = exIndex + 1;
    if (!onProgress || showIntro || n > 60 || n <= stepSent.current) return;
    stepSent.current = n;
    onProgress('step', n);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exIndex, showIntro, lesson.id]);
  useEffect(() => {
    if (outOfHearts && onProgress) onProgress('hearts');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outOfHearts]);

  return (
    <div className="w-full max-w-full sl-clipx min-h-screen bg-[#F7F9FC] dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col justify-between font-sans transition-colors">
      {showIntro && (
        <LessonIntroPanel
          lesson={lesson}
          onStart={() => {
            setShowIntro(false);
            if (!introSeen && onIntroSeen) onIntroSeen();
          }}
        />
      )}
      {/* 1. Lesson Top Bar */}
      <header className="w-full max-w-full bg-white dark:bg-slate-900 border-b-2 border-slate-200 dark:border-slate-800 px-3 sm:px-8 py-3 sm:py-4">
        <div className="max-w-3xl mx-auto flex items-center gap-2 sm:gap-4 min-w-0">
          <button
            onClick={onClose}
            title="Ukončit lekci a vrátit se na Cestu"
            className="p-1.5 sm:p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X size={24} strokeWidth={2.5} />
          </button>

          {/* Animated Progress Bar */}
          <div className="flex-1 min-w-0 h-4 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500 relative"
              style={{ width: `${Math.min(100, progressPercent)}%` }}
            >
              <div className="absolute top-0.5 left-2 right-2 h-1 bg-white/30 rounded-full" />
            </div>
          </div>

          <span className="text-xs sm:text-sm font-black text-slate-500 dark:text-slate-400 shrink-0">
            <span className="hidden sm:inline">Věta </span>
            {exIndex + 1}/{lesson.exercises.length}
          </span>

          {/* Hearts / Calm Mode Toggle Pill */}
          <button
            type="button"
            onClick={onToggleCalmMode}
            title={
              calmMode
                ? 'Klidný režim: neomezené životy. Kliknutím přepneš na 5 životů.'
                : 'Životy v lekci. Kliknutím zapneš Klidný režim s neomezenými životy.'
            }
            className={`px-2.5 sm:px-3 py-1.5 rounded-xl border-2 font-black text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
              calmMode
                ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/80 border-rose-300 dark:border-rose-700 text-rose-600 dark:text-rose-300'
            }`}
          >
            <Heart
              size={16}
              className={
                calmMode
                  ? 'fill-emerald-500 text-emerald-500'
                  : 'fill-rose-500 text-rose-500'
              }
            />
            <span>
              {calmMode ? (
                <>
                  ∞ <span className="hidden sm:inline">Klidný režim</span>
                </>
              ) : (
                `${hearts}/${maxHearts}`
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-amber-300 border border-slate-200 dark:border-slate-700 cursor-pointer shrink-0"
            title={darkMode ? 'Světlý režim' : 'Tmavý režim'}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </header>

      {levelResult !== null && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-3xl border-2 border-emerald-300 dark:border-emerald-800 border-b-4 p-6 sm:p-8 text-center space-y-4 shadow-2xl">
            <div className="text-4xl">{levelResult >= cefrOrder().length ? '🏆' : levelResult > 0 ? '🎯' : '🌱'}</div>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white">
              {levelResult >= cefrOrder().length
                ? 'Zvládl(a) jsi všechny kapitoly!'
                : levelResult > 0
                ? `Tvoje úroveň: ${cefrOrder()[levelResult - 1]}`
                : 'Začneme pěkně od začátku'}
            </h2>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {levelResult >= cefrOrder().length
                ? `Odemkneme ti všechny úrovně ${levelRange()}. Pokračovat můžeš příběhy a nekonečnými lekcemi, nebo si cokoliv zopakovat.`
                : levelResult > 0
                ? `Kapitoly do ${cefrOrder()[levelResult - 1]} ti odemkneme jako hotové a pokračovat budeš v ${cefrOrder()[levelResult]}. K přeskočeným lekcím se můžeš kdykoliv vrátit.`
                : 'V A1 přišly 2 chyby, takže nic nepřeskakujeme – první lekce tě vše naučí krok za krokem. Test můžeš kdykoliv zopakovat.'}
            </p>
            <button
              type="button"
              onClick={() => onLevelCheckEnd && onLevelCheckEnd(levelResult)}
              className="w-full py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm border-b-4 border-emerald-700 cursor-pointer"
            >
              Pokračovat
            </button>
          </div>
        </div>
      )}

      {/* Out of Hearts Modal / Placement Failed Modal */}
      {(outOfHearts || placementFailed) && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-3xl border-2 border-rose-300 dark:border-rose-800 border-b-4 p-6 sm:p-8 text-center space-y-5 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-600 flex items-center justify-center mx-auto">
              <Heart size={36} className="fill-rose-500 text-rose-500" />
            </div>

            {placementFailed ? (
              <>
                <h2 className="text-2xl font-black text-slate-800 dark:text-white">
                  Rozřazovací test nebyl splněn
                </h2>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  Pro přeskočení celé kapitoly jsou povoleny maximálně{' '}
                  <strong>2 chyby</strong>. Teď máš {placementMistakes} {placementMistakes < 5 ? 'chyby' : 'chyb'}.
                  Můžeš test zkusit znovu nebo postupovat po jednotlivých lekcích.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-black text-slate-800 dark:text-white">
                  Došly ti životy (0 / {maxHearts} ❤️)
                </h2>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                  V této lekci jsi vyčerpal(a) všech {maxHearts} srdíček. Chceš pokračovat
                  bez stresu v <strong>Klidném režimu</strong> s neomezenými životy, nebo
                  zkusit lekci znovu od začátku?
                </p>
              </>
            )}

            <div className="space-y-2.5 pt-2">
              {!placementFailed && (
                <button
                  type="button"
                  onClick={onToggleCalmMode}
                  className="w-full py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm border-b-4 border-emerald-700 cursor-pointer"
                >
                  🛡️ Zapnout Klidný režim a pokračovat
                </button>
              )}
              <button
                type="button"
                onClick={handleRestartLessonWithFullHearts}
                className="w-full py-3.5 px-5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-black text-sm border-b-4 border-sky-700 cursor-pointer"
              >
                🔄 Zkusit lekci znovu (5 ❤️)
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 px-5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-extrabold text-xs cursor-pointer"
              >
                Vrátit se na Cestu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Lesson Main Workspace */}
      <main className="flex-1 min-w-0 max-w-3xl w-full mx-auto p-4 md:p-6 flex flex-col justify-between gap-6">
        <div className="space-y-5 min-w-0">
          {/* Top Lesson Header */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {lesson.levelLabel || lesson.level} · {lesson.title}
                </span>
                {mode === 'mistakes' && (
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[11px] font-black">
                    Chybovník
                  </span>
                )}
                {mode === 'practice' && (
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-[11px] font-black">
                    Procvičování
                  </span>
                )}
                {mode === 'levelcheck' && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[11px] font-black">
                    Umím věty • kapitola {cefrOrder()[stages[exIndex] ?? 0]} (chyby v kapitole: {stageMistakes} / 2)
                  </span>
                )}
                {mode === 'placement' && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-[11px] font-black">
                    Rozřazovací test (Chyby: {placementMistakes} / 2)
                  </span>
                )}
              </div>
              <h1 className="text-lg sm:text-2xl font-black text-slate-800 dark:text-white leading-tight">
                {isListeningActive ? `🎧 Slož, co slyšíš` : `Slož ${LNG.adjF} větu`}
              </h1>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setShowFormulaHint((prev) => !prev)}
                aria-label={showFormulaHint ? 'Skrýt větný vzorec' : 'Zobrazit větný vzorec'}
                title={showFormulaHint ? 'Skrýt větný vzorec' : 'Větný vzorec: nápověda bez prozrazení slovíček'}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-colors cursor-pointer ${
                  showFormulaHint
                    ? 'bg-amber-400 text-slate-900'
                    : 'bg-amber-100 dark:bg-amber-950 hover:bg-amber-200 dark:hover:bg-amber-900'
                }`}
              >
                💡
              </button>
              <button
                type="button"
                onClick={handleTriggerDemoWordOrderError}
                aria-label="Ukázka chyby ve slovosledu"
                title="Ukázka chyby ve slovosledu (sloveso mimo 2. místo)"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-rose-100 dark:bg-rose-950 hover:bg-rose-200 dark:hover:bg-rose-900 text-rose-700 dark:text-rose-300 transition-colors cursor-pointer"
              >
                <Eye size={18} />
              </button>
              {mode === 'standard' && (
                <button
                  type="button"
                  onClick={() => setShowIntro(true)}
                  aria-label="Jak to funguje"
                  title="Jak to funguje: vysvětlení lekce, větné skladby a ovládání"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-emerald-100 dark:bg-emerald-950 hover:bg-emerald-200 dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-300 transition-colors cursor-pointer"
                >
                  <HelpCircle size={19} />
                </button>
              )}
            </div>
          </div>

          {germanVoice === 'no' && Boolean(currentExercise?.isListeningChallenge) && (
            <div className="rounded-2xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/60 p-4 text-sm font-semibold text-amber-900 dark:text-amber-200">
              ⚠️ Tvůj prohlížeč nenabízí {LNG.adjPl.replace(/ých$/, 'ý')} hlas, takže tuto poslechovou větu dostaneš jako běžný překlad a přehrávání výslovnosti nemusí fungovat. Pomůže doinstalovat {LNG.adjPl.replace(/ých$/, 'ý')} hlas v nastavení systému (jazyk / převod textu na řeč) nebo zkusit jiný prohlížeč.
            </div>
          )}
          {IS_IOS && isListeningActive && (
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400 text-center">
              🔕 Na iPhonu výslovnost neuslyšíš, když je zapnutý tichý režim (přepínač nebo tlačítko na boku telefonu).
            </p>
          )}
          {/* Prompt Area: Either Listening Challenge OR Standard Czech-to-German Prompt */}
          {isListeningActive ? (
            <div className="bg-gradient-to-r from-sky-50 via-indigo-50 to-sky-50 dark:from-slate-900 dark:via-indigo-950/40 dark:to-slate-900 rounded-3xl border-2 border-sky-300 dark:border-sky-800 border-b-4 border-b-sky-400 dark:border-b-sky-950 p-6 space-y-4 shadow-xs">
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <button
                  type="button"
                  onClick={() =>
                    speakGerman(currentExercise.correctGerman.join(' '))
                  }
                  title={`Přehrát ${LNG.adjF} větu`}
                  className="w-20 h-20 rounded-3xl bg-sky-500 hover:bg-sky-400 text-white border-b-4 border-sky-700 active:border-b-0 active:translate-y-1 flex items-center justify-center shrink-0 transition-all cursor-pointer shadow-md"
                >
                  <Volume2 size={38} />
                </button>

                <div className="text-center sm:text-left space-y-2 flex-1">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-200/80 dark:bg-sky-900 text-sky-900 dark:text-sky-200 text-[11px] font-black uppercase">
                    🎧 Poslechové cvičení ({COURSE_LANG} TTS)
                  </span>
                  <p className="text-base sm:text-lg font-black text-slate-800 dark:text-white">
                    Klikni na reproduktor, poslechni si {LNG.adjF} větu a
                    poskládej ji z kartiček.
                  </p>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        speakGerman(currentExercise.correctGerman.join(' '))
                      }
                      className="px-3.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-extrabold text-xs cursor-pointer"
                    >
                      🔊 Přehrát znovu
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        speakGerman(currentExercise.correctGerman.join(' '), true)
                      }
                      className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-sky-300 dark:border-sky-700 text-sky-800 dark:text-sky-200 font-extrabold text-xs cursor-pointer"
                    >
                      🐢 Přehrát pomalu
                    </button>
                  </div>
                </div>
              </div>

              {/* CRITICAL UX REQUIREMENT: Fallback button directly below audio prompt */}
              <div className="pt-3 border-t border-sky-200/80 dark:border-slate-800 flex justify-center sm:justify-start">
                <button
                  type="button"
                  onClick={onMuteListening15Min}
                  className="px-4 py-2.5 rounded-2xl bg-white/90 dark:bg-slate-800 hover:bg-amber-50 dark:hover:bg-slate-700 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer shadow-2xs"
                >
                  <span>
                    🔇 Nemohu teď poslouchat (Přepnout na klasický překlad)
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-4 sm:p-5 flex items-center gap-4 shadow-xs">
              <button
                type="button"
                onClick={() =>
                  speakGerman(currentExercise.correctGerman.join(' '))
                }
                title={`Poslechnout si ${LNG.adjF} výslovnost`}
                className="w-12 h-12 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white border-b-4 border-sky-700 active:border-b-0 active:translate-y-1 flex items-center justify-center shrink-0 transition-all cursor-pointer"
              >
                <Volume2 size={24} />
              </button>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-0.5">
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Přelož do {LNG.gen}:
                  </span>
                  {Date.now() < listeningMutedUntil && (
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                      🔇 Poslech vypnut na 15 min
                    </span>
                  )}
                </div>
                <p className="text-lg sm:text-xl font-black text-slate-800 dark:text-white">
                  „{currentExercise.czechPrompt}“
                </p>
              </div>
            </div>
          )}

          {/* Toggle Button Above the Drop Zone: "💡 Zobrazit nápovědu (Větný vzorec)" */}
          <div className="space-y-3">

            {/* Optional Spoiler-Free Grammar Formula Helper (ONLY grammatical structure & Czech guiding questions) */}
            {showFormulaHint && (
              <div className="bg-amber-50/95 dark:bg-amber-950/50 border-2 border-amber-200 dark:border-amber-800 rounded-2xl p-4 transition-all">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    <Lightbulb
                      size={15}
                      className="fill-amber-400 text-amber-600 dark:text-amber-300"
                    />
                    <span>Vizuální větný vzorec (bez prozrazení slovíček):</span>
                  </div>
                  <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 hidden sm:inline">
                    Červené sloveso patří na {(currentExercise.verbIndex ?? 1) + 1}. místo
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {formulaSteps.map((step, idx) => {
                    const badgeStyle =
                      step.pos === 'any'
                        ? 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                        : POS_CONFIG[step.pos].badgeClass;
                    return (
                      <React.Fragment key={step.slot}>
                        <div
                          className={`px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold flex items-center gap-1.5 ${badgeStyle}`}
                        >
                          <span>
                            [{step.slot} ({step.guidingQuestion})]
                          </span>
                        </div>
                        {idx < formulaSteps.length - 1 && (
                          <span className="font-black text-amber-700 dark:text-amber-400">
                            +
                          </span>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Answer Drop Zone where clicked word tiles line up */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 px-4 py-3 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Tvoje věta
                </span>
                {selectedTiles.length > 0 && (
                  <button
                    type="button"
                    onClick={handleRetryCurrent}
                    className="text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw size={13} />
                    <span>Vymazat</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 min-h-[56px] py-2 border-b-2 border-slate-200 dark:border-slate-700">
                {selectedTiles.length === 0 ? (
                  <div className="text-slate-500 dark:text-slate-400 font-bold text-sm flex items-center gap-2">
                    <span>
                      Ťukej na kartičky dole ve správném pořadí. Kliknutím na slovo ho vrátíš.
                    </span>
                  </div>
                ) : (
                  selectedTiles.flatMap((tile, i) => {
                    const hasGap = gapIdx !== null && gapIdx < selectedTiles.length;
                    const idx = hasGap && i >= (gapIdx as number) ? i + 1 : i;
                    const posStyle = POS_CONFIG[tile.pos];
                    const vIdx = currentExercise.verbIndex ?? 1;
                    const isSecondPos = idx === vIdx;
                    const isCorrectConjugatedVerb =
                      tile.text === currentExercise.correctGerman[vIdx];
                    const btn = (
                      <button
                        key={tile.id}
                        type="button"
                        onClick={() => handleRemoveFromAnswer(tile)}
                        className={`group relative px-4 py-2.5 rounded-2xl font-extrabold text-base transition-all active:translate-y-0.5 cursor-pointer flex items-center gap-2 ${posStyle.selectedTileClass}`}
                      >
                        <span className="text-[10px] font-black px-1.5 py-0.5 rounded-md bg-white/70 dark:bg-slate-950/60 text-slate-600 dark:text-slate-300">
                          {idx + 1}.
                        </span>
                        <span>{tile.text}</span>
                        {isSecondPos && (
                          <span
                            className={`text-[10px] font-black px-1.5 py-0.5 rounded-md ${
                              isCorrectConjugatedVerb
                                ? 'bg-emerald-500 text-white'
                                : 'bg-rose-500 text-white'
                            }`}
                          >
                            {vIdx + 1}. místo
                          </span>
                        )}
                      </button>
                    );
                    const hole = (
                      <span
                        key="gap"
                        data-gap
                        className="px-4 py-2.5 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-600 text-slate-400 font-extrabold text-base"
                      >
                        {(gapIdx as number) + 1}. ?
                      </span>
                    );
                    return hasGap && i === gapIdx ? [hole, btn] : [btn];
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Word Bank with clickable German word tiles + Context-Only Color Legend */}
        <div className="space-y-3">
          <div className="bg-slate-100/80 dark:bg-slate-900/90 border-2 border-slate-200/80 dark:border-slate-800 rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-center gap-3 min-h-[104px]">
            {bankTiles.map((tile) => {
              const posStyle = POS_CONFIG[tile.pos];
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handleSelectFromBank(tile)}
                  className={`px-4 py-3 rounded-2xl font-extrabold text-base shadow-sm active:border-b-0 active:translate-y-1 transition-all cursor-pointer flex items-center justify-center ${posStyle.tileClass}`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${posStyle.dotClass}`} />
                    <span>{tile.text}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Context-Only Legend: Rendered ONLY inside an active lesson */}
          <div className="p-3.5 sm:p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border-2 border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-1.5">
                Slovní druhy ve větě
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold">
                <span className="flex items-center gap-1.5 text-sky-900 dark:text-sky-200">
                  <span className="w-3 h-3 rounded-md bg-sky-400 border border-sky-600 shrink-0" />
                  <span>Modrá: Jména a zájmena</span>
                </span>
                <span className="flex items-center gap-1.5 text-rose-900 dark:text-rose-200">
                  <span className="w-3 h-3 rounded-md bg-rose-400 border border-rose-600 shrink-0" />
                  <span>Červená: Slovesa{ACTIVE_COURSE === 'de' ? ' (2. místo)' : ''}</span>
                </span>
                <span className="flex items-center gap-1.5 text-amber-900 dark:text-amber-200">
                  <span className="w-3 h-3 rounded-md bg-amber-400 border border-amber-600 shrink-0" />
                  <span>Žlutá: Předložky a příd. jm.</span>
                </span>
              </div>
            </div>

            {ACTIVE_COURSE === 'de' && (
            <div className="sm:border-l sm:border-slate-200 sm:dark:border-slate-800 sm:pl-4">
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-400 mb-1.5">
                Rody členů (der / die / das)
              </p>
              <div className="flex items-center gap-1.5 text-[11px] font-black">
                <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200 border border-sky-300">
                  der
                </span>
                <span className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200 border border-rose-300">
                  die
                </span>
                <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200 border border-emerald-300">
                  das
                </span>
              </div>
            </div>
            )}
          </div>
        </div>
      </main>

      {/* 3. Bottom Action Bar */}
      <footer
        className={`sl-bar px-4 sm:px-8 py-5 transition-colors ${
          status === 'idle'
            ? 'border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
            : status === 'correct'
            ? 'sl-sheet border-t-2 bg-emerald-100 dark:bg-emerald-950/90 border-emerald-300 dark:border-emerald-800'
            : 'sl-sheet border-t-2 bg-rose-100 dark:bg-rose-950/90 border-rose-300 dark:border-rose-800'
        }`}
      >
        <div className="max-w-3xl mx-auto">
          {status === 'idle' && (
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleTriggerDemoWordOrderError}
                className="hidden sm:inline-flex items-center gap-2 px-4 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 font-extrabold text-sm transition-colors cursor-pointer"
              >
                <HelpCircle size={18} />
                <span>Zobrazit vzorovou chybu</span>
              </button>

              <button
                type="button"
                disabled={selectedTiles.length === 0}
                onClick={handleCheckAnswer}
                className={`w-full sm:w-auto sm:min-w-[220px] ml-auto py-4 px-8 rounded-2xl font-black text-base transition-all ${
                  selectedTiles.length === 0
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 border-b-4 border-slate-300 dark:border-slate-950 cursor-not-allowed'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-white border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 cursor-pointer shadow-sm'
                }`}
              >
                Zkontrolovat
              </button>
            </div>
          )}

          {status === 'correct' && (
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3.5">
                <div className="sl-check bg-emerald-500 text-white">
                  <Check size={26} strokeWidth={3.5} />
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-xl font-black text-emerald-900 dark:text-emerald-200">
                    {PRAISE[exIndex % PRAISE.length]} {COURSE_TEXT.correct.replace(/^Výborně!\s*/, '')}
                  </h3>
                  <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                    <ColorCodedGermanWord
                      text={currentExercise.correctGerman.join(' ')}
                    />
                    . – Červené sloveso stojí přesně na {(currentExercise.verbIndex ?? 1) + 1}. místě.
                  </p>
                  {isListeningActive && (
                    <p className="text-sm font-extrabold text-slate-700 dark:text-slate-200">
                      🇨🇿 Překlad: „{currentExercise.czechPrompt}“
                    </p>
                  )}
                  <TapTranslateSentence words={currentExercise.correctGerman} />
                  {buildNote && <p className="text-xs font-black text-amber-700 dark:text-amber-300">{buildNote}</p>}
                  {currentExercise.articleNote && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-emerald-300 dark:border-emerald-700 text-xs font-extrabold text-slate-700 dark:text-slate-200">
                      <span>🎨 Rod podstatného jména:</span>
                      <ColorCodedGermanWord text={currentExercise.articleNote} />
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleNextExercise}
                className="w-full px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-base uppercase tracking-wide border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all cursor-pointer"
              >
                Pokračovat
              </button>
            </div>
          )}

          {status === 'error' && (
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3.5">
                <div className="sl-check bg-rose-500 text-white">
                  <AlertCircle size={26} />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-100 text-xs font-black uppercase">
                    {errorBadge}
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-rose-950 dark:text-rose-100">
                    {errorExplanation}
                  </h3>
                  <p className="text-xs sm:text-sm font-extrabold text-rose-700 dark:text-rose-300">{CHEER_UP[exIndex % CHEER_UP.length]}</p>
                  <p className="text-xs sm:text-sm font-bold text-rose-800 dark:text-rose-300">
                    Správné pořadí:{' '}
                    <span className="underline decoration-2 font-black">
                      <ColorCodedGermanWord
                        text={currentExercise.correctGerman.join(' ')}
                      />
                    </span>
                  </p>
                  <TapTranslateSentence words={currentExercise.correctGerman} />
                  {currentExercise.articleNote && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-rose-300 dark:border-rose-700 text-xs font-extrabold text-slate-700 dark:text-slate-200">
                      <span>🎨 Pomůcka k rodu (der/die/das):</span>
                      <ColorCodedGermanWord text={currentExercise.articleNote} />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRetryCurrent}
                  className="w-full px-6 py-4 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white font-black text-base uppercase tracking-wide border-b-4 border-rose-700 active:border-b-0 active:translate-y-1 transition-all cursor-pointer"
                >
                  Opravit větu
                </button>
              </div>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}

