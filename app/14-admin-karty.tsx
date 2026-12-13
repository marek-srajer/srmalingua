function StatsAdminCard() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<{ rows: { lesson: string; starts: number; completes: number }[]; starts: number; completes: number; funnel?: Record<string, number>; visits?: { visits: number; guest_visits: number; seconds: number; today: number; registrations: number }; steps?: { lesson: string; step: number; hits: number }[] } | null>(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    setErr('');
    srmaApi<any>(`stats.php?days=${days}`)
      .then((r) => setData(r))
      .catch((e) => setErr(e instanceof Error ? e.message : 'Nepodařilo se načíst.'));
  }, [days]);
  const order = (rawId: string) => {
    const id = statsOwnId(rawId);
    if (id === null) return 3000;
    const i = LESSONS_DATA.findIndex((x) => x.id === id);
    if (i >= 0) return i;
    const si = SECTIONS_DATA.findIndex((x) => 'gen-' + x.id === id);
    return si >= 0 ? 1000 + si : 2000;
  };
  const rows = data ? [...data.rows].sort((a, b) => order(a.lesson) - order(b.lesson)) : [];
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-700 p-5 sm:p-6 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-black text-slate-800 dark:text-white">📊 Návštěvnost a statistika úrovní (anonymní, vidí jen admin)</h3>
        <select value={days} onChange={(e) => setDays(Number(e.target.value))} className="px-2 py-1 rounded-lg border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200">
          <option value={7}>7 dní</option>
          <option value={30}>30 dní</option>
          <option value={365}>rok</option>
        </select>
      </div>
      {err && <p className="text-xs font-bold text-rose-600">{err}</p>}
      {data && (
        <>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Spuštěno: {data.starts} • Dokončeno: {data.completes}. Počítá se jen id úrovně a den, bez uživatelů. Nízké procento dokončení napoví, kde je úroveň moc těžká.
          </p>
          {data.visits && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                ['🌍 Návštěvy dnes', String(data.visits.today)],
                ['📈 Návštěvy za období', String(data.visits.visits)],
                ['⏱️ Průměrná doba', data.visits.visits ? `${Math.floor(data.visits.seconds / data.visits.visits / 60)} min ${Math.round(data.visits.seconds / data.visits.visits) % 60} s` : '–'],
                ['🙋 Nepřihlášení / přihlášení', `${data.visits.guest_visits} / ${data.visits.visits - data.visits.guest_visits}`],
                ['📝 Nové registrace', String(data.visits.registrations)]
              ].map(([label, n]) => (
                <div key={label} className="rounded-2xl bg-sky-50 dark:bg-sky-950/40 px-3 py-2 text-center">
                  <div className="text-[10px] font-black text-slate-500 dark:text-slate-400">{label}</div>
                  <div className="font-black text-lg text-slate-800 dark:text-white">{n}</div>
                </div>
              ))}
            </div>
          )}
          <div className="grid grid-cols-3 gap-2">
            {[
              ['👤 Vyzkoušeli hosta', data.funnel?.guest ?? 0],
              ['✅ Host dokončil lekci', data.funnel?.guest_done ?? 0],
              ['📝 Host se pak registroval', data.funnel?.guest_reg ?? 0],
              ['🧩 Zkusil ukázku na úvodní stránce', data.funnel?.demo_try ?? 0],
              ['🎯 Ukázku složil správně', data.funnel?.demo_ok ?? 0],
              ['📋 Otevřel registraci', data.funnel?.reg_open ?? 0],
              ['✉️ Odeslal registraci', data.funnel?.reg_sent ?? 0],
              ['🔑 Potvrdil kód z e-mailu', data.funnel?.reg_ok ?? 0]
            ].map(([label, n]) => (
              <div key={label as string} className="rounded-2xl bg-slate-50 dark:bg-slate-800 px-3 py-2 text-center">
                <div className="text-[10px] font-black text-slate-500 dark:text-slate-400">{label}</div>
                <div className="font-black text-lg text-slate-800 dark:text-white">{n}</div>
              </div>
            ))}
          </div>
          {rows.length === 0 ? (
            <p className="text-xs font-bold text-slate-500">Zatím žádná data.</p>
          ) : (
            <div className="max-h-[65vh] overflow-y-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-slate-500 dark:text-slate-400">
                    <th className="py-1">Úroveň</th>
                    <th className="py-1 text-right">Spuštěno</th>
                    <th className="py-1 text-right">Dokončeno</th>
                    <th className="py-1 text-right">%</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.lesson} className="border-t border-slate-100 dark:border-slate-800 font-semibold text-slate-700 dark:text-slate-200">
                      <td className="py-1 pr-4">{lessonLabelForStats(r.lesson)}</td>
                      <td className="py-1 text-right">{r.starts}</td>
                      <td className="py-1 text-right">{r.completes}</td>
                      <td className="py-1 text-right">{r.starts ? Math.round((100 * r.completes) / r.starts) : '–'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {data.steps && data.steps.length > 0 && (
            <div data-lesson-steps="" className="space-y-1 border-t border-slate-100 dark:border-slate-800 pt-3">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Kde lidé lekci opouštějí: číslo věty → kolik lidí k ní došlo. „Spuštěno“ se počítá už před úvodem lekce, rozdíl proti větě 1 = odešli z úvodu.
              </p>
              {rows.map((r) => {
                const st = (data.steps || []).filter((s) => s.lesson === r.lesson);
                if (st.length === 0) return null;
                const hearts = st.find((s) => s.step === 0)?.hits || 0;
                const parts = st.filter((s) => s.step > 0).sort((a, b) => a.step - b.step).map((s) => `${s.step}→${s.hits}`);
                return (
                  <p key={r.lesson} className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    {lessonLabelForStats(r.lesson)}: spuštěno {r.starts} · {parts.join(' · ')} · dokončeno {r.completes}
                    {hearts > 0 ? ` · srdíčka ${hearts}` : ''}
                  </p>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}

/** Admin: přehled učitelů – kvízy, spuštěné hry, hráči, třídy a žáci (jen součty z existujících dat) */
interface TeacherStatRow {
  id: number;
  name: string;
  role: string;
  school: string;
  approvedAt: string;
  quizzes: number;
  live: number;
  self: number;
  players: number;
  classes: number;
  students: number;
  lastActive: string;
}
function TeachersAdminCard() {
  const [rows, setRows] = useState<TeacherStatRow[] | null>(null);
  const [err, setErr] = useState('');
  useEffect(() => {
    srmaApi<{ ok: boolean; teachers: TeacherStatRow[] }>('quiz.php?action=teacher_stats')
      .then((r) => setRows(Array.isArray(r.teachers) ? r.teachers : []))
      .catch((e) => setErr(e instanceof Error ? e.message : 'Nepodařilo se načíst.'));
  }, []);
  const day = (d: string) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || '');
    return m ? `${Number(m[3])}. ${Number(m[2])}. ${m[1]}` : '–';
  };
  return (
    <div data-admin-teachers="" className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-700 p-5 sm:p-6 space-y-3">
      <h3 className="font-black text-slate-800 dark:text-white">🎓 Učitelé (vidí jen admin)</h3>
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
        Součty za celou dobu z kvízů, her a tříd. Kdo se jen dívá na postup žáků, se tu neprojeví. Poslední aktivita = poslední úprava kvízu, spuštěná hra nebo založená třída.
      </p>
      {err && <p className="text-xs font-bold text-rose-600">{err}</p>}
      {rows && rows.length === 0 && <p className="text-xs font-bold text-slate-500">Zatím žádní učitelé.</p>}
      {rows && rows.length > 0 && (
        <div className="max-h-[65vh] overflow-y-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-slate-500 dark:text-slate-400">
                <th className="py-1">Učitel</th>
                <th className="py-1 text-right">Kvízy</th>
                <th className="py-1 text-right">Spuštěno (živě / doma)</th>
                <th className="py-1 text-right">Hráčů</th>
                <th className="py-1 text-right">Třídy / žáci</th>
                <th className="py-1 text-right">Schválen</th>
                <th className="py-1 text-right">Poslední aktivita</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-slate-100 dark:border-slate-800 font-semibold text-slate-700 dark:text-slate-200">
                  <td className="py-1 pr-4">
                    {r.name}
                    {r.role !== 'Učitel' ? ` (${r.role || 'smazaný'})` : ''}
                    {r.school ? <span className="block text-slate-500 dark:text-slate-400">{r.school}</span> : null}
                  </td>
                  <td className="py-1 text-right">{r.quizzes}</td>
                  <td className="py-1 text-right">
                    {r.live} / {r.self}
                  </td>
                  <td className="py-1 text-right">{r.players}</td>
                  <td className="py-1 text-right">
                    {r.classes} / {r.students}
                  </td>
                  <td className="py-1 text-right">{day(r.approvedAt)}</td>
                  <td className="py-1 text-right">{day(r.lastActive)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function BackupAdminCard() {
  const [list, setList] = useState<{ file: string; size: number; date: string }[] | null>(null);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [mailInfo, setMailInfo] = useState<{ configured: string[]; smtp: string } | null>(null);
  const [mailMsg, setMailMsg] = useState('');
  useEffect(() => {
    srmaApi<any>('cron.php?action=backups')
      .then((r) => setList(r.backups || []))
      .catch((e) => setErr(e instanceof Error ? e.message : 'Nepodařilo se načíst.'));
    srmaApi<any>('cron.php?action=mail_check')
      .then((r) => setMailInfo({ configured: r.configured || [], smtp: String(r.smtp || '') }))
      .catch(() => undefined);
  }, []);
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-700 p-5 sm:p-6 space-y-3">
      <h3 className="font-black text-slate-800 dark:text-white">💾 Zálohy databáze (vidí jen admin)</h3>
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
        Záloha se vytvoří sama každý den spolu s večerními připomínkami a na serveru se drží posledních 14 záloh. Jednou za čas si nejnovější stáhni do počítače – kdyby přišel o data celý hosting, záloha na serveru nepomůže. Obnova: soubor .sql.gz importovat v phpMyAdminu na Endoře.
      </p>
      {err && <p className="text-xs font-bold text-rose-600">{err}</p>}
      <div className="flex flex-wrap gap-2">
      <button
        type="button"
        disabled={busy}
        onClick={() => {
          setBusy(true);
          setErr('');
          srmaApi<any>('cron.php?action=backup_now', {})
            .then((r) => setList(r.backups || []))
            .catch((e) => setErr(e instanceof Error ? e.message : 'Záloha se nepovedla.'))
            .finally(() => setBusy(false));
        }}
        className="px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs cursor-pointer disabled:opacity-60"
      >
        {busy ? 'Zálohuji…' : 'Zálohovat teď'}
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() => {
          setBusy(true);
          setMailMsg('');
          srmaApi<any>('cron.php?action=backup_mail', {})
            .then((r) => setMailMsg(r.ok ? `Zašifrovaná záloha ${r.file} odeslána na danke@srma.cz.` : 'Záloha se neodeslala: na serveru chybí šifrovací certifikát (api/backup-cert.pem), nebo se nepodařilo odeslat e-mail.'))
            .catch((e) => setMailMsg(e instanceof Error ? e.message : 'E-mail se nepodařilo odeslat.'))
            .finally(() => setBusy(false));
        }}
        className="px-3 py-2 rounded-xl border-2 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 font-black text-xs cursor-pointer disabled:opacity-60"
      >
        Poslat e-mailem
      </button>
      </div>
      {mailMsg && <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{mailMsg}</p>}
      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
        Každou neděli večer přijde nejnovější záloha sama na danke@srma.cz, a to jen zašifrovaná (.p7m). Otevřít ji jde jedině soukromým klíčem srma-zalohy-klic.pem, který máš u sebe, ne na serveru.
      </p>
      {mailInfo && (
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          ✉️ Odesílání e-mailů:{' '}
          {mailInfo.configured.length
            ? `přes SMTP Seznamu (s podpisem DKIM) pro ${mailInfo.configured.join(', ')}`
            : 'přes server Endory (bez DKIM) – pro SMTP Seznamu doplň hesla do api/mail-config.php'}
          . Spojení se SMTP: {mailInfo.smtp.startsWith('220') ? 'v pořádku' : mailInfo.smtp || 'neznámé'}.
        </p>
      )}
      {list && (list.length === 0 ? (
        <p className="text-xs font-bold text-slate-500">Zatím žádná záloha.</p>
      ) : (
        <ul className="space-y-1">
          {list.map((b) => (
            <li key={b.file} className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span>{b.file} • {b.date} • {Math.max(1, Math.round(b.size / 1024))} kB</span>
              <a href={`./api/cron.php?action=backup_download&file=${encodeURIComponent(b.file)}`} className="text-emerald-600 dark:text-emerald-400 font-extrabold underline">
                Stáhnout
              </a>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** Historie sdíleného obsahu: každé uložení z editoru si server pamatuje (30 verzí), Admin může vrátit starší */
function ContentHistoryAdminCard() {
  const names: [string, string][] = [
    ['lessons', 'Lekce – němčina'],
    ['lessons_en', 'Lekce – angličtina'],
    ['vocab', 'Slovíčka – němčina'],
    ['vocab_en', 'Slovíčka – angličtina'],
    ['lessons_es', 'Lekce – španělština'],
    ['vocab_es', 'Slovíčka – španělština'],
    ['changelog', 'Novinky']
  ];
  const [name, setName] = useState('lessons');
  const [versions, setVersions] = useState<{ id: number; created_at: string; size: number; username: string | null }[] | null>(null);
  const [msg, setMsg] = useState('');
  const load = (n: string) => {
    setVersions(null);
    srmaApi<any>(`content.php?action=history&name=${encodeURIComponent(n)}`)
      .then((r) => setVersions(r.versions || []))
      .catch((e) => setMsg(e instanceof Error ? e.message : 'Historii se nepodařilo načíst.'));
  };
  useEffect(() => load(name), [name]);
  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-700 p-5 sm:p-6 space-y-3">
      <h3 className="font-black text-slate-800 dark:text-white">🕘 Historie obsahu (vidí jen admin)</h3>
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
        Před každým uložením z editoru si server odloží předchozí verzi (posledních 30). Když někdo obsah pokazí, vrať starší verzi a obnov stránku.
      </p>
      <select value={name} onChange={(e) => setName(e.target.value)} className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-xs text-slate-700 dark:text-slate-200">
        {names.map(([k, l]) => (
          <option key={k} value={k}>{l}</option>
        ))}
      </select>
      {msg && <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{msg}</p>}
      {versions && (versions.length === 0 ? (
        <p className="text-xs font-bold text-slate-500">Zatím žádná uložená verze.</p>
      ) : (
        <ul className="space-y-1">
          {versions.map((v) => (
            <li key={v.id} className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span>{v.created_at} • {v.username || 'neznámý'} • {Math.max(1, Math.round(v.size / 1024))} kB</span>
              <button
                type="button"
                onClick={async () => {
                  if (!(await srmaConfirm('Vrátit tuto verzi? Současný stav se uloží do historie, takže jde vrátit zpátky.'))) return;
                  srmaApi('content.php?action=restore', { id: v.id })
                    .then(() => {
                      setMsg('Verze vrácena. Obnov stránku, ať se načte.');
                      load(name);
                    })
                    .catch((e) => setMsg(e instanceof Error ? e.message : 'Vrácení se nepovedlo.'));
                }}
                className="text-emerald-600 dark:text-emerald-400 font-extrabold underline cursor-pointer"
              >
                Vrátit
              </button>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

function ReminderCronAdminCard() {
  const [info, setInfo] = useState<{ url: string; subscribers: number; lastSent: string | null } | null>(null);
  const [err, setErr] = useState('');
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    srmaApi<any>('cron.php?action=info')
      .then((r) => setInfo(r))
      .catch((e) => setErr(e instanceof Error ? e.message : 'Nepodařilo se načíst.'));
  }, []);
  return (
    <div className="bg-amber-50 dark:bg-amber-950/40 rounded-3xl border-2 border-amber-200 dark:border-amber-800 p-5 sm:p-6 space-y-2">
      <h3 className="font-black text-slate-800 dark:text-white">⏰ Plánovač připomínek (vidí jen admin)</h3>
      {err && <p className="text-xs font-bold text-rose-600">{err}</p>}
      {info && (
        <>
          <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
            Tuto adresu nastav v plánovači (Endora nebo zdarma cron-job.org) tak, aby se volala každý den kolem 19:00. Adresu nikomu neposílej.
          </p>
          <div className="flex gap-2">
            <input
              readOnly
              value={info.url}
              onFocus={(e) => e.target.select()}
              className="flex-1 min-w-0 px-3 py-2 rounded-xl border-2 border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 text-[11px] font-bold text-slate-700 dark:text-slate-200"
            />
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(info.url).then(() => {
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 2000);
                });
              }}
              className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-white font-black text-xs cursor-pointer"
            >
              {copied ? 'Zkopírováno ✓' : 'Kopírovat'}
            </button>
          </div>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Připomínky zapnuté: {info.subscribers} • Naposledy odesláno: {info.lastSent || 'zatím nikdy'}
          </p>
        </>
      )}
    </div>
  );
}

/** Změna e-mailu: heslo + kód poslaný na novou adresu (server pošle upozornění i na starou) */
function EmailChangeBox({ currentEmail, onChanged }: { currentEmail: string; onChanged: (email: string) => void }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<'form' | 'code'>('form');
  const [newEmail, setNewEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const input =
    'w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-slate-800 dark:text-white text-sm focus:outline-none focus:border-emerald-500';

  const sendCode = async (to: string) => {
    const res = await window.fetch('./send-mail.php', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'X-SRMA-Request': '1' },
      body: JSON.stringify({ type: 'change_email', toEmail: to })
    });
    let json: any = null;
    try {
      json = await res.json();
    } catch {
      // ignore
    }
    if (!res.ok || !json || json.ok === false) {
      throw new Error((json && json.error) || 'E-mail s kódem se nepodařilo odeslat. Zkus to prosím za chvíli znovu.');
    }
  };

  const request = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const to = newEmail.trim();
    if (!isValidEmailAddress(to)) {
      setError('Zadej prosím platnou e-mailovou adresu.');
      return;
    }
    setBusy(true);
    srmaApi('auth.php?action=email_change_request', { email: to, password })
      .then(() => sendCode(to))
      .then(() => {
        setStep('code');
        setPassword('');
      })
      .catch((err) => setError(err.message))
      .finally(() => setBusy(false));
  };

  const confirm = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    srmaApi('auth.php?action=email_change_confirm', { code })
      .then((res) => {
        onChanged((res.user && res.user.email) || newEmail.trim());
        setDone(true);
        setOpen(false);
        setStep('form');
        setCode('');
        setNewEmail('');
      })
      .catch((err) => setError(err.message))
      .finally(() => setBusy(false));
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <span className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-slate-700 dark:text-slate-200 text-sm break-all flex-1 min-w-0">
          {currentEmail}
        </span>
        <button
          type="button"
          onClick={() => {
            setOpen((v) => !v);
            setError('');
            setDone(false);
          }}
          className="px-3 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-extrabold text-xs cursor-pointer"
        >
          {open ? 'Zrušit' : 'Změnit e-mail'}
        </button>
      </div>
      {done && (
        <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">E-mail byl změněn. Na původní adresu jsme poslali upozornění.</p>
      )}
      {open && (
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border-2 border-slate-200 dark:border-slate-700 space-y-3">
          {error && <p className="text-xs font-extrabold text-rose-600 dark:text-rose-300">{error}</p>}
          {step === 'form' ? (
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Kvůli bezpečnosti potvrď změnu heslem. Na novou adresu pošleme 6místný kód.
              </p>
              <input type="email" placeholder="Nová e-mailová adresa" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} className={input} />
              <input type="password" autoComplete="current-password" placeholder="Současné heslo" value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
              <button type="button" onClick={request} disabled={busy || !newEmail || !password} className="px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs border-b-4 border-emerald-700 cursor-pointer disabled:opacity-50">
                {busy ? 'Odesílám…' : 'Poslat kód na novou adresu'}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Zadej kód, který přišel na {newEmail.trim()}. Platí 10 minut.
              </p>
              <input inputMode="numeric" maxLength={6} placeholder="123456" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} className={input} />
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={confirm} disabled={busy || code.length !== 6} className="px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs border-b-4 border-emerald-700 cursor-pointer disabled:opacity-50">
                  {busy ? 'Ověřuji…' : 'Potvrdit nový e-mail'}
                </button>
                <button type="button" onClick={() => { setError(''); sendCode(newEmail.trim()).catch((err) => setError(err.message)); }} className="px-3 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-extrabold text-xs cursor-pointer">
                  Poslat kód znovu
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

