// Rodič: „Moje děti“ v Profilu, přepínač profilu v hlavičce, okno s heslem rodiče
interface KidRow {
  id: number;
  name: string;
  grade: string;
  avatar: string | null;
  stars?: number;
  stickers?: number;
  /** id tématu → hotové lekce (1–3) */
  topics?: Record<string, number>;
  weeks?: { lessons: number; stars: number }[];
  /** chybovníček: „idTématu|slovo“ */
  review?: string[];
}

const KID_CONSENT_TEXT =
  'Je mi 18 let a jsem rodič nebo zákonný zástupce dítěte a souhlasím s vytvořením jeho profilu a se zpracováním jeho údajů podle Zásad.';
const KIDS_MAX = 5;
const KID_AVATAR_COLORS = ['bg-emerald-500', 'bg-sky-500', 'bg-amber-500', 'bg-rose-500', 'bg-violet-500'];

// Společný seznam dětí pro kartu v Profilu i přepínač v hlavičce
let kidsShared: KidRow[] = [];
const kidsListeners = new Set<(k: KidRow[]) => void>();
function reloadKids() {
  return srmaApi<{ ok: boolean; kids: KidRow[] }>('kids.php?action=list')
    .then((r) => {
      kidsShared = Array.isArray(r.kids) ? r.kids : [];
      kidsListeners.forEach((fn) => fn(kidsShared));
    })
    .catch(() => {});
}

/** Po odhlášení se seznam dětí zahodí, aby ho další uživatel na stejné stránce neviděl */
function clearKidsList() {
  kidsShared = [];
  kidsListeners.forEach((fn) => fn(kidsShared));
}

function useKidsList() {
  const [kids, setKids] = useState<KidRow[]>(kidsShared);
  useEffect(() => {
    kidsListeners.add(setKids);
    reloadKids();
    return () => {
      kidsListeners.delete(setKids);
    };
  }, []);
  return { kids, reload: reloadKids };
}

/** Přepne na dětský profil: nejdřív odešle rodičův čekající postup, pak teprve změní relaci */
async function switchToKid(kidId: number): Promise<UserAccount> {
  if (!(await flushProgressSaveNow())) throw new Error('Nepodařilo se uložit tvůj postup. Zkus to prosím znovu.');
  resetProgressSave();
  const r = await srmaApi<{ ok: boolean; user: UserAccount }>('kids.php?action=switch', { kidId });
  window.scrollTo(0, 0); // dítě má začít nahoře, ne tam, kde byl rodič
  return r.user;
}

