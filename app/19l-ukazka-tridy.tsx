// ============================================================================
// UKÁZKOVÁ TŘÍDA pro školy (odkaz srma.cz/?ukazka-tridy): skutečný panel tříd (ClassPanel)
// s ukázkovými žáky, bez přihlášení. API tříd a kvízů obsluhuje classDemoApi (volá ho srmaApi),
// nic se neodesílá ani neukládá.
// ============================================================================
const CLASS_DEMO: boolean = (() => {
  try {
    return new URLSearchParams(window.location.search).has('ukazka-tridy');
  } catch {
    return false;
  }
})();

/** Datum před n dny (podle Prahy) */
const demoDay = (n: number) => {
  const [y, m, d] = isoToday().split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d - n)).toISOString().slice(0, 10);
};

function classDemoApi(path: string, body?: unknown): unknown {
  if (body !== undefined) throw new Error('V ukázce se nic neukládá. Založte si zdarma učitelský účet a vyzkoušejte to se svou třídou.');
  const lessons = (LESSONS_DATA as LessonNode[]).filter((l) => !/^gen-/.test(l.id));
  const task = lessons[2] ? { lessonId: lessons[2].id, title: lessons[2].title, due: demoDay(-3) } : null;
  const quiz = { code: '482915', title: 'Slovíčka: rodina a domov', open: true };
  const kidTopics = KIDS_COURSES.en.topics.slice(0, 4).map((t) => t.id);
  const owned = [
    { id: 1, name: '7.B – ' + COURSES[ACTIVE_COURSE].name.toLowerCase(), course: ACTIVE_COURSE, code: 'UKAZKA', students: 7, task, quiz },
    { id: 2, name: '3.A – angličtina pro malé', course: 'en-deti', code: 'MALI3A', students: 5, task: null, quiz: null, topic: kidTopics[1] }
  ];
  if (path.startsWith('classes.php?action=overview')) return { ok: true, owned, member: null };
  if (path.startsWith('classes.php?action=students')) {
    const id = Number(new URLSearchParams(path.split('?')[1]).get('id'));
    if (id === 2) {
      const kid = (name: string, grade: string, stars: number, done: number[]) => ({
        id: name.length, name, grade, stars, xp: 0, streak: 0, last: demoDay(done[0] ? 1 : 9), lessons: done.reduce((a, b) => a + b, 0),
        taskDone: false, topics: Object.fromEntries(kidTopics.map((t, i) => [t, done[i] || 0])),
        weeks: [{ lessons: 1, stars: 2 }, { lessons: 2, stars: 5 }, { lessons: 0, stars: 0 }, { lessons: done[1], stars: done[1] * 3 }]
      });
      return { ok: true, class: owned[1], students: [kid('Anička', '3. třída', 41, [3, 3, 2, 0]), kid('Kuba', '3. třída', 28, [3, 2, 0, 0]), kid('Ema', '3. třída', 52, [3, 3, 3, 1]), kid('Tonda', '3. třída', 9, [2, 0, 0, 0]), kid('Sára', '3. třída', 33, [3, 3, 1, 0])] };
    }
    const st = (n: number, name: string, xp: number, streak: number, last: number, lessons: number, taskDone: boolean, quizDone: boolean, weeks: number[]) => ({
      id: n, name, xp, streak, last: demoDay(last), lessons, taskDone, quizDone, weeks: weeks.map((l) => ({ lessons: l, xp: l * 25 }))
    });
    return {
      ok: true,
      class: owned[0],
      students: [
        st(1, 'Adam K.', 640, 12, 0, 14, true, true, [3, 4, 3, 4]),
        st(2, 'Bára N.', 820, 21, 0, 18, true, true, [4, 5, 4, 5]),
        st(3, 'Cyril P.', 150, 0, 9, 4, false, false, [2, 2, 0, 0]),
        st(4, 'Dana S.', 430, 5, 1, 10, true, false, [2, 3, 2, 3]),
        st(5, 'Ema T.', 275, 2, 2, 7, false, true, [1, 2, 2, 2]),
        st(6, 'Filip V.', 95, 0, 15, 3, false, false, [1, 1, 0, 0]),
        st(7, 'Gábina Z.', 560, 8, 0, 12, true, true, [3, 3, 3, 3])
      ]
    };
  }
  if (path.startsWith('quiz.php?action=mine')) return { ok: true, games: [{ code: quiz.code, title: quiz.title, mode: 'self', status: 'open', course: ACTIVE_COURSE }] };
  throw new Error('V ukázce tohle nejde. Založte si zdarma učitelský účet.');
}

function ClassDemoView() {
  const teacher = hydrateUserAccount({ id: 'ukazka', username: 'Ukázkový učitel', email: 'ukazka@srma.cz', role: 'Učitel' } as Partial<UserAccount>);
  return (
    <div data-class-demo="" className="min-h-screen bg-slate-50 dark:bg-slate-950 px-4 py-6">
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 border-b-4 space-y-3">
          <p className="text-xs font-black uppercase tracking-wider text-violet-600 dark:text-violet-300">Ukázka pro učitele</p>
          <h1 className="text-2xl font-black text-slate-800 dark:text-white">Takhle vypadá třída v SrmaLingua</h1>
          <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
            Rozklikněte třídu a podívejte se na postup žáků po týdnech, zadaný úkol a kvíz na doma. Žáci se do třídy přidají šestimístným kódem, učitel vidí jen jejich přezdívky. Data jsou smyšlená a nic se tu neukládá.
          </p>
          <div className="flex flex-wrap gap-2">
            <a href="/?kurz=en" className="px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-black border-b-4 border-emerald-700">Založit účet zdarma</a>
            <a href="/pro-ucitele/" className="px-4 py-2.5 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 border-b-4 text-sm font-black text-slate-700 dark:text-slate-200">Jak to funguje pro učitele</a>
          </div>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">O učitelský účet požádáte po registraci v Profilu. Aplikace je zdarma a bez reklam.</p>
        </div>
        <ClassPanel currentUser={teacher} />
      </div>
    </div>
  );
}
