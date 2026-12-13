// ============================================================================
// NÁVOD PO PRVNÍM PŘIHLÁŠENÍ: krátká prohlídka aplikace (zvýrazní místa na obrazovce)
// Kroky hledají prvky podle textu / popisku, takže fungují na počítači i na mobilu.
// ============================================================================
/** Zvyš při velké aktualizaci – stávajícím uživatelům se pak jednou nabídne návod s novinkami (kroky se since = TOUR_VERSION) */
const TOUR_VERSION = 5;

interface TourStep {
  title: string;
  text: string;
  /** Krok patří k novince z této verze návodu */
  since?: number;
  /** Jen pro učitelský účet */
  teacher?: boolean;
  find?: () => Element | null;
}

const tourVisible = (el: Element | null | undefined): el is Element => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && (el as HTMLElement).offsetParent !== null;
};
const tourByText = (selector: string, text: string | RegExp): Element | null => {
  const list = Array.from(document.querySelectorAll(selector));
  return list.find((el) => tourVisible(el) && (typeof text === 'string' ? (el.textContent || '').includes(text) : text.test(el.textContent || ''))) || null;
};
const tourFirst = (...selectors: string[]): Element | null => {
  for (const s of selectors) {
    const el = Array.from(document.querySelectorAll(s)).find(tourVisible);
    if (el) return el;
  }
  return null;
};

