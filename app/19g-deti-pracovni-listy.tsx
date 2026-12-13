// Pracovní listy k tisku pro malé (angličtina s obrázky): odkaz ?pracovni-listy[=idTématu], jen pro přihlášené (ne dítě).
// Hotové listy = téma × druh listu (každé zamíchání nový list), nebo vlastní list ze zaškrtnutých slov. Styly .ws-* v tools/srma-extra.css.

/** Téma z odkazu ?pracovni-listy=zviratka; null = odkaz není, '' = bez tématu (vybere se první) */
const WORKSHEET_LINK: string | null = (() => {
  try {
    const v = new URLSearchParams(window.location.search).get('pracovni-listy');
    return v === null ? null : v.replace(/[^a-z0-9-]/g, '');
  } catch {
    return null;
  }
})();

type KidWsKind = 'spoj' | 'pismeno' | 'osmismerka' | 'napis' | 'mix';
const KID_WS_KINDS: { id: KidWsKind; title: string; hint: string }[] = [
  { id: 'spoj', title: 'Spoj a zakroužkuj', hint: 'spojování obrázku se slovem a výběr ze 3 slov' },
  { id: 'pismeno', title: 'Doplň písmenko', hint: 've slově chybí jedno písmenko' },
  { id: 'osmismerka', title: 'Osmisměrka', hint: 'hledání slov v mřížce písmen' },
  { id: 'napis', title: 'Napiš slovo', hint: 'opsat slovo z nabídky pod obrázek' },
  { id: 'mix', title: 'Mix', hint: 'od každého trochu' }
];
const KID_WS_MAX_CUSTOM = 10;
const KID_WS_GRID = 10;

/** Jen písmena velkými (pro osmisměrku): T-shirt → TSHIRT */
const kidWsLetters = (w: string) => w.toUpperCase().replace(/[^A-Z]/g, '');

/** Slovo s jedním chybějícím písmenkem (ne mezera ani pomlčka): dog → d _ g */
/** Dlouhé slovo (Christmas tree) zmenší písmo, aby se vešlo vedle obrázku; víc slov se zalomí mezi slovy */
const kidWsGapSize = (word: string) => {
  const longest = Math.max(...word.split(' ').map((w) => w.length));
  return longest > 5 ? { fontSize: `${Math.floor(130 / longest)}pt` } : undefined;
};

function kidWsGap(word: string, rng: () => number): { shown: string; letter: string } {
  const idx = [...word].map((c, i) => (/[a-z]/i.test(c) ? i : -1)).filter((i) => i >= 0);
  const at = idx[Math.floor(rng() * idx.length)];
  return { shown: [...word].map((c, i) => (i === at ? '_' : c)).join(' '), letter: word[at] };
}

/** Osmisměrka pro malé: slova jen vodorovně (zleva) a svisle (shora), zbytek náhodná písmena */
function kidWsWordSearch(words: KidWord[], rng: () => number): { grid: string[][]; placed: KidWord[] } {
  const n = KID_WS_GRID;
  const grid: string[][] = Array.from({ length: n }, () => Array(n).fill(''));
  const placed: KidWord[] = [];
  for (const w of [...words].sort((a, b) => kidWsLetters(b.word).length - kidWsLetters(a.word).length)) {
    const L = kidWsLetters(w.word);
    if (L.length < 2 || L.length > n || placed.length >= 8) continue;
    for (let t = 0; t < 200; t++) {
      const down = rng() < 0.5;
      const r = Math.floor(rng() * (down ? n - L.length + 1 : n));
      const c = Math.floor(rng() * (down ? n : n - L.length + 1));
      const cells = [...L].map((_, k) => (down ? [r + k, c] : [r, c + k]));
      if (cells.every(([y, x], k) => grid[y][x] === '' || grid[y][x] === L[k])) {
        cells.forEach(([y, x], k) => (grid[y][x] = L[k]));
        placed.push(w);
        break;
      }
    }
  }
  const abc = 'ABCDEFGHIJKLMNOPRSTUVWY';
  return { grid: grid.map((row) => row.map((ch) => ch || abc[Math.floor(rng() * abc.length)])), placed };
}

