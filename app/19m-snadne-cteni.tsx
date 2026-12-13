// ============================================================================
// SNADNĚJŠÍ ČTENÍ (pro dyslektiky): větší písmo a volnější mezery v celé aplikaci.
// Volba je jen v prohlížeči (localStorage srma_easy_read, jako tmavý režim), třída
// html.easy-read v tools/srma-extra.css. Zapne se hned při načtení, ať stránka neposkočí.
// ============================================================================
const EASY_READ_KEY = 'srma_easy_read';
try {
  if (localStorage.getItem(EASY_READ_KEY) === '1') document.documentElement.classList.add('easy-read');
} catch {
  /* bez úložiště */
}

function EasyReadCard() {
  const [on, setOn] = useState(() => document.documentElement.classList.contains('easy-read'));
  const toggle = () => {
    const next = !on;
    setOn(next);
    document.documentElement.classList.toggle('easy-read', next);
    try {
      if (next) localStorage.setItem(EASY_READ_KEY, '1');
      else localStorage.removeItem(EASY_READ_KEY);
    } catch {
      /* bez úložiště platí jen do zavření stránky */
    }
  };
  return (
    <div data-easy-read="" className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-6 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-300 flex items-center justify-center text-xl font-black" aria-hidden="true">
          Aa
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-black text-slate-800 dark:text-white">Snadnější čtení</h3>
          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            Větší písmo a víc místa mezi písmeny, slovy a řádky. Pomáhá při dyslexii a na malém displeji.
          </p>
        </div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Snadnější čtení"
        onClick={toggle}
        className={`shrink-0 w-14 h-8 rounded-full p-1 transition-colors cursor-pointer ${on ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
      >
        <span className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-6' : ''}`} />
      </button>
    </div>
  );
}
