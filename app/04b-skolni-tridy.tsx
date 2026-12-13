// ============================================================================
// ŠKOLNÍ TŘÍDY: učitel založí třídu, žáci se přidají kódem, učitel vidí postup a zadává úkoly
// ============================================================================

interface SchoolTask { lessonId: string; title: string; due: string | null }
interface SchoolQuiz { code: string; title: string; open?: boolean; done?: boolean }
interface SchoolClass { id: number; name: string; course: string; code?: string; students: number; task: SchoolTask | null; quiz?: SchoolQuiz | null; teacher?: string; topic?: string; custom?: CustomSentence[] }
interface CustomSentence { cz: string; target: string }

/** Slovní druh slova z vlastní věty: podle kartiček v lekcích, pak podle slovníku; neznámé = žlutá */
let customPosMap: Map<string, PartOfSpeech> | null = null;
function customPos(word: string): PartOfSpeech {
  if (!customPosMap) {
    customPosMap = new Map();
    (buildFull2000Vocabulary() as VocabWord[]).forEach((v) => {
      const w = v.de.replace(/^(der|die|das|the|el|la|los|las)\s+/i, '').toLowerCase();
      if (!customPosMap!.has(w)) customPosMap!.set(w, v.pos);
    });
    (LESSONS_DATA as LessonNode[]).forEach((l) => l.exercises.forEach((e) => e.tiles.forEach((t) => customPosMap!.set(t.text.toLowerCase(), t.pos))));
  }
  return customPosMap.get(word.toLowerCase()) || (ACTIVE_COURSE === 'de' && /^[A-ZÄÖÜ]/.test(word) ? 'noun' : 'adj_prep');
}

/** Lekce z vlastních vět učitele (úkol tc-…): kartičky = slova věty + jedno slovo navíc z jiné věty */
function buildCustomLesson(lessonId: string, title: string, sentences: CustomSentence[]): LessonNode {
  const split = (t: string) => t.replace(/[.!?¡¿…]+$/u, '').replace(/^[¡¿]/u, '').split(' ').filter(Boolean);
  const all = sentences.map((s) => split(s.target));
  const exercises: Exercise[] = sentences.map((s, i) => {
    const words = all[i];
    const id = `${lessonId}-${i}`;
    const extra = all.flat().find((w) => !words.some((x) => x.toLowerCase() === w.toLowerCase()));
    const tiles = [...words, ...(extra ? [extra] : [])].map((w, j) => ({ id: `${id}-t${j}`, text: w, pos: customPos(w) }));
    const verbAt = tiles.findIndex((t, j) => j < words.length && t.pos === 'verb');
    return { id, czechPrompt: s.cz, correctGerman: words, formula: [], tiles: shuffleWith(tiles, seededRandom(i + 7)), verbIndex: verbAt >= 0 ? verbAt : undefined };
  });
  return { id: lessonId, sectionId: 'sec-1', level: 'A1', title, subtitle: 'Věty od tvého učitele', xpReward: 20, wordsCount: exercises.length, vocabRankRange: [1, 0], exercises };
}
/** Otevře hru kvízu v aplikaci (poslouchá App) */
const openQuizInApp = (code: string) => window.dispatchEvent(new CustomEvent('srma-open-quiz', { detail: code }));
interface SchoolStudent { id: number; name: string; xp: number; streak: number; last: string; lessons: number; taskDone: boolean; quizDone?: boolean; grade?: string; stars?: number; topics?: Record<string, number>; weeks?: { lessons: number; xp?: number; stars?: number }[] }
/** Dětská třída (kurz „en-deti“): žáci jsou dětské profily, učitel zadává téma místo lekce */
const isKidsClass = (course: string) => course.endsWith('-deti');
const classCourse = (course: string) => (isKidsClass(course) ? { ...(COURSES[course.replace('-deti', '')] || COURSES.de), name: 'Angličtina pro malé' } : COURSES[course] || COURSES.de);

/** Adresa webu pro odkazy a pozvánky: na testovací subdoméně ta aktuální, jinak ostrý web */
const siteUrl = () => (location.hostname.startsWith('test.') ? location.origin : 'https://www.srma.cz');
const zakuCz = (n: number) => `${n} ${n === 1 ? 'žák' : n >= 2 && n <= 4 ? 'žáci' : 'žáků'}`;
const WEEK_HEADS = ['před 3 týdny', 'před 2 týdny', 'minulý týden', 'tento týden'];
const lessonsCz = (n: number) => `${n} ${n === 1 ? 'lekce' : n >= 2 && n <= 4 ? 'lekce' : 'lekcí'}`;
const weekHeads = (rows: SchoolStudent[]) => (rows.some((s) => s.weeks) ? WEEK_HEADS.map((h) => <th key={h} className="py-1 pr-2 whitespace-nowrap">{h}</th>) : null);
const weekCells = (s: SchoolStudent, kids: boolean) =>
  s.weeks ? s.weeks.map((w, i) => (
    <td key={i} className="py-1.5 pr-2 whitespace-nowrap">
      {w.lessons > 0 || (kids ? w.stars : w.xp) ? (<>{lessonsCz(w.lessons)}<div className="text-[10px] text-slate-500 dark:text-slate-400">{kids ? `${w.stars || 0} ⭐` : `${w.xp || 0} XP`}</div></>) : '–'}
    </td>
  )) : null;