const TOUR_STEPS_ALL: TourStep[] = [
  {
    title: '👋 Vítej v SrmaLingua!',
    text: 'Za minutu ti ukážu, kde co najdeš. Návod můžeš kdykoli přeskočit a později ho spustit znovu v Profilu.'
  },
  {
    title: '📍 Tvoje cesta',
    text: 'Tady vidíš, kde právě jsi, a jedním tlačítkem pokračuješ v další lekci. V lekcích skládáš věty z kartiček – nic nepíšeš.',
    find: () => tourFirst('.sl-hero')
  },
  {
    title: '🌍 Jazyk',
    text: 'Učit se můžeš němčinu, angličtinu i španělštinu. Každý jazyk má vlastní postup a sérii, XP se sčítají.',
    find: () => tourFirst('[aria-label="Jazyk, který se učíš"]') || tourByText('div', /^Učíš se/)
  },
  {
    title: '🎒 Učivo ze školy',
    text: 'V angličtině si můžeš přepnout z celého kurzu na Učivo ze školy. Najdeš tam gramatiku podle ročníků, třeba minulý čas nebo trpný rod. Každé téma má krátké vysvětlení, tři lekce a test. Přepínač najdeš v Profilu hned nahoře.',
    find: () => tourFirst('[data-ucivo-switch="ucivo"]') || tourByText('nav button, button', /^Profil/),
    since: 5
  },
  {
    title: '🎯 Denní cíl',
    text: 'Kolik lekcí denně chceš zvládnout. Tempo si změníš v Profilu.',
    find: () => {
      const label = tourByText('span', /Denní cíl/);
      return label ? label.closest('.rounded-3xl') || label : null;
    }
  },
  {
    title: '❤️ Životy, 🔥 série a ⚡ XP',
    text: 'Za chybu v lekci přijdeš o život (v klidném režimu ne). Série roste, když se učíš každý den, a za každou lekci získáš XP.',
    find: () => {
      const streak = tourFirst('[title="Počet dní v řadě"]');
      return streak ? streak.parentElement : null;
    }
  },
  {
    title: '📚 Trezor slovíček',
    text: 'Všechna slovíčka s výslovností, u mnoha i s příkladovou větou a tvary. Co už umíš, se ti tu ukládá – a slovíčka si tu můžeš i otestovat.',
    find: () => tourByText('nav button, button', /^Trezor/)
  },
  {
    title: '🃏 Hra Spoj dvojice',
    text: 'V Trezoru slovíček najdeš rychlou hru. Vlevo jsou česká slova, vpravo překlady v barvách slovních druhů. Klepni na slovo a pak na jeho dvojici. Hraješ sám, kdykoli a v každém jazyce.',
    find: () => tourByText('nav button, button', /^Trezor/),
    since: 3
  },
  {
    title: '⚡ Co za hru dostaneš',
    text: 'Za každou dvojici spojenou bez chyby +1 XP. Slovíčka, která spleteš, se ti druhý den ukážou v Opakování. Vybrat si můžeš svoje slovíčka, celou úroveň nebo ta k opakování a hlídat si nejlepší čas.',
    since: 3
  },
  {
    title: '🧩 Větné vzorce',
    text: 'Jak se věty skládají – přehledně a bez biflování gramatiky.',
    find: () => tourByText('nav button, button', /^(Větné vzorce|Vzorce)/)
  },
  {
    title: '🔁 Chybovník',
    text: 'Věty, ve kterých ses spletl(a), si tu procvičíš znovu, dokud je nebudeš umět.',
    find: () => tourByText('button', /Chybovník/)
  },
  {
    title: '🏆 Komunita',
    text: 'Žebříček, přátelé, výzvy a živé souboje s kamarády, cechy a školní třídy.',
    find: () => tourByText('nav button, button', /^Komunita/)
  },
  {
    title: '🏰 Pevnost',
    text: 'Za učení si stavíš vlastní hrad. Cihly a dřevo dostáváš jen za učení: za správné věty, zopakovaná slovíčka, dokončené lekce a denní truhlu za splněný cíl. Stavba je hotová hned.',
    find: () => tourFirst('[aria-label="Otevřít pevnost"]'),
    since: 4
  },
  {
    title: '📋 Denní úkoly a budovy',
    text: 'Každý den máš v Pevnosti 3 úkoly z učení, za které dostaneš suroviny navíc. Budovy ti dávají bonusy, třeba Pekárna život navíc v lekci nebo Akademie chrání sérii. Královský hrad ti otevře Předhradí s dalšími budovami a ozdobami.',
    find: () => tourByText('nav button, button', /^Pevnost/) || tourFirst('[aria-label="Otevřít pevnost"]'),
    since: 4
  },
  {
    title: '👤 Profil',
    text: 'Denní cíl, klidný a tmavý režim, e-mailové připomínky a nastavení účtu. Odsud spustíš i tenhle návod znovu.',
    find: () => tourByText('nav button, button', /^Profil/)
  },
  {
    title: '👧 Dětský profil',
    text: 'Máš doma dítě? V Profilu v části Moje děti mu založíš dětský profil (až 5 dětí). Učí se angličtinu přes obrázky a poslech, hraje Pexeso a Protiklady a sbírá hvězdičky, bez žebříčků a cizích lidí. Ty vidíš jeho přehled a můžeš mu vytisknout pracovní listy.',
    find: () => tourByText('nav button, button', /^Profil/)
  },
  {
    title: '🎓 Pro učitele',
    teacher: true,
    text: 'Jako učitel zakládáš třídy s kódem, zadáváš úkoly, vidíš pokrok žáků po týdnech a stáhneš ho do Excelu. Kvízy pustíš živě na tabuli nebo na doma, i obrázkové pro malé, a vytiskneš pracovní listy pro třídu.',
    find: () => tourByText('nav button, button', /^Učitel/) || tourByText('nav button, button', /^Profil/)
  },
  {
    title: '🐞 Novinky a nahlášení chyby',
    text: 'Co je v aplikaci nového – a kdyby ti něco nefungovalo, dej nám vědět, opravíme to.',
    find: () => tourByText('button', /Nahlásit chybu/) || tourByText('button', /Novinky/)
  },
  {
    title: '🎉 Hotovo!',
    text: 'Pusť se do první lekce. Tip: na iPhonu uslyšíš výslovnost, jen když nemáš zapnutý tichý režim.'
  }
];

const TOUR_UPDATE_STEPS: TourStep[] = [
  {
    title: '✨ Novinka v SrmaLingua',
    text: 'V angličtině teď můžeš procvičovat i učivo ze školy. Ukážu ti, kde ho najdeš. Přeskočit to můžeš kdykoli.'
  },
  ...TOUR_STEPS_ALL.filter((s) => (s.since || 0) >= TOUR_VERSION),
  {
    title: '🎉 To je vše!',
    text: 'Celý návod si můžeš kdykoli pustit znovu v Profilu. Hodně štěstí ve škole!'
  }
];

