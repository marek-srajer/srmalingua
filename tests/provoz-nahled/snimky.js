// Snímky náhledu: node tests/provoz-nahled/snimky.js <výstupní složka>  (server.py musí běžet na 8766)
const puppeteer = require('/opt/npm-tools/node_modules/puppeteer');
const out = process.argv[2];
(async () => {
  const b = await puppeteer.launch({ args: ['--no-sandbox'] });
  const shot = async (name, hash, w, theme, h = 900) => {
    const p = await b.newPage(); await p.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    await p.evaluateOnNewDocument((t) => localStorage.setItem('pv_theme', t), theme);
    const err = []; p.on('pageerror', (e) => err.push(e.message)); p.on('console', (m) => m.type() === 'error' && err.push(m.text()));
    await p.goto('http://127.0.0.1:8766/#' + hash, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 400));
    await p.screenshot({ path: `${out}/${name}.png`, fullPage: true });
    console.log(name, err.length ? err : 'ok'); await p.close();
  };
  for (const t of ['hlidac', 'cisla', 'ucitele', 'site', 'hlaseni']) await shot(t + '-1360', t, 1360, 'light');
  await shot('hlidac-390', 'hlidac', 390, 'light', 800); await shot('ucitele-390', 'ucitele', 390, 'light', 800);
  await shot('hlidac-1360-tmavy', 'hlidac', 1360, 'dark'); await shot('cisla-1360-tmavy', 'cisla', 1360, 'dark');
  await b.close();
})();
