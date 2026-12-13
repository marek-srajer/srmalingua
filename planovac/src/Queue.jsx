import React, { useEffect, useState } from 'react';
import { api, thumbUrl, Icon, Badge, Lang, Spinner, NET, TARGET_STATE, utcDate, fmtWhen, pragueParts, weekdayLabel, projectColor, slotTimes, shortDate, addDays, mondayOf } from './ui.jsx';

const POST_STATE = {
  scheduled: ['Čeká', 'c-mute'], draft: ['Koncept', 'c-mute'], processing: ['Nahrává se', 'c-info'],
  published: ['Publikováno', 'c-ok'], partial: ['Částečně', 'c-warn'], error: ['Chyba', 'c-err'],
};
// skutečný stav příspěvku odvozený z cílů (cron mění cíle dřív než souhrn)
function postState(p) {
  const s = p.targets.map((t) => t.status);
  if (s.length && s.every((x) => x === 'published')) return 'published';
  if (s.includes('error')) return s.some((x) => x === 'published') ? 'partial' : 'error';
  if (s.some((x) => x === 'uploading' || x === 'processing')) return 'processing';
  return p.status === 'draft' ? 'draft' : 'scheduled';
}

// statistiky z cronu (YouTube; Instagram a Facebook až po zapnutí v api/lib/stats.php)
const num = (n) => Number(n).toLocaleString('cs-CZ');
const plural = (n, one, few, many) => (n === 1 ? one : n >= 2 && n <= 4 ? few : many);
const totalViews = (p) => p.targets.reduce((s, t) => s + (t.stats ? t.stats.views : 0), 0);
const hasStats = (p) => p.targets.some((t) => t.stats);
function statsText(s) {
  // udržení z YouTube Analytics (jen když už je)
  // 0 % = YouTube Analytics ještě nemá data (zpoždění 1–2 dny), nezobrazovat
  const hold = (s.stayed_pct > 0 ? ` · zůstalo ${Math.round(s.stayed_pct)} %` : '') + (s.avg_pct > 0 ? ` · průměrně zhlédnuto ${Math.round(s.avg_pct)} %` : '');
  return `${num(s.views)} ${plural(s.views, 'zhlédnutí', 'zhlédnutí', 'zhlédnutí')} · ${num(s.likes)} ${plural(s.likes, 'lajk', 'lajky', 'lajků')} · ${num(s.comments)} ${plural(s.comments, 'komentář', 'komentáře', 'komentářů')}${hold}`;
}

function Logs({ postId }) {
  const [logs, setLogs] = useState(null);
  useEffect(() => { api.get('posts/logs&id=' + postId).then((r) => setLogs(r.logs)).catch(() => setLogs([])); }, [postId]);
  if (!logs) return <Spinner />;
  if (!logs.length) return <span className="small muted">Zatím žádné záznamy.</span>;
  return (
    <pre className="log">{logs.map((l) => `${l.created_at} UTC  ${l.level.toUpperCase()}  ${l.action}${l.http_code ? ' · HTTP ' + l.http_code : ''}  ${l.message || ''}${l.response ? '\n' + l.response : ''}`).join('\n\n')}</pre>
  );
}

