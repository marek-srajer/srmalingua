// ============================================================================
// DĚTSKÉ HRY (angličtina pro malé): Vybarvi podle poslechu, Chyť balónek, Co zmizelo?
// Postup jako téma (kids.topics.<id>), hvězdičky a nálepka po 3 hrách jako u pexesa.
// Zvuk: věty „Colour the … …!“ a slovíčka hlasem Lily, české pokyny hlasem Nina (nejvýš jednou za hodinu).
// ============================================================================
const KID_COLOR_TOPIC: KidTopic = { id: 'vybarvi', title: 'Vybarvi', pic: 'crayons', words: [] };
const KID_BALLOON_TOPIC: KidTopic = { id: 'balonky', title: 'Chyť balónek', pic: 'balloons', words: [] };
const KID_MISSING_TOPIC: KidTopic = { id: 'zmizelo', title: 'Co zmizelo?', pic: 'peek', words: [] };
// Chyť balónek je dočasně vypnutý (Marek 4. 12. 2026: bugovala); zpět = vrátit KID_BALLOON_TOPIC do seznamu
const KID_GAME_TOPICS = [KID_COLOR_TOPIC, KID_MISSING_TOPIC];
const KID_GAME_DESC: Record<string, string> = {
  pexeso: 'najdi obrázek a jeho slovo',
  protiklady: 'big ↔ small, day ↔ night…',
  vybarvi: 'poslouchej a vybarvi obrázek',
  balonky: 'chyť balónek se slovem',
  zmizelo: 'zapamatuj si obrázky'
};

