// ============================================================================
// TYPES & INTERFACES
// ============================================================================
type PartOfSpeech = 'noun' | 'verb' | 'adj_prep';
type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
type MasteryStatus = 'unknown' | 'practicing' | 'mastered';
type UserRole = 'Uživatel' | 'Učitel' | 'Helfer' | 'Korektor' | 'Editor' | 'Admin' | 'Host' | 'Dítě';
type DailyGoalPace = 1 | 2 | 3;

interface WordTile {
  id: string;
  text: string;
  pos: PartOfSpeech; // 'noun' = Blue, 'verb' = Red, 'adj_prep' = Yellow
  translation?: string;
}

interface FormulaSlot {
  slot: string;
  guidingQuestion: string; // Strictly Czech guiding question, NO German spoilers
  pos: PartOfSpeech | 'any';
}

interface Exercise {
  id: string;
  czechPrompt: string;
  correctGerman: string[];
  formulaLabel?: string;
  wordOrderRule?: string;
  formula: FormulaSlot[];
  tiles: WordTile[];
  isListeningChallenge?: boolean;
  verbIndex?: number;
  articleNote?:
    | {
        article: 'der' | 'die' | 'das';
        noun: string;
        cz: string;
      }
    | string;
}

interface LessonNode {
  id: string;
  sectionId: string;
  level: CefrLevel;
  levelLabel?: string; // jen zobrazení, když lekce míchá úrovně (Chybovník: „B1–B2“)
  title: string;
  subtitle: string;
  xpReward: number;
  wordsCount: number;
  vocabRankRange: [number, number];
  exercises: Exercise[];
}

interface SchoolTopic {
  id: string;
  title: string;
  group: 'casy' | 'dalsi';
  grade: string;
  explain: string;
  example: string; // dlaždice 'I:n|played:v|…'
  levels: string[]; // id převzatých úrovní z LESSONS_DATA
  gen?: string[]; // vzorce generátoru
  extra?: RawSentenceSpec[];
  overeno: boolean;
}

interface Section {
  id: string;
  order: number;
  level: CefrLevel;
  title: string;
  subtitle: string;
  color: 'emerald' | 'blue' | 'amber' | 'purple' | 'rose';
  guidebook: {
    title: string;
    ruleSummary: string;
    formulaBlocks: { label: string; example: string; pos: PartOfSpeech }[];
    tips: string[];
    examples: { cz: string; de: { text: string; pos: PartOfSpeech }[] }[];
  };
}

interface VocabWord {
  id: number;
  rank: number;
  de: string;
  cz: string;
  pos: PartOfSpeech;
  level: CefrLevel;
  category: string;
  exampleDe: string;
  exampleCz: string;
  /** Tvary: množné číslo, tvary slovesa, stupňování */
  forms?: string;
  /** Další významy ze slovníku (ručně vybrané) */
  more?: string;
}

/** Postup dětského profilu (jen role Dítě) */
interface KidProgress {
  course: string;
  topics: Record<string, { lessons: number; stars: number }>;
  stickers: string[];
  stars: number;
  /** id her kvízu od učitele, za které už hvězdičky byly (posledních 30) */
  quizzes?: number[];
  /** chybovníček: „idTématu|slovo“ → kolikrát ještě uhodnout správně (1–2), nejvýš 30 slov */
  review?: Record<string, number>;
  /** adventní kalendář: rok a otevřené dny */
  advent?: { y: number; d: number[] };
}

