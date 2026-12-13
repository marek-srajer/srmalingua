import React, { useEffect, useState } from 'react';
import { api, Icon, Spinner, NET, utcDate, fmtWhen, projectColor } from './ui.jsx';

const CONNECT = { youtube: 'google', instagram: 'meta', facebook: 'meta' };

const STATUS = { ok: ['Připojeno', 'var(--brand)', 'check'], expired: ['Přístup vypršel', 'var(--sun)', 'alert'], error: ['Chyba', 'var(--coral)', 'alert'] };

// Jedna buňka matice projekt × síť. Akce jen u aktuálního projektu: OAuth i odpojení se vážou na projekt v relaci.
function AccCell({ p, acc, mine, cfgOk, onDisconnect, projectName, canEdit }) {
  const ok = acc && acc.status === 'ok';
  const href = '/api/?r=oauth/' + CONNECT[p] + '/start';
  const st = acc ? STATUS[acc.status] || STATUS.error : null;
  const detail = acc
    ? (p === 'youtube' ? 'přístup se obnovuje sám' : 'bez omezení platnosti')
    : p === 'youtube' ? `Přihlášení přes Google (účet s kanálem ${projectName})` : `Přihlášení přes Facebook (stránka ${projectName} + propojený Instagram)`;
  return (
    <div className={'acc' + (!acc ? ' off' : ok ? '' : ' warn')} data-acc={p}>
      {acc && <b>{acc.display_name || NET[p].name}</b>}
      {st ? <span className="st" style={{ color: st[1] }}><Icon n={st[2]} s={14} />{st[0]}</span> : <span className="st muted">– Nepřipojeno</span>}
      <span className="txt">{detail}</span>
      {mine && canEdit && (
        <div className="act">
          {cfgOk ? <a className={'btn' + (ok ? '' : ' btn-primary')} href={href}>{ok ? 'Připojit znovu' : 'Připojit'}</a> : <span className="small muted">chybí nastavení aplikace</span>}
          {acc && <button type="button" className="linkbtn" aria-label={`Odpojit ${NET[p].name} (${projectName})`} onClick={() => onDisconnect(acc)}>Odpojit</button>}
        </div>
      )}
    </div>
  );
}

function StatusCard({ title, chip, cls, children, warn }) {
  return (
    <div className="card" style={{ gap: 10, borderColor: warn ? 'var(--sun)' : undefined }}>
      <div className="card-head"><h3 style={{ margin: 0, font: '700 17px var(--head)' }}>{title}</h3><span className={'chip ' + cls}>{chip}</span></div>
      <div className="small muted">{children}</div>
    </div>
  );
}

// Facebook účet spravuje víc stránek → vybrat, která patří k projektu.
function MetaChooser({ notify, onDone }) {
  const [pages, setPages] = useState(null);
  const [busy, setBusy] = useState('');
  useEffect(() => { api.get('meta/pages').then((r) => setPages(r.pages)).catch((e) => { notify('err', e.message); onDone(); }); }, []);
  async function choose(id) {
    setBusy(id);
    try {
      const r = await api.post('meta/choose', { page_id: id });
      notify(r.warning ? 'err' : 'ok', r.warning || 'Facebook stránka a Instagram jsou připojené.');
      onDone();
    } catch (e) { notify('err', e.message); setBusy(''); }
  }
  return (
    <section className="card ready" aria-label="Výběr Facebook stránky">
      <h2>Kterou stránku připojit k tomuto projektu?</h2>
      {!pages ? <Spinner /> : pages.map((pg) => (
        <div className="acc page" key={pg.id}>
          {pg.picture ? <img src={pg.picture} alt="" width="40" height="40" style={{ borderRadius: 6 }} /> : <span className="badge" style={{ width: 40, height: 40 }}>FB</span>}
          <span className="who"><b>{pg.name}</b><small>{pg.instagram ? `Instagram @${pg.instagram}` : 'Bez propojeného Instagramu'}</small></span>
          <button className="btn btn-primary" disabled={!!busy} onClick={() => choose(pg.id)}>{busy === pg.id ? <Spinner /> : null}Připojit</button>
        </div>
      ))}
    </section>
  );
}

