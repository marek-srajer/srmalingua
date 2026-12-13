// ============================================================================
// PODPORA PROJEKTU & SÍŇ SLÁVY (dobrovolné příspěvky, odznak Patron)
// ============================================================================
interface SupportSettings {
  accountNumber: string;
  iban: string;
  holder: string;
  bank: string;
  goalTitle: string;
  goalTarget: number;
  goalExtra: number;
  qrDataUrl: string | null;
  enabled?: boolean;
}

type SupportTier = 'kaffee' | 'brezel' | 'ehren';

interface SupporterEntry {
  id: number;
  displayName: string;
  tier: SupportTier;
  amount: number | null;
  hideAmount: boolean;
  message: string;
  sponsoredLevelId: string;
  date: string;
  email?: string;
  userId?: string | null;
  status?: 'pending' | 'approved';
  createdAt?: string;
}

interface SupportData {
  settings: SupportSettings;
  collected: number;
  wall: SupporterEntry[];
}

const SUPPORT_DEFAULT_QR = './podpora-qr.png';
const SUPPORT_FREE_TEXT =
  '💚 100 % zdarma, bez reklam a bez sledovacích cookies. Projekt žije díky dobrovolné podpoře komunity.';
const FREE_TEXT_SHORT = '💚 100 % zdarma, bez reklam a bez sledovacích cookies.';

const SUPPORT_TIERS: Record<SupportTier, { icon: string; name: string; price: string; perk: string }> = {
  kaffee: {
    icon: '☕',
    name: 'Kaffee-Partner',
    price: '100 Kč',
    perk: 'Poděkování jménem a vzkazem v Síni slávy (jen když o zveřejnění stojíš).'
  },
  brezel: {
    icon: '🥨',
    name: 'Brezel-Freund',
    price: '250 Kč',
    perk: 'Poděkování jménem a vzkazem v Síni slávy (jen když o zveřejnění stojíš).'
  },
  ehren: {
    icon: '🦅',
    name: 'Ehrenbürger / Čestný občan',
    price: '500 Kč a více',
    perk: 'Poděkování jménem a vzkazem v Síni slávy (jen když o zveřejnění stojíš).'
  }
};

const supportTierFor = (amount: number): SupportTier =>
  amount >= 500 ? 'ehren' : amount >= 250 ? 'brezel' : 'kaffee';

const formatCzk = (n: number) => `${Math.round(n).toLocaleString('cs-CZ')} Kč`;

/** Odeslání e-mailu přes send-mail.php (údaje si server bere z databáze) */
function srmaSendSupportMail(type: 'support_submitted' | 'support_approved') {
  return window
    .fetch('./send-mail.php', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-SRMA-Request': '1' },
      body: JSON.stringify({ type })
    })
    .then((r) => r.json())
    .catch(() => null);
}

function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(() => true, () => false);
    }
  } catch {
    // fallback níže
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return Promise.resolve(ok);
  } catch {
    return Promise.resolve(false);
  }
}

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
      <div className="min-w-0">
        <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">{label}</div>
        <div className="font-extrabold text-sm text-slate-800 dark:text-white break-all">{value}</div>
      </div>
      <button
        type="button"
        onClick={() =>
          copyToClipboard(value).then((ok) => {
            setCopied(ok);
            if (ok) window.setTimeout(() => setCopied(false), 1500);
          })
        }
        className="shrink-0 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 text-xs font-black text-slate-700 dark:text-slate-200 hover:border-emerald-400 cursor-pointer"
      >
        {copied ? 'Zkopírováno ✓' : 'Kopírovat'}
      </button>
    </div>
  );
}