interface UserAccount {
  /** Dětský profil: přezdívka a postup (hvězdičky, nálepky) */
  kidName?: string;
  kids?: KidProgress;
  /** adventní kalendář: rok a otevřené dny (1–24) */
  advent?: { y: number; d: number[] };
  /** Jen v seznamu pro Admina: přezdívka rodiče u dětského profilu */
  parentName?: string;
  /** Pevnost (3D stavění za učení) */
  fortress?: FortressState;
  /** Návod po aplikaci už viděl (nebo ho odmítl) */
  tourDone?: boolean;
  /** Verze návodu, kterou už viděl (po velké aktualizaci se nabídne znovu) */
  tourV?: number;
  /** Přijatá Dohoda o spolupráci a licenci (členové týmu) */
  teamAgreement?: { v: number; at: string };
  id: string;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  xp: number;
  streak: number;
  completedLessons: string[];
  unlockedAll: boolean;
  masteredWordIds: number[];
  wordReviews?: Record<string, [number, string]>;
  /** Spoj dvojice: nejlepší čas v sekundách podle počtu dvojic v kole */
  matchBest?: Record<string, number>;
  practicingWordIds: number[];
  mistakeExerciseIds: string[];
  /** Opravené chyby čekající na zopakování: id věty → [přihrádka 1–3, den dalšího opakování] */
  mistakeReview?: Record<string, [number, string]>;
  /** Den, kdy uživatel naposledy dostal XP za Větu dne */
  dailyChallengeDate?: string;
  mistakeWords: string[];
  calmMode: boolean;
  dailyGoalTarget: DailyGoalPace;
  todayCompletedCount: number;
  /** Den, kdy se dnešní opakování slovíček započítalo do denního cíle (po jazycích) */
  reviewDoneDate?: string;
  lastLessonDate: string;
  createdAt: string;
  /** Admin panel: den poslední návštěvy (posílá jen users.php list) */
  lastSeen?: string;
  patron?: boolean;
  leaderboardPublic?: boolean;
  streakFreezes?: number;
  reminderEmail?: boolean;
  /** E-mail po 7 a 30 dnech bez učení (výchozí zapnuto, vypnout = false) */
  inactiveEmail?: boolean;
  /** Týdenní souhrn o dětech e-mailem rodiči (výchozí zapnuto, vypnout = false) */
  parentWeekly?: boolean;
  /** týdenní přehled o vlastním učení (neděle, jen v týdnech s lekcí) */
  learnerWeekly?: boolean;
  /** Testovací účet: nepočítá se do statistiky ani žebříčku (nastavuje jen Admin) */
  testAccount?: boolean;
  seenIntros?: string[];
  ageConfirmedAt?: string;
  /** postup po jazycích (viz COURSE_FIELDS); nahoře je vždy postup aktivního jazyka */
  courses?: Record<string, any>;
  /** XP aktivního jazyka = xp + courseXpOffset (xp nahoře je součet všech jazyků) */
  courseXpOffset?: number;
  /** Učivo ze školy: ucivo[kurz][téma] = {l: hotové lekce 1–3, t: test splněn} */
  ucivo?: Record<string, Record<string, { l: number[]; t: 0 | 1 }>>;
}

interface ChangelogEntry {
  id: string;
  version: string;
  date: string;
  title: string;
  badge: string;
  highlights: string[];
}

type BugCategory =
  | 'Gramatika/Věta'
  | 'Vzhled/UI'
  | 'Účet/Přihlášení'
  | 'Jiné';

interface BugComment {
  id: string;
  authorName: string;
  authorRole: UserRole;
  text: string;
  createdAt: string;
}

interface BugReport {
  id: string;
  reporterEmail: string;
  reporterName: string;
  category: BugCategory;
  description: string;
  screenshotDataUrl?: string;
  status: 'Nové / V řešení' | 'Vyřešeno' | 'Zamítnuto';
  createdAt: string;
  resolvedAt?: string;
  comments?: BugComment[];
  rejectReason?: string | null;
  hiddenBy?: string[];
}

const BUG_REJECT_REASONS = [
  'Nejde o chybu – aplikace se v tomto místě chová záměrně takto.',
  'Věta nebo slovíčko jsou správně – ověřili jsme je.',
  'Chybu se nám nepodařilo zopakovat.',
  'Duplicitní hlášení – stejnou věc už řešíme.',
  'Hlášení neobsahuje dost informací, abychom ho mohli prověřit.',
  'Problém je mimo aplikaci (prohlížeč, zařízení nebo připojení).'
];

