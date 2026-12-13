
// Série dní: pokračuje, když se učíte i den po dni; jinak začíná znovu od 1
const dayBefore = (iso: string) => new Date(Date.parse(iso + 'T00:00:00Z') - 86400000).toISOString().slice(0, 10);
// Zmrazení série: každé pokryje jeden vynechaný den (kupuje se za XP v Profilu)
const STREAK_FREEZE_MAX = 2;
const STREAK_FREEZE_PRICE = 50;
const daysSince = (iso: string, todayStr: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(iso || '') ? Math.round((Date.parse(todayStr + 'T00:00:00Z') - Date.parse(iso + 'T00:00:00Z')) / 86400000) : 9999;
function streakUpdate(u: UserAccount, todayStr: string): { streak: number; streakFreezes: number } {
  const freezes = u.streakFreezes || 0;
  const missed = daysSince(u.lastLessonDate, todayStr) - 1;
  if (missed < 0) return { streak: Math.max(u.streak, 1), streakFreezes: freezes };
  if (missed === 0) return { streak: u.streak + 1, streakFreezes: freezes };
  if (missed <= freezes && u.streak > 0) return { streak: u.streak + 1, streakFreezes: freezes - missed };
  return { streak: 1, streakFreezes: freezes };
}
function effectiveStreak(u: UserAccount): number {
  const missed = daysSince(u.lastLessonDate, isoToday()) - 1;
  return missed <= (u.streakFreezes || 0) ? u.streak : 0;
}

function sanitizeKids(raw: any): KidProgress | undefined {
  if (!raw || typeof raw !== 'object' || typeof raw.course !== 'string') return undefined;
  const topics: KidProgress['topics'] = {};
  Object.entries(raw.topics && typeof raw.topics === 'object' ? raw.topics : {}).forEach(([id, t]: [string, any]) => {
    if (t && Number.isFinite(t.lessons) && Number.isFinite(t.stars)) topics[id] = { lessons: Math.max(0, Math.floor(t.lessons)), stars: Math.max(0, Math.floor(t.stars)) };
  });
  return {
    course: raw.course.slice(0, 5),
    topics,
    stickers: Array.isArray(raw.stickers) ? raw.stickers.filter((x: unknown) => typeof x === 'string').slice(0, 200) : [],
    stars: Math.max(0, Math.floor(Number(raw.stars) || 0)),
    ...(Array.isArray(raw.quizzes) ? { quizzes: raw.quizzes.filter((x: unknown) => Number.isInteger(x) && (x as number) > 0).slice(-30) } : {}),
    ...(raw.review && typeof raw.review === 'object' && !Array.isArray(raw.review)
      ? { review: Object.fromEntries(Object.entries(raw.review).filter(([k, n]) => k.includes('|') && (n === 1 || n === 2)).slice(-30)) as Record<string, number> }
      : {}),
    ...(sanitizeAdvent(raw.advent) ? { advent: sanitizeAdvent(raw.advent) } : {})
  };
}

function hydrateUserAccount(raw: Partial<UserAccount> | null | undefined): UserAccount {
  const srcRaw: any = raw && typeof raw === 'object' ? raw : {};
  // Postup po jazycích: starší účty mají vše nahoře = němčina
  const courses: Record<string, any> =
    srcRaw.courses && typeof srcRaw.courses === 'object' ? { ...srcRaw.courses } : {};
  if (!srcRaw.courses && (srcRaw.xp !== undefined || srcRaw.completedLessons !== undefined)) {
    const de: Record<string, unknown> = { xp: typeof srcRaw.xp === 'number' ? srcRaw.xp : 0 };
    COURSE_FIELDS.forEach((k) => {
      if (srcRaw[k] !== undefined) de[k] = srcRaw[k];
    });
    courses.de = de;
  }
  const activeCourse: any = courses[ACTIVE_COURSE] || { xp: 0 };
  const safeRaw: any = { ...srcRaw };
  if (srcRaw.courses || ACTIVE_COURSE !== 'de') {
    COURSE_FIELDS.forEach((k) => {
      safeRaw[k] = activeCourse[k];
    });
  }
  const todayStr = isoToday();
  const role = normalizeRole(safeRaw.role);
  const isToday = safeRaw.lastLessonDate === todayStr;
  const rawEmail = (safeRaw.email || '').trim();
  const sanitizedEmail =
    rawEmail && rawEmail.includes('@')
      ? rawEmail
      : safeRaw.id === 'admin-account' ||
        (safeRaw.username || '').toLowerCase() === 'admin'
      ? 'admin@srmalingua.cz'
      : `${(safeRaw.username || 'student')
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '') || 'student'}@srmalingua.cz`;
  return {
    id: safeRaw.id || `user-${Date.now()}`,
    username: safeRaw.username || 'Student',
    email: sanitizedEmail,
    password: safeRaw.password || '',
    role,
    xp: typeof safeRaw.xp === 'number' && !isNaN(safeRaw.xp) ? safeRaw.xp : 0,
    streak:
      typeof safeRaw.streak === 'number' && !isNaN(safeRaw.streak)
        ? safeRaw.streak
        : 0,
    completedLessons: Array.isArray(safeRaw.completedLessons)
      ? safeRaw.completedLessons
      : [],
    unlockedAll:
      Boolean(safeRaw.unlockedAll) || ROLE_CONFIG[role].allLessonsUnlocked,
    masteredWordIds: Array.isArray(safeRaw.masteredWordIds)
      ? safeRaw.masteredWordIds
      : [],
    practicingWordIds: Array.isArray(safeRaw.practicingWordIds)
      ? safeRaw.practicingWordIds
      : [],
    mistakeExerciseIds: Array.isArray(safeRaw.mistakeExerciseIds)
      ? safeRaw.mistakeExerciseIds
      : [],
    mistakeWords: Array.isArray(safeRaw.mistakeWords)
      ? safeRaw.mistakeWords
      : [],
    mistakeReview:
      safeRaw.mistakeReview && typeof safeRaw.mistakeReview === 'object' && !Array.isArray(safeRaw.mistakeReview)
        ? (safeRaw.mistakeReview as Record<string, [number, string]>)
        : {},
    dailyChallengeDate: typeof safeRaw.dailyChallengeDate === 'string' ? safeRaw.dailyChallengeDate.slice(0, 10) : undefined,
    calmMode: Boolean(safeRaw.calmMode),
    dailyGoalTarget:
      safeRaw.dailyGoalTarget === 1 ||
      safeRaw.dailyGoalTarget === 2 ||
      safeRaw.dailyGoalTarget === 3
        ? safeRaw.dailyGoalTarget
        : 2,
    todayCompletedCount:
      isToday && typeof safeRaw.todayCompletedCount === 'number'
        ? safeRaw.todayCompletedCount
        : 0,
    reviewDoneDate: typeof safeRaw.reviewDoneDate === 'string' ? safeRaw.reviewDoneDate.slice(0, 10) : undefined,
    lastLessonDate: safeRaw.lastLessonDate || todayStr,
    createdAt: safeRaw.createdAt || todayStr,
    lastSeen: typeof safeRaw.lastSeen === 'string' ? safeRaw.lastSeen.slice(0, 10) : undefined,
    patron: Boolean(safeRaw.patron),
    leaderboardPublic: safeRaw.leaderboardPublic === true,
    streakFreezes: Math.max(0, Math.min(STREAK_FREEZE_MAX, Number(safeRaw.streakFreezes) || 0)),
    reminderEmail: safeRaw.reminderEmail === true,
    inactiveEmail: safeRaw.inactiveEmail !== false,
    parentWeekly: safeRaw.parentWeekly !== false,
    learnerWeekly: safeRaw.learnerWeekly !== false,
    testAccount: safeRaw.testAccount === true,
    tourDone: safeRaw.tourDone === true,
    tourV: Math.max(0, Math.min(99, Math.floor(Number(safeRaw.tourV) || 0))),
    fortress: sanitizeFortress(safeRaw.fortress),
    advent: sanitizeAdvent(safeRaw.advent),
    ageConfirmedAt: typeof safeRaw.ageConfirmedAt === 'string' ? safeRaw.ageConfirmedAt.slice(0, 10) : undefined,
    teamAgreement:
      safeRaw.teamAgreement && typeof safeRaw.teamAgreement.v === 'number'
        ? { v: safeRaw.teamAgreement.v, at: String(safeRaw.teamAgreement.at || '').slice(0, 25) }
        : undefined,
    seenIntros: Array.isArray(safeRaw.seenIntros)
      ? safeRaw.seenIntros.filter((x: unknown) => typeof x === 'string').slice(-300)
      : [],
    kidName: typeof safeRaw.kidName === 'string' ? safeRaw.kidName.slice(0, 20) : undefined,
    kids: sanitizeKids(safeRaw.kids) || (role === 'Dítě' ? { course: 'en', topics: {}, stickers: [], stars: 0 } : undefined),
    courses,
    ucivo: srcRaw.ucivo && typeof srcRaw.ucivo === 'object' && !Array.isArray(srcRaw.ucivo) ? srcRaw.ucivo : undefined,
    courseXpOffset:
      (typeof activeCourse.xp === 'number' ? activeCourse.xp : 0) -
      (typeof safeRaw.xp === 'number' && !isNaN(safeRaw.xp) ? safeRaw.xp : 0),
    wordReviews:
      safeRaw.wordReviews && typeof safeRaw.wordReviews === 'object' && !Array.isArray(safeRaw.wordReviews)
        ? (safeRaw.wordReviews as Record<string, [number, string]>)
        : {},
    matchBest:
      safeRaw.matchBest && typeof safeRaw.matchBest === 'object' && !Array.isArray(safeRaw.matchBest)
        ? Object.fromEntries(
            Object.entries(safeRaw.matchBest as Record<string, unknown>).filter(
              ([k, v]) => /^\d{1,2}$/.test(k) && typeof v === 'number' && v > 0 && v < 36000
            )
          ) as Record<string, number>
        : {}
  };
}

// ============================================================================
// SERVER API (PHP + MySQL na Endoře, složka ./api/)
// ============================================================================
// Pozvánka od kamaráda (odkaz ?pozvanka=KÓD) – drží se jen do zavření prohlížeče
const INVITE_KEY = 'srma_invite';
const isInviteCode = (c: unknown): c is string => typeof c === 'string' && /^[A-Za-z0-9]{10}$/.test(c);
function readInviteCode(): string {
  try {
    const c = window.sessionStorage.getItem(INVITE_KEY);
    return isInviteCode(c) ? c : '';
  } catch {
    return '';
  }
}
function clearInviteCode() {
  try {
    window.sessionStorage.removeItem(INVITE_KEY);
  } catch {
    // ignore
  }
}
function captureInviteFromUrl(): string {
  try {
    const url = new URL(window.location.href);
    const c = url.searchParams.get('pozvanka');
    if (c !== null) {
      url.searchParams.delete('pozvanka');
      window.history.replaceState(null, '', url.pathname + (url.search || '') + url.hash);
      if (isInviteCode(c)) window.sessionStorage.setItem(INVITE_KEY, c);
    }
  } catch {
    // ignore
  }
  return readInviteCode();
}
// První lekce kurzu se hraje jen s 8 větami (data zůstávají celá – editor lekcí je ukládá vcelku)
const FIRST_LESSON_SENTENCES = 8;
const isFirstLesson = (l: { id: string }) => l.id === (LESSONS_DATA.find((x: LessonNode) => x.sectionId === 'sec-1') || LESSONS_DATA[0])?.id;
function playableLesson(l: LessonNode): LessonNode {
  return isFirstLesson(l) && l.exercises.length > FIRST_LESSON_SENTENCES ? { ...l, exercises: l.exercises.slice(0, FIRST_LESSON_SENTENCES) } : l;
}

const inviteLink = (code: string) => `https://www.srma.cz/?pozvanka=${code}`;
/** Sdílení pozvánky: systémové sdílení, jinak zkopírovat odkaz, jinak ho ukázat. Vrací true, když se odkaz zkopíroval. */
async function shareInviteLink(code: string): Promise<boolean> {
  const link = inviteLink(code);
  const text = 'Pojď se se mnou učit němčinu, angličtinu nebo španělštinu v SrmaLingua – zdarma a bez psaní. Po registraci budeme rovnou přátelé a oba dostaneme ochranu série:';
  try {
    if (navigator.share) {
      await navigator.share({ title: 'SrmaLingua', text, url: link });
      return false;
    }
  } catch {
    // sdílení zrušeno – zkusíme kopírování
  }
  try {
    await navigator.clipboard.writeText(link);
    return true;
  } catch {
    srmaAlert(`Zkopíruj si odkaz:\n${link}`);
    return false;
  }
}

// Potvrzení a upozornění přímo v aplikaci. Systémová okna (confirm/alert/prompt) některé prohlížeče
// a okna vložená do jiných aplikací tiše blokují – akce se pak bez hlášky neprovede.
function srmaDialog(text: string, withCancel: boolean, okLabel = 'Potvrdit'): Promise<boolean> {
  return new Promise((resolve) => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const wrap = document.createElement('div');
    wrap.className = 'fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4';
    wrap.style.zIndex = '200'; // nad celoobrazovkovými okny (tabule kvízu má 70)
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    const box = document.createElement('div');
    box.className =
      'w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-xl p-5 space-y-4';
    const p = document.createElement('p');
    p.className = 'font-bold text-slate-800 dark:text-white whitespace-pre-line leading-relaxed break-words';
    p.textContent = text;
    const row = document.createElement('div');
    row.className = 'flex justify-end gap-2';
    const btn = 'px-4 py-2 rounded-2xl font-black text-sm border-b-4 cursor-pointer';
    const done = (v: boolean) => {
      document.removeEventListener('keydown', onKey, true);
      wrap.remove();
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
      resolve(v);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        done(false);
      }
    };
    if (withCancel) {
      const no = document.createElement('button');
      no.type = 'button';
      no.textContent = 'Zrušit';
      no.className = `${btn} bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-950`;
      no.onclick = () => done(false);
      row.appendChild(no);
    }
    const yes = document.createElement('button');
    yes.type = 'button';
    yes.textContent = withCancel ? okLabel : 'OK';
    yes.className = `${btn} bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700`;
    yes.onclick = () => done(true);
    row.appendChild(yes);
    wrap.onclick = (e) => {
      if (e.target === wrap) done(false);
    };
    box.appendChild(p);
    box.appendChild(row);
    wrap.appendChild(box);
    document.body.appendChild(wrap);
    document.addEventListener('keydown', onKey, true);
    yes.focus();
  });
}
const srmaConfirm = (text: string, okLabel?: string) => srmaDialog(text, true, okLabel);
const srmaAlert = (text: string) => {
  void srmaDialog(text, false);
};