interface KidWsData {
  match?: { left: KidWord[]; right: KidWord[] };
  circle?: { word: KidWord; options: KidWord[] }[];
  gaps?: { word: KidWord; shown: string; letter: string }[];
  search?: { grid: string[][]; placed: KidWord[] };
  write?: { words: KidWord[]; bank: string[] };
}

/** Obsah listu z vybraných slov; pool = slova, ze kterých se berou chytáky (téma nebo vlastní výběr) */
function buildKidWs(kind: KidWsKind, words: KidWord[], rng: () => number): KidWsData {
  const all = shuffleWith(words, rng);
  const match = (k: number) => {
    const left = all.slice(0, k);
    const right = shuffleWith(left, rng);
    // aby žádné slovo nestálo hned vedle svého obrázku: kolizi prohodí s místem, kde prohození nic nepokazí
    right.forEach((_, i) => {
      if (right[i] !== left[i]) return;
      const j = right.findIndex((w, k) => k !== i && w !== left[i] && right[i] !== left[k]);
      if (j >= 0) [right[i], right[j]] = [right[j], right[i]];
    });
    return { left, right };
  };
  const gaps = (list: KidWord[]) => list.map((w) => ({ word: w, ...kidWsGap(w.word, rng) }));
  if (kind === 'spoj') {
    const circle = [...all.slice(6), ...all].slice(0, 2).map((word) => ({
      word,
      options: shuffleWith([word, ...shuffleWith(all.filter((w) => w !== word), rng).slice(0, 2)], rng)
    }));
    return { match: match(6), circle };
  }
  if (kind === 'pismeno') return { gaps: gaps(all.slice(0, 8)) };
  if (kind === 'osmismerka') return { search: kidWsWordSearch(all, rng) };
  if (kind === 'napis') return { write: { words: all.slice(0, 8), bank: shuffleWith(all.slice(0, 8).map((w) => w.word), rng) } };
  return { match: match(4), gaps: gaps(shuffleWith(all, rng).slice(0, 4)) };
}

/** Vlastní list: „idTématu|slovo“ → slovo s obrázkem */
const kidWsWord = (key: string) => {
  const [tid, w] = key.split('|');
  const t = KID_ASSIGNABLE_TOPICS.find((x) => x.id === tid);
  return t && t.words.find((x) => x.word === w);
};