function AppTour({ onClose, onlyNew = false, teacher = false }: { onClose: () => void; onlyNew?: boolean; teacher?: boolean }) {
  const TOUR_STEPS = (onlyNew ? TOUR_UPDATE_STEPS : TOUR_STEPS_ALL).filter((s) => teacher || !s.teacher);
  const [i, setI] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [vw, setVw] = useState(window.innerWidth);
  const [vh, setVh] = useState(window.innerHeight);
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [cardH, setCardH] = useState(230);
  const step = TOUR_STEPS[i];
  const last = i === TOUR_STEPS.length - 1;

  useEffect(() => {
    let el = step.find ? step.find() : null;
    if (el) {
      try {
        el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      } catch {
        // nic
      }
    }
    const measure = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
      if (!el || !tourVisible(el)) el = step.find ? step.find() : null;
      setRect(el && tourVisible(el) ? el.getBoundingClientRect() : null);
    };
    measure();
    const t = window.setTimeout(measure, 450);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [i]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setI((x) => Math.min(TOUR_STEPS.length - 1, x + 1));
      if (e.key === 'ArrowLeft') setI((x) => Math.max(0, x - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // skutečná výška karty (dlouhé texty na mobilu by jinak zakryly zvýrazněný prvek)
  useEffect(() => {
    if (cardRef.current) setCardH(cardRef.current.offsetHeight);
  }, [i, rect, vw]);

  const pad = 8;
  const cardW = Math.min(340, vw - 24);
  let cardStyle: React.CSSProperties;
  if (rect) {
    const below = rect.bottom + pad + 12;
    const spaceBelow = vh - below;
    const top = spaceBelow >= cardH + 12 ? below : Math.max(12, rect.top - pad - 12 - cardH);
    const left = Math.min(Math.max(12, rect.left + rect.width / 2 - cardW / 2), vw - cardW - 12);
    cardStyle = { position: 'fixed', top, left, width: cardW };
  } else {
    cardStyle = { position: 'fixed', top: '50%', left: '50%', width: cardW, transform: 'translate(-50%, -50%)' };
  }

  return (
    <div className="fixed inset-0" style={{ zIndex: 80 }} role="dialog" aria-modal="true" aria-label="Návod po aplikaci">
      {rect ? (
        <div
          className="fixed rounded-2xl pointer-events-none transition-all duration-300"
          style={{
            top: rect.top - pad,
            left: rect.left - pad,
            width: rect.width + pad * 2,
            height: rect.height + pad * 2,
            boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.62)',
            outline: '3px solid #2BB673'
          }}
        />
      ) : (
        <div className="fixed inset-0" style={{ background: 'rgba(15, 23, 42, 0.62)' }} />
      )}
      <div ref={cardRef} style={cardStyle} className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 shadow-2xl p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-black uppercase tracking-wider text-slate-400">
            {i + 1} / {TOUR_STEPS.length}
          </span>
          {!last && (
            <button type="button" onClick={onClose} className="text-xs font-black text-slate-500 dark:text-slate-400 hover:text-slate-700 cursor-pointer">
              Přeskočit
            </button>
          )}
        </div>
        <p className="text-lg font-black text-slate-800 dark:text-white">{step.title}</p>
        <p className="text-sm font-bold text-slate-600 dark:text-slate-300">{step.text}</p>
        <div className="flex gap-2 pt-1">
          {i > 0 && (
            <button type="button" onClick={() => setI(i - 1)} className="px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-black text-sm border-b-4 border-slate-300 dark:border-slate-950 cursor-pointer">
              Zpět
            </button>
          )}
          <button
            type="button"
            autoFocus
            onClick={() => (last ? onClose() : setI(i + 1))}
            className="flex-1 px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm border-b-4 border-emerald-700 cursor-pointer"
          >
            {last ? 'Jdeme na to!' : i === 0 ? 'Ukázat' : 'Další'}
          </button>
        </div>
      </div>
    </div>
  );
}

/** Nabídka návodu po prvním přihlášení */
function TourOffer({ onStart, onSkip, update = false }: { onStart: () => void; onSkip: () => void; update?: boolean }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-sm rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 shadow-2xl p-6 space-y-4 text-center">
        <div className="text-5xl">{update ? '🎒' : '🧭'}</div>
        <h3 className="text-xl font-black text-slate-800 dark:text-white">{update ? 'Velká aktualizace!' : 'Chceš krátký návod?'}</h3>
        <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
          {update
            ? 'V angličtině přibylo Učivo ze školy: gramatika podle ročníků s vysvětlením, lekcemi a testem. Ukážeme ti za půl minuty, kde ho najdeš.'
            : 'Za minutu ti ukážeme, kde co v aplikaci najdeš. Spustit ho můžeš i později v Profilu.'}
        </p>
        <button type="button" onClick={onStart} className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black border-b-4 border-emerald-700 cursor-pointer">
          {update ? 'Ukázat novinky' : 'Ukázat návod'}
        </button>
        <button type="button" onClick={onSkip} className="w-full py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-black text-sm border-b-4 border-slate-300 dark:border-slate-950 cursor-pointer">
          Teď ne
        </button>
      </div>
    </div>
  );
}
