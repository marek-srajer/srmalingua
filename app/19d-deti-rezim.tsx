// Dětský režim: domov, lekce (obrázky a slova, bez srdíček), odměna. Vždy světlý vzhled, styly .kid-* v tools/srma-extra.css.
type KidTask = { kind: 'pic2word' | 'word2pic' | 'match' | 'opp'; words: KidWord[]; answer: number; cue?: KidWord; key?: string };

const KID_TASK_KINDS: KidTask['kind'][] = ['pic2word', 'word2pic', 'pic2word', 'match', 'word2pic', 'pic2word'];
/** Česky: 1 hvězdička, 2–4 hvězdičky, 0 a 5+ hvězdiček */
const kidStarsText = (n: number) => `${n} ${n === 1 ? 'hvězdička' : n >= 2 && n <= 4 ? 'hvězdičky' : 'hvězdiček'}`;
const EMPTY_KIDS: KidProgress = { course: 'en', topics: {}, stickers: [], stars: 0 };

const KID_STAR_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z" fill="#FFC93C" stroke="#D99A00" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const KID_STAR_OFF_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z" fill="#ECE3D6" stroke="#DAD1C3" stroke-width="1.6" stroke-linejoin="round"/></svg>';

/** Úlohy jedné lekce: 6 úloh, každá lekce téma začíná u jiných slov, odpovědi se míchají */
function buildKidLesson(topic: KidTopic, lessonIndex: number, rng: () => number): KidTask[] {
  const all = topic.words;
  const n = all.length;
  return KID_TASK_KINDS.slice(0, KID_TASKS_PER_LESSON).map((kind, i) => {
    const target = all[(lessonIndex * 3 + i) % n];
    const others = shuffleWith(all.filter((w) => w.word !== target.word), rng);
    if (kind === 'match') {
      const pairs = shuffleWith([target, ...others.slice(0, 3)], rng);
      return { kind, words: pairs, answer: pairs.indexOf(target) };
    }
    const words = shuffleWith([target, ...others.slice(0, kind === 'pic2word' ? 2 : 3)], rng);
    return { kind, words, answer: words.indexOf(target), key: `${topic.id}|${target.word}` };
  });
}

/** Chybovníček: „idTématu|slovo“ → slovo a jeho téma (téma kurzu nebo Protiklady); neznámé se vynechá */
function kidReviewWords(course: KidCourse, keys: string[]): { key: string; topic: KidTopic; word: KidWord }[] {
  return keys.flatMap((key) => {
    const [tid, w] = key.split('|');
    const topic = tid === KID_OPP_TOPIC.id ? KID_OPP_TOPIC : course.topics.find((t) => t.id === tid);
    const word = topic && topic.words.find((x) => x.word === w);
    return topic && word ? [{ key, topic, word }] : [];
  });
}

/** Lekce „Zopakuj si“: 3–6 úloh obrázek↔slovo ze slov, ve kterých se dítě spletlo; chytáky z téhož tématu */
function buildKidReview(items: { key: string; topic: KidTopic; word: KidWord }[], rng: () => number): KidTask[] {
  const list = shuffleWith(items, rng);
  return Array.from({ length: Math.min(KID_TASKS_PER_LESSON, Math.max(3, list.length)) }, (_, i) => {
    const { key, topic, word } = list[i % list.length];
    const kind: KidTask['kind'] = i % 2 ? 'word2pic' : 'pic2word';
    const others = shuffleWith(topic.words.filter((w) => w.word !== word.word), rng);
    const words = shuffleWith([word, ...others.slice(0, kind === 'pic2word' ? 2 : 3)], rng);
    return { kind, words, answer: words.indexOf(word), key };
  });
}

function KidPic({ id, className }: { id: string; className?: string }) {
  return <span className={className} style={{ display: 'block', width: '100%', height: '100%' }} dangerouslySetInnerHTML={{ __html: KID_PICS[id] || '' }} />;
}

function KidSvg({ html, className }: { html: string; className?: string }) {
  return <span className={className} style={{ display: 'inline-flex' }} dangerouslySetInnerHTML={{ __html: html }} />;
}

