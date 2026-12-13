// ============================================================================
// NAVIGATION ITEM COMPONENTS
// ============================================================================
function SidebarNavItem({
  icon,
  label,
  subtitle,
  active,
  onClick,
  badge
}: {
  icon: React.ReactNode;
  label: string;
  subtitle: string;
  active: boolean;
  onClick: () => void;
  badge?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl font-extrabold text-left transition-all cursor-pointer border-2 ${
        active
          ? 'bg-emerald-100 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300'
          : 'bg-transparent border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-800 dark:hover:text-slate-100'
      }`}
    >
      <div
        className={`p-2 rounded-xl flex-shrink-0 shrink-0 ${
          active
            ? 'bg-emerald-500 text-white'
            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
        }`}
      >
        {icon}
      </div>
      <div className="overflow-hidden min-w-0">
        <div className="text-sm leading-tight truncate">{label}</div>
        <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 truncate">
          {subtitle}
        </div>
      </div>
      {badge ? <ReviewBadge n={badge} className="ml-auto shrink-0" /> : null}
    </button>
  );
}

function ReviewBadge({ n, className, style }: { n: number; className?: string; style?: React.CSSProperties }) {
  return (
    <span data-review-badge title="Slovíček k opakování" style={{ minWidth: '1.25rem', ...style }} className={`px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-900 text-[11px] font-black leading-none text-center ${className || ''}`}>
      {n}
    </span>
  );
}

function MobileNavItem({
  icon,
  label,
  active,
  onClick,
  badge
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: number;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 min-w-0 flex flex-col items-center justify-center px-1.5 sm:px-3 py-1.5 rounded-2xl transition-all cursor-pointer ${
        active
          ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-black'
          : 'text-slate-400 dark:text-slate-500 font-bold hover:text-slate-600 dark:hover:text-slate-300'
      }`}
    >
      <span className="relative">
        {icon}
        {badge ? <ReviewBadge n={badge} className="absolute" style={{ top: -6, right: -12 }} /> : null}
      </span>
      <span className="text-[10px] sm:text-xs mt-0.5 truncate max-w-full">
        {label}
      </span>
    </button>
  );
}