function Row({ p, open, toggle, reload, notify, all, mine }) {
  const st = postState(p);
  const when = fmtWhen(utcDate(p.publish_at));
  const long = p.kind === 'long';
  const images = p.media_type === 'images';
  const canDelete = !p.targets.some((t) => ['uploading', 'processing', 'published'].includes(t.status));
  async function act(route, body, okMsg) {
    try { await api.post(route, body); notify('ok', okMsg); reload(); } catch (e) { notify('err', e.message); }
  }
  return (
    <div className={'item' + (st === 'error' || st === 'partial' ? ' err' : '')}>
      <div className="tr">
        <div className="vcell">
          <span className={'thumb' + (long ? ' long' : '')}><img src={thumbUrl(images ? p.media[0]?.id : (p.drive_thumb_id || p.drive_file_id), 160)} alt="" loading="lazy" /></span>
          <span style={{ minWidth: 0 }}>
            <b>{p.targets.find((t) => t.title)?.title || p.drive_file_name}</b>
            <small>{all && <span className="proj" style={{ '--pc': projectColor(p.brand_id) }}>{p.project}</span>}<Lang l={p.lang} />{images ? `Obrázky (${p.media.length})` : long ? 'Dlouhé video' : 'Short'} · {p.drive_file_name}</small>
          </span>
        </div>
        <div><b style={{ display: 'block' }}>{when.day}</b><span className="small muted">{when.time}</span></div>
        <div className="nets">{p.targets.map((t) => <Badge key={t.id} p={t.platform} state={t.status} />)}</div>
        <div><span className={'chip ' + POST_STATE[st][1]}><span className="dot" style={{ background: 'currentColor', width: 7, height: 7 }} />{POST_STATE[st][0]}</span>{hasStats(p) && <span className="small muted views" data-views={totalViews(p)} style={{ display: 'block', marginTop: 4 }}>{num(totalViews(p))} zhlédnutí</span>}</div>
        <button className="icon-btn" aria-expanded={open} aria-label="Detail příspěvku" onClick={toggle}><Icon n="chev" style={{ transform: open ? 'rotate(180deg)' : 'none' }} /></button>
      </div>
      {open && (
        <div className={'detail' + (st === 'error' || st === 'partial' ? ' err' : '')}>
          {p.targets.map((t) => (
            <div key={t.id} className="trow">
              <Badge p={t.platform} state={t.status} />
              <span className="grow">
                <b>{NET[t.platform].name}</b> <span className="muted">· {TARGET_STATE[t.status]?.[1]}{t.attempts > 0 ? ` · pokus ${t.attempts}` : ''}</span>
                {t.stats && <div className="small" style={{ marginTop: 4 }}>{statsText(t.stats)}{t.stats_at ? <span className="muted"> · aktualizováno {fmtWhen(utcDate(t.stats_at)).day.toLowerCase()} {fmtWhen(utcDate(t.stats_at)).time}</span> : null}</div>}
                {t.error_message && <div className="small" style={{ color: 'var(--coral)', marginTop: 4 }}>{t.error_message}</div>}
              </span>
              {t.remote_url && <a className="btn btn-sm" href={t.remote_url} target="_blank" rel="noopener noreferrer"><Icon n="ext" s={15} />Otevřít</a>}
              {mine && t.status === 'error' && <button className="btn btn-sm btn-primary" onClick={() => act('posts/retry', { target_id: t.id }, 'Zkusím to znovu při dalším běhu plánovače.')}><Icon n="refresh" s={15} />Zkusit znovu</button>}
            </div>
          ))}
          {p.caption && <div className="small muted" style={{ whiteSpace: 'pre-line' }}>{p.caption}</div>}
          {!mine && <div className="small muted" data-other-project="">Příspěvek z projektu {p.project}. Log, opakování a mazání jsou po přepnutí do toho projektu.</div>}
          {mine && <div className="label">Log</div>}
          {mine && <Logs postId={p.id} />}
          {mine && canDelete && (
            <div><button className="btn btn-sm btn-danger" onClick={() => {
              const up = images ? [] : p.targets.filter((t) => Number(t.uploaded)).map((t) => NET[t.platform].name);
              const msg = up.length
                ? `Video už je nahrané na ${up.join(', ')} a v naplánovaný čas se zveřejní, i když ho smažeš z fronty. Smaž ho tam (např. v YouTube Studiu).\n\nPřesto smazat z fronty?`
                : 'Smazat příspěvek z fronty? Video na Disku zůstane.';
              if (window.confirm(msg)) act('posts/delete', { id: p.id, force: up.length > 0 }, 'Příspěvek smazán z fronty.');
            }}><Icon n="trash" s={15} />Smazat z fronty</button></div>
          )}
        </div>
      )}
    </div>
  );
}

const LANG_SHORT = { de: 'NJ', en: 'AJ', es: 'ŠJ' };
const FLAG = { processing: 'run', published: 'done', error: '', partial: '' };
const titleOf = (p) => p.targets.find((t) => t.title)?.title || p.drive_file_name;
const kindOf = (p) => (p.media_type === 'images' ? 'Obrázky' : p.kind === 'long' ? 'Dlouhé video' : 'Short');

