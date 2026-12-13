// Kvízy pro malé: velké slovo s čtením a obrázková odpověď (používá app/04c-kvizy.tsx)
function KidQuizWord({ word, auto = true }: { word: string; auto?: boolean }) {
  const say = () => kidPlay([word], 'en-GB');
  useEffect(() => {
    if (auto) say(); // při zobrazení otázky se slovo přečte samo (v živé hře jen na tabuli učitele)
  }, [word]);
  return (
    <div className="flex items-center justify-center gap-3">
      <span className="text-4xl sm:text-5xl font-black text-slate-800 dark:text-white break-words">{word}</span>
      <button type="button" onClick={say} className="shrink-0 p-3 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 cursor-pointer" aria-label="Přečíst slovo">
        <Volume2 size={28} />
      </button>
    </div>
  );
}

/** Klepnutí dítěte „odemkne“ řeč (iPad jinak potom nečte samo) */
const kidSpeechUnlock = () => {
  try {
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(''));
  } catch {
    // bez řeči se dá hrát dál
  }
};

/** Obrázek odpovědi v kvízu pro malé (čtverec) */
function KidQuizPic({ id }: { id: string }) {
  return (
    <span className="block w-full" style={{ aspectRatio: '1 / 1', maxWidth: 160 }}>
      <KidPic id={id} />
    </span>
  );
}

// ----------------------------------------------------------------------------
// Učitel: kvíz pro malé z tématu a jeho úprava
// ----------------------------------------------------------------------------
/** Všechna slova se svými obrázky (obrázek → slovo) */
/** Hvězdičky za kvíz: vše správně 3, aspoň polovina 2, jinak 1, nic správně 0 */
const kidQuizStars = (correct: number, total: number): 0 | 1 | 2 | 3 =>
  correct <= 0 ? 0 : correct >= total ? 3 : correct * 2 >= total ? 2 : 1;

const kidAllWords = (): KidWord[] => KIDS_COURSES.en.topics.flatMap((t) => t.words);
const kidWordOfPic = (pic: string) => kidAllWords().find((w) => w.pic === pic)?.word;

/** Správný obrázek ke slovu, žádný jiný se stejným slovem (orange barva × orange-fruit), bez opakování */
function kidPicChoiceOk(word: string, pics: string[]): boolean {
  return new Set(pics).size === pics.length && pics.filter((p) => kidWordOfPic(p) === word).length === 1;
}

/** Kvíz z tématu: ke každému slovu správný obrázek + 2 jiné z téhož tématu, náhodné pořadí */
function buildKidQuiz(topic: KidTopic): QuizQ[] {
  const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
  return topic.words.map((w) => {
    const o = shuffle([w.pic, ...shuffle(topic.words.filter((x) => x.word !== w.word)).slice(0, 2).map((x) => x.pic)]);
    return { k: 'pic', p: w.word, o, c: o.indexOf(w.pic), t: 30 };
  });
}

const kidTopicOfPic = (pic: string) => KIDS_COURSES.en.topics.find((t) => t.words.some((w) => w.pic === pic))!;
/** Obrázky, které lze přidat jako špatnou odpověď: jiné slovo než otázka, žádný už použitý obrázek ani slovo mezi špatnými; nejdřív z tématu slova */
function kidWrongCandidates(word: string, correctPic: string, wrong: string[]): KidWord[] {
  const usedWords = [word, ...wrong.map((x) => kidWordOfPic(x))];
  const ok = (w: KidWord) => w.pic !== correctPic && !wrong.includes(w.pic) && !usedWords.includes(w.word);
  const own = kidTopicOfPic(correctPic).words.filter(ok);
  return [...own, ...kidAllWords().filter((w) => ok(w) && !own.includes(w))];
}
function kidQuestionFor(w: KidWord, wrongCount = 2, keep: string[] = [], at = Math.floor(Math.random() * (wrongCount + 1))): QuizQ {
  const wrong = keep.filter((x) => kidWordOfPic(x) !== w.word && x !== w.pic).slice(0, wrongCount);
  while (wrong.length < wrongCount) wrong.push(kidWrongCandidates(w.word, w.pic, wrong).sort(() => Math.random() - 0.5)[0].pic);
  return { k: 'pic', p: w.word, o: [...wrong.slice(0, at), w.pic, ...wrong.slice(at)], c: at, t: 30 };
}

