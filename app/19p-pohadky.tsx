// ============================================================================
// POHÁDKY PRO MALÉ (dětský režim, angličtina): krátké příběhy s namluveným zvukem
// (hlas Lily ze Speko, soubory audio/pohadky/<id>-<n>.m4a). Dítě poslouchá a ťuká na obrázek,
// o kterém věta mluví; po správném ťuknutí uvidí český překlad. Za dohranou pohádku hvězdička.
// ============================================================================
interface KidTaleLine { en: string; cz: string; pic: string; other: [string, string] }
interface KidTale { id: string; title: string; cover: string; lines: KidTaleLine[] }

const KID_TALES: KidTale[] = [
  { id: 'cat', title: 'Hladová kočka', cover: 'cat', lines: [
    { en: 'This is a little cat.', cz: 'To je malá kočka.', pic: 'cat', other: ['dog', 'bird'] },
    { en: 'The cat is hungry.', cz: 'Kočka má hlad.', pic: 'hungry', other: ['happy', 'tired'] },
    { en: 'The cat sees a fish.', cz: 'Kočka vidí rybu.', pic: 'fish', other: ['bird', 'duck'] },
    { en: 'The fish swims away.', cz: 'Ryba odplave.', pic: 'swim', other: ['run', 'jump'] },
    { en: 'Then the cat sees a bird.', cz: 'Pak kočka vidí ptáčka.', pic: 'bird', other: ['rabbit', 'dog'] },
    { en: 'The bird sits in a tree.', cz: 'Ptáček sedí na stromě.', pic: 'tree', other: ['house', 'car'] },
    { en: 'Mum gives the cat some milk.', cz: 'Maminka dá kočce mléko.', pic: 'milk', other: ['bread', 'water'] },
    { en: 'Now the cat is happy.', cz: 'Teď je kočka šťastná.', pic: 'happy', other: ['sad', 'angry'] }
  ] },
  { id: 'ball', title: 'Červený míč', cover: 'ball', lines: [
    { en: 'Tom has a red ball.', cz: 'Tom má červený míč.', pic: 'ball', other: ['kite', 'doll'] },
    { en: 'The ball is big.', cz: 'Míč je velký.', pic: 'big', other: ['small', 'long'] },
    { en: 'The dog wants the ball.', cz: 'Pes chce míč.', pic: 'dog', other: ['cat', 'rabbit'] },
    { en: 'The dog runs and runs.', cz: 'Pes běží a běží.', pic: 'run', other: ['sleep', 'swim'] },
    { en: 'Oh no! The ball is in the water.', cz: 'Ale ne! Míč je ve vodě.', pic: 'water', other: ['bread', 'car'] },
    { en: 'A duck brings the ball back.', cz: 'Kachna míč přinese zpátky.', pic: 'duck', other: ['bird', 'fish'] },
    { en: 'Tom and the dog jump.', cz: 'Tom a pes skáčou.', pic: 'jump', other: ['swim', 'eat'] },
    { en: 'Now they sleep.', cz: 'Teď spí.', pic: 'sleep', other: ['eat', 'read'] }
  ] },
  { id: 'snowman', title: 'Den sněhuláka', cover: 'snowman', lines: [
    { en: 'It is cold today.', cz: 'Dnes je zima.', pic: 'cold', other: ['hot', 'sun'] },
    { en: 'Look, it is snowing!', cz: 'Podívej, sněží!', pic: 'snow', other: ['rain', 'wind'] },
    { en: 'Anna makes a snowman.', cz: 'Anna staví sněhuláka.', pic: 'snowman', other: ['tree', 'house'] },
    { en: 'The snowman has a hat.', cz: 'Sněhulák má čepici.', pic: 'hat', other: ['scarf', 'gloves'] },
    { en: 'Anna gives him a scarf.', cz: 'Anna mu dá šálu.', pic: 'scarf', other: ['socks', 'coat'] },
    { en: 'Then the sun comes out.', cz: 'Pak vyjde sluníčko.', pic: 'sun', other: ['moon', 'rain'] },
    { en: 'Oh no! The snowman is sad.', cz: 'Ale ne! Sněhulák je smutný.', pic: 'sad', other: ['happy', 'angry'] },
    { en: 'At night the moon is up, and the snowman is happy again.', cz: 'V noci svítí měsíc a sněhulák je zase šťastný.', pic: 'moon', other: ['sun', 'rain'] }
  ] }
];
const taleAudio = (tale: string, i: number) => `audio/pohadky/${tale}-${i + 1}.m4a`;


