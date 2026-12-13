// SrmaLingua – vygeneruje public/tailwind.css ze tříd použitých v n_m_ina_2000.tsx a build-production.py.
// Spuštění (v kořeni projektu): npm install puppeteer && node tools/generate-tailwind.js
// Používá Tailwind Play CDN 3.4.17 (tools/tailwind-play-3.4.17.js) v neviditelném Chrome – stejný engine, jaký web používal dřív.
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const root = path.join(__dirname, '..');
const tw = fs.readFileSync(path.join(__dirname, 'tailwind-play-3.4.17.js'), 'utf8');
const src = fs.readFileSync(path.join(root, 'n_m_ina_2000.tsx'), 'utf8') + '\n' + fs.readFileSync(path.join(root, 'build-production.py'), 'utf8');
const toks = new Set(src.split(/[\s"'`{}()<>;,\\]+/).filter((t) => t.length > 0 && t.length < 120 && /^[!-~]+$/.test(t)));
(async () => {
  const b = await puppeteer.launch();
  const p = await b.newPage();
  await p.setContent('<!doctype html><html><head></head><body><div id="x"></div></body></html>');
  await p.addScriptTag({ content: tw });
  await p.evaluate(() => { tailwind.config = { darkMode: 'class' }; });
  await p.evaluate((list) => { document.getElementById('x').className = list.join(' '); }, [...toks]);
  await new Promise((r) => setTimeout(r, 3000));
  const css = await p.evaluate(() => [...document.querySelectorAll('style')].map((s) => s.textContent).join('\n'));
  fs.writeFileSync(path.join(root, 'public', 'tailwind.css'), css);
  console.log('public/tailwind.css:', css.length, 'bajtů');
  await b.close();
})();
