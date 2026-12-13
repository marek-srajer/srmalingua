// ============================================================================
// DIALOGY ZE ŽIVOTA: krátké scénky (restaurace, lékař, nádraží, obchod; v angličtině 10 scén).
// Partner mluví sám (v angličtině nahrávky ze Speka, jinak syntéza řeči), žák skládá své repliky z kartiček (slovo navíc
// nesmí být platná alternativa). Za dokončenou scénu +10 XP. Obsah po jazycích kurzu;
// španělštinu zatím nekontroloval rodilý mluvčí (viz kurzy/es-STAV.md).
// ============================================================================
interface DialogLine {
  /** p = partner (jen zazní a ukáže se), y = žák skládá */
  who: 'p' | 'y';
  text: string;
  cz: string;
  /** kartička navíc (jen u replik žáka) */
  x?: string;
}
interface DialogScene { id: string; icon: string; title: string; lines: DialogLine[] }

const DIALOGS: Record<string, DialogScene[]> = {
  de: [
    { id: 'restaurace', icon: '🍽️', title: 'V restauraci', lines: [
      { who: 'p', text: 'Guten Tag! Was möchten Sie trinken?', cz: 'Dobrý den! Co si dáte k pití?' },
      { who: 'y', text: 'Ich möchte ein Wasser, bitte.', cz: 'Dal(a) bych si vodu, prosím.', x: 'einen' },
      { who: 'p', text: 'Und was möchten Sie essen?', cz: 'A co si dáte k jídlu?' },
      { who: 'y', text: 'Ich nehme die Suppe.', cz: 'Vezmu si polévku.', x: 'der' },
      { who: 'p', text: 'Hat es Ihnen geschmeckt?', cz: 'Chutnalo Vám?' },
      { who: 'y', text: 'Die Rechnung, bitte.', cz: 'Účet, prosím.', x: 'Der' }
    ] },
    { id: 'lekar', icon: '🩺', title: 'U lékaře', lines: [
      { who: 'p', text: 'Was fehlt Ihnen?', cz: 'Co Vám je?' },
      { who: 'y', text: 'Ich habe Kopfschmerzen.', cz: 'Bolí mě hlava.', x: 'bin' },
      { who: 'p', text: 'Seit wann haben Sie die Schmerzen?', cz: 'Odkdy Vás to bolí?' },
      { who: 'y', text: 'Seit zwei Tagen.', cz: 'Dva dny.', x: 'Tage' },
      { who: 'p', text: 'Nehmen Sie diese Tabletten.', cz: 'Berte tyto prášky.' },
      { who: 'y', text: 'Vielen Dank, Herr Doktor.', cz: 'Moc děkuji, pane doktore.', x: 'Frau' }
    ] },
    { id: 'nadrazi', icon: '🚆', title: 'Na nádraží', lines: [
      { who: 'p', text: 'Wohin möchten Sie fahren?', cz: 'Kam chcete jet?' },
      { who: 'y', text: 'Ich möchte nach Berlin fahren.', cz: 'Chci jet do Berlína.', x: 'in' },
      { who: 'p', text: 'Einfach oder hin und zurück?', cz: 'Jednosměrnou, nebo zpáteční?' },
      { who: 'y', text: 'Hin und zurück, bitte.', cz: 'Zpáteční, prosím.', x: 'oder' },
      { who: 'p', text: 'Der Zug fährt um zehn Uhr.', cz: 'Vlak jede v deset hodin.' },
      { who: 'y', text: 'Von welchem Gleis fährt der Zug?', cz: 'Z kterého nástupiště vlak jede?', x: 'welcher' }
    ] },
    { id: 'obchod', icon: '🛍️', title: 'V obchodě', lines: [
      { who: 'p', text: 'Kann ich Ihnen helfen?', cz: 'Můžu Vám pomoct?' },
      { who: 'y', text: 'Ich suche eine Jacke.', cz: 'Hledám bundu.', x: 'einen' },
      { who: 'p', text: 'Welche Größe brauchen Sie?', cz: 'Jakou velikost potřebujete?' },
      { who: 'y', text: 'Ich brauche Größe M.', cz: 'Potřebuju velikost M.', x: 'habe' },
      { who: 'p', text: 'Die Jacke kostet fünfzig Euro.', cz: 'Bunda stojí padesát eur.' },
      { who: 'y', text: 'Kann ich mit Karte zahlen?', cz: 'Můžu platit kartou?', x: 'in' }
    ] }
  ],
  en: [
    { id: 'restaurace', icon: '🍽️', title: 'V restauraci', lines: [
      { who: 'p', text: 'Hello! What would you like to drink?', cz: 'Dobrý den! Co si dáte k pití?' },
      { who: 'y', text: 'I would like some water, please.', cz: 'Dal(a) bych si vodu, prosím.', x: 'any' },
      { who: 'p', text: 'And what would you like to eat?', cz: 'A co si dáte k jídlu?' },
      { who: 'y', text: "I'll have the soup.", cz: 'Vezmu si polévku.', x: 'eats' },
      { who: 'p', text: 'Did you enjoy your meal?', cz: 'Chutnalo Vám?' },
      { who: 'y', text: 'Yes, it was very good.', cz: 'Ano, bylo to moc dobré.', x: 'were' }
    ] },
    { id: 'lekar', icon: '🩺', title: 'U lékaře', lines: [
      { who: 'p', text: 'What seems to be the problem?', cz: 'Co Vás trápí?' },
      { who: 'y', text: 'I have a headache.', cz: 'Bolí mě hlava.', x: 'am' },
      { who: 'p', text: 'How long have you had it?', cz: 'Jak dlouho Vás to bolí?' },
      { who: 'y', text: 'For two days.', cz: 'Dva dny.', x: 'Since' },
      { who: 'p', text: 'Take these tablets twice a day.', cz: 'Berte tyto prášky dvakrát denně.' },
      { who: 'y', text: 'Thank you very much, doctor.', cz: 'Moc děkuji, pane doktore.', x: 'many' }
    ] },
    { id: 'nadrazi', icon: '🚆', title: 'Na nádraží', lines: [
      { who: 'p', text: 'Where would you like to go?', cz: 'Kam chcete jet?' },
      { who: 'y', text: 'I would like to go to London.', cz: 'Chtěl(a) bych jet do Londýna.', x: 'at' },
      { who: 'p', text: 'Single or return?', cz: 'Jednosměrnou, nebo zpáteční?' },
      { who: 'y', text: 'Return, please.', cz: 'Zpáteční, prosím.', x: 'Returns' },
      { who: 'p', text: "The train leaves at ten o'clock.", cz: 'Vlak jede v deset hodin.' },
      { who: 'y', text: 'Which platform does it leave from?', cz: 'Z kterého nástupiště jede?', x: 'do' }
    ] },
    { id: 'obchod', icon: '🛍️', title: 'V obchodě', lines: [
      { who: 'p', text: 'Can I help you?', cz: 'Můžu Vám pomoct?' },
      { who: 'y', text: 'I am looking for a jacket.', cz: 'Hledám bundu.', x: 'at' },
      { who: 'p', text: 'What size do you need?', cz: 'Jakou velikost potřebujete?' },
      { who: 'y', text: 'I need a medium.', cz: 'Potřebuju velikost M.', x: 'am' },
      { who: 'p', text: 'This jacket costs fifty pounds.', cz: 'Tahle bunda stojí padesát liber.' },
      { who: 'y', text: 'Can I pay by card?', cz: 'Můžu platit kartou?', x: 'in' }
    ] },
    { id: 'kavarna', icon: '☕', title: 'V kavárně', lines: [
      { who: 'p', text: 'Hi! What can I get you?', cz: 'Dobrý den! Co si dáte?' },
      { who: 'y', text: 'A cappuccino, please.', cz: 'Cappuccino, prosím.', x: 'An' },
      { who: 'p', text: 'Is that to have here or to take away?', cz: 'Tady, nebo s sebou?' },
      { who: 'y', text: 'To take away, please.', cz: 'S sebou, prosím.', x: 'for' },
      { who: 'p', text: "That's three pounds fifty.", cz: 'To bude tři libry padesát.' },
      { who: 'y', text: 'Here you are.', cz: 'Tady máte.', x: 'is' }
    ] },
    { id: 'hotel', icon: '🏨', title: 'V hotelu', lines: [
      { who: 'p', text: 'Good evening. How can I help you?', cz: 'Dobrý večer. Jak Vám můžu pomoct?' },
      { who: 'y', text: 'I have a reservation for two nights.', cz: 'Mám rezervaci na dvě noci.', x: 'night' },
      { who: 'p', text: 'Can I see your passport, please?', cz: 'Můžu vidět Váš pas, prosím?' },
      { who: 'y', text: 'Yes, here it is.', cz: 'Ano, tady je.', x: 'are' },
      { who: 'p', text: 'Your room is on the third floor.', cz: 'Váš pokoj je ve třetím patře.' },
      { who: 'y', text: 'What time is breakfast?', cz: 'V kolik je snídaně?', x: 'does' }
    ] },
    { id: 'cesta', icon: '🗺️', title: 'Ptám se na cestu', lines: [
      { who: 'p', text: 'You look lost. Can I help?', cz: 'Vypadáte ztraceně. Můžu pomoct?' },
      { who: 'y', text: 'Where is the train station?', cz: 'Kde je nádraží?', x: 'are' },
      { who: 'p', text: 'Go straight on and then turn left.', cz: 'Jděte rovně a pak doleva.' },
      { who: 'y', text: 'Is it far from here?', cz: 'Je to odsud daleko?', x: 'of' },
      { who: 'p', text: "No, it's about five minutes on foot.", cz: 'Ne, asi pět minut pěšky.' },
      { who: 'y', text: 'Thank you for your help.', cz: 'Děkuju za pomoc.', x: 'of' }
    ] },
    { id: 'letiste', icon: '✈️', title: 'Na letišti', lines: [
      { who: 'p', text: 'Good morning. Where are you flying to today?', cz: 'Dobré ráno. Kam dnes letíte?' },
      { who: 'y', text: 'I am flying to Dublin.', cz: 'Letím do Dublinu.', x: 'at' },
      { who: 'p', text: 'Do you have any bags to check in?', cz: 'Máte nějaká zavazadla k odbavení?' },
      { who: 'y', text: 'Just one suitcase.', cz: 'Jen jeden kufr.', x: 'ones' },
      { who: 'p', text: 'Here is your boarding pass. Gate twelve.', cz: 'Tady je Vaše palubní vstupenka. Brána dvanáct.' },
      { who: 'y', text: 'When does boarding start?', cz: 'Kdy začíná nástup do letadla?', x: 'do' }
    ] },
    { id: 'seznameni', icon: '👋', title: 'Seznámení', lines: [
      { who: 'p', text: "Hi! I'm Tom. Nice to meet you.", cz: 'Ahoj! Já jsem Tom. Rád tě poznávám.' },
      { who: 'y', text: 'Nice to meet you too.', cz: 'Taky tě rád(a) poznávám.', x: 'meeting' },
      { who: 'p', text: 'Where are you from?', cz: 'Odkud jsi?' },
      { who: 'y', text: 'I am from the Czech Republic.', cz: 'Jsem z Česka.', x: 'of' },
      { who: 'p', text: 'Cool! And what do you do?', cz: 'Super! A co děláš?' },
      { who: 'y', text: 'I work in an office.', cz: 'Pracuju v kanceláři.', x: 'a' }
    ] },
    { id: 'telefon', icon: '📞', title: 'Telefonát', lines: [
      { who: 'p', text: 'Hello, Green Dental Clinic. How can I help?', cz: 'Dobrý den, zubní klinika Green. Jak Vám můžu pomoct?' },
      { who: 'y', text: 'I would like to make an appointment.', cz: 'Chtěl(a) bych se objednat.', x: 'a' },
      { who: 'p', text: 'Is Thursday at nine OK?', cz: 'Hodí se Vám čtvrtek v devět?' },
      { who: 'y', text: 'Yes, that is fine.', cz: 'Ano, to mi vyhovuje.', x: 'are' },
      { who: 'p', text: 'Great, see you on Thursday.', cz: 'Výborně, uvidíme se ve čtvrtek.' },
      { who: 'y', text: 'Thank you. Goodbye.', cz: 'Děkuju. Na shledanou.', x: 'Goodbyes' }
    ] }
  ],
  es: [
    { id: 'restaurace', icon: '🍽️', title: 'V restauraci', lines: [
      { who: 'p', text: '¡Hola! ¿Qué quiere beber?', cz: 'Dobrý den! Co si dáte k pití?' },
      { who: 'y', text: 'Quiero un agua, por favor.', cz: 'Dal(a) bych si vodu, prosím.', x: 'una' },
      { who: 'p', text: '¿Y qué quiere comer?', cz: 'A co si dáte k jídlu?' },
      { who: 'y', text: 'Quiero la sopa.', cz: 'Dám si polévku.', x: 'el' },
      { who: 'p', text: '¿Le ha gustado la comida?', cz: 'Chutnalo Vám?' },
      { who: 'y', text: 'La cuenta, por favor.', cz: 'Účet, prosím.', x: 'El' }
    ] },
    { id: 'lekar', icon: '🩺', title: 'U lékaře', lines: [
      { who: 'p', text: '¿Qué le pasa?', cz: 'Co Vám je?' },
      { who: 'y', text: 'Me duele la cabeza.', cz: 'Bolí mě hlava.', x: 'mi' },
      { who: 'p', text: '¿Desde cuándo le duele?', cz: 'Odkdy Vás to bolí?' },
      { who: 'y', text: 'Desde hace dos días.', cz: 'Dva dny.', x: 'hay' },
      { who: 'p', text: 'Tome estas pastillas.', cz: 'Berte tyto prášky.' },
      { who: 'y', text: 'Muchas gracias, doctor.', cz: 'Moc děkuji, pane doktore.', x: 'Muchos' }
    ] },
    { id: 'nadrazi', icon: '🚆', title: 'Na nádraží', lines: [
      { who: 'p', text: '¿Adónde quiere ir?', cz: 'Kam chcete jet?' },
      { who: 'y', text: 'Quiero ir a Madrid.', cz: 'Chci jet do Madridu.', x: 'en' },
      { who: 'p', text: '¿Solo ida o ida y vuelta?', cz: 'Jednosměrnou, nebo zpáteční?' },
      { who: 'y', text: 'Ida y vuelta, por favor.', cz: 'Zpáteční, prosím.', x: 'o' },
      { who: 'p', text: 'El tren sale a las diez.', cz: 'Vlak jede v deset.' },
      { who: 'y', text: '¿De qué andén sale el tren?', cz: 'Z kterého nástupiště vlak jede?', x: 'la' }
    ] },
    { id: 'obchod', icon: '🛍️', title: 'V obchodě', lines: [
      { who: 'p', text: '¿Puedo ayudarle?', cz: 'Můžu Vám pomoct?' },
      { who: 'y', text: 'Busco una chaqueta.', cz: 'Hledám bundu.', x: 'un' },
      { who: 'p', text: '¿Qué talla necesita?', cz: 'Jakou velikost potřebujete?' },
      { who: 'y', text: 'Necesito la talla M.', cz: 'Potřebuju velikost M.', x: 'el' },
      { who: 'p', text: 'La chaqueta cuesta cincuenta euros.', cz: 'Bunda stojí padesát eur.' },
      { who: 'y', text: '¿Puedo pagar con tarjeta?', cz: 'Můžu platit kartou?', x: 'en' }
    ] }
  ]
};
const DIALOG_XP = 10;
let dialogAudioEl: HTMLAudioElement | null = null;
const dialogStop = () => {
  if (dialogAudioEl) dialogAudioEl.pause();
  dialogAudioEl = null;
};
/** Řádek i scény: v angličtině nahrávka (Speko, audio/dialogy/en/<scéna>-<i>.m4a), jinak nebo při selhání hlas prohlížeče; onEnd po dohrání */
function dialogSay(sceneId: string, i: number, text: string, onEnd?: () => void) {
  dialogStop();
  const browser = () => {
    speakGerman(text);
    if (onEnd) window.setTimeout(onEnd, 1200);
  };
  if (ACTIVE_COURSE !== 'en') return browser();
  const a = new Audio(`audio/dialogy/en/${sceneId}-${i}.m4a`);
  dialogAudioEl = a;
  a.onended = () => {
    if (dialogAudioEl === a && onEnd) onEnd();
  };
  a.play().catch(() => {
    if (dialogAudioEl === a) browser();
  });
}
/** Slova repliky bez interpunkce (kartičky) */
const dialogWords = (t: string) => t.replace(/[¡¿]/g, '').replace(/[.,!?]/g, '').split(' ').filter(Boolean);

