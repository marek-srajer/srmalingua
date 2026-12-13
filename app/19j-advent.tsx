// ============================================================================
// ADVENTNÍ KALENDÁŘ (1.–24. 12.): karta na hlavní stránce (dospělí, obsah podle
// aktivního kurzu) a obrázková verze v dětském profilu. Den podle Prahy (isoToday),
// zmeškaná okénka jdou otevřít později. Odměna: dospělí +10 XP, 24. 12. vánoční
// stromek do Pevnosti; děti hvězdička. Stav: user.advent / kids.advent = {y, d: [dny]}.
// ============================================================================
type AdventItem =
  | { k: 'word'; w: string; cz: string; e: string }
  | { k: 'quiz'; q: string; o: string[]; a: number; x?: string }
  | { k: 'sent'; cz: string; w: string[]; ok?: string[] }
  | { k: 'pairs'; p: [string, string][] }
  | { k: 'fact'; e: string; t: string; p: string }
  | { k: 'song'; l: string; cz: string; src: string }
  | { k: 'gift' };

const ADVENT_XP = 10;
const ADVENT: Record<string, AdventItem[]> = {
  de: [
    { k: 'word', e: '🕯️', w: 'der Adventskranz', cz: 'adventní věnec' },
    { k: 'quiz', q: 'Jak se řekne německy „svíčka“?', o: ['der Stern', 'die Kerze', 'das Geschenk'], a: 1 },
    { k: 'sent', cz: 'Dnes pečeme cukroví.', w: ['Wir', 'backen', 'heute', 'Plätzchen'], ok: ['Heute backen wir Plätzchen'] },
    { k: 'fact', e: '🗓️', t: 'Adventní kalendář', p: 'Adventní kalendář s okénky pochází z Německa. První tištěný vyšel kolem roku 1908 v Mnichově.' },
    { k: 'word', e: '🎅', w: 'der Nikolaus', cz: 'Mikuláš' },
    { k: 'fact', e: '🥾', t: 'Nikolaustag', p: 'V Německu si děti večer 5. prosince vyčistí boty a nechají je za dveřmi. Ráno v nich najdou sladkosti a drobné dárky od Mikuláše.' },
    { k: 'quiz', q: 'Co znamená „der Schneemann“?', o: ['sněhulák', 'sněhová vločka', 'sáňky'], a: 0 },
    { k: 'pairs', p: [['der Schnee', 'sníh'], ['das Geschenk', 'dárek'], ['die Kerze', 'svíčka'], ['der Stern', 'hvězda']] },
    { k: 'word', e: '🎪', w: 'der Weihnachtsmarkt', cz: 'vánoční trh' },
    { k: 'song', l: 'Stille Nacht, heilige Nacht,\nalles schläft, einsam wacht…', cz: 'Tichá noc, svatá noc, všechno spí, jen bdí…', src: 'Text Joseph Mohr, 1816 – volné dílo.' },
    { k: 'quiz', q: 'Které slovo má člen „das“?', o: ['Geschenk', 'Stern', 'Kerze'], a: 0, x: 'das Geschenk (dárek), ale der Stern a die Kerze.' },
    { k: 'sent', cz: 'Kupuji dárek.', w: ['Ich', 'kaufe', 'ein', 'Geschenk'] },
    { k: 'fact', e: '☕', t: 'Na vánočním trhu', p: 'Na německých vánočních trzích se pije Glühwein (svařené víno). Děti dostanou Kinderpunsch – teplý ovocný punč bez alkoholu.' },
    { k: 'word', e: '🍪', w: 'die Plätzchen', cz: 'vánoční cukroví' },
    { k: 'quiz', q: 'Jak se německy přeje „Veselé Vánoce!“?', o: ['Frohe Weihnachten!', 'Guten Rutsch!', 'Gute Besserung!'], a: 0, x: '„Guten Rutsch!“ se přeje na Silvestra.' },
    { k: 'pairs', p: [['der Baum', 'strom'], ['die Glocke', 'zvon'], ['der Engel', 'anděl'], ['die Kugel', 'baňka']] },
    { k: 'song', l: 'O Tannenbaum, o Tannenbaum,\nwie treu sind deine Blätter!', cz: 'Ó jedličko, ó jedličko, jak věrné jsou tvé listy!', src: 'Text Ernst Anschütz, 1824 – volné dílo.' },
    { k: 'word', e: '🫚', w: 'der Lebkuchen', cz: 'perník' },
    { k: 'sent', cz: 'Dnes sněží.', w: ['Es', 'schneit', 'heute'], ok: ['Heute schneit es'] },
    { k: 'fact', e: '👼', t: 'Kdo nosí dárky?', p: 'Na jihu Německa a v Rakousku nosí dárky das Christkind (Ježíšek), na severu spíš der Weihnachtsmann.' },
    { k: 'quiz', q: 'Co znamená „der Weihnachtsbaum“?', o: ['vánoční stromek', 'vánoční trh', 'vánoční dárek'], a: 0 },
    { k: 'word', e: '🛷', w: 'der Schlitten', cz: 'sáně' },
    { k: 'fact', e: '🌟', t: 'Heiligabend', p: 'I v Německu je hlavní den Štědrý večer – der Heiligabend. Dárky se rozbalují 24. prosince večer.' },
    { k: 'gift' }
  ],
  en: [
    { k: 'word', e: '🗓️', w: 'the Advent calendar', cz: 'adventní kalendář' },
    { k: 'quiz', q: 'Jak se řekne anglicky „sněhulák“?', o: ['snowman', 'snowball', 'snowflake'], a: 0 },
    { k: 'sent', cz: 'Zdobíme stromek.', w: ['We', 'decorate', 'the', 'tree'] },
    { k: 'fact', e: '🎉', t: 'Christmas crackers', p: 'V Británii se u vánočního oběda trhají crackers – papírové ruličky, které při roztržení prásknou. Uvnitř je papírová korunka, vtip a drobnost.' },
    { k: 'word', e: '🧦', w: 'the stocking', cz: 'punčocha na dárky' },
    { k: 'fact', e: '🎅', t: 'Stockings', p: 'Děti v Británii a v USA věší na Štědrý večer punčochy (stockings). Ráno 25. prosince v nich najdou dárky od Santa Clause.' },
    { k: 'quiz', q: 'Co znamená „mistletoe“?', o: ['jmelí', 'cesmína', 'skořice'], a: 0, x: 'Podle tradice se lidé pod jmelím políbí.' },
    { k: 'pairs', p: [['snow', 'sníh'], ['gift', 'dárek'], ['candle', 'svíčka'], ['star', 'hvězda']] },
    { k: 'word', e: '🦌', w: 'the reindeer', cz: 'sob (i v množném čísle reindeer)' },
    { k: 'song', l: 'Dashing through the snow\nin a one-horse open sleigh…', cz: 'Řítíme se sněhem v otevřených saních s jedním koněm…', src: 'Jingle Bells, James Lord Pierpont, 1857 – volné dílo.' },
    { k: 'quiz', q: 'Kdy se v Británii a v USA rozbalují dárky?', o: ['24. prosince večer', '25. prosince ráno', '6. ledna'], a: 1 },
    { k: 'sent', cz: 'Balím dárky.', w: ['I', 'wrap', 'the', 'presents'] },
    { k: 'fact', e: '🥧', t: 'Mince pies', p: 'K anglickým Vánocům patří mince pies – malé koláčky plněné sladkou směsí z rozinek a koření.' },
    { k: 'word', e: '🍪', w: 'the gingerbread', cz: 'perník' },
    { k: 'quiz', q: 'Jak se anglicky přeje „Šťastný nový rok!“?', o: ['Happy New Year!', 'Merry New Year!', 'Good New Year!'], a: 0 },
    { k: 'pairs', p: [['tree', 'strom'], ['bell', 'zvon'], ['angel', 'anděl'], ['sleigh', 'sáně']] },
    { k: 'song', l: 'Silent night, holy night,\nall is calm, all is bright…', cz: 'Tichá noc, svatá noc, vše je klidné, vše je jasné…', src: 'Anglický text John Freeman Young, 1859 – volné dílo.' },
    { k: 'word', e: '💚', w: 'the wreath', cz: 'věnec' },
    { k: 'sent', cz: 'Dnes sněží.', w: ['It', 'is', 'snowing', 'today'], ok: ['Today it is snowing'] },
    { k: 'fact', e: '⚽', t: 'Boxing Day', p: '26. prosinec se v Británii jmenuje Boxing Day. Je volno, hraje se fotbal a začínají výprodeje.' },
    { k: 'quiz', q: 'Co znamená „chimney“?', o: ['komín', 'krb', 'střecha'], a: 0, x: 'Santa Claus leze do domu komínem.' },
    { k: 'word', e: '🔥', w: 'the fireplace', cz: 'krb' },
    { k: 'fact', e: '🦃', t: 'Christmas Day', p: 'Štědrý den je anglicky Christmas Eve. Hlavní svátek je ale 25. prosince – Christmas Day – s velkým obědem, často s krocanem.' },
    { k: 'gift' }
  ],
  es: [
    { k: 'word', e: '🗓️', w: 'el calendario de Adviento', cz: 'adventní kalendář' },
    { k: 'quiz', q: 'Jak se řekne španělsky „dárek“?', o: ['el regalo', 'la vela', 'la estrella'], a: 0 },
    { k: 'sent', cz: 'Moje máma peče sušenky.', w: ['Mi', 'madre', 'hace', 'galletas'] },
    { k: 'fact', e: '🍬', t: 'El turrón', p: 'Typická španělská vánoční sladkost je turrón – nugát z mandlí a medu.' },
    { k: 'word', e: '🌙', w: 'la Nochebuena', cz: 'Štědrý večer' },
    { k: 'fact', e: '🎟️', t: 'El Gordo', p: '22. prosince se losuje vánoční loterie El Gordo. Výherní čísla zpívají děti ze školy San Ildefonso v Madridu a celé Španělsko to sleduje v televizi.' },
    { k: 'quiz', q: 'Co znamená „la vela“?', o: ['svíčka', 'hvězda', 'zvonek'], a: 0 },
    { k: 'pairs', p: [['la nieve', 'sníh'], ['el regalo', 'dárek'], ['la vela', 'svíčka'], ['la estrella', 'hvězda']] },
    { k: 'word', e: '🐑', w: 'el belén', cz: 'betlém' },
    { k: 'song', l: 'Pero mira cómo beben\nlos peces en el río…', cz: 'Ale podívej, jak pijí ryby v řece…', src: 'Los peces en el río, lidová koleda – volné dílo.' },
    { k: 'quiz', q: 'Kdo ve Španělsku tradičně nosí dětem dárky 6. ledna?', o: ['Tři králové', 'Ježíšek', 'Mikuláš'], a: 0 },
    { k: 'sent', cz: 'Zdobíme stromek.', w: ['Decoramos', 'el', 'árbol'] },
    { k: 'fact', e: '🍇', t: 'Dvanáct hroznů', p: 'Na Silvestra jedí Španělé o půlnoci 12 hroznů vína – jeden při každém úderu hodin. Má to přinést štěstí na celý rok.' },
    { k: 'word', e: '🎶', w: 'el villancico', cz: 'koleda' },
    { k: 'quiz', q: 'Co znamená „¡Feliz Navidad!“?', o: ['Veselé Vánoce!', 'Šťastný nový rok!', 'Dobrou chuť!'], a: 0 },
    { k: 'pairs', p: [['el árbol', 'strom'], ['la campana', 'zvon'], ['el ángel', 'anděl'], ['la bola', 'baňka']] },
    { k: 'song', l: 'Noche de paz, noche de amor,\ntodo duerme en derredor…', cz: 'Tichá noc, noc lásky, všechno kolem spí…', src: 'Španělský text Federico Fliedner – volné dílo.' },
    { k: 'word', e: '⛄', w: 'el muñeco de nieve', cz: 'sněhulák' },
    { k: 'sent', cz: 'Je velká zima.', w: ['Hace', 'mucho', 'frío'] },
    { k: 'fact', e: '👑', t: 'Roscón de Reyes', p: '6. ledna se jí roscón de Reyes – kulatý koláč, ve kterém je schovaná malá figurka. Kdo ji najde, má štěstí.' },
    { k: 'quiz', q: 'Co znamená „los Reyes Magos“?', o: ['Tři králové', 'vánoční trhy', 'vánoční stromek'], a: 0 },
    { k: 'word', e: '🔔', w: 'la campana', cz: 'zvon' },
    { k: 'fact', e: '🍽️', t: 'Nochebuena', p: 'Na Štědrý večer (Nochebuena) se ve Španělsku sejde celá rodina u velké večeře. Dárky děti tradičně dostávají až 6. ledna od Tří králů, dnes často už i 25. prosince.' },
    { k: 'gift' }
  ]
};
/** Dětská verze: obrázek z KID_PICS (slovo a překlad bere z KIDS_COURSES.en) */
const KID_ADVENT = ['snow', 'star', 'snowman', 'candle', 'bell', 'socks', 'gloves', 'scarf', 'hat', 'sledge', 'cold', 'moon', 'angel', 'cake', 'teddy', 'coat', 'doll', 'sing', 'ball', 'happy', 'family', 'house', 'tree', 'present'];