function SupporterCard({ s }: { s: SupporterEntry }) {
  const tier = SUPPORT_TIERS[s.tier] || SUPPORT_TIERS.kaffee;
  const style =
    s.tier === 'ehren'
      ? 'bg-gradient-to-br from-amber-100 via-yellow-50 to-amber-200 dark:from-amber-900/60 dark:via-yellow-900/40 dark:to-amber-800/60 border-amber-400 dark:border-amber-500 shadow-md'
      : s.tier === 'brezel'
      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-700'
      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800';
  return (
    <article className={`rounded-2xl border-2 border-b-4 p-4 space-y-1.5 min-w-0 ${style}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className={`font-black text-slate-800 dark:text-white break-words ${s.tier === 'ehren' ? 'text-lg' : 'text-base'}`}>
            {tier.icon} {s.displayName}
          </div>
          <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
              {tier.name}
            </span>
          </div>
        </div>
        <div className="text-right shrink-0">
          {s.amount !== null && (
            <div className="font-black text-sm text-emerald-700 dark:text-emerald-300">{formatCzk(s.amount)}</div>
          )}
          <div className="text-[11px] font-bold text-slate-400">{s.date}</div>
        </div>
      </div>
      {s.message && (
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300 italic break-words">„{s.message}“</p>
      )}
    </article>
  );
}

function SupportView({
  currentUser,
  data,
  loadError,
  lessons,
  onReload
}: {
  currentUser: UserAccount | null;
  data: SupportData | null;
  loadError: string;
  lessons: LessonNode[];
  onReload: () => void;
}) {
  const isGuest = !currentUser || currentUser.role === 'Host';
  const [name, setName] = useState(isGuest ? '' : currentUser!.username);
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [hideAmount, setHideAmount] = useState(false);
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState('');
  const [sent, setSent] = useState(false);

  const settings = data?.settings;
  const nick = (name.trim() || (isGuest ? '' : currentUser!.username) || 'tvoje přezdívka').slice(0, 40);
  const paymentMessage = `SrmaLingua - ${nick}`;
  const target = settings?.goalTarget || 0;
  const collected = data?.collected || 0;
  const percent = target > 0 ? Math.min(100, Math.round((collected / target) * 100)) : 0;
  const wall = data?.wall || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const amt = parseInt(amount, 10);
    if (!name.trim()) return setFormError('Vyplň prosím jméno nebo přezdívku.');
    if (!(amt > 0)) return setFormError('Zadej prosím zaslanou částku v Kč.');
    if (!consent) return setFormError('Potvrď prosím souhlas se zveřejněním v Síni slávy.');
    setSending(true);
    srmaApi('support.php?action=submit', {
      displayName: name.trim(),
      amount: amt,
      message: message.trim(),
      hideAmount,
      email: isGuest ? email.trim() : undefined,
      consent: true
    })
      .then(() => {
        setSent(true);
        srmaSendSupportMail('support_submitted');
      })
      .catch((err) => setFormError(err.message))
      .finally(() => setSending(false));
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white font-semibold text-sm focus:outline-none focus:border-emerald-400';

  return (
    <div className="w-full max-w-4xl mx-auto min-w-0 space-y-8">
      {/* Úvod */}
      <section className="rounded-3xl p-5 sm:p-7 bg-gradient-to-br from-rose-500 via-pink-500 to-amber-400 text-white border-b-4 border-rose-700 shadow-md space-y-3">
        <span className="inline-flex px-3 py-1 rounded-full bg-white/20 text-xs font-black uppercase tracking-wider">
          Podpora a Síň slávy
        </span>
        <h1 className="text-2xl sm:text-3xl font-black leading-tight">❤️ Podpořit SrmaLingua</h1>
        <p className="text-sm sm:text-base font-semibold text-white/95 leading-relaxed">
          SrmaLingua je nezávislý český projekt, který vytvořil Marek Šrajer. Pomáhá Čechům zvládnout němčinu, angličtinu a španělštinu: v každém
          jazyce 2500 nejdůležitějších slovíček a správný slovosled – úplně zdarma, bez reklam a bez placených
          úrovní. Pokud ti aplikace pomáhá, můžeš autora pozvat na virtuální kávu a zapsat se do Síně slávy.
        </p>
        <p className="text-xs sm:text-sm font-extrabold bg-white/15 rounded-2xl px-3 py-2 inline-block">{SUPPORT_FREE_TEXT}</p>
      </section>

      {loadError && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border-2 border-rose-200 dark:border-rose-800 text-sm font-bold text-rose-700 dark:text-rose-300 flex items-center justify-between gap-3">
          <span>{loadError}</span>
          <button type="button" onClick={onReload} className="underline cursor-pointer shrink-0">Zkusit znovu</button>
        </div>
      )}

      {/* Komunitní cíl */}
      {settings && target > 0 && (
        <section className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 p-5 space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Komunitní cíl</div>
              <h2 className="text-lg font-black text-slate-800 dark:text-white">{settings.goalTitle}</h2>
            </div>
            <div className="text-sm font-black text-slate-700 dark:text-slate-200">
              Vybráno {formatCzk(collected)} z {formatCzk(target)}
            </div>
          </div>
          <div className="w-full h-5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden border border-slate-200 dark:border-slate-700">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all duration-700"
              style={{ width: `${Math.max(percent, collected > 0 ? 3 : 0)}%` }}
            />
          </div>
          <p className="text-xs font-bold text-slate-400">{percent} % cíle</p>
        </section>
      )}

      {/* Úrovně podpory */}
      <section className="space-y-3">
        <h2 className="text-lg font-black text-slate-800 dark:text-white">Doporučené úrovně podpory</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(Object.keys(SUPPORT_TIERS) as SupportTier[]).map((key) => {
            const t = SUPPORT_TIERS[key];
            return (
              <div
                key={key}
                className={`rounded-2xl border-2 border-b-4 p-4 space-y-1.5 ${
                  key === 'ehren'
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 dark:border-amber-600'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="text-3xl">{t.icon}</div>
                <div className="font-black text-slate-800 dark:text-white">{t.name}</div>
                <div className="font-black text-emerald-600 dark:text-emerald-400 text-sm">{t.price}</div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.perk}</p>
              </div>
            );
          })}
        </div>
        <p className="text-xs font-semibold text-slate-400">
          Částky jsou jen doporučené – každý příspěvek pomáhá. Používání aplikace na podpoře nijak nezávisí.
        </p>
      </section>

      {/* Platba */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 p-5 sm:p-6 space-y-5">
        <h2 className="text-lg font-black text-slate-800 dark:text-white">Platba přes QR kód</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-3 flex justify-center">
            <img
              src={settings?.qrDataUrl || SUPPORT_DEFAULT_QR}
              alt="QR kód pro platbu na účet SrmaLingua"
              className="w-full max-w-[280px] h-auto"
            />
          </div>
          <div className="space-y-2.5 min-w-0">
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
              Naskenuj QR kód v aplikaci své banky. Částku zvol sám/sama a do pole <strong>„Zpráva pro příjemce“</strong>{' '}
              prosím napiš text níže – podle něj platbu spárujeme s tvým zápisem.
            </p>
            {settings && (
              <>
                <CopyRow label="Číslo účtu" value={settings.accountNumber} />
                {settings.iban && <CopyRow label="IBAN" value={settings.iban} />}
                <CopyRow label="Zpráva pro příjemce" value={paymentMessage} />
                <p className="text-xs font-bold text-slate-400">
                  Příjemce: {settings.holder}
                  {settings.bank ? ` • ${settings.bank}` : ''}
                </p>
              </>
            )}
          </div>
        </div>

        {/* Formulář po odeslání platby */}
        <div className="pt-5 border-t-2 border-dashed border-slate-200 dark:border-slate-800">
          <h3 className="font-black text-slate-800 dark:text-white mb-3">Odeslal(a) jsem příspěvek – zapsat do Síně slávy</h3>
          {sent ? (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border-2 border-emerald-200 dark:border-emerald-800 text-sm font-bold text-emerald-800 dark:text-emerald-200">
              Moc děkujeme! 🙌 Jakmile platba dorazí na účet, zapíšeme tě do Síně slávy
              {isGuest ? '.' : ' a pošleme ti potvrzení e-mailem.'}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 mb-1">Jméno / přezdívka v Síni slávy</span>
                  <input className={inputClass} value={name} maxLength={60} onChange={(e) => setName(e.target.value)} />
                </label>
                <label className="block">
                  <span className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 mb-1">Zaslaná částka (Kč)</span>
                  <input
                    className={inputClass}
                    type="number"
                    min={1}
                    inputMode="numeric"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </label>
              </div>
              {isGuest && (
                <label className="block">
                  <span className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 mb-1">
                    E-mail (nepovinný – pošleme na něj poděkování)
                  </span>
                  <input className={inputClass} type="email" value={email} maxLength={190} onChange={(e) => setEmail(e.target.value)} />
                </label>
              )}
              <label className="block">
                <span className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 mb-1">Krátký veřejný vzkaz (nepovinný)</span>
                <input
                  className={inputClass}
                  value={message}
                  maxLength={200}
                  placeholder="Díky za super appku bez reklam!"
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>
              <label className="flex items-start gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input type="checkbox" className="mt-1" checked={hideAmount} onChange={(e) => setHideAmount(e.target.checked)} />
                <span>Nezobrazovat částku veřejně</span>
              </label>
              <label className="flex items-start gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                <input type="checkbox" className="mt-1" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>
                  Souhlasím se zveřejněním jména, vzkazu{hideAmount ? '' : ' a částky'} v Síni slávy. Souhlas mohu kdykoli
                  odvolat na info@mareksrajer.cz.
                </span>
              </label>
              {formError && <p className="text-sm font-bold text-rose-600">{formError}</p>}
              <button
                type="submit"
                disabled={sending}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white font-black text-sm border-b-4 border-rose-700 cursor-pointer disabled:opacity-60"
              >
                {sending ? 'Odesílám…' : 'Odeslat k zapsání do Síně slávy'}
              </button>
              <p className="text-xs font-semibold text-slate-400">
                Zápis zveřejníme po ověření platby. {amount && parseInt(amount, 10) > 0 ? `Úroveň: ${SUPPORT_TIERS[supportTierFor(parseInt(amount, 10))].icon} ${SUPPORT_TIERS[supportTierFor(parseInt(amount, 10))].name}.` : ''}
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Síň slávy */}
      <section className="space-y-4">
        <h2 className="text-xl font-black text-slate-800 dark:text-white">🏆 Síň slávy – Podporovatelé projektu</h2>
        {!data && !loadError && <p className="text-sm font-bold text-slate-400">Načítám…</p>}
        {data && wall.length === 0 && (
          <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-dashed border-slate-300 dark:border-slate-700 text-sm font-bold text-slate-500 dark:text-slate-400 text-center">
            Síň slávy zatím čeká na první podporovatele. Můžeš být první! ☕
          </div>
        )}
        {(['ehren', 'brezel', 'kaffee'] as SupportTier[]).map((tierKey) => {
          const list = wall.filter((s) => s.tier === tierKey);
          if (!list.length) return null;
          return (
            <div key={tierKey} className="space-y-2">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {SUPPORT_TIERS[tierKey].icon} {SUPPORT_TIERS[tierKey].name} ({list.length})
              </h3>
              <div className={`grid gap-3 ${tierKey === 'ehren' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
                {list.map((s) => (
                  <SupporterCard key={s.id} s={s} />
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

/** Nenápadná výzva po dokončení úrovně / splnění denního cíle */
function SupportNudgeCard({ onOpen, onDismiss }: { onOpen: () => void; onDismiss: () => void }) {
  return (
    <div className="rounded-2xl border-2 border-rose-200 dark:border-rose-900 bg-rose-50/80 dark:bg-rose-950/40 p-4 flex flex-col sm:flex-row sm:items-center gap-3">
      <p className="flex-1 text-sm font-semibold text-slate-700 dark:text-slate-200">
        Pomáhá ti SrmaLingua s učením? Aplikace je 100 % zdarma. Pokud chceš, můžeš pozvat autora na virtuální kávu
        přes QR kód a zapsat se do Síně slávy.
      </p>
      <div className="flex gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpen}
          className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-black text-xs border-b-4 border-rose-700 cursor-pointer"
        >
          ☕ Podpořit projekt
        </button>
        <button
          type="button"
          onClick={onDismiss}
          className="px-3 py-2 rounded-xl text-slate-500 dark:text-slate-400 font-extrabold text-xs hover:bg-white/70 dark:hover:bg-slate-800 cursor-pointer"
        >
          Teď ne
        </button>
      </div>
    </div>
  );
}

/** Oslava po dokončení úrovně (zobrazí se nahoře na Cestě) */
/** Obrázek ke sdílení (1080×1080) s pokrokem – vytvoří se v prohlížeči, nikam se neposílá */
async function shareProgressImage(headline: string, sub: string) {
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 1080;
  const g = c.getContext('2d');
  if (!g) return;
  const grad = g.createLinearGradient(0, 0, 1080, 1080);
  grad.addColorStop(0, '#12583A');
  grad.addColorStop(1, '#1F9E61');
  g.fillStyle = grad;
  g.fillRect(0, 0, 1080, 1080);
  try {
    const logo = new Image();
    logo.src = './logo.svg';
    await logo.decode();
    g.drawImage(logo, 90, 90, 150, 150);
  } catch {
    /* bez loga */
  }
  g.fillStyle = '#FFFFFF';
  g.font = '900 64px Nunito, system-ui, sans-serif';
  g.fillText('SrmaLingua', 270, 190);
  const wrap = (text: string, size: number, y: number, maxLines: number) => {
    g.font = `900 ${size}px Nunito, system-ui, sans-serif`;
    const words = text.split(' ');
    let line = '';
    let n = 0;
    for (const w of words) {
      const test = line ? line + ' ' + w : w;
      if (g.measureText(test).width > 900 && line) {
        g.fillText(line, 90, y + n * size * 1.2);
        line = w;
        if (++n >= maxLines) return y + n * size * 1.2;
      } else line = test;
    }
    g.fillText(line, 90, y + n * size * 1.2);
    return y + (n + 1) * size * 1.2;
  };
  const after = wrap(headline, 104, 470, 3);
  g.globalAlpha = 0.9;
  wrap(sub, 48, after + 30, 3);
  g.globalAlpha = 1;
  g.font = '800 44px Nunito, system-ui, sans-serif';
  g.fillText('www.srma.cz · zdarma, bez psaní', 90, 990);
  const blob: Blob | null = await new Promise((res) => c.toBlob(res, 'image/png'));
  if (!blob) return;
  const file = new File([blob], 'srmalingua.png', { type: 'image/png' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare && nav.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text: `${headline} – www.srma.cz` });
      return;
    } catch {
      /* zrušeno – nabídneme stažení */
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'srmalingua.png';
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

function LessonCelebrationCard({
  title,
  xp,
  streak,
  goalReached,
  heading,
  showNudge,
  onOpenSupport,
  onDismissNudge,
  onClose
}: {
  title: string;
  xp: number;
  streak: number;
  goalReached: boolean;
  heading?: string;
  showNudge: boolean;
  onOpenSupport: () => void;
  onDismissNudge: () => void;
  onClose: () => void;
}) {
  return (
    <div className="mb-6 rounded-3xl border-2 border-emerald-300 dark:border-emerald-800 border-b-4 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            {heading || 'Lekce dokončena 🎉'}
          </div>
          <div className="font-black text-slate-800 dark:text-white break-words">{title}</div>
          <div className="flex flex-wrap gap-2 mt-1.5 text-xs font-extrabold">
            <span className="px-2 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">+{xp} XP</span>
            {goalReached && (
              <span className="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                Denní cíl splněn!
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Zavřít"
          className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          <X size={16} />
        </button>
      </div>
      <button
        type="button"
        onClick={() =>
          shareProgressImage(
            streak >= 2 ? `🔥 ${streak} ${dnu(streak)} v řadě se učím ${LNG.acc}!` : `Další lekce ${LNG.gen} hotová! 🎉`,
            title
          )
        }
        className="w-full py-2.5 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border-2 border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 text-sm font-black cursor-pointer"
      >
        📤 Sdílet obrázek s pokrokem
      </button>
      {showNudge && <SupportNudgeCard onOpen={onOpenSupport} onDismiss={onDismissNudge} />}
    </div>
  );
}

/** Admin: Správa podporovatelů, QR kódu, účtu a komunitního cíle */
function SupportAdminPanel({ lessons, onChanged }: { lessons: LessonNode[]; onChanged: () => void }) {
  const [settings, setSettings] = useState<SupportSettings | null>(null);
  const [list, setList] = useState<SupporterEntry[]>([]);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState<'pending' | 'approved'>('pending');
  const [editing, setEditing] = useState<Partial<SupporterEntry> | null>(null);

  const load = () => {
    srmaApi('support.php?action=admin_list')
      .then((r) => {
        setSettings(r.settings);
        setList(r.supporters);
        setError('');
      })
      .catch((e) => setError(e.message));
  };
  useEffect(load, []);

  const run = (p: Promise<any>, ok: string) => {
    setBusy(true);
    setInfo('');
    return p
      .then((r) => {
        setInfo(ok);
        load();
        onChanged();
        return r;
      })
      .catch((e) => {
        setError(e.message);
        return null;
      })
      .finally(() => setBusy(false));
  };

  const saveSettings = (patch: Partial<SupportSettings>) =>
    run(srmaApi('support.php?action=settings', { ...settings, ...patch }), 'Nastavení uloženo.');

  const handleQrFile = (file: File | undefined) => {
    if (!file) return;
    if (!/^image\/(png|jpeg|webp)$/.test(file.type)) {
      setError('Nahraj prosím obrázek PNG, JPG nebo WebP.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // zmenšení na max. 700 px, aby se obrázek vešel do databáze a rychle načítal
        const scale = Math.min(1, 700 / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        if (dataUrl.length > 880000) {
          setError('Obrázek je i po zmenšení příliš velký (max. 600 kB).');
          return;
        }
        saveSettings({ qrDataUrl: dataUrl });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const approve = (s: SupporterEntry) =>
    run(srmaApi('support.php?action=approve', { id: s.id }), `Záznam „${s.displayName}“ je schválený a zveřejněný.`).then((r) => {
      if (r && r.canMail) {
        srmaSendSupportMail('support_approved').then((m) =>
          setInfo(
            m && m.ok
              ? `Schváleno a děkovný e-mail odeslán na ${s.email}.`
              : 'Schváleno, ale děkovný e-mail se nepodařilo odeslat.'
          )
        );
      }
    });

  const remove = async (s: SupporterEntry) => {
    if (!(await srmaConfirm(`Opravdu smazat záznam „${s.displayName}“?`))) return;
    run(srmaApi('support.php?action=delete', { id: s.id }), 'Záznam smazán.');
  };

  const saveEdit = () => {
    if (!editing) return;
    run(srmaApi('support.php?action=save', editing), 'Záznam uložen.').then((r) => {
      if (r) setEditing(null);
    });
  };

  const inputClass =
    'w-full px-3 py-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white font-semibold text-sm';
  const pendingCount = list.filter((s) => s.status === 'pending').length;
  const shown = list.filter((s) => s.status === filter);

  return (
    <div className="space-y-6">
      {error && (
        <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border-2 border-rose-200 dark:border-rose-800 text-sm font-bold text-rose-700 dark:text-rose-300">
          {error}
        </div>
      )}
      {info && (
        <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border-2 border-emerald-200 dark:border-emerald-800 text-sm font-bold text-emerald-700 dark:text-emerald-300">
          {info}
        </div>
      )}
      {settings && (
        <div
          className={`p-4 rounded-2xl border-2 flex items-start justify-between gap-4 ${
            settings.enabled
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800'
              : 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800'
          }`}
        >
          <div>
            <p className="font-black text-slate-800 dark:text-white">
              {settings.enabled ? '✅ Podpora projektu a Síň slávy jsou zveřejněné' : '🙈 Podpora projektu a Síň slávy jsou skryté'}
            </p>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {settings.enabled
                ? 'Uživatelé vidí tlačítka na dary, Síň slávy a výzvy k podpoře po lekci.'
                : 'Uživatelé nic z podpory nevidí a nový dar nelze nahlásit. Jako admin si stránku můžeš dál prohlédnout a připravit.'}
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
            role="switch"
            aria-checked={Boolean(settings.enabled)}
            onClick={() => {
              const next = !settings.enabled;
              saveSettings({ enabled: next }).then((r) => {
                if (r) setInfo(next ? 'Podpora a Síň slávy jsou zase vidět.' : 'Podpora a Síň slávy jsou skryté.');
              });
            }}
            aria-label="Zapnout podporu projektu"
                className={`shrink-0 w-14 h-8 rounded-full p-1 transition-colors cursor-pointer ${settings.enabled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
          >
            <span className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${settings.enabled ? 'translate-x-6' : ''}`} />
          </button>
        </div>
      )}

      {/* Nastavení platby a cíle */}
      {settings && (
        <section className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-5 space-y-4">
          <h3 className="font-black text-slate-800 dark:text-white">Platební údaje, QR kód a komunitní cíl</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-2">
              <div className="bg-white rounded-2xl border-2 border-slate-200 p-2 flex justify-center">
                <img src={settings.qrDataUrl || SUPPORT_DEFAULT_QR} alt="Aktuální QR kód" className="w-full max-w-[200px] h-auto" />
              </div>
              <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400">
                Nahrát nový QR kód (PNG / JPG / WebP)
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="block mt-1 text-xs"
                  disabled={busy}
                  onChange={(e) => handleQrFile(e.target.files?.[0])}
                />
              </label>
              {settings.qrDataUrl && (
                <button
                  type="button"
                  onClick={() => saveSettings({ qrDataUrl: null })}
                  className="text-xs font-extrabold text-slate-500 underline cursor-pointer"
                >
                  Vrátit původní QR kód (Air Bank)
                </button>
              )}
            </div>
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  ['accountNumber', 'Číslo účtu'],
                  ['iban', 'IBAN'],
                  ['holder', 'Příjemce'],
                  ['bank', 'Banka'],
                  ['goalTitle', 'Název komunitního cíle']
                ] as [keyof SupportSettings, string][]
              ).map(([key, label]) => (
                <label key={key} className={`block ${key === 'goalTitle' ? 'sm:col-span-2' : ''}`}>
                  <span className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 mb-1">{label}</span>
                  <input
                    className={inputClass}
                    value={String(settings[key] ?? '')}
                    onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                  />
                </label>
              ))}
              <label className="block">
                <span className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 mb-1">Cílová částka (Kč, 0 = skrýt)</span>
                <input
                  className={inputClass}
                  type="number"
                  min={0}
                  value={settings.goalTarget}
                  onChange={(e) => setSettings({ ...settings, goalTarget: parseInt(e.target.value, 10) || 0 })}
                />
              </label>
              <label className="block">
                <span className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 mb-1">Vybráno mimo Síň slávy (Kč)</span>
                <input
                  className={inputClass}
                  type="number"
                  min={0}
                  value={settings.goalExtra}
                  onChange={(e) => setSettings({ ...settings, goalExtra: parseInt(e.target.value, 10) || 0 })}
                />
              </label>
              <div className="sm:col-span-2 flex items-center gap-3">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => saveSettings({})}
                  className="px-5 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm border-b-4 border-emerald-700 cursor-pointer disabled:opacity-60"
                >
                  Uložit nastavení
                </button>
                <span className="text-xs font-semibold text-slate-400">
                  „Vybráno“ = součet schválených příspěvků + tato částka.
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Seznam podporovatelů */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {(['pending', 'approved'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-3.5 py-2 rounded-xl font-black text-xs cursor-pointer ${
                  filter === f ? 'bg-rose-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {f === 'pending' ? `Čeká na schválení (${pendingCount})` : `Schváleno (${list.length - pendingCount})`}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setEditing({ displayName: '', email: '', amount: 100, tier: 'kaffee', message: '', hideAmount: false, sponsoredLevelId: '', status: 'approved' })}
            className="px-4 py-2 rounded-xl bg-slate-800 dark:bg-slate-700 text-white font-black text-xs cursor-pointer"
          >
            + Přidat podporovatele ručně
          </button>
        </div>

        {editing && (
          <div className="p-4 rounded-2xl border-2 border-amber-300 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/30 space-y-3">
            <h4 className="font-black text-slate-800 dark:text-white">{editing.id ? 'Upravit záznam' : 'Nový záznam'}</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="block text-xs font-extrabold text-slate-500 mb-1">Jméno v Síni slávy</span>
                <input className={inputClass} value={editing.displayName || ''} onChange={(e) => setEditing({ ...editing, displayName: e.target.value })} />
              </label>
              <label className="block">
                <span className="block text-xs font-extrabold text-slate-500 mb-1">E-mail (jen pro poděkování e-mailem)</span>
                <input className={inputClass} value={editing.email || ''} onChange={(e) => setEditing({ ...editing, email: e.target.value })} />
              </label>
              <label className="block">
                <span className="block text-xs font-extrabold text-slate-500 mb-1">Částka (Kč)</span>
                <input
                  className={inputClass}
                  type="number"
                  min={0}
                  value={editing.amount ?? 0}
                  onChange={(e) => {
                    const a = parseInt(e.target.value, 10) || 0;
                    setEditing({ ...editing, amount: a, tier: supportTierFor(a) });
                  }}
                />
              </label>
              <label className="block">
                <span className="block text-xs font-extrabold text-slate-500 mb-1">Úroveň</span>
                <select className={inputClass} value={editing.tier} onChange={(e) => setEditing({ ...editing, tier: e.target.value as SupportTier })}>
                  {(Object.keys(SUPPORT_TIERS) as SupportTier[]).map((k) => (
                    <option key={k} value={k}>
                      {SUPPORT_TIERS[k].icon} {SUPPORT_TIERS[k].name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="block text-xs font-extrabold text-slate-500 mb-1">Vzkaz</span>
                <input className={inputClass} maxLength={200} value={editing.message || ''} onChange={(e) => setEditing({ ...editing, message: e.target.value })} />
              </label>
              <label className="block">
                <span className="block text-xs font-extrabold text-slate-500 mb-1">Stav</span>
                <select
                  className={inputClass}
                  value={editing.status}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value as 'pending' | 'approved' })}
                >
                  <option value="pending">Čeká na schválení</option>
                  <option value="approved">Schváleno (zveřejněno)</option>
                </select>
              </label>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
                <input type="checkbox" checked={Boolean(editing.hideAmount)} onChange={(e) => setEditing({ ...editing, hideAmount: e.target.checked })} />
                Skrýt částku veřejně
              </label>
            </div>
            <div className="flex gap-2">
              <button type="button" disabled={busy} onClick={saveEdit} className="px-4 py-2 rounded-xl bg-emerald-500 text-white font-black text-xs cursor-pointer">
                Uložit
              </button>
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-black text-xs cursor-pointer">
                Zrušit
              </button>
            </div>
          </div>
        )}

        {shown.length === 0 ? (
          <p className="text-sm font-bold text-slate-400">Žádné záznamy.</p>
        ) : (
          <div className="space-y-3">
            {shown.map((s) => (
              <div key={s.id} className="p-4 rounded-2xl border-2 border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center gap-3">
                <div className="flex-1 min-w-0 space-y-0.5">
                  <div className="font-black text-slate-800 dark:text-white break-words">
                    {SUPPORT_TIERS[s.tier]?.icon} {s.displayName}{' '}
                    <span className="text-xs font-extrabold text-emerald-600">{formatCzk(s.amount || 0)}</span>
                    {s.hideAmount && <span className="text-[11px] font-bold text-slate-400"> (částka skrytá)</span>}
                  </div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 break-all">
                    {s.email || 'bez e-mailu'} • {s.userId ? 'účet propojen' : 'bez účtu'} • odesláno {s.createdAt}
                  </div>
                  {s.message && <div className="text-sm italic text-slate-600 dark:text-slate-300 break-words">„{s.message}“</div>}
                </div>
                <div className="flex flex-wrap gap-2 shrink-0">
                  {s.status === 'pending' && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => approve(s)}
                      className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs border-b-4 border-emerald-700 cursor-pointer"
                    >
                      ✅ Schválit a zveřejnit v Síni slávy
                    </button>
                  )}
                  <button type="button" onClick={() => setEditing({ ...s })} className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-black text-xs cursor-pointer">
                    Upravit
                  </button>
                  <button type="button" disabled={busy} onClick={() => remove(s)} className="px-3 py-2 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600 font-black text-xs cursor-pointer">
                    Smazat
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