function KidTalePlayer({ tale, onDone, onClose }: { tale: KidTale; onDone: () => void; onClose: () => void }) {
  const [i, setI] = useState(0);
  const [right, setRight] = useState(false);
  const [wrong, setWrong] = useState('');
  const line = tale.lines[i];
  // obrázky v pevném zamíchaném pořadí podle věty
  const pics = [line.pic, ...line.other];
  const order = [[0, 1, 2], [1, 0, 2], [2, 0, 1], [1, 2, 0]][i % 4].map((k) => pics[k]);
  useEffect(() => {
    setRight(false);
    setWrong('');
    kidPlay([...(i === 0 ? kidPromptOnce('cs:pohadka') : []), taleAudio(tale.id, i)]);
  }, [i]);
  return (
    <div className="kid-wrap" data-kid-tale={tale.id}>
      <div className="kid-row" style={{ justifyContent: 'space-between' }}>
        <span className="kid-title">{tale.title} · {i + 1}/{tale.lines.length}</span>
        <button type="button" className="kid-small" onClick={onClose}>Zavřít</button>
      </div>
      <button type="button" className="kid-small" data-kid-tale-again="" onClick={() => kidPlay([taleAudio(tale.id, i)])}>🔊 Poslechnout znovu</button>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12 }}>
        {order.map((p) => (
          <button
            key={p}
            type="button"
            data-kid-tale-pic={p}
            disabled={right}
            onClick={() => {
              if (p === line.pic) setRight(true);
              else {
                setWrong(p);
                kidPlay(['cs:pohadka-skoro']);
              }
            }}
            style={{ padding: 10, borderRadius: 20, background: '#fff', border: `3px solid ${right && p === line.pic ? '#2BB673' : wrong === p ? '#E05252' : '#ECE3D6'}`, borderBottomWidth: 6 }}
          >
            <KidPic id={p} />
          </button>
        ))}
      </div>
      {right ? (
        <div style={{ display: 'grid', gap: 10 }}>
          <p style={{ margin: 0, fontSize: 20, fontWeight: 900 }}>{line.en}</p>
          <p style={{ margin: 0, fontWeight: 800, color: '#6B7090' }}>{line.cz}</p>
          <button
            type="button"
            className="kid-small"
            data-kid-tale-next=""
            style={{ justifyContent: 'center', background: '#2BB673', color: '#fff', borderColor: '#1A8A55' }}
            onClick={() => (i + 1 >= tale.lines.length ? onDone() : setI(i + 1))}
          >
            {i + 1 >= tale.lines.length ? 'Konec pohádky ⭐' : 'Dál ▶'}
          </button>
        </div>
      ) : (
        <p style={{ margin: 0, fontWeight: 800, color: '#6B7090' }}>{wrong ? 'Skoro! Poslechni si to znovu.' : 'Poslouchej a ťukni na správný obrázek.'}</p>
      )}
    </div>
  );
}

/** Seznam pohádek v dětském režimu */
function KidTales({ onStar }: { onStar: () => void }) {
  const [open, setOpen] = useState<KidTale | null>(null);
  if (open)
    return (
      <KidTalePlayer
        tale={open}
        onClose={() => setOpen(null)}
        onDone={() => {
          onStar();
          setOpen(null);
        }}
      />
    );
  return (
    <div data-kid-tales="" style={{ display: 'grid', gap: 10, padding: 14, borderRadius: 20, background: '#fff', border: '2px solid #ECE3D6' }}>
      <p style={{ margin: 0, fontWeight: 900, fontSize: 18 }}>📖 Pohádky</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
        {KID_TALES.map((t) => (
          <button
            key={t.id}
            type="button"
            data-kid-tale-open={t.id}
            onClick={() => {
              kidSpeechUnlock();
              setOpen(t);
            }}
            style={{ display: 'grid', gap: 6, padding: 10, borderRadius: 18, background: '#FFF3CF', border: '2px solid #FFC93C', borderBottomWidth: 5, fontWeight: 900 }}
          >
            <KidPic id={t.cover} />
            <span>{t.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
