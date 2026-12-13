import React, { useCallback, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { api, Icon, Spinner, Toast, utcDate, fmtWhen, projectColor } from './ui.jsx';
import Compose from './Compose.jsx';
import Queue from './Queue.jsx';
import Accounts from './Accounts.jsx';
import ProjectForm from './ProjectForm.jsx';

function useRoute() {
  const parse = () => {
    const [path, qs] = (window.location.hash.replace(/^#\/?/, '') || 'novy').split('?');
    return { page: path || 'novy', query: new URLSearchParams(qs || '') };
  };
  const [r, setR] = useState(parse);
  useEffect(() => { const f = () => setR(parse()); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
  return r;
}
const go = (page) => { window.location.hash = '#/' + page; };

// Zapomenuté heslo: 1) poslat kód na e-mail účtu, 2) kód + nové heslo
function ResetPassword({ multiUser, onDone, onBack }) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  async function send(e) {
    e.preventDefault();
    setBusy(true); setErr('');
    try { await api.post('reset/request', { email: email.trim() }); setStep(2); } catch (x) { setErr(x.message); } finally { setBusy(false); }
  }
  async function confirm(e) {
    e.preventDefault();
    if (pw !== pw2) { setErr('Hesla se neshodují.'); return; }
    setBusy(true); setErr('');
    try { await api.post('reset/confirm', { code: code.trim(), password: pw }); onDone(); } catch (x) { setErr(x.message); } finally { setBusy(false); }
  }
  return (
    <form className="card" onSubmit={step === 1 ? send : confirm} data-reset={step}>
      <div className="logo"><span className="logo-mark" aria-hidden="true">S</span><span><b>SrmaLingua</b><small>Plánovač příspěvků</small></span></div>
      <h1 style={{ fontSize: 24, lineHeight: '30px' }}>Zapomenuté heslo</h1>
      {step === 1 ? (
        <>
          <p className="small muted" style={{ margin: 0 }}>Pošleme ti 6místný kód na e-mail účtu. Platí 15 minut.</p>
          {multiUser && <div className="field"><label className="label" htmlFor="rem">E-mail</label><div className="input"><input id="rem" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></div></div>}
        </>
      ) : (
        <>
          <p className="small muted" style={{ margin: 0 }}>Kód je na cestě. Když nedorazí do pár minut, podívej se i do spamu.</p>
          <div className="field"><label className="label" htmlFor="rcode">Kód z e-mailu</label><div className="input"><input id="rcode" inputMode="numeric" autoComplete="one-time-code" value={code} onChange={(e) => setCode(e.target.value)} autoFocus /></div></div>
          <div className="field"><label className="label" htmlFor="rpw">Nové heslo (aspoň 10 znaků)</label><div className="input"><input id="rpw" type="password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} /></div></div>
          <div className="field"><label className="label" htmlFor="rpw2">Nové heslo znovu</label><div className="input"><input id="rpw2" type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} /></div></div>
        </>
      )}
      {err && <div className="alert err" role="alert">{err}</div>}
      <button className="btn btn-primary" type="submit" disabled={busy || (step === 1 ? multiUser && !email.trim() : !code.trim() || !pw)}>{busy ? <Spinner /> : null}{step === 1 ? 'Poslat kód' : 'Uložit nové heslo'}</button>
      <button className="btn btn-ghost" type="button" onClick={onBack}>Zpět na přihlášení</button>
    </form>
  );
}

function Login({ needsSetup, multiUser, onDone }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [pw2, setPw2] = useState('');
  const [code, setCode] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [reset, setReset] = useState(false);
  async function submit(e) {
    e.preventDefault();
    if (needsSetup && pw !== pw2) { setErr('Hesla se neshodují.'); return; }
    setBusy(true); setErr('');
    try { await api.post(needsSetup ? 'setup' : 'login', needsSetup ? { password: pw, setup_code: code.trim() } : { email: email.trim(), password: pw }); onDone(); } catch (x) { setErr(x.message); } finally { setBusy(false); }
  }
  if (reset) {
    return (
      <main className="login">
        <ResetPassword multiUser={multiUser} onDone={onDone} onBack={() => setReset(false)} />
      </main>
    );
  }
  return (
    <main className="login">
      <form className="card" onSubmit={submit}>
        <div className="logo"><span className="logo-mark" aria-hidden="true">S</span><span><b>SrmaLingua</b><small>Plánovač příspěvků</small></span></div>
        <h1 style={{ fontSize: 24, lineHeight: '30px' }}>{needsSetup ? 'Nastav si heslo' : 'Přihlášení'}</h1>
        {needsSetup && <p className="small muted" style={{ margin: 0 }}>První spuštění. Zadej jednorázový kód, který ti dám při nasazení, a zvol heslo aspoň o 10 znacích.</p>}
        {needsSetup && <div className="field"><label className="label" htmlFor="code">Kód pro první nastavení</label><div className="input"><input id="code" autoComplete="off" value={code} onChange={(e) => setCode(e.target.value)} /></div></div>}
        {multiUser && !needsSetup && <div className="field"><label className="label" htmlFor="em">E-mail</label><div className="input"><input id="em" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} /></div></div>}
        <div className="field"><label className="label" htmlFor="pw">Heslo</label><div className="input"><input id="pw" type="password" autoComplete={needsSetup ? 'new-password' : 'current-password'} value={pw} onChange={(e) => setPw(e.target.value)} autoFocus /></div></div>
        {needsSetup && <div className="field"><label className="label" htmlFor="pw2">Heslo znovu</label><div className="input"><input id="pw2" type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} /></div></div>}
        {err && <div className="alert err" role="alert">{err}</div>}
        <button className="btn btn-primary" type="submit" disabled={busy || !pw}>{busy ? <Spinner /> : null}{needsSetup ? 'Uložit a vstoupit' : 'Přihlásit'}</button>
        {!needsSetup && <button className="btn btn-ghost" type="button" data-forgot="" onClick={() => { setErr(''); setReset(true); }}>Zapomenuté heslo?</button>}
      </form>
      <p className="small muted" style={{ textAlign: 'center', marginTop: 16 }}><a href="/soukromi.html">Zásady ochrany soukromí / Privacy Policy</a></p>
    </main>
  );
}


// Horní lišta: projekty (barevná tlačítka, „Všechny“ = společná Fronta), navigace, stav cronu a uživatel.
function Top({ page, queueCount, waiting, cron, onLogout, proj, onSwitch, all, setAll }) {
  const link = (p, label, extra) => (
    <a href={'#/' + p} aria-current={page === p ? 'page' : undefined}>{label}{extra}</a>
  );
  const cw = cron ? fmtWhen(utcDate(cron)) : null;
  const cronOk = cron && Date.now() - utcDate(cron) < 15 * 60000;
  const cur = proj.projects.find((p) => p.id === proj.current);
  const allOn = all && page === 'fronta';
  return (
    <header>
      <div className="topbar">
        <p className="brand">Plánovač</p>
        <div className="projects" role="group" aria-label="Projekt">
          {proj.projects.length > 1 && <button type="button" className="pbtn all" aria-pressed={allOn} data-all-projects="" onClick={() => { setAll(true); go('fronta'); }}>Všechny</button>}
          {proj.projects.map((p) => (
            <button key={p.id} type="button" className="pbtn" style={{ background: projectColor(p.id) }} aria-pressed={!allOn && p.id === proj.current} data-project-switch={p.id}
              onClick={() => { setAll(false); if (p.id !== proj.current) onSwitch(p.id); }}>
              {p.name}{waiting[p.id] ? <small>čeká {waiting[p.id]}</small> : null}
            </button>
          ))}
          {cur && cur.role !== 'admin' && <span className="role">Tvoje role: {{ editor: 'editor', viewer: 'jen náhled' }[cur.role]}</span>}
        </div>
        <nav className="nav" aria-label="Hlavní">
          {link('fronta', 'Fronta', queueCount ? <span className="count" aria-label={`${queueCount} ve frontě`}>{queueCount}</span> : null)}
          {link('ucty', 'Účty')}
          <a className="out" href="https://provoz.srma.cz/">Zpět do Provozu</a>
          <a className="btn btn-primary" href="#/novy" aria-current={page === 'novy' ? 'page' : undefined}><Icon n="plus" s={15} />Nový příspěvek</a>
        </nav>
      </div>
      <div className="status">
        <span><span className="dot" style={{ background: cronOk ? 'var(--brand)' : 'var(--sun)', marginRight: 6 }} /><b style={{ color: 'var(--ink)' }}>{cronOk ? 'Plánovač běží' : 'Plánovač neběží'}</b> · {cw ? `poslední kontrola ${cw.day.toLowerCase()} ${cw.time}` : 'cron zatím neproběhl'}</span>
        <span className="user">{proj.user.name}<button className="btn btn-ghost" onClick={onLogout}><Icon n="logout" s={16} />Odhlásit</button></span>
      </div>
    </header>
  );
}

function App() {
  const { page, query } = useRoute();
  const [me, setMe] = useState(null);
  const [toast, setToast] = useState(null);
  const [side, setSide] = useState({ count: 0, cron: null, waiting: {} });
  const [proj, setProj] = useState(null);
  const [all, setAll] = useState(false); // Fronta: společný přehled všech projektů
  const loadProjects = () => api.get('projects').then(setProj).catch(() => {});
  useEffect(() => { if (me?.logged_in) loadProjects(); }, [me?.logged_in]);
  // po přepnutí zůstane stejná stránka (bez ?ok=/?chyba= z OAuth); z formuláře nového projektu do Nového příspěvku
  async function switchProject(id) {
    try { await api.post('projects/select', { id }); await loadProjects(); go(['fronta', 'ucty'].includes(page) ? page : 'novy'); } catch (e) { setToast({ kind: 'err', text: e.message, at: Date.now() }); }
  }
  const notify = useCallback((kind, text) => setToast({ kind, text, at: Date.now() }), []);
  const closeToast = useCallback(() => setToast(null), []);

  const check = () => api.get('me').then(setMe).catch(() => setMe({ logged_in: false, needs_setup: false, offline: true }));
  useEffect(() => { check(); const f = () => setMe((m) => ({ ...(m || {}), logged_in: false })); window.addEventListener('planovac:logout', f); return () => window.removeEventListener('planovac:logout', f); }, []);

  // s víc projekty se čte společný přehled, aby lišta ukázala „čeká N“ u každého projektu
  const refreshSide = () => Promise.all([api.get(proj?.projects.length > 1 ? 'posts&all=1' : 'posts'), api.get('accounts')]).then(([p, a]) => {
    const open = p.posts.filter((x) => x.targets.some((t) => ['pending', 'uploading', 'processing', 'error'].includes(t.status)));
    const waiting = {};
    open.forEach((x) => { waiting[x.brand_id] = (waiting[x.brand_id] || 0) + 1; });
    setSide({ count: waiting[a.project.id] || 0, cron: a.cron_last_run, waiting });
  }).catch(() => {});
  useEffect(() => { if (me?.logged_in) { refreshSide(); const t = setInterval(refreshSide, 60000); return () => clearInterval(t); } return undefined; }, [me?.logged_in, page, proj?.current, proj?.projects.length]);

  if (!me) return <div className="login"><Spinner /></div>;
  if (!me.logged_in) return <Login needsSetup={me.needs_setup} multiUser={me.multi_user} onDone={check} />;
  if (!proj) return <div className="login"><Spinner /></div>;
  const project = proj.projects.find((p) => p.id === proj.current);

  const logout = async () => { try { await api.post('logout'); } catch { /* i tak odhlásit */ } setMe({ logged_in: false, needs_setup: false }); };
  return (
    <div className="app">
      <Top page={page} queueCount={side.count} waiting={side.waiting} cron={side.cron} onLogout={logout} proj={proj} onSwitch={switchProject} all={all} setAll={setAll} />
      <main className="main" key={proj.current}>
        {page === 'fronta' ? <Queue notify={notify} project={project} projects={proj.projects} all={all && proj.projects.length > 1} />
          : page === 'ucty' ? <Accounts notify={notify} query={query} project={project} projects={proj.projects} isAdmin={proj.user.is_admin} onSwitch={switchProject} reloadProjects={loadProjects} />
          : page === 'projekt' ? <ProjectForm notify={notify} onCreated={async () => { await loadProjects(); go('ucty'); }} />
          : <Compose notify={notify} go={go} project={project} />}
      </main>
      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