// Nastavení projektu (jen správce): složka na Disku a výchozí čas.
function ProjectSettings({ project, notify, reload }) {
  const [folder, setFolder] = useState('');
  const [time, setTime] = useState(project.default_time || '');
  const [busy, setBusy] = useState(false);
  async function save() {
    setBusy(true);
    try {
      await api.post('projects/update', { ...(folder.trim() ? { drive_folder: folder.trim() } : {}), ...(time ? { default_time: time } : {}) });
      notify('ok', 'Nastavení projektu uloženo.'); setFolder(''); reload();
    } catch (e) { notify('err', e.message); } finally { setBusy(false); }
  }
  return (
    <div className="card" style={{ gap: 10 }}>
      <h3 style={{ margin: 0, font: '700 17px var(--head)' }}>Nastavení projektu {project.name}</h3>
      <div className="field">
        <label className="label" htmlFor="sf">{project.folders.length ? 'Přidat složku na Disku' : 'Složka na Disku'}</label>
        <div className="input"><input id="sf" value={folder} onChange={(e) => setFolder(e.target.value)} placeholder="https://drive.google.com/drive/folders/…" /></div>
      </div>
      <div className="field" style={{ maxWidth: 200 }}>
        <label className="label" htmlFor="st">Výchozí čas</label>
        <div className="input"><input id="st" type="time" value={time} onChange={(e) => setTime(e.target.value)} /></div>
      </div>
      <div><button className="btn btn-primary" disabled={busy || (!folder.trim() && time === (project.default_time || ''))} onClick={save}>Uložit</button></div>
    </div>
  );
}

const NETS = ['youtube', 'instagram', 'facebook'];