const KID_INK = 'stroke="#262A4A" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
// obrázky her (dlaždice a nálepky)
Object.assign(KID_PICS, {
  crayons: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="pastelky"><g ${KID_INK}><path d="M22 92 L62 22 L76 30 L36 100 Z" fill="#E05252"/><path d="M62 22 L70 10 L76 30 Z" fill="#F3D4AE"/><path d="M44 98 L84 28 L98 36 L58 106 Z" fill="#2F86D6"/><path d="M84 28 L92 16 L98 36 Z" fill="#F3D4AE"/><path d="M30 88 L44 96" fill="none"/><path d="M52 94 L66 102" fill="none"/></g></svg>`,
  balloons: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="balónky"><g ${KID_INK}><path d="M42 74 Q46 96 58 112" fill="none" stroke-width="3"/><path d="M80 66 Q74 92 60 112" fill="none" stroke-width="3"/><ellipse cx="42" cy="46" rx="22" ry="27" fill="#E05252"/><ellipse cx="80" cy="40" rx="22" ry="27" fill="#FFC93C"/><path d="M38 75 L46 75 L42 69 Z" fill="#E05252"/><path d="M76 69 L84 69 L80 63 Z" fill="#FFC93C"/><path d="M33 34 Q36 28 42 27" fill="none" stroke="#fff" stroke-width="4"/></g></svg>`,
  peek: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="co zmizelo"><g ${KID_INK}><rect x="14" y="20" width="92" height="80" rx="10" fill="#FFF3CF"/><path d="M14 24 Q36 60 22 100 L14 100 Z" fill="#8E5BD0"/><path d="M106 24 Q84 60 98 100 L106 100 Z" fill="#8E5BD0"/><circle cx="60" cy="58" r="20" fill="#fff"/><path d="M53 52 Q53 44 60 44 Q68 44 67 51 Q66 56 60 58 L60 63" fill="none"/><circle cx="60" cy="71" r="2.5" fill="#262A4A"/></g></svg>`
});

/** Připravená hra (kola se sestaví jednou při spuštění) */
interface KidGameData {
  color?: { shape: string; color: string }[];
  balloons?: { words: KidWord[]; answer: number }[];
  missing?: { shown: KidWord[]; gone: number; options: KidWord[] }[];
  house?: string[];
}
function buildKidGame(id: string, course: KidCourse, kids: KidProgress, rng: () => number): KidGameData {
  if (id === KID_COLOR_TOPIC.id) return { color: buildKidColorRound(rng) };
  if (id === KID_BALLOON_TOPIC.id) return { balloons: buildKidBalloons(course, kids, rng) };
  if (id === 'domecek') return { house: buildKidHouse(rng) };
  return { missing: buildKidMissing(course, kids, rng) };
}

// --- Vybarvi podle poslechu ---------------------------------------------------
const KID_COLORS: { word: string; cz: string; hex: string }[] = [
  { word: 'red', cz: 'červená', hex: '#E05252' },
  { word: 'blue', cz: 'modrá', hex: '#2F86D6' },
  { word: 'yellow', cz: 'žlutá', hex: '#FFC93C' },
  { word: 'green', cz: 'zelená', hex: '#2BB673' },
  { word: 'orange', cz: 'oranžová', hex: '#F0A13A' },
  { word: 'purple', cz: 'fialová', hex: '#8E5BD0' },
  { word: 'pink', cz: 'růžová', hex: '#F59AC0' },
  { word: 'black', cz: 'černá', hex: '#3B3F5C' }
];
/** Obrázky k vybarvení: F = barva (bílá, dokud se nevybarví) */
const KID_COLOR_SHAPES: { word: string; cz: string; svg: (f: string) => string }[] = [
  { word: 'ball', cz: 'míč', svg: (f) => `<circle cx="60" cy="60" r="40" fill="${f}"/><path d="M22 52 Q60 70 98 52" fill="none"/><path d="M60 20 Q46 60 60 100" fill="none"/>` },
  { word: 'star', cz: 'hvězda', svg: (f) => `<path d="M60 12 L73 44 L108 46 L81 68 L90 102 L60 83 L30 102 L39 68 L12 46 L47 44 Z" fill="${f}"/>` },
  { word: 'fish', cz: 'ryba', svg: (f) => `<path d="M84 60 L110 38 L108 82 Z" fill="${f}"/><ellipse cx="54" cy="60" rx="38" ry="26" fill="${f}"/><circle cx="34" cy="54" r="5" fill="#262A4A" stroke="none"/><path d="M64 44 Q72 60 64 76" fill="none"/>` },
  { word: 'car', cz: 'auto', svg: (f) => `<path d="M12 74 L18 56 L38 54 L50 36 L82 36 L96 54 L108 58 L108 80 L12 80 Z" fill="${f}"/><path d="M54 42 L78 42 L86 54 L46 54 Z" fill="#DDF0FF"/><circle cx="36" cy="82" r="11" fill="#3B3F5C"/><circle cx="86" cy="82" r="11" fill="#3B3F5C"/>` },
  { word: 'house', cz: 'dům', svg: (f) => `<path d="M10 56 L60 16 L110 56 Z" fill="#B5543C"/><rect x="22" y="54" width="76" height="52" fill="${f}"/><rect x="50" y="74" width="20" height="32" fill="#fff"/><rect x="30" y="64" width="14" height="14" fill="#DDF0FF"/><rect x="76" y="64" width="14" height="14" fill="#DDF0FF"/>` },
  { word: 'flower', cz: 'květina', svg: (f) => `<path d="M60 70 L60 112" fill="none" stroke="#2BB673" stroke-width="6"/><circle cx="60" cy="24" r="15" fill="${f}"/><circle cx="84" cy="42" r="15" fill="${f}"/><circle cx="76" cy="68" r="15" fill="${f}"/><circle cx="44" cy="68" r="15" fill="${f}"/><circle cx="36" cy="42" r="15" fill="${f}"/><circle cx="60" cy="48" r="13" fill="#8A5A2E"/>` }
];
const kidColorAudio = (shape: string, color: string) => `audio/deti/en/colour-the-${shape}-${color}.m4a`;
const kidColorSvg = (shape: string, fill: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" role="img" aria-label="${shape}"><g ${KID_INK}>${KID_COLOR_SHAPES.find((s) => s.word === shape)!.svg(fill)}</g></svg>`;

/** Kolo: každý ze 6 obrázků jednou, každý jinou barvou */
function buildKidColorRound(rng: () => number): { shape: string; color: string }[] {
  const colors = shuffleWith(KID_COLORS.map((c) => c.word), rng);
  return shuffleWith(KID_COLOR_SHAPES.map((s) => s.word), rng).map((shape, i) => ({ shape, color: colors[i] }));
}

/** Společná horní lišta her: zavřít, postup, hvězdičky */
function KidGameBar({ n, of, stars, onClose }: { n: number; of: number; stars: number; onClose: () => void }) {
  return (
    <div className="kid-bar">
      <button type="button" className="kid-close" aria-label="Zavřít hru" onClick={onClose}>×</button>
      <div className="kid-prog" role="progressbar" aria-valuemin={0} aria-valuemax={of} aria-valuenow={n}><i style={{ width: `${Math.round((n / of) * 100)}%` }} /></div>
      <span className="kid-stars"><KidSvg html={KID_STAR_SVG} />{stars}</span>
    </div>
  );
}

/** Spodní hláška a tlačítko Dál po dohrání (stejné jako v lekci) */
function KidGameEnd({ text, onNext }: { text: string; onNext: () => void }) {
  return (
    <div className="kid-feedback ok" data-kid-feedback="" aria-live="polite">
      <span>{text}</span>
      <button type="button" className="kid-big" data-kid-next="" onClick={onNext}>Dál ▶</button>
    </div>
  );
}

function KidColorGame({ round, stars, onClose, onFinish }: { round: { shape: string; color: string }[]; stars: number; onClose: () => void; onFinish: (mistakes: number) => void }) {
  const [step, setStep] = useState(0);
  const [fills, setFills] = useState<Record<string, string>>({});
  const [crayon, setCrayon] = useState('');
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState('');
  const done = step >= round.length;
  const cur = round[Math.min(step, round.length - 1)];
  const hex = (w: string) => KID_COLORS.find((c) => c.word === w)!.hex;
  useEffect(() => {
    if (!done) kidPlay([...(step === 0 ? kidPromptOnce('cs:vybarvi') : []), kidColorAudio(cur.shape, cur.color)]);
  }, [step]);
  const tapShape = (shape: string) => {
    if (done || fills[shape]) return;
    if (!crayon) {
      setWrong('crayon');
      return;
    }
    if (shape === cur.shape && crayon === cur.color) {
      setFills({ ...fills, [shape]: crayon });
      setWrong('');
      setCrayon('');
      kidPlay([cur.color]);
      setTimeout(() => setStep((s) => s + 1), 900);
    } else {
      setMistakes((m) => m + 1);
      setWrong(shape);
      kidPlay(['cs:skoro']);
    }
  };
  return (
    <div className="kid-wrap" data-kid-color-game="">
      <KidGameBar n={step} of={round.length} stars={stars} onClose={onClose} />
      <div className="kid-center">
        <button type="button" className="kid-say" aria-label="Poslechnout znovu" onClick={() => !done && kidPlay([kidColorAudio(cur.shape, cur.color)])}>
          <KidSvg html={KID_SPEAKER_SVG} />
        </button>
        <p className="kid-q" data-kid-color-task={done ? '' : `${cur.shape}-${cur.color}`}>{done ? 'Hotovo!' : `Colour the ${cur.shape} ${cur.color}!`}</p>
      </div>
      <div className="kid-pics" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        {KID_COLOR_SHAPES.map((s) => (
          <button
            key={s.word}
            type="button"
            data-kid-shape={s.word}
            data-filled={fills[s.word] || ''}
            aria-label={s.word}
            className={`kid-pic ${fills[s.word] ? 'ok' : ''} ${wrong === s.word ? 'no' : ''}`}
            onClick={() => tapShape(s.word)}
          >
            <KidSvg html={kidColorSvg(s.word, fills[s.word] ? hex(fills[s.word]) : '#FFFFFF')} />
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', outline: wrong === 'crayon' ? '3px dashed #E05252' : 'none', borderRadius: 16, padding: 6 }}>
        {KID_COLORS.map((c) => (
          <button
            key={c.word}
            type="button"
            data-kid-crayon={c.word}
            aria-label={c.word}
            aria-pressed={crayon === c.word}
            onClick={() => {
              setCrayon(c.word);
              if (wrong === 'crayon') setWrong('');
            }}
            style={{ width: 46, height: 46, borderRadius: 14, background: c.hex, border: '3px solid #262A4A', transform: crayon === c.word ? 'translateY(-8px)' : 'none', boxShadow: crayon === c.word ? '0 6px 0 #262A4A' : 'none', transition: 'transform .15s' }}
          />
        ))}
      </div>
      {done ? (
        <KidGameEnd text="Super! Všechno je vybarvené." onNext={() => onFinish(mistakes)} />
      ) : (
        <p className="kid-q" style={{ fontSize: 15, opacity: 0.75 }}>{wrong === 'crayon' ? 'Nejdřív si vyber pastelku.' : wrong ? 'Skoro! Zkus to znovu.' : 'Vyber pastelku a ťukni na obrázek.'}</p>
      )}
    </div>
  );
}

// --- Chyť balónek --------------------------------------------------------------
const KID_BALLOON_ROUNDS = 8;
const KID_BALLOON_HEX = ['#E05252', '#2F86D6', '#FFC93C'];

/** Slova her: z rozehraných témat dítěte (jinak z prvních tří), různé obrázky i slova */
function kidGamePool(course: KidCourse, kids: KidProgress, rng: () => number): KidWord[] {
  const started = course.topics.filter((t) => (kids.topics[t.id]?.lessons || 0) > 0);
  const pool = (started.length >= 2 ? started : course.topics.slice(0, 3)).flatMap((t) => t.words);
  return shuffleWith(pool.filter((w, i) => pool.findIndex((x) => x.pic === w.pic || x.word === w.word) === i), rng);
}

/** Kola: cíl + 2 jiné balónky; cíl se v kolech neopakuje, dokud to jde */
function buildKidBalloons(course: KidCourse, kids: KidProgress, rng: () => number): { words: KidWord[]; answer: number }[] {
  const pool = kidGamePool(course, kids, rng);
  return Array.from({ length: KID_BALLOON_ROUNDS }, (_, i) => {
    const target = pool[i % pool.length];
    const others = shuffleWith(pool.filter((w) => w !== target), rng).slice(0, 2);
    const words = shuffleWith([target, ...others], rng);
    return { words, answer: words.indexOf(target) };
  });
}

const kidReducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function KidBalloonGame({ rounds, stars, onClose, onFinish }: { rounds: { words: KidWord[]; answer: number }[]; stars: number; onClose: () => void; onFinish: (mistakes: number) => void }) {
  const [r, setR] = useState(0);
  const [popped, setPopped] = useState<number[]>([]);
  const [wrong, setWrong] = useState(-1);
  const [mistakes, setMistakes] = useState(0);
  const [solved, setSolved] = useState(false);
  const done = r >= rounds.length;
  const round = rounds[Math.min(r, rounds.length - 1)];
  const target = round.words[round.answer];
  // lety balónků patří jen k aktuálnímu kolu: zruší se při dalším kole i po zavření hry
  const anims = React.useRef<Animation[]>([]);
  const rRef = React.useRef(r);
  const solvedRef = React.useRef(false);
  rRef.current = r;
  useEffect(
    () => () => {
      anims.current.forEach((a) => a.cancel());
      anims.current = [];
    },
    [r]
  );
  const next = () => {
    solvedRef.current = false;
    setSolved(false);
    setPopped([]);
    setWrong(-1);
    setR((x) => x + 1);
  };
  useEffect(() => {
    if (!done) kidPlay([...(r === 0 ? kidPromptOnce('cs:balonky') : []), target.word]);
  }, [r]);
  const tap = (i: number) => {
    if (done || solved || solvedRef.current || popped.includes(i)) return;
    if (i === round.answer) {
      solvedRef.current = true;
      setPopped([...popped, i]);
      setSolved(true);
      kidPlay([target.word]);
      setTimeout(next, 900);
    } else {
      setMistakes((m) => m + 1);
      setWrong(i);
      kidPlay(['cs:skoro']);
    }
  };
  // balónek se správným obrázkem uletěl → chyba a další kolo
  const escaped = (at: number) => {
    if (solvedRef.current || at !== rRef.current) return;
    solvedRef.current = true;
    setSolved(true);
    setMistakes((m) => m + 1);
    setTimeout(next, 300);
  };
  const fly = (i: number) => (el: HTMLButtonElement | null) => {
    if (!el || el.dataset.flying || kidReducedMotion() || typeof el.animate !== 'function') return;
    el.dataset.flying = '1';
    const a = el.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-430px)' }], { duration: 7000 + i * 900, delay: i * 500, easing: 'linear', fill: 'forwards' });
    anims.current.push(a);
    const at = r;
    if (i === round.answer) a.onfinish = () => escaped(at);
  };
  return (
    <div className="kid-wrap" data-kid-balloon-game="">
      <KidGameBar n={r} of={rounds.length} stars={stars} onClose={onClose} />
      <div className="kid-center">
        <button type="button" className="kid-say" aria-label="Poslechnout znovu" onClick={() => !done && kidPlay([target.word])}>
          <KidSvg html={KID_SPEAKER_SVG} />
        </button>
        <p className="kid-q">{done ? 'Hotovo!' : 'Chyť balónek!'}</p>
      </div>
      {!done && (
        <div key={r} style={{ position: 'relative', height: 360, overflow: 'hidden', borderRadius: 24, background: 'linear-gradient(#DDF0FF, #FFF8EC)' }}>
          {round.words.map((w, i) => (
            <button
              key={w.word}
              ref={fly(i)}
              type="button"
              data-kid-balloon={w.word}
              {...(i === round.answer ? { 'data-correct': '' } : {})}
              aria-label={w.word}
              onClick={() => tap(i)}
              style={{
                position: 'absolute',
                left: `${4 + i * 33}%`,
                top: kidReducedMotion() ? 90 : 360,
                width: '28%',
                aspectRatio: '4 / 5',
                borderRadius: '50% 50% 46% 46%',
                background: KID_BALLOON_HEX[i],
                border: '4px solid #262A4A',
                padding: 12,
                opacity: popped.includes(i) ? 0 : 1,
                transition: 'opacity .25s',
                outline: wrong === i ? '4px dashed #fff' : 'none'
              }}
            >
              <span style={{ display: 'block', background: '#fff', borderRadius: '50%', padding: 6, aspectRatio: '1 / 1' }}>
                <KidPic id={w.pic} />
              </span>
              <span aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '100%', width: 3, height: 60, background: '#262A4A' }} />
            </button>
          ))}
        </div>
      )}
      {done ? (
        <KidGameEnd text="Super! Máš všechny balónky." onNext={() => onFinish(mistakes)} />
      ) : (
        <p className="kid-q" style={{ fontSize: 15, opacity: 0.75 }}>{wrong >= 0 && !solved ? 'Skoro! Zkus to znovu.' : 'Poslouchej a ťukni na správný balónek.'}</p>
      )}
    </div>
  );
}

// --- Co zmizelo? ---------------------------------------------------------------
const KID_MISSING_ROUNDS = 5;

function buildKidMissing(course: KidCourse, kids: KidProgress, rng: () => number): { shown: KidWord[]; gone: number; options: KidWord[] }[] {
  const pool = kidGamePool(course, kids, rng);
  return Array.from({ length: KID_MISSING_ROUNDS }, () => {
    const pick = shuffleWith(pool, rng);
    const shown = pick.slice(0, 4);
    const gone = Math.floor(rng() * 4);
    return { shown, gone, options: shuffleWith([shown[gone], pick[4], pick[5]], rng) };
  });
}

function KidMissingGame({ rounds, stars, onClose, onFinish }: { rounds: { shown: KidWord[]; gone: number; options: KidWord[] }[]; stars: number; onClose: () => void; onFinish: (mistakes: number) => void }) {
  const [r, setR] = useState(0);
  const [phase, setPhase] = useState<'look' | 'curtain' | 'guess' | 'ok'>('look');
  const [wrong, setWrong] = useState('');
  const [mistakes, setMistakes] = useState(0);
  const done = r >= rounds.length;
  const round = rounds[Math.min(r, rounds.length - 1)];
  const missing = round.shown[round.gone];
  useEffect(() => {
    if (!done) kidPlay([...(r === 0 ? kidPromptOnce('cs:zmizelo') : []), ...round.shown.map((w) => w.word)]);
  }, [r]);
  const cover = () => {
    kidPlay([]);
    setPhase('curtain');
    setTimeout(() => setPhase('guess'), 900);
  };
  const guess = (w: KidWord) => {
    if (phase !== 'guess') return;
    if (w === missing) {
      setPhase('ok');
      setWrong('');
      kidPlay([w.word]);
    } else {
      setMistakes((m) => m + 1);
      setWrong(w.word);
      kidPlay(['cs:skoro']);
    }
  };
  const next = () => {
    setPhase('look');
    setWrong('');
    setR((x) => x + 1);
  };
  return (
    <div className="kid-wrap" data-kid-missing-game="" data-phase={phase}>
      <KidGameBar n={r} of={rounds.length} stars={stars} onClose={onClose} />
      <p className="kid-q">{done ? 'Hotovo!' : phase === 'look' ? 'Zapamatuj si obrázky' : 'Co zmizelo?'}</p>
      {!done && (
        <div style={{ position: 'relative' }}>
          <div className="kid-pics" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            {round.shown.map((w, i) => (
              <div key={w.word} className={`kid-pic ${phase === 'ok' && i === round.gone ? 'ok' : ''}`} data-kid-shown={w.word} style={{ display: 'grid', placeItems: 'center' }}>
                {(phase === 'guess' && i === round.gone) ? (
                  <span data-kid-gone="" style={{ fontSize: 56, fontWeight: 900, color: '#8E5BD0' }}>?</span>
                ) : (
                  <>
                    <KidPic id={w.pic} />
                    {phase === 'look' && <span style={{ fontWeight: 900 }}>{w.word}</span>}
                  </>
                )}
              </div>
            ))}
          </div>
          {phase === 'curtain' && <div data-kid-curtain="" style={{ position: 'absolute', inset: 0, borderRadius: 20, background: 'linear-gradient(90deg,#8E5BD0 49%,#7A48BE 51%)' }} />}
        </div>
      )}
      {!done && phase === 'look' && (
        <div className="kid-center">
          <button type="button" className="kid-big" data-kid-cover="" onClick={cover}>Zakryj ✋</button>
        </div>
      )}
      {!done && (phase === 'guess' || phase === 'ok') && (
        <div className="kid-pics" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          {round.options.map((w) => (
            <button
              key={w.word}
              type="button"
              data-kid-option={w.word}
              {...(w === missing ? { 'data-correct': '' } : {})}
              aria-label={w.word}
              className={`kid-pic ${phase === 'ok' && w === missing ? 'ok' : ''} ${wrong === w.word ? 'no' : ''}`}
              onClick={() => guess(w)}
            >
              <KidPic id={w.pic} />
            </button>
          ))}
        </div>
      )}
      {done ? (
        <KidGameEnd text="Super! Máš skvělou paměť." onNext={() => onFinish(mistakes)} />
      ) : phase === 'ok' ? (
        <KidGameEnd text={`Super! Zmizelo: ${missing.word}.`} onNext={next} />
      ) : (
        wrong && <p className="kid-q" style={{ fontSize: 15, opacity: 0.75 }}>Skoro! Zkus to znovu.</p>
      )}
    </div>
  );
}