function KidHome({
  kids,
  course,
  onPlay,
  taskTopic
}: {
  kids: KidProgress;
  course: KidCourse;
  onPlay: (topicId: string) => void;
  taskTopic?: string;
}) {
  // všechna témata otevřená – dítě nebo rodič si vybere samo
  const next = course.topics.find((t) => (kids.topics[t.id]?.lessons || 0) < KID_LESSONS_PER_TOPIC) || course.topics[0];
  const nextDone = kids.topics[next.id]?.lessons || 0;
  return (
    <>
      <div className="kid-topics">
        {course.topics.map((t, i) => tile(t, i))}
      </div>
      {course.id === 'en' && (
        <div>
          <p style={{ margin: '0 0 8px', fontWeight: 900 }}>Hry</p>
          <div className="kid-topics">{tile(KID_OPP_TOPIC, 2, true)}{tile(KID_PEX_TOPIC, 3, true)}{KID_GAME_TOPICS.map((t, i) => tile(t, i, true))}</div>
        </div>
      )}
      <div className="kid-center">
        <button type="button" className="kid-big" data-kid-play="" onClick={() => onPlay(next.id)}>
          Hrát: {next.title} {Math.min(nextDone + 1, KID_LESSONS_PER_TOPIC)}
        </button>
      </div>
      {kids.stickers.length > 0 && (
        <div>
          <p style={{ margin: '0 0 8px', fontWeight: 900 }}>Moje nálepky</p>
          <div className="kid-stickers">
            {kids.stickers.map((s) => <span key={s} className="kid-sticker-sm"><KidPic id={s} /></span>)}
          </div>
        </div>
      )}
    </>
  );
  function tile(t: KidTopic, i: number, game = false) {
          const done = Math.min(KID_LESSONS_PER_TOPIC, kids.topics[t.id]?.lessons || 0);
          return (
            <button
              key={t.id}
              type="button"
              data-kid-topic={game ? undefined : t.id}
              data-kid-game={game ? t.id : undefined}
              onClick={() => onPlay(t.id)}
              data-kid-task-topic={taskTopic === t.id ? '1' : undefined}
              style={taskTopic === t.id ? { outline: '4px solid #FFC93C', outlineOffset: 2 } : undefined}
              className={`kid-topic kid-t${i % 4}`}
            >
              <span className="ico"><KidPic id={t.pic} /></span>
              <span>
                <span className="kid-title">{t.title}</span>
                {taskTopic === t.id && <span data-kid-task-badge="" style={{ display: 'inline-block', marginLeft: 8, padding: '2px 10px', borderRadius: 12, background: '#FFC93C', fontSize: 13, fontWeight: 900 }}>Úkol od učitele</span>}
                <p>{game ? KID_GAME_DESC[t.id] : t.words.slice(0, 3).map((w) => w.word).join(', ') + '…'}</p>
                <span className="kid-dots" aria-label={`Hotovo ${done} z ${KID_LESSONS_PER_TOPIC}`}>
                  {Array.from({ length: KID_LESSONS_PER_TOPIC }, (_, k) => <i key={k} className={k < done ? 'on' : ''} />)}
                </span>
              </span>
            </button>
          );
  }
}

