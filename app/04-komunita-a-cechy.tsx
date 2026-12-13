// ============================================================================
// KOMUNITA: ŽEBŘÍČEK, PŘÁTELÉ A VÝZVY
// ============================================================================
interface SocialStats {
  id: string;
  name: string;
  xp: number;
  streak: number;
  mastered: number;
  levels: number;
}
interface SocialChallenge {
  id: number;
  kind: 'xp' | 'test' | 'live';
  status: 'pending' | 'active' | 'done' | 'declined' | 'expired' | 'cancelled';
  iAmChallenger: boolean;
  opponent: { id: string; name: string };
  days: number;
  level: CefrLevel | '';
  /** jazyk výzvy (starší výzvy ho nemají – hrají se v aktuálním jazyce) */
  course?: string;
  seed: number;
  myScore: number | null;
  theirScore: number | null;
  mySubmitted: boolean;
  theirSubmitted: boolean;
  createdAt: string;
  endAt: string | null;
  winner: 'me' | 'them' | 'draw' | null;
  myTime?: number | null;
  theirTime?: number | null;
}
interface SocialOverview {
  me: SocialStats | null;
  friends: SocialStats[];
  incoming: { id: number; name: string }[];
  outgoing: { id: number; name: string }[];
  challenges: SocialChallenge[];
}
interface LeaderboardData {
  type: 'xp' | 'streak';
  top: { rank: number; name: string; value: number; isMe: boolean }[];
  players: number;
  me: { public: boolean; inTop: boolean; value: number };
}

const socialAttention = (s: SocialOverview | null) =>
  s
    ? s.incoming.length +
      s.challenges.filter(
        (c) => (c.status === 'pending' && !c.iAmChallenger) || (c.status === 'active' && c.kind !== 'xp' && !c.mySubmitted)
      ).length
    : 0;

const fmtServerDate = (d: string | null) => {
  if (!d) return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(d);
  return m ? `${parseInt(m[3], 10)}. ${parseInt(m[2], 10)}. v ${m[4]}:${m[5]}` : d;
};

function CompareBar({ label, mine, theirs, unit }: { label: string; mine: number; theirs: number; unit: string }) {
  const max = Math.max(mine, theirs, 1);
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[11px] font-extrabold text-slate-500 dark:text-slate-400">
        <span>{label}</span>
        <span>
          <span className="text-sky-600 dark:text-sky-300">{mine}</span> : <span className="text-orange-600 dark:text-orange-300">{theirs}</span> {unit}
        </span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div className="h-full bg-sky-500 rounded-full" style={{ width: `${(mine / max) * 100}%` }} />
      </div>
      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div className="h-full bg-orange-500 rounded-full" style={{ width: `${(theirs / max) * 100}%` }} />
      </div>
    </div>
  );
}

// --- CECHY (guilds.php): založení, žádosti, členové, pokladna a tabulka cechů ---
interface GuildMember { id: string; name: string; role: 'leader' | 'officer' | 'member'; xp: number; weekXp: number; joined: string; isMe: boolean }
interface GuildInfo {
  id: number;
  name: string;
  description: string;
  capacity: number;
  xpTotal: number;
  xpBank: number;
  weekXp: number;
  slotPrice: number | null;
  myRole: 'leader' | 'officer' | 'member';
  members: GuildMember[];
  requests: { id: number; name: string; date: string }[];
  log: { kind: string; detail: string; name: string | null; date: string }[];
  created: string;
}
interface GuildOverview { createCost: number; maxCapacity: number; guild: GuildInfo | null; myRequests: { guildId: number; name: string }[] }
interface GuildListItem { id: number; name: string; description: string; members: number; capacity: number; xpTotal: number }

const GUILD_ROLE_LABEL: Record<GuildMember['role'], string> = { leader: '👑 Zakladatel', officer: '🛡️ Zástupce', member: 'Člen' };
const GUILD_LOG_TEXT: Record<string, string> = {
  created: 'založil(a) cech',
  joined: 'vstoupil(a) do cechu',
  leave: 'odešel/odešla z cechu',
  kicked: 'byl(a) z cechu vyloučen(a)',
  deleted: 'už není členem (účet smazán)',
  promoted: 'je nově zástupce',
  demoted: 'už není zástupce',
  new_leader: 'teď cech vede',
  expanded: 'rozšířil(a) cech'
};

/** Level cechu: počítá se z celkového XP, které cech kdy nasbíral (útrata z pokladny ho nesnižuje) */
const GUILD_LEVEL_XP = [0, 1000, 3000, 7000, 15000, 30000, 50000, 80000, 120000, 200000];
const GUILD_LEVEL_TITLES = ['Nový cech', 'Parta', 'Družina', 'Spolek', 'Bratrstvo', 'Řád', 'Mistři', 'Akademie', 'Legenda', 'Nesmrtelní'];
function guildLevel(xp: number) {
  const level = GUILD_LEVEL_XP.filter((t) => xp >= t).length;
  const from = GUILD_LEVEL_XP[level - 1];
  const next = level < GUILD_LEVEL_XP.length ? GUILD_LEVEL_XP[level] : null;
  return { level, title: GUILD_LEVEL_TITLES[level - 1], next, ratio: next === null ? 1 : (xp - from) / (next - from) };
}
/** Týdenní cíl cechu: 300 XP na člena, nejméně 500 XP (zaokrouhleno na stovky) */
const guildWeeklyGoal = (members: number) => Math.max(500, Math.ceil((members * 300) / 100) * 100);

/** Barva odznaku podle levelu: 1–3 zelená, 4–6 modrá, 7–9 červená, 10 zlatá (kontrast textu aspoň 4,5 : 1) */
const guildLevelChip = (level: number) =>
  level >= 10 ? { background: '#FFC93C', color: '#5C3A00' } : { background: level >= 7 ? '#CC3B3B' : level >= 4 ? '#1A6FB8' : '#12583A', color: '#FFFFFF' };
function GuildLevelBadge({ xp }: { xp: number }) {
  const l = guildLevel(xp);
  return (
    <span title={`Level ${l.level} · ${l.title}`} className="inline-block px-2 py-0.5 rounded-full text-[10px] font-black whitespace-nowrap" style={guildLevelChip(l.level)}>
      Lv {l.level}
    </span>
  );
}

/** Barvy avatarů – všechny tmavé natolik, aby bílé písmeno mělo kontrast aspoň 4,5 : 1 */
const AVATAR_COLORS = ['#12583A', '#1A6FB8', '#5A3FD6', '#CC3B3B', '#9A6B00', '#166B44'];

