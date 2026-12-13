// ============================================================================
// 3. MAIN DASHBOARD ("CESTA" - 20 LEVELS A1-B2 + DAILY GOAL + MISTAKE TRACKER + PLACEMENT TEST)
// ============================================================================
/** Karta Věta dne: tlačítko + dnešní žebříček */
function DailyCard({ currentUser, onStart, refreshKey }: { currentUser: UserAccount; onStart: () => void; refreshKey: number }) {
  type Board = { total: number; top: { name: string; ms: number; firstTry: boolean; isMe: boolean }[]; mine: { ms: number; firstTry: boolean; rank: number } | null };
  const [board, setBoard] = useState<Board | null>(null);
  const isGuest = normalizeRole(currentUser.role) === 'Host';
  useEffect(() => {
    let alive = true;
    window
      .fetch(`./api/daily.php?course=${ACTIVE_COURSE}`, { credentials: 'same-origin', headers: { Accept: 'application/json' } })
      .then((r) => r.json())
      .then((j) => alive && j && j.ok && Array.isArray(j.top) && setBoard(j))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [refreshKey]);
  const today = isoToday();
  const done = Boolean(board?.mine) || currentUser.dailyChallengeDate === today;
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2.5" aria-label="Věta dne">
      <div className="flex items-center justify-between gap-2">
        <p className="font-black text-slate-800 dark:text-white">⭐ Věta dne</p>
        {board && <span className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400">dnes ji složilo {board.total}</span>}
      </div>
      {board?.mine ? (
        <p className="text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
          ✅ Hotovo za {formatSeconds(board.mine.ms)}{board.mine.firstTry ? ' bez chyby' : ''} – {board.mine.rank}. místo. Zítra čeká nová věta.
        </p>
      ) : (
        <button
          type="button"
          onClick={onStart}
          className="w-full px-4 py-3 rounded-2xl border-b-4 font-black text-sm bg-amber-400 hover:bg-amber-300 text-amber-950 border-amber-600 cursor-pointer active:border-b-0 active:translate-y-1"
        >
          {isGuest ? '🔒 Věta dne – jen s účtem' : done ? 'Zkusit znovu (bez XP)' : 'Složit větu dne (+15 XP)'}
        </button>
      )}
      {isGuest && <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">Věta dne se skládá jen s účtem – registrace je zdarma a zapíšeš se do žebříčku.</p>}
      {board && board.top.length > 0 && (
        <ol className="space-y-1">
          {board.top.slice(0, 5).map((r, i) => (
            <li key={i} className={`flex items-center justify-between gap-2 text-xs font-extrabold ${r.isMe ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-300'}`}>
              <span className="truncate">{i + 1}. {r.name}{r.firstTry ? ' ✨' : ''}</span>
              <span className="whitespace-nowrap">{formatSeconds(r.ms)}</span>
            </li>
          ))}
        </ol>
      )}
      {board && board.top.length > 0 && <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400">✨ = bez chyby. Nejdřív ti, kdo neudělali chybu, pak podle času. Jménem jsou vidět jen hráči s veřejným profilem v žebříčku.</p>}
    </div>
  );
}

function CestaDashboardView({
  currentUser,
  lessons,
  masteredWordsCount,
  onStartLesson,
  onStartMistakePractice,
  onStartPlacementTest,
  onStartLevelCheck,
  onOpenGuidebook,
  onNavigate,
  onStartVocabTest,
  onStartVocabPlacement,
  celebration,
  showSupportNudge,
  onOpenSupport,
  onDismissSupportNudge,
  onCloseCelebration,
  reviewDueCount,
  reviewDoneToday,
  onStartReview,
  onStartDaily,
  onStartListening,
  dailyBoardKey,
  onAdventOpen,
  adventPop = true,
  onStartMix
}: {
  onStartMix: () => void;
  onAdventOpen: (day: number) => void;
  /** false = teď neukazovat samo dnešní okénko (běží návod) */
  adventPop?: boolean;
  onStartDaily: () => void;
  onStartListening: () => void;
  dailyBoardKey: number;
  reviewDueCount: number;
  reviewDoneToday: boolean;
  onStartReview: () => void;
  currentUser: UserAccount;
  lessons: LessonNode[];
  masteredWordsCount: number;
  onStartVocabTest: (level: CefrLevel) => void;
  onStartVocabPlacement: () => void;
  celebration: { title: string; xp: number; goalReached: boolean; heading?: string } | null;
  showSupportNudge: boolean;
  onOpenSupport: () => void;
  onDismissSupportNudge: () => void;
  onCloseCelebration: () => void;
  onStartLesson: (lessonId: string, custom?: LessonNode) => void;
  onStartMistakePractice: () => void;
  onStartPlacementTest: (section: Section) => void;
  onStartLevelCheck: () => void;
  onOpenGuidebook: (section: Section) => void;
  onNavigate: (
    view: 'cesta' | 'trezor' | 'vzorce' | 'profil' | 'admin' | 'lesson' | 'podpora' | 'komunita'
  ) => void;
}) {
  const completedLessons = currentUser.completedLessons;
  const rolePerms = ROLE_CONFIG[normalizeRole(currentUser.role)];
  const allUnlocked = rolePerms.allLessonsUnlocked || currentUser.unlockedAll;
  const mistakesCount = dueMistakeIds(currentUser).length;
  const isGuest = normalizeRole(currentUser.role) === 'Host';

  // Determine the next active lesson in sequence
  const activeLessonId = useMemo(() => {
    for (const lesson of lessons) {
      if (!completedLessons.includes(lesson.id)) {
        return lesson.id;
      }
    }
    // Vše hotovo → pokračovat v nekonečných úrovních nejvyšší obtížnosti, kde uživatel trénuje
    const lastSec = [...SECTIONS_DATA].reverse().find((sec) => genLevelsDone(completedLessons, sec.id) > 0) || SECTIONS_DATA[SECTIONS_DATA.length - 1];
    return `gen-${lastSec.id}-${genLevelsDone(completedLessons, lastSec.id) + 1}`;
  }, [completedLessons, lessons]);

  const dailyTarget = currentUser.dailyGoalTarget || 2;
  const todayCount = currentUser.lastLessonDate === isoToday() ? currentUser.todayCompletedCount || 0 : 0;
  const dailyRatio = Math.min(1, todayCount / dailyTarget);
  const dailyPercent = Math.round(dailyRatio * 100);
  const paceLabel =
    dailyTarget === 1
      ? 'Lehké tempo (1 lekce/den)'
      : dailyTarget === 2
      ? 'Střední tempo (2 lekce/den)'
      : 'Intenzivní tempo (3 lekce/den)';

  // Aktuální jednotka pro velkou kartu nahoře
  const heroLesson = lessons.find((l) => l.id === activeLessonId) || null;
  const heroSection =
    SECTIONS_DATA.find((sec) => sec.id === (heroLesson ? heroLesson.sectionId : activeLessonId.replace(/^gen-/, '').replace(/-\d+$/, ''))) || null;
  const heroLessons = heroSection ? lessons.filter((l) => l.sectionId === heroSection.id) : [];
  const heroTotal = heroLessons.length || 1;
  const heroDone = heroLessons.filter((l) => completedLessons.includes(l.id)).length;
  const heroRatio = Math.min(1, heroDone / heroTotal);

  const [switchingTo, setSwitchingTo] = useState<string | null>(null);

  const goalCard = (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-4 flex items-center gap-3">
      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-black text-slate-800 dark:text-white">
            {todayCount >= dailyTarget ? 'Denní cíl splněn! 🎉' : `Denní cíl · ${todayCount} / ${dailyTarget} lekce`}
          </span>
          <span className="text-[11px] font-black text-slate-400">{dailyPercent} %</span>
        </div>
        <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div className="h-2.5 rounded-full bg-amber-400 transition-all duration-700" style={{ width: `${dailyPercent}%` }} />
        </div>
        <button
          type="button"
          onClick={() => onNavigate('profil')}
          className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 hover:underline cursor-pointer"
        >
          {paceLabel} · změnit
        </button>
      </div>
      <div className="w-11 h-11 rounded-2xl bg-amber-100 dark:bg-amber-950 flex items-center justify-center shrink-0">
        <Trophy size={22} className="text-amber-600 dark:text-amber-400" />
      </div>
    </div>
  );

  const actionsCard = (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
      <button
        type="button"
        onClick={onStartMistakePractice}
        disabled={mistakesCount === 0}
        title={mistakesCount > 0 ? 'Spustit trénink vět, ve kterých jsi udělal(a) chybu' : 'Zatím nemáš v Chybovníku žádné chybné věty'}
        className={`w-full px-4 py-3 rounded-2xl border-b-4 font-black text-sm flex items-center gap-2 transition-all ${
          mistakesCount > 0
            ? 'bg-rose-500 hover:bg-rose-400 text-white border-rose-700 cursor-pointer active:border-b-0 active:translate-y-1'
            : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 border-slate-200 dark:border-slate-700 cursor-not-allowed'
        }`}
      >
        <RotateCcw size={16} />
        <span>{mistakesCount > 0 ? `Chybovník (${mistakesCount})` : 'Chybovník – zatím bez chyb ✅'}</span>
      </button>
      <button
        type="button"
        onClick={onStartVocabPlacement}
        title="Krátký test slovíček – zkušení mohou přeskočit první obtížnosti"
        className="w-full px-4 py-3 rounded-2xl border-b-4 font-black text-sm flex items-center gap-2 transition-all bg-sky-500 hover:bg-sky-400 text-white border-sky-700 cursor-pointer active:border-b-0 active:translate-y-1"
      >
        <FastForward size={16} />
        <span>Umím slovíčka – přeskočit první lekce</span>
      </button>
      <button
        type="button"
        onClick={onStartLevelCheck}
        title="5 vět z každé kapitoly A1 → B2. Dokud v kapitole neuděláš 2 chyby, jdeš dál; zvládnuté kapitoly se odemknou."
        className="w-full px-4 py-3 rounded-2xl border-b-4 font-black text-sm flex items-center gap-2 transition-all bg-violet-500 hover:bg-violet-400 text-white border-violet-700 cursor-pointer active:border-b-0 active:translate-y-1"
      >
        <Target size={16} />
        <span>Umím věty – odemknout kapitoly</span>
      </button>
      <button
        type="button"
        onClick={onStartListening}
        title="10 vět jen poslechem, bez českého zadání – z lekcí, které už máš za sebou"
        className="w-full px-4 py-3 rounded-2xl border-b-4 font-black text-sm flex items-center gap-2 transition-all bg-teal-700 hover:bg-teal-600 text-white border-teal-800 cursor-pointer active:border-b-0 active:translate-y-1"
      >
        <span aria-hidden="true">🎧</span>
        <span>Poslechový trénink</span>
      </button>
    </div>
  );
  const dailyCard = <DailyCard currentUser={currentUser} onStart={onStartDaily} refreshKey={dailyBoardKey} />;
  // Dnešní mix: jedno tlačítko na ~10 minut (chyby, opakování, kousek další lekce)
  const mixCard = isGuest ? null : (
    <button
      type="button"
      data-mix=""
      onClick={onStartMix}
      className="w-full text-left bg-violet-500 hover:bg-violet-400 text-white rounded-3xl border-b-4 border-violet-700 p-4 cursor-pointer"
    >
      <span className="block font-black text-lg">⚡ Uč se 10 minut</span>
      <span className="block text-xs font-bold text-violet-50">Dnešní mix: tvoje chyby, opakování a kousek další lekce</span>
    </button>
  );

  const langCard = (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
      <p className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Učíš se</p>
      <div className="flex flex-wrap gap-2">
        {Object.values(COURSES).filter((c) => courseVisible(c.id, currentUser)).map((c) => {
          const active = c.id === ACTIVE_COURSE;
          const ready = AVAILABLE_COURSES.includes(c.id);
          return (
            <button
              key={c.id}
              type="button"
              disabled={active || !ready}
              onClick={() => {
                setSwitchingTo(c.id);
                switchCourse(c.id, currentUser);
              }}
              className={`px-3.5 py-2 rounded-xl font-black text-sm border-2 border-b-4 ${
                active
                  ? 'bg-emerald-500 border-emerald-700 text-white cursor-not-allowed'
                  : ready
                  ? 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 cursor-pointer'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 cursor-not-allowed'
              }`}
              title={ready ? '' : 'Připravujeme'}
            >
              {c.flag} {switchingTo === c.id ? 'Přepínám…' : c.name}
              {!ready && <span className="ml-1 text-[11px] font-bold">(připravujeme)</span>}
            </button>
          );
        })}
      </div>
      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Postup a série se vedou pro každý jazyk zvlášť, XP se sčítají.</p>
    </div>
  );

  return (
    <div className="w-full max-w-6xl mx-auto min-w-0">
      {celebration && (
        <LessonCelebrationCard
          title={celebration.title}
          xp={celebration.xp}
          streak={currentUser.streak}
          goalReached={celebration.goalReached}
          heading={celebration.heading}
          showNudge={showSupportNudge}
          onOpenSupport={onOpenSupport}
          onDismissNudge={onDismissSupportNudge}
          onClose={onCloseCelebration}
        />
      )}
      {!isGuest && reviewDueCount > 0 && (
        <div data-review-card className="mb-5 p-4 sm:p-5 rounded-3xl bg-violet-50 dark:bg-violet-950/50 border-2 border-violet-200 dark:border-violet-800 border-b-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="font-black text-violet-800 dark:text-violet-200">🔁 Opakování na dnes · {reviewDueCount} {reviewDueCount === 1 ? 'slovíčko' : reviewDueCount < 5 ? 'slovíčka' : 'slovíček'}</p>
            <p className="text-xs font-bold text-violet-700/80 dark:text-violet-300/80">
              Slovíčka, která už umíš, ti připomeneme těsně předtím, než by se zapomněla. Splněné opakování se počítá do denního cíle.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartReview}
            className="shrink-0 px-5 py-3 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white font-black text-sm border-b-4 border-violet-800 cursor-pointer"
          >
            ZOPAKOVAT
          </button>
        </div>
      )}
      {!isGuest && reviewDueCount === 0 && reviewDoneToday && (
        <div data-review-card className="mb-5 p-4 rounded-3xl bg-emerald-50 dark:bg-emerald-950/50 border-2 border-emerald-200 dark:border-emerald-800 border-b-4 font-black text-emerald-800 dark:text-emerald-200">
          ✅ Dnešní opakování hotovo
        </div>
      )}
      {/* Nový vzhled (v4.4, podle návrhu ve Figmě): vlevo/nahoře aktuální jednotka a cesta, vpravo denní cíl a akce */}
      <div className="lg:flex lg:items-start lg:gap-6">
      <div className="flex-1 min-w-0 space-y-5">
        {/* Volba jazyka – na mobilu nahoře, na počítači v pravém sloupci */}
        {AVAILABLE_COURSES.filter((id) => courseVisible(id, currentUser)).length > 1 && (
          <div className="lg:hidden sl-seg flex items-center gap-1" role="group" aria-label="Jazyk, který se učíš">
            {Object.values(COURSES)
              .filter((c) => AVAILABLE_COURSES.includes(c.id) && courseVisible(c.id, currentUser))
              .map((c) => {
                const active = c.id === ACTIVE_COURSE;
                return (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      if (!active) {
                        setSwitchingTo(c.id);
                        switchCourse(c.id, currentUser);
                      }
                    }}
                    className={`flex-1 px-3 py-2.5 rounded-2xl font-black text-sm transition-colors ${
                      active
                        ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-sm cursor-default'
                        : 'bg-transparent text-slate-500 dark:text-slate-400 cursor-pointer'
                    }`}
                  >
                    {c.flag} {switchingTo === c.id ? 'Přepínám…' : c.name}
                  </button>
                );
              })}
          </div>
        )}

        {/* Aktuální jednotka */}
        <div className="sl-hero rounded-3xl p-5 sm:p-6 text-white space-y-3 mb-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-black uppercase tracking-wider opacity-90">
              {heroSection ? `${LEVEL_EMOJI[heroSection.level] || ''} ${heroSection.level} · Kapitola ${heroSection.order}` : 'Nekonečný trénink'}
            </span>
            {allUnlocked && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full sl-glass text-[11px] font-black uppercase">
                <Unlock size={12} />
                Vše odemčeno
              </span>
            )}
          </div>
          <div>
            <p className="text-sm font-extrabold opacity-90">{normalizeRole(currentUser.role) === 'Host' ? 'Ahoj! 👋' : `Ahoj, ${currentUser.username}! 👋`}</p>
            <h1 className="text-2xl sm:text-3xl font-black leading-tight break-words">
              {heroLesson ? heroLesson.title : heroSection ? heroSection.title : 'Další lekce'}
            </h1>
          </div>
          {heroSection && (
            <div className="flex items-center gap-3">
              <div className="flex-1 h-3 rounded-full sl-track overflow-hidden">
                <div className="h-3 rounded-full bg-amber-400 transition-all" style={{ width: `${Math.round(heroRatio * 100)}%` }} />
              </div>
              <span className="text-xs font-black whitespace-nowrap">
                {heroDone} / {heroTotal} lekcí
              </span>
            </div>
          )}
          <button
            onClick={() => onStartLesson(activeLessonId)}
            className="w-full py-3.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-sm sm:text-base uppercase tracking-wide border-b-4 border-amber-600 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play size={18} className="fill-slate-900" />
            <span>{completedLessons.length === 0 ? 'Začít 1. lekci' : 'Pokračovat v lekci'}</span>
          </button>
          <p className="text-xs font-bold opacity-85">
            Dokončeno {curatedOnly(completedLessons).length} z {lessons.length} lekcí •{' '}
            {masteredWordsCount} / {vocabTotal()} slovíček
          </p>
        </div>

        <div className="lg:hidden"><FortressPathCard currentUser={currentUser} onOpen={() => window.dispatchEvent(new CustomEvent('srma-open-view', { detail: 'pevnost' }))} /></div>
        <div className="lg:hidden">{goalCard}</div>
        <div className="lg:hidden"><ClassTaskCard currentUser={currentUser} onStartLesson={onStartLesson} /></div>
        {mixCard && <div className="lg:hidden">{mixCard}</div>}
        <div className="lg:hidden">{dailyCard}</div>
        <div className="lg:hidden"><AdventCard currentUser={currentUser} onOpen={onAdventOpen} autoPop={adventPop} /></div>
        {!isGuest && <div className="lg:hidden"><InviteFriendCard /></div>}

        <div className="lg:hidden grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={onStartMistakePractice}
            disabled={mistakesCount === 0}
            className={`px-2 py-2.5 rounded-2xl font-black text-xs border-2 ${
              mistakesCount > 0
                ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-300 border-rose-200 dark:border-rose-800 cursor-pointer'
                : 'bg-transparent text-slate-500 dark:text-slate-400 border-dashed border-slate-300 dark:border-slate-700 cursor-default'
            }`}
            title={mistakesCount > 0 ? 'Procvičit věty, ve kterých jsi udělal(a) chybu' : 'Zatím žádné chyby k procvičení'}
          >
            {mistakesCount > 0 ? `🔁 Chybovník (${mistakesCount})` : '✅ Bez chyb'}
          </button>
          <button
            type="button"
            onClick={onStartVocabPlacement}
            title="Krátký test slovíček – kdo už něco umí, může přeskočit první lekce"
            className="px-2 py-2.5 rounded-2xl font-black text-xs border-2 bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800 cursor-pointer"
          >
            ⏩ Umím slovíčka
          </button>
          <button
            type="button"
            onClick={onStartLevelCheck}
            title="5 vět z každé úrovně A1 → B2: zjistíš, kde začít"
            className="px-2 py-2.5 rounded-2xl font-black text-xs border-2 bg-white dark:bg-slate-900 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800 cursor-pointer"
          >
            🎯 Umím věty
          </button>
          <button
            type="button"
            onClick={onStartListening}
            title="10 vět jen poslechem, bez českého zadání"
            className="col-span-3 px-2 py-2.5 rounded-2xl font-black text-xs border-2 bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800 cursor-pointer"
          >
            🎧 Poslechový trénink
          </button>
        </div>

      {/* Sections & Vertical Skill Tree (5 Levels per Section, 10 Sentences per Level) */}
      <div className="space-y-12 w-full min-w-0">
        {SECTIONS_DATA.map((section) => {
          const sectionLessons = lessons.filter(
            (l) => l.sectionId === section.id
          );

          // Check if the first lesson in this section is locked for this user
          const firstSectionLesson = sectionLessons[0];
          const firstGlobalIdx = firstSectionLesson
            ? lessons.findIndex((l) => l.id === firstSectionLesson.id)
            : 0;
          const isSectionUnlocked =
            allUnlocked ||
            section.order === 1 ||
            (firstSectionLesson &&
              (completedLessons.includes(firstSectionLesson.id) ||
                (firstGlobalIdx > 0 &&
                  completedLessons.includes(lessons[firstGlobalIdx - 1].id))));

          const bannerStyles = {
            emerald: 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-100',
            blue: 'bg-sky-100 dark:bg-sky-950/70 text-sky-900 dark:text-sky-100',
            amber: 'bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-100',
            purple: 'bg-purple-100 dark:bg-purple-950/70 text-purple-900 dark:text-purple-100',
            rose: 'bg-rose-100 dark:bg-rose-950/70 text-rose-900 dark:text-rose-100'
          }[section.color];

          const guidebookBtnStyles = {
            emerald: 'bg-white dark:bg-slate-900 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300',
            blue: 'bg-white dark:bg-slate-900 border-sky-300 dark:border-sky-800 text-sky-700 dark:text-sky-300',
            amber: 'bg-white dark:bg-slate-900 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300',
            purple: 'bg-white dark:bg-slate-900 border-purple-300 dark:border-purple-800 text-purple-700 dark:text-purple-300',
            rose: 'bg-white dark:bg-slate-900 border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300'
          }[section.color];

          return (
            <div key={section.id} className="space-y-8 w-full min-w-0">
              {/* Section Header Banner with "Průvodce skladbou" AND "⚡ Přeskočit sekci (Rozřazovací test)" */}
              <div
                className={`w-full min-w-0 rounded-3xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${bannerStyles}`}
              >
                <div className="min-w-0">
                  <span className="text-xs font-black uppercase tracking-wider opacity-85 block mb-1">
                    {LEVEL_EMOJI[section.level] ? `${LEVEL_EMOJI[section.level]} ` : ''}{section.level} · Kapitola {section.order} · {sectionLessons.length} lekcí · {sectionLessons.reduce((acc, l) => acc + playableLesson(l).exercises.length, 0)} vět
                  </span>
                  <h2 className="text-lg sm:text-xl font-black leading-tight break-words">
                    {sectionName(section.title)}
                  </h2>
                  <p className="text-xs sm:text-sm font-bold opacity-90 mt-1 break-words">
                    {section.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {!isSectionUnlocked && section.order > 1 && (
                    <button
                      type="button"
                      onClick={() => onStartPlacementTest(section)}
                      className="w-full sm:w-auto justify-center px-4 py-3 rounded-2xl bg-white text-slate-900 hover:bg-amber-50 border-2 border-b-4 border-slate-300 font-black text-xs sm:text-sm flex items-center gap-2 transition-all active:translate-y-0.5 cursor-pointer shadow-sm"
                    >
                      <FastForward size={17} className="text-amber-500 shrink-0" />
                      <span>⚡ Přeskočit kapitolu (krátký test)</span>
                    </button>
                  )}

                  <button
                    onClick={() => onOpenGuidebook(section)}
                    className={`w-full sm:w-auto justify-center px-4 py-3 rounded-2xl border-2 border-b-4 font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all active:translate-y-0.5 cursor-pointer ${guidebookBtnStyles}`}
                  >
                    <BookOpen size={18} className="shrink-0" />
                    <span>Průvodce skladbou</span>
                  </button>
                </div>
              </div>

              {/* Vertical Skill Tree Nodes */}
              <div className="relative py-4 flex flex-col items-center sl-path w-full overflow-hidden">

                {sectionLessons.map((lesson, idx) => {
                  const globalIndex = lessons.findIndex(
                    (l) => l.id === lesson.id
                  );
                  const isCompleted = completedLessons.includes(lesson.id);
                  const isUnlockedBySequence =
                    globalIndex === 0 ||
                    completedLessons.includes(lessons[globalIndex - 1].id);
                  const isUnlocked =
                    allUnlocked || isCompleted || isUnlockedBySequence;
                  const isActive = lesson.id === activeLessonId;
                  const isLocked = !isUnlocked;

                  const ZIG = [0, -56, -84, -56, 0, 56, 84, 56];
                  const zig = ZIG[idx % 8];
                  const prevZig = idx > 0 ? ZIG[(idx - 1) % 8] : null;
                  const labelLeft = zig > 0;

                  return (
                    <div
                      key={lesson.id}
                      className="relative flex items-center justify-center w-full"
                    >
                      {prevZig !== null && (
                        <svg className="sl-seg-line" width="1" height="146" style={{ top: -108, left: `calc(50% + ${zig}px)` }} aria-hidden="true">
                          <line
                            x1={prevZig - zig}
                            y1={0}
                            x2={0}
                            y2={146}
                            className={isLocked ? 'sl-dash sl-dash-off' : 'sl-dash'}
                          />
                        </svg>
                      )}
                      <div className="relative z-10" style={{ transform: `translateX(${zig}px)` }}>
                        {isActive && (
                          <div className={`sl-bubble absolute top-1/2 -translate-y-1/2 whitespace-nowrap ${labelLeft ? 'right-full mr-3' : 'left-full ml-3'}`}>
                            Začni tady 👇
                          </div>
                        )}
                        {isActive && (
                          <span className="absolute -inset-2 rounded-full bg-emerald-400/35 animate-ping pointer-events-none" />
                        )}
                        <button
                          onClick={() => {
                            if (!isLocked) onStartLesson(lesson.id);
                          }}
                          disabled={isLocked}
                          title={
                            isLocked
                              ? 'Nejdřív dokonči předchozí lekci nebo použij tlačítko Přeskočit kapitolu'
                              : `${lesson.title} – ${lesson.subtitle} (${playableLesson(lesson).exercises.length} vět, +${lesson.xpReward} XP)`
                          }
                          className={`sl-node rounded-full flex items-center justify-center border-b-[6px] transition-all relative ${
                            isCompleted
                              ? 'bg-amber-400 hover:bg-amber-300 border-amber-600 text-white cursor-pointer active:translate-y-1 active:border-b-2'
                              : isActive
                              ? 'bg-emerald-500 hover:bg-emerald-400 border-emerald-700 text-white ring-8 ring-emerald-200/80 dark:ring-emerald-900/70 cursor-pointer active:translate-y-1 active:border-b-2'
                              : isUnlocked
                              ? 'bg-sky-500 hover:bg-sky-400 border-sky-700 text-white cursor-pointer active:translate-y-1 active:border-b-2'
                              : 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                          }`}
                        >
                          {isCompleted ? (
                            <Check size={34} strokeWidth={3.5} />
                          ) : isUnlocked ? (
                            <Star size={32} className="fill-white" />
                          ) : (
                            <Lock size={26} />
                          )}
                        </button>
                        {!isActive && (
                          <div className={`absolute top-1/2 -translate-y-1/2 w-32 sm:w-44 ${labelLeft ? 'right-full mr-3 text-right' : 'left-full ml-3 text-left'}`}>
 <div>
                            <p className={`font-black text-xs sm:text-sm leading-tight ${isLocked ? 'text-slate-400 dark:text-slate-500' : 'text-slate-800 dark:text-white'}`}>
                              {lesson.title}
                            </p>
                            <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 leading-tight">
                              {playableLesson(lesson).exercises.length} vět · +{lesson.xpReward} XP
                            </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {(() => {
                  const curatedDone = sectionLessons.every((l) => completedLessons.includes(l.id));
                  const genDone = genLevelsDone(completedLessons, section.id);
                  const genUnlocked = allUnlocked || curatedDone || genDone > 0;
                  const genId = `gen-${section.id}-${genDone + 1}`;
                  const isActive = genId === activeLessonId;
                  return (
                    <div className="relative z-10 flex flex-col items-center">
                      {isActive && (
                        <div className="sl-bubble mb-3">Začni tady 👇</div>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          if (genUnlocked) onStartLesson(genId);
                        }}
                        disabled={!genUnlocked}
                        title={genUnlocked ? 'Spustit další nekonečnou lekci (10 nových vět)' : 'Nejdřív dokonči lekce této kapitoly'}
                        className={`sl-node rounded-full flex flex-col items-center justify-center border-b-[6px] transition-all relative ${
                          genUnlocked
                            ? 'bg-indigo-500 hover:bg-indigo-400 border-indigo-700 text-white shadow-lg cursor-pointer active:translate-y-1 active:border-b-2'
                            : 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                        }`}
                      >
                        {genUnlocked ? <span className="text-4xl font-black leading-none">∞</span> : <Lock size={28} />}
                        <span className="text-[10px] font-black uppercase tracking-wider mt-0.5">
                          {genUnlocked ? `Lekce ${sectionLessons.length + genDone + 1}` : 'Zamčeno'}
                        </span>
                      </button>
                      <div className="mt-3 bg-white dark:bg-slate-900 px-4 py-2.5 rounded-2xl border-2 border-slate-200 dark:border-slate-800 shadow-sm text-center max-w-[260px] sm:max-w-xs space-y-1.5">
                        <p className="font-extrabold text-slate-800 dark:text-white text-sm">
                          Nekonečný trénink {section.level}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          Pokaždé nové věty • hotovo {genDone} navíc. Po každých 5 úrovních nabídneme těžší obtížnost.
                        </p>
                        <button
                          type="button"
                          onClick={() => onStartVocabTest(section.level)}
                          className="text-[11px] font-extrabold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                        >
                          🎯 Test slovíček {section.level}
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          );
        })}
      </div>
      </div>

      {/* Pravý sloupec (počítač) */}
      <aside className="hidden lg:block w-80 shrink-0 space-y-4">
        {goalCard}
        <ClassTaskCard currentUser={currentUser} onStartLesson={onStartLesson} />
        <FortressPathCard currentUser={currentUser} onOpen={() => window.dispatchEvent(new CustomEvent('srma-open-view', { detail: 'pevnost' }))} />
        {mixCard}
        {dailyCard}
        <AdventCard currentUser={currentUser} onOpen={onAdventOpen} />
        {!isGuest && <InviteFriendCard />}
        {actionsCard}
        {langCard}
      </aside>
      </div>
    </div>
  );
}