function KidAvatar({ kid, index, className }: { kid: KidRow; index: number; className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full text-white font-black shrink-0 ${KID_AVATAR_COLORS[index % KID_AVATAR_COLORS.length]} ${className || 'w-10 h-10'}`}
    >
      {(kid.name || '?').trim().charAt(0).toUpperCase()}
    </span>
  );
}

function ParentPasswordModal({
  onConfirm,
  onClose,
  title
}: {
  onConfirm: (password: string) => Promise<void>;
  onClose: () => void;
  title?: string;
}) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || busy) return;
    setBusy(true);
    setError('');
    try {
      await onConfirm(password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nepodařilo se.');
      setBusy(false);
    }
  };
  return (
    <div data-parent-password="" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60">
      <form
        onSubmit={submit}
        className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-700 p-5 sm:p-6 w-full max-w-sm space-y-3"
      >
        <h3 className="font-black text-slate-800 dark:text-white">{title || 'Potvrď svým heslem'}</h3>
        <input
          type="password"
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Tvoje heslo"
          autoComplete="current-password"
          className="w-full px-3 py-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-white"
        />
        {error && <p className="text-xs font-bold text-rose-600">{error}</p>}
        <div className="flex gap-2 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl font-black text-sm bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
          >
            Zrušit
          </button>
          <button
            type="submit"
            disabled={!password || busy}
            className="px-4 py-2 rounded-xl font-black text-sm bg-emerald-500 text-white disabled:opacity-50 cursor-pointer"
          >
            Potvrdit
          </button>
        </div>
      </form>
    </div>
  );
}

/** Školní třídy dítěte pod jeho řádkem v Profilu (rodič může dítě ze třídy odebrat) */
/** Přehled pro rodiče: hvězdičky, nálepky, hotová témata a lekce po týdnech */
function KidParentSummary({ kid }: { kid: KidRow }) {
  const topics = kid.topics || {};
  const done = KID_ASSIGNABLE_TOPICS.filter((t) => (topics[t.id] || 0) >= KID_LESSONS_PER_TOPIC).length;
  const started = KID_ASSIGNABLE_TOPICS.filter((t) => topics[t.id]);
  const st = kid.stickers || 0;
  return (
    <div data-kid-summary="" className="w-full space-y-1.5 text-xs font-bold text-slate-600 dark:text-slate-300">
      <div>
        ⭐ {kid.stars || 0} · {st} {st === 1 ? 'nálepka' : st >= 2 && st <= 4 ? 'nálepky' : 'nálepek'} · hotová témata {done} z {KID_ASSIGNABLE_TOPICS.length}
      </div>
      {kid.weeks && (
        <div className="flex flex-wrap gap-1.5">
          {kid.weeks.map((w, i) => (
            <span key={i} className="px-2 py-1 rounded-lg bg-white dark:bg-slate-900">
              {['před 3 týdny', 'před 2 týdny', 'minulý týden', 'tento týden'][i]}: {w.lessons > 0 ? `${w.lessons} ${w.lessons === 1 ? 'aktivita' : w.lessons < 5 ? 'aktivity' : 'aktivit'}` : '–'}
            </span>
          ))}
        </div>
      )}
      {(() => {
        const words = kidReviewWords(KIDS_COURSES.en, kid.review || []);
        return words.length > 0 ? (
          <div data-kid-summary-review=""> Slova k opakování: {words.map((x) => `${x.word.word} (${x.word.cz})`).join(', ')}</div>
        ) : null;
      })()}
      {started.length > 0 && (
        <details>
          <summary className="cursor-pointer">Témata ({started.length})</summary>
          <ul className="mt-1 grid grid-cols-2 gap-1.5">
            {started.map((t) => (
              <li key={t.id}>{t.title}: {Math.min(topics[t.id], KID_LESSONS_PER_TOPIC)}/{KID_LESSONS_PER_TOPIC}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

function KidClassesList({ kidId }: { kidId: number }) {
  const [classes, setClasses] = useState<{ classId: number; name: string; teacher: string }[]>([]);
  const load = () =>
    srmaApi<{ ok: boolean; classes: { classId: number; name: string; teacher: string }[] }>(`kids.php?action=classes&kidId=${kidId}`)
      .then((d) => setClasses(d.classes || []))
      .catch(() => setClasses([]));
  useEffect(() => {
    load();
  }, [kidId]);
  if (classes.length === 0) return null;
  const leave = async (c: { classId: number; name: string }) => {
    if (!(await srmaConfirm(`Odebrat dítě ze třídy „${c.name}“? Učitel pak jeho postup neuvidí.`))) return;
    try {
      await srmaApi('kids.php?action=leave_class', { kidId, classId: c.classId });
      await load();
    } catch (err) {
      srmaAlert(err instanceof Error ? err.message : 'Odebrání se nepovedlo.');
    }
  };
  return (
    <ul data-kid-classes="" className="w-full space-y-1">
      {classes.map((c) => (
        <li key={c.classId} className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
          <span>
            Třída „{c.name}“ (učitel: {c.teacher})
          </span>
          <button type="button" data-kid-class-leave="" onClick={() => leave(c)} className="px-3 py-1.5 rounded-xl font-black text-xs cursor-pointer bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
            Odebrat ze třídy
          </button>
        </li>
      ))}
    </ul>
  );
}

function KidsParentCard({ onSwitched, weekly, onToggleWeekly }: { onSwitched: (user: UserAccount) => void; weekly: boolean; onToggleWeekly: () => void }) {
  const { kids, reload } = useKidsList();
  const [name, setName] = useState('');
  const [pin, setPin] = useState('');
  const [grade, setGrade] = useState('');
  const [agree, setAgree] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState<KidRow | null>(null);
  const [editing, setEditing] = useState<KidRow | null>(null);
  const [eName, setEName] = useState('');
  const [ePin, setEPin] = useState('');
  const [eGrade, setEGrade] = useState('');

  const canAdd = agree && /^\d{4}$/.test(pin) && name.trim() !== '' && password !== '' && !busy;
  const inputCls =
    'w-full px-3 py-2 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-white';
  const btnCls = 'px-3 py-1.5 rounded-xl font-black text-xs cursor-pointer bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200';

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canAdd) return;
    setBusy(true);
    setError('');
    try {
      await srmaApi('kids.php?action=add', { name: name.trim(), pin, grade: grade.trim(), consentAdult: true, password });
      setName('');
      setPin('');
      setGrade('');
      setAgree(false);
      setPassword('');
      await reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nepodařilo se přidat dítě.');
    }
    setBusy(false);
  };
  const doSwitch = async (kid: KidRow) => {
    setError('');
    try {
      onSwitched(await switchToKid(kid.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nepodařilo se přepnout.');
    }
  };
  const saveEdit = async () => {
    if (!editing) return;
    setError('');
    const body: Record<string, unknown> = { kidId: editing.id, name: eName.trim(), grade: eGrade.trim() };
    if (ePin !== '') {
      if (!/^\d{4}$/.test(ePin)) {
        setError('PIN musí mít přesně 4 číslice.');
        return;
      }
      body.pin = ePin;
    }
    try {
      await srmaApi('kids.php?action=update', body);
      setEditing(null);
      await reload();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nepodařilo se uložit.');
    }
  };

  return (
    <div data-kids-parent="" className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-5 sm:p-6 space-y-4">
      <h3 className="font-black text-slate-800 dark:text-white">Moje děti</h3>
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
        Dětský profil má vlastní postup a jednoduché prostředí. Do dětského režimu se dítě dostane z tvého účtu nebo přes svůj PIN.
      </p>
      <a href="?pracovni-listy" data-ws-link="" className="inline-block text-xs font-black text-emerald-600 dark:text-emerald-400 underline">
        🖨 Pracovní listy k vytištění
      </a>
      {kids.length > 0 && (
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="font-black text-sm text-slate-800 dark:text-white">📬 Týdenní souhrn e-mailem</div>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Každou neděli ti pošleme, kolik se děti za týden naučily a která slova si mají zopakovat.</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={weekly}
            aria-label="Týdenní souhrn o dětech e-mailem"
            onClick={onToggleWeekly}
            className={`shrink-0 w-14 h-8 rounded-full p-1 transition-colors cursor-pointer ${weekly ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
          >
            <span className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${weekly ? 'translate-x-6' : ''}`} />
          </button>
        </div>
      )}
      {kids.length > 0 && (
        <ul className="space-y-2">
          {kids.map((k, i) => (
            <li key={k.id} className="flex flex-wrap items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800">
              <KidAvatar kid={k} index={i} />
              <div className="min-w-0 flex-1">
                <div className="font-black text-slate-800 dark:text-white truncate">{k.name}</div>
                {k.grade && <div className="text-xs font-bold text-slate-500 dark:text-slate-400">{k.grade}</div>}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => doSwitch(k)} className="px-3 py-1.5 rounded-xl font-black text-xs cursor-pointer bg-emerald-500 text-white">
                  Přepnout
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditing(k);
                    setEName(k.name);
                    setEGrade(k.grade || '');
                    setEPin('');
                  }}
                  className={btnCls}
                >
                  Upravit
                </button>
                <button type="button" onClick={() => setDeleting(k)} className={btnCls}>
                  Smazat
                </button>
              </div>
              <KidParentSummary kid={k} />
              <KidClassesList kidId={k.id} />
            </li>
          ))}
        </ul>
      )}
      {editing && (
        <div className="space-y-2 p-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700">
          <div className="font-black text-sm text-slate-800 dark:text-white">Upravit profil: {editing.name}</div>
          <input value={eName} maxLength={20} onChange={(e) => setEName(e.target.value)} placeholder="Přezdívka" className={inputCls} />
          <input
            value={ePin}
            inputMode="numeric"
            maxLength={4}
            onChange={(e) => setEPin(e.target.value.replace(/\D/g, ''))}
            placeholder="Nový PIN (4 číslice, nech prázdné, pokud PIN nechceš měnit)"
            className={inputCls}
          />
          <input value={eGrade} maxLength={20} onChange={(e) => setEGrade(e.target.value)} placeholder="3. třída" className={inputCls} />
          <div className="flex gap-2">
            <button type="button" onClick={saveEdit} className="px-3 py-1.5 rounded-xl font-black text-xs cursor-pointer bg-emerald-500 text-white">
              Uložit
            </button>
            <button type="button" onClick={() => setEditing(null)} className={btnCls}>
              Zrušit
            </button>
          </div>
        </div>
      )}
      {kids.length >= KIDS_MAX ? (
        <p className="text-sm font-black text-slate-600 dark:text-slate-300">Máš 5 dětí, víc přidat nejde.</p>
      ) : (
        <form onSubmit={add} className="space-y-2">
          <div className="font-black text-sm text-slate-800 dark:text-white">Přidat dítě</div>
          <input name="kidName" value={name} maxLength={20} onChange={(e) => setName(e.target.value)} placeholder="Přezdívka dítěte" className={inputCls} />
          <input
            name="kidPin"
            value={pin}
            inputMode="numeric"
            maxLength={4}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
            placeholder="PIN (4 číslice)"
            className={inputCls}
          />
          <input name="kidGrade" value={grade} maxLength={20} onChange={(e) => setGrade(e.target.value)} placeholder="3. třída" className={inputCls} />
          <label className="flex items-start gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5" />
            <span>{KID_CONSENT_TEXT}</span>
          </label>
          <input
            name="kidPassword"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Potvrď svým heslem"
            autoComplete="current-password"
            className={inputCls}
          />
          <button type="submit" disabled={!canAdd} className="px-4 py-2 rounded-xl font-black text-sm bg-emerald-500 text-white disabled:opacity-50 cursor-pointer">
            Přidat dítě
          </button>
          {!canAdd && !busy && (
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Chybí: {[name.trim() === '' && 'přezdívka', !/^\d{4}$/.test(pin) && 'PIN (4 číslice)', !agree && 'souhlas', password === '' && 'tvoje heslo'].filter(Boolean).join(', ')}.
            </p>
          )}
        </form>
      )}
      {error && <p className="text-xs font-bold text-rose-600">{error}</p>}
      {deleting && (
        <ParentPasswordModal
          title={`Smazat profil ${deleting.name}? Potvrď svým heslem`}
          onClose={() => setDeleting(null)}
          onConfirm={async (pw) => {
            await srmaApi('kids.php?action=delete', { kidId: deleting.id, password: pw });
            setDeleting(null);
            await reload();
          }}
        />
      )}
    </div>
  );
}

function ProfileSwitcher({ onSwitched }: { onSwitched: (user: UserAccount) => void }) {
  const { kids } = useKidsList();
  if (kids.length === 0) return null;
  const doSwitch = (kid: KidRow) => {
    switchToKid(kid.id)
      .then(onSwitched)
      .catch((err) => srmaAlert(err instanceof Error ? err.message : 'Nepodařilo se přepnout.'));
  };
  return (
    <div data-profile-switcher="" className="flex items-center gap-1.5 shrink-0" title="Přepnout na dítě">
      <span className="hidden lg:block text-xs font-black text-slate-500 dark:text-slate-400">Přepnout na dítě</span>
      {kids.map((k, i) => (
        <button key={k.id} type="button" onClick={() => doSwitch(k)} title={`Přepnout na dítě: ${k.name}`} aria-label={`Přepnout na dítě: ${k.name}`} className="cursor-pointer">
          <KidAvatar kid={k} index={i} className="w-8 h-8 text-sm" />
        </button>
      ))}
    </div>
  );
}

// Přihlášení dítěte PINem na jiném zařízení (na celou obrazovku, světlý dětský styl)
interface KidDevice {
  email: string;
  name: string;
}
const KID_DEVICE_KEY = 'srma_kid_device';

function readKidDevices(): KidDevice[] {
  try {
    const arr = JSON.parse(localStorage.getItem(KID_DEVICE_KEY) || '[]');
    return Array.isArray(arr)
      ? arr.filter((d) => d && typeof d.email === 'string' && typeof d.name === 'string').slice(0, KIDS_MAX)
      : [];
  } catch {
    return [];
  }
}

function rememberKidDevice(email: string, name: string) {
  try {
    const rest = readKidDevices().filter((d) => !(d.email === email && d.name === name));
    localStorage.setItem(KID_DEVICE_KEY, JSON.stringify([{ email, name }, ...rest].slice(0, KIDS_MAX)));
  } catch {
    // úložiště nemusí být dostupné
  }
}

function KidPinLogin({ onAuthenticate, onClose }: { onAuthenticate: (user: UserAccount) => void; onClose: () => void }) {
  const [devices, setDevices] = useState<KidDevice[]>(() => readKidDevices());
  const [step, setStep] = useState<'pick' | 'email' | 'pin'>(() => (readKidDevices().length ? 'pick' : 'email'));
  const [email, setEmail] = useState('');
  const [kidName, setKidName] = useState('');
  const [remember, setRemember] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const pressKey = (d: string) => {
    setError('');
    setPin((p) => (p.length < 4 ? p + d : p));
  };
  const submit = () => {
    if (pin.length !== 4 || busy) return;
    setBusy(true);
    setError('');
    const mail = email.trim();
    srmaApi<{ ok: boolean; user: UserAccount }>('kids.php?action=login', { email: mail, pin })
      .then((r) => {
        const name = (r.user as any).kidName;
        if (remember && typeof name === 'string' && name) rememberKidDevice(mail, name);
        onAuthenticate(r.user);
      })
      .catch((err: Error & { status?: number }) => {
        setPin('');
        setError(err.status === 401 ? 'To není ono, zkus to znovu.' : err.message);
        setBusy(false);
      });
  };
  const forget = () => {
    try {
      localStorage.removeItem(KID_DEVICE_KEY);
    } catch {
      // nic
    }
    setDevices([]);
    setStep('email');
  };

  return (
    <div data-kid-login="" className="kid-app fixed inset-0 overflow-y-auto" style={{ zIndex: 100 }}>
      <div className="kid-wrap" style={{ maxWidth: 420 }}>
        <div className="kid-top">
          <button type="button" className="kid-close" onClick={onClose} aria-label="Zavřít">
            ×
          </button>
        </div>
        {step === 'pick' && (
          <>
            <h1 className="kid-q">Kdo se učí?</h1>
            <div className="flex flex-col gap-3">
              {devices.map((d) => (
                <button
                  key={d.email + d.name}
                  type="button"
                  data-kid-tile=""
                  className="kid-opt text-left px-5 py-3"
                  onClick={() => {
                    setEmail(d.email);
                    setKidName(d.name);
                    setStep('pin');
                  }}
                >
                  <span className="block">{d.name}</span>
                  <span className="block text-sm font-bold" style={{ color: 'var(--muted)' }}>
                    {d.email}
                  </span>
                </button>
              ))}
              <button
                type="button"
                className="kid-opt px-5 py-3"
                onClick={() => {
                  setEmail('');
                  setKidName('');
                  setStep('email');
                }}
              >
                Jiné dítě
              </button>
            </div>
            <button type="button" className="kid-small" style={{ alignSelf: "center" }} onClick={forget}>
              Zapomenout toto zařízení
            </button>
          </>
        )}
        {step === 'email' && (
          <>
            <h1 className="kid-q">Přihlášení dítěte</h1>
            <p className="text-center" style={{ color: 'var(--muted)' }}>
              Napiš e-mail rodiče, ze kterého byl profil založen.
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              placeholder="E-mail rodiče"
              aria-label="E-mail rodiče"
              className="w-full rounded-2xl border-2 px-4 py-3 text-lg font-bold"
              style={{ borderColor: 'var(--line)', background: 'var(--card)' }}
            />
            <label className="flex items-center gap-2 font-bold">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} style={{ width: 20, height: 20 }} />
              Zapamatovat na tomto zařízení
            </label>
            <button
              type="button"
              className="kid-big"
              disabled={!email.includes('@')}
              style={email.includes('@') ? undefined : { opacity: 0.5 }}
              onClick={() => setStep('pin')}
            >
              Dál
            </button>
            {devices.length > 0 && (
              <button type="button" className="kid-small" style={{ alignSelf: "center" }} onClick={() => setStep('pick')}>
                Zpět
              </button>
            )}
          </>
        )}
        {step === 'pin' && (
          <>
            <h1 className="kid-q">{kidName ? `Ahoj, ${kidName}! Zadej svůj PIN` : 'Zadej svůj PIN'}</h1>
            <div data-pin-dots="" className="kid-dots justify-center" style={{ gap: 14 }} aria-live="polite">
              {[0, 1, 2, 3].map((i) => (
                <i key={i} className={i < pin.length ? 'on' : ''} style={{ width: 22, height: 22 }} />
              ))}
            </div>
            <div className="kid-feedback no" role="alert" style={{ visibility: error || busy ? 'visible' : 'hidden' }}>
              {busy ? 'Chvilku strpení…' : error || '.'}
            </div>
            <div className="grid grid-cols-3 gap-3">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                <button key={d} type="button" data-pin-key={d} className="kid-opt" onClick={() => pressKey(d)}>
                  {d}
                </button>
              ))}
              <button type="button" data-pin-key="back" aria-label="Smazat" className="kid-opt" onClick={() => setPin((p) => p.slice(0, -1))}>
                ⌫
              </button>
              <button type="button" data-pin-key="0" className="kid-opt" onClick={() => pressKey('0')}>
                0
              </button>
              <button
                type="button"
                data-pin-key="ok" data-pin-ok=""
                className="kid-opt"
                disabled={pin.length !== 4 || busy}
                style={pin.length === 4 && !busy ? { background: 'var(--green)', color: '#fff' } : { opacity: 0.5 }}
                onClick={submit}
              >
                OK
              </button>
            </div>
            <button type="button" className="kid-small" style={{ alignSelf: "center" }} onClick={() => { setPin(''); setError(''); setStep(devices.length ? 'pick' : 'email'); }}>
              Zpět
            </button>
          </>
        )}
      </div>
    </div>
  );
}
