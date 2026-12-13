// ============================================================================
// REUSABLE SVG PROGRESS RING ("X / 2000 WORDS MASTERED")
// ============================================================================
function ProgressRing2000({
  mastered,
  total = 2000,
  size = 140
}: {
  mastered: number;
  total?: number;
  size?: number;
}) {
  const strokeWidth = size < 120 ? 10 : 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = Math.min(1, Math.max(0, mastered / total));
  const strokeDashoffset = circumference - ratio * circumference;
  const percentage = Math.round(ratio * 100);

  return (
    <div
      className="relative flex items-center justify-center flex-shrink-0 shrink-0"
      style={{ width: size, height: size, minWidth: size }}
    >
      <svg
        className="w-full h-full -rotate-90 transform block"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-200 dark:text-slate-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#2BB673"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2 pointer-events-none">
        <span className="text-xl font-black text-slate-800 dark:text-white leading-none whitespace-nowrap">
          {mastered}
        </span>
        <span className="text-[11px] font-extrabold text-slate-400 mt-0.5 whitespace-nowrap">
          / {total} slov
        </span>
        {size >= 120 && (
          <span className="mt-1 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-black whitespace-nowrap">
            {percentage} %
          </span>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 7. PERSISTENT FOOTER WITH LEGAL / CHANGELOG / BUG LINKS
// ============================================================================
const TEAM_HELP_OPTIONS = [
  'Kontrola němčiny, angličtiny nebo španělštiny (korektura vět)',
  'Psaní nových vět a příběhů',
  'Testování a hlášení chyb',
  'Programování / web',
  'Propagace a sociální sítě',
  'Něco jiného'
];

// --- Dohoda o spolupráci a licenci pro členy týmu (Helfer, Korektor, Editor) ---
const TEAM_AGREEMENT_VERSION = 1;
const TEAM_AGREEMENT_POINTS = [
  'Spolupráce je dobrovolná a bezúplatná. Můžu ji kdykoli ukončit.',
  'K větám, překladům, slovíčkům, textům a dalším příspěvkům, které jsem do SrmaLingua vložil(a) nebo vložím, uděluji provozovateli (Marek Šrajer, IČO 19177682) bezúplatnou, nevýhradní a časově, místně i množstevně neomezenou licenci ke všem způsobům užití, včetně úprav, spojení s jinými díly, užití v placených verzích a poskytnutí podlicence nebo postoupení licence dalšímu provozovateli projektu. Licence trvá i po skončení spolupráce.',
  'Příspěvky jsou moje vlastní práce nebo volná díla. Nekopíruji je z učebnic, slovníků, kurzů ani webů chráněných autorským právem.',
  'Provozovatel nemusí u jednotlivých příspěvků uvádět moje jméno. Na požádání mě uvede v seznamu týmu.',
  'O osobních údajích uživatelů, se kterými se při spolupráci setkám (přezdívky, e-maily, snímky obrazovky, obsah hlášení), zachovám mlčenlivost, nepoužiji je k ničemu jinému a nikomu je nepředám. Povinnost trvá i po skončení spolupráce.',
  'Svůj účet chráním silným heslem, které nikomu nesděluji.'
];

function needsTeamAgreement(u: UserAccount | null): boolean {
  if (!u) return false;
  const role = normalizeRole(u.role);
  return role !== 'Admin' && ROLE_CONFIG[role].canAccessStaffArea && (!u.teamAgreement || u.teamAgreement.v < TEAM_AGREEMENT_VERSION);
}

function TeamAgreementCard({ onAccept }: { onAccept: () => void }) {
  const [checked, setChecked] = useState(false);
  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-4">
      <h2 className="text-xl font-black text-slate-800 dark:text-white">Dohoda o spolupráci a licenci</h2>
      <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
        Než začneš v týmu SrmaLingua pracovat s obsahem nebo hlášeními, potvrď prosím tyto podmínky (verze {TEAM_AGREEMENT_VERSION}):
      </p>
      <ol className="list-decimal pl-5 space-y-2 text-sm font-medium text-slate-700 dark:text-slate-200">
        {TEAM_AGREEMENT_POINTS.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ol>
      <label className="flex items-start gap-2 text-sm font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
        <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="mt-1" />
        <span>Přečetl(a) jsem si dohodu a souhlasím s ní.</span>
      </label>
      <button
        type="button"
        disabled={!checked}
        onClick={onAccept}
        className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm border-b-4 border-emerald-700 cursor-pointer disabled:opacity-50"
      >
        Souhlasím a pokračuji
      </button>
    </div>
  );
}

function TeamJoinCard({ userName, userEmail }: { userName?: string; userEmail?: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(userName && userName !== 'Host' ? userName : '');
  const [email, setEmail] = useState(userEmail || '');
  const [help, setHelp] = useState<string[]>([]);
  const [msg, setMsg] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [err, setErr] = useState('');
  const input = 'w-full px-3 py-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-800 dark:text-slate-100';
  const send = async () => {
    setErr('');
    if (name.trim().length < 2 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setErr('Vyplň prosím jméno a platný e-mail.');
      return;
    }
    setState('sending');
    try {
      const r = await fetch('./send-mail.php', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-SRMA-Request': '1' },
        body: JSON.stringify({
          type: 'team_join',
          reporterName: name.trim(),
          applicantEmail: email.trim(),
          category: help.join(', '),
          description: msg.trim().slice(0, 3000)
        })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || 'Odeslání se nepovedlo.');
      setState('sent');
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Odeslání se nepovedlo.');
      setState('error');
    }
  };
  return (
    <div className="max-w-5xl mx-auto mb-6 rounded-3xl border-2 border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/60 p-4 sm:p-5 text-slate-700 dark:text-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="font-black text-sm text-slate-800 dark:text-white">🙌 Staň se součástí týmu SrmaLingua</p>
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Umíš dobře německy nebo anglicky, rád(a) píšeš, testuješ nebo programuješ? Pomoz nám udělat výuku jazyků zdarma ještě lepší.
          </p>
        </div>
        {!open && state !== 'sent' && (
          <button type="button" onClick={() => setOpen(true)} className="shrink-0 px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs border-b-4 border-emerald-700 cursor-pointer">
            Chci se přidat
          </button>
        )}
      </div>
      {state === 'sent' && (
        <p className="mt-3 text-sm font-bold text-emerald-700 dark:text-emerald-300">Díky! Přihláška dorazila, ozveme se ti e-mailem.</p>
      )}
      {open && state !== 'sent' && (
        <div className="mt-4 space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <input className={input} placeholder="Jméno" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
            <input className={input} placeholder="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={120} />
          </div>
          <div>
            <p className="text-xs font-black text-slate-600 dark:text-slate-300 mb-1.5">S čím bys chtěl(a) pomoct?</p>
            <div className="flex flex-wrap gap-2">
              {TEAM_HELP_OPTIONS.map((o) => {
                const on = help.includes(o);
                return (
                  <button
                    type="button"
                    key={o}
                    onClick={() => setHelp((h) => (on ? h.filter((x) => x !== o) : [...h, o]))}
                    className={`px-3 py-1.5 rounded-xl border-2 text-xs font-bold cursor-pointer ${on ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}`}
                  >
                    {on ? '✓ ' : ''}{o}
                  </button>
                );
              })}
            </div>
          </div>
          <textarea className={`${input} min-h-[104px]`} placeholder="Napiš pár slov o sobě – jak dobře umíš německy nebo anglicky, kolik času bys mohl(a) věnovat…" value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={3000} />
          {err && <p className="text-xs font-bold text-rose-600">{err}</p>}
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Přihláška se pošle jen provozovateli (danke@srma.cz) e-mailem a nikam se neukládá. Použijeme ji jen k tomu, abychom se ti ozvali.
          </p>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={state === 'sending'} onClick={send} className="px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs border-b-4 border-emerald-700 cursor-pointer disabled:opacity-60">
              {state === 'sending' ? 'Odesílám…' : 'Odeslat přihlášku'}
            </button>
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2.5 rounded-2xl border-2 border-slate-300 dark:border-slate-600 font-extrabold text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
              Zavřít
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function AppFooter({
  onOpenSupport,
  onOpenLegalModal,
  onOpenChangelog,
  onOpenBugReport,
  userName,
  userEmail
}: {
  onOpenSupport?: () => void;
  onOpenLegalModal: (type: 'vop' | 'gdpr') => void;
  onOpenChangelog: () => void;
  onOpenBugReport: () => void;
  userName?: string;
  userEmail?: string;
}) {
  return (
    <footer className="mt-12 border-t-2 border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 px-4 sm:px-8 py-6 text-xs text-slate-500 dark:text-slate-400">
      <TeamJoinCard userName={userName} userEmail={userEmail} />
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center md:text-left">
          <SrmaLogo className="w-10 h-10 rounded-xl" />
          <div>
            <div className="font-black text-slate-800 dark:text-white text-sm flex items-center justify-center md:justify-start gap-2">
              <span>SrmaLingua</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">
                Poskytováno zdarma
              </span>
            </div>
            <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
              SrmaLingua (www.srma.cz) • Provozovatel: Marek Šrajer, Malá Bělá 134, Bakov nad Jizerou, IČO: 19177682
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 font-extrabold">
          <button
            type="button"
            onClick={() => onOpenLegalModal('vop')}
            className="hover:text-emerald-600 dark:hover:text-emerald-400 underline cursor-pointer"
          >
            VOP (Obchodní podmínky)
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={() => onOpenLegalModal('gdpr')}
            className="hover:text-emerald-600 dark:hover:text-emerald-400 underline cursor-pointer"
          >
            Ochrana osobních údajů (GDPR)
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={onOpenChangelog}
            className="hover:text-indigo-600 dark:hover:text-indigo-400 underline cursor-pointer"
          >
            Novinky a aktualizace
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={onOpenBugReport}
            className="text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
          >
            🐛 Nahlásit chybu
          </button>
          {onOpenSupport && (
            <>
              <span>•</span>
              <button
                type="button"
                onClick={onOpenSupport}
                className="text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
              >
                ❤️ Podpořit projekt (Síň slávy)
              </button>
            </>
          )}
        </div>
      </div>
      <p className="max-w-5xl mx-auto mt-4 text-center text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400">
        {onOpenSupport ? SUPPORT_FREE_TEXT : FREE_TEXT_SHORT}
      </p>
      <p className="max-w-5xl mx-auto mt-2 text-center text-[10px] font-semibold text-slate-400 dark:text-slate-500">
        V německém kurzu vychází část dalších významů slovíček („Také: …“) ze slovníku{' '}
        <a href="https://freedict.org/" target="_blank" rel="noopener noreferrer" className="underline">FreeDict German–Czech</a>{' '}
        (licence{' '}
        <a href="https://creativecommons.org/licenses/by-sa/3.0/deed.cs" target="_blank" rel="noopener noreferrer" className="underline">CC BY-SA 3.0</a>
        ); významy jsme vybrali a upravili a tento výběr sdílíme pod stejnou licencí.
      </p>
    </footer>
  );
}

