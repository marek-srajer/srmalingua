import React, { useEffect, useMemo, useState } from 'react';
import { api, thumbUrl, Icon, Badge, Lang, Spinner, NET, fmtSize, fmtDur, pragueParts, weekdayLabel, utcDate, LANG_TIME, slotTimes, shortDate, addDays, mondayOf, projectColor } from './ui.jsx';
const LANG_NAME = { de: 'Němčina', en: 'Angličtina', es: 'Španělština' };
const LIMIT = { caption: 2200, ytDesc: 5000, ytTitle: 100 };

const stem = (n) => n.replace(/\.[^.]+$/, '').toLowerCase();
export function guessLang(name) {
  const s = stem(name);
  const tag = (t) => new RegExp('(^|[-_ ])' + t + '([-_ ]|$)').test(s);
  if (tag('nj')) return 'de';
  if (tag('aj')) return 'en';
  if (tag('es') || tag('sj') || /^es[-_]/.test(s) || /spanel/.test(s)) return 'es';
  if (/^en[-_]/.test(s) || /^ff[-_]/.test(s) || /anglic/.test(s)) return 'en';
  return 'de';
}
export function prettyTitle(name) {
  let s = name.replace(/\.[^.]+$/, '');
  s = s.replace(/^\d+-\d+\.\d+-(NJ|AJ|ES|SJ)-/i, '').replace(/^(dd|ff|fr|sl)-reel-\d+-/i, '').replace(/^(de|en|nabor)-\d+-/i, '').replace(/^\d+-/, '');
  s = s.replace(/[-_]+/g, ' ').trim();
  return s ? s[0].toUpperCase() + s.slice(1) : '';
}
function defaultDate(time) {
  const now = pragueParts(new Date(Date.now() + 10 * 60000));
  return now.time < time ? now.date : addDays(pragueParts(new Date()).date, 1);
}
function matchThumb(video, images) {
  const v = stem(video.name);
  return images.find((im) => {
    const i = stem(im.name).replace(/^(miniatura|thumb|nahled|náhled)[-_ ]?/, '');
    return i && (v.startsWith(i) || i.startsWith(v));
  }) || null;
}

function Counter({ n, max }) {
  return <span className={'counter' + (n > max ? ' over' : '')}>{n.toLocaleString('cs-CZ')} / {max.toLocaleString('cs-CZ')}</span>;
}

// Výběr obrázků ze sady (složky): grafika z „prezentace“ je předvybraná a jde první, pořadí = pořadí klikání.
function ImagePicker({ data, chosen, setChosen }) {
  const toggle = (id) => setChosen(chosen.includes(id) ? chosen.filter((x) => x !== id) : chosen.length >= 10 ? chosen : [...chosen, id]);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))', gap: 8 }} role="group" aria-label="Obrázky v příspěvku">
      {data.images.map((im) => {
        const n = chosen.indexOf(im.id);
        return (
          <button key={im.id} type="button" className="tile" aria-pressed={n >= 0} onClick={() => toggle(im.id)}
            style={{ padding: 4, gap: 4, position: 'relative', opacity: n < 0 && chosen.length >= 10 ? 0.5 : 1 }} title={im.name}>
            <img src={thumbUrl(im.id, 240)} alt={im.name} loading="lazy" style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', borderRadius: 8 }} />
            <span className="check" style={{ position: 'absolute', top: 8, right: 8, background: n >= 0 ? 'var(--brand)' : 'rgba(0,0,0,.45)', color: '#fff', width: 24, height: 24, borderRadius: 12, display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 900 }}>{n >= 0 ? n + 1 : ''}</span>
            <small className="muted" style={{ fontSize: 11, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{im.cover ? 'Grafika' : im.name}</small>
          </button>
        );
      })}
    </div>
  );
}