async function srmaApi<T = any>(path: string, body?: unknown): Promise<T> {
  // ukázková třída pro školy (?ukazka-tridy): třídy a kvízy z ukázkových dat, nic se neodesílá
  if (CLASS_DEMO && /^(classes|quiz)\.php/.test(path)) return classDemoApi(path, body) as T;
  const res = await window.fetch(`./api/${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    credentials: 'same-origin',
    headers: body === undefined ? { Accept: 'application/json' } : {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'X-SRMA-Request': '1'
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  let json: any = null;
  try {
    json = await res.json();
  } catch {
    // non-JSON response (e.g. PHP not available)
  }
  if (!res.ok || !json || json.ok === false) {
    const err = new Error((json && json.error) || 'Server SrmaLingua je momentálně nedostupný.');
    (err as Error & { status?: number }).status = res.status;
    throw err;
  }
  return json as T;
}

// --- Kurzy (jazyky) ---
const COURSES: Record<
  string,
  { id: string; name: string; flag: string; speech: string; adv: string; acc: string; gen: string; adjF: string; adjN: string; adjPl: string; school?: boolean }
> = {
  de: { id: 'de', name: 'Němčina', flag: '🇩🇪', speech: 'de-DE', adv: 'německy', acc: 'němčinu', gen: 'němčiny', adjF: 'německou', adjN: 'německé', adjPl: 'německých' },
  // school: true ⇔ kurz má na ostrém webu aspoň 1 viditelné téma SCHOOL_TOPICS (hlídá testy/tUcivoData.js)
  en: { id: 'en', name: 'Angličtina', flag: '🇬🇧', speech: 'en-GB', adv: 'anglicky', acc: 'angličtinu', gen: 'angličtiny', adjF: 'anglickou', adjN: 'anglické', adjPl: 'anglických', school: true },
  es: { id: 'es', name: 'Španělština', flag: '🇪🇸', speech: 'es-ES', adv: 'španělsky', acc: 'španělštinu', gen: 'španělštiny', adjF: 'španělskou', adjN: 'španělské', adjPl: 'španělských' }
};
/** Kurzy v přípravě: vidí je a otevře si je jen Admin, ostatní je nevidí vůbec */
const PREVIEW_COURSES: string[] = [];
const courseVisible = (id: string, user?: { role?: string } | null) => !PREVIEW_COURSES.includes(id) || user?.role === 'Admin';
const ACTIVE_COURSE: string =
  (typeof window !== 'undefined' && (window as any).__SRMA_COURSE) || 'de';
const AVAILABLE_COURSES: string[] =
  typeof window !== 'undefined' && (window as any).__SRMA_COURSE_FILES
    ? Object.keys((window as any).__SRMA_COURSE_FILES)
    : ['de'];
const LNG = COURSES[ACTIVE_COURSE] || COURSES.de;
/** Učivo ze školy: aktivní jazyk, když má témata (school), jinak první jazyk s tématy */
const SCHOOL_COURSE: string = LNG.school ? ACTIVE_COURSE : Object.values(COURSES).find((c) => c.school)?.id || ACTIVE_COURSE;
const COURSE_LANG = LNG.speech;
/** Sdílený obsah (lekce, úpravy slovíček) má každý jazyk zvlášť; němčina bez přípony kvůli starým datům */
const CONTENT_SUFFIX = ACTIVE_COURSE === 'de' ? '' : '_' + ACTIVE_COURSE;
let VOCAB_TOTAL_CACHE = 0;
/** Počet slov v Trezoru aktivního jazyka */
const vocabTotal = () => VOCAB_TOTAL_CACHE || (VOCAB_TOTAL_CACHE = buildFull2000Vocabulary().length);
/** Obtížnosti, které kurz má (podle sekcí) */
const cefrOrder = (): CefrLevel[] =>
  (['A1', 'A2', 'B1', 'B2', 'C1'] as CefrLevel[]).filter((l) => SECTIONS_DATA.some((sec) => sec.level === l));
const levelRange = () => {
  const o = cefrOrder();
  return o.length > 1 ? `${o[0]}–${o[o.length - 1]}` : o[0] || 'A1';
};

/** Pole postupu, která se vedou zvlášť pro každý jazyk (XP navíc jako courses[id].xp) */
const COURSE_FIELDS = [
  'streak',
  'lastLessonDate',
  'streakFreezes',
  'completedLessons',
  'unlockedAll',
  'masteredWordIds',
  'wordReviews',
  'practicingWordIds',
  'mistakeExerciseIds',
  'mistakeReview',
  'mistakeWords',
  'seenIntros',
  'todayCompletedCount',
  'reviewDoneDate',
  'matchBest',
  'dailyChallengeDate'
] as const;

/** Před uložením zapíše postup aktivního jazyka do courses[ACTIVE_COURSE] */
function serializeUser(u: UserAccount): UserAccount {
  const cur: Record<string, unknown> = { xp: Math.max(0, u.xp + (u.courseXpOffset || 0)) };
  COURSE_FIELDS.forEach((k) => {
    if ((u as any)[k] !== undefined) cur[k] = (u as any)[k];
  });
  // jen aktivní jazyk: ostatní si server nechá (starý snímek z jiného zařízení by je přepsal)
  const out: any = { ...u, courses: { [ACTIVE_COURSE]: cur } };
  delete out.courseXpOffset;
  return out as UserAccount;
}

// --- Ukládání postupu: vždy jen jedno odeslání naráz (starší stav nepřepíše novější), při chybě se zkouší znovu ---
type SaveState = 'ok' | 'error' | 'auth';
let saveLatest: UserAccount | null = null;
let saveTimer = 0;
let saveBusy = false;
let saveRetry = 0;
let saveNotify: (s: SaveState) => void = () => undefined;

function scheduleProgressSave(u: UserAccount, delay = 1000) {
  saveLatest = u;
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(runProgressSave, delay);
}

async function runProgressSave() {
  if (saveBusy || !saveLatest) return;
  const u = saveLatest;
  saveLatest = null;
  saveBusy = true;
  try {
    const res = await srmaApi<{ ok: boolean; freezeBonus?: number }>('progress.php', { user: serializeUser(u) });
    // ochrana série za pozvánku čekala na serveru – aplikace ji přičte (07-aplikace.tsx)
    if (res && res.freezeBonus) window.dispatchEvent(new CustomEvent('srma-freeze-bonus', { detail: res.freezeBonus }));
    saveRetry = 0;
    saveNotify('ok');
  } catch (e) {
    if (!saveLatest) saveLatest = u;
    if ((e as Error & { status?: number }).status === 401) {
      saveNotify('auth');
    } else {
      saveNotify('error');
      saveRetry = Math.min(saveRetry + 1, 5);
      window.clearTimeout(saveTimer);
      saveTimer = window.setTimeout(runProgressSave, 2000 * 2 ** saveRetry);
    }
  } finally {
    saveBusy = false;
  }
  if (saveLatest && saveRetry === 0) runProgressSave();
}

/** Návrat signálu: čekající postup uložit hned, ne až po prodlevě opakování */
function retryProgressSaveNow() {
  if (!saveLatest || saveBusy) return;
  window.clearTimeout(saveTimer);
  saveRetry = 0;
  runProgressSave();
}
/** Je ještě neuložený postup? (varování při zavírání bez signálu) */
const hasUnsavedProgress = () => !!saveLatest || saveBusy;

/** Zahodí čekající uložení (odhlášení) – data jednoho účtu se nesmí odeslat pod jiným přihlášením */
function resetProgressSave() {
  window.clearTimeout(saveTimer);
  saveLatest = null;
  saveRetry = 0;
  saveNotify('ok');
}

/** Před přepnutím profilu: odešle čekající uložení a počká na něj (jediný pokus). Vrací true, když nic neuloženého nezůstalo; potom (a jen potom) volej resetProgressSave(). */
async function flushProgressSaveNow(): Promise<boolean> {
  window.clearTimeout(saveTimer);
  for (let i = 0; i < 50 && saveBusy; i++) await new Promise((r) => window.setTimeout(r, 100));
  if (saveLatest) await runProgressSave();
  return !saveLatest && !saveBusy;
}

/** Při zavírání stránky odešle neuložený postup hned (keepalive přežije zavření, pokud se data vejdou) */
function flushProgressSave() {
  if (!saveLatest || saveBusy) return;
  // bez signálu by se odeslání ztratilo: postup necháme čekat, uloží se po návratu sítě (událost online)
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  const body = JSON.stringify({ user: serializeUser(saveLatest) });
  window.clearTimeout(saveTimer);
  saveLatest = null;
  try {
    window.fetch('./api/progress.php', {
      method: 'POST',
      credentials: 'same-origin',
      keepalive: body.length < 60000,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-SRMA-Request': '1' },
      body
    }).catch(() => undefined);
  } catch {
    /* nic */
  }
}

/** Přepne kurz: uloží postup, zapamatuje volbu a načte aplikaci s obsahem jiného jazyka */
async function switchCourse(id: string, user: UserAccount | null, extra?: Record<string, string>) {
  if (id === ACTIVE_COURSE) return;
  try {
    if (user && normalizeRole(user.role) !== 'Host') {
      // Na pomalém mobilním připojení nečekáme na uložení déle než 2 s
      await Promise.race([
        srmaApi('progress.php', { user: serializeUser(user) }),
        new Promise((resolve) => setTimeout(resolve, 2000))
      ]);
    }
  } catch {
    // i tak přepneme – postup se uloží při příští změně
  }
  try {
    localStorage.setItem('srma_course', id);
  } catch {
    // bez localStorage přes parametr v adrese
  }
  const url = new URL(window.location.href);
  url.searchParams.set('kurz', id);
  if (extra) Object.entries(extra).forEach(([k, v]) => url.searchParams.set(k, v));
  window.location.href = url.toString();
}

// --- Výslovnost (syntéza řeči prohlížeče) ---
// iPhone/iPad: Safari vrací i hlasy, které v zařízení nejsou stažené (pak je ticho), a po cancel()
// hned následující speak() často zahodí. Proto na iOS hlas nevybíráme (vybere ho systém podle jazyka),
// rušíme jen když něco opravdu hraje a po zrušení chvilku počkáme. První dotyk na stránce řeč „odemkne“.
const IS_IOS =
  typeof navigator !== 'undefined' &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && (navigator as any).maxTouchPoints > 1));
let lastUtterance: SpeechSynthesisUtterance | null = null; // drží odkaz, ať prohlížeč řeč neukončí předčasně
let speechUnlocked = false;
let unlockUtterance: SpeechSynthesisUtterance | null = null;
function unlockSpeech() {
  if (speechUnlocked || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  speechUnlocked = true;
  try {
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    unlockUtterance = u;
    lastUtterance = u;
    u.onend = () => {
      if (unlockUtterance === u) unlockUtterance = null;
    };
    window.speechSynthesis.speak(u);
  } catch {
    // nic
  }
}
if (typeof window !== 'undefined' && IS_IOS) {
  const once = () => {
    unlockSpeech();
    window.removeEventListener('touchend', once, true);
    window.removeEventListener('click', once, true);
  };
  window.addEventListener('touchend', once, true);
  window.addEventListener('click', once, true);
}

/** Hlasy, které znějí lépe než první nalezený. Angličtina: online hlasy Googlu v Chromu; Samantha na Macu v Chromu
 *  nehraje (Chrome ji potichu nahradí výchozím českým hlasem), proto tu není – bez Googlu zůstává Daniel. */
// Mac + Chromium (Chrome bez Googlu, Opera): Daniel a Samantha se potichu nahradí výchozím českým hlasem,
// hlasy sady Eloquence (Flo, Eddy) hrají – španělština s Eddym funguje. Zápis „Jméno|jazyk“ = jméno i lokalizované „Jméno (…)“.
const PREFERRED_VOICES: Record<string, string[]> = {
  en: ['Google UK English Female', 'Google UK English Male', 'Google US English', 'Flo|en-GB', 'Eddy|en-GB']
};
function voiceMatches(v: SpeechSynthesisVoice, entry: string): boolean {
  const [name, lang] = entry.split('|');
  const sameName = v.name === name || v.name.indexOf(name + ' (') === 0;
  return sameName && (!lang || v.lang.replace('_', '-') === lang);
}

/** Hlas pro jazyk (např. en-GB): nejdřív oblíbený, pak přesná shoda v počítači, pak online, pak jiná varianta jazyka (en-US). */
function pickVoice(voices: SpeechSynthesisVoice[], lang: string): SpeechSynthesisVoice | undefined {
  const two = lang.slice(0, 2).toLowerCase();
  const norm = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-');
  const fits = (v: SpeechSynthesisVoice) => norm(v).toLowerCase().startsWith(two);
  const preferred = (PREFERRED_VOICES[two] || []).map((n) => voices.find((v) => voiceMatches(v, n) && fits(v))).find(Boolean);
  return (
    preferred ||
    voices.find((v) => norm(v) === lang && v.localService) ||
    voices.find((v) => norm(v) === lang) ||
    voices.find((v) => fits(v) && v.localService) ||
    voices.find(fits)
  );
}

let missingVoiceHinted = false;
const IS_ANDROID = typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);
// Chrome začne hlasy načítat až po prvním getVoices() – zavoláme ho hned po startu, ať jsou při prvním kliknutí připravené
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.getVoices();
  } catch {
    /* nic */
  }
}
function speakGerman(text: string, slow = false, lang: string = COURSE_LANG, waited = false) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const synth = window.speechSynthesis;
    const raw = text.split('•')[0].replace(/\(.*?\)/g, '').trim();
    if (!raw) return;
    // samotné „I“ čtou hlasy jako písmeno („capital I“), malé „i“ správně jako „aj“
    const cleanText = raw === 'I' ? 'i' : raw;
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = lang;
    utterance.rate = slow ? 0.72 : 0.92;
    if (!IS_IOS) {
      const voices = synth.getVoices();
      // Chrome na počítači hlasy načítá se zpožděním (s rozšířeními i přes 1 s); bez vybraného hlasu by četl výchozím (českým) – počkáme
      if (!voices.length && !waited) {
        const retry = () => {
          window.clearTimeout(timer);
          synth.removeEventListener('voiceschanged', retry);
          speakGerman(text, slow, lang, true);
        };
        const timer = window.setTimeout(retry, 3000);
        synth.addEventListener('voiceschanged', retry);
        return;
      }
      // ani po čekání žádné hlasy: na počítači raději ticho než český hlas (Android jazyk zvládne sám)
      if (!voices.length && !IS_ANDROID) return;
      const voice = pickVoice(voices, lang);
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang.replace('_', '-');
      }
      else if (voices.length) {
        // hlas pro tenhle jazyk v počítači není: raději ticho než cizí slovo s českou výslovností
        if (!missingVoiceHinted) {
          missingVoiceHinted = true;
          const adj = (Object.values(COURSES).find((c) => c.speech === lang) || LNG).adjPl.replace(/ých$/, 'ý');
          srmaAlert(
            `Tvůj prohlížeč nemá ${adj} hlas, proto výslovnost nepřehrajeme (jinak by ji četl český hlas). Pomůže doinstalovat ${adj} hlas v nastavení systému (Windows: Nastavení → Čas a jazyk → Řeč → Přidat hlasy; Mac: Nastavení systému → Zpřístupnění → Mluvený obsah) nebo použít prohlížeč Chrome či Edge.`
          );
        }
        return;
      }
    }
    // hraje jen tiché „odemknutí“ z téhož klepnutí → nerušit, jen zařadit za něj
    const busy = (synth.speaking || synth.pending) && !(unlockUtterance && lastUtterance === unlockUtterance);
    lastUtterance = utterance;
    speechUnlocked = true;
    if (busy) synth.cancel();
    const go = () => {
      try {
        if (synth.paused) synth.resume();
        synth.speak(utterance);
      } catch {
        // syntéza řeči je zablokovaná
      }
    };
    if (busy && IS_IOS) window.setTimeout(go, 80);
    else go();
  } catch {
    // Ignore if speech synthesis is blocked
  }
}

/** Test zvuku: srma.cz/?zvuk=1 – ukáže hlasy a co se při přehrávání děje (pomáhá najít problém na konkrétním telefonu) */
const SPEECH_TEST = (() => {
  try {
    return new URLSearchParams(window.location.search).get('zvuk') === '1';
  } catch {
    return false;
  }
})();
const SPEECH_TEST_PHRASE: Record<string, string> = { de: 'Guten Tag, wie geht es dir?', en: 'I drink tea every morning.', es: 'Buenos días, ¿cómo estás?' };
function SpeechTestPanel() {
  const phrase = SPEECH_TEST_PHRASE[ACTIVE_COURSE] || SPEECH_TEST_PHRASE.de;
  const [log, setLog] = useState<string[]>([]);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [open, setOpen] = useState(true);
  const add = (t: string) => setLog((prev) => [...prev.slice(-14), `${new Date().toLocaleTimeString('cs-CZ')} ${t}`]);
  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      add('Prohlížeč syntézu řeči vůbec nenabízí.');
      return;
    }
    let reported = false;
    const read = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
      if (list.length && !reported) {
        reported = true;
        const ver = (Array.from(document.scripts).find((s) => /app\.js/.test(s.src)) || { src: '' }).src.split('v=')[1] || '?';
        const ch = pickVoice(list, COURSE_LANG);
        add(`verze ${ver} · kurz ${ACTIVE_COURSE} (${COURSE_LANG}) · hlasů ${list.length} · aplikace vybere ${ch ? `${ch.name} (${ch.lang})` : 'nic'} · výchozí ${(list.find((v) => v.default) || { name: '–' }).name}`);
      }
    };
    read();
    try {
      window.speechSynthesis.addEventListener('voiceschanged', read);
    } catch {
      /* nic */
    }
    const t = window.setTimeout(read, 1500);
    return () => window.clearTimeout(t);
  }, []);
  const play = (how: 'system' | 'voice' | 'app', v?: SpeechSynthesisVoice) => {
    const synth = window.speechSynthesis;
    add(`klepnuto (${how}${v ? ': ' + v.name : ''}); speaking=${synth.speaking} pending=${synth.pending} paused=${synth.paused}`);
    if (how === 'app') {
      speakGerman(phrase);
      window.setTimeout(() => {
        const u = lastUtterance;
        add(`po 1 s: speaking=${synth.speaking} pending=${synth.pending}`);
        add(`aplikace přehrála hlasem: ${u && u.voice ? `${u.voice.name} (${u.voice.lang})` : 'žádný vybraný → výchozí hlas prohlížeče'} · jazyk ${u ? u.lang : '?'}`);
      }, 1200);
      return;
    }
    const u = new SpeechSynthesisUtterance(phrase);
    u.lang = COURSE_LANG;
    if (v) u.voice = v;
    u.onstart = () => add('▶ začalo hrát');
    u.onend = () => add('■ dohráno');
    u.onerror = (e: any) => add('✖ chyba: ' + (e && e.error));
    lastUtterance = u;
    synth.speak(u);
    window.setTimeout(() => add(`po 1 s: speaking=${synth.speaking} pending=${synth.pending}`), 1000);
  };
  if (!open) return null;
  const de = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith(COURSE_LANG.slice(0, 2)));
  // tlačítka: nejdřív hlasy, které aplikace může vybrat (oblíbené, Samantha, Daniel), pak ostatní
  const candidates = [...(PREFERRED_VOICES[COURSE_LANG.slice(0, 2)] || []), 'Samantha', 'Daniel'];
  const picked = candidates.map((n) => de.find((v) => voiceMatches(v, n))).filter((v): v is SpeechSynthesisVoice => !!v);
  const buttons = [...picked, ...de.filter((v) => picked.indexOf(v) < 0)].slice(0, 8);
  const def = voices.find((v) => v.default);
  const chosen = pickVoice(voices, COURSE_LANG);
  const btn = 'px-3 py-2 rounded-xl bg-sky-500 text-white text-xs font-black border-b-4 border-sky-700 cursor-pointer';
  return (
    <div className="fixed left-2 right-2 bottom-2 sm:left-auto sm:right-4 sm:bottom-4 sm:w-96 z-50 bg-white dark:bg-slate-900 rounded-3xl border-2 border-sky-300 dark:border-sky-800 shadow-2xl p-4 space-y-2 max-h-[80vh] overflow-y-auto">
      <div className="flex justify-between items-center">
        <p className="font-black text-slate-800 dark:text-white">🔊 Test zvuku</p>
        <button type="button" onClick={() => setOpen(false)} className="text-xs font-black text-slate-500 cursor-pointer">
          Zavřít
        </button>
      </div>
      <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
        {IS_IOS ? 'iPhone/iPad' : 'jiné zařízení'} · jazyk kurzu {COURSE_LANG} · hlasů celkem {voices.length}, pro tento jazyk {de.length}
      </p>
      <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
        Aplikace vybere: {IS_IOS ? 'systém (iPhone)' : chosen ? `${chosen.name} (${chosen.lang}${chosen.localService ? '' : ', online'})` : 'žádný – výslovnost se nepřehraje'} · výchozí hlas prohlížeče: {def ? `${def.name} (${def.lang})` : '–'}
      </p>
      <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400 break-words">{navigator.userAgent}</p>
      <div className="flex flex-wrap gap-1.5">
        <button type="button" className={btn} onClick={() => play('app')}>
          Jako v aplikaci
        </button>
        <button type="button" className={btn} onClick={() => play('system')}>
          Systémový hlas
        </button>
        {buttons.map((v) => (
          <button key={v.name + v.voiceURI} type="button" className={btn} onClick={() => play('voice', v)}>
            {v.name}
            {v.localService ? '' : ' (online)'}
          </button>
        ))}
      </div>
      <div className="text-[11px] font-mono text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 rounded-xl p-2 space-y-0.5">
        {log.length === 0 ? <p>Klepni na tlačítko a sleduj, co se vypíše.</p> : log.map((l, i) => <p key={i}>{l}</p>)}
      </div>
    </div>
  );
}

/** Je v prohlížeči k dispozici německý hlas? 'unknown' dokud se hlasy nenačtou. */
function hasGermanVoiceNow(): boolean | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    return voices.some((v) => v.lang.toLowerCase().startsWith(COURSE_LANG.slice(0, 2)));
  } catch {
    return false;
  }
}

function useGermanVoice(): 'unknown' | 'yes' | 'no' {
  const [state, setState] = useState<'unknown' | 'yes' | 'no'>(() => {
    const r = hasGermanVoiceNow();
    return r === null ? 'unknown' : r ? 'yes' : 'no';
  });
  useEffect(() => {
    if (state !== 'unknown') return;
    const check = (final: boolean) => {
      const r = hasGermanVoiceNow();
      if (r !== null) setState(r ? 'yes' : 'no');
      // prázdný seznam hlasů neznamená, že hlas chybí (iPhone ho často vrátí až po prvním přehrání)
      else if (final) setState('yes');
    };
    const onChange = () => check(false);
    try {
      window.speechSynthesis.addEventListener('voiceschanged', onChange);
    } catch {
      /* starší prohlížeče */
    }
    const t = setTimeout(() => check(true), 3000);
    return () => {
      clearTimeout(t);
      try {
        window.speechSynthesis.removeEventListener('voiceschanged', onChange);
      } catch {
        /* nic */
      }
    };
  }, [state]);
  return state;
}

// ============================================================================
// Trocha radosti: pochvaly a povzbuzení se střídají, ať to není pořád stejné (s mírou, jeden emoji na hlášku)
const PRAISE = ['Výborně! 🎉', 'Paráda! ✨', 'Skvěle! 🌟', 'Super! 👏', 'Přesně tak! 💪', 'Bomba! 🚀'];
const CHEER_UP = ['Nevadí, příště to dáš 💪', 'Skoro! Zkus to znovu 🙂', 'Chyby k učení patří 😉'];
/** Správný tvar slova „den“: 1 den, 2–4 dny, 5 dní */
const dnu = (n: number) => (n === 1 ? 'den' : n >= 2 && n <= 4 ? 'dny' : 'dní');
/** Název kapitoly bez technické předpony „Sekce 1 (A1): “ */
const sectionName = (t: string) => t.replace(/^Sekce \d+ \([A-C]\d\):\s*/, '');
const LEVEL_EMOJI: Record<string, string> = { A1: '🌱', A2: '🌿', B1: '🌳', B2: '⛰️', C1: '🏔️' };

// ============================================================================
// SRMALINGUA BRAND LOGO COMPONENT – logo „Slovní bloky“ (v4.2), kreslené přímo v SVG
// ============================================================================
function SrmaLogo({
  className = 'w-10 h-10 rounded-xl'
}: {
  className?: string;
}) {
  // rounded-* z dřívějšího obrázku se ignoruje, velikost (w-*/h-*) a ostatní třídy platí dál
  const cls = className.replace(/\brounded(-[a-z0-9]+)?\b/g, '').trim();
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="SrmaLingua logo" className={`${cls} shrink-0 select-none`}>
      <rect x="8" y="19" width="66" height="26" rx="10" fill="#1A8A55"/>
      <rect x="8" y="14" width="66" height="26" rx="10" fill="#2BB673"/>
      <circle cx="21" cy="27" r="4.5" fill="#FFFFFF"/>
      <rect x="30" y="52" width="82" height="26" rx="10" fill="#E0A400"/>
      <rect x="30" y="47" width="82" height="26" rx="10" fill="#FFC93C"/>
      <circle cx="43" cy="60" r="4.5" fill="#FFFFFF"/>
      <rect x="14" y="85" width="60" height="26" rx="10" fill="#5A3FD6"/>
      <rect x="14" y="80" width="60" height="26" rx="10" fill="#7C5CFF"/>
      <circle cx="27" cy="93" r="4.5" fill="#FFFFFF"/>
    </svg>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT WITH ERROR BOUNDARY PROTECTION
// ============================================================================
class SrmaErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; errorMessage: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Neočekávaná chyba při vykreslení.'
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-slate-950 text-white flex items-center justify-center p-6 font-sans">
          <div className="max-w-md w-full bg-slate-900 border-2 border-rose-500/60 rounded-3xl p-6 text-center space-y-4 shadow-2xl">
            <SrmaLogo className="w-16 h-16 rounded-2xl mx-auto" />
            <h1 className="text-xl font-black">
              SrmaLingua – Obnovení relace
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              Při načítání uloženého stavu v prohlížeči došlo k chybě (
              <code className="text-rose-300">{this.state.errorMessage}</code>).
              Klikni níže pro vyčištění mezipaměti a spuštění aplikace.
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  try {
                    window.localStorage.clear();
                  } catch {
                    // ignore
                  }
                  window.location.reload();
                }}
                className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm cursor-pointer"
              >
                Obnovit aplikaci SrmaLingua
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