export default function Accounts({ notify, query, project, projects, isAdmin, onSwitch, reloadProjects }) {
  const [data, setData] = useState(null);
  const [err, setErr] = useState('');
  const load = () => api.get('accounts&all=1').then(setData).catch((e) => setErr(e.message));
  useEffect(() => { load(); }, []);
  useEffect(() => {
    if (query.get('chyba')) notify('err', query.get('chyba'));
    else if (query.get('ok')) notify('ok', { youtube: 'YouTube je připojený.', meta: 'Facebook stránka a Instagram jsou připojené.', facebook: 'Facebook stránka je připojená.' }[query.get('ok')] || 'Připojeno.');
  }, [query.toString()]);

  async function disconnect(acc) {
    if (!window.confirm(`Odpojit ${NET[acc.platform].name}? Tokeny se smažou z databáze.`)) return;
    try { await api.post('accounts/disconnect', { id: acc.id }); notify('ok', 'Účet odpojen.'); load(); } catch (e) { notify('err', e.message); }
  }

  if (err) return <div className="alert err">{err}</div>;
  if (!data) return <Spinner />;
  const name = data.project.name;
  const admin = data.project.role === 'admin';
  const choosing = query.get('vyber') === 'meta';
  const cron = data.cron_last_run ? utcDate(data.cron_last_run) : null;
  const cronOk = cron && Date.now() - cron < 15 * 60000;
  const cw = cron ? fmtWhen(cron) : null;
  // řádky matice: aktuální projekt má plné údaje (i id účtu pro odpojení), ostatní jen stav z ?all=1
  const rows = (data.all ? projects : projects.filter((x) => x.id === data.project.id)).map((x) => ({
    ...x, mine: x.id === data.project.id,
    by: Object.fromEntries((x.id === data.project.id ? data.accounts : data.all.filter((a) => a.brand_id === x.id)).map((a) => [a.platform, a])),
  }));
  const okN = rows.reduce((n, r) => n + NETS.filter((p) => r.by[p]?.status === 'ok').length, 0);
  const totalN = rows.length * NETS.length;

  return (
    <>
      <header className="head"><h1>Účty</h1><span className="small muted">Stavy: Připojeno, Přístup vypršel, Chyba, Nepřipojeno</span></header>
      <p className="lead">Připojeno <b>{okN} ze {totalN}</b> sítí{okN < totalN ? <>, <b>{totalN - okN} chybí</b></> : ''}. Přístupy se obnovují samy. YouTube, Instagram a Facebook se připojují přes API, TikTok se nahrává ručně.</p>
      {choosing && admin && <MetaChooser notify={notify} onDone={() => { window.location.hash = '#/ucty'; load(); }} />}
      <div className="matrix">
        <table>
          <caption className="sr">Připojené sítě projektů, řádky jsou projekty, sloupce sítě</caption>
          <thead><tr><th className="pcol"><span className="sr">Projekt</span></th><th scope="col">YouTube</th><th scope="col">Instagram</th><th scope="col">Facebook stránka</th><th scope="col">TikTok</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} data-row={r.id}>
                <th scope="row">
                  <span className="pname" style={{ '--pc': projectColor(r.id) }}>{r.name}</span>
                  {r.mine ? <small>aktuální projekt</small> : <button type="button" className="linkbtn" onClick={() => onSwitch(r.id)} aria-label={`Přepnout na projekt ${r.name}`}>Přepnout na projekt</button>}
                </th>
                {NETS.map((p) => (
                  <td key={p}><AccCell p={p} acc={r.by[p]} mine={r.mine} cfgOk={p === 'youtube' ? data.config.google : data.config.meta} onDisconnect={disconnect} projectName={r.name} canEdit={admin} /></td>
                ))}
                <td><div className="acc manual"><span className="chip c-mute" style={{ alignSelf: 'flex-start', color: 'var(--ink)' }}>Ručně</span><span className="txt">Nahráváš v TikTok Studiu se štítkem „Obsah vytvořený AI“</span></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length > 1 && <div className="note"><Icon n="info" s={15} />Připojit a odpojit jde jen u aktuálního projektu ({name}). U ostatních nejdřív přepni projekt.</div>}
      <section aria-label="Poznámky" className="col" style={{ gap: 12, maxWidth: 860 }}>
        <div className="note"><Icon n="info" s={15} />Instagram a Facebook se připojují společně jedním přihlášením přes Facebook. Když spravuješ víc stránek, vybereš si, kterou k projektu připojit.</div>
        <div className="note"><Icon n="info" s={15} /><span>YouTube se připojuje přes Google (služby YouTube API). Používáním souhlasíš se <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">Smluvními podmínkami YouTube</a>; data Google zpracovává podle <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Zásad ochrany soukromí Google</a>. Přístup jde kdykoli zrušit tlačítkem Odpojit nebo v <a href="https://security.google.com/settings/security/permissions" target="_blank" rel="noopener noreferrer">nastavení účtu Google</a>. Jak plánovač nakládá s daty: <a href="/soukromi.html" target="_blank" rel="noopener">Zásady ochrany soukromí</a>.</span></div>
      </section>

      <h2>Stav napojení</h2>
      <div className="grid4">
        <StatusCard title="Disk Google" chip={!data.drive.configured ? 'Chybí klíč' : data.drive.folders.length ? 'Napojeno' : 'Chybí složka'} cls={data.drive.configured && data.drive.folders.length ? 'c-ok' : 'c-warn'} warn={!data.drive.configured || !data.drive.folders.length}>
          {!data.drive.configured
            ? 'Na server je potřeba nahrát klíč servisního účtu planovac-disk (service-account.json).'
            : <>{data.drive.folders.length ? <>Projekt {name}: plánovač čte {data.drive.folders.length > 1 ? 'složky' : 'složku'} {data.drive.folders.join(' a ')} → „nevydane“.</> : `Projekt ${name} zatím nemá složku na Disku.`} Složky nasdílej jako Editor servisnímu účtu <span style={{ overflowWrap: 'anywhere' }}>{data.drive.service_account}</span>.</>}
        </StatusCard>
        {admin && <ProjectSettings project={project} notify={notify} reload={() => { reloadProjects(); load(); }} />}
        <StatusCard title="YouTube API" chip="Bez omezení" cls="c-ok">
          Od 2. 11. 2026 YouTube videa nahraná přes API nezamyká jako soukromá, audit není potřeba. Viditelnost volíš u každého příspěvku.
        </StatusCard>
        <StatusCard title="Meta aplikace" chip={data.config.meta ? 'Nastaveno' : 'Chybí'} cls={data.config.meta ? 'c-ok' : 'c-warn'} warn={!data.config.meta}>
          Vývojový režim: jde připojit jen stránky, které spravuješ (jsi jejich správce). Schvalování od Mety není potřeba.
        </StatusCard>
        <StatusCard title="Plánovač (cron)" chip={cron ? (cronOk ? 'Běží' : 'Neběží') : 'Ještě neběžel'} cls={cronOk ? 'c-ok' : 'c-warn'} warn={!cronOk}>
          {cron ? `Poslední běh: ${cw.day.toLowerCase()} v ${cw.time}. ` : ''}Spouští ho cron v MyEndora každých 5 minut.
        </StatusCard>
      </div>
      {isAdmin && <div className="pills"><a className="btn" href="#/projekt"><Icon n="plus" s={15} />Přidat projekt</a><span className="small muted">Účty se připojí potom v Účtech.</span></div>}
    </>
  );
}