function KidWsSheet({ title, sub, data }: { title: string; sub: string; data: KidWsData }) {
  let num = 0;
  const head = (text: string) => <h2><span className="ws-num">{++num}</span>{text}</h2>;
  return (
    <div className="ws-page ws-print">
      <div className="ws-top">
        <div>
          <h1>{title}</h1>
          <div className="ws-sub">{sub}</div>
        </div>
        <div className="ws-name">Jméno: ________________</div>
      </div>
      {data.match && (
        <div className="ws-ex" data-ws-ex="spoj">
          {head('Spoj čarou obrázek se slovem.')}
          <div className="ws-match">
            {data.match.left.map((w, i) => (
              <React.Fragment key={i}>
                <div className="ws-l" data-ws-pic={w.word}><span className={`ws-tile ws-c${i % 4}`}><KidPic id={w.pic} /></span></div>
                <div className="ws-r" data-ws-word={data.match!.right[i].word}><span className="ws-chip">{data.match!.right[i].word}</span></div>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
      {data.circle && (
        <div className="ws-ex" data-ws-ex="zakrouzkuj">
          {head('Zakroužkuj správné slovo.')}
          <div className="ws-circ">
            {data.circle.map((c, i) => (
              <div key={i} className="ws-c" data-ws-circle={c.word.word}>
                <span className={`ws-tile ws-c${(i + 2) % 4}`}><KidPic id={c.word.pic} /></span>
                <div className="ws-opts">{c.options.map((o) => <span key={o.word}>{o.word}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      {data.gaps && (
        <div className="ws-ex" data-ws-ex="pismeno">
          {head('Doplň chybějící písmenko.')}
          <div className="ws-grid2">
            {data.gaps.map((g, i) => (
              <div key={i} className="ws-c" data-ws-gap={g.word.word} data-ws-letter={g.letter}>
                <span className={`ws-tile ws-c${i % 4}`}><KidPic id={g.word.pic} /></span>
                <span className="ws-gapword" style={kidWsGapSize(g.word.word)}>
                  {g.shown.split('   ').map((w, k) => <React.Fragment key={k}>{k ? ' ' : ''}<span>{w}</span></React.Fragment>)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
      {data.search && (
        <div className="ws-ex" data-ws-ex="osmismerka">
          {head('Najdi slova v mřížce a zakroužkuj je. Slova jsou schovaná zleva doprava a shora dolů.')}
          <div className="ws-search">
            <table className="ws-table">
              <tbody>
                {data.search.grid.map((row, y) => (
                  <tr key={y}>{row.map((ch, x) => <td key={x}>{ch}</td>)}</tr>
                ))}
              </tbody>
            </table>
            <div className="ws-find">
              {data.search.placed.map((w, i) => (
                <div key={i} className="ws-c" data-ws-find={w.word}>
                  <span className={`ws-tile ws-tile-s ws-c${i % 4}`}><KidPic id={w.pic} /></span>
                  <span className="ws-findword">{w.word}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {data.write && (
        <div className="ws-ex" data-ws-ex="napis">
          {head('Napiš pod obrázek správné slovo.')}
          <div className="ws-bank">{data.write.bank.map((w) => <span key={w} className="ws-chip ws-chip-s">{w}</span>)}</div>
          <div className="ws-grid4">
            {data.write.words.map((w, i) => (
              <div key={i} className="ws-wcell" data-ws-write={w.word}>
                <span className={`ws-tile ws-c${i % 4}`}><KidPic id={w.pic} /></span>
                <span className="ws-line" />
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="ws-foot">
        <span>Zdarma na www.srma.cz</span>
        <span className="ws-stars">Jak se mi to povedlo? <KidSvg html={KID_STAR_OFF_SVG} /><KidSvg html={KID_STAR_OFF_SVG} /><KidSvg html={KID_STAR_OFF_SVG} /></span>
      </div>
    </div>
  );
}

function KidWorksheetPage({ initialTopic, onClose }: { initialTopic: string; onClose: () => void }) {
  const [mode, setMode] = useState<'nase' | 'vlastni' | 'starsi'>(initialTopic === 'starsi' || initialTopic === 'maturita' ? 'starsi' : 'nase');
  const [topicId, setTopicId] = useState(KID_ASSIGNABLE_TOPICS.some((t) => t.id === initialTopic) ? initialTopic : KID_ASSIGNABLE_TOPICS[0].id);
  const [kind, setKind] = useState<KidWsKind>('spoj');
  const [picked, setPicked] = useState<string[]>([]);
  const [ownTitle, setOwnTitle] = useState('');
  const [seed, setSeed] = useState(() => Date.now());
  const topic = KID_ASSIGNABLE_TOPICS.find((t) => t.id === topicId) || KID_ASSIGNABLE_TOPICS[0];
  // stejné slovo ve dvou tématech (orange = barva i ovoce) jen jednou
  const ownWords = picked.map(kidWsWord).filter((w, i, a): w is KidWord => !!w && a.findIndex((x) => x && x.word === w.word) === i);
  const words = mode === 'vlastni' ? ownWords : topic.words;
  const data = useMemo(() => (words.length >= 4 ? buildKidWs(kind, words, seededRandom(seed)) : null), [mode, topicId, kind, picked, seed]);
  const btn = 'px-4 py-2 rounded-xl font-black text-sm cursor-pointer';
  const tab = (m: typeof mode, label: string) => (
    <button type="button" data-ws-mode={m} onClick={() => setMode(m)} className={`${btn} ${mode === m ? 'bg-emerald-500 text-white' : 'bg-white text-slate-700 border-2 border-slate-200'}`}>{label}</button>
  );
  const toggle = (key: string) =>
    setPicked((p) => (p.includes(key) ? p.filter((k) => k !== key) : p.length >= KID_WS_MAX_CUSTOM ? p : [...p, key]));
  return (
    <div className="ws-wrap" data-worksheet="">
      <div className="no-print ws-tools">
        <button type="button" onClick={onClose} className={`${btn} bg-slate-100 text-slate-700`}>← Zpět</button>
        {tab('nase', '🧸 Hotové listy pro malé')}
        {tab('vlastni', '✏️ Vlastní list pro malé')}
        {tab('starsi', '🎓 Pro starší')}
      </div>
      {mode === 'starsi' ? (
        <WorksheetOlder />
      ) : (
        <>
          <div className="no-print ws-panel">
            {mode === 'nase' ? (
              <select value={topicId} onChange={(e) => setTopicId(e.target.value)} aria-label="Téma pracovního listu" className="px-3 py-2 rounded-xl border-2 border-slate-200 font-bold text-sm bg-white text-slate-800">
                {KID_ASSIGNABLE_TOPICS.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
              </select>
            ) : (
              <div className="ws-pick" data-ws-pick="">
                <input value={ownTitle} maxLength={40} onChange={(e) => setOwnTitle(e.target.value)} placeholder="Nadpis listu, např. Opakování na pátek" aria-label="Nadpis vlastního listu" className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 font-bold text-sm bg-white text-slate-800" />
                <p className="ws-hint">Zaškrtni 4 až {KID_WS_MAX_CUSTOM} slov z libovolných témat. Vybráno: {picked.length}</p>
                {KID_ASSIGNABLE_TOPICS.map((t) => (
                  <details key={t.id}>
                    <summary>{t.title}{t.words.some((w) => picked.includes(`${t.id}|${w.word}`)) ? ' ✓' : ''}</summary>
                    <div className="ws-pickwords">
                      {t.words.map((w) => {
                        const key = `${t.id}|${w.word}`;
                        return (
                          <label key={key} className={picked.includes(key) ? 'on' : ''}>
                            <input type="checkbox" data-ws-word-pick={key} checked={picked.includes(key)} onChange={() => toggle(key)} />
                            <span className="ws-pickpic"><KidPic id={w.pic} /></span>
                            {w.word}
                          </label>
                        );
                      })}
                    </div>
                  </details>
                ))}
              </div>
            )}
            <div className="ws-kinds">
              {KID_WS_KINDS.map((k) => (
                <button key={k.id} type="button" data-ws-kind={k.id} title={k.hint} onClick={() => setKind(k.id)} className={`${btn} ${kind === k.id ? 'bg-sky-500 text-white' : 'bg-white text-slate-700 border-2 border-slate-200'}`}>
                  {k.title}
                </button>
              ))}
            </div>
            <div className="ws-actions">
              <button type="button" onClick={() => setSeed(Date.now())} className={`${btn} bg-slate-100 text-slate-700`}>🔀 Zamíchat</button>
              <button type="button" data-ws-print="" disabled={!data} onClick={() => window.print()} className={`${btn} bg-emerald-500 text-white disabled:opacity-50`}>🖨 Vytisknout</button>
            </div>
            <p className="ws-hint">Každé zamíchání dá nový list. Při tisku zvol velikost papíru A4.</p>
          </div>
          {data ? (
            <KidWsSheet
              title={mode === 'vlastni' ? ownTitle.trim() || 'Můj pracovní list' : topic.title}
              sub={`Angličtina pro malé · ${KID_WS_KINDS.find((k) => k.id === kind)!.title}`}
              data={data}
            />
          ) : (
            <p className="no-print ws-hint" data-ws-empty="">Vyber aspoň 4 slova a list se tu hned ukáže.</p>
          )}
        </>
      )}
    </div>
  );
}