type EmailDispatchType =
  | 'bug_submitted'
  | 'bug_resolved'
  | 'welcome_general'
  | 'confirmation'
  | 'resolved';

interface EmailNotificationLog {
  id: string;
  from?: string;
  to: string;
  subject: string;
  body: string;
  sentAt: string;
  type: EmailDispatchType;
  deliveryStatus?: 'sent_php' | 'preview_fallback';
}

// ============================================================================
// RBAC ROLE CONFIGURATION & PERMISSIONS
// ============================================================================
const ROLE_CONFIG: Record<
  UserRole,
  {
    label: string;
    badgeClass: string;
    description: string;
    canAccessStaffArea: boolean;
    canViewBugs: boolean;
    canCommentBugs: boolean;
    canResolveBugs: boolean;
    canEditLessons: boolean;
    canEditSentences: boolean;
    canCreateLevels: boolean;
    canManageVocab: boolean;
    canEditVocab: boolean;
    canManageUsers: boolean;
    canPublishNews: boolean;
    allLessonsUnlocked: boolean;
    unlockAllLessons: boolean;
  }
> = {
  Uživatel: {
    label: 'Uživatel',
    badgeClass:
      'bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    description: 'Standardní studijní přístup k lekcím a Trezoru slovíček.',
    canAccessStaffArea: false,
    canViewBugs: false,
    canCommentBugs: false,
    canResolveBugs: false,
    canEditLessons: false,
    canEditSentences: false,
    canCreateLevels: false,
    canManageVocab: false,
    canEditVocab: false,
    canManageUsers: false,
    canPublishNews: false,
    allLessonsUnlocked: false,
    unlockAllLessons: false
  },
  Učitel: {
    label: 'Učitel',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950/90 dark:text-sky-200 dark:border-sky-700',
    description: 'Učitelský účet: vytváří kvízy pro třídu (živě i na doma) a vede školní třídy.',
    canAccessStaffArea: false,
    canViewBugs: false,
    canCommentBugs: false,
    canResolveBugs: false,
    canEditLessons: false,
    canEditSentences: false,
    canCreateLevels: false,
    canManageVocab: false,
    canEditVocab: false,
    canManageUsers: false,
    canPublishNews: false,
    allLessonsUnlocked: false,
    unlockAllLessons: false
  },
  Dítě: {
    label: 'Dítě',
    badgeClass:
      'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/90 dark:text-amber-200 dark:border-amber-700',
    description: 'Dětský profil: jen učení, bez veřejných funkcí.',
    canAccessStaffArea: false,
    canViewBugs: false,
    canCommentBugs: false,
    canResolveBugs: false,
    canEditLessons: false,
    canEditSentences: false,
    canCreateLevels: false,
    canManageVocab: false,
    canEditVocab: false,
    canManageUsers: false,
    canPublishNews: false,
    allLessonsUnlocked: false,
    unlockAllLessons: false
  },
  Host: {
    label: 'Host',
    badgeClass:
      'bg-slate-100 text-slate-600 border-slate-300 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
    description: 'Neregistrovaný návštěvník v režimu hosta.',
    canAccessStaffArea: false,
    canViewBugs: false,
    canCommentBugs: false,
    canResolveBugs: false,
    canEditLessons: false,
    canEditSentences: false,
    canCreateLevels: false,
    canManageVocab: false,
    canEditVocab: false,
    canManageUsers: false,
    canPublishNews: false,
    allLessonsUnlocked: false,
    unlockAllLessons: false
  },
  Helfer: {
    label: 'Helfer',
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950/90 dark:text-sky-200 dark:border-sky-700',
    description:
      'Pomocník (Supporter): vidí seznam nahlášených chyb, může k nim přidávat interní komentáře a testovat všechny lekce A1–C1.',
    canAccessStaffArea: true,
    canViewBugs: true,
    canCommentBugs: true,
    canResolveBugs: false,
    canEditLessons: false,
    canEditSentences: false,
    canCreateLevels: false,
    canManageVocab: false,
    canEditVocab: false,
    canManageUsers: false,
    canPublishNews: false,
    allLessonsUnlocked: true,
    unlockAllLessons: true
  },
  Korektor: {
    label: 'Korektor',
    badgeClass:
      'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/90 dark:text-amber-200 dark:border-amber-700',
    description:
      'Korektor (Proofreader): přístup do vizuálního Editoru lekcí a vět pro opravu překlepů, českých zadání a nápověd + kontrola Trezoru slovíček.',
    canAccessStaffArea: true,
    canViewBugs: false,
    canCommentBugs: false,
    canResolveBugs: false,
    canEditLessons: true,
    canEditSentences: true,
    canCreateLevels: false,
    canManageVocab: true,
    canEditVocab: true,
    canManageUsers: false,
    canPublishNews: false,
    allLessonsUnlocked: true,
    unlockAllLessons: true
  },
  Editor: {
    label: 'Editor',
    badgeClass:
      'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/90 dark:text-emerald-200 dark:border-emerald-700',
    description:
      'Editor obsahu: plný přístup do Editoru lekcí a vět (může tvořit nové úrovně, přidávat věty) i správy databáze slovíček + odemčené všechny lekce.',
    canAccessStaffArea: true,
    canViewBugs: true,
    canCommentBugs: true,
    canResolveBugs: false,
    canEditLessons: true,
    canEditSentences: true,
    canCreateLevels: true,
    canManageVocab: true,
    canEditVocab: true,
    canManageUsers: false,
    canPublishNews: false,
    allLessonsUnlocked: true,
    unlockAllLessons: true
  },
  Admin: {
    label: 'Admin',
    badgeClass:
      'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950/90 dark:text-purple-200 dark:border-purple-700',
    description:
      'Administrátor: plná oprávnění – správa uživatelů a přiřazování rolí, řešení chyb s e-maily, publikace novinek a kompletní editace obsahu.',
    canAccessStaffArea: true,
    canViewBugs: true,
    canCommentBugs: true,
    canResolveBugs: true,
    canEditLessons: true,
    canEditSentences: true,
    canCreateLevels: true,
    canManageVocab: true,
    canEditVocab: true,
    canManageUsers: true,
    canPublishNews: true,
    allLessonsUnlocked: true,
    unlockAllLessons: true
  }
};

