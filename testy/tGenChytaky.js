// Nekonečné úrovně: chyták nesmí dát jinou správnou větu (30 úrovní × 10 vět na sekci).
// EN: was/were + -ing, has/have never + příčestí, used to + inf – chytákem nesmí být prostý minulý čas téhož slovesa
// ES: haber + příčestí – chytákem nesmí být pretérito téže osoby; estar + gerundium – ani přítomný čas téže osoby
// DE: zjišťovací otázka s „ich“ (Suche ich…?) je nepřirozená
module.exports = async (p) => {
  await p.reload({ waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1500));
  const r = await p.evaluate(() => {
    const c = ACTIVE_COURSE;
    const verbs = typeof EN_VERBS !== 'undefined' ? EN_VERBS : typeof ES_VERBS !== 'undefined' ? ES_VERBS : [];
    const bad = [];
    let n = 0;
    for (const s of SECTIONS_DATA) for (let k = 1; k <= 30; k++) {
      const l = buildGeneratedLesson(`gen-${s.id}-${k}`);
      for (const e of l.exercises) {
        n++;
        const t = e.correctGerman.map((x) => x.toLowerCase());
        const ds = e.tiles.filter((x) => /-d-\d+$/.test(x.id)).map((x) => x.text.toLowerCase());
        const hit = (d) => bad.push(`${l.id} | ${e.czechPrompt} | ${e.correctGerman.join(' ')} | ${d}`);
        if (typeof EN_VERBS !== 'undefined') {
          for (const v of verbs) for (const d of ds) {
            if (d !== v.past) continue;
            const i = t.indexOf(v.ing), j = t.indexOf(v.pp), b = t.indexOf(v.base);
            if (i > 0 && /^(was|were)$/.test(t[i - 1])) hit(d);
            if (j > 1 && t[j - 1] === 'never' && /^(has|have)$/.test(t[j - 2])) hit(d);
            if (b > 0 && t[b - 1] === 'used to') hit(d);
          }
        } else if (typeof ES_VERBS !== 'undefined') {
          for (const v of verbs) for (const d of ds) {
            const perf = t.find((x) => v.part && x.endsWith(' ' + v.part));
            if (perf && v.pret && v.pret[['he', 'has', 'ha', 'hemos', 'habéis', 'han'].indexOf(perf.split(' ')[0])] === d) hit(d);
            const g = v.ger ? t.indexOf(v.ger) : -1;
            if (g > 0 && v.es[['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'].indexOf(t[g - 1])] === d) hit(d);
          }
        } else if (e.czechPrompt.endsWith('?') && t[1] === 'ich') hit('otázka s ich');
      }
    }
    return { c, n, bad };
  });
  console.log('GEN', r.c, r.n, 'vět, problémových', r.bad.length, r.bad.slice(0, 5));
  if (r.n < 1500) throw new Error('málo vygenerovaných vět: ' + r.n);
  if (r.bad.length) throw new Error('chyták dává správnou větu: ' + r.bad[0]);
};