function GuildPanel({ currentUser, onXpSpent }: { currentUser: UserAccount; onXpSpent: (xp: number) => void }) {
  const [ov, setOv] = useState<GuildOverview | null>(null);
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [q, setQ] = useState('');
  const [list, setList] = useState<GuildListItem[] | null>(null);
  const [period, setPeriod] = useState<'all' | 'week'>('all');
  const [board, setBoard] = useState<{ rank: number; name: string; value: number; members: number; isMine: boolean }[] | null>(null);
  const [editDesc, setEditDesc] = useState<string | null>(null);
  const isAdmin = currentUser.role === 'Admin';

  const load = () =>
    srmaApi<GuildOverview & { ok: boolean }>('guilds.php?action=overview')
      .then((d) => {
        setOv(d);
        setErr('');
      })
      .catch((e) => setErr(e instanceof Error ? e.message : 'Cechy se nepodařilo načíst.'));
  const search = (text = q) =>
    srmaApi<{ guilds: GuildListItem[] }>(`guilds.php?action=list&q=${encodeURIComponent(text.trim())}`)
      .then((d) => setList(d.guilds || []))
      .catch((e) => setMsg(e instanceof Error ? e.message : 'Hledání se nepovedlo.'));
  const loadBoard = (p: 'all' | 'week') =>
    srmaApi<{ top: { rank: number; name: string; value: number; members: number; isMine: boolean }[] }>(`guilds.php?action=leaderboard&period=${p}`)
      .then((d) => setBoard(d.top || []))
      .catch(() => setBoard([]));
  useEffect(() => {
    load();
    search('');
  }, []);
  useEffect(() => {
    loadBoard(period);
  }, [period]);

  const act = async (action: string, body: Record<string, unknown> = {}, okMsg = '', confirmText = ''): Promise<void> => {
    if (confirmText && !(await srmaConfirm(confirmText))) return;
    setBusy(true);
    setMsg('');
    try {
      const r = await srmaApi<any>(`guilds.php?action=${action}`, body);
      if (action === 'create' && r && typeof r.cost === 'number') onXpSpent(r.cost);
      setMsg(okMsg);
      await load();
      loadBoard(period);
      if (action !== 'expand' && action !== 'update') search();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Akce se nepovedla.');
    } finally {
      setBusy(false);
    }
  };

  const card = 'bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-5 space-y-3';
  const btn = 'px-3 py-2 rounded-2xl font-black text-xs border-b-4 cursor-pointer disabled:opacity-50';
  const btnGreen = `${btn} bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700`;
  const btnGrey = `${btn} bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-950`;
  const btnRed = `${btn} bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-900`;
  const input = 'w-full px-3 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 font-bold text-sm text-slate-800 dark:text-white focus:outline-none focus:border-emerald-500';

  const glassStat = (label: string, value: string) => (
    <div className="rounded-2xl sl-glass px-3 py-2.5 text-center">
      <div className="text-[10px] font-black uppercase tracking-wider opacity-85">{label}</div>
      <div className="font-black text-sm sm:text-base">{value}</div>
    </div>
  );

  const boardCard = (
    <div className={card}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-black text-slate-800 dark:text-white">🏰 Tabulka cechů</p>
        <div className="flex gap-1.5">
          {(['all', 'week'] as const).map((p) => (
            <button key={p} type="button" onClick={() => setPeriod(p)} className={period === p ? btnGreen : btnGrey}>
              {p === 'all' ? 'Celkově' : 'Tento týden'}
            </button>
          ))}
        </div>
      </div>
      {!board ? (
        <p className="text-xs font-bold text-slate-500">Načítám…</p>
      ) : board.length === 0 ? (
        <p className="text-sm font-bold text-slate-500">{period === 'week' ? 'Tento týden zatím žádný cech nezískal XP.' : 'Zatím tu není žádný cech. Založ první!'}</p>
      ) : (
        <ol className="space-y-1">
          {board.map((r) => (
            <li key={r.rank + r.name} className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-sm font-bold ${r.isMine ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200' : 'text-slate-700 dark:text-slate-200'}`}>
              <span className="min-w-0 flex items-center gap-2.5">
                <span className={`sl-medal ${r.rank === 1 ? 'bg-amber-400 text-amber-900' : r.rank === 2 ? 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-100' : r.rank === 3 ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'}`}>
                  {r.rank}
                </span>
                <span className="truncate">
                  {r.name} {period === 'all' && <GuildLevelBadge xp={r.value} />} <span className="text-xs text-slate-400">({r.members} čl.)</span>
                </span>
              </span>
              <span className="shrink-0 font-black">{r.value} XP</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );

  if (err) return <div className={card}><p className="text-sm font-bold text-rose-600">{err}</p></div>;
  if (!ov) return <div className={card}><p className="text-sm font-bold text-slate-500">Načítám cechy…</p></div>;

  const g = ov.guild;
  const note = (
    <>
      {msg && (
        <div className="px-4 py-3 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border-2 border-sky-200 dark:border-sky-800 text-sm font-bold text-sky-700 dark:text-sky-200">{msg}</div>
      )}
    </>
  );

  if (!g) {
    const pending = new Set(ov.myRequests.map((r) => r.guildId));
    const enoughXp = currentUser.xp >= ov.createCost;
    return (
      <div className="space-y-4">
        {note}
        <div className={card}>
          <p className="font-black text-slate-800 dark:text-white">🛡️ Co jsou cechy?</p>
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            Cech je parta hráčů, která sbírá XP dohromady. Všechno XP, které jako člen získáš, se připíše i cechu. Cechy spolu soutěží v tabulce celkově i každý týden. Za společné XP si cech kupuje další místa (začíná s 10, maximum je {ov.maxCapacity}). S nasbíraným XP cech postupuje po levelech 1–10 a získává nové tituly.
          </p>
        </div>
        <div className={card}>
          <p className="font-black text-slate-800 dark:text-white">Založit vlastní cech</p>
          <input className={input} maxLength={30} placeholder="Název cechu (3–30 znaků)" value={name} onChange={(e) => setName(e.target.value)} />
          <input className={input} maxLength={160} placeholder="Krátký popis (nepovinné)" value={desc} onChange={(e) => setDesc(e.target.value)} />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={busy || !enoughXp || name.trim().length < 3}
              onClick={() =>
                act('create', { name: name.trim(), description: desc.trim(), course: ACTIVE_COURSE }, 'Cech je založený! 🎉 Teď pozvi kamarády, ať si o vstup požádají.', `Založit cech „${name.trim()}“ za ${ov.createCost} XP?`)
              }
              className={btnGreen}
            >
              Založit za {ov.createCost} XP
            </button>
            {!enoughXp && <span className="text-xs font-bold text-slate-500">Máš {currentUser.xp} XP, potřebuješ {ov.createCost}.</span>}
          </div>
        </div>
        <div className={card}>
          <p className="font-black text-slate-800 dark:text-white">Přidat se k cechu</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              search();
            }}
            className="flex gap-2"
          >
            <input className={input} placeholder="Hledat podle názvu" value={q} onChange={(e) => setQ(e.target.value)} />
            <button type="submit" className={btnGrey}>Hledat</button>
          </form>
          {list && list.length === 0 && <p className="text-sm font-bold text-slate-500">Nic jsme nenašli.</p>}
          <ul className="space-y-2">
            {(list || []).map((x) => (
              <li key={x.id} className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800">
                <div className="min-w-0">
                  <div className="font-black text-slate-800 dark:text-white truncate">{x.name}</div>
                  {x.description && <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">{x.description}</div>}
                  <div className="text-[11px] font-bold text-slate-400">
                    {x.members}/{x.capacity} členů • Level {guildLevel(x.xpTotal).level} • {x.xpTotal} XP
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {pending.has(x.id) ? (
                    <button type="button" disabled={busy} onClick={() => act('cancel', { guildId: x.id }, 'Žádost zrušena.')} className={btnGrey}>
                      Zrušit žádost
                    </button>
                  ) : x.members >= x.capacity ? (
                    <span className="text-xs font-black text-slate-400">Plno</span>
                  ) : (
                    <button type="button" disabled={busy} onClick={() => act('request', { guildId: x.id }, 'Žádost odeslána. Až ji vedení cechu přijme, uvidíš tu svůj cech.')} className={btnGreen}>
                      Požádat o vstup
                    </button>
                  )}
                  {isAdmin && (
                    <button type="button" disabled={busy} onClick={() => act('admin_delete', { guildId: x.id }, 'Cech smazán.', `Smazat cech „${x.name}“ i se všemi členy? Nejde to vrátit.`)} className={btnRed}>
                      Smazat
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        {boardCard}
      </div>
    );
  }

  const staff = g.myRole !== 'member';
  const leader = g.myRole === 'leader';
  const others = g.members.filter((m) => !m.isMe).length;
  const gl = guildLevel(g.xpTotal);
  return (
    <div className="space-y-4">
      {note}
      <div className="sl-hero-violet rounded-3xl p-5 sm:p-6 text-white space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 flex items-start gap-3">
            <div className="w-14 h-14 rounded-2xl sl-glass flex items-center justify-center text-3xl shrink-0">🛡️</div>
            <div className="min-w-0">
            <h3 className="text-2xl font-black break-words leading-tight">{g.name}</h3>
            <p className="text-xs font-extrabold opacity-90">
              {g.members.length} / {g.capacity} členů · {GUILD_ROLE_LABEL[g.myRole]}
            </p>
            {editDesc === null ? (
              <p className="text-sm font-semibold opacity-90">
                {g.description || (staff ? 'Zatím bez popisu.' : '')}
                {staff && (
                  <button type="button" onClick={() => setEditDesc(g.description)} className="ml-2 text-xs font-black text-white underline cursor-pointer">
                    upravit
                  </button>
                )}
              </p>
            ) : (
              <div className="flex gap-2 mt-1">
                <input className={input} maxLength={160} value={editDesc} onChange={(e) => setEditDesc(e.target.value)} />
                <button type="button" disabled={busy} onClick={() => act('update', { description: editDesc }, 'Popis uložen.').then(() => setEditDesc(null))} className={btnGreen}>
                  Uložit
                </button>
              </div>
            )}
            </div>
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-xs font-black" style={guildLevelChip(gl.level)}>Level {gl.level}</span>
              <span className="font-black text-sm">{gl.title}</span>
            </span>
            <span className="text-xs font-black whitespace-nowrap opacity-90">
              {gl.next === null ? 'Nejvyšší level 🏆' : `Do levelu ${gl.level + 1}: ${gl.next - g.xpTotal} XP`}
            </span>
          </div>
          <div className="h-3 rounded-full sl-track overflow-hidden">
            <div className="h-3 rounded-full bg-amber-400 transition-all" style={{ width: `${Math.round(gl.ratio * 100)}%` }} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {glassStat('Celkem', `${g.xpTotal} XP`)}
          {glassStat('Týden', `${g.weekXp} XP`)}
          {glassStat('Pokladna', `${g.xpBank} XP`)}
        </div>
        {(() => {
          const goal = guildWeeklyGoal(g.members.length);
          const done = g.weekXp >= goal;
          return (
            <div className="space-y-1.5" aria-label="Týdenní cíl cechu">
              <div className="flex items-center justify-between gap-2">
                <span className="font-black text-sm">🎯 Týdenní cíl</span>
                <span className="text-xs font-black whitespace-nowrap opacity-90">
                  {Math.min(g.weekXp, goal)} / {goal} XP
                </span>
              </div>
              <div className="h-3 rounded-full sl-track overflow-hidden">
                <div className="h-3 rounded-full bg-emerald-300 transition-all" style={{ width: `${Math.min(100, Math.round((g.weekXp / goal) * 100))}%` }} />
              </div>
              <p className="text-xs font-extrabold opacity-90">
                {done
                  ? '🎉 Splněno! Skvělá týmová práce. Nový cíl začíná v pondělí.'
                  : `Ještě ${goal - g.weekXp} XP. Každá lekce kohokoli z cechu se počítá. Nový cíl začíná v pondělí.`}
              </p>
            </div>
          );
        })()}
        {staff && (
          <div className="space-y-1.5">
            {g.slotPrice === null ? (
              <span className="text-xs font-black opacity-90">Cech má maximum {ov.maxCapacity} míst.</span>
            ) : (
              <button
                type="button"
                disabled={busy || g.xpBank < g.slotPrice}
                onClick={() => act('expand', {}, `Cech má nově ${g.capacity + 1} míst.`, `Koupit další místo za ${g.slotPrice} XP z pokladny cechu?`)}
                className="w-full py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-black text-sm uppercase tracking-wide border-b-4 border-amber-600 cursor-pointer disabled:opacity-60"
              >
                Přidat místo · {g.slotPrice} XP
              </button>
            )}
            <span className="block text-[11px] font-bold opacity-85">Místa 11–20 po 100 XP, 21–30 po 200, 31–40 po 300, 41–50 po 400.</span>
          </div>
        )}
      </div>

      {staff && g.requests.length > 0 && (
        <div className={card}>
          <p className="font-black text-slate-800 dark:text-white">Žádosti o vstup ({g.requests.length})</p>
          <ul className="space-y-2">
            {g.requests.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-slate-700 dark:text-slate-200">{r.name}</span>
                <div className="flex gap-1.5">
                  <button type="button" disabled={busy} onClick={() => act('respond', { requestId: r.id, accept: true }, `${r.name} je v cechu.`)} className={btnGreen}>
                    Přijmout
                  </button>
                  <button type="button" disabled={busy} onClick={() => act('respond', { requestId: r.id, accept: false }, 'Žádost zamítnuta.')} className={btnGrey}>
                    Odmítnout
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={card}>
        <p className="font-black text-slate-800 dark:text-white">Členové</p>
        <ul className="space-y-1.5">
          {g.members.map((m) => (
            <li key={m.id} className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl ${m.isMe ? 'bg-emerald-50 dark:bg-emerald-950/40' : ''}`}>
              <div className="min-w-0 flex items-center gap-2.5">
                <span className="sl-avatar" style={{ background: AVATAR_COLORS[[...String(m.name)].reduce((h, c) => h + c.charCodeAt(0), 0) % AVATAR_COLORS.length] }}>
                  {(Array.from(String(m.name || '?'))[0] || '?').toUpperCase()}
                </span>
                <div className="min-w-0">
                <span className="font-black text-slate-800 dark:text-white">{m.name}</span>{' '}
                <span className="text-[11px] font-black text-slate-400">{GUILD_ROLE_LABEL[m.role]}</span>
                <div className="text-[11px] font-bold text-slate-400">
                  Přinesl(a) {m.xp} XP • tento týden {m.weekXp} XP
                </div>
                </div>
              </div>
              {!m.isMe && (
                <div className="flex flex-wrap gap-1.5">
                  {leader && m.role === 'member' && (
                    <button type="button" disabled={busy} onClick={() => act('set_role', { userId: m.id, role: 'officer' }, `${m.name} je zástupce.`)} className={btnGrey}>
                      Povýšit
                    </button>
                  )}
                  {leader && m.role === 'officer' && (
                    <button type="button" disabled={busy} onClick={() => act('set_role', { userId: m.id, role: 'member' }, `${m.name} už není zástupce.`)} className={btnGrey}>
                      Sesadit
                    </button>
                  )}
                  {leader && (
                    <button type="button" disabled={busy} onClick={() => act('transfer', { userId: m.id }, `Cech teď vede ${m.name}.`, `Předat vedení cechu hráči ${m.name}? Ty budeš zástupce.`)} className={btnGrey}>
                      Předat vedení
                    </button>
                  )}
                  {(leader || (g.myRole === 'officer' && m.role === 'member')) && m.role !== 'leader' && (
                    <button type="button" disabled={busy} onClick={() => act('kick', { userId: m.id }, `${m.name} už není v cechu.`, `Vyloučit hráče ${m.name} z cechu?`)} className={btnRed}>
                      Vyloučit
                    </button>
                  )}
                </div>
              )}
            </li>
          ))}
        </ul>
        <button
          type="button"
          disabled={busy}
          onClick={() =>
            act(
              'leave',
              {},
              'Odešel/odešla jsi z cechu.',
              others === 0
                ? 'Jsi poslední člen. Odchodem se cech zruší i se všemi body. Opravdu odejít?'
                : leader
                ? 'Odejít z cechu? Vedení automaticky převezme zástupce nebo nejdéle působící člen. Body, které jsi přinesl(a), zůstanou cechu.'
                : 'Odejít z cechu? Body, které jsi přinesl(a), zůstanou cechu.'
            )
          }
          className={btnRed}
        >
          Odejít z cechu
        </button>
      </div>

      {g.log.length > 0 && (
        <div className={card}>
          <p className="font-black text-slate-800 dark:text-white">Co se v cechu dělo</p>
          <ul className="space-y-1">
            {g.log.map((l, i) => (
              <li key={i} className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span className="text-slate-400">{l.date}</span> • {l.name || 'Hráč'} {GUILD_LOG_TEXT[l.kind] || l.kind}
                {l.detail && l.kind === 'expanded' ? ` (${l.detail})` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}

      {boardCard}
    </div>
  );
}

/** Týdenní liga (league.php): skupina do 20 hráčů, nejlepších 5 postoupí, posledních 5 sestoupí */
function LeagueCard() {
  const [d, setD] = useState<{ joined: boolean; tier?: number; name?: string; up?: number; down?: number; members?: { name: string | null; xp: number; me: boolean }[] } | null>(null);
  useEffect(() => {
    srmaApi<typeof d>('league.php?action=mine').then(setD).catch(() => setD(null));
  }, []);
  if (!d) return null;
  const medal = ['🥉', '🥈', '🥇', '💎'];
  const left = (() => {
    const day = new Date().getDay(); // 0 = neděle
    const n = day === 0 ? 0 : 7 - day;
    return n === 0 ? 'liga končí dnes o půlnoci' : n === 1 ? 'liga končí zítra' : `do konce ligy ${n < 5 ? 'zbývají' : 'zbývá'} ${n} ${dnu(n)}`;
  })();
  return (
    <div data-league="" className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 p-5 space-y-3">
      {!d.joined ? (
        <>
          <p className="font-black text-slate-800 dark:text-white">🏆 Týdenní liga</p>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Získej tento týden první XP a zařadíme tě do skupiny s podobně aktivními hráči. Nejlepších 5 na konci týdne postoupí do vyšší ligy.</p>
        </>
      ) : (
        <>
          <div className="flex items-center justify-between gap-2">
            <p className="font-black text-slate-800 dark:text-white">{medal[d.tier || 0]} {d.name} liga</p>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{left}</span>
          </div>
          <ol className="space-y-1">
            {(d.members || []).map((m, i) => {
              const zone = d.up && i < d.up ? 'up' : d.down && i >= (d.members || []).length - d.down ? 'down' : '';
              return (
                <li key={i} className={`flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl text-sm font-bold ${m.me ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200' : 'text-slate-700 dark:text-slate-200'}`}>
                  <span>
                    <span className="inline-block w-6 text-slate-400">{i + 1}.</span>
                    {m.name || 'Anonymní hráč'}
                    {zone === 'up' && <span className="ml-1 text-emerald-600" title="Postupová pozice">▲</span>}
                    {zone === 'down' && <span className="ml-1 text-rose-500" title="Sestupová pozice">▼</span>}
                  </span>
                  <span className="font-black">{m.xp} XP</span>
                </li>
              );
            })}
          </ol>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {d.up ? `Nejlepších ${d.up} postoupí výš. ` : 'Jsi v nejvyšší lize! '}
            {d.down ? `Posledních ${d.down} sestoupí. ` : ''}Jména vidíš jen u hráčů s veřejným profilem v žebříčku.
          </p>
        </>
      )}
    </div>
  );
}

/** Karta „Pozvi kamaráda“ na hlavní stránce (Komunita má stejnou funkci v záložce Přátelé) */
function InviteFriendCard() {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const share = async () => {
    setBusy(true);
    setNote('');
    try {
      const c = code || (await srmaApi<{ ok: boolean; code: string }>('social.php?action=invite_get')).code;
      setCode(c);
      if (await shareInviteLink(c)) setNote('Odkaz je zkopírovaný – pošli ho kamarádovi.');
    } catch (e) {
      setNote(e instanceof Error ? e.message : 'Pozvánku se nepodařilo vytvořit.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <div data-invite-card="" className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
      <p className="font-black text-slate-800 dark:text-white">💌 Pozvi kamaráda</p>
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Když se přes tvůj odkaz zaregistruje, oba dostanete ochranu série a budete v přátelích.</p>
      <button type="button" disabled={busy} onClick={share} className="w-full px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white text-sm font-black border-b-4 border-emerald-700 cursor-pointer">
        Poslat pozvánku
      </button>
      {note && <p role="status" className="text-xs font-bold text-slate-500 dark:text-slate-400">{note}</p>}
    </div>
  );
}

function CommunityView({
  currentUser,
  social,
  socialError,
  onReload,
  onPublicChanged,
  onStartChallengeTest,
  onOpenLive,
  onXpSpent,
  onKidGuest
}: {
  currentUser: UserAccount;
  social: SocialOverview | null;
  socialError: string;
  onReload: () => void;
  onPublicChanged: (pub: boolean) => void;
  onStartChallengeTest: (c: SocialChallenge) => void;
  onOpenLive: (id: number, course: string) => void;
  onXpSpent: (xp: number) => void;
  onKidGuest: (g: { code: string; topicId: string | null }) => void;
}) {
  const isGuest = currentUser.role === 'Host';
  const [tab, setTab] = useState<'zebricek' | 'pratele' | 'vyzvy' | 'cech' | 'trida'>('zebricek');
  const [boardType, setBoardType] = useState<'xp' | 'streak'>('xp');
  const [boardCourse, setBoardCourse] = useState<string>('all');
  const [board, setBoard] = useState<LeaderboardData | null>(null);
  const [boardError, setBoardError] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [friendName, setFriendName] = useState('');
  const [chFriend, setChFriend] = useState('');
  const [chKind, setChKind] = useState<'xp' | 'test' | 'live'>('xp');
  const [chCourse, setChCourse] = useState<string>(ACTIVE_COURSE);
  const [quizCode, setQuizCode] = useState('');
  const [chDays, setChDays] = useState(7);
  const [chLevel, setChLevel] = useState<CefrLevel>('A1');
  const [invite, setInvite] = useState<{ code: string; uses: number } | null>(null);
  const [copied, setCopied] = useState(false);
  const getInvite = () => {
    setBusy(true);
    setMsg('');
    srmaApi<{ ok: boolean; code: string; uses: number }>('social.php?action=invite_get')
      .then((r) => setInvite({ code: r.code, uses: r.uses }))
      .catch((e) => setMsg(e instanceof Error ? e.message : 'Pozvánku se nepodařilo vytvořit.'))
      .finally(() => setBusy(false));
  };
  const shareInvite = async () => {
    if (!invite) return;
    if (await shareInviteLink(invite.code)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const loadBoard = (type: 'xp' | 'streak', course: string = boardCourse) => {
    setBoardError('');
    srmaApi<LeaderboardData & { ok: boolean }>(`social.php?action=leaderboard&type=${type}&course=${course}`)
      .then((d) => setBoard(d))
      .catch((e) => setBoardError(e instanceof Error ? e.message : 'Žebříček se nepodařilo načíst.'));
  };
  useEffect(() => {
    if (!isGuest) loadBoard(boardType, boardCourse);
  }, [boardType, boardCourse, isGuest]);

  const act = async (action: string, body: Record<string, unknown>, okMsg = '') => {
    setBusy(true);
    setMsg('');
    try {
      const r = await srmaApi<any>(`social.php?action=${action}`, body);
      setMsg(r && r.accepted ? 'Kamarád ti už žádost poslal – teď jste přátelé! 🎉' : okMsg);
      onReload();
      return true;
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Akce se nepovedla.');
      return false;
    } finally {
      setBusy(false);
    }
  };

  const togglePublic = async () => {
    const next = !(board ? board.me.public : currentUser.leaderboardPublic);
    setBusy(true);
    try {
      await srmaApi('social.php?action=set_public', { public: next });
      onPublicChanged(next);
      loadBoard(boardType);
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Nastavení se nepodařilo uložit.');
    } finally {
      setBusy(false);
    }
  };

  if (isGuest) {
    return (
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 p-6 text-center space-y-2">
        <div className="text-4xl">🏆</div>
        <h2 className="text-xl font-black text-slate-800 dark:text-white">Žebříček, přátelé a výzvy</h2>
        <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
          Pro žebříček, přidávání přátel a výzvy se prosím zaregistruj. Tvůj postup se tak bude i ukládat.
        </p>
      </div>
    );
  }

  const isPublic = board ? board.me.public : Boolean(currentUser.leaderboardPublic);
  const unitOf = (n: number) => (boardType === 'xp' ? 'XP' : dnu(n));
  const me = social?.me;
  const friends = social?.friends || [];
  const challenges = social?.challenges || [];
  const incomingCh = challenges.filter((c) => c.status === 'pending' && !c.iAmChallenger);
  const outgoingCh = challenges.filter((c) => c.status === 'pending' && c.iAmChallenger);
  const activeCh = challenges.filter((c) => c.status === 'active');
  const doneCh = challenges.filter((c) => c.status === 'done' || c.status === 'declined' || c.status === 'expired');
  const friendBadge = social ? social.incoming.length : 0;
  const chBadge = incomingCh.length + activeCh.filter((c) => c.kind !== 'xp' && !c.mySubmitted).length;

  const card = 'bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 p-5 space-y-3';
  const btn = 'px-4 py-2 rounded-2xl font-black text-xs border-b-4 cursor-pointer disabled:opacity-50';
  const btnGreen = `${btn} bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700`;
  const btnGrey = `${btn} bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-950`;
  const chFlag = (c: SocialChallenge) => (c.course && COURSES[c.course] ? COURSES[c.course].flag + ' ' : '');
  const chLabel = (c: SocialChallenge) =>
    c.kind === 'xp'
      ? `⚡ Souboj o XP (${c.days} ${dnu(c.days)})`
      : c.kind === 'live'
      ? `🔴 Živý souboj ${chFlag(c)}${c.level}`
      : `📝 Test slovíček ${chFlag(c)}${c.level}`;
  const chLevels: CefrLevel[] = chCourse === ACTIVE_COURSE ? cefrOrder() : ['A1', 'A2', 'B1', 'B2', 'C1'];

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <h2 className="text-3xl font-black text-slate-800 dark:text-white">Komunita 🏆</h2>
        <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Žebříček hráčů, přátelé, vzájemné výzvy, cechy a školní třídy.</p>
      </div>

      <div className="sl-seg grid grid-cols-3 sm:grid-cols-5 gap-1">
        {(
          [
            ['zebricek', '🏆 Žebříček', 0],
            ['pratele', '👥 Přátelé', friendBadge],
            ['vyzvy', '⚔️ Výzvy', chBadge],
            ['cech', '🛡️ Cech', 0],
            ['trida', '🏫 Třída', 0]
          ] as [typeof tab, string, number][]
        ).map(([id, label, badge]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setTab(id);
              setMsg('');
            }}
            className={`px-3 py-2.5 rounded-2xl font-black text-sm cursor-pointer transition-colors ${
              tab === id
                ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-white shadow-sm'
                : 'bg-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            {label}
            {badge > 0 && <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px]">{badge}</span>}
          </button>
        ))}
      </div>

      {msg && (
        <div className="px-4 py-3 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border-2 border-sky-200 dark:border-sky-800 text-sm font-bold text-sky-700 dark:text-sky-200">
          {msg}
        </div>
      )}
      {socialError && tab !== 'zebricek' && (
        <div className="px-4 py-3 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border-2 border-rose-200 dark:border-rose-800 text-sm font-bold text-rose-700 dark:text-rose-200">
          {socialError}
        </div>
      )}

      {tab === 'zebricek' && (
        <>
          {!isGuest && <LeagueCard />}
          <div className={card}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-black text-slate-800 dark:text-white">Chci být ve veřejném žebříčku</p>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Ostatní přihlášení uživatelé pak uvidí tvou přezdívku, XP a sérii dní. Žebříček vidíš i bez toho. Vypnout to můžeš kdykoli.
                </p>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={togglePublic}
                role="switch"
                aria-checked={isPublic}
                aria-label="Zobrazovat mě ve veřejném žebříčku"
                className={`shrink-0 w-14 h-8 rounded-full p-1 transition-colors cursor-pointer ${isPublic ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
              >
                <span className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${isPublic ? 'translate-x-6' : ''}`} />
              </button>
            </div>
          </div>

          <div className={card}>
            <div className="flex flex-wrap gap-2">
              {[['all', '🏆 Celkově'], ...Object.values(COURSES).filter((c) => !PREVIEW_COURSES.includes(c.id)).map((c) => [c.id, `${c.flag} ${c.name}`])].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBoardCourse(id)}
                  className={`px-3.5 py-2 rounded-xl font-black text-xs cursor-pointer ${
                    boardCourse === id ? 'bg-emerald-500 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              {(
                [
                  ['xp', '⚡ XP'],
                  ['streak', boardCourse === 'all' ? '🔥 Série (součet jazyků)' : '🔥 Série dní']
                ] as ['xp' | 'streak', string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBoardType(id)}
                  className={`px-3.5 py-2 rounded-xl font-black text-xs cursor-pointer ${
                    boardType === id ? 'bg-slate-800 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {boardError && <p className="text-sm font-bold text-rose-600">{boardError}</p>}
            {!board && !boardError && <p className="text-sm font-bold text-slate-400">Načítám žebříček…</p>}
            {board && board.top.length === 0 && (
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Zatím se do žebříčku nikdo nepřihlásil. Buď první! 🚀</p>
            )}
            {board && board.top.length > 0 && (
              <ol className="divide-y-2 divide-slate-100 dark:divide-slate-800">
                {board.top.map((r, i) => (
                  <li
                    key={`${r.rank}-${r.name}-${i}`}
                    className={`flex items-center gap-3 py-2 px-2 rounded-xl ${r.isMe ? 'bg-emerald-50 dark:bg-emerald-950/60' : ''}`}
                  >
                    <span className="w-9 text-center font-black text-slate-500 dark:text-slate-400">
                      {r.rank === 1 ? '🥇' : r.rank === 2 ? '🥈' : r.rank === 3 ? '🥉' : `${r.rank}.`}
                    </span>
                    <span className="flex-1 min-w-0 truncate font-extrabold text-slate-800 dark:text-white">
                      {r.name}
                      {r.isMe && <span className="ml-1.5 text-xs text-emerald-600 dark:text-emerald-300">(ty)</span>}
                    </span>
                    <span className="font-black text-sm text-sky-600 dark:text-sky-300 whitespace-nowrap">
                      {r.value} {unitOf(r.value)}
                    </span>
                  </li>
                ))}
              </ol>
            )}
            {board && (
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 pt-1">
                {!board.me.public
                  ? `Nejsi v žebříčku. Tvoje hodnota: ${board.me.value} ${unitOf(board.me.value)}.`
                  : board.me.inTop
                  ? 'Jsi mezi nejlepšími 100! 🎉'
                  : `Zatím nejsi v top 100 (tvoje hodnota: ${board.me.value} ${unitOf(board.me.value)}). Pořadí mimo top 100 se nezobrazuje.`}
                {' '}Zobrazuje se nejlepších 100 hráčů. Série dní se počítá, když se učíš alespoň jednu lekci denně.
              </p>
            )}
          </div>
        </>
      )}

      {tab === 'pratele' && (
        <>
          <div className={card}>
            <p className="font-black text-slate-800 dark:text-white">💌 Pozvat kamaráda</p>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Pošli kamarádům svůj odkaz. Kdo se přes něj zaregistruje, bude s tebou automaticky v přátelích a oba dostanete ochranu série (u prvních 10 kamarádů).
            </p>
            {!invite ? (
              <button type="button" disabled={busy} onClick={getInvite} className={btnGreen}>
                Vytvořit pozvánku
              </button>
            ) : (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <input
                    readOnly
                    value={inviteLink(invite.code)}
                    onFocus={(e) => e.target.select()}
                    className="flex-1 min-w-0 px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
                  />
                  <button type="button" onClick={shareInvite} className={btnGreen}>
                    {copied ? 'Zkopírováno ✓' : 'Sdílet'}
                  </button>
                </div>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Přes tvou pozvánku se zatím zaregistrovalo: {invite.uses}
                </p>
              </div>
            )}
          </div>

          <div className={card}>
            <p className="font-black text-slate-800 dark:text-white">Přidat kamaráda</p>
            <form
              className="flex gap-2"
              onSubmit={async (e) => {
                e.preventDefault();
                if (await act('friend_request', { username: friendName.trim() }, 'Žádost odeslána. Jakmile ji kamarád potvrdí, uvidíte se navzájem v přátelích.'))
                  setFriendName('');
              }}
            >
              <input
                value={friendName}
                onChange={(e) => setFriendName(e.target.value)}
                maxLength={60}
                placeholder="Přezdívka kamaráda"
                className="flex-1 min-w-0 px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-white"
              />
              <button type="submit" disabled={busy || !friendName.trim()} className={btnGreen}>
                Poslat žádost
              </button>
            </form>
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Přátelé navzájem vidí XP, sérii dní, počet ovládnutých slovíček a dokončených lekcí.
            </p>
          </div>

          {social && social.incoming.length > 0 && (
            <div className={card}>
              <p className="font-black text-slate-800 dark:text-white">Žádosti o přátelství</p>
              {social.incoming.map((r) => (
                <div key={r.id} className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-slate-700 dark:text-slate-200 truncate">{r.name}</span>
                  <div className="flex gap-2 shrink-0">
                    <button type="button" disabled={busy} onClick={() => act('friend_respond', { id: r.id, accept: true }, 'Teď jste přátelé! 🎉')} className={btnGreen}>
                      Přijmout
                    </button>
                    <button type="button" disabled={busy} onClick={() => act('friend_respond', { id: r.id, accept: false })} className={btnGrey}>
                      Odmítnout
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {social && social.outgoing.length > 0 && (
            <div className={card}>
              <p className="font-black text-slate-800 dark:text-white">Čeká na potvrzení</p>
              {social.outgoing.map((r) => (
                <div key={r.id} className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-slate-700 dark:text-slate-200 truncate">{r.name}</span>
                  <button type="button" disabled={busy} onClick={() => act('friend_cancel', { id: r.id })} className={btnGrey}>
                    Zrušit
                  </button>
                </div>
              ))}
            </div>
          )}

          {!social && !socialError && <p className="text-sm font-bold text-slate-400">Načítám…</p>}
          {social && friends.length === 0 && (
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 px-1">Zatím nemáš žádné přátele. Přidej si někoho podle přezdívky. 👋</p>
          )}
          {me &&
            friends.map((f) => (
              <div key={f.id} className={card}>
                <div className="flex items-center justify-between gap-2">
                  <p className="font-black text-slate-800 dark:text-white truncate">
                    <span className="text-sky-600 dark:text-sky-300">Ty</span> vs <span className="text-orange-600 dark:text-orange-300">{f.name}</span>
                  </p>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setChFriend(f.id);
                        setTab('vyzvy');
                        setMsg('');
                      }}
                      className={btnGreen}
                    >
                      ⚔️ Vyzvat
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={async () => {
                        if (await srmaConfirm(`Odebrat ${f.name} z přátel? Rozběhnuté výzvy mezi vámi se zruší.`)) act('friend_remove', { userId: f.id });
                      }}
                      className={btnGrey}
                    >
                      Odebrat
                    </button>
                  </div>
                </div>
                <CompareBar label="XP celkem" mine={me.xp} theirs={f.xp} unit="XP" />
                <CompareBar label="Série dní" mine={me.streak} theirs={f.streak} unit={dnu(f.streak)} />
                <CompareBar label="Ovládnutá slovíčka" mine={me.mastered} theirs={f.mastered} unit="" />
                <CompareBar label="Dokončené lekce" mine={me.levels} theirs={f.levels} unit="" />
              </div>
            ))}
        </>
      )}

      {tab === 'cech' && <GuildPanel currentUser={currentUser} onXpSpent={onXpSpent} />}
      {tab === 'trida' && (
        <>
          <QuizCodeCard onJoin={(c) => resolveJoinCode(c, setQuizCode, onKidGuest, !isGuest)} />
          <ClassPanel currentUser={currentUser} />
        </>
      )}
      {quizCode && <QuizPlayModal code={quizCode} currentUser={currentUser} onClose={() => setQuizCode('')} />}

      {tab === 'vyzvy' && (
        <>
          <div className={card}>
            <p className="font-black text-slate-800 dark:text-white">Nová výzva</p>
            {friends.length === 0 ? (
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Vyzvat můžeš jen kamaráda. Nejdřív si nějakého přidej v záložce Přátelé.</p>
            ) : (
              <div className="space-y-3">
                <select
                  value={chFriend}
                  onChange={(e) => setChFriend(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-bold text-slate-800 dark:text-white"
                >
                  <option value="">Vyber kamaráda…</option>
                  {friends.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      ['xp', '⚡ Souboj o XP', 'Kdo za vybranou dobu nasbírá víc XP.'],
                      ['test', '📝 Test slovíček', 'Oba dostanete stejných 10 slovíček, každý si je zahraje, kdy chce (3 dny). Vyhrává, kdo má víc správně.'],
                      ['live', '🔴 Živý souboj', 'Hrajete hned a současně, stejných 10 slovíček. Vyhrává méně chyb, při shodě rychlejší.']
                    ] as ['xp' | 'test' | 'live', string, string][]
                  ).map(([id, label, desc]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setChKind(id)}
                      className={`text-left p-3 rounded-2xl border-2 cursor-pointer ${
                        chKind === id ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/60' : 'border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <span className="block font-black text-sm text-slate-800 dark:text-white">{label}</span>
                      <span className="block text-xs font-bold text-slate-500 dark:text-slate-400">{desc}</span>
                    </button>
                  ))}
                </div>
                {chKind !== 'xp' && (
                  <div className="flex gap-2 flex-wrap" role="group" aria-label="Jazyk výzvy">
                    {Object.keys(COURSES)
                      .filter((id) => courseVisible(id, currentUser))
                      .map((id) => (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={chCourse === id}
                          onClick={() => setChCourse(id)}
                          className={`px-3.5 py-2 rounded-xl font-black text-xs cursor-pointer border-2 ${
                            chCourse === id
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {COURSES[id].flag} {COURSES[id].name}
                        </button>
                      ))}
                  </div>
                )}
                <div className="flex gap-2 flex-wrap">
                  {chKind === 'xp'
                    ? [3, 7].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setChDays(d)}
                          className={`px-3.5 py-2 rounded-xl font-black text-xs cursor-pointer ${
                            chDays === d ? 'bg-slate-800 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {d === 3 ? '3 dny' : `${d} dní`}
                        </button>
                      ))
                    : chLevels.map((l) => (
                        <button
                          key={l}
                          type="button"
                          onClick={() => setChLevel(l)}
                          className={`px-3.5 py-2 rounded-xl font-black text-xs cursor-pointer ${
                            chLevel === l ? 'bg-slate-800 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {l}
                        </button>
                      ))}
                </div>
                <button
                  type="button"
                  disabled={busy || !chFriend}
                  onClick={async () => {
                    const level = chLevels.includes(chLevel) ? chLevel : chLevels[0] || 'A1';
                    if (chKind === 'live') {
                      setBusy(true);
                      setMsg('');
                      try {
                        const r = await srmaApi<{ ok: boolean; id: number }>('social.php?action=challenge_create', {
                          friendId: chFriend,
                          kind: 'live',
                          level,
                          course: chCourse
                        });
                        setChFriend('');
                        onReload();
                        onOpenLive(r.id, chCourse);
                      } catch (e) {
                        setMsg(e instanceof Error ? e.message : 'Souboj se nepodařilo vytvořit.');
                      } finally {
                        setBusy(false);
                      }
                      return;
                    }
                    if (
                      await act(
                        'challenge_create',
                        { friendId: chFriend, kind: chKind, days: chDays, level, course: chCourse },
                        'Výzva odeslána. Kamarád ji má 3 dny na přijetí.'
                      )
                    )
                      setChFriend('');
                  }}
                  className={`${btnGreen} w-full py-3 text-sm`}
                >
                  Vyzvat
                </button>
              </div>
            )}
          </div>

          {incomingCh.length > 0 && (
            <div className={card}>
              <p className="font-black text-slate-800 dark:text-white">Vyzvali tě</p>
              {incomingCh.map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-extrabold text-sm text-slate-700 dark:text-slate-200">
                    {c.opponent.name}: {chLabel(c)}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={async () => {
                        if ((await act('challenge_respond', { id: c.id, accept: true }, 'Výzva přijata, hodně štěstí! 💪')) && c.kind === 'live')
                          onOpenLive(c.id, c.course || ACTIVE_COURSE);
                      }}
                      className={btnGreen}
                    >
                      Přijmout
                    </button>
                    <button type="button" disabled={busy} onClick={() => act('challenge_respond', { id: c.id, accept: false })} className={btnGrey}>
                      Odmítnout
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeCh.length > 0 && (
            <div className={card}>
              <p className="font-black text-slate-800 dark:text-white">Probíhající výzvy</p>
              {activeCh.map((c) => (
                <div key={c.id} className="space-y-2 pb-3 border-b-2 border-slate-100 dark:border-slate-800 last:border-0 last:pb-0">
                  <p className="font-extrabold text-sm text-slate-700 dark:text-slate-200">
                    {chLabel(c)} s {c.opponent.name} <span className="text-xs text-slate-400">• do {fmtServerDate(c.endAt)}</span>
                  </p>
                  {c.kind === 'xp' ? (
                    <CompareBar label="Získané XP od začátku výzvy" mine={c.myScore || 0} theirs={c.theirScore || 0} unit="XP" />
                  ) : c.kind === 'live' ? (
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {c.mySubmitted ? `Dohráno, čeká se na ${c.opponent.name}.` : 'Souboj běží nebo čeká na oba hráče.'}
                      </span>
                      <button type="button" onClick={() => onOpenLive(c.id, c.course || ACTIVE_COURSE)} className={btnGreen}>
                        Vstoupit do souboje
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {c.mySubmitted ? `Tvůj výsledek: ${c.myScore}/10.` : 'Test jsi ještě nedělal(a).'}{' '}
                        {c.course && c.course !== ACTIVE_COURSE && !c.mySubmitted ? `Hraje se v jazyce ${COURSES[c.course]?.name || c.course}. ` : ''}
                        {c.theirSubmitted ? `${c.opponent.name} už test dokončil(a).` : `${c.opponent.name} ještě test nedělal(a).`}
                      </span>
                      {!c.mySubmitted && (
                        <button type="button" onClick={() => onStartChallengeTest(c)} className={btnGreen}>
                          Spustit test
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {outgoingCh.length > 0 && (
            <div className={card}>
              <p className="font-black text-slate-800 dark:text-white">Čeká na přijetí</p>
              {outgoingCh.map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-2">
                  <span className="font-extrabold text-sm text-slate-700 dark:text-slate-200">
                    {c.opponent.name}: {chLabel(c)}
                  </span>
                  <div className="flex gap-2">
                    {c.kind === 'live' && (
                      <button type="button" onClick={() => onOpenLive(c.id, c.course || ACTIVE_COURSE)} className={btnGreen}>
                        Čekárna
                      </button>
                    )}
                    <button type="button" disabled={busy} onClick={() => act('challenge_cancel', { id: c.id })} className={btnGrey}>
                      Zrušit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {doneCh.length > 0 && (
            <div className={card}>
              <p className="font-black text-slate-800 dark:text-white">Ukončené výzvy</p>
              {doneCh.map((c) => (
                <div key={c.id} className="flex items-center justify-between gap-2 text-sm">
                  <span className="font-extrabold text-slate-700 dark:text-slate-200 min-w-0 truncate">
                    {chLabel(c)} s {c.opponent.name}
                  </span>
                  <span className="font-black whitespace-nowrap text-slate-600 dark:text-slate-300">
                    {c.status === 'declined'
                      ? 'odmítnuto'
                      : c.status === 'expired'
                      ? 'nepřijato včas'
                      : `${c.myScore ?? '–'} : ${c.theirScore ?? '–'} ${c.winner === 'me' ? '🏆 výhra' : c.winner === 'them' ? 'prohra' : 'remíza'}`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}


// ============================================================================
// ŽIVÝ SOUBOJ 1 NA 1: oba hrají současně stejných 10 slovíček; vyhrává méně chyb, při shodě rychlejší
// ============================================================================
interface LiveSide {
  ans: number;
  ok: number;
  done: boolean;
}
interface LiveState {
  challenge: SocialChallenge;
  startsIn: number | null;
  endsIn: number | null;
  me: LiveSide;
  them: LiveSide & { name: string; online: boolean };
}

const fmtDuelTime = (ms: number | null | undefined) => {
  if (ms == null) return '–';
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const chyb = (n: number) => (n === 1 ? 'chyba' : n >= 2 && n <= 4 ? 'chyby' : 'chyb');

function DuelBar({ label, ans, ok, online, highlight }: { label: string; ans: number; ok: number; online?: boolean; highlight?: boolean }) {
  const err = ans - ok;
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2 text-xs font-black">
        <span className={highlight ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-600 dark:text-slate-300'}>
          {online !== undefined && (
            <span className={`inline-block w-2 h-2 rounded-full mr-1.5 align-middle ${online ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`} aria-hidden="true" />
          )}
          {label}
        </span>
        <span className="text-slate-500 dark:text-slate-400">
          {ans}/10 · <span className={err > 0 ? 'text-rose-600 dark:text-rose-300' : ''}>{err} {chyb(err)}</span>
        </span>
      </div>
      <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <div className={`h-2.5 rounded-full transition-all ${highlight ? 'bg-emerald-500' : 'bg-sky-500'}`} style={{ width: `${ans * 10}%` }} />
      </div>
    </div>
  );
}

function LiveDuelModal({
  challengeId,
  vocabList,
  onClose,
  onFinished
}: {
  challengeId: number;
  vocabList: VocabWord[];
  onClose: () => void;
  onFinished: (results: { id: number; ok: boolean }[]) => void;
}) {
  const [st, setSt] = useState<LiveState | null>(null);
  const [err, setErr] = useState('');
  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [results, setResults] = useState<{ id: number; ok: boolean }[]>([]);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const startedAt = React.useRef<number>(0);
  const applied = React.useRef(false);
  const sentDone = React.useRef(false);
  const c = st?.challenge;
  const questions = React.useMemo<VocabQuestion[]>(
    () => (c ? buildVocabQuestions(vocabList, (c.level || 'A1') as CefrLevel, 10, undefined, seededRandom(c.seed)) : []),
    [c?.seed, c?.level, vocabList]
  );

  const load = () =>
    srmaApi<LiveState & { ok: boolean }>(`social.php?action=live_state&id=${challengeId}`)
      .then((r) => {
        setSt(r);
        setErr('');
      })
      .catch((e) => setErr(e instanceof Error ? e.message : 'Spojení se serverem se nepodařilo.'));

  const finished = c?.status === 'done';
  useEffect(() => {
    load();
    if (finished) return;
    const t = window.setInterval(load, 1500);
    return () => window.clearInterval(t);
  }, [challengeId, finished]);

  const playing = Boolean(c && c.kind === 'live' && c.status === 'active' && st && st.startsIn !== null && st.startsIn <= 0 && !st.me.done);
  useEffect(() => {
    if (playing && !startedAt.current) startedAt.current = Date.now() + Math.min(0, (st?.startsIn || 0) * 1000);
  }, [playing]);

  const send = (ans: number, ok: number, done: boolean) => {
    if (done) sentDone.current = true;
    return srmaApi('social.php?action=live_progress', {
      id: challengeId,
      ans,
      ok,
      done,
      timeMs: startedAt.current ? Date.now() - startedAt.current : 600000
    })
      .then(load)
      .catch(() => setNote('Výsledek se nepodařilo odeslat, zkouším to znovu…'));
  };

  const q = questions[idx];
  const choose = (opt: string) => {
    if (chosen || !q || !playing) return;
    setChosen(opt);
    const next = [...results, { id: q.word.id, ok: opt === q.correct }];
    setResults(next);
    const okCount = next.filter((r) => r.ok).length;
    const last = next.length >= questions.length;
    send(next.length, okCount, last);
    window.setTimeout(() => {
      setChosen(null);
      if (!last) setIdx((i) => i + 1);
    }, 900);
  };

  // po skončení připíšeme slovíčka do Umím / Procvičuji (jen jednou)
  useEffect(() => {
    if (finished && results.length > 0 && !applied.current) {
      applied.current = true;
      onFinished(results);
    }
  }, [finished]);

  const leave = async () => {
    if (playing && results.length < questions.length) {
      if (!(await srmaConfirm('Opustit souboj? Nezodpovězené otázky se počítají jako chyby.'))) return;
      if (!sentDone.current) await send(results.length, results.filter((r) => r.ok).length, true);
    }
    onClose();
  };

  const cancelInvite = async () => {
    setBusy(true);
    try {
      await srmaApi('social.php?action=challenge_cancel', { id: challengeId });
    } catch {
      // nic
    }
    setBusy(false);
    onClose();
  };

  const sendAsTest = async () => {
    if (!c) return;
    setBusy(true);
    try {
      await srmaApi('social.php?action=challenge_create', {
        friendId: c.opponent.id,
        kind: 'test',
        level: c.level || 'A1',
        course: c.course || ACTIVE_COURSE
      });
      setNote(`Výzva odeslána. ${c.opponent.name} ji má 3 dny na přijetí.`);
    } catch (e) {
      setNote(e instanceof Error ? e.message : 'Výzvu se nepodařilo odeslat.');
    }
    setBusy(false);
  };

  const flag = c?.course && COURSES[c.course] ? COURSES[c.course].flag : LNG.flag;
  const btnGreen = 'w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-center border-b-4 border-emerald-700 cursor-pointer disabled:opacity-50';
  const btnGrey = 'w-full py-3 rounded-2xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-black text-sm text-center border-2 border-slate-200 dark:border-slate-700 border-b-4 cursor-pointer disabled:opacity-50';
  const center = 'text-center space-y-3 py-4';

  let body: React.ReactNode = <p className="text-center font-bold text-slate-500 dark:text-slate-400 py-6">Načítám souboj…</p>;
  if (err && !st) body = <p className="text-center font-bold text-rose-600 py-6">{err}</p>;
  else if (c && st) {
    if (c.status === 'pending') {
      body = c.iAmChallenger ? (
        <div className={center}>
          <div className="text-5xl animate-pulse">⏳</div>
          <p className="text-lg font-black text-slate-800 dark:text-white">Čekám, až {c.opponent.name} přijme…</p>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Pozvánka platí 2 minuty. Kamarád ji uvidí v aplikaci.</p>
          <button type="button" disabled={busy} onClick={cancelInvite} className={btnGrey}>
            Zrušit pozvánku
          </button>
        </div>
      ) : (
        <div className={center}>
          <p className="text-lg font-black text-slate-800 dark:text-white">{c.opponent.name} tě vyzývá k živému souboji.</p>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Přijmout ho můžeš v Komunitě v záložce Výzvy.</p>
        </div>
      );
    } else if (c.status === 'expired' || c.status === 'declined' || c.status === 'cancelled') {
      body = (
        <div className={center}>
          <div className="text-5xl">😴</div>
          <p className="text-lg font-black text-slate-800 dark:text-white">
            {c.status === 'declined' ? `${c.opponent.name} souboj odmítl(a).` : c.status === 'cancelled' ? 'Souboj byl zrušen.' : `${c.opponent.name} teď nemá čas.`}
          </p>
          {c.iAmChallenger && c.status !== 'cancelled' && (
            <>
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Můžeš mu poslat stejný test jako výzvu na 3 dny – každý si ho zahraje, kdy bude mít čas.</p>
              <button type="button" disabled={busy || Boolean(note)} onClick={sendAsTest} className={btnGreen}>
                Poslat jako výzvu na 3 dny
              </button>
            </>
          )}
          <button type="button" onClick={onClose} className={btnGrey}>
            Zavřít
          </button>
        </div>
      );
    } else if (c.kind === 'test') {
      body = (
        <div className={center}>
          <div className="text-5xl">📝</div>
          <p className="text-lg font-black text-slate-800 dark:text-white">Nesešli jste se včas.</p>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            Souboj se změnil na klasickou výzvu na 3 dny. Najdeš ji v Komunitě mezi probíhajícími výzvami.
          </p>
          <button type="button" onClick={onClose} className={btnGreen}>
            Rozumím
          </button>
        </div>
      );
    } else if (c.status === 'done') {
      const won = c.winner === 'me';
      const draw = c.winner === 'draw';
      body = (
        <div className={center}>
          <div className="text-6xl">{won ? '🏆' : draw ? '🤝' : '💪'}</div>
          <p className="text-2xl font-black text-slate-800 dark:text-white">{won ? 'Vyhrál(a) jsi!' : draw ? 'Remíza!' : `Vyhrál(a) ${c.opponent.name}`}</p>
          <div className="text-left bg-slate-50 dark:bg-slate-800 rounded-2xl p-3 space-y-1 text-sm font-extrabold text-slate-700 dark:text-slate-200">
            <div className="flex justify-between">
              <span>Ty</span>
              <span>
                {c.myScore ?? 0}/10 · {10 - (c.myScore ?? 0)} {chyb(10 - (c.myScore ?? 0))} · {fmtDuelTime(c.myTime)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>{c.opponent.name}</span>
              <span>
                {c.theirScore ?? 0}/10 · {10 - (c.theirScore ?? 0)} {chyb(10 - (c.theirScore ?? 0))} · {fmtDuelTime(c.theirTime)}
              </span>
            </div>
          </div>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Vyhrává méně chyb, při shodě rychlejší čas.</p>
          <button type="button" onClick={onClose} className={btnGreen}>
            Zavřít
          </button>
        </div>
      );
    } else if (st.startsIn === null) {
      body = (
        <div className={center}>
          <div className="text-5xl animate-pulse">⚔️</div>
          <p className="text-lg font-black text-slate-800 dark:text-white">Čekáme na {st.them.name}…</p>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            {st.them.online ? `${st.them.name} je tady, hned to začne.` : 'Souboj začne, jakmile budete ve hře oba.'}
          </p>
          <button type="button" onClick={onClose} className={btnGrey}>
            Zavřít (můžeš se vrátit z Komunity)
          </button>
        </div>
      );
    } else if (st.startsIn > 0) {
      body = (
        <div className={center}>
          <p className="text-sm font-black uppercase tracking-wide text-slate-500 dark:text-slate-400">Připrav se!</p>
          <div className="text-7xl font-black text-emerald-500">{st.startsIn}</div>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Ty proti {st.them.name}</p>
        </div>
      );
    } else if (st.me.done) {
      body = (
        <div className={center}>
          <div className="text-5xl">✅</div>
          <p className="text-lg font-black text-slate-800 dark:text-white">Dohráno! Čekáme, až dohraje {st.them.name}.</p>
          <DuelBar label={st.them.name} ans={st.them.ans} ok={st.them.ok} online={st.them.online} />
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Kdo vypadne na víc než minutu, má zbylé otázky špatně.</p>
        </div>
      );
    } else if (q) {
      body = (
        <div className="space-y-4">
          <div className="space-y-2">
            <DuelBar label="Ty" ans={results.length} ok={results.filter((r) => r.ok).length} highlight />
            <DuelBar label={st.them.name} ans={st.them.ans} ok={st.them.ok} online={st.them.online} />
          </div>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {q.dir === 'de2cz' ? `Co znamená ${LNG.adjN} slovo:` : `Jak se řekne ${LNG.adv}:`}
          </p>
          <div className="flex items-center gap-3">
            <div className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white break-words">{q.prompt}</div>
            {q.dir === 'de2cz' && (
              <button
                type="button"
                onClick={() => speakGerman(q.word.de)}
                className="shrink-0 p-2.5 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 cursor-pointer"
                aria-label="Přehrát výslovnost"
              >
                <Volume2 size={20} />
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {q.options.map((opt) => {
              const isCorrect = opt === q.correct;
              const cls = !chosen
                ? 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white hover:border-sky-400 cursor-pointer'
                : isCorrect
                ? 'bg-emerald-100 dark:bg-emerald-950 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                : opt === chosen
                ? 'bg-rose-100 dark:bg-rose-950 border-rose-500 text-rose-800 dark:text-rose-200'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400';
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => choose(opt)}
                  disabled={Boolean(chosen)}
                  className={`px-4 py-3 rounded-2xl border-2 border-b-4 font-extrabold text-sm text-left break-words transition-all ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {st.endsIn !== null && st.endsIn < 120 && (
            <p className="text-xs font-black text-rose-600 dark:text-rose-300 text-center">⏱ Zbývá {fmtDuelTime(st.endsIn * 1000)}</p>
          )}
        </div>
      );
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl border-2 border-slate-200 dark:border-slate-800 border-b-4 border-b-slate-300 dark:border-b-slate-950 shadow-2xl overflow-hidden my-8">
        <div className="bg-rose-500 text-white p-5 flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-rose-100">
              🔴 Živý souboj {flag} {c?.level || ''}
            </span>
            <h3 className="text-xl font-black leading-tight">
              {c ? `Ty proti ${c.opponent.name}` : 'Souboj'}
              {playing && q ? ` • otázka ${idx + 1}/10` : ''}
            </h3>
          </div>
          <button type="button" onClick={leave} className="p-2 rounded-xl bg-white/20 hover:bg-white/30 cursor-pointer" aria-label="Zavřít">
            <X size={18} />
          </button>
        </div>
        <div className="p-5 sm:p-6 space-y-3">
          {body}
          {note && <p className="text-xs font-bold text-center text-slate-500 dark:text-slate-400">{note}</p>}
        </div>
      </div>
    </div>
  );
}

/** Pozvánka na živý souboj – ukáže se kdekoli v aplikaci */
function LiveInviteBanner({
  invite,
  onAccept,
  onDecline
}: {
  invite: { id: number; from: string; course: string; level: string };
  onAccept: () => void;
  onDecline: () => void;
}) {
  const flag = COURSES[invite.course]?.flag || '';
  return (
    <div className="fixed left-3 right-3 bottom-20 sm:left-auto sm:right-4 sm:bottom-4 sm:w-96 z-50 bg-white dark:bg-slate-900 rounded-3xl border-2 border-rose-300 dark:border-rose-800 border-b-4 shadow-2xl p-4 space-y-3" role="alert">
      <p className="font-black text-slate-800 dark:text-white">
        🔴 {invite.from} tě vyzývá k živému souboji {flag} {invite.level}
      </p>
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">10 slovíček, hrajete současně. Vyhrává méně chyb.</p>
      <div className="flex gap-2">
        <button type="button" onClick={onAccept} className="flex-1 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm border-b-4 border-emerald-700 cursor-pointer">
          Hrát!
        </button>
        <button type="button" onClick={onDecline} className="flex-1 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-black text-sm border-b-4 border-slate-300 dark:border-slate-950 cursor-pointer">
          Teď ne
        </button>
      </div>
    </div>
  );
}
