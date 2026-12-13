// ============================================================================
// 6. ADMIN & STAFF PANEL (RBAC ROLES, VISUAL LESSON CMS, BUG REPORTS, VOCAB)
// ============================================================================
/** Postup uživatele v jednom jazyce ('all' = součet všech jazyků) pro přehled v administraci */
type AdminCourseStat = { xp: number; lessons: number; words: number; last: string };
const adminStarted = (s: AdminCourseStat) => s.words > 0 || s.lessons > 0 || s.xp > 0;
function adminCourseStat(u: UserAccount, lang: string): AdminCourseStat {
  const pick = (c: any): AdminCourseStat => ({
    xp: typeof c?.xp === 'number' ? c.xp : 0,
    lessons: Array.isArray(c?.completedLessons) ? curatedOnly(c.completedLessons).length : 0,
    words: Array.isArray(c?.masteredWordIds) ? c.masteredWordIds.length : 0,
    last: typeof c?.lastLessonDate === 'string' ? c.lastLessonDate : ''
  });
  // aktivní jazyk je v hlavních polích nejčerstvější (courses se doplní až při uložení)
  // datum poslední lekce se uloží i při pouhém otevření jazyka → bereme ho jen u začatého jazyka
  const onlyStarted = (st: AdminCourseStat): AdminCourseStat => (adminStarted(st) ? st : { ...st, last: '' });
  const active = onlyStarted({ ...pick(u), xp: Math.max(0, u.xp + (u.courseXpOffset || 0)) });
  const byLang = (l: string) => (l === ACTIVE_COURSE ? active : onlyStarted(pick((u.courses || {})[l])));
  if (lang !== 'all') return byLang(lang);
  const langs = Array.from(new Set([ACTIVE_COURSE, ...Object.keys(u.courses || {})]));
  return langs.map(byLang).reduce(
    (a, b) => ({ xp: a.xp + b.xp, lessons: a.lessons + b.lessons, words: a.words + b.words, last: a.last > b.last ? a.last : b.last }),
    { xp: 0, lessons: 0, words: 0, last: '' }
  );
}
/** Účty s přístupem ke všem lekcím (tým, admin, ručně odemčené) se do statistik nepočítají */
function adminUnlocked(u: UserAccount, lang: string): boolean {
  if (ROLE_CONFIG[normalizeRole(u.role)].allLessonsUnlocked) return true;
  const courses = u.courses || {};
  if (lang === 'all') return Boolean(u.unlockedAll) || Object.values(courses).some((c: any) => Boolean(c?.unlockedAll));
  return lang === ACTIVE_COURSE ? Boolean(u.unlockedAll) : Boolean(courses[lang]?.unlockedAll);
}
const adminDate = (iso: string) => (/^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${Number(iso.slice(8, 10))}. ${Number(iso.slice(5, 7))}. ${iso.slice(0, 4)}` : '–');

function AdminPanelView({
  currentUser,
  users,
  lessons,
  vocabCount,
  customOverridesCount,
  bugReports,
  emailLogs,
  changelog,
  onUpdateUser,
  onDeleteUser,
  onImportVocabulary,
  onResetCustomVocab,
  onResolveBugReport,
  onRejectBugReport,
  onDeleteBugReport,
  onAddBugComment,
  onPublishChangelog,
  onSaveExercise,
  onDeleteExercise,
  onCreateLesson,
  onSupportChanged
}: {
  currentUser: UserAccount;
  users: UserAccount[];
  lessons: LessonNode[];
  vocabCount: number;
  customOverridesCount: number;
  bugReports: BugReport[];
  emailLogs: EmailNotificationLog[];
  changelog: ChangelogEntry[];
  onUpdateUser: (userId: string, patch: Partial<UserAccount>) => void;
  onDeleteUser: (userId: string) => void;
  onImportVocabulary: (
    items: {
      rank?: number;
      de: string;
      cz: string;
      pos?: PartOfSpeech;
      level?: CefrLevel;
      category?: string;
      exampleDe?: string;
      exampleCz?: string;
    }[]
  ) => void;
  onResetCustomVocab: () => void;
  onResolveBugReport: (bugId: string) => void;
  onRejectBugReport: (bugId: string, reason: string) => void;
  onDeleteBugReport: (bugId: string) => void;
  onAddBugComment: (bugId: string, text: string) => void;
  onPublishChangelog: (entry: {
    version: string;
    title: string;
    badge: string;
    highlights: string[];
  }) => void;
  onSaveExercise: (lessonId: string, exercise: Exercise) => void;
  onDeleteExercise: (lessonId: string, exerciseId: string) => void;
  onCreateLesson: (payload: {
    sectionId: string;
    level: CefrLevel;
    title: string;
    subtitle: string;
  }) => string;
  onSupportChanged: () => void;
}) {
  const staffRole = normalizeRole(currentUser.role);
  const perms = ROLE_CONFIG[staffRole];

  const defaultTab = perms.canEditSentences
    ? 'cms'
    : perms.canViewBugs
    ? 'bugs'
    : 'users';

  const [statLang, setStatLang] = useState<string>(ACTIVE_COURSE);
  const [activeAdminTab, setActiveAdminTab] = useState<
    'cms' | 'users' | 'bugs' | 'vocab_news' | 'support'
  >(defaultTab);

  // --- Visual Lesson & Sentence Editor (CMS) State ---
  const [selectedSectionId, setSelectedSectionId] = useState<string>('sec-a1');
  const sectionLessons = useMemo(
    () => lessons.filter((l) => l.sectionId === selectedSectionId),
    [lessons, selectedSectionId]
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    lessons[0]?.id || 'l1'
  );

  useEffect(() => {
    if (
      sectionLessons.length > 0 &&
      !sectionLessons.some((l) => l.id === selectedLessonId)
    ) {
      setSelectedLessonId(sectionLessons[0].id);
    }
  }, [sectionLessons, selectedLessonId]);

  const currentCmsLesson =
    lessons.find((l) => l.id === selectedLessonId) || lessons[0];

  // Korektury: „Ověřeno“ u věty; ověření platí pro přesné znění (změnou věty propadne)
  const [checks, setChecks] = useState<Record<string, { txt: string; by: string; at: string }>>({});
  useEffect(() => {
    if (!perms.canEditSentences) return;
    srmaApi<{ checks: Record<string, { txt: string; by: string; at: string }> }>(`content.php?action=checks&lang=${ACTIVE_COURSE}`)
      .then((r) => setChecks(r.checks || {}))
      .catch(() => undefined);
  }, []);
  const checkText = (ex: Exercise) => `${ex.czechPrompt}|${ex.correctGerman.join(' ')}`;
  const toggleCheck = (ex: Exercise, on: boolean) => {
    const txt = checkText(ex);
    srmaApi('content.php?action=check', { lang: ACTIVE_COURSE, ex: ex.id, txt, on })
      .then(() =>
        setChecks((c) => {
          const n = { ...c };
          if (on) n[ex.id] = { txt, by: currentUser.username, at: new Date().toISOString() };
          else delete n[ex.id];
          return n;
        })
      )
      .catch((e) => alert(e instanceof Error ? e.message : 'Nepodařilo se uložit.'));
  };

  // Sentence Editor Form State
  const [editingExerciseId, setEditingExerciseId] = useState<string | null>(
    null
  );
  const [czPromptInput, setCzPromptInput] = useState('');
  const [targetWordsBuilder, setTargetWordsBuilder] = useState<
    { text: string; pos: PartOfSpeech }[]
  >(
    // výchozí příklad jen pro němčinu, v jiných jazycích prázdné (jinak by se omylem uložila německá slova)
    ACTIVE_COURSE === 'de'
      ? [
          { text: 'Heute', pos: 'adj_prep' },
          { text: 'lernen', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'Deutsch', pos: 'noun' }
        ]
      : []
  );
  const [newWordText, setNewWordText] = useState('');
  const [newWordPos, setNewWordPos] = useState<PartOfSpeech>('noun');

  const [distractorWordsBuilder, setDistractorWordsBuilder] = useState<
    { text: string; pos: PartOfSpeech }[]
  >(
    ACTIVE_COURSE === 'de'
      ? [
          { text: 'lernt', pos: 'verb' },
          { text: 'morgen', pos: 'adj_prep' }
        ]
      : []
  );
  const [newDistractorText, setNewDistractorText] = useState('');
  const [newDistractorPos, setNewDistractorPos] = useState<PartOfSpeech>('verb');

  const [grammarHintInput, setGrammarHintInput] = useState(
    '1. Čas (Kdy?) | 2. Sloveso (Co děláme?) | 3. Podmět (Kdo?) | 4. Předmět (Co?)'
  );
  const [articleNoteInput, setArticleNoteInput] = useState(
    ACTIVE_COURSE === 'de' ? 'der Zug (mužský), die Sprache (ženský), das Buch (střední)' : ''
  );
  const [isListeningInput, setIsListeningInput] = useState(false);
  const [cmsSavedBanner, setCmsSavedBanner] = useState<string | null>(null);

  // Create New Level Form State (Editor / Admin)
  const [showNewLessonForm, setShowNewLessonForm] = useState(false);
  const [newLessonTitle, setNewLessonTitle] = useState('');
  const [newLessonSubtitle, setNewLessonSubtitle] = useState('');

  // Bug comment inputs keyed by bugId
  const [rejectingBugId, setRejectingBugId] = useState<string | null>(null);
  const [rejectChoice, setRejectChoice] = useState(BUG_REJECT_REASONS[0]);
  const [rejectCustom, setRejectCustom] = useState('');
  const [bugCommentInputs, setBugCommentInputs] = useState<
    Record<string, string>
  >({});

  const [enlargedScreenshot, setEnlargedScreenshot] = useState<string | null>(
    null
  );
  const [newVersion, setNewVersion] = useState('v2.1');
  const [newBadge, setNewBadge] = useState('Nová funkce');
  const [newTitle, setNewTitle] = useState('');
  const [newHighlightsText, setNewHighlightsText] = useState('');
  const [changelogSavedMsg, setChangelogSavedMsg] = useState(false);

  const [importText, setImportText] = useState(
    `[\n  {\n    "rank": 1,\n    "de": "ich",\n    "cz": "já",\n    "pos": "noun",\n    "level": "A1",\n    "category": "Zájmena",\n    "exampleDe": "Ich lerne jeden Tag Deutsch.",\n    "exampleCz": "Učím se (já) každý den německy."\n  }\n]`
  );
  const [importFeedback, setImportFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Load an existing exercise into the Visual Sentence Editor
  const handleLoadExerciseIntoEditor = (ex: Exercise) => {
    setEditingExerciseId(ex.id);
    setCzPromptInput(ex.czechPrompt);

    const correctSet = new Set(ex.correctGerman);
    const targetItems: { text: string; pos: PartOfSpeech }[] =
      ex.correctGerman.map((word) => {
        const matchingTile = ex.tiles.find((t) => t.text === word);
        return {
          text: word,
          pos: matchingTile ? matchingTile.pos : 'noun'
        };
      });

    const distractorItems: { text: string; pos: PartOfSpeech }[] = ex.tiles
      .filter((t) => !correctSet.has(t.text))
      .map((t) => ({ text: t.text, pos: t.pos }));

    setTargetWordsBuilder(targetItems);
    setDistractorWordsBuilder(distractorItems);
    setGrammarHintInput(
      ex.formula.map((f) => `${f.slot} (${f.guidingQuestion})`).join(' | ')
    );
    setArticleNoteInput(formatArticleNoteToString(ex.articleNote));
    setIsListeningInput(Boolean(ex.isListeningChallenge));
  };

  const handleResetSentenceForm = () => {
    setEditingExerciseId(null);
    setCzPromptInput('');
    setTargetWordsBuilder([]);
    setDistractorWordsBuilder([]);
    setGrammarHintInput(
      '1. Podmět (Kdo?) | 2. Sloveso (Co dělá?) | 3. Zbytek věty (Co / Kde?)'
    );
    setArticleNoteInput('');
    setIsListeningInput(false);
  };

  const handleAddTargetWordChip = () => {
    const trimmed = newWordText.trim();
    if (!trimmed) return;
    setTargetWordsBuilder((prev) => [
      ...prev,
      { text: trimmed, pos: newWordPos }
    ]);
    setNewWordText('');
  };

  const handleAddDistractorChip = () => {
    const trimmed = newDistractorText.trim();
    if (!trimmed) return;
    setDistractorWordsBuilder((prev) => [
      ...prev,
      { text: trimmed, pos: newDistractorPos }
    ]);
    setNewDistractorText('');
  };

  const handleSaveSentenceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentCmsLesson) return;
    if (!czPromptInput.trim() || targetWordsBuilder.length < 2) {
      return;
    }

    const exId = editingExerciseId || `${currentCmsLesson.id}-ex-${Date.now()}`;
    const correctGerman = targetWordsBuilder.map((w) => w.text);

    // Build combined tiles (target words + distractors)
    const allWordItems = [...targetWordsBuilder, ...distractorWordsBuilder];
    const tiles: WordTile[] = allWordItems.map((item, idx) => ({
      id: `${exId}-t-${idx + 1}`,
      text: item.text,
      pos: item.pos
    }));

    // Parse formula slots from grammarHintInput
    const rawParts = grammarHintInput
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const formula: FormulaSlot[] =
      rawParts.length > 0
        ? rawParts.map((part, idx) => {
            const match = part.match(/^(.+?)\s*\((.+)\)$/);
            const slot = match ? match[1].trim() : `${idx + 1}. Člen`;
            const guidingQuestion = match ? match[2].trim() : part;
            return {
              slot,
              guidingQuestion,
              pos: idx === 1 ? 'verb' : idx === 0 ? 'noun' : 'any'
            };
          })
        : [
            { slot: '1. První člen', guidingQuestion: 'Kdo / Kdy?', pos: 'noun' },
            { slot: '2. Sloveso (V2)', guidingQuestion: 'Co dělá?', pos: 'verb' },
            { slot: '3. Zbytek věty', guidingQuestion: 'Co / Kde?', pos: 'any' }
          ];

    const newEx: Exercise = {
      id: exId,
      czechPrompt: czPromptInput.trim(),
      correctGerman,
      formula,
      tiles,
      isListeningChallenge: isListeningInput,
      articleNote: articleNoteInput.trim() || undefined
    };

    onSaveExercise(currentCmsLesson.id, newEx);
    setCmsSavedBanner(
      editingExerciseId
        ? 'Věta byla úspěšně aktualizována!'
        : 'Nová věta byla přidána do lekce!'
    );
    setTimeout(() => setCmsSavedBanner(null), 3000);
    handleResetSentenceForm();
  };

  const handleCreateNewLessonSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLessonTitle.trim()) return;
    const sec = SECTIONS_DATA.find((s) => s.id === selectedSectionId);
    const createdId = onCreateLesson({
      sectionId: selectedSectionId,
      level: sec ? sec.level : 'A1',
      title: newLessonTitle.trim(),
      subtitle:
        newLessonSubtitle.trim() ||
        'Vlastní lekce vytvořená v redakčním systému'
    });
    setSelectedLessonId(createdId);
    setNewLessonTitle('');
    setNewLessonSubtitle('');
    setShowNewLessonForm(false);
  };

  const handleCreateChangelog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const highlights = newHighlightsText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    onPublishChangelog({
      version: newVersion.trim() || 'v2.1',
      title: newTitle.trim(),
      badge: newBadge.trim() || 'Aktualizace',
      highlights:
        highlights.length > 0 ? highlights : [newTitle.trim()]
    });
    setNewTitle('');
    setNewHighlightsText('');
    setChangelogSavedMsg(true);
    setTimeout(() => setChangelogSavedMsg(false), 3000);
  };

  const handleParseAndImport = () => {
    setImportFeedback(null);
    const raw = importText.trim();
    if (!raw) {
      setImportFeedback({
        type: 'error',
        message: 'Vlož prosím JSON pole nebo CSV řádky se slovíčky.'
      });
      return;
    }

    try {
      if (raw.startsWith('[') || raw.startsWith('{')) {
        const parsed = JSON.parse(raw);
        const arr = Array.isArray(parsed) ? parsed : [parsed];
        const valid = arr.filter((x) => x && x.de && x.cz);
        if (valid.length === 0) {
          throw new Error('JSON neobsahuje žádné položky s klíči "de" a "cz".');
        }
        onImportVocabulary(valid);
        setImportFeedback({
          type: 'success',
          message: `Úspěšně naimportováno / aktualizováno ${valid.length} slovíček z JSON!`
        });
      } else {
        const lines = raw
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter(Boolean);
        const items: {
          rank?: number;
          de: string;
          cz: string;
          pos?: PartOfSpeech;
          level?: CefrLevel;
          category?: string;
        }[] = [];

        lines.forEach((line, idx) => {
          const sep = line.includes(';') ? ';' : ',';
          const parts = line.split(sep).map((p) => p.trim());
          if (
            idx === 0 &&
            (parts[0].toLowerCase() === 'rank' || parts[0].toLowerCase() === 'de')
          ) {
            return;
          }
          if (parts.length >= 3 && !isNaN(Number(parts[0]))) {
            items.push({
              rank: Number(parts[0]),
              de: parts[1],
              cz: parts[2],
              pos:
                parts[3] === 'verb' || parts[3] === 'adj_prep'
                  ? parts[3]
                  : 'noun',
              level:
                parts[4] === 'A1' ||
                parts[4] === 'A2' ||
                parts[4] === 'B1' ||
                parts[4] === 'B2' ||
                parts[4] === 'C1'
                  ? parts[4]
                  : undefined,
              category: parts[5]
            });
          } else if (parts.length >= 2) {
            items.push({
              de: parts[0],
              cz: parts[1],
              pos:
                parts[2] === 'verb' || parts[2] === 'adj_prep'
                  ? parts[2]
                  : 'noun'
            });
          }
        });

        if (items.length === 0) {
          throw new Error(
            `Nepodařilo se načíst žádné CSV řádky. Očekávaný formát: pořadí;${LNG.adv};česky;druh;úroveň`
          );
        }
        onImportVocabulary(items);
        setImportFeedback({
          type: 'success',
          message: `Úspěšně naimportováno ${items.length} slovíček z CSV!`
        });
      }
    } catch (err: any) {
      setImportFeedback({
        type: 'error',
        message: err?.message || 'Chyba při zpracování dat.'
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setImportText(ev.target.result);
      }
    };
    reader.readAsText(file);
  };

  const openBugsCount = bugReports.filter(
    (b) => b.status === 'Nové / V řešení'
  ).length;

  const totalExercisesCount = lessons.reduce(
    (acc, l) => acc + l.exercises.length,
    0
  );

  return (
    <div className="w-full max-w-5xl mx-auto min-w-0 space-y-6">
      {/* Staff / Admin Header Banner */}
      <div className="w-full min-w-0 bg-purple-600 text-white rounded-3xl border-b-4 border-purple-800 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-black uppercase">
            <ShieldCheck size={14} />
            <span>SrmaLingua • Správa a redakční systém ({perms.label})</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">
            Editor lekcí a vět, správa rolí (RBAC) a podpora
          </h1>
          <p className="text-xs sm:text-sm font-bold text-purple-100">
            Tvoje role: {perms.label} – {perms.description}
          </p>
          <p className="text-xs font-extrabold text-white/90 pt-1">
            Lekcí: {lessons.length} ({totalExercisesCount} vět) • Uživatelů:{' '}
            {users.length} • Hlášení chyb: {bugReports.length} (otevřených:{' '}
            {openBugsCount}) • Slov v Trezoru: {vocabCount}
          </p>
        </div>
      </div>

      {/* RBAC Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-white dark:bg-slate-900 p-2 rounded-3xl border-2 border-slate-200 dark:border-slate-800">
        {perms.canEditSentences && (
          <button
            type="button"
            onClick={() => setActiveAdminTab('cms')}
            className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeAdminTab === 'cms'
                ? 'bg-emerald-500 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Layers size={16} />
            <span>Editor lekcí a vět ({lessons.length} lekcí)</span>
          </button>
        )}

        {perms.canManageUsers && (
          <button
            type="button"
            onClick={() => setActiveAdminTab('users')}
            className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeAdminTab === 'users'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Users size={16} />
            <span>Správa uživatelů a rolí ({users.length})</span>
          </button>
        )}

        {perms.canViewBugs && (
          <button
            type="button"
            onClick={() => setActiveAdminTab('bugs')}
            className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeAdminTab === 'bugs'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Bug size={16} />
            <span>Hlášení chyb ({openBugsCount} otevřených)</span>
          </button>
        )}

        {(perms.canEditVocab || perms.canPublishNews) && (
          <button
            type="button"
            onClick={() => setActiveAdminTab('vocab_news')}
            className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeAdminTab === 'vocab_news'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Vault size={16} />
            <span>Trezor &amp; Novinky</span>
          </button>
        )}

        {perms.canManageUsers && (
          <button
            type="button"
            onClick={() => setActiveAdminTab('support')}
            className={`px-4 py-2.5 rounded-2xl font-black text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeAdminTab === 'support'
                ? 'bg-rose-500 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span>❤️ Správa podporovatelů (Patroni &amp; Síň slávy)</span>
          </button>
        )}
      </div>

      {activeAdminTab === 'support' && perms.canManageUsers && (
        <SupportAdminPanel lessons={lessons} onChanged={onSupportChanged} />
      )}

      {/* ==================================================================== */}
      {/* TAB 1: VISUAL LESSON & SENTENCE EDITOR (CMS) - FEATURE #10           */}
      {/* ==================================================================== */}
      {activeAdminTab === 'cms' && perms.canEditSentences && (
        <div className="space-y-6">
          {/* Section & Level Selector Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-black text-slate-800 dark:text-white">
                  Vizuální editor lekcí a vět (CMS bez programování)
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                  Vyber sekci (A1–C1) a úroveň. Můžeš upravovat existující věty
                  nebo přidávat nové věty se slovosledem a chytáky.
                </p>
              </div>

              {perms.canCreateLevels && (
                <button
                  type="button"
                  onClick={() => setShowNewLessonForm((prev) => !prev)}
                  className="px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs border-b-4 border-emerald-700 cursor-pointer shrink-0 flex items-center gap-1.5"
                >
                  <PlusCircle size={16} />
                  <span>+ Vytvořit novou úroveň (lekci)</span>
                </button>
              )}
            </div>

            {/* Optional New Level Creation Form (Editor / Admin) */}
            {showNewLessonForm && perms.canCreateLevels && (
              <form
                onSubmit={handleCreateNewLessonSubmit}
                className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border-2 border-emerald-200 dark:border-emerald-800 space-y-3"
              >
                <div className="text-xs font-black uppercase text-emerald-800 dark:text-emerald-300">
                  Nová lekce v sekci{' '}
                  {SECTIONS_DATA.find((s) => s.id === selectedSectionId)?.level}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={newLessonTitle}
                    onChange={(e) => setNewLessonTitle(e.target.value)}
                    placeholder="Název lekce (např. Nakupování a restaurace)"
                    className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border-2 border-emerald-200 dark:border-emerald-700 text-xs sm:text-sm font-bold text-slate-800 dark:text-white"
                  />
                  <input
                    type="text"
                    value={newLessonSubtitle}
                    onChange={(e) => setNewLessonSubtitle(e.target.value)}
                    placeholder="Podtitul lekce (volitelné)"
                    className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border-2 border-emerald-200 dark:border-emerald-700 text-xs sm:text-sm font-bold text-slate-800 dark:text-white"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowNewLessonForm(false)}
                    className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
                  >
                    Zrušit
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-black cursor-pointer"
                  >
                    Vytvořit lekci
                  </button>
                </div>
              </form>
            )}

            {/* Step 1: Select Section (A1 - B2) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {SECTIONS_DATA.map((sec) => {
                const countInSec = lessons.filter(
                  (l) => l.sectionId === sec.id
                ).length;
                const active = selectedSectionId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSelectedSectionId(sec.id)}
                    className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-500 text-emerald-900 dark:text-emerald-200'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="text-xs font-black uppercase">
                      Sekce {sec.level}
                    </div>
                    <div className="text-[11px] font-bold opacity-80 truncate">
                      {countInSec} úrovní (lekcí)
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Step 2: Select Level within Section */}
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Vyber úroveň (lekci) k úpravě:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {sectionLessons.map((les, idx) => {
                  const active = currentCmsLesson?.id === les.id;
                  return (
                    <button
                      key={les.id}
                      type="button"
                      onClick={() => {
                        setSelectedLessonId(les.id);
                        handleResetSentenceForm();
                      }}
                      className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-sky-50 dark:bg-sky-950/90 border-sky-500 text-sky-900 dark:text-sky-100 shadow-xs'
                          : 'bg-white dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-black text-sky-600 dark:text-sky-400">
                          Úroveň {idx + 1} ({les.level})
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-900 text-[10px] font-black">
                          {les.exercises.length} vět
                        </span>
                      </div>
                      <div className="text-sm font-black truncate mt-0.5">
                        {les.title}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Visual Sentence Add / Edit Form */}
          <form
            onSubmit={handleSaveSentenceSubmit}
            className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-emerald-300 dark:border-emerald-800 border-b-4 p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PlusCircle className="text-emerald-500" size={20} />
                <h3 className="text-lg font-black text-slate-800 dark:text-white">
                  {editingExerciseId
                    ? `Upravit větu (${editingExerciseId})`
                    : `Přidat novou větu do lekce „${currentCmsLesson?.title}“`}
                </h3>
              </div>
              {editingExerciseId && (
                <button
                  type="button"
                  onClick={handleResetSentenceForm}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-600 dark:text-slate-300 cursor-pointer"
                >
                  Zrušit úpravu (Přepnout na novou větu)
                </button>
              )}
            </div>

            {cmsSavedBanner && (
              <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border-2 border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 text-xs sm:text-sm font-extrabold flex items-center gap-2">
                <CheckCircle2 size={18} />
                <span>{cmsSavedBanner}</span>
              </div>
            )}

            {/* 1. Czech Prompt Sentence */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  1. Česká věta (přirozené zadání pro překlad) *
                </label>
                <input
                  type="text"
                  required
                  value={czPromptInput}
                  onChange={(e) => setCzPromptInput(e.target.value)}
                  placeholder="Např. Ráno pije (ona) černou kávu."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-sm text-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  Typ cvičení
                </label>
                <label className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/60 border-2 border-sky-200 dark:border-sky-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isListeningInput}
                    onChange={(e) => setIsListeningInput(e.target.checked)}
                    className="w-4 h-4 accent-sky-500"
                  />
                  <span className="text-xs font-extrabold text-sky-900 dark:text-sky-200">
                    🎧 Poslechové cvičení (TTS)
                  </span>
                </label>
              </div>
            </div>

            {/* 2. Correct German Words in Order (with Part of Speech tags) */}
            <div className="space-y-2.5">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                2. Správná slova v pořadí ({LNG.name}{ACTIVE_COURSE === 'de' ? ' – 2. slovo je časované sloveso V2' : ''}) *
              </label>

              {/* Current target words sequence */}
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-2 min-h-[54px]">
                {targetWordsBuilder.length === 0 ? (
                  <span className="text-xs font-bold text-slate-400">
                    Zatím žádná slova. Přidej slova níže ve správném pořadí…
                  </span>
                ) : (
                  targetWordsBuilder.map((item, idx) => (
                    <div
                      key={idx}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 ${
                        POS_CONFIG[item.pos].badgeClass
                      }`}
                    >
                      <span className="opacity-70">{idx + 1}.</span>
                      <span>{item.text}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setTargetWordsBuilder((prev) =>
                            prev.filter((_, i) => i !== idx)
                          )
                        }
                        className="ml-1 text-rose-600 hover:text-rose-800 font-black cursor-pointer"
                        title="Odebrat slovo"
                      >
                        ×
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Add word to target sequence */}
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={newWordText}
                  onChange={(e) => setNewWordText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTargetWordChip();
                    }
                  }}
                  placeholder={ACTIVE_COURSE === 'de' ? 'Německé slovo, např. trinkt' : `Slovo – ${LNG.name.toLowerCase()}, např. drinks`}
                  className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white"
                />
                <select
                  value={newWordPos}
                  onChange={(e) => setNewWordPos(e.target.value as PartOfSpeech)}
                  className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white"
                >
                  <option value="noun">🟦 Podst. jm. / Zájmeno (Modrá)</option>
                  <option value="verb">🟥 Sloveso (Červená)</option>
                  <option value="adj_prep">
                    🟨 Příd. jm. / Předložka / Příslovce (Žlutá)
                  </option>
                </select>
                <button
                  type="button"
                  onClick={handleAddTargetWordChip}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 dark:bg-slate-700 text-white text-xs font-extrabold cursor-pointer"
                >
                  + Přidat slovo do věty
                </button>
              </div>
            </div>

            {/* 3. Distractor Words (Chytáky) */}
            <div className="space-y-2.5">
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                3. Chytáky do banky slov (Distractor words)
              </label>

              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-2 min-h-[46px]">
                {distractorWordsBuilder.length === 0 ? (
                  <span className="text-xs font-bold text-slate-400">
                    Žádné chytáky. Přidej 1–2 matoucí slova…
                  </span>
                ) : (
                  distractorWordsBuilder.map((item, idx) => (
                    <div
                      key={idx}
                      className={`px-3 py-1 rounded-xl text-xs font-black flex items-center gap-1.5 ${
                        POS_CONFIG[item.pos].badgeClass
                      }`}
                    >
                      <span>{item.text}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setDistractorWordsBuilder((prev) =>
                            prev.filter((_, i) => i !== idx)
                          )
                        }
                        className="ml-1 text-rose-600 font-black cursor-pointer"
                      >
                        ×
                      </button>
                    </div>
                  ))
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={newDistractorText}
                  onChange={(e) => setNewDistractorText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddDistractorChip();
                    }
                  }}
                  placeholder="Chyták (např. trinken)"
                  className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white"
                />
                <select
                  value={newDistractorPos}
                  onChange={(e) =>
                    setNewDistractorPos(e.target.value as PartOfSpeech)
                  }
                  className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white"
                >
                  <option value="verb">🟥 Sloveso (Červená)</option>
                  <option value="noun">🟦 Jméno / Zájmeno (Modrá)</option>
                  <option value="adj_prep">🟨 Příd. jm. / Předložka (Žlutá)</option>
                </select>
                <button
                  type="button"
                  onClick={handleAddDistractorChip}
                  className="px-3.5 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-extrabold cursor-pointer"
                >
                  + Přidat chyták
                </button>
              </div>
            </div>

            {/* 4. Grammar Formula Hint & Article Note */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  4. Gramatický vzorec / V2 nápověda (odděleno svislítkem |)
                </label>
                <input
                  type="text"
                  value={grammarHintInput}
                  onChange={(e) => setGrammarHintInput(e.target.value)}
                  placeholder="1. Čas (Kdy?) | 2. Sloveso (Co dělá?) | 3. Podmět (Kdo?)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                  {ACTIVE_COURSE === 'de' ? '5. Pomůcka k rodu podstatných jmen (der / die / das)' : '5. Poznámka k slovům (nepovinné)'}
                </label>
                <input
                  type="text"
                  value={articleNoteInput}
                  onChange={(e) => setArticleNoteInput(e.target.value)}
                  placeholder={ACTIVE_COURSE === 'de' ? 'Např. der Kaffee (mužský), die Milch (ženský)' : 'Nepovinné'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs sm:text-sm border-b-4 border-emerald-700 cursor-pointer"
              >
                {editingExerciseId
                  ? '💾 Uložit upravenou větu'
                  : '➕ Uložit novou větu do lekce'}
              </button>
            </div>
          </form>

          {/* List of all 10+ Sentences in Current Level */}
          {currentCmsLesson && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-slate-800 dark:text-white">
                  Věty v lekci „{currentCmsLesson.title}“ (
                  {currentCmsLesson.exercises.length} vět)
                </h3>
                <span className="text-xs font-extrabold text-slate-400">
                  Ověřeno {currentCmsLesson.exercises.filter((e) => checks[e.id]?.txt === checkText(e)).length} z {currentCmsLesson.exercises.length} · „Upravit“ načte větu do editoru výše
                </span>
              </div>

              <div className="space-y-3">
                {currentCmsLesson.exercises.map((ex, idx) => {
                  const correctSet = new Set(ex.correctGerman);
                  const distractors = ex.tiles.filter(
                    (t) => !correctSet.has(t.text)
                  );
                  return (
                    <div
                      key={ex.id}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border-2 border-slate-200 dark:border-slate-700 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-black">
                            #{idx + 1}
                          </span>
                          <span className="font-black text-sm text-slate-800 dark:text-white">
                            🇨🇿 „{ex.czechPrompt}“
                          </span>
                          {ex.isListeningChallenge && (
                            <span className="px-2 py-0.5 rounded-md bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-[10px] font-black">
                              🎧 Poslech
                            </span>
                          )}
                        </div>

                        <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                          {LNG.flag} Správně:{' '}
                          <ColorCodedGermanWord
                            text={ex.correctGerman.join(' ')}
                          />
                        </div>

                        {distractors.length > 0 && (
                          <div className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                            Chytáky:{' '}
                            {distractors.map((d) => d.text).join(', ')}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {(() => {
                          const ch = checks[ex.id];
                          const ok = !!ch && ch.txt === checkText(ex);
                          return (
                            <button
                              type="button"
                              data-check={ok ? 'on' : ch ? 'stale' : 'off'}
                              onClick={() => toggleCheck(ex, !ok)}
                              title={ok ? `Ověřil(a) ${ch.by}, ${new Date(ch.at.replace(' ', 'T')).toLocaleDateString('cs-CZ')} – klikni pro zrušení` : ch ? 'Věta se od ověření změnila' : 'Věta je správně'}
                              className={`px-3.5 py-2 rounded-xl font-extrabold text-xs cursor-pointer ${ok ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200' : ch ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-200' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200'}`}
                            >
                              {ok ? '✅ Ověřeno' : ch ? '⚠️ Změněno – ověřit znovu' : 'Označit jako ověřené'}
                            </button>
                          );
                        })()}
                        <button
                          type="button"
                          onClick={() => handleLoadExerciseIntoEditor(ex)}
                          className="px-3.5 py-2 rounded-xl bg-sky-100 dark:bg-sky-950 hover:bg-sky-200 text-sky-800 dark:text-sky-200 font-extrabold text-xs cursor-pointer"
                        >
                          ✏️ Upravit větu
                        </button>
                        {perms.canCreateLevels &&
                          currentCmsLesson.exercises.length > 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                onDeleteExercise(currentCmsLesson.id, ex.id)
                              }
                              className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950 hover:bg-rose-200 text-rose-700 dark:text-rose-300 cursor-pointer"
                              title="Smazat větu"
                            >
                              <Trash2 size={15} />
                            </button>
                          )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 2: USER MANAGEMENT & RBAC ROLE SELECTOR - FEATURE #10 / RBAC     */}
      {/* ==================================================================== */}
      {activeAdminTab === 'users' && perms.canManageUsers && (
        <div className="space-y-6">
          {/* RBAC Permissions Overview Matrix */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h2 className="text-lg font-black text-slate-800 dark:text-white">
              Přehled uživatelských rolí a oprávnění (RBAC)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {(
                ['Uživatel', 'Učitel', 'Helfer', 'Korektor', 'Editor', 'Admin'] as const
              ).map((r) => {
                const cfg = ROLE_CONFIG[r];
                return (
                  <div
                    key={r}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-1.5"
                  >
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-black border ${cfg.badgeClass}`}
                    >
                      {cfg.label}
                    </span>
                    <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 leading-snug">
                      {cfg.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Registered Users List with Role Dropdown Selector */}
          <div data-admin-users className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Users
                  className="text-purple-600 dark:text-purple-400"
                  size={22}
                />
                <h2 className="text-xl font-black text-slate-800 dark:text-white">
                  Registrovaní uživatelé ({users.length})
                </h2>
              </div>
              <div role="group" aria-label="Jazyk statistik" className="flex flex-wrap gap-1 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
                {[...Object.keys(COURSES), 'all'].map((l) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={statLang === l}
                    onClick={() => setStatLang(l)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer ${
                      statLang === l
                        ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white shadow-sm'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                    }`}
                  >
                    {l === 'all' ? 'Vše' : COURSES[l].name}
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const todayStr = isoToday();
              // dětské profily mají vlastní sekci a do statistiky dospělých se nepočítají
              const adults = users.filter((u) => u.role !== 'Dítě');
              const counted = adults.filter((u) => !adminUnlocked(u, statLang));
              const skipped = adults.length - counted.length;
              const stats = counted.map((u) => adminCourseStat(u, statLang));
              const started = stats.filter(adminStarted);
              const avg = (k: keyof Omit<AdminCourseStat, 'last'>) =>
                started.length ? Math.round(started.reduce((a, s) => a + s[k], 0) / started.length) : 0;
              const words = started.map((s) => s.words).sort((a, b) => a - b);
              const median = words.length
                ? words.length % 2
                  ? words[(words.length - 1) / 2]
                  : Math.round((words[words.length / 2 - 1] + words[words.length / 2]) / 2)
                : 0;
              const active7 = stats.filter((s) => s.last && daysSince(s.last, todayStr) <= 7).length;
              const new7 = counted.filter((u) => daysSince(u.createdAt, todayStr) <= 7).length;
              const tiles: [string, string | number, string?][] = [
                [statLang === 'all' ? 'Učí se aspoň jeden jazyk' : 'Učí se tento jazyk', started.length, `z ${counted.length} účtů`],
                ['Aktivní za 7 dní', active7, 'aspoň jedna lekce'],
                ['Nové účty za 7 dní', new7, 'všechny jazyky'],
                ['Průměr slovíček', avg('words'), `medián ${median}, nejvíc ${words.length ? words[words.length - 1] : 0}`],
                ['Průměr lekcí', avg('lessons'), statLang === ACTIVE_COURSE ? `z ${lessons.length}` : undefined],
                ['Průměr XP', avg('xp')]
              ];
              return (
                <div data-admin-stats className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {tiles.map(([label, value, note]) => (
                    <div key={label} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border-2 border-slate-200 dark:border-slate-700">
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{label}</p>
                      <p className="text-2xl font-black text-slate-800 dark:text-white">{value}</p>
                      {note && <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500">{note}</p>}
                    </div>
                  ))}
                  <p className="col-span-2 md:col-span-3 text-[11px] font-bold text-slate-400 dark:text-slate-500">
                    Průměry počítají jen účty, které se {statLang === 'all' ? 'učí aspoň jeden jazyk' : 'tento jazyk učí'} (mají aspoň jednu lekci, slovíčko nebo XP).
                    {skipped > 0 &&
                      ` ${skipped === 1 ? 'Nepočítá se 1 účet' : skipped < 5 ? `Nepočítají se ${skipped} účty` : `Nepočítá se ${skipped} účtů`} s přístupem ke všem lekcím (tým, admin, ručně odemčené).`}
                  </p>
                </div>
              );
            })()}

            <div className="space-y-4">
              {[...users.filter((u) => u.role !== 'Dítě'), ...users.filter((u) => u.role === 'Dítě')].map((u, i, all) => {
                const firstKid = u.role === 'Dítě' && (i === 0 || all[i - 1].role !== 'Dítě');
                const isProtectedAdmin = u.id === currentUser.id;
                const uRole = normalizeRole(u.role);
                const uRoleCfg = ROLE_CONFIG[uRole];
                const allLessonsIds = lessons.map((l) => l.id);
                const hasAllUnlocked =
                  u.unlockedAll ||
                  curatedOnly(u.completedLessons).length === allLessonsIds.length;

                const st = adminCourseStat(u, statLang);
                return (
                  <React.Fragment key={u.id}>
                  {firstKid && (
                    <h4 data-admin-kids className="pt-4 text-sm font-black text-slate-700 dark:text-slate-200">
                      👧 Dětské profily ({all.length - i})
                    </h4>
                  )}
                  <div
                    data-admin-user={u.username}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border-2 border-slate-200 dark:border-slate-700 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-black text-base text-slate-800 dark:text-white">
                          {u.username}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-md text-[11px] font-black border ${uRoleCfg.badgeClass}`}
                        >
                          {uRole === 'Dítě' ? `Dítě (rodič: ${u.parentName || '?'})` : uRoleCfg.label}
                        </span>
                        {uRole !== 'Dítě' && (
                          <span className="text-xs font-bold text-slate-400">
                            ({u.email})
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs font-extrabold text-slate-600 dark:text-slate-300 pt-1">
                        <span className="text-slate-500 dark:text-slate-400">
                          {statLang === 'all' ? 'Všechny jazyky' : COURSES[statLang].name}:
                        </span>
                        <span className="text-sky-600 dark:text-sky-400">
                          ⚡ {st.xp} XP
                        </span>
                        {statLang === ACTIVE_COURSE && (
                          <span className="text-orange-600 dark:text-orange-400">
                            🔥 Série: {effectiveStreak(u)} {dnu(effectiveStreak(u))}
                          </span>
                        )}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          📚 Lekce: {st.lessons}
                          {statLang === ACTIVE_COURSE && ` / ${lessons.length}`}
                        </span>
                        <span>
                          🗂️ Ovládnuto slov: {st.words}
                          {statLang === ACTIVE_COURSE && ` / ${vocabTotal()}`}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          V aplikaci: {adminDate(u.lastSeen || '')} · Naposledy se učil(a): {adminDate(st.last)}
                        </span>
                        {adminUnlocked(u, statLang) && (
                          <span className="text-slate-400 dark:text-slate-500">mimo statistiky</span>
                        )}
                      </div>
                    </div>

                    {/* Admin Controls + Role Selector Dropdown */}
                    <div className="flex flex-wrap items-center gap-2">
                      {/* Role Selector Dropdown (dítěti roli měnit nelze) */}
                      {uRole !== 'Dítě' && (
                      <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 px-2.5 py-1.5 rounded-xl border-2 border-slate-200 dark:border-slate-700">
                        <span className="text-[10px] font-black uppercase text-slate-400">
                          Role:
                        </span>
                        <select
                          value={uRole === 'Host' ? 'Uživatel' : uRole}
                          disabled={isProtectedAdmin}
                          onChange={(e) => {
                            const nextRole = e.target.value as UserRole;
                            const nextPerms = ROLE_CONFIG[nextRole];
                            onUpdateUser(u.id, {
                              role: nextRole,
                              unlockedAll: nextPerms.unlockAllLessons
                                ? true
                                : u.unlockedAll
                            });
                          }}
                          className="text-xs font-black text-slate-800 dark:text-white bg-transparent focus:outline-none cursor-pointer"
                        >
                          <option value="Uživatel">Uživatel</option>
                          <option value="Učitel">Učitel</option>
                          <option value="Helfer">Helfer (Pomocník)</option>
                          <option value="Korektor">Korektor</option>
                          <option value="Editor">Editor</option>
                          <option value="Admin">Admin</option>
                        </select>
                      </div>
                      )}

                      {uRole !== 'Dítě' && (<>
                      <button
                        type="button"
                        onClick={() => onUpdateUser(u.id, { xp: u.xp + 100 })}
                        className="px-3 py-2 rounded-xl bg-sky-100 dark:bg-sky-950 hover:bg-sky-200 text-sky-800 dark:text-sky-200 font-extrabold text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <PlusCircle size={14} />
                        <span>+100 XP</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onUpdateUser(u.id, { streak: u.streak + 1 })
                        }
                        className="px-3 py-2 rounded-xl bg-orange-100 dark:bg-orange-950 hover:bg-orange-200 text-orange-800 dark:text-orange-200 font-extrabold text-xs flex items-center gap-1 cursor-pointer"
                      >
                        <Flame size={14} />
                        <span>+1 den</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          // vypnutí jen zruší odemčení; hotové lekce nikdy nemaže
                          onUpdateUser(u.id, hasAllUnlocked ? { unlockedAll: false } : { unlockedAll: true, completedLessons: allLessonsIds })
                        }
                        className={`px-3 py-2 rounded-xl font-extrabold text-xs flex items-center gap-1.5 cursor-pointer ${
                          hasAllUnlocked
                            ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200'
                            : 'bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-200'
                        }`}
                      >
                        <Unlock size={14} />
                        <span>
                          {hasAllUnlocked
                            ? 'Vše odemčeno'
                            : 'Odemknout všechny lekce'}
                        </span>
                      </button>

                      <button
                        type="button"
                        aria-pressed={u.testAccount === true}
                        onClick={() => onUpdateUser(u.id, { testAccount: !u.testAccount })}
                        title="Testovací účet se nepočítá do statistiky ani do žebříčku a nedostává e-maily po pauze"
                        className={`px-3 py-2 rounded-xl font-extrabold text-xs flex items-center gap-1.5 cursor-pointer ${
                          u.testAccount
                            ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-200'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span>{u.testAccount ? '🧪 Testovací účet' : '🧪 Označit jako testovací'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onUpdateUser(u.id, {
                            xp: 0,
                            streak: 0,
                            completedLessons: [],
                            unlockedAll: false,
                            masteredWordIds: [],
                            practicingWordIds: []
                          })
                        }
                        className="px-3 py-2 rounded-xl bg-amber-100 dark:bg-amber-950 hover:bg-amber-200 text-amber-900 dark:text-amber-200 font-extrabold text-xs flex items-center gap-1 cursor-pointer"
                        title="Vynulovat XP, sérii i lekce na 0"
                      >
                        <RefreshCw size={14} />
                        <span>Reset (0 XP)</span>
                      </button>
                      </>)}

                      {!isProtectedAdmin && (
                        <button
                          type="button"
                          onClick={() => onDeleteUser(u.id)}
                          className="px-3 py-2 rounded-xl bg-rose-100 dark:bg-rose-950 hover:bg-rose-200 text-rose-700 dark:text-rose-300 font-extrabold text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 size={14} />
                          <span>Smazat</span>
                        </button>
                      )}
                    </div>
                  </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 3: BUG REPORTS & INTERNAL HELFER COMMENTS                        */}
      {/* ==================================================================== */}
      {activeAdminTab === 'bugs' && perms.canViewBugs && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Bug className="text-rose-500" size={24} />
              <div>
                <h2 className="text-xl font-black text-slate-800 dark:text-white">
                  Nahlášené chyby od uživatelů ({bugReports.length})
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                  Helfer, Editor a Admin mohou komentovat a zamítat s důvodem. Admin
                  hlášení uzavírá a maže natrvalo; ostatním „Smazat u mě“ hlášení jen skryje.
                </p>
              </div>
            </div>

            <span className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/70 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-black self-start sm:self-auto">
              Otevřená hlášení: {openBugsCount}
            </span>
          </div>

          {bugReports.length === 0 ? (
            <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-200 dark:border-slate-700 text-center space-y-2">
              <CheckCircle2 size={32} className="mx-auto text-emerald-500" />
              <p className="text-sm font-black text-slate-700 dark:text-slate-200">
                Momentálně nejsou evidována žádná hlášení chyb.
              </p>
              <p className="text-xs font-medium text-slate-400">
                Jakmile uživatel odešle formulář „🐛 Nahlásit chybu“ (včetně
                snímku obrazovky), objeví se zde.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bugReports.map((bug) => {
                const isResolved = bug.status === 'Vyřešeno';
                const isClosed = isResolved || bug.status === 'Zamítnuto';
                const commentDraft = bugCommentInputs[bug.id] || '';
                return (
                  <div
                    key={bug.id}
                    className={`p-5 rounded-2xl border-2 transition-all space-y-4 ${
                      isResolved
                        ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60'
                        : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-lg text-xs font-black uppercase ${
                            isResolved
                              ? 'bg-emerald-500 text-white'
                              : bug.status === 'Zamítnuto'
                              ? 'bg-slate-800 text-white'
                              : 'bg-amber-400 text-slate-950'
                          }`}
                        >
                          {bug.status}
                        </span>
                        <span className="px-2.5 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold">
                          {bug.category}
                        </span>
                        <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
                          Nahlásil(a): {bug.reporterName} ({bug.reporterEmail || 'bez e-mailu'})
                        </span>
                        <span className="text-xs font-semibold text-slate-400">
                          • {bug.createdAt}
                        </span>
                        {bug.resolvedAt && (
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                            • {bug.status === 'Zamítnuto' ? 'Uzavřeno' : 'Opraveno'}: {bug.resolvedAt}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0 self-start lg:self-auto">
                        {perms.canResolveBugs && !isClosed && (
                          <button
                            type="button"
                            onClick={() => onResolveBugReport(bug.id)}
                            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs border-b-4 border-emerald-700 active:border-b-0 active:translate-y-0.5 flex items-center gap-2 cursor-pointer shadow-xs"
                          >
                            <Send size={14} />
                            <span>Označit jako vyřešené a odeslat e-mail</span>
                          </button>
                        )}
                        {perms.canCommentBugs && !isClosed && (
                          <button
                            type="button"
                            onClick={() => {
                              setRejectingBugId(rejectingBugId === bug.id ? null : bug.id);
                              setRejectChoice(BUG_REJECT_REASONS[0]);
                              setRejectCustom('');
                            }}
                            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-black text-xs border-b-4 border-slate-700 cursor-pointer"
                          >
                            Zamítnout
                          </button>
                        )}
                        {isResolved && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 size={16} />
                            <span>Vyřešeno • E-mail o opravě odeslán</span>
                          </span>
                        )}
                        {perms.canCommentBugs && (
                          <button
                            type="button"
                            onClick={() => onDeleteBugReport(bug.id)}
                            title={
                              perms.canResolveBugs
                                ? 'Smaže hlášení natrvalo, nálezci se nic neodešle'
                                : 'Hlášení zmizí jen z tvého seznamu, administrátor ho uvidí dál'
                            }
                            className="px-3 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-300 font-black text-xs cursor-pointer"
                          >
                            {perms.canResolveBugs ? 'Smazat bez reakce' : 'Smazat u mě'}
                          </button>
                        )}
                      </div>
                    </div>

                    {rejectingBugId === bug.id && (
                      <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 space-y-2.5">
                        <div className="text-xs font-black uppercase tracking-wider text-slate-500">Důvod zamítnutí</div>
                        {[...BUG_REJECT_REASONS, 'custom'].map((r) => (
                          <label key={r} className="flex items-start gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200 cursor-pointer">
                            <input type="radio" className="mt-1" checked={rejectChoice === r} onChange={() => setRejectChoice(r)} />
                            <span>{r === 'custom' ? 'Vlastní důvod…' : r}</span>
                          </label>
                        ))}
                        {rejectChoice === 'custom' && (
                          <textarea
                            value={rejectCustom}
                            maxLength={300}
                            rows={2}
                            onChange={(e) => setRejectCustom(e.target.value)}
                            placeholder="Napiš důvod, který dostane nálezce e-mailem…"
                            className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-white"
                          />
                        )}
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const reason = rejectChoice === 'custom' ? rejectCustom.trim() : rejectChoice;
                              if (reason.length < 3) {
                                srmaAlert('Napiš prosím důvod zamítnutí.');
                                return;
                              }
                              onRejectBugReport(bug.id, reason);
                              setRejectingBugId(null);
                            }}
                            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-black text-xs cursor-pointer"
                          >
                            {bug.reporterEmail ? 'Zamítnout a poslat e-mail' : 'Zamítnout (nálezce nemá e-mail)'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setRejectingBugId(null)}
                            className="px-3 py-2 rounded-xl text-slate-500 font-black text-xs cursor-pointer"
                          >
                            Zrušit
                          </button>
                        </div>
                      </div>
                    )}

                    {bug.status === 'Zamítnuto' && bug.rejectReason && (
                      <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
                        Zamítnuto: {bug.rejectReason}
                      </p>
                    )}
                    {bug.hiddenBy && bug.hiddenBy.length > 0 && (
                      <p className="text-[11px] font-bold text-slate-400">Skryto u: {bug.hiddenBy.join(', ')}</p>
                    )}

                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 whitespace-pre-wrap">
                      {bug.description}
                    </p>

                    {bug.screenshotDataUrl && (
                      <div className="space-y-1.5">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                          <ImageIcon size={14} />
                          <span>
                            Přiložený snímek obrazovky (klikni pro zvětšení):
                          </span>
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setEnlargedScreenshot(bug.screenshotDataUrl || null)
                          }
                          className="group relative inline-block rounded-2xl overflow-hidden border-2 border-slate-300 dark:border-slate-700 hover:border-emerald-500 transition-all cursor-pointer"
                        >
                          <img
                            src={bug.screenshotDataUrl}
                            alt="Snímek obrazovky chyby"
                            className="max-h-44 w-auto object-cover group-hover:scale-102 transition-transform"
                          />
                          <span className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-slate-900/80 text-white text-[10px] font-extrabold">
                            🔍 Zvětšit na celou obrazovku
                          </span>
                        </button>
                      </div>
                    )}

                    {/* Internal Staff / Helfer Comments */}
                    {perms.canCommentBugs && (
                      <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-2.5">
                        <div className="text-xs font-black uppercase tracking-wider text-slate-500">
                          Interní poznámky týmu (Helfer / Editor / Admin):
                        </div>

                        {(bug.comments || []).length > 0 && (
                          <div className="space-y-1.5">
                            {(bug.comments || []).map((c) => (
                              <div
                                key={c.id}
                                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs flex flex-wrap items-center justify-between gap-2"
                              >
                                <div>
                                  <span
                                    className={`px-2 py-0.5 rounded-md text-[10px] font-black border mr-2 ${
                                      ROLE_CONFIG[normalizeRole(c.authorRole)]
                                        .badgeClass
                                    }`}
                                  >
                                    {c.authorName} ({c.authorRole})
                                  </span>
                                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                                    {c.text}
                                  </span>
                                </div>
                                <span className="text-[10px] font-bold text-slate-400">
                                  {c.createdAt}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={commentDraft}
                            onChange={(e) =>
                              setBugCommentInputs((prev) => ({
                                ...prev,
                                [bug.id]: e.target.value
                              }))
                            }
                            placeholder="Přidat interní komentář k chybě (např. Ověřeno v lekci 3)…"
                            className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-white"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!commentDraft.trim()) return;
                              onAddBugComment(bug.id, commentDraft);
                              setBugCommentInputs((prev) => ({
                                ...prev,
                                [bug.id]: ''
                              }));
                            }}
                            className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-black cursor-pointer shrink-0"
                          >
                            Přidat komentář
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Sent Automated Email Notifications Log */}
          {emailLogs.length > 0 && (
            <div className="pt-4 border-t-2 border-slate-100 dark:border-slate-800 space-y-3">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <Mail size={16} className="text-sky-500" />
                <span>
                  Odeslané automatické e-maily přes send-mail.php ({emailLogs.length})
                </span>
              </h3>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {emailLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-black text-slate-800 dark:text-white">
                        Od:{' '}
                        <span className="text-sky-600 dark:text-sky-400">
                          {log.from ||
                            (log.type === 'welcome_general'
                              ? 'SrmaLingua Info <noreply@srma.cz>'
                              : 'SrmaLingua Bug Tracker <danke@srma.cz>')}
                        </span>{' '}
                        → Komu:{' '}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          {log.to}
                        </span>{' '}
                        • Předmět: {log.subject}
                      </span>
                      <span className="font-bold text-slate-400">
                        {log.sentAt}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 font-medium">
                      {log.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 4: VOCABULARY 2000 IMPORT & CHANGELOG PUBLISHER                  */}
      {/* ==================================================================== */}
      {activeAdminTab === 'vocab_news' &&
        (perms.canEditVocab || perms.canPublishNews) && (
          <div className="space-y-6">
            {perms.canPublishNews && (
              <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 space-y-5">
                <div className="flex items-center gap-2.5">
                  <Bell className="text-indigo-500" size={22} />
                  <div>
                    <h2 className="text-xl font-black text-slate-800 dark:text-white">
                      Publikovat novinku do „Novinky a aktualizace“ (
                      {changelog.length})
                    </h2>
                    <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                      Přidej nové oznámení o aktualizaci platformy SrmaLingua.
                    </p>
                  </div>
                </div>

                {changelogSavedMsg && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950 border-2 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-extrabold flex items-center gap-2">
                    <CheckCircle2 size={18} />
                    <span>
                      Nová aktualizace byla publikována do kanálu Novinky!
                    </span>
                  </div>
                )}

                <form onSubmit={handleCreateChangelog} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                        Verze
                      </label>
                      <input
                        type="text"
                        value={newVersion}
                        onChange={(e) => setNewVersion(e.target.value)}
                        placeholder="v2.1"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-sm text-slate-800 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                        Štítek
                      </label>
                      <input
                        type="text"
                        value={newBadge}
                        onChange={(e) => setNewBadge(e.target.value)}
                        placeholder="Nová funkce"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-sm text-slate-800 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                        Název aktualizace
                      </label>
                      <input
                        type="text"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="Např. Nové poslechové lekce B2"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-sm text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                      Body aktualizace (každý bod na nový řádek)
                    </label>
                    <textarea
                      rows={3}
                      value={newHighlightsText}
                      onChange={(e) => setNewHighlightsText(e.target.value)}
                      placeholder={
                        'Přidáno 10 nových vět pro trénink vedlejších vět.\nVylepšené barevné odlišení členů der/die/das.'
                      }
                      className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-medium text-xs sm:text-sm text-slate-800 dark:text-white"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs sm:text-sm rounded-2xl border-b-4 border-indigo-800 active:border-b-0 active:translate-y-0.5 cursor-pointer"
                    >
                      Publikovat aktualizaci
                    </button>
                  </div>
                </form>
              </div>
            )}

            {perms.canEditVocab && (
              <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Upload className="text-emerald-500" size={22} />
                    <div>
                      <h2 className="text-xl font-black text-slate-800 dark:text-white">
                        Editor &amp; Import slovíček (JSON / CSV) do databáze slovíček
                        slov
                      </h2>
                      <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                        Vlož JSON pole nebo CSV řádky (
                        rank;de;cz;pos;level;category) pro úpravu či doplnění
                        Trezoru slovíček.
                      </p>
                    </div>
                  </div>

                  <label className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-extrabold text-xs flex items-center gap-2 cursor-pointer shrink-0 border-2 border-slate-200 dark:border-slate-700">
                    <FileText size={16} />
                    <span>Nahrát soubor .json / .csv</span>
                    <input
                      type="file"
                      accept=".json,.csv,.txt"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {importFeedback && (
                  <div
                    className={`p-4 rounded-2xl border-2 text-xs sm:text-sm font-extrabold flex items-center gap-2 ${
                      importFeedback.type === 'success'
                        ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                    }`}
                  >
                    {importFeedback.type === 'success' ? (
                      <CheckCircle2 size={18} />
                    ) : (
                      <AlertCircle size={18} />
                    )}
                    <span>{importFeedback.message}</span>
                  </div>
                )}

                <textarea
                  rows={7}
                  value={importText}
                  onChange={(e) => setImportText(e.target.value)}
                  className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
                  placeholder="Vlož JSON nebo CSV…"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  {customOverridesCount > 0 ? (
                    <button
                      type="button"
                      onClick={onResetCustomVocab}
                      className="px-4 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-extrabold text-xs cursor-pointer"
                    >
                      Obnovit výchozí databázi ({customOverridesCount}{' '}
                      upravených)
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-slate-400">
                      Tip: Můžeš přepsat libovolné pořadí (rank) podle pořadí v Trezoru.
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={handleParseAndImport}
                    className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm rounded-2xl border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 transition-all cursor-pointer"
                  >
                    Naimportovat do Trezoru
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      {/* Fullscreen Screenshot Lightbox Modal */}
      {enlargedScreenshot && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEnlargedScreenshot(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white dark:bg-slate-900 rounded-3xl p-4 border-2 border-slate-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
              <span className="font-black text-sm text-slate-800 dark:text-white">
                Přiložený snímek obrazovky (plná velikost)
              </span>
              <button aria-label="Zavřít"
                type="button"
                onClick={() => setEnlargedScreenshot(null)}
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={enlargedScreenshot}
              alt="Detail snímku obrazovky"
              className="max-h-[78vh] w-auto mx-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}


// ============================================================================
// TESTOVACÍ ÚČTY (jen Admin): bez hesla, přepnutí do účtu a zpět
// ============================================================================
function TestAccountsAdmin() {
  const [list, setList] = useState<{ id: number; username: string; email: string; role: string }[] | null>(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const load = () =>
    srmaApi<{ accounts: { id: number; username: string; email: string; role: string }[] }>('auth.php?action=test_list')
      .then((d) => setList(d.accounts || []))
      .catch((e) => setMsg(e instanceof Error ? e.message : 'Nepodařilo se načíst.'));
  useEffect(() => {
    load();
  }, []);
  const run = async (action: string, body: Record<string, unknown>) => {
    setBusy(true);
    setMsg('');
    try {
      const d = await srmaApi<{ accounts?: any[] }>(`auth.php?action=${action}`, body);
      if (action === 'test_switch') {
        window.location.reload();
        return;
      }
      if (d.accounts) setList(d.accounts);
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Akce se nepovedla.');
    } finally {
      setBusy(false);
    }
  };
  const btn = 'px-3 py-2 rounded-xl font-black text-xs border-b-4 cursor-pointer disabled:opacity-50';
  return (
    <div className="space-y-3 mt-3">
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
        Testovací účty nemají heslo – přihlásit se do nich jde jen odsud přepnutím z Admina. Nejsou v žebříčku a e-maily na jejich adresy se neposílají. Zpět se vrátíš lištou dole.
      </p>
      {list === null ? (
        <p className="text-sm font-bold text-slate-500">Načítám…</p>
      ) : list.length === 0 ? (
        <p className="text-sm font-bold text-slate-500">Zatím žádné testovací účty.</p>
      ) : (
        <ul className="space-y-2">
          {list.map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-2 p-2 rounded-2xl bg-slate-50 dark:bg-slate-800">
              <span className="text-sm font-black text-slate-700 dark:text-slate-200">
                {a.username} <span className="font-bold text-slate-500">· {a.email} · {a.role}</span>
              </span>
              <button type="button" disabled={busy} onClick={() => run('test_switch', { userId: a.id })} className={`${btn} bg-sky-500 hover:bg-sky-400 text-white border-sky-700`}>
                Přepnout se
              </button>
            </li>
          ))}
        </ul>
      )}
      {(list?.length || 0) < 5 && (
        <button type="button" disabled={busy} onClick={() => run('test_create', { count: 2 })} className={`${btn} bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700`}>
          Vytvořit 2 testovací účty
        </button>
      )}
      {msg && <p className="text-sm font-bold text-rose-600">{msg}</p>}
    </div>
  );
}

/** Lišta „jsi v testovacím účtu“ s návratem na Admina */
function TestModeBanner() {
  // přihlášení zjišťuje aplikace (auth.php?action=me) – tady jen čekáme na výsledek
  const [imp, setImp] = useState<boolean>(!!(window as any).__srmaImp);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const h = () => setImp(true);
    window.addEventListener('srma-imp', h);
    return () => window.removeEventListener('srma-imp', h);
  }, []);
  if (!imp) return null;
  return (
    <div role="status" className="fixed left-1/2 -translate-x-1/2 bottom-20 sm:bottom-4 z-[80] flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-amber-300 text-slate-900 font-black text-sm border-b-4 border-amber-500 shadow-xl">
      🧪 Testovací účet
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          try {
            await srmaApi('auth.php?action=test_back', {});
          } finally {
            window.location.reload();
          }
        }}
        className="px-3 py-1.5 rounded-xl bg-slate-900 text-amber-200 text-xs cursor-pointer"
      >
        Zpět na Admina
      </button>
    </div>
  );
}
