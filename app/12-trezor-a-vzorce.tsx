// ============================================================================
// 5A. FULL 2000 WORDS VOCABULARY VAULT ("TREZOR SLOVÍČEK") + DER/DIE/DAS COLORS
// ============================================================================
function VocabularyVaultView({
  vocabList,
  masteredSet,
  practicingSet,
  mistakesCount,
  mistakeWords,
  onStartMistakePractice,
  onSetWordMastery,
  onStartVocabTest,
  reviewDueCount,
  onStartReview,
  matchCounts,
  matchLevels,
  onStartMatch,
  onDialogXp
}: {
  matchCounts: { mine: number; review: number; level: Record<string, number> };
  matchLevels: CefrLevel[];
  onStartMatch: (source: MatchSource, level: CefrLevel, pairs: number) => void;
  /** Dialogy ze života (jen přihlášení; bez něj se karta neukáže) */
  onDialogXp?: (xp: number) => void;
  reviewDueCount: number;
  onStartReview: () => void;
  vocabList: VocabWord[];
  masteredSet: Set<number>;
  practicingSet: Set<number>;
  mistakesCount: number;
  mistakeWords: string[];
  onStartMistakePractice: () => void;
  onSetWordMastery: (wordId: number, status: MasteryStatus) => void;
  onStartVocabTest: (level: CefrLevel) => void;
}) {
  const [levelFilter, setLevelFilter] = useState<'all' | CefrLevel>('all');
  const levelCount = (l: CefrLevel) => vocabList.filter((w) => w.level === l).length;
  const [posFilter, setPosFilter] = useState<'all' | PartOfSpeech>('all');
  const [masteryFilter, setMasteryFilter] = useState<'all' | MasteryStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 24;

  // Reset pagination when filters change
  useEffect(() => {
    setPage(1);
  }, [levelFilter, posFilter, masteryFilter, searchQuery]);

  const getWordStatus = (id: number): MasteryStatus => {
    if (masteredSet.has(id)) return 'mastered';
    if (practicingSet.has(id)) return 'practicing';
    return 'unknown';
  };

  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return vocabList.filter((w) => {
      if (levelFilter !== 'all' && w.level !== levelFilter) return false;
      if (posFilter !== 'all' && w.pos !== posFilter) return false;
      if (masteryFilter !== 'all' && getWordStatus(w.id) !== masteryFilter)
        return false;
      if (q) {
        const matchDe = w.de.toLowerCase().includes(q);
        const matchCz = w.cz.toLowerCase().includes(q);
        const matchRank = `#${w.rank}` === q || String(w.rank) === q;
        return matchDe || matchCz || matchRank;
      }
      return true;
    });
  }, [vocabList, levelFilter, posFilter, masteryFilter, searchQuery, masteredSet, practicingSet]);

  const totalPages = Math.max(1, Math.ceil(filteredWords.length / PAGE_SIZE));
  const currentSlice = filteredWords.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const masteredCount = masteredSet.size;
  const practicingCount = practicingSet.size;
  const unknownCount = Math.max(0, vocabTotal() - masteredCount - practicingCount);

  return (
    <div className="w-full max-w-5xl mx-auto min-w-0 space-y-6">
      {/* Top Progress Ring Banner */}
      <div className="w-full min-w-0 bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-5 sm:p-8 flex flex-col md:flex-row items-center gap-6 sm:gap-8 shadow-sm">
        <ProgressRing2000 mastered={masteredCount} total={vocabTotal()} size={110} />

        <div className="flex-1 min-w-0 text-center md:text-left space-y-2.5">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white">
            Trezor {vocabTotal()} {LNG.adjPl} slovíček
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium max-w-2xl">
            Slovník nejdůležitějších slov rozdělený do úrovní{' '}
            {(() => { let from = 1; return cefrOrder().map((l) => { const n = levelCount(l); const t = `${l} (${from}–${from + n - 1})`; from += n; return t; }).join(', '); })()}.{' '}
            {COURSE_TEXT.vaultLegend}
          </p>

          {/* Mastery Status Summary Pills + Article Color Legend */}
          <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-1">
            <span className="px-3 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold">
              ✅ Ovládnuto: {masteredCount}
            </span>
            <span className="px-3 py-1 rounded-xl bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-extrabold">
              ⏳ Procvičuji: {practicingCount}
            </span>
            <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-extrabold">
              ⚪ Neznámé: {unknownCount}
            </span>
          </div>

          {/* Color-coded German articles legend (der / die / das) – jen u němčiny */}
          {ACTIVE_COURSE === 'de' && (
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-2 pt-1">
            <span className="text-xs font-black text-slate-500 dark:text-slate-400">Rody:</span>
            <span className="px-2.5 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-200 border border-sky-300 dark:border-sky-700 text-xs font-black">
              der · mužský
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-200 border border-rose-300 dark:border-rose-700 text-xs font-black">
              die · ženský
            </span>
            <span className="px-2.5 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-700 text-xs font-black">
              das · střední
            </span>
          </div>
          )}
        </div>

        {/* Dedicated "Chybovník (Trénink chyb)" Button inside Vocabulary Vault */}
        <div className="shrink-0 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => onStartVocabTest(levelFilter === 'all' ? 'A1' : levelFilter)}
            className="px-5 py-3.5 rounded-2xl border-2 border-b-4 font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer bg-sky-500 hover:bg-sky-400 text-white border-sky-700 shadow-sm"
          >
            <Target size={16} />
            <span>Test slovíček {levelFilter === 'all' ? 'A1' : levelFilter} (10 otázek)</span>
          </button>
          <button
            type="button"
            onClick={onStartReview}
            disabled={reviewDueCount === 0}
            className="px-5 py-3.5 rounded-2xl border-2 border-b-4 font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer bg-violet-600 hover:bg-violet-500 text-white border-violet-800 shadow-sm disabled:bg-slate-100 disabled:dark:bg-slate-800 disabled:text-slate-500 disabled:border-slate-300 disabled:dark:border-slate-700 disabled:cursor-default"
          >
            <RefreshCw size={16} />
            <span>{reviewDueCount > 0 ? `Opakování (${reviewDueCount} k zopakování)` : 'Opakování: dnes vše hotovo ✓'}</span>
          </button>
          <button
            type="button"
            onClick={onStartMistakePractice}
            className={`px-5 py-3.5 rounded-2xl border-2 border-b-4 font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer ${
              mistakesCount > 0
                ? 'bg-rose-600 hover:bg-rose-500 text-white border-rose-800 shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-rose-50'
            }`}
          >
            <RotateCcw size={16} />
            <span>Chybovník (Trénink chyb: {mistakesCount})</span>
          </button>
          {mistakeWords.length > 0 && (
            <span className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
              Problémová slova: {mistakeWords.slice(0, 4).join(', ')}
            </span>
          )}
        </div>
      </div>

      <WordMatchCard counts={matchCounts} levels={matchLevels} onStart={onStartMatch} />
      {onDialogXp && <DialogsCard onReward={onDialogXp} />}

      {/* Multi-Dimensional Filter Panel */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* CEFR Level Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', ...cefrOrder()] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setLevelFilter(lvl)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 transition-all cursor-pointer ${
                  levelFilter === lvl
                    ? 'bg-emerald-500 text-white border-emerald-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                }`}
              >
                {lvl === 'all' ? `Všechny úrovně (${vocabTotal()})` : `Úroveň ${lvl} (${levelCount(lvl)})`}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 min-w-0">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Hledat z ${vocabTotal()} slov (${LNG.adv}, česky, #pořadí)…`}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-700 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Mastery Status & Part of Speech Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          {/* Mastery Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'Všechny stavy' },
                { id: 'unknown', label: 'Neznámé' },
                { id: 'practicing', label: 'Procvičuji' },
                { id: 'mastered', label: 'Ovládnuto' }
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                onClick={() => setMasteryFilter(st.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                  masteryFilter === st.id
                    ? 'bg-slate-800 dark:bg-white text-white dark:text-slate-900 border-slate-800 dark:border-white'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* POS Filter */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setPosFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                posFilter === 'all'
                  ? 'bg-slate-800 dark:bg-white text-white dark:text-slate-900 border-slate-800'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              Všechny druhy
            </button>
            <button
              onClick={() => setPosFilter('noun')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                posFilter === 'noun'
                  ? 'bg-sky-500 text-white border-sky-600'
                  : 'bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 border-sky-200 dark:border-sky-800'
              }`}
            >
              🟦 Jména
            </button>
            <button
              onClick={() => setPosFilter('verb')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                posFilter === 'verb'
                  ? 'bg-rose-500 text-white border-rose-600'
                  : 'bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200 border-rose-200 dark:border-rose-800'
              }`}
            >
              🟥 Slovesa
            </button>
            <button
              onClick={() => setPosFilter('adj_prep')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                posFilter === 'adj_prep'
                  ? 'bg-amber-500 text-white border-amber-600'
                  : 'bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-800'
              }`}
            >
              🟨 Příd. jm. / Předložky
            </button>
          </div>
        </div>
      </div>

      {/* Results Count & Top Pagination Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <span className="text-xs sm:text-sm font-extrabold text-slate-500 dark:text-slate-400">
          Zobrazeno {currentSlice.length} z {filteredWords.length} nalezených
          slovíček (strana {page} z {totalPages})
        </span>

        <div className="flex items-center gap-2">
          <button aria-label="Předchozí"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="p-2 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-xs font-black px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800">
            {page} / {totalPages}
          </span>
          <button aria-label="Další"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="p-2 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Vocabulary Cards Grid with Color-Coded German Articles (der/die/das) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentSlice.map((word) => {
          const posStyle = POS_CONFIG[word.pos];
          const status = getWordStatus(word.id);

          return (
            <div
              key={word.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-4 flex flex-col justify-between gap-3 transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => speakGerman(word.de)}
                    title="Přehrát výslovnost"
                    className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-sky-100 dark:hover:bg-sky-900 text-slate-600 dark:text-slate-300 hover:text-sky-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <Volume2 size={18} />
                  </button>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-base sm:text-lg font-black text-slate-800 dark:text-white">
                        <ColorCodedGermanWord text={word.de} />
                      </span>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                        #{word.rank}
                      </span>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        {word.level}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                      {word.cz}
                    </p>
                    {word.forms && (
                      <p className="text-xs font-bold text-sky-700 dark:text-sky-300 mt-0.5">
                        {word.forms}
                      </p>
                    )}
                    {word.more && (
                      <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5">
                        Také: {word.more}
                      </p>
                    )}
                  </div>
                </div>

                <span
                  className={`text-[10px] font-extrabold px-2.5 py-1 rounded-xl border shrink-0 ${posStyle.badgeClass}`}
                >
                  {posStyle.shortLabel}
                </span>
              </div>

              {word.exampleDe && (
              <div className="bg-slate-50 dark:bg-slate-800/70 rounded-xl p-3 border border-slate-100 dark:border-slate-800 text-xs space-y-0.5">
                <p className="font-extrabold text-slate-700 dark:text-slate-200">
                  „<ColorCodedGermanWord text={word.exampleDe} />“
                </p>
                <p className="font-semibold text-slate-400 dark:text-slate-400">
                  {word.exampleCz}
                </p>
              </div>
              )}

              {/* 3-State Mastery Selector: Neznámé / Procvičuji / Ovládnuto */}
              <div className="flex items-center justify-between pt-1 gap-2">
                <span className="text-[11px] font-bold text-slate-400 truncate">
                  {word.category}
                </span>

                <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => onSetWordMastery(word.id, 'unknown')}
                    className={`px-2 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                      status === 'unknown'
                        ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-2xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    Neznámé
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetWordMastery(word.id, 'practicing')}
                    className={`px-2 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                      status === 'practicing'
                        ? 'bg-amber-500 text-white shadow-2xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-amber-600'
                    }`}
                  >
                    Procvičuji
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetWordMastery(word.id, 'mastered')}
                    className={`px-2 py-1 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                      status === 'mastered'
                        ? 'bg-emerald-500 text-white shadow-2xs'
                        : 'text-slate-500 dark:text-slate-400 hover:text-emerald-600'
                    }`}
                  >
                    Ovládnuto
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-4">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 font-extrabold text-xs disabled:opacity-40 cursor-pointer"
          >
            Předchozí strana
          </button>
          <span className="text-xs font-black px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            Strana {page} z {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 font-extrabold text-xs disabled:opacity-40 cursor-pointer"
          >
            Další strana
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 5B. GRAMMAR PATTERNS VIEW ("VĚTNÉ VZORCE")
// ============================================================================
function GrammarPatternsView({
  onStartPractice
}: {
  onStartPractice: () => void;
}) {
  return (
    <div className="w-full max-w-4xl mx-auto min-w-0 space-y-6 sm:space-y-8">
      <div className="w-full min-w-0 bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 text-xs font-black uppercase">
            <Layers size={14} />
            Skladba vět vizuálně ({levelRange()})
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white">
            Přehled {LNG.adjPl} větných vzorců
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium max-w-xl">
            {COURSE_TEXT.patternsSubtitle}
          </p>
        </div>

        <button
          onClick={onStartPractice}
          className="shrink-0 px-5 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all flex items-center gap-2 cursor-pointer"
        >
          <span>Trénovat vzorce v lekci</span>
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="space-y-6">
        {GRAMMAR_PATTERNS.map((pat) => (
          <div
            key={pat.id}
            className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-black text-slate-800 dark:text-white">
                {pat.title}
              </h2>
              <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-extrabold">
                {pat.badge}
              </span>
            </div>

            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              {pat.description}
            </p>

            {/* Visual Formula Sequence */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border-2 border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-2.5">
              {pat.blocks.map((b, idx) => (
                <React.Fragment key={idx}>
                  <button
                    onClick={() => speakGerman(b.word)}
                    className={`px-4 py-2.5 rounded-2xl text-left transition-transform hover:scale-[1.02] cursor-pointer ${
                      POS_CONFIG[b.pos].tileClass
                    }`}
                  >
                    <span className="block text-[10px] font-black uppercase tracking-wider opacity-70">
                      [{b.slot}]
                    </span>
                    <span className="text-base font-black">{b.word}</span>
                  </button>
                  {idx < pat.blocks.length - 1 && (
                    <span className="text-slate-400 font-black text-lg">+</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-500 dark:text-slate-400 pt-1">
              <span>🇨🇿 Přirozený český překlad: „{pat.cz}“</span>
              <button
                onClick={() =>
                  speakGerman(pat.blocks.map((b) => b.word).join(' '))
                }
                className="text-sky-600 dark:text-sky-400 hover:text-sky-700 font-extrabold flex items-center gap-1 cursor-pointer"
              >
                <Volume2 size={16} />
                <span>Přehrát celou větu</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