function DialogPlayer({ scene, onDone, onClose }: { scene: DialogScene; onDone: () => void; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<'' | 'ok' | 'bad'>('');
  const { picked, gap, add, remove, clear } = useGapPicker();
  const line = scene.lines[step];
  const words = line && line.who === 'y' ? dialogWords(line.text) : [];
  const bank = line && line.who === 'y' ? [...words, line.x || ''].filter(Boolean).reverse() : [];
  useEffect(() => {
    // partner mluví sám a po chvilce přijde na řadu žák
    if (!line || line.who !== 'p') return undefined;
    let alive = true;
    dialogSay(scene.id, step, line.text, () => alive && setStep((s) => s + 1));
    return () => {
      alive = false;
    };
  }, [step]);
  useEffect(() => dialogStop, []);
  // rozhovor roste dolů: odpověď s tlačítkem držíme v obraze (96 px = spodní lišta na telefonu)
  const answerRef = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (answerRef.current) answerRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [step, result]);
  const said = scene.lines.slice(0, step).concat(line && line.who === 'p' ? [line] : []);
  const check = () => {
    const ok = picked.map((i) => bank[i]).join(' ') === words.join(' ');
    setResult(ok ? 'ok' : 'bad');
    if (ok) dialogSay(scene.id, step, line.text);
  };
  const next = () => {
    clear();
    setResult('');
    if (step + 1 >= scene.lines.length) onDone();
    else setStep(step + 1);
  };
  return (
    <div className="space-y-3" data-dialog={scene.id}>
      <div className="flex items-center justify-between gap-2">
        <p className="font-black text-lg text-slate-800 dark:text-white">{scene.icon} {scene.title}</p>
        <button type="button" onClick={onClose} className="px-3 py-1.5 rounded-xl text-sm font-black bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer">Zavřít</button>
      </div>
      <div className="space-y-2">
        {said.map((l, i) => (
          <div key={i} className={`max-w-[85%] p-3 rounded-2xl text-sm font-bold ${l.who === 'p' ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-900 dark:text-sky-100' : 'ml-auto bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-100'}`}>
            <p className="font-black">{l.text}</p>
            <p className="text-xs opacity-80">{l.cz}</p>
          </div>
        ))}
      </div>
      {line && line.who === 'y' && (
        <div ref={answerRef} style={{ scrollMarginBottom: 96 }} className="space-y-2 p-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700">
          <p className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">Tvoje odpověď: {line.cz}</p>
          <div className="flex flex-wrap gap-2 min-h-[48px] pb-2 border-b-2 border-slate-100 dark:border-slate-800" data-dialog-answer="">
            {picked.map((i, k) => (
              <React.Fragment key={i}>
                {gap === k && <span data-gap="" className="px-3 py-2 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 text-slate-400 font-extrabold">{k + 1}. ?</span>}
                <button type="button" disabled={result === 'ok'} onClick={() => { remove(i); setResult(''); }} className={`px-3 py-2 rounded-xl font-extrabold cursor-pointer ${POS_CONFIG[customPos(bank[i])].selectedTileClass}`}>{bank[i]}</button>
              </React.Fragment>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {bank.map((w, i) =>
              picked.includes(i) ? null : (
                <button key={i} type="button" data-dialog-tile={w} onClick={() => { add(i); setResult(''); speakGerman(w); }} className={`px-3 py-2 rounded-xl font-extrabold cursor-pointer ${POS_CONFIG[customPos(w)].tileClass}`}>{w}</button>
              )
            )}
          </div>
          {result === 'ok' && <p role="status" className="text-sm font-black text-emerald-700 dark:text-emerald-300">Výborně! {line.text}</p>}
          {result === 'bad' && <p role="status" className="text-sm font-black text-rose-600 dark:text-rose-300">Skoro! Zkus to znovu, jedna kartička navíc do věty nepatří.</p>}
          {result === 'ok' ? (
            <button type="button" onClick={next} className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black border-b-4 border-emerald-700 cursor-pointer">Pokračovat</button>
          ) : (
            <button type="button" disabled={!picked.length} onClick={check} className="w-full py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-900 font-black border-b-4 border-amber-600 cursor-pointer">Zkontrolovat</button>
          )}
        </div>
      )}
    </div>
  );
}

/** Karta v Trezoru (pod Spoj dvojice): výběr scény a přehrávač (za dokončenou scénu +10 XP) */
function DialogsCard({ onReward }: { onReward: (xp: number) => void }) {
  const scenes = DIALOGS[ACTIVE_COURSE] || [];
  const [open, setOpen] = useState<DialogScene | null>(null);
  const [done, setDone] = useState<string[]>([]);
  if (!scenes.length) return null;
  return (
    <div data-dialogs="" className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-4 space-y-3">
      {open ? (
        <DialogPlayer
          scene={open}
          onClose={() => setOpen(null)}
          onDone={() => {
            onReward(DIALOG_XP);
            setDone((d) => (d.includes(open.id) ? d : [...d, open.id]));
            setOpen(null);
          }}
        />
      ) : (
        <>
          <p className="font-black text-slate-800 dark:text-white">💬 Dialogy ze života</p>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Krátké rozhovory: partner mluví, ty skládáš odpovědi. +{DIALOG_XP} XP za scénu.</p>
          <div className="grid grid-cols-2 gap-2">
            {scenes.map((s) => (
              <button key={s.id} type="button" data-dialog-open={s.id} onClick={() => setOpen(s)} className="p-3 rounded-2xl border-2 border-b-4 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-left font-black text-sm text-slate-800 dark:text-white cursor-pointer">
                {s.icon} {s.title}{done.includes(s.id) ? ' ✓' : ''}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
