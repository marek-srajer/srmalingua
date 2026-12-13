// ============================================================================
// DĚTSKÁ HRA „Najdi v domečku“ (angličtina pro malé): Lily řekne místnost nebo věc, dítě klepne do domu v řezu.
// 10 kol (3 místnosti + 7 věcí), hvězdičky a nálepka jako u ostatních her. Pokyn hlasem Nina (cs:domecek).
// ============================================================================
const KID_HOUSE_TOPIC: KidTopic = { id: 'domecek', title: 'Najdi v domečku', pic: 'sofa', words: [] };
KID_GAME_TOPICS.push(KID_HOUSE_TOPIC);
KID_GAME_DESC.domecek = 'poslouchej a klepni do domu';
const KID_HOUSE_ROOMS = ['bedroom', 'bathroom', 'living room', 'kitchen'];
const KID_HOUSE_THINGS = ['bed', 'lamp', 'window', 'bath', 'toilet', 'sofa', 'TV', 'table', 'fridge', 'door'];
// nahrávky Lily (audio/deti/en/<slovo>.m4a) – slova, která nejsou v tématech
KID_HOUSE_ROOMS.concat(KID_HOUSE_THINGS).forEach((w) => KID_AUDIO_WORDS.add(w));

/** Kolo: 3 různé místnosti + 7 různých věcí, pomíchané */
function buildKidHouse(rng: () => number): string[] {
  return shuffleWith([...shuffleWith(KID_HOUSE_ROOMS, rng).slice(0, 3), ...shuffleWith(KID_HOUSE_THINGS, rng).slice(0, 7)], rng);
}

/** Místnost [x, y, barva]; věc [místnost, kresba, plocha pro klepnutí x, y, š, v] – v souřadnicích domu 600×500 */
const KID_HOUSE_ROOM_BOX: Record<string, [number, number, string]> = {
  bedroom: [60, 158, '#CFE3F7'], bathroom: [300, 158, '#D3F0E4'], 'living room': [60, 304, '#FFE3B0'], kitchen: [300, 304, '#F9D9D2']
};
// plocha pro klepnutí: dítě ťukne i mezi nohy stolu nebo vedle tenké lampy
const KID_HOUSE_ITEMS: Record<string, [string, React.ReactNode, number[]]> = {
  window: ['bedroom', <><rect x="92" y="176" width="70" height="54" rx="4" fill="#BFE3FF" /><path d="M127 176 V230 M92 203 H162" fill="none" strokeWidth="3" /><path d="M86 234 H168" fill="none" strokeWidth="5" /></>, [86, 172, 82, 66]],
  bed: ['bedroom', <><rect x="78" y="236" width="12" height="62" rx="4" fill="#8A5A2E" /><rect x="88" y="262" width="130" height="28" rx="6" fill="#8E5BD0" /><rect x="94" y="248" width="40" height="18" rx="8" fill="#FFFFFF" /><path d="M92 290 V298 M214 290 V298" fill="none" /></>, [76, 234, 148, 66]],
  lamp: ['bedroom', <><path d="M246 214 L274 214 L282 240 L238 240 Z" fill="#FFC93C" /><path d="M260 240 V286" fill="none" /><rect x="244" y="284" width="32" height="12" rx="4" fill="#8A5A2E" /></>, [234, 210, 52, 88]],
  bath: ['bathroom', <><path d="M330 186 Q330 176 342 176 H356" fill="none" /><circle cx="360" cy="180" r="6" fill="#BFE3FF" /><path d="M320 250 H440 V266 Q440 290 414 290 H346 Q320 290 320 266 Z" fill="#FFFFFF" /><path d="M326 258 H434" fill="none" stroke="#2F86D6" strokeWidth="5" /><circle cx="350" cy="250" r="7" fill="#FFFFFF" /><circle cx="362" cy="246" r="6" fill="#FFFFFF" /><path d="M338 290 V298 M422 290 V298" fill="none" /></>, [316, 170, 128, 130]],
  toilet: ['bathroom', <><rect x="484" y="220" width="34" height="40" rx="6" fill="#FFFFFF" /><path d="M466 260 H520 Q520 282 498 284 L496 298 H478 L476 284 Q466 278 466 260 Z" fill="#FFFFFF" /></>, [462, 216, 62, 84]],
  sofa: ['living room', <><rect x="80" y="378" width="140" height="40" rx="12" fill="#2F86D6" /><rect x="72" y="396" width="22" height="44" rx="8" fill="#2F86D6" /><rect x="206" y="396" width="22" height="44" rx="8" fill="#2F86D6" /><rect x="92" y="408" width="116" height="30" rx="6" fill="#5BA6E6" /><path d="M150 410 V438" fill="none" strokeWidth="3" /><path d="M82 440 V448 M218 440 V448" fill="none" /></>, [68, 374, 164, 76]],
  TV: ['living room', <><rect x="236" y="340" width="56" height="40" rx="5" fill="#3A3F66" /><path d="M244 350 L256 344" fill="none" stroke="#9AA3D9" strokeWidth="3" /><path d="M264 380 V396 M248 398 H280" fill="none" /><rect x="240" y="396" width="48" height="52" rx="4" fill="#C98B4F" /></>, [232, 336, 64, 114]],
  table: ['kitchen', <><rect x="314" y="398" width="92" height="12" rx="4" fill="#C98B4F" /><path d="M324 410 V448 M396 410 V448" fill="none" strokeWidth="5" /><circle cx="360" cy="388" r="9" fill="#FF8A3D" /></>, [310, 376, 100, 74]],
  fridge: ['kitchen', <><rect x="420" y="336" width="54" height="112" rx="7" fill="#EEF3F8" /><path d="M420 374 H474 M430 350 V362 M430 388 V404" fill="none" /></>, [416, 332, 62, 118]],
  door: ['kitchen', <><rect x="490" y="356" width="44" height="94" rx="4" fill="#8A5A2E" /><circle cx="524" cy="406" r="4" fill="#FFC93C" /></>, [486, 352, 52, 100]]
};