// ============================================================================
// 1. LOGIN / REGISTRATION VIEW (VOP/GDPR ONLY ON REGISTER + DAILY GOAL PACE)
// ============================================================================
/** Zapomenuté heslo: e-mail → 6místný kód → nové heslo (kód vytváří a kontroluje server) */
function PasswordResetPanel({
  initialEmail,
  onBack,
  onAuthenticate
}: {
  initialEmail: string;
  onBack: () => void;
  onAuthenticate: (user: UserAccount) => void;
}) {
  const [email, setEmail] = useState(initialEmail.includes('@') ? initialEmail : '');
  const [sentTo, setSentTo] = useState('');
  const [code, setCode] = useState('');
  const [pass, setPass] = useState('');
  const [pass2, setPass2] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [resendIn, setResendIn] = useState(0);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = window.setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [resendIn]);

  const sendCode = async (to: string) => {
    const res = await window.fetch('./send-mail.php', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-SRMA-Request': '1' },
      body: JSON.stringify({ type: 'reset_password', toEmail: to })
    });
    let json: any = null;
    try {
      json = await res.json();
    } catch {
      // ignore
    }
    if (!res.ok || !json || json.ok === false) {
      throw new Error((json && json.error) || 'E-mail se nepodařilo odeslat. Zkus to prosím za chvíli znovu.');
    }
  };

  const request = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError('');
    setInfo('');
    const to = (sentTo || email).trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
      setError('Zadej prosím platnou e-mailovou adresu.');
      return;
    }
    setBusy(true);
    try {
      await srmaApi('auth.php?action=reset_request', { email: to });
      await sendCode(to);
      setSentTo(to);
      setResendIn(60);
      setInfo('Pokud u nás účet s tímto e-mailem existuje, poslali jsme na něj kód.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Něco se nepovedlo.');
    } finally {
      setBusy(false);
    }
  };

  const confirm = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (!/^\d{6}$/.test(code)) {
      setError('Zadej prosím všech 6 číslic kódu.');
      return;
    }
    if (pass.trim().length < 8) {
      setError('Heslo musí mít alespoň 8 znaků.');
      return;
    }
    if (pass !== pass2) {
      setError('Hesla se neshodují.');
      return;
    }
    setBusy(true);
    // stejně jako při registraci: bez mezer na začátku a na konci
    srmaApi('auth.php?action=reset_confirm', { code, password: pass.trim() })
      .then((res) => onAuthenticate(res.user))
      .catch((err) => setError(err.message))
      .finally(() => setBusy(false));
  };

  const input =
    'w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-bold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500';
  const primary =
    'w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-black rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all text-base cursor-pointer shadow-sm disabled:opacity-60';

  return (
    <div>
      <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-sky-50 dark:bg-sky-950 border-2 border-sky-200 dark:border-sky-800 flex items-center justify-center text-sky-600 dark:text-sky-400">
        <KeyRound size={28} />
      </div>
      <h2 className="text-xl font-black text-slate-800 dark:text-white mb-1 text-center">Obnovení hesla</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-5 text-center">
        {sentTo ? (
          <>
            Zadej 6místný kód z e-mailu pro <strong className="text-slate-800 dark:text-white break-all">{sentTo}</strong> a nové heslo.
          </>
        ) : (
          'Zadej e-mail, se kterým ses registroval(a). Pošleme ti kód pro nastavení nového hesla.'
        )}
      </p>

      {error && (
        <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/70 border-2 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs font-bold flex items-center gap-2">
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {info && !error && (
        <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border-2 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-200 text-xs font-bold flex items-center gap-2">
          <Mail size={16} className="shrink-0" />
          <span>{info} E-mail může dorazit až za pár minut – zkontroluj i Spam.</span>
        </div>
      )}

      {!sentTo ? (
        <form onSubmit={request} className="space-y-4">
          <input
            type="email"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="vas@email.cz"
            aria-label="E-mail"
            className={input}
          />
          <button type="submit" disabled={busy} className={primary}>
            {busy ? 'Okamžik…' : 'Poslat kód'}
          </button>
        </form>
      ) : (
        <form onSubmit={confirm} className="space-y-3">
          <input
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="••••••"
            aria-label="6místný kód z e-mailu"
            className="w-full py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-black text-slate-800 dark:text-white text-3xl text-center tracking-[0.5em] focus:outline-none focus:border-emerald-500"
          />
          <input
            type="password"
            autoComplete="new-password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Nové heslo (min. 8 znaků)"
            aria-label="Nové heslo"
            className={input}
          />
          <input
            type="password"
            autoComplete="new-password"
            value={pass2}
            onChange={(e) => setPass2(e.target.value)}
            placeholder="Nové heslo znovu"
            aria-label="Nové heslo znovu"
            className={input}
          />
          <button type="submit" disabled={busy || code.length !== 6} className={primary}>
            {busy ? 'Okamžik…' : 'Nastavit nové heslo a přihlásit se'}
          </button>
          <button
            type="button"
            onClick={() => request()}
            disabled={busy || resendIn > 0}
            className="w-full py-2.5 px-3 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <RefreshCw size={14} />
            <span>{resendIn > 0 ? `Znovu poslat kód (${resendIn} s)` : 'Znovu poslat kód'}</span>
          </button>
        </form>
      )}

      <button
        type="button"
        onClick={onBack}
        className="mt-4 w-full text-center text-xs font-extrabold text-slate-500 dark:text-slate-400 hover:text-emerald-600 underline cursor-pointer"
      >
        ← Zpět na přihlášení
      </button>
    </div>
  );
}

/** Jazyk se nabídne, když ho člověk ještě nikdy nevybral a nepřišel s odkazem ?kurz=
 *  (jednou: při prvním kliknutí na „Vyzkoušet bez účtu“ nebo hned po registraci nového účtu) */
function shouldAskCourse(): boolean {
  try {
    if (localStorage.getItem('srma_course')) return false;
    if (new URLSearchParams(window.location.search).get('kurz')) return false;
    return AVAILABLE_COURSES.filter((c) => COURSES[c] && courseVisible(c, null)).length > 1;
  } catch {
    return false;
  }
}

/** Okno „Co se chceš učit?“ – volbu uloží a předá dál */
function CoursePicker({ onPick, onClose, schoolMode, onSchoolMode }: { onPick: (id: string) => void; onClose?: () => void; schoolMode?: boolean; onSchoolMode?: (on: boolean) => void }) {
  useEffect(() => {
    if (!onClose) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);
  const pick = (id: string) => {
    try {
      localStorage.setItem('srma_course', id);
    } catch {
      /* nic */
    }
    onPick(id);
  };
  const list = AVAILABLE_COURSES.filter((c) => COURSES[c] && courseVisible(c, null));
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto" data-course-picker onClick={(e) => { if (onClose && e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="course-picker-title" className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl p-6 space-y-4 shadow-xl">
        <h2 id="course-picker-title" className="text-2xl font-black text-slate-800 dark:text-white text-center">Co se chceš učit?</h2>
        {onSchoolMode && <SchoolModeSwitch on={!!schoolMode} onChange={onSchoolMode} />}
        <div className="space-y-3">
          {list.map((c) => (
            <button
              key={c}
              type="button"
              data-course-pick={c}
              onClick={() => pick(c)}
              className="w-full flex items-center gap-3 px-5 py-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 border-b-4 text-slate-800 dark:text-white text-lg font-extrabold cursor-pointer hover:border-emerald-500 active:translate-y-0.5 active:border-b-2"
            >
              <span className="text-3xl" aria-hidden="true">{COURSES[c].flag}</span>
              <span>{COURSES[c].name}</span>
            </button>
          ))}
        </div>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 text-center">{onSchoolMode ? 'Jazyk můžeš kdykoli změnit, režim v Profilu.' : 'Jazyk můžeš kdykoli změnit.'}</p>
        {onClose && (
          <button type="button" onClick={onClose} className="w-full text-sm font-extrabold text-slate-500 dark:text-slate-400 hover:underline cursor-pointer">
            Zavřít
          </button>
        )}
      </div>
    </div>
  );
}

function AuthView({
  onOpenSupport,
  darkMode,
  changelogCount,
  onToggleDarkMode,
  onAuthenticate,
  onOpenLegalModal,
  onOpenChangelog,
  onOpenBugReport,
  inviterName,
  onKidGuest
}: {
  onOpenSupport?: () => void;
  inviterName?: string;
  darkMode: boolean;
  changelogCount: number;
  onToggleDarkMode: () => void;
  onAuthenticate: (user: UserAccount, isNewRegistration?: boolean) => void;
  onOpenLegalModal: (type: 'vop' | 'gdpr') => void;
  onOpenChangelog: () => void;
  onOpenBugReport: () => void;
  onKidGuest: (g: { code: string; topicId: string | null }) => void;
}) {
  const [kidLoginOpen, setKidLoginOpen] = useState(false);
  const [isRegistering, setIsRegistering] = useState(() => {
    const v = openRegisterNext;
    openRegisterNext = false;
    return v;
  });
  const [resetMode, setResetMode] = useState(false);
  const [askCourse, setAskCourse] = useState(false);
  // Kvíz na kód (i bez účtu); odkaz ?kviz=KÓD ho rovnou otevře
  const [quizCode, setQuizCode] = useState<string>(QUIZ_LINK_CODE);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dailyGoalPace, setDailyGoalPace] = useState<DailyGoalPace>(2);
  const [acceptedLegal, setAcceptedLegal] = useState(false);
  const [acceptedAge, setAcceptedAge] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  // Ověření e-mailu při registraci (kód vytváří a kontroluje server)
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const [verifyCode, setVerifyCode] = useState('');
  const [resendIn, setResendIn] = useState(0);
  const [infoMsg, setInfoMsg] = useState('');
  useEffect(() => {
    if (isRegistering) trackFunnel('reg_open');
  }, [isRegistering]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = window.setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [resendIn]);

  const sendVerificationCode = async (toEmail: string) => {
    const res = await window.fetch('./send-mail.php', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-SRMA-Request': '1'
      },
      body: JSON.stringify({ type: 'verify_email', toEmail })
    });
    let json: any = null;
    try {
      json = await res.json();
    } catch {
      // ignore
    }
    if (!res.ok || !json || json.ok === false) {
      throw new Error(
        (json && json.error) ||
          'Ověřovací e-mail se nepodařilo odeslat. Zkus to prosím za chvíli znovu.'
      );
    }
  };

  const handleResendCode = () => {
    if (!pendingEmail || resendIn > 0) return;
    setErrorMsg('');
    setInfoMsg('');
    setSubmitting(true);
    sendVerificationCode(pendingEmail)
      .then(() => {
        setResendIn(60);
        setVerifyCode('');
        setInfoMsg('Kód jsme poslali znovu. Platí kód z nejnovějšího e-mailu (obvykle je stejný).');
      })
      .catch((err) => setErrorMsg(err.message))
      .finally(() => setSubmitting(false));
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');
    if (!/^\d{6}$/.test(verifyCode)) {
      setErrorMsg('Neplatný kód. Zadej prosím všech 6 číslic.');
      return;
    }
    setSubmitting(true);
    srmaApi('auth.php?action=verify', { code: verifyCode, src: visitSource })
      .then((res) => {
        trackFunnel('reg_ok');
        if (funnelFromSchool) trackFunnel('reg_ok_skola');
        // staré lokální účty měly heslo v prohlížeči v čitelné podobě – smažeme ho
        try {
          const old = JSON.parse(
            window.localStorage.getItem(STORAGE_KEYS.LEGACY_USERS) || '[]'
          );
          if (Array.isArray(old)) {
            window.localStorage.setItem(
              STORAGE_KEYS.LEGACY_USERS,
              JSON.stringify(old.map(({ password: _p, ...rest }: any) => rest))
            );
          }
        } catch {
          // ignore
        }
        onAuthenticate(res.user, true);
      })
      .catch((err) => setErrorMsg(err.message))
      .finally(() => setSubmitting(false));
  };

  const handleChangeEmail = () => {
    setPendingEmail(null);
    setVerifyCode('');
    setErrorMsg('');
    setInfoMsg('');
    setIsRegistering(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedIdentifier = email.trim();
    const trimmedPass = password.trim();
    // Přihlášení posílá heslo tak, jak je napsané (server zkusí i bez okrajových mezer)

    if (!trimmedIdentifier || !trimmedPass) {
      setErrorMsg(isRegistering ? 'Vyplň prosím e-mail a heslo.' : 'Vyplň prosím e-mail (nebo jméno) a heslo.');
      return;
    }

    if (!isRegistering) {
      setSubmitting(true);
      srmaApi('auth.php?action=login', {
        identifier: trimmedIdentifier,
        password
      })
        .then((res) => onAuthenticate(res.user))
        .catch((err) => setErrorMsg(err.message))
        .finally(() => setSubmitting(false));
    } else {
      if (
        !trimmedIdentifier.includes('@') ||
        !isValidEmailAddress(trimmedIdentifier)
      ) {
        setErrorMsg(
          'Zadej prosím platnou e-mailovou adresu se zavináčem @ (např. jmeno@email.cz).'
        );
        return;
      }

      if (trimmedPass.length < 8) {
        setErrorMsg('Heslo musí mít alespoň 8 znaků.');
        return;
      }

      if (username.includes('@')) {
        setErrorMsg('Jméno nesmí obsahovat zavináč @.');
        return;
      }

      if (!acceptedLegal) {
        setErrorMsg(
          'Pro registraci prosím potvrď souhlas s Všeobecnými obchodními podmínkami (VOP) a Zásadami ochrany osobních údajů (GDPR).'
        );
        return;
      }

      if (!acceptedAge) {
        setErrorMsg('Pro registraci prosím potvrď, že je ti alespoň 15 let, nebo že máš souhlas rodiče či zákonného zástupce.');
        return;
      }

      const displayName = username.trim() || trimmedIdentifier.split('@')[0];
      const todayStr = isoToday();

      // Carry over progress from the old browser-only account (same e-mail)
      let oldProgress: Partial<UserAccount> = {};
      try {
        const oldUsers = JSON.parse(
          window.localStorage.getItem(STORAGE_KEYS.LEGACY_USERS) || '[]'
        );
        const match = Array.isArray(oldUsers)
          ? oldUsers.find(
              (u: Partial<UserAccount>) =>
                (u.email || '').toLowerCase() === trimmedIdentifier.toLowerCase()
            )
          : null;
        if (match) oldProgress = match;
        else if (guestCarry) oldProgress = guestCarry;
      } catch {
        // ignore
      }

      setSubmitting(true);
      srmaApi('auth.php?action=register', {
        invite: readInviteCode() || undefined,
        username: displayName,
        email: trimmedIdentifier,
        password: trimmedPass,
        data: {
          ...oldProgress,
          role: undefined,
          dailyGoalTarget: dailyGoalPace,
          ageConfirmedAt: todayStr,
          lastLessonDate: oldProgress.lastLessonDate || todayStr
        }
      })
        .then(async (res) => {
          guestCarry = null;
          trackFunnel('reg_sent');
          if (funnelWasGuest) {
            funnelWasGuest = false;
            trackFunnel('guest_reg');
          }
          const target = res.email || trimmedIdentifier;
          await sendVerificationCode(target);
          setPendingEmail(target);
          setVerifyCode('');
          setInfoMsg('');
          setResendIn(60);
        })
        .catch((err) => setErrorMsg(err.message))
        .finally(() => setSubmitting(false));
    }
  };

  // ?host=1 (z ukázky v jiném jazyce) a ?ucivo[=téma] (karta, odkaz v e-mailu školám): rovnou spustit režim hosta
  useEffect(() => {
    const url = new URL(window.location.href);
    // ?ucivo v jazyce bez témat: App právě přepíná jazyk, hosta spustí až nové načtení
    const ucivo = url.searchParams.has('ucivo') && SCHOOL_COURSE === ACTIVE_COURSE;
    if (url.searchParams.get('host') === '1' || ucivo) {
      url.searchParams.delete('host');
      // pryč z adresy, ať se host nespustí znovu po odhlášení (režim i téma už si App přečetla)
      url.searchParams.delete('ucivo');
      window.history.replaceState(null, '', url.toString());
      if (ucivo) trackFunnel('ucivo-guest');
      handleGuestStart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // „Vyzkoušet bez účtu“: kdo ještě nemá zvolený jazyk, nejdřív si ho vybere
  const requestGuestStart = () => {
    if (shouldAskCourse()) setAskCourse(true);
    else handleGuestStart();
  };

  const handleGuestStart = () => {
    const todayStr = isoToday();
    const guestUser: UserAccount = hydrateUserAccount({
      id: `guest-${Date.now()}`,
      username: 'Host (Student)',
      email: 'host@srmalingua.cz',
      password: '',
      role: 'Host',
      xp: 0,
      streak: 0,
      completedLessons: [],
      unlockedAll: false,
      masteredWordIds: [],
      practicingWordIds: [],
      mistakeExerciseIds: [],
      mistakeWords: [],
      calmMode: false,
      dailyGoalTarget: 2,
      todayCompletedCount: 0,
      lastLessonDate: todayStr,
      createdAt: todayStr
    });
    funnelWasGuest = true;
    trackFunnel('guest');
    onAuthenticate(guestUser);
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden min-h-screen bg-[#F7F9FC] dark:bg-slate-950 flex flex-col items-center relative transition-colors">
      {kidLoginOpen && <KidPinLogin onAuthenticate={(user) => onAuthenticate(user)} onClose={() => setKidLoginOpen(false)} />}
      <header className="w-full max-w-6xl px-4 sm:px-6 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-3">
        <a href="./" className="flex items-center gap-2.5 min-w-0" aria-label="SrmaLingua – úvod">
          <SrmaLogo className="w-10 h-10 sm:w-11 sm:h-11" />
          <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-800 dark:text-white">
            Srma<span className="text-emerald-700 dark:text-emerald-400">Lingua</span>
          </span>
        </a>
        <nav aria-label="Ovládání" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-extrabold">
          {onOpenSupport && (
            <button type="button" onClick={onOpenSupport} className="hidden sm:inline text-rose-700 dark:text-rose-300 hover:underline cursor-pointer">
              Podpořit projekt
            </button>
          )}
          <button type="button" onClick={onOpenChangelog} className="hidden sm:inline text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer">
            Novinky
          </button>
          <button type="button" onClick={onOpenBugReport} className="hidden sm:inline text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer">
            Nahlásit chybu
          </button>
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'}
            title={darkMode ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'}
            className="w-11 h-11 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-amber-300 flex items-center justify-center cursor-pointer"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsRegistering(false);
              setResetMode(false);
              document.getElementById('auth-form-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 border-b-4 text-slate-800 dark:text-white cursor-pointer"
          >
            Přihlásit se
          </button>
        </nav>
      </header>

      {WORKSHEET_LINK !== null && (
        <div className="w-full max-w-6xl px-4 sm:px-6 mb-3">
          <p className="w-full px-4 py-3 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border-2 border-amber-200 dark:border-amber-800 text-sm font-extrabold text-amber-900 dark:text-amber-200 text-center">
            Pracovní listy k tisku jsou jen pro přihlášené. Přihlas se, nebo se zaregistruj zdarma.
          </p>
        </div>
      )}
      {inviterName && (
        <div className="w-full max-w-6xl px-4 sm:px-6">
          <p className="w-full px-4 py-3 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border-2 border-sky-200 dark:border-sky-800 text-sm font-extrabold text-sky-800 dark:text-sky-200 text-center">
            {inviterName} tě zve do SrmaLingua. Po registraci budete automaticky přátelé a můžete se spolu porovnávat a vyzývat.
          </p>
        </div>
      )}

      <section data-landing-main className="w-full max-w-6xl px-4 sm:px-6 pt-6 sm:pt-10 pb-12 sm:pb-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center min-w-0">
        <div className="flex flex-col gap-5 min-w-0">
          <h1 className="text-4xl sm:text-5xl lg:text-[56px] leading-[1.05] font-black tracking-tight text-slate-800 dark:text-white">
            Skládej věty.
            <br />
            Nauč se německy, anglicky nebo španělsky.
          </h1>
          <p className="text-base sm:text-lg leading-relaxed font-semibold text-slate-600 dark:text-slate-300 max-w-xl">
            {vocabTotal()} nejdůležitějších slovíček, od A1 po C1. Věty skládáš z barevných kartiček, takže nic nepíšeš a hned vidíš, kam které slovo patří.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setIsRegistering(true);
                setResetMode(false);
                window.setTimeout(() => document.getElementById('auth-form-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
              }}
              className="px-6 py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 border-b-4 border-amber-600 text-slate-900 text-base font-black cursor-pointer active:translate-y-0.5 active:border-b-2"
            >
              Začít zdarma
            </button>
            <button
              type="button"
              onClick={requestGuestStart}
              className="px-5 py-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 border-b-4 text-slate-800 dark:text-white text-base font-extrabold cursor-pointer active:translate-y-0.5 active:border-b-2"
            >
              Vyzkoušet bez účtu
            </button>
          </div>
          <button
            type="button"
            data-ucivo-landing=""
            onClick={() => {
              // host v režimu Učivo ze školy (v jazyce, který témata má); po načtení ho spustí ?ucivo
              try {
                localStorage.setItem('srma_course', SCHOOL_COURSE);
              } catch {
                /* nic */
              }
              const url = new URL(window.location.href);
              url.searchParams.set('kurz', SCHOOL_COURSE);
              url.searchParams.set('ucivo', '');
              window.location.href = url.toString();
            }}
            className="flex items-center gap-3 w-full max-w-xl p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border-2 border-b-4 border-amber-300 dark:border-amber-800 text-left cursor-pointer active:translate-y-0.5"
          >
            <span className="text-3xl" aria-hidden="true">🎒</span>
            <span className="min-w-0">
              <span className="block font-black text-slate-800 dark:text-white">Procvič si učivo ze školy</span>
              <span className="block text-sm font-bold text-slate-500 dark:text-slate-400">Minulý čas, předpřítomný čas… vyzkoušej hned, bez registrace</span>
            </span>
          </button>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            {onOpenSupport ? 'Zdarma, bez reklam a bez sledovacích cookies. Projekt žije díky dobrovolné podpoře.' : 'Zdarma, bez reklam a bez sledovacích cookies.'}
          </p>
        </div>
        <div className="min-w-0">
          {!pendingEmail && !guestCarry ? (
          <TryDemo
            onStart={(lang) => {
              if (lang === ACTIVE_COURSE) return handleGuestStart();
              // ukázka v jiném jazyce: přepnout kurz a po načtení rovnou spustit hosta
              try {
                localStorage.setItem('srma_course', lang);
              } catch {
                /* nic */
              }
              const url = new URL(window.location.href);
              url.searchParams.set('kurz', lang);
              url.searchParams.set('host', '1');
              window.location.href = url.toString();
            }}
          />
          ) : null}
        </div>
      </section>

      <LandingColors />
      <LandingLevels />

      {askCourse && (
        <CoursePicker
          onClose={() => setAskCourse(false)}
          onPick={(id) => {
            if (id === ACTIVE_COURSE) {
              setAskCourse(false);
              return handleGuestStart();
            }
            // jiný jazyk: načíst kurz a po načtení rovnou spustit hosta
            const url = new URL(window.location.href);
            url.searchParams.set('kurz', id);
            url.searchParams.set('host', '1');
            window.location.href = url.toString();
          }}
        />
      )}

      {quizCode && (
        <QuizPlayModal
          code={quizCode}
          currentUser={null}
          onClose={() => setQuizCode('')}
          onRegister={() => {
            setQuizCode('');
            setIsRegistering(true);
            window.setTimeout(() => document.getElementById('auth-form-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
          }}
        />
      )}

      <section className="w-full max-w-6xl px-4 sm:px-6 pt-4 pb-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start min-w-0">
        <div className="flex flex-col gap-4 min-w-0 lg:pt-2">
          <h2 className="text-3xl sm:text-[34px] leading-tight font-black text-slate-800 dark:text-white">Účet je zdarma a uloží ti postup</h2>
          <p className="text-base leading-relaxed font-semibold text-slate-600 dark:text-slate-300">
            Bez registrace si vyzkoušíš první lekce. S účtem se ti postup uloží a odemkne se všechno až po C1, opakování slovíček i Chybovník.
          </p>
          {!pendingEmail && <QuizCodeCard initialCode={QUIZ_LINK_CODE} onJoin={(c) => resolveJoinCode(c, setQuizCode, onKidGuest)} />}
        </div>
        <div className="min-w-0">
        {guestCarry && isRegistering && !pendingEmail && (
          <p className="w-full mb-4 px-4 py-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border-2 border-amber-200 dark:border-amber-800 text-xs sm:text-sm font-extrabold text-amber-800 dark:text-amber-200">
            Tvůj postup z režimu hosta ({guestCarry.xp || 0} XP) se po registraci uloží do nového účtu.
          </p>
        )}

        {/* Minimalist Auth Card */}
        <div id="auth-form-card" className="scroll-mt-6 w-full bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 shadow-xl p-6 sm:p-8">
          {pendingEmail ? (
            /* Ověření e-mailu – krok 2 registrace */
            <div>
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border-2 border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <ShieldCheck size={28} />
              </div>
              <h2 className="text-xl font-black text-slate-800 dark:text-white mb-1 text-center">
                Ověření e-mailu
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-5 text-center">
                Na adresu{' '}
                <strong className="text-slate-800 dark:text-white break-all">
                  {pendingEmail}
                </strong>{' '}
                jsme odeslali 6místný kód. Zadej ho a registrace bude hotová.
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold mb-5 -mt-3 text-center">
                E-mail může dorazit až za několik minut. Zkontroluj prosím i složku Spam / Hromadné.
              </p>

              {errorMsg && (
                <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/70 border-2 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs font-bold flex items-center gap-2">
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
              {infoMsg && !errorMsg && (
                <div className="mb-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border-2 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-200 text-xs font-bold flex items-center gap-2">
                  <Mail size={16} className="shrink-0" />
                  <span>{infoMsg}</span>
                </div>
              )}

              <form onSubmit={handleVerifySubmit} className="space-y-4">
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  autoFocus
                  maxLength={6}
                  value={verifyCode}
                  onChange={(e) => {
                    setVerifyCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                    setErrorMsg('');
                  }}
                  placeholder="••••••"
                  aria-label="6místný ověřovací kód"
                  className="w-full py-4 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-black text-slate-800 dark:text-white text-3xl text-center tracking-[0.5em] focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  disabled={submitting || verifyCode.length !== 6}
                  className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-black rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all text-base cursor-pointer shadow-sm disabled:opacity-60"
                >
                  {submitting ? 'Okamžik…' : 'Ověřit a dokončit registraci'}
                </button>
              </form>

              <div className="grid grid-cols-2 gap-2 mt-4">
                <button
                  type="button"
                  onClick={handleResendCode}
                  disabled={submitting || resendIn > 0}
                  className="py-2.5 px-3 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <RefreshCw size={14} />
                  <span>
                    {resendIn > 0 ? `Znovu odeslat kód (${resendIn} s)` : 'Znovu odeslat kód'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleChangeEmail}
                  disabled={submitting}
                  className="py-2.5 px-3 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  <Mail size={14} />
                  <span>Změnit e-mail</span>
                </button>
              </div>
            </div>
          ) : resetMode ? (
            <PasswordResetPanel
              initialEmail={email}
              onBack={() => {
                setResetMode(false);
                setErrorMsg('');
              }}
              onAuthenticate={(user) => onAuthenticate(user)}
            />
          ) : (
          <>
          {/* Mode Switch Tabs */}
          <div className="grid grid-cols-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl mb-6 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => {
                setIsRegistering(false);
                setErrorMsg('');
              }}
              className={`py-2.5 rounded-xl font-extrabold text-sm transition-all cursor-pointer ${
                !isRegistering
                  ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-xs border-b-2 border-slate-200 dark:border-slate-700'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              Přihlášení
            </button>
            <button
              type="button"
              onClick={() => {
                setIsRegistering(true);
                setErrorMsg('');
              }}
              className={`py-2.5 rounded-xl font-extrabold text-sm transition-all cursor-pointer ${
                isRegistering
                  ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-xs border-b-2 border-slate-200 dark:border-slate-700'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              Registrace
            </button>
          </div>

          <h2 className="text-xl font-black text-slate-800 dark:text-white mb-1">
            {isRegistering ? 'Vytvořit nový účet' : 'Vítej zpátky'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-5">
            {isRegistering
              ? `Zaregistruj se zdarma a ulož si svůj postup v Trezoru ${vocabTotal()} slovíček.`
              : 'Přihlas se ke svému účtu a pokračuj ve výuce.'}
          </p>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/70 border-2 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-200 text-xs font-bold flex items-center gap-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate={!isRegistering && email.trim().toLowerCase() === 'admin'}
            className="space-y-4"
          >
            {isRegistering && (
              <div>
                <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  Přezdívka
                </label>
                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Např. Kuba23"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-bold text-slate-800 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                {isRegistering ? 'E-mail' : 'E-mail nebo jméno'}
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type={isRegistering ? 'email' : 'text'}
                  inputMode="email"
                  autoComplete={isRegistering ? 'email' : 'username'}
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isRegistering ? 'vas@email.cz' : 'vas@email.cz nebo přezdívka'}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-bold text-slate-800 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                Heslo
              </label>
              <div className="relative">
                <KeyRound
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="password"
                  autoComplete={isRegistering ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tvoje heslo"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-bold text-slate-800 dark:text-white text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Daily Goal Pace Selector on Registration */}
            {isRegistering && (
              <div>
                <label className="block text-sm font-extrabold text-slate-700 dark:text-slate-200 mb-1.5">
                  Zvol si denní cíl
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { pace: 1 as DailyGoalPace, title: 'Lehké', sub: '1 lekce/den' },
                      { pace: 2 as DailyGoalPace, title: 'Střední', sub: '2 lekce/den' },
                      { pace: 3 as DailyGoalPace, title: 'Intenzivní', sub: '3 lekce/den' }
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.pace}
                      type="button"
                      onClick={() => setDailyGoalPace(opt.pace)}
                      className={`p-2.5 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                        dailyGoalPace === opt.pace
                          ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-black'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-bold'
                      }`}
                    >
                      <div className="text-xs">{opt.title}</div>
                      <div className="text-[10px] opacity-80">{opt.sub}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Mandatory Legal Consent Checkbox ONLY on Registration Tab */}
            {isRegistering && (
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border-2 border-slate-200 dark:border-slate-700">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">
                  <input
                    type="checkbox"
                    checked={acceptedLegal}
                    onChange={(e) => setAcceptedLegal(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded accent-emerald-500 cursor-pointer shrink-0"
                  />
                  <span>
                    Souhlasím s{' '}
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => { e.preventDefault(); onOpenLegalModal('vop'); }}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpenLegalModal('vop'); } }}
                      className="text-emerald-600 dark:text-emerald-400 font-extrabold underline hover:text-emerald-500 cursor-pointer"
                    >
                      Všeobecnými obchodními podmínkami (VOP)
                    </span>{' '}
                    a seznámil(a) jsem se se{' '}
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => { e.preventDefault(); onOpenLegalModal('gdpr'); }}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpenLegalModal('gdpr'); } }}
                      className="text-emerald-600 dark:text-emerald-400 font-extrabold underline hover:text-emerald-500 cursor-pointer"
                    >
                      Zásadami ochrany osobních údajů (GDPR)
                    </span>{' '}
                    platformy SrmaLingua (Marek Šrajer, IČO: 19177682).
                  </span>
                </label>
                <label className="flex items-start gap-2.5 cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
                  <input
                    type="checkbox"
                    checked={acceptedAge}
                    onChange={(e) => setAcceptedAge(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded accent-emerald-500 cursor-pointer shrink-0"
                  />
                  <span>Je mi alespoň 15 let, nebo mám k registraci souhlas rodiče či jiného zákonného zástupce.</span>
                </label>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-black rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all text-base cursor-pointer shadow-sm disabled:opacity-60"
            >
              {submitting ? 'Okamžik…' : isRegistering ? 'Vytvořit účet' : 'Přihlásit se'}
            </button>
            {!isRegistering && (
              <button
                type="button"
                onClick={() => {
                  setResetMode(true);
                  setErrorMsg('');
                }}
                className="w-full text-center text-xs font-extrabold text-slate-500 dark:text-slate-400 hover:text-emerald-600 underline cursor-pointer"
              >
                Zapomněl(a) jsi heslo?
              </button>
            )}
          </form>

          {/* Continue as Guest */}
          <div className="mt-4">
            <button
              type="button"
              onClick={requestGuestStart}
              className="w-full py-3 px-4 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900/70 text-sky-700 dark:text-sky-300 font-extrabold text-sm rounded-2xl border-2 border-sky-200 dark:border-sky-800 border-b-4 border-b-sky-300 dark:border-b-sky-900 active:border-b-2 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <UserCheck size={18} />
              <span>Pokračovat jako host</span>
            </button>
          </div>
          <div className="mt-3">
            <button
              type="button"
              onClick={() => setKidLoginOpen(true)}
              className="w-full py-3 px-4 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 text-amber-800 dark:text-amber-300 font-extrabold text-sm rounded-2xl border-2 border-amber-200 dark:border-amber-800 cursor-pointer"
            >
              Přihlásit dítě
            </button>
          </div>
          </>
          )}
        </div>
        </div>
      </section>

      <footer className="w-full border-t-2 border-slate-200 dark:border-slate-800">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm font-bold text-slate-500 dark:text-slate-400">
          <div className="md:col-span-2 space-y-2 min-w-0">
            <p className="font-black text-slate-800 dark:text-white">Přehledy zdarma</p>
            <p className="leading-loose">
          {[
            ['/nemecka-slovicka-a1/', 'Německá slovíčka A1'],
            ['/nemecka-slovicka-a2/', 'A2'],
            ['/nemecka-slovicka-b1/', 'B1'],
            ['/nemecka-slovicka-b2/', 'B2'],
            ['/nemecka-slovicka-c1/', 'C1'],
            ['/der-die-das/', 'Der, die, das'],
            ['/slovosled-v2/', 'Slovosled V2'],
            ['/anglicka-slovicka-a1/', 'Anglická slovíčka A1'],
            ['/anglicka-slovicka-a2/', 'A2'],
            ['/anglicka-slovicka-b1/', 'B1'],
            ['/anglicka-slovicka-b2/', 'B2'],
            ['/anglicka-slovicka-c1/', 'C1']
          ].map(([href, label], i) => (
            <React.Fragment key={href}>
              {i > 0 && ' · '}
              <a href={href} className="text-sky-700 dark:text-sky-300 underline">
                {label}
              </a>
            </React.Fragment>
          ))}
            </p>
          </div>
          <nav aria-label="SrmaLingua na sociálních sítích" className="space-y-2">
            <p className="font-black text-slate-800 dark:text-white">Sleduj nás</p>
            <p className="leading-loose">
              {SOCIAL_LINKS.map(([name, href], i) => (
                <React.Fragment key={name}>
                  {i > 0 && ' · '}
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-sky-700 dark:text-sky-300 underline">
                    {name}
                  </a>
                </React.Fragment>
              ))}
            </p>
          </nav>
        </div>
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-8 space-y-2 text-xs font-bold text-slate-500 dark:text-slate-400">
          <p className="flex flex-wrap gap-x-4 gap-y-2">
            <button type="button" onClick={() => onOpenLegalModal('vop')} className="underline hover:text-slate-800 dark:hover:text-white cursor-pointer">
              Obchodní podmínky
            </button>
            <button type="button" onClick={() => onOpenLegalModal('gdpr')} className="underline hover:text-slate-800 dark:hover:text-white cursor-pointer">
              Ochrana osobních údajů
            </button>
            <button type="button" onClick={onOpenChangelog} className="underline hover:text-slate-800 dark:hover:text-white cursor-pointer">
              Novinky
            </button>
            <button type="button" onClick={onOpenBugReport} className="underline hover:text-slate-800 dark:hover:text-white cursor-pointer">
              Nahlásit chybu
            </button>
            {onOpenSupport && (
              <button type="button" onClick={onOpenSupport} className="underline text-rose-700 dark:text-rose-300 cursor-pointer">
                Podpořit projekt
              </button>
            )}
          </p>
          <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
            Provozovatel: Marek Šrajer, fyzická osoba podnikající, Malá Bělá 134, Bakov nad Jizerou, IČO 19177682
          </p>
          <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
            Web vytvořil{' '}
            <a href="https://mareksrajer.cz" className="font-extrabold underline text-slate-600 dark:text-slate-300">Marek Šrajer</a>
            <span aria-hidden="true" style={{ display: 'inline-block', width: '.5em', height: '.5em', borderRadius: '50%', marginLeft: '.3em', background: 'linear-gradient(90deg,#37E0D0,#8B5CFF)' }} />
          </p>
        </div>
      </footer>

    </div>
  );
}

