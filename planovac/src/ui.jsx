import React from 'react';

// ---------- API ----------
export class ApiError extends Error {
  constructor(msg, status) { super(msg); this.status = status; }
}

async function call(method, route, body) {
  const res = await fetch('/api/?r=' + route, {
    method,
    credentials: 'same-origin',
    headers: method === 'POST' ? { 'Content-Type': 'application/json', 'X-Planovac': '1' } : {},
    body: method === 'POST' ? JSON.stringify(body || {}) : undefined,
  });
  let data = {};
  try { data = await res.json(); } catch { /* prázdná odpověď */ }
  if (!res.ok) {
    if (res.status === 401 && route !== 'login') window.dispatchEvent(new Event('planovac:logout'));
    throw new ApiError(data.error || 'Chyba ' + res.status, res.status);
  }
  return data;
}
export const api = { get: (r) => call('GET', r), post: (r, b) => call('POST', r, b) };
export const thumbUrl = (id, w = 320) => `/api/?r=drive/thumb&id=${encodeURIComponent(id)}&w=${w}`;

// ---------- formátování ----------
export const TZ = 'Europe/Prague';
export function fmtSize(b) {
  if (!b) return '–';
  return b > 1048576 ? (b / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.round(b / 1024) + ' kB';
}
export function fmtDur(ms) {
  if (!ms) return '';
  const s = Math.round(ms / 1000);
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
// "2026-11-20 14:30:00" (UTC) → Date
export const utcDate = (s) => (s ? new Date(s.replace(' ', 'T') + 'Z') : null);
const DAYS = ['ne', 'po', 'út', 'st', 'čt', 'pá', 'so'];
export function pragueParts(d) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short' })
    .formatToParts(d).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
}
export function fmtWhen(d) {
  if (!d) return { day: '–', time: '' };
  const { date, time } = pragueParts(d);
  const today = pragueParts(new Date()).date;
  const tomorrow = pragueParts(new Date(Date.now() + 864e5)).date;
  const yesterday = pragueParts(new Date(Date.now() - 864e5)).date;
  const [y, m, dd] = date.split('-').map(Number);
  const wd = DAYS[new Date(Date.UTC(y, m - 1, dd)).getUTCDay()];
  const day = date === today ? 'Dnes' : date === tomorrow ? 'Zítra' : date === yesterday ? 'Včera' : `${wd[0].toUpperCase() + wd.slice(1)} ${dd}. ${m}.`;
  return { day, time };
}
export function weekdayLabel(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const wd = DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return wd[0].toUpperCase() + wd.slice(1);
}

// ---------- ikony (styl Lucide, obrys 2 px) ----------
const P = {
  plus: <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
  list: <><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></>,
  cal: <><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>,
  check: <polyline points="20 6 9 17 4 12" />,
  alert: <><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></>,
  info: <><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></>,
  chev: <polyline points="6 9 12 15 18 9" />,
  refresh: <><polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" /></>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></>,
  send: <><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></>,
  trash: <><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /></>,
  ext: <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></>,
  folder: <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />,
};
export const Icon = ({ n, s = 18, style }) => (
  <svg className="i" width={s} height={s} viewBox="0 0 24 24" aria-hidden="true" style={style}>{P[n]}</svg>
);

export const NET = {
  youtube: { short: 'YT', name: 'YouTube' },
  instagram: { short: 'IG', name: 'Instagram' },
  facebook: { short: 'FB', name: 'Facebook' },
  tiktok: { short: 'TT', name: 'TikTok' },
};
export const TARGET_STATE = {
  pending: ['#55607A', 'čeká'], uploading: ['#1F4FBF', 'nahrává se'], processing: ['#1F4FBF', 'zpracovává se'],
  published: ['#0B6B52', 'zveřejněno'], error: ['#B3261E', 'chyba'],
};
// Barva projektu: v databázi žádná není, takže pevně podle id (1 SrmaLingua, 2 Charm Reality, 3 Mapcap, 4 Ringbreak; všechny mají kontrast aspoň 4,5:1 s bílým textem).
const PROJECT_COLORS = ['#0F7B5F', '#55607A', '#2450D8', '#B4410E', '#7A3FB0', '#A02560', '#0B6A86', '#7A5A00'];
export const projectColor = (id) => PROJECT_COLORS[(Math.max(1, Number(id) || 1) - 1) % PROJECT_COLORS.length];
// Vysílací časy: výchozí časy projektů (u jazyků bez vlastního času podle jazyka) + časy skutečných příspěvků.
export const LANG_TIME = { de: '15:30', en: '19:30', es: '17:30' };
export function slotTimes(projects, postTimes) {
  const t = new Set(postTimes);
  (projects || []).forEach((p) => { if (p.default_time) t.add(p.default_time); else (p.langs || []).forEach((l) => LANG_TIME[l] && t.add(LANG_TIME[l])); });
  return [...t].sort();
}
export const shortDate = (date) => { const [, m, d] = date.split('-').map(Number); return `${d}. ${m}.`; };
export const addDays = (date, n) => { const [y, m, d] = date.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
export const mondayOf = (date) => { const [y, m, d] = date.split('-').map(Number); return addDays(date, -((new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7)); };
export function Badge({ p, size = 34, state }) {
  const st = state && TARGET_STATE[state];
  return (
    <span className={'badge b-' + p} style={{ width: size, height: size, fontSize: size < 26 ? 9 : 12 }} title={st ? `${NET[p].name}: ${st[1]}` : NET[p].name}>
      {NET[p].short}
      {st && <span className="st" style={{ background: st[0] }} aria-label={`${NET[p].name}: ${st[1]}`} />}
    </span>
  );
}
export const Lang = ({ l }) => ({ de: 'NJ', en: 'AJ', es: 'ŠJ' }[l] ? <span className={'lang lang-' + l}>{{ de: 'NJ', en: 'AJ', es: 'ŠJ' }[l]}</span> : null);
export const Spinner = () => <span className="spinner" role="status" aria-label="Načítám" />;

export function Toast({ toast, onClose }) {
  React.useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(onClose, toast.kind === 'err' ? 9000 : 5000);
    return () => clearTimeout(t);
  }, [toast, onClose]);
  if (!toast) return null;
  return (
    <div className={'toast ' + toast.kind} role="status">
      <Icon n={toast.kind === 'err' ? 'alert' : 'check'} style={{ color: toast.kind === 'err' ? 'var(--coral)' : 'var(--brand)' }} />
      <span style={{ flex: 1 }}>{toast.text}</span>
      <button className="icon-btn" style={{ width: 32, height: 32 }} onClick={onClose} aria-label="Zavřít">×</button>
    </div>
  );
}