// Výřez vysílacího plánu projektu na týden vybraného data: volné sloty jdou vybrat kliknutím.
function Slots({ project, posts, date, time, onPick }) {
  const now = pragueParts(new Date());
  const days = Array.from({ length: 7 }, (_, i) => addDays(mondayOf(date || now.date), i));
  const cell = {};
  posts.forEach((p) => {
    const { date: d, time: t } = pragueParts(utcDate(p.publish_at));
    if (days.includes(d)) (cell[d + ' ' + t] = cell[d + ' ' + t] || []).push(p);
  });
  const times = slotTimes([project], [...Object.keys(cell).map((k) => k.slice(11)), ...(/^\d\d:\d\d$/.test(time) ? [time] : [])]);
  const label = (d, t) => `${weekdayLabel(d)} ${shortDate(d)} ${t}`;
  return (
    <div className="slots">
      <table>
        <caption className="sr">Sloty projektu {project?.name} v týdnu, sloupce jsou dny, řádky časy</caption>
        <thead><tr><td className="tcol" />{days.map((d) => <th key={d} scope="col">{weekdayLabel(d)} {Number(d.slice(8))}.</th>)}</tr></thead>
        <tbody>
          {times.map((t) => (
            <tr key={t}>
              <th scope="row">{t}</th>
              {days.map((d) => {
                const busy = cell[d + ' ' + t];
                const name = busy ? (busy[0].targets.find((x) => x.title)?.title || busy[0].drive_file_name) : '';
                if (d === date && t === time) return <td key={d}><button type="button" className="mine" aria-pressed="true" aria-label={label(d, t) + ', vybráno' + (busy ? ', už obsazeno: ' + name : '')}>Tento{busy ? ' + obsazeno' : ''}</button></td>;
                if (busy) return <td key={d}><div className="busy" style={{ '--pc': projectColor(project?.id) }} title={name}><span className="sr">Obsazeno: {name}</span></div></td>;
                if (d < now.date || (d === now.date && t <= now.time)) return <td key={d}><div className="gone" /></td>;
                return <td key={d}><button type="button" className="free" aria-label={label(d, t) + ', volno'} onClick={() => onPick(d, t)}>volno</button></td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Compose({ notify, go, project }) {
  const langs = project?.langs || [];
  const defTime = (l) => project?.default_time || LANG_TIME[l] || '18:00';
  const [drive, setDrive] = useState(null); // {configured, videos, images}
  const [accounts, setAccounts] = useState([]);
  const [loadErr, setLoadErr] = useState('');
  const [kind, setKind] = useState('short');
  const [video, setVideo] = useState(null);
  const [lang, setLang] = useState(langs[0] || 'cs');
  const [set, setSet] = useState(null);         // vybraná složka s obrázky
  const [setData, setSetData] = useState(null); // {images, caption}
  const [chosen, setChosen] = useState([]);
  const [fbFormat, setFbFormat] = useState('reel'); // video na Facebook: Reel, nebo běžný příspěvek
  const [thumbId, setThumbId] = useState('');
  const [nets, setNets] = useState({ youtube: true, instagram: true, facebook: true });
  const [tab, setTab] = useState('common');
  const [caption, setCaption] = useState('');
  const [over, setOver] = useState({ youtube: '', instagram: '', facebook: '' });
  const [ytTitle, setYtTitle] = useState('');
  const [ytPrivacy, setYtPrivacy] = useState('public');
  const [ytKids, setYtKids] = useState(null);
  const [date, setDate] = useState(() => defaultDate(defTime(langs[0])));
  const [time, setTime] = useState(() => defTime(langs[0]));
  const [timeTouched, setTimeTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState([]);
  const [planned, setPlanned] = useState([]); // příspěvky projektu pro výřez vysílacího plánu

  const load = () => {
    setLoadErr('');
    Promise.all([api.get('drive/videos'), api.get('accounts')])
      .then(([d, a]) => { setDrive(d); setAccounts(a.accounts || []); })
      .catch((e) => setLoadErr(e.message));
    api.get('posts').then((r) => setPlanned(r.posts)).catch(() => {}); // bez plánu se dá plánovat dál
  };
  useEffect(load, []);

  const connected = useMemo(() => Object.fromEntries(accounts.filter((a) => a.status === 'ok').map((a) => [a.platform, a])), [accounts]);
  const list = (drive?.videos || []).filter((v) => v.kind === kind);
  const long = kind === 'long';
  const images = kind === 'images';
  const allowedNet = (p) => connected[p] && (images ? p !== 'youtube' : !long || p === 'youtube' || p === 'facebook');
  const fbPost = !images && (long || fbFormat === 'post');
  const activeNets = Object.keys(NET).filter((p) => p !== 'tiktok' && nets[p] && allowedNet(p));
  const picked = images ? set : video;

  function pickImage(im) { // jeden obrázek přímo z „nevydane“
    setSet({ ...im, single: true }); setErrors([]);
    setSetData({ images: [{ ...im, cover: true }], caption: '' });
    setChosen([im.id]);
  }
  async function pickSet(st) {
    setSet(st); setSetData(null); setChosen([]); setErrors([]);
    try {
      const d = await api.get('drive/set&id=' + encodeURIComponent(st.id));
      setSetData(d);
      setChosen(d.images.filter((i) => i.cover).map((i) => i.id).slice(0, 10));
      if (d.caption && !caption) setCaption(d.caption);
    } catch (e) { setErrors([e.message]); setSet(null); }
  }

  function pickVideo(v) {
    setVideo(v);
    const l = guessLang(v.name);
    setLang(l);
    setYtTitle(prettyTitle(v.name).slice(0, LIMIT.ytTitle));
    if (!timeTouched) { setTime(defTime(l)); setDate(defaultDate(defTime(l))); }
    if (v.kind === 'long') setThumbId(matchThumb(v, drive.images || [])?.id || '');
    setErrors([]);
  }
  function pickLang(l) {
    setLang(l);
    if (!timeTouched) { setTime(defTime(l)); setDate(defaultDate(defTime(l))); }
  }
  function switchKind(k) {
    setKind(k); setVideo(null); setSet(null); setSetData(null); setChosen([]); setErrors([]); setTab('common');
    setNets({ youtube: true, instagram: true, facebook: k !== 'long' }); // dlouhé video na Facebook jen když ho zaškrtneš
  }

  const today = pragueParts(new Date()).date;
  const quick = [0, 1, 2, 3].map((n) => {
    const d = addDays(today, n);
    const t = defTime(lang);
    return { d, t, label: `${n === 0 ? 'Dnes' : n === 1 ? 'Zítra' : weekdayLabel(d)} ${t}` };
  }).filter((q) => q.d !== today || pragueParts(new Date(Date.now() + 5 * 60000)).time < q.t);

  function validate() {
    const e = [];
    if (!picked) e.push(images ? 'Vyber složku s obrázky.' : 'Vyber video.');
    if (images && !chosen.length) e.push('Vyber aspoň jeden obrázek.');
    if (!activeNets.length) e.push('Vyber aspoň jednu připojenou síť.');
    if (activeNets.includes('youtube') && !ytTitle.trim()) e.push('Doplň titulek pro YouTube.');
    if (ytTitle.length > LIMIT.ytTitle) e.push('Titulek pro YouTube je delší než 100 znaků.');
    if (activeNets.includes('youtube') && ytKids === null) e.push('U YouTube vyber, jestli je video určené dětem.');
    if (/[<>]/.test(ytTitle)) e.push('Titulek nesmí obsahovat < ani >.');
    if (caption.length > LIMIT.caption) e.push('Popisek je delší než 2 200 znaků.');
    for (const p of ['instagram', 'facebook']) if (activeNets.includes(p) && !(over[p] || caption).trim()) e.push(`Chybí popisek pro ${NET[p].name}.`);
    if (!date || !time) e.push('Vyplň datum a čas.');
    else if (`${date}T${time}` <= `${pragueParts(new Date(Date.now() + 2 * 60000)).date}T${pragueParts(new Date(Date.now() + 2 * 60000)).time}`) e.push('Čas zveřejnění už je v minulosti.');
    return e;
  }

  async function submit() {
    const e = validate();
    setErrors(e);
    if (e.length) return;
    setBusy(true);
    try {
      const r = await api.post('posts/create', {
        drive_file_id: picked.id, lang, kind: images ? 'short' : kind, caption,
        ...(images ? { media_type: 'images', images: chosen } : {}),
        publish_at: `${date}T${time}`,
        thumbnail_drive_id: long ? thumbId : '',
        targets: activeNets.map((p) => ({ platform: p, title: p === 'youtube' ? ytTitle.trim() : undefined, caption: over[p] || undefined,
          format: p === 'facebook' && fbPost ? 'post' : undefined,
          ...(p === 'youtube' ? { privacy: ytPrivacy, made_for_kids: ytKids === true } : {}) })),
      });
      notify('ok', `Naplánováno na ${weekdayLabel(date)} ${date.split('-').reverse().slice(0, 2).map(Number).join('. ')}. v ${time}.` + (r.moved_to_vydane ? (images ? ' Složku jsem na Disku přesunul do „vydane“.' : ' Video jsem na Disku přesunul do „vydane“.') : ''));
      setVideo(null); setSet(null); setSetData(null); setChosen([]); setCaption(''); setOver({ youtube: '', instagram: '', facebook: '' }); setYtTitle(''); setYtPrivacy('public'); setYtKids(null); setTimeTouched(false);
      go('fronta');
    } catch (err) {
      setErrors([err.message]);
    } finally { setBusy(false); }
  }

  const thumbImg = (drive?.images || []).find((i) => i.id === thumbId);

  return (
    <>
      <header className="head">
        <div>
          <h1>{long ? 'Dlouhé video na YouTube' : images ? 'Příspěvek s obrázky' : 'Nový příspěvek'}</h1>
          <p className="sub">{long ? 'Video s miniaturou, titulkem a kapitolami na YouTube, případně i jako příspěvek na Facebook.' : images ? 'Obrázek nebo složka s grafikou a fotkami z Disku. Na Instagram jako příspěvek nebo karusel, na Facebook jako příspěvek s fotkami.' : 'Vyber video z Disku, sítě a čas. Zbytek obstará plánovač.'}</p>
        </div>
        <div className="pills">
          <div className="seg green" role="group" aria-label="Typ příspěvku">
            <button aria-pressed={kind === 'short'} onClick={() => switchKind('short')}>Short / Reel</button>
            <button aria-pressed={long} onClick={() => switchKind('long')}>Dlouhé video</button>
            <button aria-pressed={images} onClick={() => switchKind('images')}>Obrázky</button>
          </div>
          {langs.length > 1 && <div className="seg green" role="group" aria-label="Jazyk">
            {langs.map((l) => <button key={l} aria-pressed={lang === l} onClick={() => pickLang(l)}><Lang l={l} />{LANG_NAME[l] || l}</button>)}
          </div>}
        </div>
      </header>

      {loadErr && <div className="alert err">Nepodařilo se načíst data: {loadErr} <button className="btn btn-sm" onClick={load}>Zkusit znovu</button></div>}

      <div className="row">
        {images ? (
        <section className="card" aria-label="Obrázky" style={{ flex: '1 1 300px', maxWidth: 420 }}>
          <div className="card-head">
            <h2>{set ? set.name : 'Obrázky'}</h2>
            {set ? <button className="btn btn-sm" onClick={() => { setSet(null); setSetData(null); setChosen([]); }}>Vybrat jinou</button> : <span className="small muted">složky v „nevydane“ na Disku</span>}
          </div>
          {!drive && !loadErr && <Spinner />}
          {drive && !drive.configured && <div className="empty">Disk Google ještě není napojený.</div>}
          {drive?.configured && !set && ((drive.sets || []).length + (drive.images || []).length
            ? <div className="videos" role="list">
                {(drive.images || []).map((im) => (
                  <button key={im.id} role="listitem" className="vid" aria-pressed="false" onClick={() => pickImage(im)}>
                    <img src={thumbUrl(im.id, 240)} alt="" loading="lazy" />
                    <span><b>{im.name}</b><span className="muted" style={{ padding: 0 }}>1 obrázek · {im.folder}</span></span>
                  </button>
                ))}
                {drive.sets.map((st) => (
                  <button key={st.id} role="listitem" className="vid" aria-pressed="false" onClick={() => pickSet(st)}>
                    {st.cover ? <img src={thumbUrl(st.cover, 240)} alt="" loading="lazy" /> : <span className="thumb" style={{ display: 'grid', placeItems: 'center' }}><Icon n="folder" /></span>}
                    <span><b>{st.name}</b><span className="muted" style={{ padding: 0 }}>{st.count} obrázků · {st.folder}</span></span>
                  </button>
                ))}
              </div>
            : <div className="empty">Ve složce „nevydane“ teď nejsou žádné obrázky.<br />Buď jeden obrázek přímo v „nevydane“, nebo složka = jeden příspěvek (podsložky <b>prezentace</b> a <b>fotky</b>, text v <b>popisek.txt</b>).</div>)}
          {set && !setData && <Spinner />}
          {setData && (
            <>
              {!setData.images.length ? <div className="empty">Ve složce nejsou žádné obrázky.</div> : <ImagePicker data={setData} chosen={chosen} setChosen={setChosen} />}
              {!set.single && <div className="note"><Icon n="image" s={15} /><span>Vybráno {chosen.length} z max. 10. Pořadí = pořadí kliknutí. Instagram zobrazí všechny obrázky v poměru prvního; fotky jiného tvaru doplním světlým okrajem, nic se neořízne.</span></div>}
            </>
          )}
        </section>
        ) : (
        <section className="card" aria-label="Video" style={{ flex: '1 1 260px', maxWidth: long ? 400 : 340 }}>
          <div className="card-head">
            <h2>Video</h2>
            {video ? <button className="btn btn-sm" onClick={() => setVideo(null)}>Vybrat jiné</button> : <span className="small muted">ze složky „nevydane“ na Disku</span>}
          </div>
          {!drive && !loadErr && <Spinner />}
          {drive && !drive.configured && <div className="empty">Disk Google ještě není napojený.<br />Chybí klíč servisního účtu na serveru.</div>}
          {drive?.configured && !video && (list.length
            ? <div className="videos" role="list">
                {list.map((v) => (
                  <button key={v.id} role="listitem" className={'vid' + (long ? ' long' : '')} aria-pressed="false" onClick={() => pickVideo(v)}>
                    <img src={thumbUrl(v.id, 240)} alt="" loading="lazy" />
                    <span><b>{v.name}</b><span className="muted" style={{ padding: 0 }}>{fmtDur(v.duration_ms)} · {fmtSize(v.size)} · {v.folder}</span></span>
                  </button>
                ))}
              </div>
            : <div className="empty">Ve složkách „nevydane“ teď nejsou žádná {long ? 'dlouhá videa' : 'svislá videa'}.<br />Přidej je na Macu do <b>marketing/{long ? 'youtube' : 'reely'}/nevydane</b>.</div>)}
          {video && (
            <>
              <div className={'preview' + (long ? ' long' : '')} style={{ aspectRatio: long ? '16 / 9' : '9 / 16' }}>
                <img src={thumbUrl(video.id, 600)} alt={'Náhled: ' + video.name} style={{ height: '100%' }} />
                {video.duration_ms > 0 && <span className="dur">{fmtDur(video.duration_ms)}</span>}
              </div>
              <dl className="meta">
                <dt>Soubor</dt><dd>{video.name}</dd>
                <dt>Délka a formát</dt><dd>{fmtDur(video.duration_ms) || '–'} · {video.width && video.height ? `${video.width} × ${video.height}` : '–'}</dd>
                <dt>Velikost</dt><dd>{fmtSize(video.size)}</dd>
                <dt>Složka</dt><dd>{video.folder}/nevydane</dd>
              </dl>
              {long && (
                <div className="field inset">
                  <label className="label" htmlFor="thumb">Miniatura</label>
                  {thumbImg && <img src={thumbUrl(thumbImg.id, 400)} alt={'Miniatura ' + thumbImg.name} style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: 10 }} />}
                  <div className="input">
                    <select id="thumb" value={thumbId} onChange={(e) => setThumbId(e.target.value)}>
                      <option value="">Bez vlastní miniatury</option>
                      {(drive.images || []).map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
                    </select>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
        )}

        <div className="col" style={{ flex: '2 1 440px' }}>
          <section className="card" aria-label="Sítě">
            <div className="card-head"><h2>Kam to půjde</h2><span className="small muted">{activeNets.length} vybrané</span></div>
            <div className="grid3">
              {['youtube', 'instagram', 'facebook'].map((p) => {
                const acc = connected[p];
                const allowed = acc && allowedNet(p);
                const on = !!(allowed && nets[p]);
                return (
                  <button key={p} className="tile" aria-pressed={on} disabled={!allowed} onClick={() => setNets({ ...nets, [p]: !nets[p] })}>
                    <span className="top"><Badge p={p} /><span className="check">{on && <Icon n="check" s={15} />}</span></span>
                    <span><b>{p === 'youtube' ? (long ? 'YouTube' : 'YouTube Shorts') : images ? (p === 'instagram' ? (chosen.length > 1 ? 'Instagram karusel' : 'Instagram příspěvek') : 'Facebook příspěvek') : p === 'facebook' && fbPost ? 'Facebook příspěvek' : NET[p].name + ' Reels'}</b>
                      <small>{acc ? acc.display_name : 'Nepřipojeno'}{!acc ? '' : long && p === 'instagram' ? ' · jen Reels' : images && p === 'youtube' ? ' · jen videa' : !images && p === 'instagram' ? ' · i v mřížce profilu' : ''}</small></span>
                  </button>
                );
              })}
            </div>
            {!Object.keys(connected).length && <div className="note"><Icon n="info" s={15} />Zatím není připojená žádná síť. <a href="#/ucty">Připojit účty</a></div>}
            {kind === 'short' && nets.facebook && connected.facebook && (
              <div className="pills" role="group" aria-label="Video na Facebook jako">
                <span className="small muted">Na Facebook jako:</span>
                <div className="seg">
                  <button aria-pressed={fbFormat === 'reel'} onClick={() => setFbFormat('reel')}>Reel</button>
                  <button aria-pressed={fbFormat === 'post'} onClick={() => setFbFormat('post')}>Příspěvek s videem</button>
                </div>
              </div>
            )}
            {long && connected.facebook && <div className="note"><Icon n="info" s={15} />Dlouhé video jde na Facebook jako běžný příspěvek s videem (Reel smí mít max. 90 s).</div>}
            {kind === 'short' && langs.length > 0 && <div className="note"><Icon n="info" s={15} />TikTok nahraješ ručně v TikTok Studiu a zapneš štítek „Obsah vytvořený AI“.</div>}
          </section>

          {(!long || activeNets.includes('facebook')) && (
            <section className="card" aria-label="Popisek">
              <h2>{long ? 'Popisek pro Facebook' : 'Popisek'}</h2>
              {!long && <div className="seg" role="tablist" aria-label="Popisek pro síť" style={{ alignSelf: 'flex-start' }}>
                {(images ? ['common', 'instagram', 'facebook'] : ['common', 'youtube', 'instagram', 'facebook']).map((t) => (
                  <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>
                    {t === 'common' ? 'Společný' : NET[t].name}{t !== 'common' && over[t] && <span className="mod" aria-label="vlastní text" />}
                  </button>
                ))}
              </div>}
              {tab === 'common'
                ? <><label className="sr" htmlFor="cap">Společný popisek</label>
                    <textarea id="cap" className="text" value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Háček v první větě, pak krátké vysvětlení a výzva ke sdílení. Hashtagy 3–5." /></>
                : <><label className="sr" htmlFor="ov">Popisek pro {NET[tab].name}</label>
                    <textarea id="ov" className="text" value={over[tab]} onChange={(e) => setOver({ ...over, [tab]: e.target.value })} placeholder={'Prázdné = použije se společný popisek.' + (tab === 'youtube' ? ' Na YouTube se popisek použije jako popis videa.' : '')} /></>}
              <div className="card-head">
                {langs.length > 0 ? <span className="note"><Icon n="info" s={15} />Na Instagram a Facebook bez odkazu, srma.cz patří do bia.</span> : <span className="note"><Icon n="info" s={15} />{images && setData?.caption ? 'Text jsem načetl ze souboru popisek.txt.' : 'Na Instagramu odkazy v popisku nejsou klikací.'}</span>}
                <Counter n={(tab === 'common' ? caption : over[tab]).length} max={LIMIT.caption} />
              </div>
            </section>
          )}

          {!images && <section className="card" aria-label="YouTube">
            <h2>{long ? 'Titulek a popis' : 'Titulek pro YouTube'}</h2>
            <div className="field">
              <label className="label" htmlFor="yt">Titulek</label>
              <div className="input"><input id="yt" value={ytTitle} maxLength={120} onChange={(e) => setYtTitle(e.target.value)} placeholder="Co divák získá, ideálně s hledaným výrazem" /><Counter n={ytTitle.length} max={LIMIT.ytTitle} /></div>
            </div>
            {long && (
              <div className="field">
                <label className="label" htmlFor="desc">Popis s kapitolami</label>
                <textarea id="desc" className="text" style={{ minHeight: 200 }} value={over.youtube} onChange={(e) => setOver({ ...over, youtube: e.target.value })}
                  placeholder={'O čem video je (2–3 věty).\n\n0:00 Úvod\n0:25 …\n\nProcvič si to zdarma: www.srma.cz'} />
                <div className="card-head"><span className="note">Kapitoly YouTube pozná podle časů, první musí být 0:00.</span><Counter n={over.youtube.length} max={LIMIT.ytDesc} /></div>
              </div>
            )}
            <div className="field">
              <span className="label">Viditelnost na YouTube</span>
              <div className="pills" role="group" aria-label="Viditelnost na YouTube">
                {[['public', 'Veřejné'], ['unlisted', 'Neveřejné (jen s odkazem)'], ['private', 'Soukromé']].map(([v, l]) => (
                  <button key={v} className="pill" aria-pressed={ytPrivacy === v} onClick={() => setYtPrivacy(v)}>{l}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <span className="label">Je video určené dětem?</span>
              <div className="pills" role="group" aria-label="Je video určené dětem?">
                <button className="pill" aria-pressed={ytKids === false} onClick={() => setYtKids(false)}>Ne, není určené dětem</button>
                <button className="pill" aria-pressed={ytKids === true} onClick={() => setYtKids(true)}>Ano, je určené dětem</button>
              </div>
            </div>
            <div className="note"><Icon n="info" s={15} /><span>Nahráním videa na YouTube souhlasíš se <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">Smluvními podmínkami YouTube</a>. Video se nahraje na kanál připojený v Účtech.</span></div>
          </section>}

        </div>

        <aside className="col" aria-label="Čas a souhrn" style={{ flex: '1 1 300px', maxWidth: 420 }}>
          <section className="card" aria-label="Kdy zveřejnit">
            <div className="card-head"><h2>Kdy zveřejnit</h2><span className="small muted">Čas v Praze</span></div>
            <p className="small muted" style={{ margin: 0 }}>Vysílací plán projektu {project?.name}, týden od {shortDate(mondayOf(date || today))}</p>
            <Slots project={project} posts={planned} date={date} time={time} onPick={(d, t) => { setDate(d); setTime(t); setTimeTouched(true); }} />
            <p className="small muted" style={{ margin: 0 }}>Tmavé pole je tvůj slot, barevná jsou už obsazená, čárkovaná jsou volná.</p>
            <div className="grid2">
              <div className="field">
                <label className="label" htmlFor="d">Datum</label>
                <div className="input"><Icon n="cal" /><input id="d" type="date" value={date} min={today} onChange={(e) => { setDate(e.target.value); setTimeTouched(true); }} /></div>
              </div>
              <div className="field">
                <label className="label" htmlFor="t">Čas</label>
                <div className="input"><Icon n="clock" /><input id="t" type="time" value={time} onChange={(e) => { setTime(e.target.value); setTimeTouched(true); }} /></div>
              </div>
            </div>
            <div className="pills">
              <span className="label" style={{ marginRight: 4 }}>Rychlá volba</span>
              {quick.map((q) => (
                <button key={q.d} className="pill" aria-pressed={date === q.d && time === q.t} onClick={() => { setDate(q.d); setTime(q.t); }}>{q.label}</button>
              ))}
            </div>
            <div className="note"><Icon n="clock" s={15} />{project?.default_time ? `Výchozí čas projektu: ${project.default_time}. Změníš ho v Účtech.` : 'Výchozí čas: němčina 15:30, angličtina 19:30. Při změně jazyka se čas přepne sám.'}</div>
          </section>
          <section className="card ready" aria-label="Souhrn">
            <h2>{picked ? 'Připraveno k naplánování' : images ? 'Vyber složku s obrázky' : 'Vyber video'}</h2>
            {picked && <p style={{ margin: 0, fontWeight: 600, overflowWrap: 'anywhere' }}>{(!images && ytTitle.trim()) || picked.name}</p>}
            <div className="summary">
              {activeNets.map((p) => <Badge key={p} p={p} size={28} />)}
              <Lang l={lang} />
              <span>{images ? `Obrázky (${chosen.length})` : long ? 'Dlouhé video' : 'Short'}</span>
            </div>
            <p className="when">{date ? `${weekdayLabel(date)} ${date.split('-').reverse().slice(0, 2).map(Number).join('. ')}.` : ''} v {time}</p>
            {errors.length > 0 && <div className="alert err" role="alert">{errors.map((e) => <div key={e}>{e}</div>)}</div>}
            <button className="btn btn-primary" onClick={submit} disabled={busy || !picked || (images && !chosen.length) || project?.role === 'viewer'}>
              {busy ? <Spinner /> : <Icon n="send" s={17} />}Naplánovat
            </button>
          </section>
        </aside>
      </div>
    </>
  );
}