const weekNote = new Date() < new Date('2026-12-23') ? <p className="text-[10px] font-bold text-slate-500">Týdny se počítají od 25. 11. 2026.</p> : null;

/** Výsledky třídy jako tabulka pro Excel (CSV se středníky a BOM, aby Excel v češtině správně otevřel diakritiku) */
function classResultsCsv(c: { name: string; course: string; task?: { title: string } | null; quiz?: { title: string } | null }, students: SchoolStudent[]): string {
  const kids = isKidsClass(c.course);
  const weeks = students.some((s) => s.weeks) ? WEEK_HEADS : [];
  const head = kids
    ? ['Přezdívka', 'Ročník', 'Hvězdičky', ...weeks.map((w) => `Lekce ${w}`), ...KID_ASSIGNABLE_TOPICS.map((t) => t.title), 'Kvíz']
    : ['Žák', 'XP', 'Série', 'Lekcí', 'Naposledy', ...weeks.flatMap((w) => [`Lekce ${w}`, `XP ${w}`]), 'Úkol', 'Kvíz'];
  const done = (has: unknown, ok?: boolean) => (has ? (ok ? 'splněno' : 'ne') : '');
  const rows = students.map((s) =>
    kids
      ? [s.name, s.grade || '', s.stars || 0, ...weeks.map((_, i) => (s.weeks && s.weeks[i] ? s.weeks[i].lessons : '')), ...KID_ASSIGNABLE_TOPICS.map((t) => `${(s.topics && s.topics[t.id]) || 0}/3`), done(c.quiz, s.quizDone)]
      : [s.name, s.xp, s.streak, s.lessons, formatCzDate(s.last), ...weeks.flatMap((_, i): (string | number)[] => (s.weeks && s.weeks[i] ? [s.weeks[i].lessons, s.weeks[i].xp || 0] : ['', ''])), done(c.task, s.taskDone), done(c.quiz, s.quizDone)]
  );
  // buňka začínající = + - @ by se v Excelu spustila jako vzorec (přezdívku volí žák)
  const cell = (v: unknown) => {
    const t = String(v);
    return '"' + (/^[=+\-@]/.test(t) ? "'" + t : t).replace(/"/g, '""') + '"';
  };
  return '\uFEFF' + [head, ...rows].map((r) => r.map(cell).join(';')).join('\r\n') + '\r\n';
}

function downloadClassResults(c: { name: string; course: string; task?: { title: string } | null; quiz?: { title: string } | null }, students: SchoolStudent[]) {
  const url = URL.createObjectURL(new Blob([classResultsCsv(c, students)], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `vysledky-${c.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'trida'}-${isoToday()}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const formatCzDate = (iso: string | null | undefined) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return y && m && d ? `${d}. ${m}. ${y}` : iso;
};

/** 📌 Úkol od učitele z Učiva ze školy (task „ucivo-<téma>“): klik zapne režim a otevře téma */
function SchoolTaskCard({ cls, currentUser, wide }: { cls: SchoolClass; currentUser: UserAccount; wide?: boolean }) {
  const schoolId = cls.task!.lessonId.slice(6);
  const topic =
    cls.course === ACTIVE_COURSE ? schoolTopicsFor({ isAdmin: normalizeRole(currentUser.role) === 'Admin', host: window.location.hostname }).find((t) => t.id === schoolId) : undefined;
  const p = schoolProgress(currentUser, schoolId);
  const done = !!topic && (p.t === 1 || [1, 2, 3].every((n) => p.l.includes(n)));
  return (
    <div data-ucivo-task={schoolId} className={`${wide ? 'w-full max-w-3xl mx-auto mb-4 ' : ''}bg-white dark:bg-slate-900 rounded-3xl border-2 border-amber-300 dark:border-amber-800 p-4 space-y-2`} aria-label="Úkol od učitele">
      <p className="text-xs font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">📌 Úkol od učitele – {cls.name}</p>
      <p className="font-black text-slate-800 dark:text-white">{topic?.title || cls.task!.title || 'Téma od učitele'}</p>
      {cls.task!.due && <p className="text-xs font-extrabold text-slate-500 dark:text-slate-400">Termín: {formatCzDate(cls.task!.due)}</p>}
      {done ? (
        <p className="text-sm font-black text-emerald-700 dark:text-emerald-300">✅ Splněno</p>
      ) : topic ? (
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('srma-open-ucivo', { detail: schoolId }))}
          className="w-full px-4 py-3 rounded-2xl border-b-4 font-black text-sm bg-amber-400 hover:bg-amber-300 text-slate-900 border-amber-600 cursor-pointer"
        >
          Otevřít téma
        </button>
      ) : (
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
          {cls.course === ACTIVE_COURSE ? 'Tohle téma teď není k dispozici.' : `Úkol je z ${(COURSES[cls.course] || COURSES.de).gen} – přepni si nahoře jazyk.`}
        </p>
      )}
    </div>
  );
}

/** Úkol od učitele na Cestě (jen pro žáka ve třídě) */
function ClassTaskCard({ currentUser, onStartLesson, schoolOnly }: { currentUser: UserAccount; onStartLesson: (lessonId: string, custom?: LessonNode) => void; schoolOnly?: boolean }) {
  const [cls, setCls] = useState<SchoolClass | null>(null);
  useEffect(() => {
    if (normalizeRole(currentUser.role) === 'Host') return;
    srmaApi<{ member: SchoolClass | null }>(`classes.php?action=overview&course=${ACTIVE_COURSE}`)
      .then((d) => setCls(d.member || null))
      .catch(() => undefined);
  }, [currentUser.id]);
  if (!cls || (!cls.task && !cls.quiz)) return null;
  // Učivo ze školy: úkol „ucivo-<téma>“ (v režimu se ukazuje jen ten)
  const schoolId = cls.task?.lessonId.startsWith('ucivo-') ? cls.task.lessonId.slice(6) : '';
  const schoolCard = schoolId ? <SchoolTaskCard cls={cls} currentUser={currentUser} wide={schoolOnly} /> : null;
  if (schoolOnly) return schoolCard;
  const quizCard = cls.quiz ? (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-violet-200 dark:border-violet-800 p-4 space-y-2" aria-label="Kvíz od učitele">
      <p className="text-xs font-black uppercase tracking-wider text-violet-700 dark:text-violet-300">🎮 Kvíz – {cls.name}</p>
      <p className="font-black text-slate-800 dark:text-white">{cls.quiz.title || 'Kvíz od učitele'}</p>
      <button
        type="button"
        onClick={() => openQuizInApp(cls.quiz!.code)}
        className="w-full px-4 py-3 rounded-2xl border-b-4 font-black text-sm bg-violet-600 hover:bg-violet-500 text-white border-violet-800 cursor-pointer"
      >
        Hrát kvíz ▶
      </button>
    </div>
  ) : null;
  if (!cls.task) return quizCard;
  if (schoolCard) return <>{quizCard}{schoolCard}</>;
  const isCustom = cls.task.lessonId.startsWith('tc-') && !!cls.custom?.length;
  const lesson =
    cls.course !== ACTIVE_COURSE
      ? undefined
      : isCustom
      ? buildCustomLesson(cls.task.lessonId, cls.task.title || 'Vlastní věty', cls.custom!)
      : LESSONS_DATA.find((l) => l.id === cls.task!.lessonId);
  const done = currentUser.completedLessons.includes(cls.task.lessonId);
  return (
    <>
    {quizCard}
    <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-sky-200 dark:border-sky-800 p-4 space-y-2" aria-label="Úkol od učitele">
      <p className="text-xs font-black uppercase tracking-wider text-sky-700 dark:text-sky-300">📚 Úkol – {cls.name}</p>
      <p className="font-black text-slate-800 dark:text-white">{cls.task.title || lesson?.title || 'Lekce od učitele'}</p>
      {cls.task.due && <p className="text-xs font-extrabold text-slate-500 dark:text-slate-400">Termín: {formatCzDate(cls.task.due)}</p>}
      {done ? (
        <p className="text-sm font-black text-emerald-700 dark:text-emerald-300">✅ Splněno</p>
      ) : lesson ? (
        <button
          type="button"
          onClick={() => onStartLesson(lesson.id, isCustom ? lesson : undefined)}
          className="w-full px-4 py-3 rounded-2xl border-b-4 font-black text-sm bg-sky-600 hover:bg-sky-500 text-white border-sky-800 cursor-pointer"
        >
          Spustit lekci
        </button>
      ) : (
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
          Úkol je z {(COURSES[cls.course] || COURSES.de).gen} – přepni si nahoře jazyk.
        </p>
      )}
    </div>
    </>
  );
}

/** Záložka Komunita → Třída */
function ClassPanel({ currentUser }: { currentUser: UserAccount }) {
  const [owned, setOwned] = useState<SchoolClass[] | null>(null);
  const [member, setMember] = useState<SchoolClass | null>(null);
  // třídy žáka v jiných jazycích (jedna třída na jazyk)
  const [others, setOthers] = useState<{ name: string; course: string }[]>([]);
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState('');
  const [newCourse, setNewCourse] = useState(ACTIVE_COURSE);
  const [topicPick, setTopicPick] = useState('');
  const [code, setCode] = useState('');
  const [agree, setAgree] = useState(false);
  const [openId, setOpenId] = useState<number | null>(null);
  const [students, setStudents] = useState<SchoolStudent[] | null>(null);
  const [taskLesson, setTaskLesson] = useState('');
  const [taskDue, setTaskDue] = useState('');
  const [quizGames, setQuizGames] = useState<{ code: string; title: string; course: string }[] | null>(null);
  const [quizPick, setQuizPick] = useState('');
  const [customText, setCustomText] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [customDue, setCustomDue] = useState('');

  const card = 'bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3';
  const input = 'w-full px-3 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-white';
  const btn = 'px-4 py-2.5 rounded-2xl font-black text-sm cursor-pointer border-b-4 disabled:opacity-50';
  const btnGreen = `${btn} bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700`;
  const btnGrey = `${btn} bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700`;
  const btnRed = `${btn} bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800`;

  const load = () =>
    srmaApi<{ owned: SchoolClass[]; member: SchoolClass | null; others?: { name: string; course: string }[] }>(`classes.php?action=overview&course=${ACTIVE_COURSE}`)
      .then((d) => {
        setOwned(d.owned || []);
        setMember(d.member || null);
        setOthers(d.others || []);
        setErr('');
      })
      .catch((e) => setErr(e instanceof Error ? e.message : 'Třídy se nepodařilo načíst.'));
  const loadStudents = (id: number) =>
    srmaApi<{ students: SchoolStudent[]; class: SchoolClass }>(`classes.php?action=students&id=${id}`)
      .then((d) => {
        setStudents(d.students || []);
        setTaskLesson(d.class.task?.lessonId || '');
        setTaskDue(d.class.task?.due || '');
        setTopicPick(d.class.topic || '');
        setQuizPick(d.class.quiz?.code || '');
        // vlastní věty: v poli zůstanou ty naposledy zadané
        const custom = d.class.task?.lessonId.startsWith('tc-') ? d.class.custom || [] : [];
        setCustomText(custom.map((x) => `${x.cz} = ${x.target}`).join('\n'));
        setCustomTitle(custom.length ? d.class.task?.title || '' : '');
        setCustomDue(custom.length ? d.class.task?.due || '' : '');
      })
      .catch((e) => setMsg(e instanceof Error ? e.message : 'Žáky se nepodařilo načíst.'));
  useEffect(() => {
    if (normalizeRole(currentUser.role) !== 'Host') load();
    if (canTeach(currentUser))
      srmaApi<{ games: { code: string; title: string; mode: string; status: string; course: string }[] }>('quiz.php?action=mine')
        .then((d) => setQuizGames((d.games || []).filter((g) => g.mode === 'self' && g.status !== 'done').map((g) => ({ code: g.code, title: g.title, course: g.course }))))
        .catch(() => setQuizGames([]));
  }, []);

  const act = async (action: string, body: Record<string, unknown>, okMsg: string, confirmText = '') => {
    if (confirmText && !(await srmaConfirm(confirmText))) return false;
    setBusy(true);
    setMsg('');
    try {
      await srmaApi(`classes.php?action=${action}`, body);
      if (okMsg) setMsg(okMsg);
      await load();
      return true;
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Akce se nepovedla.');
      return false;
    } finally {
      setBusy(false);
    }
  };

  if (normalizeRole(currentUser.role) === 'Host') {
    return <div className={card}><p className="text-sm font-bold text-slate-600 dark:text-slate-300">Třídy jsou jen pro přihlášené. Založ si účet zdarma.</p></div>;
  }
  if (err) return <div className={card}><p className="text-sm font-bold text-rose-600">{err}</p></div>;
  if (!owned) return <div className={card}><p className="text-sm font-bold text-slate-500">Načítám…</p></div>;

  const open = owned.find((c) => c.id === openId) || null;
  const lessonsForOpen = open && open.course === ACTIVE_COURSE ? LESSONS_DATA : [];
  const schoolTopicsForOpen = lessonsForOpen.length ? schoolTopicsFor({ isAdmin: normalizeRole(currentUser.role) === 'Admin', host: window.location.hostname }) : [];

  return (
    <div className="space-y-4">
      {msg && (
        <div className="px-4 py-3 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border-2 border-sky-200 dark:border-sky-800 text-sm font-bold text-sky-700 dark:text-sky-200">{msg}</div>
      )}

      {/* Žák (v ukázce pro učitele se nezobrazuje) */}
      {CLASS_DEMO ? null : member ? (
        <div className={card}>
          <p className="font-black text-slate-800 dark:text-white">🏫 Jsi ve třídě „{member.name}“</p>
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Učitel(ka): <strong>{member.teacher}</strong> • {classCourse(member.course).name.toLowerCase()} • {zakuCz(member.students)}
          </p>
          {member.task?.lessonId.startsWith('ucivo-') ? (
            <SchoolTaskCard cls={member} currentUser={currentUser} />
          ) : member.task ? (
            <p className="text-sm font-bold text-sky-700 dark:text-sky-300">
              📚 Úkol: {member.task.title}{member.task.due ? ` (do ${formatCzDate(member.task.due)})` : ''}
            </p>
          ) : (
            !member.quiz && <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Zatím žádný úkol.</p>
          )}
          {member.quiz && (
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-bold text-violet-700 dark:text-violet-300">🎮 Kvíz: {member.quiz.title}</p>
              <button type="button" onClick={() => openQuizInApp(member.quiz!.code)} className={`${btn} bg-violet-600 hover:bg-violet-500 text-white border-violet-800`}>
                Hrát ▶
              </button>
            </div>
          )}
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Učitel vidí tvoje XP, sérii, počet lekcí a kdy ses naposledy učil(a) – jen v jazyce třídy.</p>
          <button type="button" disabled={busy} onClick={() => act('leave', { classId: member.id }, 'Opustil(a) jsi třídu.', 'Opravdu opustit třídu? Učitel pak tvůj postup neuvidí.')} className={btnRed}>
            Opustit třídu
          </button>
        </div>
      ) : (
        <div className={card}>
          <p className="font-black text-slate-800 dark:text-white">🎒 Přidat se do třídy</p>
          <input className={input} placeholder="Kód od učitele, např. K7PQ2M" maxLength={8} value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} />
          <label className="flex items-start gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 w-4 h-4 accent-emerald-500 shrink-0" />
            <span>Souhlasím, že učitel této třídy uvidí moji přezdívku, XP, sérii, počet dokončených lekcí a poslední den učení v jazyce třídy. Ze třídy můžu kdykoli odejít.</span>
          </label>
          <button
            type="button"
            disabled={busy || code.trim().length < 6 || !agree}
            onClick={() => act('join', { code }, 'Jsi ve třídě! Úkoly od učitele uvidíš na Cestě v jazyce třídy.').then((ok) => ok && setCode(''))}
            className={btnGreen}
          >
            Přidat se
          </button>
        </div>
      )}
      {!CLASS_DEMO && others.length > 0 && (
        <p data-class-others className="px-1 text-xs font-bold text-slate-500 dark:text-slate-400">
          Jsi také ve třídě {others.map((o) => `„${o.name}“ (${classCourse(o.course).name.toLowerCase()})`).join(', ')}. Uvidíš ji, když si nahoře přepneš jazyk.
        </p>
      )}

      {/* Učitel */}
      <div className={card}>
        <p className="font-black text-slate-800 dark:text-white">👩‍🏫 Moje třídy</p>
        {owned.length === 0 && (
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Založ třídu a dej žákům kód – uvidíš jejich postup.
          </p>
        )}
        {owned.length > 0 && (
          <ul className="space-y-2">
            {owned.map((c) => (
              <li key={c.id} className="p-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-black text-slate-800 dark:text-white truncate">{c.name}</div>
                    <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {classCourse(c.course).flag} {classCourse(c.course).name.toLowerCase()} • {zakuCz(c.students)} • kód <strong className="tracking-widest">{c.code}</strong>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        if (openId === c.id) {
                          setOpenId(null);
                          return;
                        }
                        setOpenId(c.id);
                        setStudents(null);
                        loadStudents(c.id);
                      }}
                      className={btnGrey}
                    >
                      {openId === c.id ? 'Zavřít' : 'Žáci a úkol'}
                    </button>
                    {!isKidsClass(c.course) && (
                    <button
                      type="button"
                      onClick={() => {
                        const text = `Přidej se do naší třídy „${c.name}“ v SrmaLingua: na ${siteUrl().replace('https://', '')} se přihlas, otevři Komunita → Třída a zadej kód ${c.code}.`;
                        navigator.clipboard?.writeText(text).then(() => setMsg('Pozvánka pro žáky je zkopírovaná.')).catch(() => setMsg(text));
                      }}
                      className={btnGrey}
                    >
                      Kopírovat pozvánku
                    </button>
                    )}
                  </div>
                </div>

                {openId === c.id && (
                  <div className="space-y-3 pt-1">
                    {isKidsClass(c.course) && (
                      <div className="space-y-2">
                        <p className="text-sm font-black text-slate-700 dark:text-slate-200">⭐ Téma pro třídu</p>
                        <select className={input} value={topicPick} onChange={(e) => setTopicPick(e.target.value)} aria-label="Téma pro třídu">
                          <option value="">— bez tématu —</option>
                          {KID_ASSIGNABLE_TOPICS.map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.title}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => act('assign_topic', { classId: c.id, topicId: topicPick }, topicPick ? 'Téma uloženo. Děti ho uvidí na domovské obrazovce.' : 'Téma zrušeno.').then(() => loadStudents(c.id))}
                          className={btnGreen}
                        >
                          Uložit téma
                        </button>
                        <a href={`?pracovni-listy=${topicPick}`} data-ws-link="" className="ml-3 text-sm font-black text-emerald-600 dark:text-emerald-400 underline">
                          🖨 Pracovní list k tématu
                        </a>
                      </div>
                    )}
                    {!isKidsClass(c.course) && (
                    <div className="space-y-2">
                      <p className="text-sm font-black text-slate-700 dark:text-slate-200">📚 Úkol pro třídu</p>
                      <a href="?pracovni-listy=starsi" data-ws-link="" className="inline-block text-sm font-black text-emerald-600 dark:text-emerald-400 underline">
                        🖨 Pracovní listy k vytištění (i Trénink k maturitě B1)
                      </a>
                      {lessonsForOpen.length === 0 ? (
                        <p className="text-xs font-bold text-slate-500">Pro zadání úkolu si {CLASS_DEMO ? 'přepněte' : 'přepni'} jazyk na {(COURSES[c.course] || COURSES.de).acc}.</p>
                      ) : (
                        <>
                          <select className={input} value={taskLesson} onChange={(e) => setTaskLesson(e.target.value)} aria-label="Lekce úkolu">
                            <option value="">— bez úkolu —</option>
                            {schoolTopicsForOpen.length > 0 && (
                              <optgroup label="🎒 Učivo ze školy (téma)">
                                {schoolTopicsForOpen.map((t) => (
                                  <option key={t.id} value={`ucivo-${t.id}`}>
                                    {t.title} · obvykle {t.grade}
                                  </option>
                                ))}
                              </optgroup>
                            )}
                            <optgroup label="Lekce kurzu">
                              {lessonsForOpen.map((l) => (
                                <option key={l.id} value={l.id}>
                                  {l.level} · {l.title}
                                </option>
                              ))}
                            </optgroup>
                          </select>
                          <label className="block text-xs font-extrabold text-slate-600 dark:text-slate-300">
                            Termín (nepovinný)
                            <input type="date" className={input} value={taskDue} onChange={(e) => setTaskDue(e.target.value)} />
                          </label>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              act(
                                'assign',
                                { classId: c.id, lessonId: taskLesson, due: taskDue, title: lessonsForOpen.find((l) => l.id === taskLesson)?.title || schoolTopicsForOpen.find((t) => `ucivo-${t.id}` === taskLesson)?.title || '' },
                                !taskLesson ? 'Úkol zrušen.' : taskLesson.startsWith('ucivo-') ? 'Úkol uložen. Žáci ho uvidí ve své třídě a v Učivu ze školy.' : 'Úkol uložen. Žáci ho uvidí na Cestě.'
                              ).then(() => loadStudents(c.id))
                            }
                            className={btnGreen}
                          >
                            Uložit úkol
                          </button>
                        </>
                      )}
                    </div>
                    )}

                    {canTeach(currentUser) && (
                      <div className="space-y-2">
                        <p className="text-sm font-black text-slate-700 dark:text-slate-200">🎮 Kvíz pro třídu</p>
                        {c.quiz && c.quiz.open === false && <p className="text-xs font-bold text-amber-700 dark:text-amber-300">Zadaný kvíz už je uzavřený – žáci ho nevidí.</p>}
                        {(quizGames || []).filter((g) => g.course === c.course).length === 0 && !c.quiz ? (
                          <p className="text-xs font-bold text-slate-500">{isKidsClass(c.course) ? 'Nejdřív v Učitelském profilu '+(CLASS_DEMO?'spusťte':'spusť')+' kvíz pro malé „na doma“, pak ho tu '+(CLASS_DEMO?'zadáte':'zadáš')+'.' : 'Nejdřív v Učitelském profilu '+(CLASS_DEMO?'spusťte':'spusť')+' kvíz „na doma“ ve stejném jazyce jako třída, pak ho tu '+(CLASS_DEMO?'zadáte':'zadáš')+'.'}</p>
                        ) : (
                          <>
                            <select className={input} value={quizPick} onChange={(e) => setQuizPick(e.target.value)} aria-label="Kvíz pro třídu">
                              <option value="">— bez kvízu —</option>
                              {c.quiz && !(quizGames || []).some((g) => g.code === c.quiz!.code && g.course === c.course) && <option value={c.quiz.code}>{c.quiz.title} ({c.quiz.code})</option>}
                              {(quizGames || []).filter((g) => g.course === c.course).map((g) => (
                                <option key={g.code} value={g.code}>
                                  {g.title} ({g.code})
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() =>
                                act('assign_quiz', { classId: c.id, code: quizPick }, quizPick ? 'Kvíz zadán. Žáci ho uvidí na Cestě a ve třídě.' : 'Kvíz zrušen.').then(() => loadStudents(c.id))
                              }
                              className={btnGreen}
                            >
                              Uložit kvíz
                            </button>
                          </>
                        )}
                      </div>
                    )}

                    {canTeach(currentUser) && !isKidsClass(c.course) && (
                      <div className="space-y-2" data-custom-sentences="">
                        <p className="text-sm font-black text-slate-700 dark:text-slate-200">✏️ Vlastní věty jako úkol</p>
                        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          Každou větu na nový řádek: česky = {classCourse(c.course).adv}. Žáci ji pak skládají z kartiček jako v lekci. Nejvýš 15 vět, každá 2 až 12 slov.
                        </p>
                        <textarea
                          className={input}
                          rows={5}
                          value={customText}
                          onChange={(e) => setCustomText(e.target.value)}
                          placeholder={c.course === 'en' ? 'Ráno piju kávu. = I drink coffee in the morning.' : c.course === 'es' ? 'Ráno piju kávu. = Bebo café por la mañana.' : 'Ráno piju kávu. = Ich trinke morgens Kaffee.'}
                          aria-label="Vlastní věty"
                        />
                        <div className="grid sm:grid-cols-2 gap-2">
                          <input className={input} value={customTitle} onChange={(e) => setCustomTitle(e.target.value)} placeholder="Název úkolu (např. Lekce 5 – nákupy)" aria-label="Název úkolu" maxLength={120} />
                          <input className={input} type="date" value={customDue} onChange={(e) => setCustomDue(e.target.value)} aria-label="Termín vlastních vět" />
                        </div>
                        <button
                          type="button"
                          disabled={busy || !customText.trim()}
                          onClick={() => {
                            const lines = customText.split('\n').map((l) => l.trim()).filter(Boolean);
                            const bad = lines.findIndex((l) => !/=/.test(l));
                            if (bad >= 0) {
                              setMsg(`Řádek ${bad + 1}: chybí rovnítko mezi českou a cizojazyčnou větou.`);
                              return;
                            }
                            const sentences = lines.map((l) => {
                              const i = l.indexOf('=');
                              return { cz: l.slice(0, i).trim(), target: l.slice(i + 1).trim() };
                            });
                            act('assign_custom', { classId: c.id, sentences, title: customTitle, due: customDue }, 'Věty zadány jako úkol. Žáci je uvidí na Cestě a předchozí úkol se nahradil.').then((ok) => ok && loadStudents(c.id));
                          }}
                          className={btnGreen}
                        >
                          Zadat věty jako úkol
                        </button>
                      </div>
                    )}

                    {students === null ? (
                      <p className="text-sm font-bold text-slate-500">Načítám žáky…</p>
                    ) : students.length === 0 ? (
                      <p className="text-sm font-bold text-slate-500">{isKidsClass(c.course) ? 'Zatím tu nikdo není.' : `Zatím tu nikdo není. ${CLASS_DEMO ? 'Pošlete' : 'Pošli'} žákům pozvánku s kódem.`}</p>
                    ) : isKidsClass(c.course) ? (
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs font-bold text-slate-700 dark:text-slate-200">
                          <thead>
                            <tr className="text-left text-slate-500 dark:text-slate-400">
                              <th className="py-1 pr-2">Přezdívka</th>
                              <th className="py-1 pr-2">Ročník</th>
                              <th className="py-1 pr-2">Hvězdičky</th>
                              {weekHeads(students)}
                              {KID_ASSIGNABLE_TOPICS.map((t) => (
                                <th key={t.id} className="py-1 pr-2">{t.title}</th>
                              ))}
                              <th className="py-1 pr-2">Kvíz</th>
                              <th className="py-1" />
                            </tr>
                          </thead>
                          <tbody>
                            {students.map((s) => (
                              <tr key={s.id} data-kid-student className="border-t border-slate-100 dark:border-slate-800">
                                <td className="py-1.5 pr-2">{s.name}</td>
                                <td className="py-1.5 pr-2 whitespace-nowrap">{s.grade || '–'}</td>
                                <td className="py-1.5 pr-2">⭐ {s.stars || 0}</td>
                                {weekCells(s, true)}
                                {KID_ASSIGNABLE_TOPICS.map((t) => (
                                  <td key={t.id} className="py-1.5 pr-2">{(s.topics && s.topics[t.id]) || 0}/3</td>
                                ))}
                                <td className="py-1.5 pr-2">{c.quiz ? (s.quizDone ? '✅' : '⏳') : '–'}</td>
                                <td className="py-1.5 text-right">
                                  <button
                                    type="button"
                                    aria-label={`Odebrat ${s.name} ze třídy`}
                                    disabled={busy}
                                    onClick={() => act('kick', { classId: c.id, userId: s.id }, `${s.name} odebrán(a).`, `Odebrat ${s.name} ze třídy?`).then(() => loadStudents(c.id))}
                                    className="px-2 py-1 rounded-lg text-rose-600 dark:text-rose-300 cursor-pointer"
                                  >
                                    ✕
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs font-bold text-slate-700 dark:text-slate-200">
                          <thead>
                            <tr className="text-left text-slate-500 dark:text-slate-400">
                              <th className="py-1 pr-2">Žák</th>
                              <th className="py-1 pr-2">XP</th>
                              <th className="py-1 pr-2">Série</th>
                              <th className="py-1 pr-2">Lekcí</th>
                              <th className="py-1 pr-2">Naposledy</th>
                              {weekHeads(students)}
                              <th className="py-1 pr-2">Úkol</th>
                              <th className="py-1 pr-2">Kvíz</th>
                              <th className="py-1" />
                            </tr>
                          </thead>
                          <tbody>
                            {students.map((s) => (
                              <tr key={s.id} className="border-t border-slate-100 dark:border-slate-800">
                                <td className="py-1.5 pr-2">{s.name}</td>
                                <td className="py-1.5 pr-2">{s.xp}</td>
                                <td className="py-1.5 pr-2">{s.streak > 0 ? `🔥 ${s.streak}` : '–'}</td>
                                <td className="py-1.5 pr-2">{s.lessons}</td>
                                <td className="py-1.5 pr-2 whitespace-nowrap">{formatCzDate(s.last) || '–'}</td>
                                {weekCells(s, false)}
                                <td className="py-1.5 pr-2">{c.task ? (s.taskDone ? '✅' : '⏳') : '–'}</td>
                                <td className="py-1.5 pr-2">{c.quiz ? (s.quizDone ? '✅' : '⏳') : '–'}</td>
                                <td className="py-1.5 text-right">
                                  <button
                                    type="button"
                                    aria-label={`Odebrat ${s.name} ze třídy`}
                                    disabled={busy}
                                    onClick={() => act('kick', { classId: c.id, userId: s.id }, `${s.name} odebrán(a).`, `Odebrat ${s.name} ze třídy?`).then(() => loadStudents(c.id))}
                                    className="px-2 py-1 rounded-lg text-rose-600 dark:text-rose-300 cursor-pointer"
                                  >
                                    ✕
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {students && students.length > 0 && <p className="sm:hidden text-[10px] font-bold text-slate-500">Tabulku posuneš prstem do strany →</p>}
                    {students && students.some((s) => s.weeks) && weekNote}
                    {students && students.length > 0 && (
                      <button
                        type="button"
                        data-class-export=""
                        onClick={() => downloadClassResults(c, students)}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-black text-xs cursor-pointer"
                      >
                        📥 Stáhnout výsledky třídy (tabulka pro Excel)
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => act('delete', { classId: c.id }, 'Třída smazána.', `Smazat třídu „${c.name}“? Žáci v ní přestanou být, jejich postup zůstane.`).then(() => setOpenId(null))}
                      className={btnRed}
                    >
                      Smazat třídu
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
        {currentUser.role === 'Učitel' || currentUser.role === 'Admin' ? (
        <>
        <div className="flex flex-col sm:flex-row gap-2">
          <input className={input} placeholder="Název třídy, např. 8.A němčina" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
          <select className={input} value={newCourse} onChange={(e) => setNewCourse(e.target.value)} aria-label="Jazyk třídy">
            <option value={ACTIVE_COURSE}>{LNG.name}</option>
            <option value="en-deti">Angličtina pro malé</option>
          </select>
          <button
            type="button"
            disabled={busy || name.trim().length < 2}
            onClick={() => act('create', { name, course: newCourse }, `Třída založena (${classCourse(newCourse).name.toLowerCase()}). Pošli žákům kód.`).then((ok) => ok && setName(''))}
            className={btnGreen}
          >
            Založit
          </button>
        </div>
        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Třída se zakládá pro jazyk, který {CLASS_DEMO ? 'máte' : 'máš'} právě zapnutý ({LNG.name.toLowerCase()}), nebo jako „Angličtina pro malé“ pro děti s dětským profilem.</p>
        </>
        ) : (
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
            🎓 Založit třídu může jen ověřený učitelský účet – učitel pak vidí přezdívky a pokrok žáků. Jsi učitel(ka)? Požádej o učitelský účet v Profilu.
          </p>
        )}
      </div>
    </div>
  );
}