// ---------- týdenní vysílací plán: dny (podle Prahy, od pondělí) × vysílací časy ----------
function Plan({ days, today, times, cell, posts, open, setOpen, load, notify, all, projectId }) {
  const now = pragueParts(new Date());
  const sel = posts.find((p) => p.id === open);
  return (
    <>
      <div className="plan" data-calendar="">
        <table>
          <caption className="sr">Vysílací plán na týden, sloupce jsou dny, řádky vysílací časy</caption>
          <thead><tr><td className="tcol" />{days.map((d) => (
            <th key={d} scope="col" className={d === today ? 'today' : undefined}>{weekdayLabel(d)} {shortDate(d)} {d === today && <small>(dnes)</small>}</th>
          ))}</tr></thead>
          <tbody>
            {times.map((t) => (
              <tr key={t}>
                <th scope="row">{t}</th>
                {days.map((d) => {
                  const here = cell[d + ' ' + t] || [];
                  const gone = d < now.date || (d === now.date && t <= now.time);
                  return (
                    <td key={d} data-day={d} className={(d === today ? 'today' : '') + (gone ? ' past' : '')}>
                      {here.map((p) => {
                        const st = postState(p);
                        return (
                          <button key={p.id} type="button" className="slot-post" style={{ '--pc': projectColor(p.brand_id) }} aria-pressed={open === p.id} data-post={p.id} onClick={() => setOpen(open === p.id ? null : p.id)}>
                            <b>{p.project}</b>
                            <span className="t">{titleOf(p)}</span>
                            <span className="m">{kindOf(p)}{LANG_SHORT[p.lang] ? ' · ' + LANG_SHORT[p.lang] : ''} · {p.targets.map((x) => NET[x.platform].short).join(' ')}{hasStats(p) ? ` · ${num(totalViews(p))} zhl.` : ''}</span>
                            {st in FLAG ? <span className={'flag ' + FLAG[st]}>{POST_STATE[st][0]}</span> : <span className="sr">, {POST_STATE[st][0]}</span>}
                          </button>
                        );
                      })}
                      {!here.length && <div className={'slot-free' + (gone ? ' gone' : '')}>{gone ? '' : 'volno'}</div>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sel && <div className="plan-detail"><Row p={sel} open toggle={() => setOpen(null)} reload={load} notify={notify} all={all} mine={sel.brand_id === projectId} /></div>}
    </>
  );
}

// ---------- vydaná videa za 30 dní: zhlédnutí a udržení z YouTube Analytics ----------
function Meter({ label, pct, color }) {
  return (
    <div className="meter">
      <div><div>{label}</div><div className="bar" aria-hidden="true"><span style={{ width: Math.min(100, pct) + '%', background: color }} /></div></div>
      <b>{Math.round(pct)} %</b>
    </div>
  );
}
function Out({ posts }) {
  return (
    <section className="card" aria-labelledby="out-h">
      <h2 id="out-h">Venku za posledních 30 dní</h2>
      {!posts.length ? <span className="muted">Za posledních 30 dní nic nevyšlo.</span> : (
        <ul className="out">
          {posts.map((p) => {
            const s = p.targets.find((t) => t.stats && (t.stats.stayed_pct > 0 || t.stats.avg_pct > 0))?.stats;
            return (
              <li key={p.id} data-out={p.id}>
                <span className={'thumb' + (p.kind === 'long' ? ' long' : '')}><img src={thumbUrl(p.media_type === 'images' ? p.media[0]?.id : (p.drive_thumb_id || p.drive_file_id), 160)} alt="" loading="lazy" /></span>
                <div className="what"><span className="proj small" style={{ '--pc': projectColor(p.brand_id) }}>{p.project}</span><b>{titleOf(p)}</b></div>
                <div className="views">{hasStats(p) ? num(totalViews(p)) : '–'} <small>zhlédnutí</small></div>
                <div className="meters">
                  {s?.stayed_pct > 0 && <Meter label="zůstalo" pct={s.stayed_pct} color={projectColor(p.brand_id)} />}
                  {s?.avg_pct > 0 && <Meter label="průměrně zhlédnuto" pct={s.avg_pct} color="var(--muted)" />}
                  {!s && <span>Udržení diváků zatím není.</span>}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

const count = (n, one, few, many) => `${n} ${plural(n, one, few, many)}`;

export default function Queue({ notify, project, projects, all }) {
  const [posts, setPosts] = useState(null);
  const [err, setErr] = useState('');
  const [filter, setFilter] = useState('all');
  const [lang, setLang] = useState('all');
  const [open, setOpen] = useState(null);
  const [stamp, setStamp] = useState(Date.now());
  const [view, setView] = useState(() => { try { return localStorage.getItem('planovac_view') === 'cal' ? 'cal' : 'list'; } catch { return 'list'; } });
  const pickView = (v) => { setView(v); try { localStorage.setItem('planovac_view', v); } catch { /* bez úložiště */ } };
  const today = pragueParts(new Date()).date;
  const [week, setWeek] = useState(() => mondayOf(today));
  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i));

  const [off, setOff] = useState([]); // projekty skryté ve společném přehledu
  const toggleProject = (id) => { setOpen(null); setOff((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id])); };
  const list = posts && all ? posts.filter((p) => !off.includes(p.brand_id)) : posts;

  const load = () => api.get(all ? 'posts&all=1' : 'posts').then((r) => { setPosts(r.posts); setErr(''); setStamp(Date.now()); }).catch((e) => setErr(e.message));
  useEffect(() => { setPosts(null); setOpen(null); setLang('all'); load(); const t = setInterval(load, 30000); return () => clearInterval(t); }, [all]);

  const states = (list || []).map(postState);
  const nState = (s) => states.filter((x) => x === s).length;
  const monthAgo = Date.now() - 30 * 864e5;
  const recent = (list || []).filter((p, i) => states[i] === 'published' && utcDate(p.publish_at) > monthAgo);
  const next = (list || []).filter((p, i) => states[i] === 'scheduled').map((p) => utcDate(p.publish_at)).filter((d) => d > Date.now()).sort((a, b) => a - b)[0];
  const nw = next ? fmtWhen(next) : null;
  const errN = nState('error') + nState('partial');

  const shown = (list || []).filter((p, i) => {
    const s = states[i];
    if (lang !== 'all' && p.lang !== lang) return false;
    if (filter === 'wait') return s === 'scheduled';
    if (filter === 'run') return s === 'processing';
    if (filter === 'done') return s === 'published';
    if (filter === 'err') return s === 'error' || s === 'partial';
    return true;
  });

  // mřížka týdne: buňka „datum čas“ → příspěvky; časy = výchozí časy zobrazených projektů + časy příspěvků
  const cell = {};
  shown.forEach((p) => {
    const d = utcDate(p.publish_at);
    if (!d) return;
    const { date, time } = pragueParts(d);
    if (days.includes(date)) (cell[date + ' ' + time] = cell[date + ' ' + time] || []).push(p);
  });
  const times = slotTimes(all ? projects.filter((x) => !off.includes(x.id)) : [project], Object.keys(cell).map((k) => k.slice(11)));
  const now = pragueParts(new Date());
  const free = times.reduce((n, t) => n + days.filter((d) => !cell[d + ' ' + t] && (d > now.date || (d === now.date && t > now.time))).length, 0);
  const weekWaiting = Object.values(cell).flat().filter((p) => postState(p) === 'scheduled').length;
  const errText = errN ? <><b>{count(errN, 'příspěvek má', 'příspěvky mají', 'příspěvků má')} chybu</b> a potřebuje zásah</> : 'žádná chyba';
  const overall = <>Čeká <b>{count(nState('scheduled'), 'příspěvek', 'příspěvky', 'příspěvků')}</b>{nw ? `, nejbližší ${nw.day.toLowerCase()} v ${nw.time}` : ', nic naplánováno'}. Právě se nahrává {nState('processing')}, za posledních 30 dní vyšlo {recent.length}.</>;

  return (
    <>
      <header className="head">
        <h1>{view === 'cal' ? <><span className="sr">Fronta, </span>Týden {shortDate(days[0])} až {shortDate(days[6])}</> : 'Fronta'}</h1>
        <div className="pills">
          {view === 'cal' && <div className="week-nav">
            <button className="btn btn-ghost" onClick={() => setWeek(addDays(week, -7))} aria-label="Předchozí týden">‹ Předchozí</button>
            <button className="btn btn-ghost" onClick={() => setWeek(mondayOf(today))} disabled={week === mondayOf(today)}>Tento týden</button>
            <button className="btn btn-ghost" onClick={() => setWeek(addDays(week, 7))} aria-label="Další týden">Další ›</button>
          </div>}
          <div className="seg" role="group" aria-label="Pohled">
            <button aria-pressed={view === 'list'} onClick={() => pickView('list')}><Icon n="list" s={16} />Seznam</button>
            <button aria-pressed={view === 'cal'} data-view-cal="" onClick={() => pickView('cal')}><Icon n="cal" s={16} />Kalendář</button>
          </div>
        </div>
      </header>

      {posts && (view === 'cal'
        ? <div><p className="lead">{week === mondayOf(today) ? 'Tento týden' : 'V tomhle týdnu'} čeká <b>{count(weekWaiting, 'příspěvek', 'příspěvky', 'příspěvků')}</b>, <b>{count(free, 'slot je volný', 'sloty jsou volné', 'slotů je volných')}</b>, {errText}.</p><p className="small muted" style={{ margin: '4px 0 0' }}>{overall}</p></div>
        : <p className="lead">{overall} {errN ? <>Pozor: {errText}.</> : 'Žádná chyba.'}</p>)}

      <div className="tools">
        <div className="pills">
          {all && <div className="seg" role="group" aria-label="Které projekty zobrazit">
            {projects.map((x) => <button key={x.id} aria-pressed={!off.includes(x.id)} data-project={x.id} onClick={() => toggleProject(x.id)}><span className="swatch" style={{ background: projectColor(x.id) }} />{x.name}</button>)}
          </div>}
          <div className="seg" role="tablist" aria-label="Filtr stavu">
            {[['all', 'Vše'], ['wait', 'Čeká'], ['run', 'Probíhá'], ['done', 'Publikováno'], ['err', 'Chyba']].map(([k, l]) => (
              <button key={k} role="tab" aria-selected={filter === k} onClick={() => setFilter(k)}>{l}</button>
            ))}
          </div>
          {!all && project?.langs?.length > 1 && <div className="seg" role="tablist" aria-label="Filtr jazyka">
            {[['all', project.langs.length > 2 ? 'Všechny jazyky' : 'Oba jazyky'], ...project.langs.map((k) => [k, LANG_SHORT[k] || k])].map(([k, l]) => (
              <button key={k} role="tab" aria-selected={lang === k} onClick={() => setLang(k)}>{l}</button>
            ))}
          </div>}
        </div>
        <span className="small muted">Časy v Praze · obnoveno {new Date(stamp).toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' })}</span>
      </div>

      {err && <div className="alert err">{err}</div>}
      {!posts && !err && <Spinner />}
      {posts && view === 'cal' && <Plan days={days} today={today} times={times} cell={cell} posts={Object.values(cell).flat()} open={open} setOpen={setOpen} load={load} notify={notify} all={all} projectId={project?.id} />}
      {posts && view === 'list' && (
        <section className="table" aria-label="Seznam příspěvků">
          <div className="scroll">
            <div className="tr th"><span>Příspěvek</span><span>Kdy</span><span>Sítě</span><span>Stav</span><span /></div>
            {shown.map((p) => <Row key={p.id} p={p} open={open === p.id} toggle={() => setOpen(open === p.id ? null : p.id)} reload={load} notify={notify} all={all} mine={p.brand_id === project?.id} />)}
            {!shown.length && <div className="empty" style={{ margin: 20 }}>{list.length ? 'V tomhle filtru nic není.' : 'Fronta je prázdná. Naplánuj první příspěvek.'}</div>}
          </div>
        </section>
      )}
      {posts && <Out posts={[...recent].sort((a, b) => totalViews(b) - totalViews(a))} />}
      <div className="note">Po zveřejnění na všech sítích se dočasné kopie videí a obrázků ze serveru samy smažou. Originály zůstávají na Disku ve složce „vydane“.</div>
    </>
  );
}