/** Dnešní den adventu (1–24), jinak 0; testy mohou datum podvrhnout přes window.__SRMA_ADVENT_DATE */
function adventToday(): { y: number; day: number } {
  const t: string = (typeof window !== 'undefined' && (window as any).__SRMA_ADVENT_DATE) || isoToday();
  const y = Number(t.slice(0, 4));
  const m = Number(t.slice(5, 7));
  const d = Number(t.slice(8, 10));
  return { y, day: m === 12 && d >= 1 && d <= 24 ? d : 0 };
}
function sanitizeAdvent(raw: any): { y: number; d: number[] } | undefined {
  if (!raw || typeof raw !== 'object' || !Number.isInteger(raw.y) || !Array.isArray(raw.d)) return undefined;
  return { y: raw.y, d: Array.from(new Set<number>(raw.d.filter((x: unknown) => Number.isInteger(x) && (x as number) >= 1 && (x as number) <= 24))) };
}
const adventOpened = (a: { y: number; d: number[] } | undefined, y: number) => (a && a.y === y ? a.d : []);

/** Otevření okénka dospělým: +10 XP, 24. 12. vánoční stromek do Pevnosti; podruhé nic */
function adventGrant(u: UserAccount, day: number, y: number): UserAccount {
  const done = adventOpened(u.advent, y);
  if (done.includes(day)) return u;
  let next: UserAccount = { ...u, advent: { y, d: [...done, day] }, xp: u.xp + ADVENT_XP };
  if (day === 24 && u.fortress && canFortress(u) && !u.fortress.orn.includes('vanoce') && u.fortress.orn.length < 6 + 2 * 3 * FORT_OUTER.length) {
    next = { ...next, fortress: { ...u.fortress, orn: [...u.fortress.orn, 'vanoce'] } };
  }
  return next;
}

