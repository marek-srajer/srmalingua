export default function App() {
  return (
    <SrmaErrorBoundary>
      {MISSION_CODE ? <MissionView /> : CLASS_DEMO ? <ClassDemoView /> : <SrmaLinguaInnerApp />}
    </SrmaErrorBoundary>
  );
}

function SrmaLinguaInnerApp() {
  // 1. Dark Mode State (persisted in localStorage)
  // Klávesa Esc zavře nejvyšší otevřené okno (klikne na jeho křížek „Zavřít“)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      // Rozepsaný text v poli se Escapem nezahodí
      const el = document.activeElement as HTMLInputElement | HTMLTextAreaElement | null;
      if (el && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') && el.value && el.value.trim() !== '') return;
      const overlays = (Array.from(document.querySelectorAll('.fixed.inset-0')) as HTMLElement[]).filter(
        (el) => el.getClientRects().length > 0
      );
      const top = overlays[overlays.length - 1];
      if (!top) return;
      const btn = top.querySelector('button[aria-label="Zavřít"]') as HTMLButtonElement | null;
      if (btn) btn.click();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(STORAGE_KEYS.DARK_MODE);
      return saved === 'true';
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEYS.DARK_MODE, String(darkMode));
      document.documentElement.classList.toggle('dark', darkMode);
      document.body.classList.toggle('dark', darkMode);
      document.documentElement.style.backgroundColor = darkMode
        ? '#11132A'
        : '#FFF8EE';
      document.body.style.backgroundColor = darkMode ? '#11132A' : '#FFF8EE';
      // overflow-x jen na body (přenese se na okno); na <html> by z body udělal posuvný
      // kontejner a boční panel s menu by přestal držet na místě
      document.body.style.overflowX = 'hidden';
    }
  }, [darkMode]);

  // 2. Users State (loaded from the server; Admin also gets all accounts)
  const [users, setUsers] = useState<UserAccount[]>([]);

  // 3. Current Logged-In User ID (server session cookie keeps the login)
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  // Host s kódem dětské třídy: dětský režim bez účtu, nic se neukládá
  const [kidGuest, setKidGuest] = useState<{ code: string; topicId: string | null } | null>(null);

  const currentUser = useMemo(
    () => users.find((u) => u.id === currentUserId) || null,
    [users, currentUserId]
  );

  // 4. Dynamic Curriculum Lessons State (CMS-editable, stored on the server)
  const [lessons, setLessons] = useState<LessonNode[]>(LESSONS_DATA);

  // 5. Listening Challenge 15-Minute Mute Timestamp
  const [listeningMutedUntil, setListeningMutedUntil] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = Number(
        window.localStorage.getItem(STORAGE_KEYS.LISTENING_MUTED_UNTIL) || '0'
      );
      return isNaN(saved) ? 0 : saved;
    }
    return 0;
  });

  const handleMuteListeningFor15Min = () => {
    const until = Date.now() + 15 * 60 * 1000;
    setListeningMutedUntil(until);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(
        STORAGE_KEYS.LISTENING_MUTED_UNTIL,
        String(until)
      );
    }
  };

  // 6. Navigation View State
  const [currentView, setCurrentView] = useState<
    'auth' | 'cesta' | 'trezor' | 'vzorce' | 'profil' | 'admin' | 'lesson' | 'podpora' | 'komunita' | 'ucitel' | 'pevnost' | 'trida'
  >('auth');
  // Učivo ze školy: režim se pamatuje (srma_mode), ?ucivo ho zapne, ?ucivo=<téma> otevře téma; v režimu ukazuje „cesta“ mřížku témat
  const [schoolMode, setSchoolModeState] = useState<boolean>(() => {
    try {
      if (new URLSearchParams(window.location.search).has('ucivo')) localStorage.setItem('srma_mode', 'ucivo');
      return localStorage.getItem('srma_mode') === 'ucivo';
    } catch {
      return new URLSearchParams(window.location.search).has('ucivo');
    }
  });
  const setSchoolMode = (on: boolean) => {
    try {
      if (on) localStorage.setItem('srma_mode', 'ucivo');
      else localStorage.removeItem('srma_mode');
    } catch {
      /* bez úložiště jen do zavření stránky */
    }
    setSchoolModeState(on);
  };
  const [schoolTopicId, setSchoolTopicId] = useState<string | null>(() => new URLSearchParams(window.location.search).get('ucivo') || null);
  // ?ucivo v jazyce bez témat: přepnout na jazyk, který témata má (postup se ještě nenačetl, není co ukládat)
  useEffect(() => {
    if (SCHOOL_COURSE !== ACTIVE_COURSE && new URLSearchParams(window.location.search).has('ucivo')) switchCourse(SCHOOL_COURSE, null);
  }, []);
  // přihlášený: ?ucivo si App už přečetla, z adresy pryč (jinak by po odhlášení spustilo hosta a po reloadu znovu zapnulo režim)
  useEffect(() => {
    if (!currentUser || SCHOOL_COURSE !== ACTIVE_COURSE) return;
    const url = new URL(window.location.href);
    if (url.searchParams.has('ucivo')) {
      url.searchParams.delete('ucivo');
      window.history.replaceState(null, '', url.toString());
    }
  }, [currentUser]);
  // chyby během testu tématu (≤ 2 = test splněn)
  const schoolMistakes = React.useRef(0);
  // Kvíz z odkazu ?kviz=KÓD pro přihlášeného; nabídka přeskočit lekce po registraci z kvízu
  const [appQuizCode, setAppQuizCode] = useState<string>(QUIZ_LINK_CODE);
  const [worksheetTopic, setWorksheetTopic] = useState<string | null>(WORKSHEET_LINK);
  // pevnost se otevírá vždy od začátku stránky (jinak by na mobilu zůstala odrolovaná pod scénou)
  useEffect(() => {
    if (currentView === 'pevnost' || currentView === 'ucitel') window.scrollTo({ top: 0 });
  }, [currentView]);
  useEffect(() => {
    const h = (e: Event) => {
      const code = String((e as CustomEvent).detail || '');
      if (/^\d{6}$/.test(code)) setAppQuizCode(code);
    };
    window.addEventListener('srma-open-quiz', h);
    const v = (e: Event) => {
      if ((e as CustomEvent).detail === 'pevnost') setCurrentView('pevnost');
    };
    window.addEventListener('srma-open-view', v);
    // úkol od učitele z Učiva ze školy: zapnout režim a otevřít téma
    const u = (e: Event) => {
      setSchoolMode(true);
      setSchoolTopicId(String((e as CustomEvent).detail || '') || null);
      setCurrentView('cesta');
    };
    window.addEventListener('srma-open-ucivo', u);
    return () => {
      window.removeEventListener('srma-open-quiz', h);
      window.removeEventListener('srma-open-view', v);
      window.removeEventListener('srma-open-ucivo', u);
    };
  }, []);
  const [quizBonusOffer, setQuizBonusOffer] = useState<typeof quizBonus>(null);
  // Návod po prvním přihlášení
  const [tourOpen, setTourOpen] = useState(false);
  const [askCourseAfterLogin, setAskCourseAfterLogin] = useState(false);
  const [startFirstLesson, setStartFirstLesson] = useState(() => {
    try {
      return sessionStorage.getItem('srma_first_lesson') === '1';
    } catch {
      return false;
    }
  });
  const [tourOffer, setTourOffer] = useState(false);
  const [tourOnlyNew, setTourOnlyNew] = useState(false);
  const [vaultSwitching, setVaultSwitching] = useState<string | null>(null);

  // 7. Full 2000-Word Vocabulary Catalog + Custom Imported Overrides
  const [customVocabOverrides, setCustomVocabOverrides] = useState<
    Record<number, Partial<VocabWord>>
  >({});

  const baseVocab2000 = useMemo(() => buildFull2000Vocabulary(), []);

  const vocabList = useMemo(() => {
    return baseVocab2000.map((word) =>
      customVocabOverrides[word.rank]
        ? { ...word, ...customVocabOverrides[word.rank] }
        : word
    );
  }, [baseVocab2000, customVocabOverrides]);

  // Active Lesson & Lesson Mode ('standard' | 'mistakes' | 'placement')
  const [activeLesson, setActiveLesson] = useState<LessonNode>(
    lessons[0] || LESSONS_DATA[0]
  );
  const [lessonMode, setLessonMode] = useState<
    'standard' | 'mistakes' | 'placement' | 'levelcheck' | 'practice'
  >('standard');
  // Procvičování mimo cestu (Věta dne, poslech): čas a chyby pro denní žebříček
  const practiceRef = React.useRef<{ kind: 'daily' | 'listening' | 'mix'; start: number; mistakes: number }>({ kind: 'listening', start: 0, mistakes: 0 });
  const [dailyBoardKey, setDailyBoardKey] = useState(0);
  const [levelCheckStages, setLevelCheckStages] = useState<number[]>([]);
  const [placementTargetSection, setPlacementTargetSection] =
    useState<Section | null>(null);
  const [activeGuidebookSection, setActiveGuidebookSection] =
    useState<Section | null>(null);
  const [vocabTest, setVocabTest] = useState<{
    kind: 'quiz' | 'placement';
    level: CefrLevel;
    seed?: number;
    challengeId?: number;
    opponentName?: string;
    reviewIds?: number[];
  } | null>(null);
  const [stepUpOffer, setStepUpOffer] = useState<{ from: Section; to: Section; doneCount: number } | null>(null);
  // Spoj dvojice (hra v Trezoru): slovíčka, ze kterých se losuje, a počet dvojic v kole
  const [matchGame, setMatchGame] = useState<{ pool: VocabWord[]; pairs: number } | null>(null);

  // Legal Modals ('vop' | 'gdpr' | null), Changelog Modal, Bug Report Modal
  const [activeLegalModal, setActiveLegalModal] = useState<
    'vop' | 'gdpr' | null
  >(null);
  const [showChangelogModal, setShowChangelogModal] = useState(false);
  // Podpora projektu & Síň slávy
  const [supportData, setSupportData] = useState<SupportData | null>(null);
  const [supportError, setSupportError] = useState('');
  const [showSupportModal, setShowSupportModal] = useState(false);
  // Síň slávy a dary zapíná/vypíná admin v „Správa podporovatelů“
  const supportOn = Boolean(supportData?.settings?.enabled);
  const [lessonCelebration, setLessonCelebration] = useState<{ title: string; xp: number; goalReached: boolean; heading?: string } | null>(null);
  const [supportNudgeDismissed, setSupportNudgeDismissed] = useState(false);
  const loadSupport = () => {
    srmaApi<SupportData & { ok: boolean }>('support.php')
      .then((r) => {
        setSupportData({ settings: r.settings, collected: r.collected, wall: r.wall });
        setSupportError('');
      })
      .catch(() => setSupportError('Síň slávy se teď nepodařilo načíst.'));
  };
  useEffect(loadSupport, []);

  // Instalace na plochu mobilu (PWA)
  const [installEvt, setInstallEvt] = useState<any>(null);
  const [installDismissed, setInstallDismissed] = useState(() => {
    try {
      return window.localStorage.getItem('srma_install_dismissed') === '1';
    } catch {
      return false;
    }
  });
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallEvt(e);
    };
    const onInstalled = () => setInstallEvt(null);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);
  const isStandalone =
    (typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches) ||
    (navigator as any).standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isTouch = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
  const showInstall = !isStandalone && !installDismissed && isTouch && (installEvt || isIOS);
  const dismissInstall = () => {
    setInstallDismissed(true);
    try {
      window.localStorage.setItem('srma_install_dismissed', '1');
    } catch {
      // ignore
    }
  };

  // Pozvánka od kamaráda
  const [inviteInfo, setInviteInfo] = useState<{ code: string; name: string } | null>(null);
  // Ochrana série za pozvánku (server ji pošle po uložení postupu, viz runProgressSave)
  const [freezeNotice, setFreezeNotice] = useState('');
  useEffect(() => {
    const f = (e: Event) => {
      const n = Math.max(0, Number((e as CustomEvent).detail) || 0);
      if (!n || !currentUser) return;
      const added = Math.min(STREAK_FREEZE_MAX, (currentUser.streakFreezes || 0) + n) - (currentUser.streakFreezes || 0);
      setUsers((prev) =>
        prev.map((u) => (u.id === currentUser.id ? { ...u, streakFreezes: Math.min(STREAK_FREEZE_MAX, (u.streakFreezes || 0) + n) } : u))
      );
      setFreezeNotice(
        added > 0
          ? '🎁 Přes pozvánku se zaregistroval nový kamarád – máš ochranu série navíc. Jeden zmeškaný den ti teď sérii nezruší.'
          : '🎁 Přes pozvánku se zaregistroval nový kamarád. Ochranu série už máš plnou, víc se jich nevejde.'
      );
    };
    window.addEventListener('srma-freeze-bonus', f);
    return () => window.removeEventListener('srma-freeze-bonus', f);
  }, [currentUser]);
  const [inviteBusy, setInviteBusy] = useState(false);
  useEffect(() => {
    const code = captureInviteFromUrl();
    if (!code) return;
    srmaApi<{ ok: boolean; name: string }>(`social.php?action=invite_info&code=${code}`)
      .then((r) => setInviteInfo({ code, name: r.name }))
      .catch(clearInviteCode);
  }, []);
  const dropInvite = () => {
    clearInviteCode();
    setInviteInfo(null);
  };

  // Komunita: přátelé a výzvy (žebříček si načítá CommunityView sám)
  const [social, setSocial] = useState<SocialOverview | null>(null);
  const [socialError, setSocialError] = useState('');
  const socialUserId = currentUser && currentUser.role !== 'Host' && normalizeRole(currentUser.role) !== 'Dítě' ? currentUser.id : '';
  const loadSocial = () => {
    if (!socialUserId) return;
    srmaApi<SocialOverview & { ok: boolean }>('social.php?action=overview')
      .then((r) => {
        setSocial({ me: r.me, friends: r.friends, incoming: r.incoming, outgoing: r.outgoing, challenges: r.challenges });
        setSocialError('');
      })
      .catch(() => setSocialError('Přátele a výzvy se teď nepodařilo načíst.'));
  };
  useEffect(() => {
    setSocial(null);
    loadSocial();
  }, [socialUserId]);
  useEffect(() => {
    if (currentView === 'komunita') loadSocial();
  }, [currentView]);
  // Živý souboj: otevřené okno a pozvánky (aplikace se ptá zhruba každých 20 s)
  const [liveDuelId, setLiveDuelId] = useState<number | null>(null);
  const [liveInvite, setLiveInvite] = useState<{ id: number; from: string; course: string; level: string } | null>(null);
  const dismissedInvites = React.useRef<Set<number>>(new Set());
  const openLive = (id: number, course: string) => {
    setLiveInvite(null);
    if (course && course !== ACTIVE_COURSE) {
      switchCourse(course, currentUser, { vyzva: String(id) });
      return;
    }
    setLiveDuelId(id);
  };
  const startChallengeTest = (c: SocialChallenge) => {
    if (c.course && c.course !== ACTIVE_COURSE) {
      switchCourse(c.course, currentUser, { vyzva: String(c.id) });
      return;
    }
    setVocabTest({ kind: 'quiz', level: (c.level || 'A1') as CefrLevel, seed: c.seed, challengeId: c.id, opponentName: c.opponent.name });
  };
  useEffect(() => {
    if (!socialUserId) return;
    const poll = () => {
      if (document.hidden || liveDuelId) return;
      srmaApi<{ ok: boolean; invites: { id: number; from: string; course: string; level: string }[] }>('social.php?action=live_poll')
        .then((r) => setLiveInvite(r.invites.find((i) => !dismissedInvites.current.has(i.id)) || null))
        .catch(() => undefined);
    };
    poll();
    const t = window.setInterval(poll, 20000);
    return () => window.clearInterval(t);
  }, [socialUserId, liveDuelId]);
  // po přepnutí jazyka kvůli výzvě (?vyzva=ID) ji rovnou otevřeme
  const pendingChallenge = React.useRef<number>(Number(new URLSearchParams(window.location.search).get('vyzva')) || 0);
  useEffect(() => {
    const id = pendingChallenge.current;
    if (!id || !social) return;
    pendingChallenge.current = 0;
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('vyzva');
      window.history.replaceState(null, '', url.toString());
    } catch {
      // nic
    }
    const c = social.challenges.find((x) => x.id === id);
    if (!c) return;
    if (c.kind === 'live') setLiveDuelId(id);
    else if (c.kind === 'test' && c.status === 'active' && !c.mySubmitted) startChallengeTest(c);
  }, [social]);
  const markTourDone = () => {
    if (!currentUser) return;
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, tourDone: true, tourV: TOUR_VERSION } : u)));
  };
  // Stávající uživatel, který ještě neviděl novinky z aktuální verze návodu
  const tourIsUpdate = !!currentUser && !!currentUser.tourDone && (currentUser.tourV || 0) < TOUR_VERSION;
  const tourCandidate =
    !!currentUser && normalizeRole(currentUser.role) !== 'Host' && normalizeRole(currentUser.role) !== 'Dítě' && (!currentUser.tourDone || (currentUser.tourV || 0) < TOUR_VERSION) && currentView === 'cesta' && !(schoolMode && SCHOOL_TOPICS.length > 0) && !quizBonusOffer && !liveDuelId && !appQuizCode
    // návod nepřekáží první lekci po registraci ani oslavě po ní
    && !startFirstLesson && !lessonCelebration && !askCourseAfterLogin;
  useEffect(() => {
    if (!tourCandidate || tourOpen || tourOffer) return;
    const t = window.setTimeout(() => setTourOffer(true), 1200);
    return () => window.clearTimeout(t);
  }, [tourCandidate]);
  const submitChallengeScore = (challengeId: number, score: number) => {
    srmaApi('social.php?action=challenge_submit', { id: challengeId, score })
      .catch(() => srmaAlert('Výsledek výzvy se nepodařilo odeslat. Zkus to prosím znovu.'))
      .finally(loadSocial);
  };
  const [showBugReportModal, setShowBugReportModal] = useState(false);

  // Changelog State
  const [changelog, setChangelog] = useState<ChangelogEntry[]>(INITIAL_CHANGELOG);
  const visibleChangelog = supportOn ? changelog : changelog.filter((e) => e.id !== 'cl-7');

  // Bug Reports State (only staff with canViewBugs get the list from the server)
  const [bugReports, setBugReports] = useState<BugReport[]>([]);

  // --- Server sync: shared content + session restore on page load ---
  const pendingContentSave = React.useRef<Set<string>>(new Set());

  useEffect(() => {
    srmaApi('content.php')
      .then((res) => {
        const resLessons = res['lessons' + CONTENT_SUFFIX];
        const resVocab = res['vocab' + CONTENT_SUFFIX];
        if (Array.isArray(resLessons) && resLessons.length > 0) {
          setLessons(resLessons);
        }
        if (resVocab && typeof resVocab === 'object' && !Array.isArray(resVocab)) {
          setCustomVocabOverrides(resVocab);
        }
        if (Array.isArray(res.changelog) && res.changelog.length > 0) {
          setChangelog(res.changelog);
        }
      })
      .catch(() => {
        // keep built-in content
      });
    // Kontrola přihlášení: krátký výpadek serveru nebo sítě nesmí vypadat jako odhlášení
    const applyMe = (res: any) => {
        // testovací účty a Admin se do statistiky nepočítají
        if (res.user && (res.user.testAccount === true || res.user.role === 'Admin')) statsOff = true;
        startVisitCounter(!res.user);
        if (res.imp) {
          (window as any).__srmaImp = true;
          window.dispatchEvent(new CustomEvent('srma-imp'));
        }
        // Kurz v přípravě smí otevřít jen Admin – ostatní (i host) se vrátí na němčinu
        if (!courseVisible(ACTIVE_COURSE, res.user)) {
          try {
            localStorage.setItem('srma_course', 'de');
          } catch {
            /* nic */
          }
          const url = new URL(window.location.href);
          url.searchParams.set('kurz', 'de');
          url.searchParams.delete('host');
          window.location.replace(url.toString());
          return;
        }
        if (res.user) {
          const me = hydrateUserAccount(res.user);
          setUsers([me]);
          setCurrentUserId(me.id);
          // po přepnutí jazyka v Trezoru (?zobrazit=trezor) zůstaneme v Trezoru
          const url = new URL(window.location.href);
          const show = url.searchParams.get('zobrazit');
          setCurrentView(show === 'trezor' ? 'trezor' : 'cesta');
          if (show) {
            url.searchParams.delete('zobrazit');
            window.history.replaceState(null, '', url.toString());
          }
        }
    };
    const RETRY_MS = [1500, 4000];
    let retryOnWake = false;
    const checkSession = (attempt: number) => {
      srmaApi('auth.php?action=me')
        .then((res) => {
          retryOnWake = false;
          applyMe(res);
          setSessionChecked(true);
        })
        .catch((err) => {
          const status = (err as Error & { status?: number }).status;
          // opakujeme jen výpadek (síť nebo chyba serveru 5xx), ne běžnou odpověď „nepřihlášen“
          const transient = status === undefined || status === 0 || status >= 500;
          if (transient && attempt < RETRY_MS.length) {
            window.setTimeout(() => checkSession(attempt + 1), RETRY_MS[attempt]);
            return;
          }
          // server pořád nedostupný: ukážeme přihlášení, ale zkusíme to znovu po návratu sítě / do záložky
          retryOnWake = transient;
          setSessionChecked(true);
        });
    };
    checkSession(0);
    const onWake = () => {
      if (retryOnWake && document.visibilityState === 'visible') {
        retryOnWake = false;
        checkSession(RETRY_MS.length);
      }
    };
    window.addEventListener('online', onWake);
    document.addEventListener('visibilitychange', onWake);
    return () => {
      window.removeEventListener('online', onWake);
      document.removeEventListener('visibilitychange', onWake);
    };
  }, []);

  const saveSharedContent = (name: 'lessons' | 'vocab' | 'changelog', value: unknown) => {
    srmaApi('content.php', { name: name === 'changelog' ? name : name + CONTENT_SUFFIX, value }).catch((err) =>
      srmaAlert(`Změny se nepodařilo uložit na server: ${err.message}`)
    );
  };

  useEffect(() => {
    if (pendingContentSave.current.delete('lessons')) {
      saveSharedContent('lessons', lessons);
    }
  }, [lessons]);

  useEffect(() => {
    if (pendingContentSave.current.delete('vocab')) {
      saveSharedContent('vocab', customVocabOverrides);
    }
  }, [customVocabOverrides]);

  useEffect(() => {
    if (pendingContentSave.current.delete('changelog')) {
      saveSharedContent('changelog', changelog);
    }
  }, [changelog]);

  // Admin gets all accounts, Helfer/Editor/Admin get the bug reports
  const currentRole = currentUser ? normalizeRole(currentUser.role) : null;
  useEffect(() => {
    if (!currentRole || currentRole === 'Host') return;
    if (ROLE_CONFIG[currentRole].canManageUsers) {
      srmaApi('users.php')
        .then((res) => {
          // parentName posílá jen seznam pro Admina – hydrateUserAccount ho nezná
          const all: UserAccount[] = (res.users || []).map((u: UserAccount) => ({
            ...hydrateUserAccount(u),
            parentName: u.parentName
          }));
          // keep the local (possibly newer) copy of the logged-in user
          setUsers((prev) => {
            const mine = prev.find((u) => u.id === currentUserId);
            return all.map((u) => (mine && u.id === mine.id ? mine : u));
          });
        })
        .catch(() => {
          // ignore
        });
    }
    if (ROLE_CONFIG[currentRole].canViewBugs) {
      srmaApi('bugs.php')
        .then((res) => setBugReports(res.bugs || []))
        .catch(() => {
          // ignore
        });
    }
  }, [currentUserId, currentRole]);

  // Progress & profile of the logged-in user are saved to the server (debounced, jedno odeslání naráz)
  const [saveState, setSaveState] = useState<SaveState>('ok');
  // Offline: učení běží dál, postup se uloží po návratu signálu; při zavírání bez signálu prohlížeč varuje
  const [offline, setOffline] = useState(() => typeof navigator !== 'undefined' && navigator.onLine === false);
  useEffect(() => {
    const on = () => {
      setOffline(false);
      retryProgressSaveNow();
    };
    const off = () => setOffline(true);
    const warn = (e: BeforeUnloadEvent) => {
      if (navigator.onLine === false && hasUnsavedProgress()) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    window.addEventListener('beforeunload', warn);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
      window.removeEventListener('beforeunload', warn);
    };
  }, []);
  // Dětský profil: vypršené přihlášení (8 h, změněný PIN, smazaný profil) → rovnou na přihlášení
  useEffect(() => {
    if (saveState === 'auth' && currentUser && normalizeRole(currentUser.role) === 'Dítě') handleLogout();
  }, [saveState]);
  useEffect(() => {
    saveNotify = setSaveState;
    const onHide = () => {
      if (document.visibilityState === 'hidden') flushProgressSave();
    };
    window.addEventListener('pagehide', flushProgressSave);
    document.addEventListener('visibilitychange', onHide);
    return () => {
      window.removeEventListener('pagehide', flushProgressSave);
      document.removeEventListener('visibilitychange', onHide);
    };
  }, []);
  const userRev = React.useRef(0);
  useEffect(() => {
    userRev.current++;
    if (!currentUser || normalizeRole(currentUser.role) === 'Host') return;
    scheduleProgressSave(currentUser);
  }, [currentUser]);
  // Návrat do záložky po delší době: načíst čerstvý postup (mezitím se mohl učit na jiném zařízení), jinak by starý stav přepsal nový
  useEffect(() => {
    let hiddenAt = 0;
    const onVis = () => {
      if (document.visibilityState === 'hidden') {
        hiddenAt = Date.now();
        return;
      }
      if (!hiddenAt || Date.now() - hiddenAt < 60000 || hasUnsavedProgress()) return;
      hiddenAt = 0;
      const rev = userRev.current;
      srmaApi('auth.php?action=me')
        .then((res: any) => {
          // mezitím změna na stránce nebo neuložený postup: přednost má to, co je tady
          if (!res?.user || rev !== userRev.current || hasUnsavedProgress()) return;
          const me = hydrateUserAccount(res.user);
          setUsers((prev) => (prev.some((u) => u.id === me.id && normalizeRole(u.role) !== 'Host') ? prev.map((u) => (u.id === me.id ? me : u)) : prev));
        })
        .catch(() => {
          /* offline: zůstane, co je */
        });
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Automated Email Notification Logs & Active Toast Preview
  // Log e-mailů jen v paměti (neukládá se do prohlížeče – zbytečné osobní údaje)
  const [emailLogs, setEmailLogs] = useState<EmailNotificationLog[]>([]);

  // Jednorázový úklid prohlížeče: starý log e-mailů a hesla ze starých lokálních účtů
  useEffect(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.EMAIL_LOGS);
      const old = JSON.parse(
        window.localStorage.getItem(STORAGE_KEYS.LEGACY_USERS) || '[]'
      );
      if (Array.isArray(old) && old.some((u: any) => u && u.password)) {
        window.localStorage.setItem(
          STORAGE_KEYS.LEGACY_USERS,
          JSON.stringify(old.map(({ password: _p, ...rest }: any) => rest))
        );
      }
    } catch {
      // ignore
    }
  }, []);

  const [activeEmailToast, setActiveEmailToast] =
    useState<EmailNotificationLog | null>(null);

  const triggerAutomatedEmail = (
    to: string,
    subject: string,
    body: string,
    type: EmailDispatchType,
    extra?: {
      screenshotBase64?: string;
      reporterName?: string;
      category?: string;
      description?: string;
    }
  ) => {
    const isBug =
      type === 'bug_submitted' ||
      type === 'bug_resolved' ||
      type === 'confirmation' ||
      type === 'resolved';
    const normalizedType: 'bug_submitted' | 'bug_resolved' | 'welcome_general' =
      type === 'bug_submitted' || type === 'confirmation'
        ? 'bug_submitted'
        : type === 'bug_resolved' || type === 'resolved'
        ? 'bug_resolved'
        : 'welcome_general';

    const fromHeader = isBug
      ? 'Tým SrmaLingua <danke@srma.cz>'
      : 'SrmaLingua <noreply@srma.cz>';

    const mailId = `mail-${Date.now()}`;
    const newEmail: EmailNotificationLog = {
      id: mailId,
      from: fromHeader,
      to,
      subject,
      body,
      sentAt: new Date().toLocaleString('cs-CZ'),
      type: normalizedType,
      deliveryStatus: 'preview_fallback'
    };

    setEmailLogs((prev) => [newEmail, ...prev]);
    // náhled e-mailu jen u hlášení chyb; uvítací a informační e-mail by po registraci zakryl výběr jazyka
    if (isBug) setActiveEmailToast(newEmail);

    // Dispatch real email via ./send-mail.php on Endora hosting (with graceful fallback in preview mode)
    if (typeof window !== 'undefined' && typeof window.fetch === 'function') {
      const htmlBody = `<p>${body.replace(/\n/g, '<br />')}</p>`;
      window
        .fetch('./send-mail.php', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            'X-SRMA-Request': '1'
          },
          body: JSON.stringify({
            type: normalizedType,
            toEmail: to,
            subject,
            htmlBody,
            screenshotBase64: extra?.screenshotBase64 || '',
            reporterName: extra?.reporterName || '',
            category: extra?.category || '',
            description: extra?.description || body
          })
        })
        .then((res) => (res.ok ? res.json() : null))
        .then((json) => {
          if (json && json.ok) {
            setEmailLogs((prev) =>
              prev.map((m) =>
                m.id === mailId ? { ...m, deliveryStatus: 'sent_php' } : m
              )
            );
            setActiveEmailToast((curr) =>
              curr && curr.id === mailId
                ? { ...curr, deliveryStatus: 'sent_php' }
                : curr
            );
          }
        })
        .catch(() => {
          // Graceful fallback when running locally without PHP server
        });
    }
  };

  const handlePublishChangelog = (entry: Omit<ChangelogEntry, 'id' | 'date'>) => {
    const newEntry: ChangelogEntry = {
      ...entry,
      id: `cl-${Date.now()}`,
      date: new Date().toLocaleDateString('cs-CZ')
    };
    pendingContentSave.current.add('changelog');
    setChangelog((prev) => [newEntry, ...prev]);
    if (currentUser?.email && isValidEmailAddress(currentUser.email)) {
      triggerAutomatedEmail(
        currentUser.email,
        `Novinka v SrmaLingua (${newEntry.version}): ${newEntry.title}`,
        `Dobrý den,\n\nv aplikaci SrmaLingua jsme právě vydali novou aktualizaci ${newEntry.version} – ${newEntry.title}.\n\nPřejeme spoustu úspěchů při studiu jazyků,\nTým SrmaLingua`,
        'welcome_general'
      );
    }
  };

  const handleSubmitBugReport = (data: {
    reporterEmail: string;
    reporterName: string;
    category: BugCategory;
    description: string;
    screenshotDataUrl?: string;
  }): Promise<void> =>
    srmaApi('bugs.php?action=create', data).then((res) => {
      const bug: BugReport | undefined = res.bug;
      if (bug) {
        setBugReports((prev) => [bug, ...prev]);
      }
      const to = bug?.reporterEmail || '';
      if (to) {
        const summaryDetails = data.screenshotDataUrl
          ? `${data.description} (+ přiložený snímek obrazovky)`
          : data.description;
        triggerAutomatedEmail(
          to,
          'Děkujeme za nahlášení chyby | SrmaLingua',
          `Dobrý den, moc děkujeme, že nám pomáháte vylepšovat aplikaci SrmaLingua! Vaše hlášení chyby jsme v pořádku přijali a předali k prověření. Jakmile chybu opravíme, dáme Vám vědět dalším e-mailem.\n\nShrnutí Vašeho hlášení:\n${summaryDetails}\n\nPřejeme spoustu úspěchů při studiu jazyků,\nTým SrmaLingua`,
          'bug_submitted',
          {
            screenshotBase64: data.screenshotDataUrl,
            reporterName: bug?.reporterName || data.reporterName,
            category: data.category,
            description: data.description
          }
        );
      } else {
        // host bez e-mailu: potvrzení se neposílá, jen upozornění pro tým
        window
          .fetch('./send-mail.php', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
              'X-SRMA-Request': '1'
            },
            body: JSON.stringify({ type: 'bug_submitted' })
          })
          .catch(() => {
            // ignore
          });
      }
    });

  const handleResolveBugReport = (bugId: string) => {
    const target = bugReports.find((b) => b.id === bugId);
    if (!target) return;
    srmaApi('bugs.php?action=resolve', { id: bugId }).catch((err) =>
      srmaAlert(err.message)
    );

    setBugReports((prev) =>
      prev.map((b) =>
        b.id === bugId
          ? {
              ...b,
              status: 'Vyřešeno',
              resolvedAt: new Date().toLocaleString('cs-CZ')
            }
          : b
      )
    );

    if (target.reporterEmail) {
      triggerAutomatedEmail(
        target.reporterEmail,
        'Chyba byla opravena! 🎉 | SrmaLingua',
        'Dobrý den, máme pro Vás skvělou zprávu! Chyba, kterou jste nám v aplikaci SrmaLingua nahlásili, byla právě opravena. Ještě jednou Vám děkujeme za zpětnou vazbu a trpělivost.\n\nTým SrmaLingua',
        'bug_resolved',
        {
          reporterName: target.reporterName,
          category: target.category,
          description: target.description
        }
      );
    }
  };

  const handleRejectBugReport = (bugId: string, reason: string) => {
    const target = bugReports.find((b) => b.id === bugId);
    if (!target) return;
    srmaApi('bugs.php?action=reject', { id: bugId, reason })
      .then((res) => {
        setBugReports((prev) =>
          prev.map((b) =>
            b.id === bugId
              ? { ...b, status: 'Zamítnuto', rejectReason: reason, resolvedAt: new Date().toLocaleString('cs-CZ') }
              : b
          )
        );
        if (res.canMail) {
          window
            .fetch('./send-mail.php', {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-SRMA-Request': '1' },
              body: JSON.stringify({ type: 'bug_rejected' })
            })
            .catch(() => {
              // e-mail je jen informační
            });
        }
      })
      .catch((err) => srmaAlert(err.message));
  };

  const handleDeleteBugReport = async (bugId: string) => {
    const permanent = isAdmin;
    if (
      !(await srmaConfirm(
        permanent
          ? 'Smazat hlášení natrvalo? Nálezci se nic neodešle a nejde to vrátit.'
          : 'Skrýt hlášení? Zmizí jen z tvého seznamu, administrátor ho uvidí dál.'
      ))
    )
      return;
    srmaApi('bugs.php?action=delete', { id: bugId })
      .then(() => setBugReports((prev) => prev.filter((b) => b.id !== bugId)))
      .catch((err) => srmaAlert(err.message));
  };

  const handleAddBugComment = (bugId: string, text: string) => {
    if (!currentUser || !text.trim()) return;
    const newComment: BugComment = {
      id: `comm-${Date.now()}`,
      authorName: currentUser.username,
      authorRole: currentUser.role,
      text: text.trim(),
      createdAt: new Date().toLocaleString('cs-CZ')
    };
    setBugReports((prev) =>
      prev.map((b) =>
        b.id === bugId
          ? { ...b, comments: [...(b.comments || []), newComment] }
          : b
      )
    );
    srmaApi('bugs.php?action=comment', { id: bugId, text: newComment.text }).catch(
      (err) => srmaAlert(err.message)
    );
  };

  // Current user's mastered & practicing sets
  const masteredSet = useMemo(
    () => new Set(currentUser?.masteredWordIds || []),
    [currentUser]
  );
  const practicingSet = useMemo(
    () => new Set(currentUser?.practicingWordIds || []),
    [currentUser]
  );
  const masteredWordsCount = masteredSet.size;

  // All exercises flattened into a plain object lookup for Mistake Tracker
  const genMistakeKey = (currentUser ? dueMistakeIds(currentUser) : []).filter((id) => id.startsWith('gen-') || id.startsWith('ucivo-')).join(',');
  const allExercisesLookup = useMemo(() => {
    const exerciseLookup: Record<string, Exercise> = {};
    genMistakeKey.split(',').filter(Boolean).forEach((exId) => {
      const base = exId.replace(/-ex-\d+$/, '');
      const gl = buildGeneratedLesson(base) || buildSchoolLesson(base);
      gl?.exercises.forEach((ex) => {
        exerciseLookup[ex.id] = ex;
      });
    });
    if (Array.isArray(lessons)) {
      lessons.forEach((l) => {
        if (l && Array.isArray(l.exercises)) {
          l.exercises.forEach((ex) => {
            if (ex && ex.id) {
              exerciseLookup[ex.id] = ex;
            }
          });
        }
      });
    }
    return exerciseLookup;
  }, [lessons, genMistakeKey]);

  // --- Auth Handlers ---
  const handleAuthenticate = (user: UserAccount, isNewRegistration = false) => {
    if (isNewRegistration) dropInvite();
    const hydrated = hydrateUserAccount(user);
    setUsers((prev) => {
      const exists = prev.some((u) => u.id === hydrated.id);
      return exists
        ? prev.map((u) => (u.id === hydrated.id ? hydrated : u))
        : [...prev, hydrated];
    });
    setCurrentUserId(hydrated.id);
    setCurrentView('cesta');
    // jen nový účet (stávající uživatelé už jazyk mají): zeptat se jednou na jazyk
    if (isNewRegistration && hydrated.role !== 'Host' && shouldAskCourse()) setAskCourseAfterLogin(true);
    // nový účet bez postupu: rovnou první lekce (návod až po ní, viz tourCandidate); přežije i načtení stránky po výběru jazyka
    if (isNewRegistration && hydrated.role !== 'Host' && !(hydrated.completedLessons || []).length && !quizBonus) {
      try {
        sessionStorage.setItem('srma_first_lesson', '1');
      } catch {
        /* bez úložiště jen tahle stránka */
      }
      setStartFirstLesson(true);
    }
    if (isNewRegistration && quizBonus) {
      setQuizBonusOffer(quizBonus);
      quizBonus = null;
    }

    if (
      isNewRegistration &&
      hydrated.email &&
      isValidEmailAddress(hydrated.email) &&
      hydrated.role !== 'Host'
    ) {
      triggerAutomatedEmail(
        hydrated.email,
        'Vítejte v SrmaLingua! 🇩🇪🇬🇧🇪🇸',
        `Dobrý den, vítejte v aplikaci SrmaLingua! Váš účet je připravený – čeká na Vás němčina, angličtina i španělština: v každém jazyce zhruba 2500 nejdůležitějších slovíček a trénink větné skladby bez zdlouhavého psaní na klávesnici. Mezi jazyky přepínáte nahoře na Cestě. Držíme palce u první lekce!\nTým SrmaLingua`,
        'welcome_general'
      );
    }
  };

  const [showGuestSave, setShowGuestSave] = useState(false);
  // Host vidí jen ukázku (úroveň A1); zbytek láká k registraci
  const [guestGate, setGuestGate] = useState<string | null>(null);
  const isGuestUser = !!currentUser && normalizeRole(currentUser.role) === 'Host';
  const guestOnly = (what: string) => {
    if (!isGuestUser) return false;
    setGuestGate(what);
    return true;
  };
  const handleLogout = async () => {
    // neuložený postup (lekce před chvílí, výpadek sítě) nejdřív odešleme; když to nejde, zeptáme se
    if (
      currentUser &&
      normalizeRole(currentUser.role) !== 'Host' &&
      saveState !== 'auth' && // vypršelé přihlášení: uložit stejně nejde
      !(await flushProgressSaveNow()) &&
      !(await srmaConfirm('Poslední postup se nepodařilo uložit. Když se teď odhlásíš, přijdeš o něj. Odhlásit se i tak?'))
    )
      return;
    resetProgressSave();
    clearKidsList();
    if (currentUser && normalizeRole(currentUser.role) === 'Host' && ((currentUser.xp || 0) > 0 || (currentUser.completedLessons || []).length > 0)) {
      // postup hosta si pamatujeme do registrace (jen v paměti)
      guestCarry = { ...serializeUser(currentUser) } as typeof guestCarry;
    }
    if (currentUser && normalizeRole(currentUser.role) !== 'Host') {
      srmaApi('auth.php?action=logout', {}).catch(() => {
        // ignore
      });
    }
    setCurrentUserId(null);
    setUsers([]);
    setBugReports([]);
    setCurrentView('auth');
  };

  // --- Smazání vlastního účtu (GDPR – výmaz) ---
  const handleDeleteAccount = (password: string): Promise<void> =>
    srmaApi('auth.php?action=delete_account', { password }).then(() => {
      resetProgressSave();
      clearKidsList();
      setCurrentUserId(null);
      setUsers([]);
      setBugReports([]);
      setCurrentView('auth');
    });

  // --- Mistake Tracker ("Chybovník") Handlers ---
  const handleRecordMistake = (exerciseId: string, germanWords: string[]) => {
    if (!currentUser) return;
    if (lessonMode === 'practice') practiceRef.current.mistakes += 1;
    if (SCHOOL_LESSON_RE.test(activeLesson.id)) schoolMistakes.current += 1;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        const nextExIds = Array.from(
          new Set([...(u.mistakeExerciseIds || []), exerciseId])
        );
        const nextWords = Array.from(
          new Set([...(u.mistakeWords || []), ...germanWords])
        );
        return {
          ...u,
          mistakeExerciseIds: nextExIds,
          mistakeWords: nextWords
        };
      })
    );
  };

  const handleResolveMistake = (exerciseId: string) => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        // opravená věta se vrátí za 1, 3 a 7 dní; po třetím správném opakování zmizí
        const today = isoToday();
        const review = { ...(u.mistakeReview || {}) };
        const wasActive = (u.mistakeExerciseIds || []).includes(exerciseId);
        const box = wasActive ? 0 : review[exerciseId]?.[0] ?? 0;
        if (box >= MISTAKE_REVIEW_DAYS.length) delete review[exerciseId];
        else review[exerciseId] = [box + 1, addDays(today, MISTAKE_REVIEW_DAYS[box])];
        return {
          ...fortUserTask(u, 'chyby'),
          mistakeReview: review,
          mistakeExerciseIds: (u.mistakeExerciseIds || []).filter(
            (id) => id !== exerciseId
          )
        };
      })
    );
  };

  const handleStartMistakePractice = () => {
    if (guestOnly('Chybovník')) return;
    if (!currentUser) return;
    const mistakeExercises = dueMistakeIds(currentUser)
      .map((id) => allExercisesLookup[id])
      .filter((x): x is Exercise => Boolean(x));

    if (mistakeExercises.length === 0) return;
    // úroveň podle vět v Chybovníku (dřív natvrdo A1), např. „B1–B2“
    const levels = mistakeExercises
      .map<CefrLevel | undefined>((ex) => (lessons.find((l) => l.exercises.some((e) => e.id === ex.id)) || buildGeneratedLesson(ex.id.replace(/-ex-\d+$/, '')) || buildSchoolLesson(ex.id.replace(/-ex-\d+$/, '')))?.level)
      .filter((lv): lv is CefrLevel => Boolean(lv))
      .sort();
    const lowest = levels[0] || 'A1';
    const highest = levels[levels.length - 1] || 'A1';

    const customLesson: LessonNode = {
      id: 'chybovnik-session',
      sectionId: 'sec-1',
      level: lowest,
      levelLabel: lowest === highest ? lowest : `${lowest}–${highest}`,
      title: 'Chybovník (trénink tvých chyb)',
      subtitle: 'Oprav věty a slovíčka, ve kterých jsi dříve chyboval(a)',
      xpReward: 25,
      wordsCount: mistakeExercises.length,
      vocabRankRange: [1, 1],
      exercises: mistakeExercises
    };
    setActiveLesson(customLesson);
    setLessonMode('mistakes');
    setPlacementTargetSection(null);
    setCurrentView('lesson');
  };

  // --- Věta dne a poslechový trénink (procvičování mimo cestu) ---
  const startPractice = (kind: 'daily' | 'listening' | 'mix', lesson: LessonNode) => {
    if (guestOnly(kind === 'daily' ? 'Věta dne' : kind === 'mix' ? 'Dnešní mix' : 'Trénink poslechu')) return;
    practiceRef.current = { kind, start: Date.now(), mistakes: 0 };
    setActiveLesson(lesson);
    setLessonMode('practice');
    setPlacementTargetSection(null);
    setCurrentView('lesson');
  };
  const handleStartDaily = () => {
    const picked = pickDailyExercise();
    if (!picked) return;
    startPractice('daily', {
      ...picked.lesson,
      id: 'daily-challenge',
      title: '⭐ Věta dne',
      subtitle: 'Jedna těžší věta pro všechny – kdo ji složí nejrychleji a bez chyby?',
      xpReward: 15,
      wordsCount: 1,
      vocabRankRange: [1, 0],
      exercises: [{ ...picked.exercise, isListeningChallenge: false }]
    });
  };
  const handleStartListening = () => {
    if (!currentUser) return;
    const done = new Set(currentUser.completedLessons);
    const source = LESSONS_DATA.filter((l) => done.has(l.id));
    const pool: Exercise[] = [];
    (source.length ? source : LESSONS_DATA.slice(0, 2)).forEach((l) => pool.push(...l.exercises));
    const ten = shuffleWith<Exercise>(pool, seededRandom(Date.now()))
      .slice(0, 10)
      .map((ex) => ({ ...ex, isListeningChallenge: true }));
    startPractice('listening', {
      ...LESSONS_DATA[0],
      id: 'listening-practice',
      title: '🎧 Poslechový trénink',
      subtitle: 'Poslechni si větu a slož ji – bez českého zadání',
      xpReward: 25,
      wordsCount: ten.length,
      vocabRankRange: [1, 0],
      exercises: ten
    });
  };

  // Dnešní mix (~10 minut): až 4 věty z Chybovníku, opakování z hotových lekcí a kousek další lekce
  const handleStartMix = () => {
    if (!currentUser) return;
    const rnd = seededRandom(Date.now());
    const done = new Set(currentUser.completedLessons);
    const mistakes = dueMistakeIds(currentUser)
      .map((id) => allExercisesLookup[id])
      .filter((x): x is Exercise => Boolean(x))
      .slice(0, 4);
    const used = new Set(mistakes.map((e) => e.id));
    const next = lessons.find((l) => !done.has(l.id) && l.exercises.length > 0);
    const fresh = next ? playableLesson(next).exercises.filter((e) => !used.has(e.id)).slice(0, 3) : [];
    fresh.forEach((e) => used.add(e.id));
    const pool: Exercise[] = [];
    lessons.filter((l) => done.has(l.id)).forEach((l) => pool.push(...l.exercises.filter((e) => !used.has(e.id))));
    const review = shuffleWith<Exercise>(pool, rnd).slice(0, 10 - mistakes.length - fresh.length);
    const exercises = [...mistakes, ...review, ...fresh].map((ex) => ({ ...ex, isListeningChallenge: false }));
    if (!exercises.length) return;
    startPractice('mix', {
      ...LESSONS_DATA[0],
      id: 'mix-practice',
      title: '⚡ Dnešní mix',
      subtitle: 'Tvoje chyby, opakování a kousek další lekce',
      xpReward: 25,
      wordsCount: exercises.length,
      vocabRankRange: [1, 0],
      exercises
    });
  };

  // --- Section Placement / Skip Test ("Přeskočit sekci") Handler ---
  const handleStartPlacementTest = (targetSection: Section) => {
    if (guestOnly('Test úrovně')) return;
    // Draw 10 sentences from the previous section (or target section if order === 1)
    const prevSectionOrder = Math.max(1, targetSection.order - 1);
    const prevSection =
      SECTIONS_DATA.find((s) => s.order === prevSectionOrder) || targetSection;
    const prevLessons = lessons.filter((l) => l.sectionId === prevSection.id);
    // náhodně ze všech úrovní předchozí kapitoly (včetně nových a příběhových)
    const all: Exercise[] = [];
    prevLessons.forEach((l) => all.push(...l.exercises));
    const pool: Exercise[] = shuffleWith<Exercise>(all, seededRandom(Date.now()));
    const tenExercises = pool.slice(0, 10).map((ex) => ({
      ...ex,
      isListeningChallenge: false
    }));

    const placementLesson: LessonNode = {
      id: `placement-${targetSection.id}`,
      sectionId: targetSection.id,
      level: targetSection.level,
      title: `Rozřazovací test: Odemčení sekce ${targetSection.level}`,
      subtitle: 'Zvládni 10 vět s nejvýš 2 chybami a odemkneš celou kapitolu',
      xpReward: 60,
      wordsCount: 25,
      vocabRankRange: [1, 25],
      exercises: tenExercises
    };

    setActiveLesson(placementLesson);
    setLessonMode('placement');
    setPlacementTargetSection(targetSection);
    setCurrentView('lesson');
  };

  // --- Test úrovně („Umím věty“): 5 vět z každé kapitoly A1 → B2 ---
  const handleStartLevelCheck = () => {
    if (guestOnly('Test „Umím věty“')) return;
    const exercises: Exercise[] = [];
    const stages: number[] = [];
    SECTIONS_DATA.slice()
      .sort((a, b) => a.order - b.order)
      .slice(0, 4)
      .forEach((sec, si) => {
        const pool: Exercise[] = [];
        lessons.filter((l) => l.sectionId === sec.id).forEach((l) => pool.push(...l.exercises));
        shuffleWith<Exercise>(pool, seededRandom(Date.now() + si))
          .slice(0, 5)
          .forEach((ex: Exercise) => {
            exercises.push({ ...ex, isListeningChallenge: false });
            stages.push(si);
          });
      });
    setActiveLesson({
      id: 'levelcheck',
      sectionId: SECTIONS_DATA[0].id,
      level: 'A1',
      title: 'Umím věty: odemkni kapitoly, které zvládáš',
      subtitle: `5 vět z každé kapitoly ${levelRange()}; 2 chyby v kapitole test ukončí`,
      xpReward: 0,
      wordsCount: 0,
      vocabRankRange: [1, 25],
      exercises
    });
    setLevelCheckStages(stages);
    setLessonMode('levelcheck');
    setPlacementTargetSection(null);
    setCurrentView('lesson');
  };

  const handleLevelCheckEnd = (passed: number) => {
    if (currentUser && passed > 0) {
      const sorted = SECTIONS_DATA.slice().sort((a, b) => a.order - b.order);
      const passedIds = new Set(sorted.slice(0, passed).map((s) => s.id));
      const done = lessons.filter((l) => passedIds.has(l.sectionId)).map((l) => l.id);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id
            ? {
                ...u,
                xp: u.xp + 20 * passed,
                completedLessons: Array.from(new Set([...u.completedLessons, ...done]))
              }
            : u
        )
      );
    }
    setLessonMode('standard');
    setCurrentView('cesta');
  };

  // --- Standard Lesson Start & Finish Handlers ---
  // po registraci rovnou první lekce kurzu (až zmizí výběr jazyka)
  useEffect(() => {
    if (!startFirstLesson || !currentUser || askCourseAfterLogin || currentView !== 'cesta') return;
    setStartFirstLesson(false);
    try {
      sessionStorage.removeItem('srma_first_lesson');
    } catch {
      /* bez úložiště */
    }
    const first = lessons.find((l) => isFirstLesson(l));
    if (first && normalizeRole(currentUser.role) !== 'Host' && !currentUser.completedLessons.includes(first.id)) handleStartLesson(first.id);
  }, [startFirstLesson, currentUser?.id, askCourseAfterLogin, currentView]);

  const handleStartLesson = (lessonId: string, custom?: LessonNode) => {
    // custom = lekce z vlastních vět učitele (úkol tc-…), jinak lekce kurzu
    const raw = custom || lessons.find((l) => l.id === lessonId) || buildGeneratedLesson(lessonId);
    const found = raw ? playableLesson(raw) : raw;
    if (isGuestUser && found && (found.sectionId !== 'sec-1' || !lessons.some((l) => l.id === lessonId))) {
      setGuestGate('Lekce od úrovně A2 a nekonečný trénink');
      return;
    }
    // Nově založená lekce z editoru ještě nemusí mít žádnou větu
    if (found && found.exercises.length > 0) {
      trackLessonEvent(found.id, 'start');
      setActiveLesson(found);
      setLessonMode('standard');
      setPlacementTargetSection(null);
      setCurrentView('lesson');
    }
  };

  const startSchoolLesson = (lessonId: string) => {
    // host hraje jen 1. lekci tématu
    const kind = SCHOOL_LESSON_RE.exec(lessonId)?.[3];
    if (kind !== '1' && guestOnly(kind === 'test' ? 'Závěrečný test' : `Lekce ${kind}`)) return;
    const found = buildSchoolLesson(lessonId);
    if (!found) return;
    schoolMistakes.current = 0;
    setActiveLesson(found);
    setLessonMode('standard');
    setPlacementTargetSection(null);
    setCurrentView('lesson');
  };

  const handleFinishLesson = (lesson: LessonNode) => {
    if (!currentUser) return;
    // Lekce tématu (Učivo ze školy): XP a denní cíl jako dnes, cesta (completedLessons) beze změny, statistika úrovní se neposílá
    const school = SCHOOL_LESSON_RE.exec(lesson.id);
    if (school) {
      const [, , topic, kind] = school;
      const todayStr = isoToday();
      const before = currentUser.lastLessonDate === todayStr ? currentUser.todayCompletedCount : 0;
      const target = currentUser.dailyGoalTarget || 2;
      const testOk = kind === 'test' && schoolMistakes.current <= 2;
      const heading = kind === 'test' ? (testOk ? 'Test splněn 🎉' : 'Test zatím nevyšel – nejvýš 2 chyby, zkus to znovu') : undefined;
      setLessonCelebration({ title: lesson.title, xp: lesson.xpReward, goalReached: before < target && before + 1 >= target, heading });
      setUsers((prev) =>
        prev.map((u) => {
          if (u.id !== currentUser.id) return u;
          const isToday = u.lastLessonDate === todayStr;
          const out = {
            ...u,
            xp: u.xp + lesson.xpReward,
            ...streakUpdate(u, todayStr),
            todayCompletedCount: (isToday ? u.todayCompletedCount : 0) + 1,
            lastLessonDate: todayStr
          };
          // „znovu-k“ hvězdičky nemění
          if (!/^[123]$/.test(kind) && !testOk) return out;
          const course = (u.ucivo || {})[ACTIVE_COURSE] || {};
          const cur = schoolProgress(u, topic);
          const next = testOk ? { ...cur, t: 1 as const } : { ...cur, l: Array.from(new Set([...cur.l, Number(kind)])).sort() };
          return { ...out, ucivo: { ...(u.ucivo || {}), [ACTIVE_COURSE]: { ...course, [topic]: next } } };
        })
      );
      setCurrentView('cesta');
      if (currentUser.role === 'Host') {
        if (!funnelUcivoDone) {
          funnelUcivoDone = true;
          trackFunnel('ucivo-done');
        }
        window.setTimeout(() => setShowGuestSave(true), 1200);
      }
      return;
    }
    if (lessonMode === 'standard') trackLessonEvent(lesson.id, 'done');
    if (currentUser.role === 'Host') {
      if (!funnelGuestDone) {
        funnelGuestDone = true;
        trackFunnel('guest_done');
      }
      window.setTimeout(() => setShowGuestSave(true), 1200);
    }
    const todayStr = isoToday();

    if (lessonMode === 'placement' && placementTargetSection) {
      // Unlock all lessons up to and including this target section!
      const sectionsToUnlock = SECTIONS_DATA.filter(
        (s) => s.order <= placementTargetSection.order
      ).map((s) => s.id);
      const lessonIdsToComplete = lessons
        .filter((l) => {
          const sec = SECTIONS_DATA.find((s) => s.id === l.sectionId);
          return sec && sec.order < placementTargetSection.order;
        })
        .map((l) => l.id);

      setUsers((prev) =>
        prev.map((u) => {
          if (u.id !== currentUser.id) return u;
          const mergedCompleted = Array.from(
            new Set([...u.completedLessons, ...lessonIdsToComplete])
          );
          const isToday = u.lastLessonDate === todayStr;
          return {
            ...u,
            xp: u.xp + lesson.xpReward,
            ...streakUpdate(u, todayStr),
            completedLessons: mergedCompleted,
            todayCompletedCount: (isToday ? u.todayCompletedCount : 0) + 1,
            lastLessonDate: todayStr
          };
        })
      );
      setPlacementTargetSection(null);
      setLessonMode('standard');
      setCurrentView('cesta');
      return;
    }

    if (lessonMode === 'practice') {
      const pr = practiceRef.current;
      const isDaily = pr.kind === 'daily';
      const dailyFirstToday = isDaily && currentUser.dailyChallengeDate !== todayStr;
      const gain = isDaily ? (dailyFirstToday ? 15 : 0) : 25;
      setUsers((prev) =>
        prev.map((u) => {
          if (u.id !== currentUser.id) return u;
          const isToday = u.lastLessonDate === todayStr;
          return {
            ...(isDaily ? fortUserTask(u, 'veta') : u),
            xp: u.xp + gain,
            ...streakUpdate(u, todayStr),
            todayCompletedCount: (isToday ? u.todayCompletedCount : 0) + 1,
            lastLessonDate: todayStr,
            ...(isDaily ? { dailyChallengeDate: todayStr } : {})
          };
        })
      );
      if (isDaily && normalizeRole(currentUser.role) !== 'Host') {
        srmaApi('daily.php', { course: ACTIVE_COURSE, ms: Date.now() - pr.start, firstTry: pr.mistakes === 0 })
          .catch(() => undefined)
          .finally(() => setDailyBoardKey((k) => k + 1));
      }
      setLessonCelebration({ title: lesson.title, xp: gain, goalReached: false, heading: 'Hotovo 🎉' });
      setLessonMode('standard');
      setCurrentView('cesta');
      return;
    }

    if (lessonMode === 'mistakes') {
      setUsers((prev) =>
        prev.map((u) => {
          if (u.id !== currentUser.id) return u;
          const isToday = u.lastLessonDate === todayStr;
          return {
            ...u,
            xp: u.xp + 25,
            ...streakUpdate(u, todayStr),
            todayCompletedCount: (isToday ? u.todayCompletedCount : 0) + 1,
            lastLessonDate: todayStr
          };
        })
      );
      setLessonCelebration({ title: lesson.title, xp: 25, goalReached: false, heading: 'Chybovník hotový 🎉' });
      setLessonMode('standard');
      setCurrentView('cesta');
      return;
    }

    // Po každých 5 dokončených úrovních obtížnosti nabídnout (nepovinně) těžší obtížnost
    if (!currentUser.completedLessons.includes(lesson.id)) {
      const sec = SECTIONS_DATA.find((x) => x.id === lesson.sectionId);
      const nextSec = sec ? SECTIONS_DATA.find((x) => x.order === sec.order + 1) : undefined;
      if (sec && nextSec) {
        const doneInSection =
          currentUser.completedLessons.filter(
            (id) => lessons.some((l) => l.id === id && l.sectionId === sec.id) || id.startsWith(`gen-${sec.id}-`)
          ).length + 1;
        if (doneInSection % 5 === 0) setStepUpOffer({ from: sec, to: nextSec, doneCount: doneInSection });
      }
    }

    {
      const isTodayDone = currentUser.lastLessonDate === todayStr;
      const before = isTodayDone ? currentUser.todayCompletedCount : 0;
      const target = currentUser.dailyGoalTarget || 2;
      setLessonCelebration({ title: lesson.title, xp: lesson.xpReward, goalReached: before < target && before + 1 >= target });
    }

    const [startRank, endRank] = lesson.vocabRankRange;
    const newWordIds: number[] = [];
    for (let r = startRank; r <= endRank; r++) {
      newWordIds.push(r);
    }

    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        const alreadyDone = u.completedLessons.includes(lesson.id);
        const mergedMastered = Array.from(
          new Set([...u.masteredWordIds, ...newWordIds])
        );
        const isToday = u.lastLessonDate === todayStr;
        const out = {
          ...u,
          xp: u.xp + lesson.xpReward,
          ...streakUpdate(u, todayStr),
          completedLessons: alreadyDone
            ? u.completedLessons
            : [...u.completedLessons, lesson.id],
          masteredWordIds: mergedMastered,
          practicingWordIds: u.practicingWordIds.filter(
            (id) => !mergedMastered.includes(id)
          ),
          todayCompletedCount: (isToday ? u.todayCompletedCount : 0) + 1,
          lastLessonDate: todayStr
        };
        if (!out.fortress || !canFortress(out) || lessonMode !== 'standard') return out;
        return fortUserTask({ ...out, fortress: fortEarn(out.fortress, 'L' + lesson.id, 'lekce').f }, 'lekce');
      })
    );
    setCurrentView('cesta');
  };

  // --- Test slovíček a rozřazovací test ---
  // Nově ovládnutá slova se zařadí do opakování (poprvé zítra)
  useEffect(() => {
    if (!currentUser) return;
    const rev = currentUser.wordReviews || {};
    const missing = currentUser.masteredWordIds.filter((id) => !rev[String(id)]);
    if (missing.length === 0) return;
    const due = addDaysIso(isoToday(), REVIEW_INTERVALS[0]);
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        const next = { ...(u.wordReviews || {}) };
        for (const id of u.masteredWordIds) if (!next[String(id)]) next[String(id)] = [0, due];
        return { ...u, wordReviews: next };
      })
    );
  }, [currentUser?.id, currentUser?.masteredWordIds.length]);
  // Pevnost: splněný denní cíl odškrtne úkol „cil“ (ať se cíl splní lekcí, opakováním nebo Větou dne)
  const fortGoalNow = !!currentUser && fortGoalDone(currentUser);
  useEffect(() => {
    if (!fortGoalNow || !currentUser?.fortress || !canFortress(currentUser)) return;
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id && u.fortress ? { ...u, fortress: fortSync(u) } : u)));
  }, [fortGoalNow, currentUser?.id]);
  const reviewDue = currentUser ? dueReviewIds(currentUser) : [];
  const reviewBadge = currentUser && !isGuestUser ? reviewDue.length : 0;
  const startReview = () => {
    if (guestOnly('Opakování slovíček')) return;
    if (reviewDue.length === 0) return;
    setVocabTest({ kind: 'quiz', level: 'A1', reviewIds: reviewDue.slice(0, REVIEW_SESSION) });
  };
  const handleReviewFinish = (results: { id: number; ok: boolean }[]) => {
    setVocabTest(null);
    if (!currentUser || results.length === 0) return;
    const today = isoToday();
    const apply = (u: UserAccount): UserAccount => {
      const next = { ...(u.wordReviews || {}) };
      for (const r of results) {
        const box = r.ok ? Math.min(((next[String(r.id)] || [0])[0] as number) + 1, REVIEW_INTERVALS.length - 1) : 0;
        next[String(r.id)] = [box, addDaysIso(today, r.ok ? REVIEW_INTERVALS[box] : 1)];
      }
      let fortress = u.fortress;
      if (fortress && canFortress(u)) for (const r of results) if (r.ok) fortress = fortEarn(fortress, 'w' + r.id, 'slovo').f;
      if (results.length >= 5) fortress = fortUserTask({ ...u, fortress }, 'slovicka').fortress;
      const out = { ...u, xp: u.xp + results.filter((r) => r.ok).length, wordReviews: next, fortress };
      // Splněné dnešní opakování se jednou za den počítá jako lekce (denní cíl, série) – jen s aspoň polovinou správně
      const halfOk = results.filter((r) => r.ok).length * 2 >= results.length;
      if (!halfOk || dueReviewIds(out).length > 0 || u.reviewDoneDate === today) return out;
      return {
        ...out,
        ...streakUpdate(u, today),
        todayCompletedCount: (u.lastLessonDate === today ? u.todayCompletedCount : 0) + 1,
        lastLessonDate: today,
        reviewDoneDate: today
      };
    };
    const counted = apply(currentUser).reviewDoneDate === today && currentUser.reviewDoneDate !== today;
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? apply(u) : u)));
    if (counted) {
      const before = currentUser.lastLessonDate === today ? currentUser.todayCompletedCount : 0;
      const target = currentUser.dailyGoalTarget || 2;
      setLessonCelebration({
        title: 'Opakování splněno – počítá se do denního cíle',
        xp: results.filter((r) => r.ok).length,
        goalReached: before < target && before + 1 >= target,
        heading: 'Opakování hotovo 🎉'
      });
      setCurrentView('cesta');
    }
  };

  // Spoj dvojice: +1 XP za dvojici bez chyby, spletená slovíčka do Opakování a mezi problémová slova, nejlepší čas
  const handleMatchRoundEnd = (r: MatchResult) => {
    if (!currentUser) return;
    const tomorrow = addDaysIso(isoToday(), 1);
    const wrongWords = r.wrongIds.map((id) => vocabList.find((w) => w.id === id)?.de).filter((x): x is string => Boolean(x));
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        const reviews = { ...(u.wordReviews || {}) };
        for (const id of r.wrongIds) reviews[String(id)] = [0, tomorrow];
        const key = String(r.pairs);
        const prevBest = (u.matchBest || {})[key];
        return {
          ...fortUserTask(u, 'spoj'),
          xp: u.xp + r.cleanIds.length,
          wordReviews: reviews,
          mistakeWords: Array.from(new Set([...(u.mistakeWords || []), ...wrongWords])).slice(-200),
          matchBest: { ...(u.matchBest || {}), [key]: prevBest ? Math.min(prevBest, r.secs) : r.secs }
        };
      })
    );
  };

  const handleVocabQuizFinish = (results: { id: number; ok: boolean }[]) => {
    if (vocabTest?.reviewIds) {
      handleReviewFinish(results);
      return;
    }
    if (vocabTest?.challengeId) submitChallengeScore(vocabTest.challengeId, results.filter((r) => r.ok).length);
    setVocabTest(null);
    if (!currentUser) return;
    const okIds = results.filter((r) => r.ok).map((r) => r.id);
    const badIds = results.filter((r) => !r.ok).map((r) => r.id);
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        const mastered = Array.from(new Set([...u.masteredWordIds.filter((id) => !badIds.includes(id)), ...okIds]));
        const practicing = Array.from(new Set([...u.practicingWordIds.filter((id) => !okIds.includes(id)), ...badIds]));
        return { ...u, xp: u.xp + okIds.length, masteredWordIds: mastered, practicingWordIds: practicing };
      })
    );
  };

  const handlePlacementFinish = (passed: CefrLevel[]) => {
    setVocabTest(null);
    if (!currentUser || passed.length === 0) return;
    const ids = lessons
      .filter((l) => {
        const sec = SECTIONS_DATA.find((x) => x.id === l.sectionId);
        return sec && passed.includes(sec.level);
      })
      .map((l) => l.id);
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? { ...u, completedLessons: Array.from(new Set([...u.completedLessons, ...ids])) }
          : u
      )
    );
    setCurrentView('cesta');
  };

  const handleStepUp = () => {
    if (!stepUpOffer || !currentUser) return;
    const target = stepUpOffer.to;
    setStepUpOffer(null);
    const next = lessons.find((l) => l.sectionId === target.id && !currentUser.completedLessons.includes(l.id));
    handleStartLesson(next ? next.id : `gen-${target.id}-${genLevelsDone(currentUser.completedLessons, target.id) + 1}`);
  };

  // --- Calm Mode & Daily Goal Handlers ---
  // e-mailové volby se ukládají samostatně (běžné ukládání postupu je na serveru nepřepíše)
  const setMailPref = (key: 'reminderEmail' | 'inactiveEmail' | 'parentWeekly' | 'learnerWeekly', value: boolean) => {
    if (!currentUser) return;
    const id = currentUser.id;
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, [key]: value } : u)));
    srmaApi('progress.php', { prefs: { [key]: value } }).catch(() => {
      setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, [key]: !value } : u)));
      srmaAlert('Nastavení se nepodařilo uložit. Zkus to prosím znovu.');
    });
  };
  const handleToggleReminder = () => currentUser && setMailPref('reminderEmail', !currentUser.reminderEmail);
  const handleToggleInactive = () => currentUser && setMailPref('inactiveEmail', currentUser.inactiveEmail === false);
  const handleToggleParentWeekly = () => currentUser && setMailPref('parentWeekly', currentUser.parentWeekly === false);
  const handleToggleLearnerWeekly = () => currentUser && setMailPref('learnerWeekly', currentUser.learnerWeekly === false);
  const handleBuyFreeze = () => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id && u.xp + (u.courseXpOffset || 0) >= STREAK_FREEZE_PRICE && // platí se z XP právě otevřeného jazyka
           (u.streakFreezes || 0) < STREAK_FREEZE_MAX
          ? { ...u, xp: u.xp - STREAK_FREEZE_PRICE, streakFreezes: (u.streakFreezes || 0) + 1 }
          : u
      )
    );
  };

  const handleToggleCalmMode = () => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id ? { ...u, calmMode: !u.calmMode } : u
      )
    );
  };

  const handleUpdateDailyGoal = (pace: DailyGoalPace) => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id ? { ...u, dailyGoalTarget: pace } : u
      )
    );
  };

  // --- Vocabulary Mastery Handler ---
  const handleSetWordMastery = (wordId: number, status: MasteryStatus) => {
    if (!currentUser) return;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUser.id) return u;
        const cleanMastered = u.masteredWordIds.filter((id) => id !== wordId);
        const cleanPracticing = u.practicingWordIds.filter((id) => id !== wordId);
        if (status === 'mastered') {
          cleanMastered.push(wordId);
        } else if (status === 'practicing') {
          cleanPracticing.push(wordId);
        }
        return {
          ...u,
          masteredWordIds: cleanMastered,
          practicingWordIds: cleanPracticing
        };
      })
    );
  };

  // --- Profile Update Handler ---
  const handleUpdateProfile = (
    username: string,
    email: string,
    dailyGoalTarget?: DailyGoalPace,
    calmMode?: boolean
  ) => {
    if (!currentUser) return;
    if (!email.includes('@') || !isValidEmailAddress(email)) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === currentUser.id
          ? {
              ...u,
              username,
              email,
              dailyGoalTarget: dailyGoalTarget ?? u.dailyGoalTarget,
              calmMode: calmMode ?? u.calmMode
            }
          : u
      )
    );
    triggerAutomatedEmail(
      email,
      'Nastavení Vašeho účtu bylo uloženo | SrmaLingua',
      `Dobrý den,\n\nzměny v nastavení Vašeho profilu (${username}) v aplikaci SrmaLingua byly v pořádku uloženy.\n\nTým SrmaLingua`,
      'welcome_general'
    );
  };

  // --- Admin & Staff CMS Handlers ---
  const handleAdminUpdateUser = (
    userId: string,
    patch: Partial<UserAccount>
  ) => {
    const target = users.find((u) => u.id === userId);
    if (!target) return;
    const updated = { ...target, ...patch };
    if (patch.role) {
      updated.unlockedAll =
        updated.unlockedAll || ROLE_CONFIG[patch.role].allLessonsUnlocked;
    }
    setUsers((prev) => prev.map((u) => (u.id === userId ? updated : u)));
    // Na server jde jen změna (ne celý postup), aby se nepřepsalo, co se uživatel mezitím naučil
    const changes: Record<string, unknown> = {};
    if (patch.unlockedAll !== undefined || patch.role) changes.unlockedAll = updated.unlockedAll;
    if (patch.testAccount !== undefined) changes.testAccount = patch.testAccount;
    if (patch.completedLessons) changes.completedLessons = patch.completedLessons;
    if (patch.xp !== undefined) changes.xpAdd = patch.xp - (target.xp || 0);
    if (patch.streak !== undefined) changes.streakAdd = patch.streak - (target.streak || 0);
    if (patch.masteredWordIds && patch.masteredWordIds.length === 0 && patch.xp === 0) changes.reset = true;
    changes.course = ACTIVE_COURSE; // postup je po jazycích – změna platí pro jazyk, který má Admin otevřený
    srmaApi<{ user?: UserAccount }>('users.php?action=update', { id: userId, role: updated.role, changes })
      .then((res) => {
        // vlastní účet nepřepisujeme (mohl by tu být ještě neuložený postup)
        if (res && res.user && userId !== currentUserId) {
          const fresh = hydrateUserAccount(res.user);
          setUsers((prev) => prev.map((u) => (u.id === userId ? fresh : u)));
        }
      })
      .catch((err) => srmaAlert(err.message));
  };

  const handleAdminDeleteUser = (userId: string) => {
    if (userId === currentUserId) return;
    srmaApi('users.php?action=delete', { id: userId })
      .then(() => setUsers((prev) => prev.filter((u) => u.id !== userId)))
      .catch((err) => srmaAlert(err.message));
  };

  const handleSaveExerciseInLesson = (
    lessonId: string,
    exercise: Exercise
  ) => {
    pendingContentSave.current.add('lessons');
    setLessons((prev) =>
      prev.map((l) => {
        if (l.id !== lessonId) return l;
        const exists = l.exercises.some((ex) => ex.id === exercise.id);
        const nextExercises = exists
          ? l.exercises.map((ex) => (ex.id === exercise.id ? exercise : ex))
          : [...l.exercises, exercise];
        return { ...l, exercises: nextExercises };
      })
    );
  };

  const handleDeleteExerciseInLesson = (
    lessonId: string,
    exerciseId: string
  ) => {
    pendingContentSave.current.add('lessons');
    setLessons((prev) =>
      prev.map((l) => {
        if (l.id !== lessonId) return l;
        return {
          ...l,
          exercises: l.exercises.filter((ex) => ex.id !== exerciseId)
        };
      })
    );
  };

  const handleCreateNewLesson = (payload: {
    sectionId: string;
    level: CefrLevel;
    title: string;
    subtitle: string;
  }): string => {
    // Editor posílá jen název a sekci – doplní se zbytek lekce (zatím bez vět a nových slovíček)
    const newLesson: LessonNode = {
      ...payload,
      id: 'custom-' + Date.now().toString(36),
      xpReward: 20,
      wordsCount: 0,
      vocabRankRange: [1, 0],
      exercises: []
    };
    pendingContentSave.current.add('lessons');
    setLessons((prev) => [...prev, newLesson]);
    return newLesson.id;
  };

  const handleImportVocabulary = (
    importedItems: {
      rank?: number;
      de: string;
      cz: string;
      pos?: PartOfSpeech;
      level?: CefrLevel;
      category?: string;
      exampleDe?: string;
      exampleCz?: string;
    }[]
  ) => {
    pendingContentSave.current.add('vocab');
    setCustomVocabOverrides((prev) => {
      const next = { ...prev };
      importedItems.forEach((item, index) => {
        const targetRank =
          item.rank && item.rank >= 1 && item.rank <= vocabTotal()
            ? item.rank
            : index + 1;
        next[targetRank] = {
          de: item.de,
          cz: item.cz,
          pos: item.pos || 'noun',
          level:
            item.level ||
            (targetRank <= 500
              ? 'A1'
              : targetRank <= 1000
              ? 'A2'
              : targetRank <= 1500
              ? 'B1'
              : targetRank <= 2000
              ? 'B2'
              : 'C1'),
          category: item.category || 'Importovaná slovíčka',
          exampleDe:
            item.exampleDe || `Beispiel #${targetRank}: ${item.de}`,
          exampleCz:
            item.exampleCz || `Příklad #${targetRank}: ${item.cz}`
        };
      });
      return next;
    });
  };

  const userRole: UserRole = currentUser
    ? normalizeRole(currentUser.role)
    : 'Uživatel';
  const rolePerms = ROLE_CONFIG[userRole];
  const isStaff = rolePerms.canAccessStaffArea;
  const isAdmin = userRole === 'Admin';
  // Učivo ze školy: běžný účet a host (ne dětský profil) a jen když má kurz aspoň jedno viditelné téma
  const schoolTopics = currentUser && normalizeRole(currentUser.role) !== 'Dítě' ? schoolTopicsFor({ isAdmin, host: window.location.hostname }) : [];
  const inSchool = schoolMode && schoolTopics.length > 0;
  const switchSchoolMode = (on: boolean) => {
    setSchoolMode(on);
    setSchoolTopicId(null);
    setLessonCelebration(null);
    setCurrentView('cesta');
  };
  const schoolNavActive: SchoolNavKey | null = currentView === 'cesta' ? 'temata' : currentView === 'trida' ? 'trida' : currentView === 'profil' ? 'profil' : null;
  const pickSchoolNav = (k: SchoolNavKey) => {
    if (k === 'opakovani') {
      if (currentUser && dueMistakeIds(currentUser).length === 0) srmaAlert('Zatím nemáš žádné chyby k opakování. Až v lekci něco spleteš, najdeš to tady.');
      else handleStartMistakePractice();
      return;
    }
    if (k === 'temata') setSchoolTopicId(null);
    setCurrentView(k === 'temata' ? 'cesta' : k);
  };

  const unresolvedBugsCount = useMemo(
    () => bugReports.filter((b) => b.status === 'Nové / V řešení').length,
    [bugReports]
  );

  // Global Modals & Email Toast shared across Auth & Main views
  const renderGlobalModals = () => (
    <>
      {SPEECH_TEST && <SpeechTestPanel />}
      {showSupportModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs overflow-y-auto p-3 sm:p-6">
          <div className="relative w-full max-w-4xl mx-auto bg-[#F7F9FC] dark:bg-slate-950 rounded-3xl p-3 sm:p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setShowSupportModal(false)}
              aria-label="Zavřít"
              className="absolute top-3 right-3 z-10 p-2 rounded-xl bg-white/90 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-700 cursor-pointer"
            >
              <X size={18} />
            </button>
            <SupportView
              currentUser={currentUser}
              data={supportData}
              loadError={supportError}
              lessons={lessons}
              onReload={loadSupport}
            />
          </div>
        </div>
      )}
      {activeLegalModal && (
        <LegalModal
          type={activeLegalModal}
          onSwitchType={(t) => setActiveLegalModal(t)}
          onClose={() => setActiveLegalModal(null)}
        />
      )}

      {showChangelogModal && (
        <ChangelogModal
          entries={visibleChangelog}
          isAdmin={Boolean(isAdmin)}
          onPublish={handlePublishChangelog}
          onClose={() => setShowChangelogModal(false)}
        />
      )}

      {showBugReportModal && (
        <BugReportModal
          accountEmail={
            currentUser && currentUser.role !== 'Host' ? currentUser.email : null
          }
          defaultName={
            currentUser && currentUser.role !== 'Host' ? currentUser.username : ''
          }
          onSubmit={handleSubmitBugReport}
          onClose={() => setShowBugReportModal(false)}
        />
      )}

      {activeEmailToast && (
        <EmailToastNotification
          emailLog={activeEmailToast}
          onClose={() => setActiveEmailToast(null)}
        />
      )}
    </>
  );

  // Wait for the server session check before showing the login screen
  if (!sessionChecked) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-[#F7F9FC] dark:bg-slate-950">
        <SrmaLogo className="w-16 h-16 rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (kidGuest) {
    return (
      <KidApp
        user={{ id: 'kid-guest', username: 'Host', role: 'Host', kids: { course: 'en', topics: {}, stickers: [], stars: 0 } } as unknown as UserAccount}
        guestClass={kidGuest}
        onSave={() => undefined}
        onLogout={() => setKidGuest(null)}
      />
    );
  }

  // Pracovní list k tisku: jen přihlášený dospělý (nepřihlášený ho otevře až po přihlášení)
  if (worksheetTopic !== null && currentUser && !['Dítě', 'Host'].includes(normalizeRole(currentUser.role))) {
    return (
      <KidWorksheetPage
        initialTopic={worksheetTopic}
        onClose={() => {
          try {
            window.history.replaceState(null, '', window.location.pathname);
          } catch {
            /* nic */
          }
          setWorksheetTopic(null);
        }}
      />
    );
  }

  // Render Auth View if not logged in or explicitly on auth view
  if (currentView === 'auth' || !currentUser) {
    return (
      <div
        className={`${
          darkMode ? 'dark' : ''
        } w-full max-w-full overflow-x-hidden min-h-screen bg-[#F7F9FC] dark:bg-slate-950`}
      >
        <AuthView
          onOpenSupport={supportOn ? () => setShowSupportModal(true) : undefined}
          inviterName={inviteInfo?.name}
          darkMode={darkMode}
          changelogCount={visibleChangelog.length}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onAuthenticate={handleAuthenticate}
          onOpenLegalModal={(t) => setActiveLegalModal(t)}
          onOpenChangelog={() => setShowChangelogModal(true)}
          onOpenBugReport={() => setShowBugReportModal(true)}
          onKidGuest={setKidGuest}
        />
        {renderGlobalModals()}
      </div>
    );
  }

  // Dětský profil: jen KidApp, nic z běžné aplikace (menu, komunita, novinky, podpora…)
  if (normalizeRole(currentUser.role) === 'Dítě') {
    return (
      <KidApp
        user={currentUser}
        onSave={(kids) => setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, kids } : u)))}
        saveError={saveState === 'error'}
        onLogout={handleLogout}
        onParentBack={(u) => handleAuthenticate(u)}
      />
    );
  }

  // Render Interactive Lesson View
  if (currentView === 'lesson') {
    return (
      <div
        className={`${
          darkMode ? 'dark' : ''
        } w-full max-w-full overflow-x-hidden min-h-screen bg-[#F7F9FC] dark:bg-slate-950`}
      >
        <LessonView
          lesson={activeLesson}
          introSeen={SCHOOL_LESSON_RE.test(activeLesson.id) || (currentUser.seenIntros || []).includes(introKeyFor(activeLesson))}
          onIntroSeen={() => {
            const key = introKeyFor(activeLesson);
            setUsers((prev) =>
              prev.map((u) =>
                u.id === currentUser.id && !(u.seenIntros || []).includes(key)
                  ? { ...u, seenIntros: [...(u.seenIntros || []), key].slice(-300) }
                  : u
              )
            );
          }}
          mode={lessonMode}
          stages={levelCheckStages}
          onLevelCheckEnd={handleLevelCheckEnd}
          calmMode={currentUser.calmMode}
          listeningMutedUntil={listeningMutedUntil}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onToggleCalmMode={handleToggleCalmMode}
          onMuteListening15Min={handleMuteListeningFor15Min}
          onRecordMistake={handleRecordMistake}
          onResolveMistake={handleResolveMistake}
          onClose={() => {
            setLessonMode('standard');
            setPlacementTargetSection(null);
            setCurrentView('cesta');
          }}
          onComplete={() => handleFinishLesson(activeLesson)}
          maxHearts={fortHearts(currentUser)}
          onProgress={lessonMode === 'standard' && !GEN_LESSON_RE.test(activeLesson.id) && !SCHOOL_LESSON_RE.test(activeLesson.id) ? (ev, step) => trackLessonEvent(activeLesson.id, ev, step) : undefined}
          onCorrectAnswer={(exerciseId) => {
            if (!canFortress(currentUser) || !currentUser.fortress || lessonMode === 'levelcheck') return null;
            const { f, c, d } = fortEarn(currentUser.fortress, exerciseId, 'veta');
            // klíč nezůstal ve fx jen při plném skladu
            if (!c && !d) return f.fx.includes(exerciseId) ? null : '🏰 Sklad je plný – postav něco v Pevnosti';
            // stav počítej z nejnovějšího u (fortEarn je pro stejný klíč a den idempotentní)
            setUsers((prev) => prev.map((u) => (u.id === currentUser.id && u.fortress ? { ...u, fortress: fortEarn(u.fortress, exerciseId, 'veta').f } : u)));
            return `🏰 ${fortGain(c, d)}`;
          }}
        />
        {renderGlobalModals()}
      </div>
    );
  }

  const mistakesCount = dueMistakeIds(currentUser).length;

  return (
    <div
      className={`${
        darkMode ? 'dark' : ''
      } w-full max-w-full overflow-x-hidden min-h-screen bg-[#F7F9FC] dark:bg-slate-950`}
    >
      <div className="w-full max-w-full overflow-x-hidden min-h-screen bg-[#F7F9FC] dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans selection:bg-emerald-200 dark:selection:bg-emerald-800 transition-colors duration-200">
        {/* Persistent Top Bar (Decluttered: Left = Logo + SrmaLingua + Role badge; Right = Hearts, Streak, XP, Dark/Light toggle) */}
        <header className="sticky top-0 z-30 w-full max-w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          {/* Left: Brand Logo + "SrmaLingua" Title + Role Badge */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setCurrentView('cesta')}
              className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none cursor-pointer"
            >
              <SrmaLogo className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl" />
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <span className="hidden min-[400px]:inline font-black text-base sm:text-xl tracking-tight text-slate-800 dark:text-white whitespace-nowrap leading-none">
                    Srma<span className="text-emerald-500">Lingua</span>
                  </span>
                  {['Helfer', 'Korektor', 'Editor', 'Admin'].includes(normalizeRole(currentUser.role)) && (
                    <span
                      className={`hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border shrink-0 ${rolePerms.badgeClass}`}
                    >
                      {rolePerms.label}
                    </span>
                  )}
                </div>
              </div>
            </button>
          </div>

          {currentUser.role !== 'Host' && currentUser.role !== 'Dítě' && <ProfileSwitcher onSwitched={(u) => handleAuthenticate(u)} />}

          {/* Right: ONLY Hearts counter (❤️ 5), Streak (🔥 0), XP badge (0 XP), and Dark/Light mode toggle */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
            {/* 1. Hearts Counter (❤️ 5 / ∞) */}
            <button
              type="button"
              onClick={handleToggleCalmMode}
              title={
                currentUser.calmMode
                  ? 'Klidný režim: neomezené životy. Kliknutím přepneš na 5 životů.'
                  : 'Máš 5 životů. Kliknutím zapneš Klidný režim s neomezenými životy.'
              }
              className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-full font-black text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap ${
                currentUser.calmMode
                  ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300'
              }`}
            >
              <Heart
                size={16}
                className={
                  currentUser.calmMode
                    ? 'fill-emerald-500 text-emerald-500 shrink-0'
                    : 'fill-rose-500 text-rose-500 shrink-0'
                }
              />
              <span>{currentUser.calmMode ? '∞' : '5'}</span>
            </button>

            {/* 2. Streak Counter (🔥 0) */}
            <div
              title="Počet dní v řadě"
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-300 font-black text-xs sm:text-sm whitespace-nowrap"
            >
              <Flame size={16} className="fill-orange-500 text-orange-500 shrink-0" />
              <span>{effectiveStreak(currentUser)}</span>
            </div>

            {/* 3. XP Badge (0 XP) */}
            <div
              title="Získané zkušenostní body (XP)"
              className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-black text-xs sm:text-sm whitespace-nowrap"
            >
              <Zap size={16} className="fill-amber-500 text-amber-500 shrink-0 hidden sm:inline" />
              {/* na mobilu zkráceně (12,3k XP), aby se vešel přepínač motivu */}
              <span className="sm:hidden">{currentUser.xp >= 10000 ? `${(Math.floor(currentUser.xp / 100) / 10).toLocaleString('cs-CZ')}k` : currentUser.xp} XP</span>
              <span className="hidden sm:inline">{currentUser.xp} XP</span>
            </div>

            {/* 4. Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              title={darkMode ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'}
              aria-label={darkMode ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'}
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-amber-300 transition-colors cursor-pointer shrink-0"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* 5. Odhlásit (na mobilu a tabletu bez bočního panelu) */}
            <button
              type="button"
              onClick={() => { if (isGuestUser) openRegisterNext = true; handleLogout(); }}
              title={isGuestUser ? 'Přihlásit se / registrace' : 'Odhlásit se'}
              aria-label={isGuestUser ? 'Přihlásit se nebo registrovat' : 'Odhlásit se'}
              className="md:hidden p-2 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer shrink-0"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {/* Main Layout Container */}
        <div className="flex-1 flex w-full max-w-7xl mx-auto min-w-0 items-start">
          {/* Desktop / Tablet Left Navigation Sidebar (Always visible & sticky on md+, hidden on mobile) */}
          <aside className="hidden md:flex flex-col w-64 lg:w-72 p-4 lg:p-6 border-r-2 border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 flex-shrink-0 shrink-0 md:sticky md:top-16 md:min-h-[calc(100vh-4rem)]" style={{ maxHeight: 'calc(100vh - 4rem)', overflowY: 'auto' }}>
            <nav className="space-y-2 w-full">
              {inSchool ? (
                <SchoolNav side active={schoolNavActive} onPick={pickSchoolNav} mistakes={mistakesCount} />
              ) : (<>
              <SidebarNavItem
                icon={<MapIcon size={22} />}
                label="Cesta"
                subtitle={`${lessons.length} lekcí (${levelRange()})`}
                active={currentView === 'cesta'}
                onClick={() => setCurrentView('cesta')}
              />
              <SidebarNavItem
                icon={<BookOpen size={22} />}
                label="Trezor slovíček"
                subtitle={`${masteredWordsCount} / ${vocabTotal()} ovládnutých`}
                active={currentView === 'trezor'}
                onClick={() => setCurrentView('trezor')}
                badge={reviewBadge}
              />
              <SidebarNavItem
                icon={<Puzzle size={22} />}
                label="Větné vzorce"
                subtitle="Skladba bez biflování"
                active={currentView === 'vzorce'}
                onClick={() => setCurrentView('vzorce')}
              />
              <SidebarNavItem
                icon={<User size={22} />}
                label="Profil"
                subtitle="Denní cíl, životy a účet"
                active={currentView === 'profil'}
                onClick={() => setCurrentView('profil')}
              />
              <SidebarNavItem
                icon={<Trophy size={22} />}
                label={socialAttention(social) > 0 ? `Komunita (${socialAttention(social)})` : 'Komunita'}
                subtitle="Žebříček, přátelé, výzvy a cechy"
                active={currentView === 'komunita'}
                onClick={() => setCurrentView('komunita')}
              />
              {canFortress(currentUser) && (
                <SidebarNavItem
                  icon={<Flag size={22} />}
                  label="Pevnost"
                  subtitle={FORTRESS_PREVIEW ? '3D stavění za učení (zatím jen pro nás)' : '3D stavění za učení'}
                  active={currentView === 'pevnost'}
                  onClick={() => setCurrentView('pevnost')}
                />
              )}
              {canTeach(currentUser) && (
                <SidebarNavItem
                  icon={<Users size={22} />}
                  label="Učitelský profil"
                  subtitle="Kvízy pro třídu a třídy"
                  active={currentView === 'ucitel'}
                  onClick={() => setCurrentView('ucitel')}
                />
              )}
              {(supportOn || isAdmin) && (
                <SidebarNavItem
                  icon={<Heart size={22} />}
                  label={supportOn ? '❤️ Podpořit projekt' : '❤️ Podpora (skrytá)'}
                  subtitle={supportOn ? 'Síň slávy' : 'Vidí jen admin'}
                  active={currentView === 'podpora'}
                  onClick={() => setCurrentView('podpora')}
                />
              )}
              {isStaff && (
                <SidebarNavItem
                  icon={<ShieldCheck size={22} />}
                  label={isAdmin ? 'Admin & CMS Panel' : `Tým (${rolePerms.label})`}
                  subtitle={
                    rolePerms.canEditLessons
                      ? 'Editor lekcí, uživatelé a chyby'
                      : `Podpora • ${unresolvedBugsCount} hlášení`
                  }
                  active={currentView === 'admin'}
                  onClick={() => setCurrentView('admin')}
                />
              )}
              </>)}

              {/* Secondary Links in Sidebar: Chybovník, Novinky & Nahlásit chybu */}
              <div className="pt-4 mt-4 border-t-2 border-slate-200/70 dark:border-slate-800 space-y-2">
                <button
                  type="button"
                  disabled={mistakesCount === 0}
                  onClick={handleStartMistakePractice}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl border font-extrabold text-xs transition-colors ${
                    mistakesCount > 0
                      ? 'bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/60 dark:hover:bg-amber-900/70 border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 cursor-pointer'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <RotateCcw size={15} />
                    <span>Chybovník</span>
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md bg-amber-500 text-white text-[10px] font-black">
                    {mistakesCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowChangelogModal(true)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-indigo-50/80 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Bell size={15} />
                    <span>Novinky a aktualizace</span>
                  </span>
                  <span className="px-1.5 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-black">
                    {changelog[0]?.version || 'v2.0'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowBugReportModal(true)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl bg-rose-50/80 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-extrabold text-xs transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <Bug size={15} />
                    <span>Nahlásit chybu</span>
                  </span>
                  <span className="text-[10px] font-bold opacity-80">+ Foto</span>
                </button>

                <button
                  type="button"
                  onClick={() => { if (isGuestUser) openRegisterNext = true; handleLogout(); }}
                  className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-2xl bg-white hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-extrabold text-xs transition-colors cursor-pointer"
                >
                  <LogOut size={15} />
                  <span>{isGuestUser ? 'Přihlásit se / registrace' : 'Odhlásit se'}</span>
                </button>
              </div>
            </nav>
          </aside>

          {/* Main View Area */}
          <main className="flex-1 min-w-0 w-full max-w-full p-4 md:p-6 pb-24 md:pb-12 overflow-x-hidden flex flex-col justify-between">
            <div className="w-full max-w-full min-w-0">
              {freezeNotice && (
                <div data-freeze-notice="" role="status" className="mb-5 p-4 rounded-3xl bg-emerald-50 dark:bg-emerald-950/60 border-2 border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="font-extrabold text-sm text-emerald-800 dark:text-emerald-200">{freezeNotice}</p>
                  <button type="button" onClick={() => setFreezeNotice('')} className="shrink-0 px-4 py-2 rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-200 dark:border-emerald-800 text-sm font-black text-emerald-800 dark:text-emerald-200 cursor-pointer">
                    Super
                  </button>
                </div>
              )}
              {inviteInfo && currentUser.role !== 'Host' && (
                <div className="mb-5 p-4 rounded-3xl bg-sky-50 dark:bg-sky-950/60 border-2 border-sky-200 dark:border-sky-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="font-extrabold text-sm text-sky-800 dark:text-sky-200">
                    {inviteInfo.name === currentUser.username
                      ? 'Otevřel(a) jsi svou vlastní pozvánku. Pošli ji kamarádům – po registraci budete automaticky přátelé. 🙂'
                      : `🎉 ${inviteInfo.name} tě zve mezi přátele. Chceš si ho/ji přidat?`}
                  </p>
                  <div className="flex gap-2 shrink-0">
                    {inviteInfo.name !== currentUser.username && (
                      <button
                        type="button"
                        disabled={inviteBusy}
                        onClick={() => {
                          setInviteBusy(true);
                          srmaApi('social.php?action=invite_accept', { code: inviteInfo.code })
                            .then(() => {
                              dropInvite();
                              loadSocial();
                              setCurrentView('komunita');
                            })
                            .catch(() => srmaAlert('Pozvánku se nepodařilo přijmout. Zkus to prosím znovu.'))
                            .finally(() => setInviteBusy(false));
                        }}
                        className="px-4 py-2 rounded-2xl font-black text-xs border-b-4 cursor-pointer bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700 disabled:opacity-50"
                      >
                        Přidat do přátel
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={dropInvite}
                      className="px-4 py-2 rounded-2xl font-black text-xs border-b-4 cursor-pointer bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-950"
                    >
                      {inviteInfo.name === currentUser.username ? 'Zavřít' : 'Ne, děkuji'}
                    </button>
                  </div>
                </div>
              )}
              {currentView === 'cesta' && showInstall && (
                <div className="mb-5 p-4 rounded-3xl bg-emerald-50 dark:bg-emerald-950/60 border-2 border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <SrmaLogo className="w-11 h-11 rounded-xl shrink-0" />
                    <p className="font-extrabold text-sm text-emerald-800 dark:text-emerald-200">
                      {installEvt
                        ? '📲 Přidej si SrmaLingua na plochu – otevřeš ji jedním klepnutím jako aplikaci.'
                        : '📲 Přidej si SrmaLingua na plochu: klepni dole na ikonu Sdílet a pak na „Přidat na plochu“.'}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {installEvt && (
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            installEvt.prompt();
                            await installEvt.userChoice;
                          } catch {
                            // ignore
                          }
                          setInstallEvt(null);
                        }}
                        className="px-4 py-2 rounded-2xl font-black text-xs border-b-4 cursor-pointer bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700"
                      >
                        Přidat na plochu
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={dismissInstall}
                      className="px-4 py-2 rounded-2xl font-black text-xs border-b-4 cursor-pointer bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-950"
                    >
                      {installEvt ? 'Teď ne' : 'Rozumím'}
                    </button>
                  </div>
                </div>
              )}
              {currentView === 'cesta' && !schoolTopicId && inSchool && (
                <ClassTaskCard currentUser={currentUser} onStartLesson={handleStartLesson} schoolOnly />
              )}
              {currentView === 'cesta' && inSchool && lessonCelebration && (
                <LessonCelebrationCard
                  title={lessonCelebration.title}
                  xp={lessonCelebration.xp}
                  streak={currentUser.streak}
                  goalReached={lessonCelebration.goalReached}
                  heading={lessonCelebration.heading}
                  showNudge={false}
                  onOpenSupport={() => {}}
                  onDismissNudge={() => {}}
                  onClose={() => setLessonCelebration(null)}
                />
              )}
              {currentView === 'cesta' && inSchool && (
                <SchoolModeHome user={currentUser} topics={schoolTopics} topicId={schoolTopicId} onOpenTopic={setSchoolTopicId} onStartLesson={startSchoolLesson} />
              )}
              {currentView === 'trida' && <ClassPanel currentUser={currentUser} />}
              {currentView === 'cesta' && !inSchool && (
                <CestaDashboardView
                  currentUser={currentUser}
                  lessons={lessons}
                  masteredWordsCount={masteredWordsCount}
                  onStartLesson={handleStartLesson}
                  onStartMistakePractice={handleStartMistakePractice}
                  onStartDaily={handleStartDaily}
                  onStartMix={handleStartMix}
                  onStartListening={handleStartListening}
                  dailyBoardKey={dailyBoardKey}
                  adventPop={!tourOpen && !tourOffer}
                  onAdventOpen={(day) => {
                    const { y } = adventToday();
                    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? adventGrant(u, day, y) : u)));
                  }}
                  onStartPlacementTest={handleStartPlacementTest}
                  onStartLevelCheck={handleStartLevelCheck}
                  onOpenGuidebook={(sec) => setActiveGuidebookSection(sec)}
                  onNavigate={setCurrentView}
                  onStartVocabTest={(level) => setVocabTest({ kind: 'quiz', level })}
                  onStartVocabPlacement={() => setVocabTest({ kind: 'placement', level: 'A1' })}
                  reviewDueCount={reviewDue.length}
                  reviewDoneToday={currentUser.reviewDoneDate === isoToday()}
                  onStartReview={startReview}
                  celebration={lessonCelebration}
                  showSupportNudge={supportOn && !supportNudgeDismissed && !currentUser.patron}
                  onOpenSupport={() => {
                    setLessonCelebration(null);
                    setCurrentView('podpora');
                  }}
                  onDismissSupportNudge={() => setSupportNudgeDismissed(true)}
                  onCloseCelebration={() => setLessonCelebration(null)}
                />
              )}

              {currentView === 'trezor' && isGuestUser && (
                <div className="mb-4 p-4 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-300 dark:border-amber-800 border-b-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-sm font-bold text-amber-900 dark:text-amber-100">
                    🔒 Jako host vidíš jen slovíčka A1. Dalších {Math.max(0, vocabList.length - vocabList.filter((w) => w.level === 'A1').length)} slovíček (A2–C1) se ti odemkne po registraci zdarma.
                  </p>
                  <button type="button" onClick={() => setGuestGate('Celý Trezor slovíček')} className="shrink-0 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-sm border-b-4 border-amber-600 cursor-pointer">
                    Odemknout vše
                  </button>
                </div>
              )}
              {currentView === 'trezor' && AVAILABLE_COURSES.filter((id) => courseVisible(id, currentUser)).length > 1 && (
                <div className="w-full max-w-5xl mx-auto mb-4 sl-seg flex items-center gap-1" role="group" aria-label="Jazyk Trezoru slovíček">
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
                              setVaultSwitching(c.id);
                              switchCourse(c.id, currentUser, isGuestUser ? { host: '1' } : { zobrazit: 'trezor' });
                            }
                          }}
                          className={`flex-1 px-3 py-2.5 rounded-2xl font-black text-sm transition-colors ${
                            active
                              ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-sm cursor-default'
                              : 'bg-transparent text-slate-500 dark:text-slate-400 cursor-pointer'
                          }`}
                        >
                          {c.flag} {vaultSwitching === c.id ? 'Přepínám…' : c.name}
                        </button>
                      );
                    })}
                </div>
              )}
              {currentView === 'trezor' && (
                <VocabularyVaultView
                  vocabList={isGuestUser ? vocabList.filter((w) => w.level === 'A1') : vocabList}
                  masteredSet={masteredSet}
                  practicingSet={practicingSet}
                  mistakesCount={mistakesCount}
                  mistakeWords={currentUser.mistakeWords || []}
                  onStartMistakePractice={handleStartMistakePractice}
                  onSetWordMastery={handleSetWordMastery}
                  onStartVocabTest={(level) => { if (level !== 'A1' && guestOnly('Test slovíček ' + level)) return; setVocabTest({ kind: 'quiz', level }); }}
                  reviewDueCount={reviewDue.length}
                  onStartReview={startReview}
                  matchLevels={isGuestUser ? ['A1'] : cefrOrder()}
                  matchCounts={{
                    mine: vocabList.filter((w) => masteredSet.has(w.id) || practicingSet.has(w.id)).length,
                    review: isGuestUser ? 0 : reviewDue.length,
                    level: Object.fromEntries(cefrOrder().map((l) => [l, vocabList.filter((w) => w.level === l).length]))
                  }}
                  onDialogXp={isGuestUser ? undefined : (xp) => setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, xp: u.xp + xp } : u)))}
                  onStartMatch={(source, level, pairs) => {
                    const dueSet = new Set(reviewDue);
                    const pool =
                      source === 'mine'
                        ? vocabList.filter((w) => masteredSet.has(w.id) || practicingSet.has(w.id))
                        : source === 'review'
                        ? vocabList.filter((w) => dueSet.has(w.id))
                        : vocabList.filter((w) => w.level === (isGuestUser ? 'A1' : level));
                    if (pool.length >= MATCH_MIN) setMatchGame({ pool, pairs: Math.min(pairs, pool.length) });
                  }}
                />
              )}

              {currentView === 'vzorce' && (
                <GrammarPatternsView
                  onStartPractice={() => handleStartLesson(lessons[0].id)}
                />
              )}

              {currentView === 'profil' && (schoolTopics.length > 0 || (SCHOOL_COURSE !== ACTIVE_COURSE && !!currentUser && normalizeRole(currentUser.role) !== 'Dítě')) && (
                <div className="w-full max-w-4xl mx-auto mb-4">
                  {/* v jazyce bez témat přepínač zapne režim a přepne na jazyk s Učivem */}
                  <SchoolModeSwitch on={inSchool} onChange={(on) => { if (on && SCHOOL_COURSE !== ACTIVE_COURSE) { setSchoolMode(true); switchCourse(SCHOOL_COURSE, currentUser); } else switchSchoolMode(on); }} />
                </div>
              )}
              {currentView === 'profil' && inSchool && (
                <div className="w-full max-w-4xl mx-auto mb-4">
                  <SchoolDoneCard user={currentUser} topics={schoolTopics} />
                </div>
              )}
              {currentView === 'profil' && canFortress(currentUser) && !inSchool && (
                <div className="w-full max-w-4xl mx-auto mb-4">
                  <button
                    type="button"
                    onClick={() => setCurrentView('pevnost')}
                    className="w-full py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-black border-b-4 border-slate-950 cursor-pointer"
                  >
                    🏰 Otevřít pevnost{FORTRESS_PREVIEW ? ' (zatím jen pro nás)' : ''}
                  </button>
                </div>
              )}
              {currentView === 'profil' && canTeach(currentUser) && (
                <div className="w-full max-w-4xl mx-auto mb-4">
                  <button
                    type="button"
                    onClick={() => setCurrentView('ucitel')}
                    className="w-full py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-black border-b-4 border-sky-700 cursor-pointer"
                  >
                    🎓 Otevřít učitelský profil
                  </button>
                </div>
              )}
              {currentView === 'profil' && (
                <ProfileView
                  onKidSwitched={(u) => handleAuthenticate(u)}
                  currentUser={currentUser}
                  totalLessonsCount={lessons.length}
                  masteredWordsCount={masteredWordsCount}
                  practicingWordsCount={practicingSet.size}
                  darkMode={darkMode}
                  onToggleDarkMode={() => setDarkMode((d) => !d)}
                  onToggleCalmMode={handleToggleCalmMode}
                  onUpdateDailyGoal={handleUpdateDailyGoal}
                  onUpdateProfile={handleUpdateProfile}
                  onEmailChanged={(email) =>
                    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, email } : u)))
                  }
                  onLogout={handleLogout}
                  onDeleteAccount={handleDeleteAccount}
                  onNavigateToVault={() => setCurrentView('trezor')}
                  onToggleReminder={handleToggleReminder}
                  onToggleInactive={handleToggleInactive}
                  onToggleParentWeekly={handleToggleParentWeekly}
                  onToggleLearnerWeekly={handleToggleLearnerWeekly}
                  onBuyFreeze={handleBuyFreeze}
                  school={inSchool}
                />
              )}
              {currentView === 'profil' && !inSchool && (
                <div className="w-full max-w-4xl mx-auto mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentView('cesta');
                      window.setTimeout(() => setTourOpen(true), 400);
                    }}
                    className="w-full py-3 rounded-2xl bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-black text-sm border-2 border-slate-200 dark:border-slate-800 border-b-4 cursor-pointer"
                  >
                    🧭 Spustit návod po aplikaci
                  </button>
                </div>
              )}
              {currentView === 'profil' && !isGuestUser && (
                <div className="w-full max-w-4xl mx-auto mt-6 space-y-3">
                  <TeacherRequestCard currentUser={currentUser} />
                </div>
              )}

              {currentView === 'pevnost' && canFortress(currentUser) && (
                <FortressView
                  currentUser={currentUser}
                  onChange={(fortress) => setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, fortress } : u)))}
                  onFreeze={() => {
                    if ((currentUser.streakFreezes || 0) >= STREAK_FREEZE_MAX) return false;
                    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, streakFreezes: Math.min(STREAK_FREEZE_MAX, (u.streakFreezes || 0) + 1) } : u)));
                    return true;
                  }}
                />
              )}

              {currentView === 'ucitel' && canTeach(currentUser) && (
                <TeacherView currentUser={currentUser} vocabList={vocabList} lessons={lessons} />
              )}

              {currentView === 'komunita' && (
                <CommunityView
                  currentUser={currentUser}
                  social={social}
                  socialError={socialError}
                  onReload={loadSocial}
                  onPublicChanged={(pub) =>
                    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, leaderboardPublic: pub } : u)))
                  }
                  onXpSpent={(xp) =>
                    // server už XP odečetl; stejně upravíme i stav v prohlížeči, ať se příští uložení shoduje
                    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, xp: Math.max(0, u.xp - xp) } : u)))
                  }
                  onStartChallengeTest={startChallengeTest}
                  onOpenLive={openLive}
                  onKidGuest={setKidGuest}
                />
              )}

              {currentView === 'podpora' && (supportOn || isAdmin) && (
                <SupportView
                  currentUser={currentUser}
                  data={supportData}
                  loadError={supportError}
                  lessons={lessons}
                  onReload={loadSupport}
                />
              )}

              {currentView === 'admin' && isStaff && needsTeamAgreement(currentUser) && (
                <TeamAgreementCard
                  onAccept={() =>
                    setUsers((prev) =>
                      prev.map((u) =>
                        u.id === currentUser.id ? { ...u, teamAgreement: { v: TEAM_AGREEMENT_VERSION, at: new Date().toISOString() } } : u
                      )
                    )
                  }
                />
              )}

              {currentView === 'admin' && isStaff && !needsTeamAgreement(currentUser) && ['Admin', 'Editor'].includes(currentUser.role) && (
                <details className="w-full max-w-5xl mx-auto mb-4 bg-white dark:bg-slate-900 rounded-3xl border-2 border-sky-200 dark:border-sky-800 border-b-4 p-4">
                  <summary className="font-black text-slate-800 dark:text-white cursor-pointer">🎓 Žádosti o učitelský účet</summary>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-2 mb-3">
                    Schválením dostane uživatel roli Učitel – může zakládat školní třídy a uvidí v nich přezdívky a pokrok žáků. Schvaluj jen žádosti, které vypadají jako od skutečného učitele.
                  </p>
                  <TeacherRequestsAdmin />
                </details>
              )}
              {currentView === 'admin' && currentUser.role === 'Admin' && (
                <details className="w-full max-w-5xl mx-auto mb-4 bg-white dark:bg-slate-900 rounded-3xl border-2 border-amber-200 dark:border-amber-800 border-b-4 p-4">
                  <summary className="font-black text-slate-800 dark:text-white cursor-pointer">🧪 Testovací účty</summary>
                  <TestAccountsAdmin />
                </details>
              )}
              {currentView === 'admin' && currentUser.role === 'Admin' && (
                <details className="w-full max-w-5xl mx-auto mb-4 bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 p-4">
                  <summary className="font-black text-slate-800 dark:text-white cursor-pointer">🏰 Přehled pevností</summary>
                  <FortressAdminStats users={users} />
                </details>
              )}
              {currentView === 'admin' && isStaff && !needsTeamAgreement(currentUser) && (
                <AdminPanelView
                  currentUser={currentUser}
                  users={users}
                  lessons={lessons}
                  vocabCount={vocabList.length}
                  customOverridesCount={Object.keys(customVocabOverrides).length}
                  bugReports={bugReports}
                  emailLogs={emailLogs}
                  changelog={changelog}
                  onUpdateUser={handleAdminUpdateUser}
                  onDeleteUser={handleAdminDeleteUser}
                  onImportVocabulary={handleImportVocabulary}
                  onResetCustomVocab={() => {
                    pendingContentSave.current.add('vocab');
                    setCustomVocabOverrides({});
                  }}
                  onResolveBugReport={handleResolveBugReport}
                  onRejectBugReport={handleRejectBugReport}
                  onDeleteBugReport={handleDeleteBugReport}
                  onAddBugComment={handleAddBugComment}
                  onPublishChangelog={handlePublishChangelog}
                  onSaveExercise={handleSaveExerciseInLesson}
                  onDeleteExercise={handleDeleteExerciseInLesson}
                  onCreateLesson={handleCreateNewLesson}
                  onSupportChanged={loadSupport}
                />
              )}
            </div>

            {/* Persistent Footer with VOP, GDPR, Novinky & Bug Report */}
            <AppFooter
              onOpenSupport={supportOn ? () => setCurrentView('podpora') : undefined}
              onOpenLegalModal={(t) => setActiveLegalModal(t)}
              onOpenChangelog={() => setShowChangelogModal(true)}
              onOpenBugReport={() => setShowBugReportModal(true)}
              userName={currentUser.username}
              userEmail={currentUser.email}
            />
          </main>
        </div>

        {guestGate && isGuestUser && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Jen pro registrované">
            <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-6 text-center">
              <div className="text-4xl mb-2" aria-hidden="true">🔒</div>
              <h2 className="text-lg font-black text-slate-800 dark:text-white mb-1">{guestGate}: jen s účtem</h2>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-4">
                {inSchool ? 'Jako host si v každém tématu vyzkoušíš 1. lekci. ' : 'Jako host si vyzkoušíš úroveň A1. '}S účtem zdarma se ti odemkne všech 2500 slovíček, lekce až po C1, opakování, Chybovník a Komunita. A postup se ti uloží.
              </p>
              <button type="button" onClick={() => { setGuestGate(null); openRegisterNext = true; handleLogout(); }} className="w-full py-3 mb-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black border-b-4 border-emerald-700 cursor-pointer">
                Založit účet zdarma
              </button>
              <button type="button" aria-label="Zavřít" onClick={() => setGuestGate(null)} className="w-full py-2.5 rounded-2xl text-sm font-extrabold text-slate-500 dark:text-slate-400 cursor-pointer">
                Teď ne
              </button>
            </div>
          </div>
        )}

        {showGuestSave && normalizeRole(currentUser.role) === 'Host' && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Ulož si postup">
            <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 p-6 text-center">
              <div className="text-4xl mb-2" aria-hidden="true">🎉</div>
              <h2 className="text-lg font-black text-slate-800 dark:text-white mb-1">{(currentUser.completedLessons || []).length + Object.values(((currentUser.ucivo || {})[ACTIVE_COURSE] || {}) as Record<string, { l: number[] }>).reduce((n, t) => n + (t.l || []).length, 0) > 1 ? 'Další lekce je za tebou!' : 'První lekce je za tebou!'}</h2>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-4">
                Jako host se ti postup po zavření stránky ztratí. Založ si účet zdarma (zabere to asi 20 sekund): uloží se tvých {currentUser.xp} XP i série a příště pokračuješ tam, kde jsi skončil(a).
              </p>
              <button type="button" onClick={() => { setShowGuestSave(false); openRegisterNext = true; handleLogout(); }} className="w-full py-3 mb-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black border-b-4 border-emerald-700 cursor-pointer">
                Uložit postup – založit účet
              </button>
              <button type="button" aria-label="Zavřít" onClick={() => setShowGuestSave(false)} className="w-full py-2.5 rounded-2xl text-sm font-extrabold text-slate-500 dark:text-slate-400 cursor-pointer">
                Později
              </button>
            </div>
          </div>
        )}

        {offline && (
          <div role="status" data-offline="" className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md px-4 py-3 rounded-2xl bg-sky-100 dark:bg-sky-900 border-2 border-sky-300 dark:border-sky-700 text-sky-900 dark:text-sky-100 text-xs font-extrabold shadow-lg">
            📶 Jsi offline. Můžeš se dál učit, postup uložíme, až se vrátí signál. Aplikaci zatím nezavírej.
          </div>
        )}
        {!offline && saveState !== 'ok' && normalizeRole(currentUser.role) !== 'Host' && (
          <div role="status" className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md px-4 py-3 rounded-2xl bg-amber-100 dark:bg-amber-900 border-2 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-100 text-xs font-extrabold shadow-lg flex items-center justify-between gap-3">
            {saveState === 'auth' ? (
              <>
                <span>Přihlášení vypršelo, nové výsledky se neukládají. Přihlas se prosím znovu.</span>
                <button type="button" onClick={handleLogout} className="shrink-0 px-3 py-1.5 rounded-xl bg-amber-500 text-white font-black cursor-pointer">
                  Přihlásit
                </button>
              </>
            ) : (
              <span>⚠️ Postup se nepodařilo uložit, za chvíli to zkusíme znovu. Nezavírej prosím stránku.</span>
            )}
          </div>
        )}

        {/* Mobile Bottom Navigation Bar (Visible only on mobile: flex md:hidden) */}
        <nav className="flex md:hidden fixed bottom-0 left-0 right-0 z-30 w-full max-w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-1.5 py-2 gap-1 justify-around items-center">
          {inSchool ? (
            <SchoolNav active={schoolNavActive} onPick={pickSchoolNav} mistakes={mistakesCount} />
          ) : (<>
          <MobileNavItem
            icon={<MapIcon size={20} />}
            label="Cesta"
            active={currentView === 'cesta'}
            onClick={() => setCurrentView('cesta')}
          />
          <MobileNavItem
            icon={<BookOpen size={20} />}
            label="Trezor"
            active={currentView === 'trezor'}
            onClick={() => setCurrentView('trezor')}
            badge={reviewBadge}
          />
          <MobileNavItem
            icon={<Puzzle size={20} />}
            label="Vzorce"
            active={currentView === 'vzorce'}
            onClick={() => setCurrentView('vzorce')}
          />
          <MobileNavItem
            icon={<User size={20} />}
            label="Profil"
            active={currentView === 'profil'}
            onClick={() => setCurrentView('profil')}
          />
          <MobileNavItem
            icon={<Trophy size={20} />}
            label={socialAttention(social) > 0 ? `Komunita (${socialAttention(social)})` : 'Komunita'}
            active={currentView === 'komunita'}
            onClick={() => setCurrentView('komunita')}
          />
          {supportOn && (
            <MobileNavItem
              icon={<Heart size={20} />}
              label="Podpora"
              active={currentView === 'podpora'}
              onClick={() => setCurrentView('podpora')}
            />
          )}
          {isStaff && (
            <MobileNavItem
              icon={<ShieldCheck size={20} />}
              label={isAdmin ? 'Admin' : rolePerms.label}
              active={currentView === 'admin'}
              onClick={() => setCurrentView('admin')}
            />
          )}
          </>)}
        </nav>

        {/* Section Grammar Guidebook Modal ("Průvodce skladbou") */}
        {activeGuidebookSection && (
          <GrammarGuidebookModal
            section={activeGuidebookSection}
            onClose={() => setActiveGuidebookSection(null)}
            onStartSectionLesson={() => {
              const firstLesson = lessons.find(
                (l) => l.sectionId === activeGuidebookSection.id
              );
              setActiveGuidebookSection(null);
              if (firstLesson) handleStartLesson(firstLesson.id);
            }}
          />
        )}

        {askCourseAfterLogin && currentUser && (
          <CoursePicker
            schoolMode={schoolMode}
            onSchoolMode={schoolTopics.length > 0 ? setSchoolMode : undefined}
            onPick={(id) => {
              setAskCourseAfterLogin(false);
              if (id !== ACTIVE_COURSE) switchCourse(id, currentUser);
            }}
          />
        )}

        {matchGame && currentUser && (
          <WordMatchGame
            pool={matchGame.pool}
            pairs={matchGame.pairs}
            best={(currentUser.matchBest || {})[String(matchGame.pairs)]}
            canReview={!isGuestUser}
            speak={Date.now() > listeningMutedUntil}
            onRoundEnd={handleMatchRoundEnd}
            onClose={() => setMatchGame(null)}
          />
        )}

        {vocabTest && (
          <VocabTestModal
            vocabList={vocabList}
            kind={vocabTest.kind}
            level={vocabTest.level}
            masteredSet={masteredSet}
            seed={vocabTest.seed}
            opponentName={vocabTest.opponentName}
            reviewIds={vocabTest.reviewIds}
            onClose={(partial) => {
              if (partial && vocabTest.challengeId) submitChallengeScore(vocabTest.challengeId, partial.filter((r) => r.ok).length);
              setVocabTest(null);
            }}
            onFinishQuiz={handleVocabQuizFinish}
            onFinishPlacement={handlePlacementFinish}
          />
        )}

        {tourOffer && currentUser && (
          <TourOffer
            update={tourIsUpdate}
            onStart={() => {
              setTourOnlyNew(tourIsUpdate);
              setTourOffer(false);
              markTourDone();
              setTourOpen(true);
            }}
            onSkip={() => {
              setTourOffer(false);
              markTourDone();
            }}
          />
        )}
        {tourOpen && <AppTour onlyNew={tourOnlyNew} teacher={canTeach(currentUser)} onClose={() => { setTourOpen(false); setTourOnlyNew(false); }} />}

        {appQuizCode && currentUser && !isGuestUser && (
          <QuizPlayModal code={appQuizCode} currentUser={currentUser} onClose={() => setAppQuizCode('')} />
        )}

        {quizBonusOffer && currentUser && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 shadow-2xl p-6 space-y-4 text-center">
              <div className="text-4xl">🎉</div>
              {quizBonusOffer.course === ACTIVE_COURSE && quizBonusOffer.count > 0 && quizBonusOffer.correct / quizBonusOffer.count >= 0.8 ? (
                <>
                  <h3 className="text-xl font-black text-slate-800 dark:text-white">V kvízu jsi měl(a) {quizBonusOffer.correct} z {quizBonusOffer.count} správně!</h3>
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                    Chceš přeskočit lekce úrovně {cefrOrder().filter((l) => cefrOrder().indexOf(l) <= cefrOrder().indexOf(quizBonusOffer.level)).join(', ')}? Kdykoli se k nim můžeš vrátit.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const o = cefrOrder();
                      handlePlacementFinish(o.filter((l) => o.indexOf(l) <= o.indexOf(quizBonusOffer.level)));
                      setQuizBonusOffer(null);
                    }}
                    className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black border-b-4 border-emerald-700 cursor-pointer"
                  >
                    Přeskočit lekce
                  </button>
                  <button type="button" onClick={() => setQuizBonusOffer(null)} className="w-full py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-black text-sm border-b-4 border-slate-300 dark:border-slate-950 cursor-pointer">
                    Začít od začátku
                  </button>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-black text-slate-800 dark:text-white">Vítej v SrmaLingua!</h3>
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Účet je připravený. Začni první lekcí – s každou budeš v kvízech lepší.</p>
                  <button type="button" onClick={() => setQuizBonusOffer(null)} className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black border-b-4 border-emerald-700 cursor-pointer">
                    Jdeme na to
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {liveDuelId && (
          <LiveDuelModal
            challengeId={liveDuelId}
            vocabList={vocabList}
            onClose={() => {
              setLiveDuelId(null);
              loadSocial();
            }}
            onFinished={(results) => {
              if (!currentUser) return;
              const okIds = results.filter((r) => r.ok).map((r) => r.id);
              const badIds = results.filter((r) => !r.ok).map((r) => r.id);
              setUsers((prev) =>
                prev.map((u) => {
                  if (u.id !== currentUser.id) return u;
                  const mastered = Array.from(new Set([...u.masteredWordIds.filter((id) => !badIds.includes(id)), ...okIds]));
                  const practicing = Array.from(new Set([...u.practicingWordIds.filter((id) => !okIds.includes(id)), ...badIds]));
                  return { ...u, xp: u.xp + okIds.length, masteredWordIds: mastered, practicingWordIds: practicing };
                })
              );
            }}
          />
        )}

        {liveInvite && !liveDuelId && (
          <LiveInviteBanner
            invite={liveInvite}
            onAccept={async () => {
              const inv = liveInvite;
              setLiveInvite(null);
              try {
                await srmaApi('social.php?action=challenge_respond', { id: inv.id, accept: true });
                openLive(inv.id, inv.course);
              } catch (e) {
                srmaAlert(e instanceof Error ? e.message : 'Souboj už neplatí.');
              }
              loadSocial();
            }}
            onDecline={() => {
              dismissedInvites.current.add(liveInvite.id);
              srmaApi('social.php?action=challenge_respond', { id: liveInvite.id, accept: false }).catch(() => undefined);
              setLiveInvite(null);
            }}
          />
        )}

        {stepUpOffer && currentView === 'cesta' && (
          <StepUpModal
            from={stepUpOffer.from}
            to={stepUpOffer.to}
            doneCount={stepUpOffer.doneCount}
            onGo={handleStepUp}
            onStay={() => setStepUpOffer(null)}
          />
        )}

        <TestModeBanner />
        {/* Global Legal, Changelog, Bug Report Modals & Email Toast */}
        {renderGlobalModals()}
      </div>
    </div>
  );
}