function KidHouseGame({ round, stars, onClose, onFinish }: { round: string[]; stars: number; onClose: () => void; onFinish: (mistakes: number) => void }) {
  const [r, setR] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [hint, setHint] = useState(''); // co bliká po chybě
  const [ok, setOk] = useState(''); // co se po správné odpovědi zahoupe
  const done = r >= round.length;
  const target = round[Math.min(r, round.length - 1)];
  const isRoom = KID_HOUSE_ROOMS.includes(target);
  useEffect(() => {
    if (!done) kidPlay([...(r === 0 ? kidPromptOnce('cs:domecek') : []), target]);
  }, [r]);
  const tap = (thing: string | null, room: string) => {
    if (done || ok) return;
    if (isRoom ? room === target : thing === target) {
      setOk(target);
      setHint('');
      kidPlay([target]);
      setTimeout(() => {
        setOk('');
        setR((x) => x + 1);
      }, 1100);
    } else {
      if (hint !== target) setMistakes((m) => m + 1); // jedna chyba za kolo
      setHint('');
      setTimeout(() => setHint(target), 0);
      kidPlay(['cs:skoro', target]);
    }
  };
  const flag = (id: string) => (ok === id ? 'yes' : hint === id ? 'hint' : '');
  return (
    <div className="kid-wrap" data-kid-house-game="">
      <KidGameBar n={r} of={round.length} stars={stars} onClose={onClose} />
      <div className="kid-center">
        <button type="button" className="kid-say" aria-label="Poslechnout znovu" onClick={() => !done && kidPlay([target])}>
          <KidSvg html={KID_SPEAKER_SVG} />
        </button>
        <p className="kid-q" data-kid-house-task={done ? '' : target}>{done ? 'Hotovo!' : target}</p>
      </div>
      <svg className="kid-house" viewBox="0 0 600 500" role="group" aria-label="Dům v řezu">
        <g stroke="#262A4A" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
          <rect x="0" y="0" width="600" height="500" fill="#DFF1FF" stroke="none" />
          <circle cx="530" cy="60" r="28" fill="#FFC93C" />
          <rect x="0" y="452" width="600" height="48" fill="#7CC36E" />
          <rect x="420" y="50" width="34" height="70" fill="#B5543F" />
          <path d="M36 158 L300 34 L564 158 Z" fill="#E05252" />
          <circle cx="300" cy="112" r="20" fill="#BFE3FF" />
          <path d="M300 92 V132 M280 112 H320" fill="none" strokeWidth="3" />
          {KID_HOUSE_ROOMS.map((room) => {
            const [x, y, fill] = KID_HOUSE_ROOM_BOX[room];
            return (
              <rect
                key={room}
                className={`kid-room ${flag(room)}`}
                data-kid-room={room}
                x={x}
                y={y}
                width="240"
                height={room === 'bedroom' || room === 'bathroom' ? 146 : 148}
                fill={fill}
                role="button"
                tabIndex={0}
                aria-label={room}
                onClick={() => tap(null, room)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), tap(null, room))}
              />
            );
          })}
          {KID_HOUSE_THINGS.map((thing) => (
            <g
              key={thing}
              className={`kid-thing ${flag(thing)}`}
              data-kid-thing={thing}
              role="button"
              tabIndex={0}
              aria-label={thing}
              onClick={() => tap(thing, KID_HOUSE_ITEMS[thing][0])}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), tap(thing, KID_HOUSE_ITEMS[thing][0]))}
            >
              <rect x={KID_HOUSE_ITEMS[thing][2][0]} y={KID_HOUSE_ITEMS[thing][2][1]} width={KID_HOUSE_ITEMS[thing][2][2]} height={KID_HOUSE_ITEMS[thing][2][3]} fill="transparent" stroke="none" />
              {KID_HOUSE_ITEMS[thing][1]}
            </g>
          ))}
          <g fill="none" pointerEvents="none">
            <rect x="60" y="158" width="480" height="294" />
            <path d="M300 158 V452 M60 304 H540" />
          </g>
        </g>
      </svg>
      {done ? (
        <KidGameEnd text="Super! V domečku se vyznáš." onNext={() => onFinish(mistakes)} />
      ) : (
        <p className="kid-q" style={{ fontSize: 15, opacity: 0.75 }}>{hint ? 'Skoro! Správné místo bliká – klepni na něj.' : isRoom ? 'Klepni na místnost.' : 'Klepni na věc v domě.'}</p>
      )}
    </div>
  );
}
