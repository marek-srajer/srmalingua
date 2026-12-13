function ProfileView({
  currentUser,
  totalLessonsCount,
  masteredWordsCount,
  practicingWordsCount,
  darkMode,
  onToggleDarkMode,
  onToggleCalmMode,
  onUpdateDailyGoal,
  onUpdateProfile,
  onEmailChanged,
  onLogout,
  onDeleteAccount,
  onNavigateToVault,
  onToggleReminder,
  onToggleInactive,
  onToggleParentWeekly,
  onToggleLearnerWeekly,
  onBuyFreeze,
  school = false,
  onKidSwitched
}: {
  /** Režim Učivo ze školy: bez statistik celého kurzu */
  school?: boolean;
  onKidSwitched: (user: UserAccount) => void;
  onToggleReminder: () => void;
  onToggleInactive: () => void;
  onToggleParentWeekly: () => void;
  onToggleLearnerWeekly: () => void;
  onBuyFreeze: () => void;
  currentUser: UserAccount;
  totalLessonsCount: number;
  masteredWordsCount: number;
  practicingWordsCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onToggleCalmMode: () => void;
  onUpdateDailyGoal: (pace: DailyGoalPace) => void;
  onUpdateProfile: (username: string, email: string) => void;
  onEmailChanged: (email: string) => void;
  onLogout: () => void;
  onDeleteAccount: (password: string) => Promise<void>;
  onNavigateToVault: () => void;
}) {
  const [showDelete, setShowDelete] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [nameInput, setNameInput] = useState(currentUser.username);
  const [emailInput, setEmailInput] = useState(currentUser.email);
  const [savedBanner, setSavedBanner] = useState(false);
  const [errorBanner, setErrorBanner] = useState('');

  const userRole = normalizeRole(currentUser.role);
  const roleInfo = ROLE_CONFIG[userRole];

  useEffect(() => {
    setNameInput(currentUser.username);
    setEmailInput(currentUser.email);
  }, [currentUser]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorBanner('');
    setSavedBanner(false);

    const trimmedName = nameInput.trim();
    const trimmedEmail = emailInput.trim();

    if (!trimmedName) {
      setErrorBanner('Uživatelské jméno nesmí být prázdné.');
      return;
    }

    if (!trimmedEmail.includes('@') || !isValidEmailAddress(trimmedEmail)) {
      setErrorBanner(
        'Zadej prosím platnou e-mailovou adresu se zavináčem @ (např. jmeno@email.cz).'
      );
      return;
    }

    onUpdateProfile(trimmedName, trimmedEmail);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto min-w-0 space-y-6 sm:space-y-8">
      {/* Top Grid: Progress Ring Card + Profile Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {!school && (
        <div className="lg:col-span-7 min-w-0 bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-5 sm:p-6 flex flex-row items-center gap-4 sm:gap-6">
          <ProgressRing2000
            mastered={masteredWordsCount}
            total={vocabTotal()}
            size={96}
          />
          <div className="space-y-1.5 text-left min-w-0">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Celkový pokrok ve slovní zásobě
            </span>
            <h2 className="text-lg sm:text-2xl font-black text-slate-800 dark:text-white">
              {masteredWordsCount} / {vocabTotal()} slovíček ovládnutých
            </h2>
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              Právě procvičuješ {practicingWordsCount} slovíček. Každá dokončená
              lekce na Cestě automaticky přidává nová zvládnutá slova.
            </p>
            <button
              onClick={onNavigateToVault}
              className="mt-2 px-4 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 border-2 border-emerald-200 dark:border-emerald-800 font-extrabold text-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Vault size={15} />
              <span>Otevřít Trezor slovíček</span>
            </button>
          </div>
        </div>

        )}

        {/* Gamified Stats Summary */}
        <div className={`${school ? 'lg:col-span-12' : 'lg:col-span-5'} grid grid-cols-2 gap-4`}>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-5 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950 text-orange-500 flex items-center justify-center mb-2">
              <Flame size={28} className="fill-orange-500" />
            </div>
            <span className="text-2xl font-black text-slate-800 dark:text-white">
              {effectiveStreak(currentUser)} {dnu(effectiveStreak(currentUser))}
            </span>
            <span className="text-xs font-bold text-slate-400">
              Série dní v řadě
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-5 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-500 flex items-center justify-center mb-2">
              <Zap size={28} className="fill-sky-500" />
            </div>
            <span className="text-2xl font-black text-slate-800 dark:text-white">
              {currentUser.xp} XP
            </span>
            <span className="text-xs font-bold text-slate-400">
              Získané zkušenosti
            </span>
          </div>

{!school && (
          <div className="col-span-2 bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-4 flex items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Trophy size={22} />
              </div>
              <div>
                <div className="text-sm font-black text-slate-800 dark:text-white">
                  Dokončené lekce ({levelRange()})
                </div>
                <div className="text-xs font-bold text-slate-400">
                  Z celkových {totalLessonsCount} lekcí
                </div>
              </div>
            </div>
            <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">
              {curatedOnly(currentUser.completedLessons).length} / {totalLessonsCount}
            </span>
          </div>
          )}
        </div>
      </div>

      {/* Série: zmrazení + večerní připomínka e-mailem */}
      {currentUser.role !== 'Host' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-5 sm:p-6 space-y-3">
            <h3 className="font-black text-slate-800 dark:text-white">🧊 Zmrazení série: {currentUser.streakFreezes || 0} / {STREAK_FREEZE_MAX}</h3>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Když jeden den vynecháš, zmrazení se použije samo a série ti nespadne. Každé pokryje jeden den.
            </p>
            <button
              type="button"
              onClick={onBuyFreeze}
              disabled={(currentUser.streakFreezes || 0) >= STREAK_FREEZE_MAX || currentUser.xp + (currentUser.courseXpOffset || 0) < STREAK_FREEZE_PRICE}
              className="px-4 py-2.5 rounded-2xl font-black text-xs border-b-4 cursor-pointer bg-sky-500 hover:bg-sky-400 text-white border-sky-700 disabled:opacity-50 disabled:cursor-default"
            >
              {(currentUser.streakFreezes || 0) >= STREAK_FREEZE_MAX
                ? 'Máš maximum zmrazení ✓'
                : currentUser.xp + (currentUser.courseXpOffset || 0) < STREAK_FREEZE_PRICE
                ? `Potřebuješ ${STREAK_FREEZE_PRICE} XP`
                : `Koupit za ${STREAK_FREEZE_PRICE} XP`}
            </button>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-5 sm:p-6 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-black text-slate-800 dark:text-white">📧 Večerní připomínka</h3>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Když se ten den ještě neučíš a máš rozjetou sérii, pošleme ti večer krátký e-mail. Vypnout jde tady nebo odkazem v e-mailu.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={Boolean(currentUser.reminderEmail)}
                onClick={onToggleReminder}
                aria-label="Večerní připomínka e-mailem"
                className={`shrink-0 w-14 h-8 rounded-full p-1 transition-colors cursor-pointer ${currentUser.reminderEmail ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
              >
                <span className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${currentUser.reminderEmail ? 'translate-x-6' : ''}`} />
              </button>
            </div>
            <div className="flex items-start justify-between gap-3 pt-3 border-t-2 border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="font-black text-slate-800 dark:text-white">👋 E-mail po pauze</h3>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Když se týden neučíš, pošleme ti krátkou připomínku, a po měsíci ještě jednu poslední. Vypnout jde tady nebo odkazem v e-mailu.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={currentUser.inactiveEmail !== false}
                onClick={onToggleInactive}
                aria-label="E-mail po pauze v učení"
                className={`shrink-0 w-14 h-8 rounded-full p-1 transition-colors cursor-pointer ${currentUser.inactiveEmail !== false ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
              >
                <span className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${currentUser.inactiveEmail !== false ? 'translate-x-6' : ''}`} />
              </button>
            </div>
            <div className="flex items-start justify-between gap-3 pt-3 border-t-2 border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="font-black text-slate-800 dark:text-white">📈 Týdenní přehled</h3>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  V neděli ti pošleme, kolik lekcí a XP máš za týden a jak dlouhou sérii. Jen v týdnech, kdy se učíš.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                data-learner-weekly=""
                aria-checked={currentUser.learnerWeekly !== false}
                onClick={onToggleLearnerWeekly}
                aria-label="Týdenní přehled e-mailem"
                className={`shrink-0 w-14 h-8 rounded-full p-1 transition-colors cursor-pointer ${currentUser.learnerWeekly !== false ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
              >
                <span className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${currentUser.learnerWeekly !== false ? 'translate-x-6' : ''}`} />
              </button>
            </div>
            <PushCard />
          </div>
        </div>
      )}
      {currentUser.role !== 'Host' && currentUser.role !== 'Dítě' && <KidsParentCard onSwitched={onKidSwitched} weekly={currentUser.parentWeekly !== false} onToggleWeekly={onToggleParentWeekly} />}
      {currentUser.role === 'Admin' && <ReminderCronAdminCard />}
      {currentUser.role === 'Admin' && <BackupAdminCard />}
      {currentUser.role === 'Admin' && <ContentHistoryAdminCard />}
      {currentUser.role === 'Admin' && <StatsAdminCard />}
      {currentUser.role === 'Admin' && <TeachersAdminCard />}

      {/* Feature #5 & #6: Calm Mode (Infinite Hearts) + Daily Goal Pace Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Calm Mode Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 flex flex-col justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                currentUser.calmMode
                  ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600'
                  : 'bg-rose-100 dark:bg-rose-950 text-rose-600'
              }`}
            >
              <Heart
                size={24}
                className={
                  currentUser.calmMode
                    ? 'fill-emerald-500 text-emerald-500'
                    : 'fill-rose-500 text-rose-500'
                }
              />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-slate-800 dark:text-white">
                Klidný režim
              </h3>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                {currentUser.calmMode
                  ? 'Zapnuto: Při chybě v lekci neztrácíš srdíčka (učíš se úplně bez stresu).'
                  : 'Vypnuto: Každá lekce začíná s 5 srdíčky (❤️). Při 5 chybách lekce končí.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleCalmMode}
            className={`w-full py-3 px-4 rounded-2xl font-black text-xs sm:text-sm border-2 border-b-4 transition-all cursor-pointer ${
              currentUser.calmMode
                ? 'bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700'
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700'
            }`}
          >
            {currentUser.calmMode
              ? 'Vypnout'
              : 'Zapnout'}
          </button>
        </div>

        {/* Daily Goal Pace Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-800 dark:text-white">
              Denní cíl
            </h3>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
              Zvol si počet lekcí za den. {school ? 'Dnes máš' : 'Postup vidíš v ukazateli na Cestě'} ({currentUser.lastLessonDate === isoToday() ? currentUser.todayCompletedCount || 0 : 0} / {currentUser.dailyGoalTarget} dnes).
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { pace: 1 as DailyGoalPace, title: 'Lehký', sub: '1 lekce/den' },
                { pace: 2 as DailyGoalPace, title: 'Střední', sub: '2 lekce/den' },
                {
                  pace: 3 as DailyGoalPace,
                  title: 'Intenzivní',
                  sub: '3 lekce/den'
                }
              ] as const
            ).map((opt) => {
              const active = currentUser.dailyGoalTarget === opt.pace;
              return (
                <button
                  key={opt.pace}
                  type="button"
                  onClick={() => onUpdateDailyGoal(opt.pace)}
                  className={`p-2.5 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <div className="text-xs font-black">{opt.title}</div>
                  <div className="text-[10px] font-bold opacity-80">{opt.sub}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Appearance / Dark Mode Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-300 flex items-center justify-center">
            {darkMode ? <Moon size={24} /> : <Sun size={24} />}
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-800 dark:text-white">
              Tmavý režim
            </h3>
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              Šetří zrak při večerním procvičování slovíček a větných vzorců.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleDarkMode}
          className={`px-5 py-3 rounded-2xl font-extrabold text-xs sm:text-sm border-2 border-b-4 transition-all cursor-pointer flex items-center gap-2 ${
            darkMode
              ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-amber-600'
              : 'bg-slate-800 hover:bg-slate-700 text-white border-slate-950'
          }`}
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          <span>{darkMode ? 'Přepnout na světlý' : 'Zapnout tmavý režim'}</span>
        </button>
      </div>

      <EasyReadCard />

      {/* Profile Management Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b-2 border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <SrmaLogo className="w-16 h-16 rounded-2xl" />
            <div>
              <div className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-0.5">
                SrmaLingua • Studijní profil
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-black text-slate-800 dark:text-white">
                  {currentUser.username}
                </h2>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-extrabold border ${roleInfo.badgeClass}`}
                >
                  {roleInfo.label}
                </span>
              </div>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {userRole === 'Host' ? 'Host (bez účtu)' : currentUser.email}
              </p>
              <p className="text-[11px] font-bold text-slate-400 mt-0.5">
                Oprávnění role: {roleInfo.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="px-4 py-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/70 hover:bg-rose-100 text-rose-700 dark:text-rose-300 border-2 border-rose-200 dark:border-rose-800 border-b-4 border-b-rose-300 active:border-b-2 active:translate-y-0.5 font-extrabold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <LogOut size={18} />
            <span>Odhlásit se</span>
          </button>
        </div>

        {userRole === 'Host' ? (
          <div className="mt-6 space-y-3">
            <p className="font-black text-slate-800 dark:text-white">Zatím jsi host, účet nemáš.</p>
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">Zaregistruj se zdarma a tvůj postup se uloží a přenese do nového účtu.</p>
            <button
              type="button"
              onClick={() => { openRegisterNext = true; onLogout(); }}
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all cursor-pointer"
            >
              Zaregistrovat se
            </button>
          </div>
        ) : (
        <form onSubmit={handleSave} className="mt-6 space-y-5">
          <div className="flex items-center gap-2 text-slate-800 dark:text-white font-black text-base">
            <Settings size={18} className="text-emerald-500" />
            <span>Nastavení účtu</span>
          </div>

          {errorBanner && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/70 border-2 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs sm:text-sm font-extrabold flex items-center gap-2">
              <AlertCircle size={18} className="text-rose-500 flex-shrink-0 shrink-0" />
              <span>{errorBanner}</span>
            </div>
          )}

          {savedBanner && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border-2 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs sm:text-sm font-extrabold flex items-center gap-2">
              <Check size={18} className="text-emerald-500" />
              <span>Změny profilu byly úspěšně uloženy!</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Uživatelské jméno
              </label>
              <input
                type="text"
                required
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  if (errorBanner) setErrorBanner('');
                }}
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-slate-800 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                E-mailová adresa
              </label>
              <EmailChangeBox currentEmail={currentUser.email} onChanged={onEmailChanged} />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all cursor-pointer"
            >
              Uložit změny profilu
            </button>
          </div>
        </form>
        )}
      </div>

      {/* Vaše data (GDPR): export a smazání účtu */}
      {userRole !== 'Host' && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div>
            <h3 className="text-lg font-black text-slate-800 dark:text-white">
              Tvoje data
            </h3>
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              Stáhni si vše, co o tobě SrmaLingua ukládá, nebo svůj účet trvale smaž.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href="./api/auth.php?action=export"
              className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-extrabold text-sm cursor-pointer"
            >
              Stáhnout moje data
            </a>
            {userRole !== 'Admin' && (
              <button
                type="button"
                onClick={() => {
                  setShowDelete((v) => !v);
                  setDeleteError('');
                }}
                className="px-4 py-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border-2 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-extrabold text-sm flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 size={15} />
                <span>Smazat účet</span>
              </button>
            )}
          </div>
          {showDelete && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDeleteError('');
                setDeleting(true);
                onDeleteAccount(deletePassword)
                  .catch((err) => setDeleteError(err.message))
                  .finally(() => setDeleting(false));
              }}
              className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-200 dark:border-rose-800 space-y-3"
            >
              <p className="text-xs sm:text-sm font-bold text-rose-800 dark:text-rose-200">
                Smazání je nevratné: účet, studijní postup i nastavení zmizí okamžitě. Pro potvrzení zadej své heslo.
              </p>
              {deleteError && (
                <p className="text-xs font-bold text-rose-700 dark:text-rose-300">
                  {deleteError}
                </p>
              )}
              <input
                type="password"
                required
                autoComplete="current-password"
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                placeholder="Tvoje heslo"
                className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-800 border-2 border-rose-200 dark:border-rose-800 font-bold text-slate-800 dark:text-white text-sm focus:outline-none focus:border-rose-500"
              />
              <button
                type="submit"
                disabled={deleting || !deletePassword}
                className="px-5 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-black text-sm border-b-4 border-rose-800 cursor-pointer disabled:opacity-60"
              >
                {deleting ? 'Mažu…' : 'Trvale smazat účet'}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

