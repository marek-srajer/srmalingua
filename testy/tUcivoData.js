// Datový kontrakt školního režimu: SCHOOL_TOPICS (en) + generateSentenceSpecs(…, only). Čistý node, bez prohlížeče.
const vm = require('vm'), fs = require('fs'), path = require('path');
const dist = path.join(__dirname, '..', 'dist');
const stub = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : stub), apply: () => stub, construct: () => stub, has: () => true });
function load(c) {
  const store = { getItem: () => null, setItem() {}, removeItem() {} };
  const ctx = { console, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, localStorage: store, sessionStorage: store,
    navigator: { userAgent: 'node', language: 'cs' }, location: { search: '?kurz=' + c, hostname: 'build', pathname: '/', href: 'build', hash: '' },
    React: stub, ReactDOM: stub, document: stub, speechSynthesis: stub, fetch: () => new Promise(() => {}),
    matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {}, removeEventListener() {}, dispatchEvent() {},
    Intl, URLSearchParams, Date, Math, JSON, __SRMA_COURSE: c };
  ctx.window = ctx; ctx.self = ctx; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(dist, 'app.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(dist, 'kurzy', c + '.js'), 'utf8'), ctx);
  return ctx;
}
const ev = (ctx, s) => vm.runInContext(s, ctx);
const ok = (c, m) => { if (!c) throw new Error('UCIVODATA: ' + m); };
for (const c of ['de', 'es']) {
  const t = ev(load(c), 'SCHOOL_TOPICS');
  ok(Array.isArray(t) && t.length === 0, c + ' SCHOOL_TOPICS má být []');
}
// příznak COURSES.<id>.school (úvodní karta, ?ucivo) musí odpovídat viditelným tématům na ostrém webu
for (const c of ['de', 'en', 'es']) {
  const x = load(c);
  ok((ev(x, `COURSES.${c}.school`) === true) === (ev(x, "schoolTopicsFor({isAdmin:false,host:'www.srma.cz'})").length > 0), c + ': COURSES.school nesedí s viditelnými tématy');
}
const en = load('en');
const topics = ev(en, 'SCHOOL_TOPICS');
const lessons = ev(en, 'LESSONS_DATA');
ok(topics.length === 42, 'témat ' + topics.length);
const ids = new Set();
for (const t of topics) {
  ok(/^[a-z0-9-]{2,24}$/.test(t.id) && !ids.has(t.id), 'id ' + t.id);
  ids.add(t.id);
  for (const k of ['title', 'grade', 'explain', 'example']) ok(typeof t[k] === 'string' && t[k], t.id + ' bez ' + k);
  ok(t.group === 'casy' || t.group === 'dalsi', t.id + ' group');
  for (const l of t.levels) ok(lessons.some((x) => x.id === l), t.id + ' neznámá úroveň ' + l);
  if (t.gen) ok(ev(en, `generateSentenceSpecs('A2','t',5,new Set(),${JSON.stringify(t.gen)})`).length === 5, t.id + ' gen');
  if (t.overeno) ok(t.levels.length * 10 + (t.gen ? 1e9 : 0) + (t.extra || []).length >= 30, t.id + ' má málo vět');
}
ok(ev(en, "generateSentenceSpecs('A2','t',5,new Set(),['nesmysl'])").length === 0, 'neznámý vzorec má vrátit []');
ok(ev(en, "generateSentenceSpecs('A1','t',5)").length === 5, 'bez only beze změny');
// generátor s only opravdu omezí vzorce (spec nese formulaLabel z PATTERN_INFO)
const canLbl = ev(en, 'PATTERN_INFO.can.label');
const onlyCan = ev(en, "generateSentenceSpecs('A2','t',10,new Set(),['can'])");
ok(onlyCan.length === 10 && onlyCan.every((s) => s.formulaLabel === canLbl), 'only can má dát jen vzorec can');
ok(JSON.stringify(onlyCan) !== JSON.stringify(ev(en, "generateSentenceSpecs('A2','t',10)")), 'only má změnit výstup');

// Task 2: jádro školního režimu (app/20-ucivo.tsx)
const sig = (l) => JSON.stringify(l.exercises.map((e) => [e.id, e.correctGerman]));
const l1 = ev(en, "buildSchoolLesson('ucivo-en-past-simple-1')");
ok(l1 && l1.exercises.length === 10, 'lekce 1 má 10 cvičení');
ok(l1.exercises.every((e) => /^en1[235]-ex-\d+$/.test(e.id)), 'lekce 1 = převzatá cvičení s původními id');
ok(sig(l1) === sig(ev(en, "buildSchoolLesson('ucivo-en-past-simple-1')")), 'stejné id → stejné věty');
for (const k of ['2', '3', 'test']) {
  const l = ev(en, `buildSchoolLesson('ucivo-en-past-simple-${k}')`);
  ok(l && l.exercises.length === 10 && new Set(l.exercises.map((e) => e.id)).size === 10, k + ' má 10 různých cvičení');
  ok(sig(l) === sig(ev(en, `buildSchoolLesson('ucivo-en-past-simple-${k}')`)), k + ' deterministická');
  ok(/lekce|test/.test(l.title) && l.level && l.sectionId, k + ' pole lekce');
}
// can: 1 převzatá úroveň → lekce 2 a 3 z nových vět (extra), id <lekce>-ex-N
const can3 = ev(en, "buildSchoolLesson('ucivo-en-can-3')");
ok(can3.exercises.length === 10 && can3.exercises.every((e) => /^ucivo-en-can-3-ex-\d+$/.test(e.id)), 'can lekce 3 z extra');
const z1 = ev(en, "buildSchoolLesson('ucivo-en-can-znovu-1')"), z2 = ev(en, "buildSchoolLesson('ucivo-en-can-znovu-2')");
ok(z1.exercises.length === 10 && sig(z1) !== sig(z2), 'znovu-k = nové věty');
for (const bad of ['ucivo-en-nic-1', 'ucivo-en-can-4', 'ucivo-de-can-1', 'gen-sec-1-1', 'ucivo-en-can-1-ex-1', ''])
  ok(ev(en, `buildSchoolLesson(${JSON.stringify(bad)})`) === null, 'má být null: ' + bad);
const vis = (o) => ev(en, `schoolTopicsFor(${JSON.stringify(o)})`).map((t) => t.id);
const live = vis({ isAdmin: false, host: 'www.srma.cz' });
ok(live.length === 42 && live.every((id) => topics.find((t) => t.id === id).overeno), 'ostrý web jen overeno: ' + live);
// Task 7: neověřená témata mají ≥ 30 vět, nové věty (extra) se sestaví a nekopírují převzaté
const unver = topics; // od 3. 12. 2026 jsou ověřená všechna témata – kontrola poolu platí pro každé
ok(unver.length === 42, 'témat ' + unver.length);
for (const t of unver) {
  const q = `SCHOOL_TOPICS.find((x) => x.id === ${JSON.stringify(t.id)})`;
  const pool = ev(en, `schoolTopicPool(${q})`);
  ok(pool.length >= 30, t.id + ' má jen ' + pool.length + ' vět');
}
// všechna témata: lekce 1–3 z vlastních vět (ne z generátoru), bez zdvojené věty (uvnitř tématu i napříč tématy), extra ve správném tvaru
const seenCz = new Map();
for (const t of topics) {
  ok(ev(en, `schoolTopicPool(SCHOOL_TOPICS.find((x) => x.id === ${JSON.stringify(t.id)}))`).length >= 30, t.id + ' má méně než 30 vlastních vět');
  const cz = ['1', '2', '3'].flatMap((k) => ev(en, `buildSchoolLesson('ucivo-en-${t.id}-${k}')`).exercises.map((e) => e.czechPrompt));
  ok(new Set(cz).size === cz.length, t.id + ' má zdvojenou větu');
  for (const c of cz) {
    ok(!seenCz.has(c), `věta „${c}“ je v tématu ${t.id} i ${seenCz.get(c)}`);
    seenCz.set(c, t.id);
  }
  for (const s of t.extra || []) {
    const texts = new Set(s.de.map((w) => w.text));
    ok(s.cz && s.de.length >= 2 && s.de.some((w) => w.pos === 'verb') && s.distractors.length >= 1, t.id + ' špatná věta: ' + s.cz);
    ok(s.distractors.every((d) => d.text && !texts.has(d.text)), t.id + ' chyták = kartička věty: ' + s.cz);
    ok(s.formula && s.rule, t.id + ' věta bez vzorce: ' + s.cz);
  }
  for (const k of ['1', '2', '3', 'test']) {
    const l = ev(en, `buildSchoolLesson('ucivo-en-${t.id}-${k}')`);
    ok(l && l.exercises.length === 10 && l.exercises.every((e) => e.correctGerman.length && e.tiles.length > e.correctGerman.length), t.id + ' lekce ' + k);
  }
}
// neověřené téma (kopie passive): ostrý web skryje, test a Admin vidí
ev(en, "SCHOOL_TOPICS.push({...SCHOOL_TOPICS.find((x) => x.id === 'passive'), id: 'nov', overeno: false})");
ok(!vis({ isAdmin: false, host: 'www.srma.cz' }).includes('nov'), 'neověřené na ostrém webu skryté');
ok(vis({ isAdmin: false, host: 'test.srma.cz' }).includes('nov') && vis({ isAdmin: true, host: 'www.srma.cz' }).includes('nov'), 'test/admin vidí neověřená');
// téma s < 30 větami a bez generátoru je skryté i pro Admina
ev(en, "SCHOOL_TOPICS.push({id:'zz',title:'Z',group:'dalsi',grade:'',explain:'',example:'',levels:['en1'],extra:[],overeno:false})");
ok(!vis({ isAdmin: true, host: 'test.srma.cz' }).includes('zz'), 'téma s < 30 větami skryté i pro Admina');
// jazyk: druhý kurz se 2 tématy funguje bez změny jádra
const de = load('de');
ev(de, "SCHOOL_TOPICS.push({id:'x',title:'X',group:'casy',grade:'',explain:'',example:'',levels:LESSONS_DATA.slice(0,3).map(l=>l.id),overeno:true},{id:'y',title:'Y',group:'dalsi',grade:'',explain:'',example:'',levels:[LESSONS_DATA[0].id],gen:['svo'],overeno:true})");
const dx = ev(de, "buildSchoolLesson('ucivo-de-x-1')");
ok(dx && dx.exercises.length === 10, 'de téma x lekce 1');
ok(ev(de, "buildSchoolLesson('ucivo-de-y-3')").exercises.length === 10, 'de téma y lekce 3 z generátoru');
ok(ev(de, "schoolTopicsFor({isAdmin:false,host:'www.srma.cz'})").length === 2, 'de obě témata viditelná');
console.log('UCIVODATA ok');