function KidQuizEditor({ initial, onSaved, onCancel }: { initial: QuizItem | null; onSaved: () => void; onCancel: () => void }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [qs, setQs] = useState<QuizQ[] | null>(initial ? initial.questions : null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const input = 'w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-bold text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500';
  const words = kidAllWords();

  if (!qs)
    return (
      <div className="space-y-3">
        <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Vyber téma. Kvíz se sestaví sám a můžeš ho před uložením upravit.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {KIDS_COURSES.en.topics.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTitle(t.title);
                setQs(buildKidQuiz(t));
              }}
              className={`${QUIZ_CARD} p-3 flex flex-col items-center gap-2 cursor-pointer font-black text-slate-800 dark:text-white`}
            >
              <span className="block w-16 h-16">
                <KidPic id={t.pic} />
              </span>
              {t.title}
            </button>
          ))}
        </div>
        <button type="button" onClick={onCancel} className={`w-full py-3 rounded-2xl ${QUIZ_BTN_GREY}`}>
          Zpět
        </button>
      </div>
    );

  const setWrong = (i: number, k: number, pic: string) => setQs((prev) => prev!.map((q, n) => (n === i ? { ...q, o: q.o.map((x, m) => (m === k ? pic : x)) } : q)));
  const save = async () => {
    if (!qs.every((q) => kidPicChoiceOk(q.p, q.o) && kidWordOfPic(q.o[q.c]) === q.p)) {
      setMsg('Některá otázka nemá správné obrázky. Zkontroluj výběr slova a špatných odpovědí.');
      return;
    }
    setBusy(true);
    setMsg('');
    try {
      await srmaApi('quiz.php?action=save', { id: initial?.id, title, course: 'en-deti', level: 'A1', questions: qs.map(({ p, o, c, t }) => ({ k: 'pic', p, o, c, t })) });
      onSaved();
    } catch (e) {
      setMsg(errText(e, 'Kvíz se nepodařilo uložit.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className={`${QUIZ_CARD} p-5 space-y-3`}>
        <label htmlFor="quiz-title" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Název kvízu
        </label>
        <input id="quiz-title" value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} className={input} />
      </div>
      {qs.map((q, i) => {
        const wrong = q.o.filter((_, k) => k !== q.c);
        return (
          <div key={i} className={`${QUIZ_CARD} p-4 space-y-2`} data-kq={i}>
            <div className="flex items-center justify-between gap-2">
              <select
                value={q.o[q.c]}
                onChange={(e) => {
                  const w = words.find((x) => x.pic === e.target.value)!;
                  setQs((prev) => prev!.map((x, n) => (n === i ? { ...kidQuestionFor(w, wrong.length, wrong, q.c), t: x.t } : x)));
                }}
                aria-label={`Slovo otázky ${i + 1}`}
                className="min-w-0 flex-1 px-2 py-1 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-black text-slate-800 dark:text-white"
              >
                {words.map((w) => (
                  <option key={w.pic} value={w.pic}>
                    {w.word} – {w.cz} ({kidTopicOfPic(w.pic).title})
                  </option>
                ))}
              </select>
              <button type="button" disabled={qs.length <= 1} onClick={() => setQs((prev) => prev!.filter((_, n) => n !== i))} className="p-1.5 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 cursor-pointer disabled:opacity-40" aria-label={`Smazat otázku ${i + 1}`}>
                <Trash2 size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {q.o.map((pic, k) => (
                <div key={k} className={`p-2 rounded-2xl border-2 space-y-1 ${k === q.c ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60' : 'border-slate-200 dark:border-slate-700'}`}>
                  <KidQuizPic id={pic} />
                  {k === q.c ? (
                    <p className="text-xs font-black text-emerald-700 dark:text-emerald-300 text-center">✓ správně</p>
                  ) : (
                    <div className="flex items-center gap-1">
                      <select value={pic} onChange={(e) => setWrong(i, k, e.target.value)} aria-label={`Špatná odpověď ${k + 1} u otázky ${i + 1}`} className="min-w-0 flex-1 px-1 py-1 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-black text-slate-600 dark:text-slate-300">
                        {words
                          .filter((w) => w.pic === pic || kidWrongCandidates(q.p, q.o[q.c], wrong.filter((x) => x !== pic)).includes(w))
                          .map((w) => (
                            <option key={w.pic} value={w.pic}>
                              {w.word} ({w.cz})
                            </option>
                          ))}
                      </select>
                      {q.o.length > 3 && (
                        <button type="button" onClick={() => setQs((prev) => prev!.map((x, n) => (n === i ? { ...x, o: x.o.filter((_, m) => m !== k), c: k < x.c ? x.c - 1 : x.c } : x)))} className="p-1 rounded-xl text-rose-500 cursor-pointer" aria-label={`Odebrat obrázek ${k + 1} u otázky ${i + 1}`}>
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {q.o.length < 4 && (
              <button type="button" aria-label="Přidat obrázek" onClick={() => setQs((prev) => prev!.map((x, n) => (n === i ? { ...x, o: [...x.o, kidWrongCandidates(x.p, x.o[x.c], wrong)[0].pic] } : x)))} className={`px-3 py-1.5 rounded-2xl text-xs ${QUIZ_BTN_GREY}`}>
                ＋ obrázek
              </button>
            )}
          </div>
        );
      })}
      <button
        type="button"
        disabled={qs.length >= 40}
        onClick={() => setQs((prev) => [...prev!, kidQuestionFor(words.find((w) => !prev!.some((q) => q.p === w.word)) || words[0])])}
        className={`w-full py-3 rounded-2xl ${QUIZ_BTN_GREY}`}
      >
        ＋ Přidat otázku
      </button>
      {msg && <p className="text-sm font-bold text-center text-slate-600 dark:text-slate-300">{msg}</p>}
      <div className="flex gap-2">
        <button type="button" onClick={onCancel} className={`flex-1 py-3 rounded-2xl ${QUIZ_BTN_GREY}`}>
          Zpět
        </button>
        <button type="button" disabled={busy || !title.trim()} onClick={save} className={`flex-[2] py-3 rounded-2xl ${QUIZ_BTN_GREEN}`}>
          Uložit kvíz
        </button>
      </div>
    </div>
  );
}