function adventSay(text: string, lang: string) {
  speakGerman(text.replace(/\n/g, ' ').replace(/…/g, ''), false, (COURSES[lang] || COURSES.de).speech);
}
/** Jazyk kalendáře: volba uložená v prohlížeči, jinak jazyk, který se člověk právě učí */
function adventLangInit(): string {
  try {
    const v = localStorage.getItem('srma_advent_lang');
    if (v && ADVENT[v]) return v;
  } catch (e) {
    /* bez localStorage */
  }
  return ADVENT[ACTIVE_COURSE] ? ACTIVE_COURSE : 'de';
}

function AdventWindow({ item, day, lang, fresh, gotTree, onClose }: { item: AdventItem; day: number; lang: string; fresh: boolean; gotTree: boolean; onClose: () => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [built, setBuilt] = useState<string[]>([]);
  const [left, setLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [miss, setMiss] = useState(false);
  const label: Record<AdventItem['k'], string> = { word: 'Slovíčko dne', quiz: 'Minikvíz', sent: 'Poskládej větu', pairs: 'Spoj dvojice', fact: 'Jak se slaví jinde', song: 'Koleda', gift: 'Štědrý den' };
  const listen = (t: string) => (
    <button type="button" className="adv-btn" onClick={() => adventSay(t, lang)}>🔊 Poslechnout</button>
  );
  let body: any = null;
  if (item.k === 'word') {
    body = (
      <>
        <div className="adv-art">{item.e}</div>
        <p className="adv-word">{item.w}</p>
        <p className="adv-muted">{item.cz}</p>
        <div className="adv-opts">{listen(item.w)}</div>
      </>
    );
  } else if (item.k === 'quiz') {
    body = (
      <>
        <p className="adv-q">{item.q}</p>
        <div className="adv-opts">
          {item.o.map((o, i) => (
            <button
              key={o}
              type="button"
              data-adv-opt={i}
              disabled={picked !== null}
              className={`adv-btn${picked !== null && i === item.a ? ' ok' : ''}${picked === i && i !== item.a ? ' bad' : ''}`}
              onClick={() => setPicked(i)}
            >
              {o}
            </button>
          ))}
        </div>
        {picked !== null && <p className="adv-note" role="status">{picked === item.a ? 'Správně! ' : 'Skoro! '}{item.x || ''}</p>}
      </>
    );
  } else if (item.k === 'sent') {
    // kartičky v obráceném pořadí; built drží indexy do tohoto pole
    const shuffled = [...item.w].reverse();
    const full = built.length === item.w.length;
    const answer = built.map((i) => shuffled[+i]).join(' ');
    const right = [item.w.join(' '), ...(item.ok || [])].includes(answer);
    body = (
      <>
        <p className="adv-muted">{item.cz}</p>
        <div className="adv-built" data-adv-built="">
          {built.map((bi) => (
            <button key={bi} type="button" className="adv-tile" onClick={() => setBuilt(built.filter((x) => x !== bi))}>{shuffled[+bi]}</button>
          ))}
        </div>
        <div className="adv-opts">
          {shuffled.map((w, i) =>
            built.includes(String(i)) ? null : (
              <button key={i} type="button" className="adv-tile" data-adv-tile={w} onClick={() => setBuilt([...built, String(i)])}>{w}</button>
            )
          )}
        </div>
        {full && (
          <p className="adv-note" role="status">
            {right ? 'Správně! ✅' : `Skoro! Správně je „${item.w.join(' ')}.“`}
          </p>
        )}
        {full && right && <div className="adv-opts">{listen(answer)}</div>}
      </>
    );
  } else if (item.k === 'pairs') {
    const rights = [...item.p].reverse().map((x) => x[1]);
    const pick = (cz: string) => {
      if (!left) return;
      if (item.p.find((x) => x[0] === left)?.[1] === cz) {
        setMatched([...matched, left]);
        setLeft(null);
        setMiss(false);
      } else setMiss(true);
    };
    body = (
      <>
        <p className="adv-muted">Ťukni na slovo a pak na jeho překlad.</p>
        <div className="adv-pairs">
          <div className="adv-col">
            {item.p.map(([w]) => (
              <button
                key={w}
                type="button"
                data-adv-left={w}
                disabled={matched.includes(w)}
                className={`adv-btn${matched.includes(w) ? ' ok' : left === w ? ' sel' : ''}`}
                onClick={() => {
                  setLeft(w);
                  setMiss(false);
                  adventSay(w, lang);
                }}
              >
                {w}
              </button>
            ))}
          </div>
          <div className="adv-col">
            {rights.map((cz) => {
              const done = matched.some((w) => item.p.find((x) => x[0] === w)?.[1] === cz);
              return (
                <button key={cz} type="button" data-adv-right={cz} disabled={done} className={`adv-btn${done ? ' ok' : ''}`} onClick={() => pick(cz)}>
                  {cz}
                </button>
              );
            })}
          </div>
        </div>
        <p className="adv-note" role="status">{matched.length === item.p.length ? 'Hotovo, všechno spojeno! ✅' : miss ? 'To nesedí, zkus jiný překlad.' : ''}</p>
      </>
    );
  } else if (item.k === 'fact') {
    body = (
      <>
        <div className="adv-art">{item.e}</div>
        <p className="adv-word">{item.t}</p>
        <p className="adv-text">{item.p}</p>
      </>
    );
  } else if (item.k === 'song') {
    body = (
      <>
        <div className="adv-art">🎶</div>
        <p className="adv-song">{item.l}</p>
        <p className="adv-muted">{item.cz}</p>
        <p className="adv-note">{item.src}</p>
        <div className="adv-opts">{listen(item.l)}</div>
      </>
    );
  } else {
    body = (
      <>
        <div className="adv-art">🎁</div>
        <p className="adv-word">{COURSE_GREETING[lang]}</p>
        <p className="adv-text">Veselé Vánoce! Díky, že se s námi učíš.{gotTree ? ' Dárek: 🎄 vánoční stromek stojí ve tvé Pevnosti.' : ''}</p>
        <div className="adv-opts">{listen(COURSE_GREETING[lang])}</div>
      </>
    );
  }
  return (
    <div className="adv-overlay" role="dialog" aria-modal="true" aria-label={`Adventní okénko ${day}. prosince`} onClick={onClose}>
      <div className="adv-win" data-adv-win={day} onClick={(e) => e.stopPropagation()}>
        <div className="adv-win-top">
          <span className="adv-tag">{label[item.k]}</span>
          <span className="adv-muted">{day}. prosince</span>
        </div>
        {body}
        <p className="adv-reward" data-adv-reward="">{fresh ? `⚡ +${ADVENT_XP} XP za otevření okénka` : '✓ Okénko už máš otevřené'}</p>
        <button type="button" className="adv-btn primary" onClick={onClose}>Zavřít</button>
      </div>
    </div>
  );
}
const COURSE_GREETING: Record<string, string> = { de: 'Frohe Weihnachten!', en: 'Merry Christmas!', es: '¡Feliz Navidad!' };

/** Karta na hlavní stránce (jen 1.–24. 12.) */
function AdventCard({ currentUser, onOpen, autoPop }: { currentUser: UserAccount; onOpen: (day: number) => void; autoPop?: boolean }) {
  const { y, day: today } = adventToday();
  const [open, setOpen] = useState<{ day: number; fresh: boolean } | null>(null);
  const [lang, setLang] = useState(adventLangInit);
  const [ask, setAsk] = useState(false);
  const done = adventOpened(currentUser.advent, y);
  const todayDone = done.includes(today);
  // Na mobilu (karta je níž na stránce) se dnešní okénko jednou za den samo připomene; ne během úvodního návodu
  useEffect(() => {
    if (!autoPop || !today || todayDone || !currentUser.tourDone) return;
    if (!window.matchMedia || !window.matchMedia('(max-width: 1023px)').matches) return;
    // automatické testy v prosinci: okno by zakrylo jejich klikání (kromě testu kalendáře, který datum nastavuje sám)
    if (navigator.webdriver && !(window as any).__SRMA_ADVENT_DATE) return;
    const key = `${y}-12-${today}`;
    try {
      if (localStorage.getItem('srma_advent_pop') === key) return;
    } catch (e) {
      /* bez localStorage se ukáže při každém načtení */
    }
    const t = window.setTimeout(() => {
      setAsk(true);
      try {
        localStorage.setItem('srma_advent_pop', key);
      } catch (e) {
        /* bez localStorage */
      }
    }, 1500);
    return () => window.clearTimeout(t);
  }, [autoPop, today, todayDone, currentUser.tourDone, y]);
  if (!today) return null;
  const missed = Array.from({ length: today }, (_, i) => i + 1).filter((d) => !done.includes(d)).length;
  const items = ADVENT[lang];
  return (
    <div className="adv-card" data-advent="" aria-label="Adventní kalendář">
      <div className="adv-head">
        <span className="adv-title">🎄 Adventní kalendář</span>
        {missed > 0 && <span className="adv-pill">{missed === 1 ? '1 okénko čeká' : missed < 5 ? `${missed} okénka čekají` : `${missed} okének čeká`}</span>}
      </div>
      <div className="adv-langs" role="group" aria-label="Jazyk kalendáře">
        {Object.keys(ADVENT).map((id) => (
          <button
            key={id}
            type="button"
            data-adv-lang={id}
            aria-pressed={lang === id}
            className={`adv-lang${lang === id ? ' on' : ''}`}
            onClick={() => {
              setLang(id);
              try {
                localStorage.setItem('srma_advent_lang', id);
              } catch (e) {
                /* bez localStorage */
              }
            }}
          >
            {COURSES[id].flag} {COURSES[id].name}
          </button>
        ))}
      </div>
      <div className="adv-grid">
        {Array.from({ length: 24 }, (_, i) => i + 1).map((d) => {
          const st = d > today ? 'lock' : done.includes(d) ? 'done' : d === today ? 'today' : 'missed';
          return (
            <button
              key={d}
              type="button"
              data-adv-day={d}
              data-adv-state={st}
              className={`adv-d ${st}`}
              disabled={st === 'lock'}
              aria-label={`${d}. prosince${st === 'lock' ? ' – zatím zamčené' : st === 'done' ? ' – otevřené' : ''}`}
              onClick={() => {
                const fresh = !done.includes(d);
                onOpen(d);
                setOpen({ day: d, fresh });
              }}
            >
              {st === 'lock' ? '🔒' : d}
            </button>
          );
        })}
      </div>
      {ask && !open && (
        <div className="adv-overlay" role="dialog" aria-modal="true" aria-label="Adventní kalendář" data-adv-ask="" onClick={() => setAsk(false)}>
          <div className="adv-win" onClick={(e) => e.stopPropagation()}>
            <div className="adv-art">🎄</div>
            <p className="adv-q">Dnešní okénko adventního kalendáře čeká!</p>
            <p className="adv-muted">{today}. prosince · +{ADVENT_XP} XP za otevření</p>
            <button
              type="button"
              className="adv-btn primary"
              onClick={() => {
                setAsk(false);
                onOpen(today);
                setOpen({ day: today, fresh: true });
              }}
            >
              Otevřít
            </button>
            <button type="button" className="adv-btn" onClick={() => setAsk(false)}>
              Později
            </button>
          </div>
        </div>
      )}
      {open && (
        <AdventWindow
          item={items[open.day - 1]}
          day={open.day}
          lang={lang}
          fresh={open.fresh}
          gotTree={!!currentUser.fortress?.orn.includes('vanoce')}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  );
}

/** Dětská verze v KidApp: obrázek + anglické slovo, hvězdička za okénko */
function KidAdvent({ kids, speech, onOpen }: { kids: KidProgress; speech: string; onOpen: (day: number) => void }) {
  const { y, day: today } = adventToday();
  const [shown, setShown] = useState<{ day: number; fresh: boolean } | null>(null);
  if (!today) return null;
  const done = adventOpened(kids.advent, y);
  const wordOf = (pic: string) => KIDS_COURSES.en.topics.flatMap((t) => t.words).find((w) => w.pic === pic);
  const w = shown ? wordOf(KID_ADVENT[shown.day - 1]) : undefined;
  return (
    <div className="kid-advent" data-kid-advent="">
      <p className="kid-advent-title">🎄 Adventní kalendář</p>
      <div className="kid-advent-grid">
        {KID_ADVENT.map((pic, i) => {
          const d = i + 1;
          const st = d > today ? 'lock' : done.includes(d) ? 'done' : d === today ? 'today' : 'missed';
          return (
            <button
              key={d}
              type="button"
              data-kid-adv-day={d}
              className={`kid-adv-d ${st}`}
              disabled={st === 'lock'}
              aria-label={`${d}. prosince`}
              onClick={() => {
                const fresh = !done.includes(d);
                onOpen(d);
                setShown({ day: d, fresh });
                const word = wordOf(pic);
                if (word) kidPlay([word.word], speech);
              }}
            >
              {st === 'done' ? <KidPic id={pic} /> : st === 'lock' ? '🔒' : d}
            </button>
          );
        })}
      </div>
      {shown && w && (
        <div className="kid-adv-win" data-kid-adv-win={shown.day}>
          <span className="kid-adv-pic"><KidPic id={w.pic} /></span>
          <span>
            <span className="kid-adv-word">{w.word}</span>
            <span className="kid-adv-cz">{w.cz}</span>
            <span className="kid-adv-row">
              <button type="button" className="kid-small" onClick={() => kidPlay([w.word], speech)}>🔊 Znovu</button>
              {shown.fresh && <span className="kid-adv-star">+1 ⭐</span>}
            </span>
          </span>
        </div>
      )}
    </div>
  );
}
