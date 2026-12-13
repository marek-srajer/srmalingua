// Dětská hra Pexeso: 6 dvojic obrázek + slovo, otáčí se dvě kartičky; postup jako téma (kids.topics.pexeso), nálepka po 3 hrách.
const KID_PEX_PAIRS = 6;
const KID_PEX_TOPIC: KidTopic = { id: 'pexeso', title: 'Pexeso', pic: 'cards', words: [] };

/** Slova do hry: z rozehraných témat dítěte (když žádné není, z prvních tří), 6 různých obrázků */
function buildKidPexeso(course: KidCourse, kids: KidProgress, rng: () => number): { word: KidWord; face: 'pic' | 'word' }[] {
  const started = course.topics.filter((t) => (kids.topics[t.id]?.lessons || 0) > 0);
  const pool = (started.length ? started : course.topics.slice(0, 3)).flatMap((t) => t.words);
  // různé obrázky i slova (orange = barva i ovoce), jinak by se dvojice nedaly rozlišit
  const uniq = pool.filter((w, i) => pool.findIndex((x) => x.pic === w.pic || x.word === w.word) === i);
  const words = shuffleWith(uniq, rng).slice(0, KID_PEX_PAIRS);
  return shuffleWith(words.flatMap((word) => [{ word, face: 'pic' as const }, { word, face: 'word' as const }]), rng);
}

/** Hvězdičky za pexeso: chybné dvojice nad počet párů se počítají jako chyby lekce */
const kidPexMistakes = (tries: number) => (tries - KID_PEX_PAIRS <= 2 ? 0 : tries - KID_PEX_PAIRS <= 5 ? 2 : 3);

function KidPexeso({
  cards,
  speech,
  stars,
  onClose,
  onFinish
}: {
  cards: { word: KidWord; face: 'pic' | 'word' }[];
  speech: string;
  stars: number;
  onClose: () => void;
  onFinish: (mistakes: number) => void;
}) {
  const [open, setOpen] = useState<number[]>([]); // právě otočené (max 2)
  const [found, setFound] = useState<string[]>([]);
  const [tries, setTries] = useState(0);
  const busy = open.length === 2;
  const done = found.length === KID_PEX_PAIRS;
  const flip = (i: number) => {
    if (busy || done || open.includes(i) || found.includes(cards[i].word.word)) return;
    kidPlay([cards[i].word.word], speech); // přečte slovo při každém otočení
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;
    setTries((t) => t + 1);
    const [a, b] = next.map((k) => cards[k]);
    if (a.word.word === b.word.word) {
      setFound((f) => [...f, a.word.word]);
      setOpen([]);
    } else setTimeout(() => setOpen([]), 1100);
  };
  return (
    <div className="kid-wrap">
      <div className="kid-bar">
        <button type="button" className="kid-close" aria-label="Zavřít hru" onClick={onClose}>×</button>
        <div className="kid-prog" role="progressbar" aria-valuemin={0} aria-valuemax={KID_PEX_PAIRS} aria-valuenow={found.length}><i style={{ width: `${Math.round((found.length / KID_PEX_PAIRS) * 100)}%` }} /></div>
        <span className="kid-stars"><KidSvg html={KID_STAR_SVG} />{stars}</span>
      </div>
      <p className="kid-q">Najdi obrázek a jeho slovo</p>
      <div className="kid-pex" data-kid-pexeso="">
        {cards.map((c, i) => {
          const shown = open.includes(i) || found.includes(c.word.word);
          return (
            <button
              key={i}
              type="button"
              data-pex={i}
              data-pex-word={c.word.word}
              aria-label={shown ? c.word.word : 'Otočit kartičku'}
              className={`kid-card ${shown ? 'up' : ''} ${found.includes(c.word.word) ? 'ok' : ''}`}
              onClick={() => flip(i)}
            >
              {shown ? (c.face === 'pic' ? <KidPic id={c.word.pic} /> : <span className="kid-card-word">{c.word.word}</span>) : <KidSvg html={KID_STAR_SVG} />}
            </button>
          );
        })}
      </div>
      <div className={`kid-feedback ${done ? 'ok' : ''}`} data-kid-feedback="" aria-live="polite">
        <span>{done ? `Super! Všechno máš za ${tries} ${tries >= 2 && tries <= 4 ? 'tahy' : 'tahů'}.` : 'Klepni na dvě kartičky.'}</span>
        {done && <button type="button" className="kid-big" data-kid-next="" onClick={() => onFinish(kidPexMistakes(tries))}>Hotovo</button>}
      </div>
    </div>
  );
}