/** „Mám kód od učitele“: dítě se kódem přidá do dětské třídy */
function KidJoinClass({ onJoined, onQuiz }: { onJoined: () => void; onQuiz: (code: string) => void }) {
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const join = async () => {
    if (/^\d{6}$/.test(code)) {
      kidSpeechUnlock();
      onQuiz(code);
      setCode('');
      return;
    }
    setBusy(true);
    setMsg('');
    try {
      await srmaApi('classes.php?action=join', { code });
      const o = await srmaApi<{ member: SchoolClass | null }>('classes.php?action=overview');
      setMsg(`Jsi ve třídě ${o.member?.name || ''}!`.replace(' !', '!'));
      setCode('');
      onJoined();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Nepovedlo se. Zkus to znovu.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <div data-kid-join="" style={{ display: 'grid', gap: 8, padding: 14, borderRadius: 20, background: '#fff', border: '2px solid #ECE3D6' }}>
      <p style={{ margin: 0, fontWeight: 900 }}>Mám kód od učitele</p>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input
          data-kid-join-code=""
          value={code}
          maxLength={6}
          autoCapitalize="characters"
          aria-label="Kód od učitele"
          placeholder="K7PQ2M"
          onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
          style={{ flex: 1, minWidth: 120, fontSize: 20, fontWeight: 900, letterSpacing: 4, padding: '10px 12px', borderRadius: 14, border: '2px solid #ECE3D6', textTransform: 'uppercase' }}
        />
        <button type="button" data-kid-join-btn="" className="kid-small" disabled={busy || code.length !== 6} onClick={join}>
          Přidat se
        </button>
      </div>
      {msg && <p data-kid-join-msg="" role="status" style={{ margin: 0, fontWeight: 900 }}>{msg}</p>}
    </div>
  );
}

const KID_SPEAKER_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>';

function KidLesson({
  tasks,
  speech,
  stars,
  onClose,
  onFinish
}: {
  tasks: KidTask[];
  speech: string;
  stars: number;
  onClose: () => void;
  onFinish: (mistakes: number, results: { key: string; miss: boolean }[]) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [solved, setSolved] = useState(false);
  const [wrong, setWrong] = useState<{ i: number; n: number } | null>(null);
  const [warned, setWarned] = useState(false); // v úloze byla chyba (hláška „Skoro!“)
  const [selected, setSelected] = useState<number | null>(null); // spojování: vybraný obrázek
  const [matched, setMatched] = useState<number[]>([]);
  const results = React.useRef<{ key: string; miss: boolean }[]>([]); // pro chybovníček: slovo a zda v úloze byla chyba
  const task = tasks[idx];
  const target = task.words[task.answer];
  const say = (w: string) => kidPlay([w], speech);

  useEffect(() => {
    const intro = kidPromptOnce(KID_PROMPT[task.kind]); // nejvýš jednou za hodinu
    const word = task.kind === 'word2pic' ? [target.word] : task.kind === 'opp' && task.cue ? [task.cue.word] : [];
    kidPlay([...intro, ...word], speech);
  }, [idx]);

  const miss = (i: number) => {
    setMistakes((m) => m + 1);
    setWarned(true);
    setWrong((w) => ({ i, n: (w?.n || 0) + 1 }));
  };
  const pickOption = (i: number) => {
    if (solved) return;
    const heard = task.kind === 'pic2word' ? [task.words[i].word] : [];
    if (i === task.answer) {
      kidPlay(task.kind === 'word2pic' || task.kind === 'opp' ? [target.word] : heard, speech);
      setWrong(null);
      setSolved(true);
    } else {
      kidPlay([...heard, 'cs:skoro'], speech);
      miss(i);
    }
  };
  const pickPair = (i: number) => {
    if (solved || matched.includes(i) || selected === null) return;
    if (i === selected) {
      say(task.words[i].word);
      const next = [...matched, i];
      setMatched(next);
      setSelected(null);
      setWrong(null);
      if (next.length === task.words.length) setSolved(true);
    } else {
      kidPlay(['cs:skoro'], speech);
      miss(i);
    }
  };
  const next = () => {
    if (task.key) results.current.push({ key: task.key, miss: warned });
    if (idx + 1 >= tasks.length) return onFinish(mistakes, results.current);
    setIdx(idx + 1);
    setSolved(false);
    setWarned(false);
    setWrong(null);
    setSelected(null);
    setMatched([]);
  };
  const wrongN = (i: number) => (wrong && wrong.i === i ? wrong.n : 0);
  const cls = (i: number, base: string, okFlag: boolean) =>
    `${base} ${okFlag ? 'ok' : ''} ${!solved && wrong?.i === i ? 'no' : ''}`;
  const percent = Math.round((idx / tasks.length) * 100);

  return (
    <div className="kid-wrap">
      <div className="kid-bar">
        <button type="button" className="kid-close" aria-label="Zavřít lekci" onClick={onClose}>×</button>
        <div className="kid-prog" role="progressbar" aria-valuemin={0} aria-valuemax={tasks.length} aria-valuenow={idx}><i style={{ width: `${percent}%` }} /></div>
        <span className="kid-stars"><KidSvg html={KID_STAR_SVG} />{stars}</span>
      </div>
      <div data-kid-task="" data-kind={task.kind} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {task.kind === 'pic2word' && (
          <>
            <p className="kid-q">Co je to?</p>
            <div className="kid-center">
              <button type="button" className="kid-hero" aria-label="Poslechni si slovo" onClick={() => say(target.word)}>
                <KidPic id={target.pic} />
              </button>
            </div>
            <div className="kid-opts">
              {task.words.map((w, i) => (
                <button
                  key={`${idx}-${i}-${wrongN(i)}`}
                  type="button"
                  data-opt={i}
                  {...(i === task.answer ? { 'data-correct': '' } : {})}
                  className={cls(i, 'kid-opt', solved && i === task.answer)}
                  onClick={() => pickOption(i)}
                >
                  {w.word}
                </button>
              ))}
            </div>
          </>
        )}
        {task.kind === 'word2pic' && (
          <>
            <div className="kid-center">
              <button type="button" className="kid-say" aria-label={`Přehrát slovo ${target.word}`} onClick={() => say(target.word)}>
                <KidSvg html={KID_SPEAKER_SVG} />
              </button>
              <p className="kid-q">Klepni na: {target.word}</p>
            </div>
            <div className="kid-pics">
              {task.words.map((w, i) => (
                <button
                  key={`${idx}-${i}-${wrongN(i)}`}
                  type="button"
                  data-opt={i}
                  aria-label={w.word}
                  {...(i === task.answer ? { 'data-correct': '' } : {})}
                  className={cls(i, 'kid-pic', solved && i === task.answer)}
                  onClick={() => pickOption(i)}
                >
                  <KidPic id={w.pic} />
                </button>
              ))}
            </div>
          </>
        )}
        {task.kind === 'opp' && task.cue && (
          <>
            <p className="kid-q">{task.cue.word} ↔ ?</p>
            <div className="kid-center">
              <button type="button" className="kid-hero" aria-label={`Poslechni si slovo ${task.cue.word}`} onClick={() => say(task.cue!.word)}>
                <KidPic id={task.cue.pic} />
              </button>
            </div>
            <div className="kid-pics">
              {task.words.map((w, i) => (
                <button
                  key={`${idx}-${i}-${wrongN(i)}`}
                  type="button"
                  data-opt={i}
                  aria-label={w.word}
                  {...(i === task.answer ? { 'data-correct': '' } : {})}
                  className={cls(i, 'kid-pic', solved && i === task.answer)}
                  onClick={() => pickOption(i)}
                >
                  <KidPic id={w.pic} />
                </button>
              ))}
            </div>
          </>
        )}
        {task.kind === 'match' && (
          <MatchTask
            task={task}
            selected={selected}
            matched={matched}
            wrong={wrong}
            onSelect={(i) => { setSelected(i); say(task.words[i].word); }}
            onPair={pickPair}
          />
        )}
      </div>
      <div className={`kid-feedback ${solved ? 'ok' : warned ? 'no' : ''}`} data-kid-feedback="" aria-live="polite">
        <span>
          {solved
            ? task.kind === 'match' ? 'Super! Všechno sedí.' : task.kind === 'opp' && task.cue ? `Super! ${task.cue.word} ↔ ${target.word}` : `Super! To je ${target.word}.`
            : warned ? 'Skoro! Zkus to znovu.' : task.kind === 'match' ? 'Klepni na obrázek a pak na jeho slovo.' : task.kind === 'opp' ? 'Najdi opak a klepni na něj.' : ''}
        </span>
        {solved && (
          <button type="button" className="kid-big" data-kid-next="" onClick={next}>
            {idx + 1 >= tasks.length ? 'Hotovo' : 'Dál'}
          </button>
        )}
      </div>
    </div>
  );
}

/** Spojování: obrázky vlevo, slova vpravo (v jiném pořadí); klepni na obrázek a pak na jeho slovo */
function MatchTask({
  task,
  selected,
  matched,
  wrong,
  onSelect,
  onPair
}: {
  task: KidTask;
  selected: number | null;
  matched: number[];
  wrong: { i: number; n: number } | null;
  onSelect: (i: number) => void;
  onPair: (i: number) => void;
}) {
  const wrongN = (i: number) => (wrong && wrong.i === i ? wrong.n : 0);
  const order = task.words.map((_, i) => i);
  // zamíchané tak, aby nebylo ani stejné, ani obrácené pořadí než vlevo
  const rightOrder = useMemo(() => {
    const o = [...order];
    for (let t = 0; t < 20; t++) {
      for (let k = o.length - 1; k > 0; k--) {
        const j = Math.floor(Math.random() * (k + 1));
        [o[k], o[j]] = [o[j], o[k]];
      }
      if (o.length < 3 || (o.some((v, k) => v !== k) && o.some((v, k) => v !== o.length - 1 - k))) break;
    }
    return o;
  }, [task]);
  return (
    <div className="kid-match">
      <div style={{ display: 'grid', gap: 14 }}>
        {order.map((i) => (
          <button
            key={i}
            type="button"
            data-pic-pair={i}
            aria-label={task.words[i].cz}
            disabled={matched.includes(i)}
            className={`kid-pic ${matched.includes(i) ? 'ok' : selected === i ? 'sel' : ''}`}
            onClick={() => onSelect(i)}
          >
            <KidPic id={task.words[i].pic} />
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gap: 14 }}>
        {rightOrder.map((i) => (
          <button
            key={`${i}-${wrongN(i)}`}
            type="button"
            data-word-pair={i}
            disabled={matched.includes(i)}
            className={`kid-opt ${matched.includes(i) ? 'ok' : ''} ${wrong?.i === i && !matched.includes(i) ? 'no' : ''}`}
            onClick={() => onPair(i)}
          >
            {task.words[i].word}
          </button>
        ))}
      </div>
    </div>
  );
}

function KidReward({
  stars,
  topic,
  newSticker,
  onHome
}: {
  stars: number;
  topic: KidTopic;
  newSticker: boolean;
  onHome: () => void;
}) {
  const label = stars === 1 ? '1 hvězdičku' : kidStarsText(stars);
  return (
    <div className="kid-wrap">
      <div className="kid-reward" data-kid-reward="" data-stars={stars}>
        <div className="kid-bigstars" aria-label={`${kidStarsText(stars)} ze 3`}>
          {[1, 2, 3].map((n) => <span key={n}><KidSvg html={n <= stars ? KID_STAR_SVG : KID_STAR_OFF_SVG} /></span>)}
        </div>
        <h2>Hotovo, výborně!</h2>
        <p style={{ margin: 0, color: '#6B7090' }}>Získáváš {label}{newSticker ? ' a novou nálepku do sbírky.' : '.'}</p>
        {newSticker && <div className="kid-sticker"><KidPic id={topic.pic} /></div>}
        <div className="kid-center">
          <button type="button" className="kid-big" data-kid-home-btn="" onClick={onHome}>Zpátky domů</button>
        </div>
      </div>
    </div>
  );
}

const KID_LOCK_SVG =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="3" fill="#6B7090"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#6B7090" stroke-width="2.4"/></svg>';

function KidApp({
  user,
  onSave,
  onLogout,
  onParentBack,
  saveError,
  guestClass
}: {
  user: UserAccount;
  onSave: (kids: KidProgress) => void;
  onLogout: () => void;
  onParentBack?: (user: UserAccount) => void;
  saveError?: boolean;
  guestClass?: { code: string; topicId: string | null };
}) {
  const [kids, setKids] = useState<KidProgress>(user.kids || EMPTY_KIDS);
  const course = KIDS_COURSES[kids.course] || KIDS_COURSES.en;
  const [play, setPlay] = useState<{ topic: KidTopic; lessonIndex: number; tasks: KidTask[]; review?: boolean; pex?: { word: KidWord; face: 'pic' | 'word' }[]; game?: KidGameData } | null>(null);
  const [reward, setReward] = useState<{ stars: number; topic: KidTopic; newSticker: boolean } | null>(null);
  const [askParent, setAskParent] = useState(false);
  const [taskTopic, setTaskTopic] = useState('');
  const [quizOpen, setQuizOpen] = useState('');
  const [quizDoneByMe, setQuizDoneByMe] = useState(false);
  const [quizCode, setQuizCode] = useState<string>(guestClass ? '' : QUIZ_LINK_CODE); // odkaz ?kviz=KÓD otevře kvíz hned
  const loadTaskTopic = () =>
    guestClass ? undefined : srmaApi<{ member: SchoolClass | null }>('classes.php?action=overview')
      .then((d) => {
        setTaskTopic(d.member?.topic || '');
        setQuizOpen(d.member?.quiz?.open ? d.member.quiz.code : '');
        setQuizDoneByMe(!!d.member?.quiz?.done);
      })
      .catch(() => undefined);
  useEffect(() => {
    loadTaskTopic();
  }, []);
  const name = guestClass ? user.kidName || '' : user.kidName || user.username;

  const start = (topicId: string) => {
    const topic = topicId === KID_OPP_TOPIC.id ? KID_OPP_TOPIC : topicId === KID_PEX_TOPIC.id ? KID_PEX_TOPIC : KID_GAME_TOPICS.find((t) => t.id === topicId) || course.topics.find((t) => t.id === topicId);
    if (!topic) return;
    if (KID_GAME_TOPICS.includes(topic)) {
      window.scrollTo(0, 0);
      setPlay({ topic, lessonIndex: 0, tasks: [], game: buildKidGame(topic.id, course, kids, seededRandom(Date.now())) });
      return;
    }
    if (topic === KID_PEX_TOPIC) {
      window.scrollTo(0, 0);
      setPlay({ topic, lessonIndex: 0, tasks: [], pex: buildKidPexeso(course, kids, seededRandom(Date.now())) });
      return;
    }
    const done = kids.topics[topicId]?.lessons || 0;
    const lessonIndex = done < KID_LESSONS_PER_TOPIC ? done : Math.floor(Math.random() * KID_LESSONS_PER_TOPIC);
    const rng = seededRandom(Date.now());
    window.scrollTo(0, 0); // dlaždice bývá dole na stránce, lekce má začít nahoře
    setPlay({ topic, lessonIndex, tasks: topic === KID_OPP_TOPIC ? buildKidOpposites(lessonIndex, rng) : buildKidLesson(topic, lessonIndex, rng) });
  };
  const reviewItems = kidReviewWords(course, Object.keys(kids.review || {}));
  const startReview = () => {
    if (reviewItems.length === 0) return;
    window.scrollTo(0, 0);
    setPlay({ topic: KID_REVIEW_TOPIC, lessonIndex: 0, tasks: buildKidReview(reviewItems, seededRandom(Date.now())), review: true });
  };
  const finish = (mistakes: number, results: { key: string; miss: boolean }[]) => {
    if (!play) return;
    const stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
    const t = kids.topics[play.topic.id] || { lessons: 0, stars: 0 };
    const lessons = Math.min(KID_LESSONS_PER_TOPIC, t.lessons + 1);
    const newSticker = !play.review && lessons >= KID_LESSONS_PER_TOPIC && !kids.stickers.includes(play.topic.pic);
    // chybovníček: spletené slovo musí dítě 2× uhodnout bez chyby; drží se nejvýš 30 posledních
    const review: Record<string, number> = { ...(kids.review || {}) };
    results.forEach(({ key, miss }) => {
      if (miss) {
        delete review[key];
        review[key] = 2;
      } else if (review[key]) {
        if (review[key] > 1) review[key] -= 1;
        else delete review[key];
      }
    });
    const next: KidProgress = {
      ...kids,
      stars: Math.min(99999, kids.stars + stars),
      topics: play.review ? kids.topics : { ...kids.topics, [play.topic.id]: { lessons, stars: Math.min(999, t.stars + stars) } },
      stickers: newSticker ? [...kids.stickers, play.topic.pic] : kids.stickers,
      review: Object.fromEntries(Object.entries(review).slice(-30))
    };
    setKids(next);
    if (!guestClass) onSave(next);
    setReward({ stars, topic: play.topic, newSticker });
    setPlay(null);
  };
  /** Hra z kvízu: hvězdičky jen poprvé za danou hru (id her, posledních 30) */
  const quizDone = (gameId: number, correct: number, total: number): number | null => {
    const done = kids.quizzes || [];
    if (!gameId || done.includes(gameId)) return null;
    const stars = kidQuizStars(correct, total);
    const next: KidProgress = { ...kids, stars: Math.min(99999, kids.stars + stars), quizzes: [...done, gameId].slice(-30) };
    setKids(next);
    onSave(next);
    return stars;
  };
  const backToParent = async (password: string) => {
    if (!(await flushProgressSaveNow())) throw new Error('Nepodařilo se uložit postup. Zkus to prosím znovu.');
    resetProgressSave();
    const r = await srmaApi<{ ok: boolean; user: UserAccount }>('kids.php?action=back', { password });
    onParentBack?.(r.user);
  };

  return (
    <div className="kid-app">
      {play ? (
        play.game?.color ? (
          <KidColorGame round={play.game.color} stars={kids.stars} onClose={() => setPlay(null)} onFinish={(m) => finish(m, [])} />
        ) : play.game?.balloons ? (
          <KidBalloonGame rounds={play.game.balloons} stars={kids.stars} onClose={() => setPlay(null)} onFinish={(m) => finish(m, [])} />
        ) : play.game?.house ? (
          <KidHouseGame round={play.game.house} stars={kids.stars} onClose={() => setPlay(null)} onFinish={(m) => finish(m, [])} />
        ) : play.game?.missing ? (
          <KidMissingGame rounds={play.game.missing} stars={kids.stars} onClose={() => setPlay(null)} onFinish={(m) => finish(m, [])} />
        ) : play.pex ? (
          <KidPexeso cards={play.pex} speech={course.speech} stars={kids.stars} onClose={() => setPlay(null)} onFinish={(m) => finish(m, [])} />
        ) : (
          <KidLesson tasks={play.tasks} speech={course.speech} stars={kids.stars} onClose={() => setPlay(null)} onFinish={finish} />
        )
      ) : reward ? (
        <KidReward stars={reward.stars} topic={reward.topic} newSticker={reward.newSticker} onHome={() => setReward(null)} />
      ) : (
        <div className="kid-wrap" data-kid-home="">
          {saveError && (
            <p role="status" data-kid-save-error="" className="text-xs font-bold text-amber-700 dark:text-amber-300 text-center">
              Nepodařilo se uložit, zkusíme to znovu.
            </p>
          )}
          <div className="kid-top">
            <div className="kid-hello">
              <span className="kid-avatar">{(name || '?').trim().charAt(0).toUpperCase()}</span>
              <span>{name ? `Ahoj, ${name}!` : 'Ahoj!'}</span>
            </div>
            <div className="kid-row">
              <span className="kid-stars" data-kid-stars="" aria-label={kidStarsText(kids.stars)}>
                <KidSvg html={KID_STAR_SVG} />{kids.stars}
              </span>
              {guestClass ? (
                <button type="button" className="kid-small" data-kid-guest-end="" onClick={onLogout}>Konec</button>
              ) : (
                <>
                  <button type="button" className="kid-small" title="Zpět na rodiče – chce heslo rodiče" onClick={() => setAskParent(true)}>
                    <KidSvg html={KID_LOCK_SVG} /> Rodič
                  </button>
                  <button type="button" className="kid-small" onClick={onLogout}>Odhlásit</button>
                </>
              )}
            </div>
          </div>
          {quizOpen && (
            <div data-kid-quiz-card="" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: 14, borderRadius: 20, background: '#fff', border: '2px solid #ECE3D6' }}>
              <p style={{ margin: 0, fontWeight: 900 }}>Kvíz od učitele</p>
              {quizDoneByMe ? <span style={{ fontWeight: 900 }}>Splněno ✓</span> : <button type="button" className="kid-small" data-kid-quiz-play="" onClick={() => { kidSpeechUnlock(); setQuizCode(quizOpen); }}>Hrát</button>}
            </div>
          )}
          {reviewItems.length > 0 && (
            <button type="button" data-kid-review="" onClick={startReview} className="kid-topic kid-t1">
              <span className="ico"><KidPic id={reviewItems[reviewItems.length - 1].word.pic} /></span>
              <span>
                <span className="kid-title">Zopakuj si</span>
                <p>{reviewItems.length === 1 ? '1 slovo, ve kterém' : `${reviewItems.length} ${reviewItems.length <= 4 ? 'slova' : 'slov'}, ve kterých`} ses spletl(a)</p>
              </span>
            </button>
          )}
          {!guestClass && (
            <KidAdvent
              kids={kids}
              speech={course.speech}
              onOpen={(day) => {
                const { y } = adventToday();
                const done = adventOpened(kids.advent, y);
                if (done.includes(day)) return;
                const next: KidProgress = { ...kids, stars: Math.min(99999, kids.stars + 1), advent: { y, d: [...done, day] } };
                setKids(next);
                onSave(next);
              }}
            />
          )}
          <KidHome kids={kids} course={course} onPlay={start} taskTopic={guestClass ? guestClass.topicId || '' : taskTopic} />
          {course === KIDS_COURSES.en && (
            <KidTales
              onStar={() => {
                const next: KidProgress = { ...kids, stars: Math.min(99999, kids.stars + 1) };
                setKids(next);
                onSave(next);
              }}
            />
          )}
          {!guestClass && <KidJoinClass onJoined={loadTaskTopic} onQuiz={setQuizCode} />}
        </div>
      )}
      {quizCode && <QuizPlayModal code={quizCode} currentUser={user} kidDone={quizDone} onClose={() => { setQuizCode(''); loadTaskTopic(); }} />}
      {askParent && <ParentPasswordModal title="Zpět na rodiče" onConfirm={backToParent} onClose={() => setAskParent(false)} />}
    </div>
  );
}
