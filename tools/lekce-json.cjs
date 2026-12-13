// Názvy lekcí a české zadání vět pro provoz.srma.cz („Kde lidé odpadají“): spustí dist/app.js + dist/kurzy/<id>.js
// ve vm s prázdnými náhradami prohlížeče a zapíše dist/api/lekce.json { "<id ve statistice>": {t, level, s: [věta 1…]} }.
// Id ve statistice: němčina bez předpony (l1), ostatní s předponou jazyka (en-en1). Spouští build-production.py.
const vm = require('vm');
const fs = require('fs');
const path = require('path');
const dist = process.argv[2];
const stub = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : stub), apply: () => stub, construct: () => stub, has: () => true });
const out = {};
for (const c of fs.readdirSync(path.join(dist, 'kurzy')).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3))) {
  const store = { getItem: () => null, setItem() {}, removeItem() {} };
  const ctx = { console, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, localStorage: store, sessionStorage: store,
    navigator: { userAgent: 'node', language: 'cs' }, location: { search: '?kurz=' + c, hostname: 'build', pathname: '/', href: 'build', hash: '' },
    React: stub, ReactDOM: stub, document: stub, speechSynthesis: stub, fetch: () => new Promise(() => {}),
    matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {}, removeEventListener() {}, dispatchEvent() {},
    Intl, URLSearchParams, Date, Math, JSON, __SRMA_COURSE: c };
  ctx.window = ctx;
  ctx.self = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(dist, 'app.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(dist, 'kurzy', c + '.js'), 'utf8'), ctx);
  const lessons = vm.runInContext('LESSONS_DATA', ctx);
  for (const l of lessons) {
    out[c === 'de' ? l.id : c + '-' + l.id] = { t: l.title, level: l.level, s: l.exercises.map((e) => e.czechPrompt) };
  }
}
if (Object.keys(out).length < 100) throw new Error('lekce-json: málo lekcí (' + Object.keys(out).length + ')');
fs.writeFileSync(path.join(dist, 'api', 'lekce.json'), JSON.stringify(out));
console.log('Lekce pro Provoz: ' + Object.keys(out).length);
