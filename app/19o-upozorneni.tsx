// ============================================================================
// UPOZORNĚNÍ V MOBILU (Web Push, api/push.php): přepínač v Profilu. Večer přijde připomínka
// série, když se ten den ještě neučil. Server posílá jen prázdné „probuzení“, text je v sw.js.
// ============================================================================
const pushSupported = () =>
  typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const isIosBrowser = () => /iPhone|iPad|iPod/.test(navigator.userAgent) && !(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);

function urlB64ToBytes(b64: string): Uint8Array {
  const s = atob((b64 + '='.repeat((4 - (b64.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}

function PushCard() {
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const supported = pushSupported();
  useEffect(() => {
    if (!supported) return;
    navigator.serviceWorker.ready.then((r) => r.pushManager.getSubscription()).then((s) => setOn(!!s)).catch(() => undefined);
  }, []);
  const toggle = async () => {
    setBusy(true);
    setNote('');
    try {
      const reg = await navigator.serviceWorker.ready;
      if (on) {
        const sub = await reg.pushManager.getSubscription();
        if (sub) {
          await srmaApi('push.php?action=unsubscribe', { endpoint: sub.endpoint }).catch(() => undefined);
          await sub.unsubscribe();
        }
        setOn(false);
        return;
      }
      if ((await Notification.requestPermission()) !== 'granted') {
        setNote('Upozornění jsou v prohlížeči zakázaná. Povol je v nastavení prohlížeče pro srma.cz.');
        return;
      }
      const { key } = await srmaApi<{ key: string }>('push.php?action=key');
      const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToBytes(key) as BufferSource });
      await srmaApi('push.php?action=subscribe', { endpoint: sub.endpoint });
      setOn(true);
      setNote('Hotovo. Večer ti připomeneme sérii, když se ten den ještě neučíš.');
    } catch (e) {
      setNote(e instanceof Error ? e.message : 'Upozornění se nepodařilo zapnout.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <div data-push="" className="flex items-start justify-between gap-3 pt-3 border-t-2 border-slate-100 dark:border-slate-800">
      <div>
        <h3 className="font-black text-slate-800 dark:text-white">📲 Upozornění v mobilu</h3>
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
          {!supported
            ? isIosBrowser()
              ? 'Na iPhonu nejdřív přidej SrmaLinguu na plochu (Sdílet → Přidat na plochu) a otevři ji odtud.'
              : 'Tenhle prohlížeč upozornění nepodporuje.'
            : 'Večer ti připomeneme sérii, když se ten den ještě neučíš. Platí pro toto zařízení.'}
        </p>
        {note && <p role="status" className="text-xs font-bold text-slate-600 dark:text-slate-300 mt-1">{note}</p>}
      </div>
      {supported && (
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Upozornění v mobilu"
          disabled={busy}
          onClick={toggle}
          className={`shrink-0 w-14 h-8 rounded-full p-1 transition-colors cursor-pointer disabled:opacity-50 ${on ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
        >
          <span className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-6' : ''}`} />
        </button>
      )}
    </div>
  );
}
