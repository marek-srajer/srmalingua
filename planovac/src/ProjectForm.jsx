import React, { useState } from 'react';
import { api, Icon, Spinner } from './ui.jsx';

// Nový projekt: název, složka na Disku a výchozí čas zveřejnění. Účty se připojí potom v Účtech.
export default function ProjectForm({ notify, onCreated }) {
  const [name, setName] = useState('');
  const [folder, setFolder] = useState('');
  const [time, setTime] = useState('18:00');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setErr('');
    try {
      await api.post('projects/create', { name: name.trim(), drive_folder: folder.trim(), default_time: time });
      notify('ok', `Projekt ${name.trim()} je založený. Teď připoj jeho sítě.`);
      onCreated();
    } catch (x) { setErr(x.message); } finally { setBusy(false); }
  }

  return (
    <>
      <header className="head"><div><h1>Nový projekt</h1><p className="sub">Každý projekt má vlastní sítě, složku na Disku a frontu.</p></div></header>
      <form className="card" onSubmit={submit} style={{ maxWidth: 620 }}>
        <div className="field">
          <label className="label" htmlFor="pn">Název projektu</label>
          <div className="input"><input id="pn" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} placeholder="např. Charm Reality" autoFocus /></div>
        </div>
        <div className="field">
          <label className="label" htmlFor="pf">Složka na Disku Google</label>
          <div className="input"><Icon n="folder" style={{ color: 'var(--brand)' }} /><input id="pf" value={folder} onChange={(e) => setFolder(e.target.value)} placeholder="https://drive.google.com/drive/folders/…" /></div>
          <span className="small muted">Ve složce musí být podsložky <b>nevydane</b> a <b>vydane</b>. Nasdílej ji jako Editor servisnímu účtu (najdeš ho v Účtech u Disku Google). Můžeš doplnit i později.</span>
        </div>
        <div className="field" style={{ maxWidth: 220 }}>
          <label className="label" htmlFor="pt">Výchozí čas zveřejnění</label>
          <div className="input"><Icon n="clock" style={{ color: 'var(--brand)' }} /><input id="pt" type="time" value={time} onChange={(e) => setTime(e.target.value)} /></div>
        </div>
        <div className="note"><Icon n="info" s={15} /><span>Do <b>nevydane</b> dávej videa (Reels, Shorts, YouTube) nebo složky s obrázky. Složka s obrázky = jeden příspěvek: grafika ve složce <b>prezentace</b>, fotky ve složce <b>fotky</b> a text v souboru <b>popisek.txt</b>.</span></div>
        {err && <div className="alert err" role="alert">{err}</div>}
        <div><button className="btn btn-primary" type="submit" disabled={busy || name.trim().length < 2}>{busy ? <Spinner /> : <Icon n="plus" s={17} />}Založit projekt</button></div>
      </form>
    </>
  );
}