function normalizeRole(rawRole?: string): UserRole {
  if (!rawRole) return 'Uživatel';
  if (rawRole === 'admin' || rawRole === 'Admin') return 'Admin';
  if (rawRole === 'guest' || rawRole === 'Host') return 'Host';
  if (rawRole === 'Dítě') return 'Dítě';
  if (rawRole === 'Učitel') return 'Učitel';
  if (rawRole === 'Helfer') return 'Helfer';
  if (rawRole === 'Korektor') return 'Korektor';
  if (rawRole === 'Editor') return 'Editor';
  return 'Uživatel';
}

// ============================================================================
// COLOR-CODED GERMAN ARTICLES (der = Blue, die = Pink/Red, das = Green)
// ============================================================================
const ARTICLE_GENDER_STYLES: Record<
  'der' | 'die' | 'das',
  {
    badgeClass: string;
    label: string;
  }
> = {
  der: {
    badgeClass:
      'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950 dark:text-sky-200 dark:border-sky-700',
    label: 'der (mužský rod)'
  },
  die: {
    badgeClass:
      'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950 dark:text-rose-200 dark:border-rose-700',
    label: 'die (ženský rod)'
  },
  das: {
    badgeClass:
      'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-200 dark:border-emerald-700',
    label: 'das (střední rod)'
  }
};

function formatArticleNoteToString(
  note?:
    | {
        article: 'der' | 'die' | 'das';
        noun: string;
        cz: string;
      }
    | string
): string {
  if (!note) return '';
  if (typeof note === 'string') return note;
  return `${note.article} ${note.noun} (${note.cz})`;
}

