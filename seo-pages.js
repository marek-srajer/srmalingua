// SrmaLingua – statické stránky pro vyhledávače (slovíčka A1–B2, der/die/das, slovosled V2).
// Funkce buildSeoPages(zdroj) dostane text aplikace (TSX nebo hotový index.html) a vrátí
// { 'cesta/index.html': html }. Stejný kód běží v build-production.py (Node) i v prohlížeči.

// --- Gramatické stránky (texty stejné jako úvody k úrovním v aplikaci) ---
var GRAMMAR = [
  {
    path: 'perfektum/', nav: 'Perfektum',
    title: 'Perfektum v němčině – minulý čas s haben a sein',
    desc: 'Jak tvořit německé perfektum: haben nebo sein na 2. místě, příčestí (gekauft, gegangen) na konci. Pravidla, příklady a chyby. Procvič zdarma.',
    h1: 'Perfektum: německý minulý čas',
    lead: 'Perfektum je minulý čas, který Němci v mluvené řeči používají nejčastěji. Skládá se z pomocného slovesa <strong>haben</strong> nebo <strong>sein</strong> a příčestí minulého.',
    parts: [
      ['Slovosled: rámec', 'Pomocné sloveso stojí na 2. místě, příčestí jde až na úplný konec věty. Všechno ostatní je mezi nimi.', [['Ich habe gestern eine Pizza gegessen.', 'Včera jsem jedl pizzu.'], ['Gestern habe ich eine Pizza gegessen.', 'Totéž s inverzí – čas na začátku, podmět za slovesem.']]],
      ['haben, nebo sein?', 'S <strong>sein</strong> se pojí slovesa pohybu a změny stavu (fahren, gehen, kommen, aufstehen) a také sein a bleiben. Většina ostatních sloves má <strong>haben</strong>.', [['Wir sind ans Meer gefahren.', 'Jeli jsme k moři.'], ['Er ist zwei Tage im Hotel geblieben.', 'Zůstal dva dny v hotelu.']]],
      ['Tvar příčestí', 'Pravidelná slovesa: ge- … -t (kaufen → gekauft, spielen → gespielt). Nepravidelná: ge- … -en, často se změnou samohlásky (essen → gegessen, trinken → getrunken, schreiben → geschrieben). Odlučitelné předpony stojí před ge- (aufstehen → aufgestanden).', [['Ich bin heute Morgen sehr früh aufgestanden.', 'Dnes ráno jsem vstal velmi brzy.']]]
    ]
  },
  {
    path: 'vedlejsi-vety-weil-dass/', nav: 'Weil a dass',
    title: 'Vedlejší věty s weil a dass – sloveso na konci | SrmaLingua',
    desc: 'Proč je po weil, dass a obwohl sloveso na konci věty? Jednoduché vysvětlení německých vedlejších vět s příklady a překladem. Procvič zdarma.',
    h1: 'Vedlejší věty: weil, dass a sloveso na konci',
    lead: 'Ve vedlejší větě neplatí pravidlo 2. místa – časované sloveso odchází na <strong>úplný konec</strong>. Spojka sama žádné místo nezabírá, hned za ní stojí podmět.',
    parts: [
      ['weil – protože', 'Udává důvod. Hlavní věta před čárkou zůstává normální.', [['Ich bleibe heute zu Hause, weil ich krank bin.', 'Zůstávám dnes doma, protože jsem nemocný.'], ['Ich kann heute nicht kommen, weil ich arbeiten muss.', 'Dnes nemůžu přijít, protože musím pracovat. (způsobové sloveso až za infinitivem)']]],
      ['dass – že', 'Typicky po slovesech myslet, vědět, doufat, říkat: ich denke, dass…; ich weiß, dass…; es ist wichtig, dass…', [['Ich denke, dass der Film gut ist.', 'Myslím, že ten film je dobrý.'], ['Wir hoffen, dass du uns bald schreibst.', 'Doufáme, že nám brzy napíšeš.']]],
      ['obwohl – přestože', 'Funguje stejně. Pozor na trotzdem (přesto): to je příslovce a sloveso jde hned za něj.', [['Er geht spazieren, obwohl es regnet.', 'Jde se projít, přestože prší.'], ['Es regnet. Trotzdem geht er spazieren.', 'Prší. Přesto se jde projít.']]]
    ]
  },
  {
    path: 'treti-pad-dativ/', nav: '3. pád',
    title: 'Třetí pád v němčině (Dativ) – dem, der, den | SrmaLingua',
    desc: 'Německý 3. pád jednoduše: členy dem, der, den, slovesa geben, zeigen, helfen a pořadí komu – co. S příklady a překladem. Procvič zdarma.',
    h1: 'Třetí pád (Dativ): komu?',
    lead: 'Třetí pád odpovídá na otázku <strong>komu?</strong> Typická slovesa: geben, zeigen, schreiben, bringen, erklären, erzählen, helfen.',
    parts: [
      ['Členy ve 3. pádě', 'der → <strong>dem</strong>, die → <strong>der</strong>, das → <strong>dem</strong>, množné číslo die → <strong>den</strong> (a podstatné jméno dostane -n: den Kindern). Stejně se mění i ein, mein, kein…: einem, meiner, keinem.', [['Ich gebe dem Kind einen Apfel.', 'Dávám dítěti jablko.'], ['Wir schreiben der Oma einen Brief.', 'Píšeme babičce dopis.']]],
      ['Pořadí: komu, potom co', 'Když jsou ve větě dvě podstatná jména, jde nejdřív osoba ve 3. pádě a potom věc ve 4. pádě.', [['Der Lehrer erklärt den Schülern die Regel.', 'Učitel vysvětluje žákům pravidlo.']]]
    ]
  },
  {
    path: 'mnozne-cislo/', nav: 'Množné číslo',
    title: 'Množné číslo v němčině – jak tvořit plurál | SrmaLingua',
    desc: 'Typy německého množného čísla: -e, -er, -n, -nen, -s a beze změny. Člen die pro všechny rody, příklady a tipy na zapamatování. Procvič zdarma.',
    h1: 'Množné číslo podstatných jmen',
    lead: 'Na německý plurál neexistuje jedno pravidlo – nejlepší je učit se ho rovnou se slovem. Pomůže ale znát nejčastější typy. Člen v 1. pádě množného čísla je vždy <strong>die</strong>.',
    parts: [
      ['Nejčastější typy', '-e (der Hund → die Hunde), -er s přehláskou (das Haus → die Häuser, das Buch → die Bücher), -n / -en (die Frau → die Frauen), -nen u ženských tvarů (die Lehrerin → die Lehrerinnen), -s u cizích slov (das Auto → die Autos), beze změny u slov na -er, -el, -en (das Fenster → die Fenster), -e s přehláskou (der Arzt → die Ärzte).', []],
      ['Sloveso v množném čísle', 'Podmět v množném čísle potřebuje i sloveso v množném čísle.', [['Die Kinder müssen ihre Hausaufgaben machen.', 'Děti musí udělat domácí úkoly.'], ['Meine Eltern wollen zwei Häuser verkaufen.', 'Moji rodiče chtějí prodat dva domy.']]]
    ]
  },
  {
    path: 'pasivum/', nav: 'Trpný rod',
    title: 'Trpný rod v němčině (Passiv) – werden + příčestí',
    desc: 'Německé pasivum: wird / werden na 2. místě a příčestí na konci. Kdy se používá, jak ho přeložit do češtiny a příklady. Procvič zdarma.',
    h1: 'Trpný rod (Passiv): werden + příčestí',
    lead: 'Pasivum se používá, když je důležité, <strong>co se děje</strong>, a ne kdo to dělá. Česky ho často překládáme zvratně: třídí se, opravuje se.',
    parts: [
      ['Tvar a slovosled', 'Tvar slovesa werden (wird, werden) stojí na 2. místě, příčestí minulé na konci.', [['In Deutschland wird der Müll getrennt.', 'V Německu se třídí odpad.'], ['In dieser Fabrik werden Autos produziert.', 'V této továrně se vyrábějí auta.']]],
      ['Pozor na číslo', 'Jedna věc → wird, víc věcí → werden.', [['Jedes Jahr werden tausende Bäume gepflanzt.', 'Každý rok se vysadí tisíce stromů.']]]
    ]
  },
  {
    path: 'konjunktiv-ii/', nav: 'Konjunktiv II',
    title: 'Konjunktiv II v němčině – würde, könnte, hätte',
    desc: 'Jak říct německy „udělal bych“, „mohl bych“, „měl bys“: würde + infinitiv, könnte, sollte, hätte, wäre. S příklady. Procvič zdarma.',
    h1: 'Podmiňovací způsob (Konjunktiv II)',
    lead: 'Konjunktiv II vyjadřuje to, co by bylo, kdyby: <strong>würde</strong> + infinitiv na konci věty, u některých sloves vlastní tvar.',
    parts: [
      ['würde + infinitiv', 'Nejběžnější způsob. würde stojí na 2. místě, infinitiv na konci.', [['An deiner Stelle würde ich die Wohnung nicht kaufen.', 'Na tvém místě bych ten byt nekupoval.']]],
      ['könnte, sollte, hätte, wäre', 'U způsobových sloves a u haben / sein se používá vlastní tvar.', [['Mit mehr Zeit könnten wir öfter reisen.', 'S více časem bychom mohli cestovat častěji.'], ['In so einem Fall solltest du einen Arzt anrufen.', 'V takovém případě bys měl zavolat lékaři.'], ['Normalerweise wäre der Zug schon hier.', 'Normálně by tu vlak už byl.']]]
    ]
  }
];

function buildSeoPages(source, enSource, esSource, kidSrc) {
  var LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  var LEVEL_NAME = { A1: 'začátečníci', A2: 'mírně pokročilí', B1: 'středně pokročilí', B2: 'pokročilí', C1: 'velmi pokročilí' };
  var esc = function (s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  };
  // Slovíčka z kurzu: řádky „slovo|překlad|druh|téma“ v blocích A1: `…`
  // Stejné pořadí jako buildFull2000Vocabulary v kurzu: nejdřív CURATED_CORE_WORDS (ich, du, sein, haben…),
  // pak řádky z VOCAB_DATA do 500 slov na úroveň; duplicity podle slova bez závorky.
  var parseWords = function (src) {
    var res = {};
    var keyOf = function (de) { return de.replace(/\s*\(.*?\)/g, '').trim().toLowerCase(); };
    var q = "'((?:[^'\\\\]|\\\\.)*)'";
    var coreRe = new RegExp('\\{ de: ' + q + ', cz: ' + q + ", pos: '[a-z_]+', level: '(A1|A2|B1|B2|C1)', category: " + q, 'g');
    var unesc = function (t) { return t.replace(/\\(.)/g, '$1').trim(); };
    var core = [];
    var cm = /const CURATED_CORE_WORDS[^=]*=\s*\[([\s\S]*?)\n\];/.exec(src || '');
    var r;
    while (cm && (r = coreRe.exec(cm[1]))) core.push({ de: unesc(r[1]), cz: unesc(r[2]), lv: r[3], cat: unesc(r[4]) || 'Ostatní' });
    var seen = {};
    LEVELS.forEach(function (lv) {
      var m = new RegExp(lv + ': `([^`]*)`').exec(src || '');
      res[lv] = [];
      core.forEach(function (w) {
        var k = keyOf(w.de);
        if (w.lv !== lv || !k || seen[k]) return;
        seen[k] = 1;
        res[lv].push({ de: w.de, cz: w.cz, cat: w.cat });
      });
      (m ? m[1] : '').split('\n').forEach(function (line) {
        var p = line.split('|');
        if (p.length !== 4 || res[lv].length >= 500) return;
        var k = keyOf(p[0]);
        if (!k || seen[k]) return;
        seen[k] = 1;
        res[lv].push({ de: p[0].trim(), cz: p[1].trim(), cat: p[3].trim() || 'Ostatní' });
      });
    });
    return res;
  };
  var words = parseWords(source);
  var enWords = enSource ? parseWords(enSource) : null;
  var esWords = esSource ? parseWords(esSource) : null;

  var css =
    'body{margin:0;font-family:Nunito,Arial,Helvetica,sans-serif;background:#FFF8EE;color:#262A4A;line-height:1.6}' +
    'header{background:#2BB673;color:#fff;padding:14px 16px}header a{color:#fff;text-decoration:none;font-weight:900;font-size:20px}' +
    'main{max-width:860px;margin:0 auto;padding:20px 16px 40px}h1{font-size:28px;line-height:1.25;margin:10px 0 8px}' +
    'h2{font-size:20px;margin:28px 0 8px}.lead{color:#4F5476;font-size:16px}' +
    '.cta{display:inline-block;margin:14px 0;padding:12px 22px;background:#2BB673;color:#fff;font-weight:900;border-radius:14px;text-decoration:none;border-bottom:4px solid #1A8A55}' +
    'table{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;font-size:15px}' +
    'td,th{padding:7px 10px;border-bottom:1px solid #ECE3D6;text-align:left;vertical-align:top}th{background:#DDF6E8;font-size:13px}' +
    'td.de{font-weight:800;color:#1A1D38}.box{background:#fff;border:2px solid #ECE3D6;border-radius:16px;padding:14px 16px;margin:12px 0}' +
    '.ex{font-weight:800}.ex small{font-weight:600;color:#6B7090}nav.more a{margin-right:12px;color:#1A8A55;font-weight:800}' +
    'footer{font-size:12px;color:#6B7090;text-align:center;padding:20px}' +
    'footer a{color:inherit;font-weight:700}' +
    '.ws{background:#fff;border:2px solid #ECE3D6;border-radius:16px;padding:16px;margin:12px 0;max-width:620px}.wtop{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;background:#2BB673;color:#fff;border-radius:12px;padding:10px 14px}.wtop strong{font-size:22px}.wtop span{background:#fff;color:#262A4A;border-radius:10px;padding:4px 10px;font-weight:800;font-size:13px}' +
    '.wh{font-weight:900;margin:14px 0 8px}.wh b{display:inline-flex;width:24px;height:24px;border-radius:50%;background:#FFC93C;align-items:center;justify-content:center;margin-right:6px}' +
    '.wm{display:grid;grid-template-columns:1fr 1fr;gap:8px 40px}.wg{display:grid;grid-template-columns:1fr 1fr;gap:10px}.wg>div{display:flex;align-items:center;gap:10px}' +
    '.wt{display:inline-block;width:64px;height:64px;border-radius:12px;padding:5px;box-sizing:border-box}.wt svg{width:100%;height:100%;display:block}.c0{background:#E3F6EC}.c1{background:#FFF1CC}.c2{background:#E2EEFB}.c3{background:#FCE4EC}' +
    '.tw{overflow-x:auto}.chip{display:inline-block;padding:4px 12px;border:2px solid #262A4A;border-bottom-width:4px;border-radius:10px;font-weight:900;font-size:18px;margin-top:12px}.gap{font-size:22px;font-weight:900;letter-spacing:2px}';

  var nav =
    '<nav class="more"><strong>Další stránky:</strong> ' +
    LEVELS.map(function (lv) {
      return '<a href="/nemecka-slovicka-' + lv.toLowerCase() + '/">Slovíčka ' + lv + '</a>';
    }).join('') +
    '<a href="/der-die-das/">Der, die, das</a><a href="/slovosled-v2/">Slovosled V2</a>' +
    (enWords
      ? LEVELS.map(function (lv) {
          return '<a href="/anglicka-slovicka-' + lv.toLowerCase() + '/">Angličtina ' + lv + '</a>';
        }).join('')
      : '') +
    (esWords
      ? LEVELS.map(function (lv) {
          return '<a href="/spanelska-slovicka-' + lv.toLowerCase() + '/">Španělština ' + lv + '</a>';
        }).join('')
      : '') +
    GRAMMAR.map(function (g) {
      return '<a href="/' + g.path + '">' + g.nav + '</a>';
    }).join('') +
    '<a href="/pro-ucitele/">Pro učitele</a><a href="/anglictina-pro-deti-aplikace/">Angličtina pro děti</a>' +
    (kidSrc ? '<a href="/pracovni-listy-anglictina-pro-deti/">Pracovní listy pro děti</a><a href="/anglicka-slovicka-pro-deti/">Slovíčka pro děti</a>' : '') +
    '<a href="/nemecka-nepravidelna-slovesa/">Nepravidelná slovesa (NJ)</a>' +
    (enWords ? '<a href="/anglicka-nepravidelna-slovesa/">Nepravidelná slovesa (AJ)</a>' : '') +
    (esWords ? '<a href="/spanelska-nepravidelna-slovesa/">Nepravidelná slovesa (ŠJ)</a>' : '') +
    '</nav>';

  var page = function (path, title, desc, body, ctaHref) {
    return (
      '<!DOCTYPE html>\n<html lang="cs">\n<head>\n<meta charset="utf-8" />\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1" />\n' +
      '<title>' + esc(title.indexOf('SrmaLingua') < 0 && title.length <= 46 ? title + ' | SrmaLingua' : title) + '</title>\n<meta name="description" content="' + esc(desc) + '" />\n' +
      '<link rel="canonical" href="https://www.srma.cz/' + path + '" />\n' +
      '<link rel="icon" type="image/svg+xml" href="/favicon.svg" />\n<link rel="stylesheet" href="/nunito.css" />\n<meta name="theme-color" content="#2BB673" />\n' +
      '<meta property="og:title" content="' + esc(title) + '" />\n<meta property="og:description" content="' + esc(desc) + '" />\n' +
      '<meta property="og:url" content="https://www.srma.cz/' + path + '" />\n<meta property="og:locale" content="cs_CZ" />\n' +
      '<meta property="og:type" content="article" />\n<meta property="og:image" content="https://www.srma.cz/og-image.png" />\n' +
      '<meta property="og:image:width" content="1200" />\n<meta property="og:image:height" content="630" />\n' +
      '<meta name="twitter:card" content="summary_large_image" />\n<meta name="twitter:image" content="https://www.srma.cz/og-image.png" />\n' +
      '<script type="application/ld+json">' +
      JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'LearningResource',
            name: title,
            description: desc,
            url: 'https://www.srma.cz/' + path,
            inLanguage: 'cs',
            isAccessibleForFree: true,
            learningResourceType: 'Přehled',
            author: { '@type': 'Person', name: 'Marek Šrajer' },
            isPartOf: { '@type': 'WebApplication', name: 'SrmaLingua', url: 'https://www.srma.cz/' }
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'SrmaLingua', item: 'https://www.srma.cz/' },
              { '@type': 'ListItem', position: 2, name: title, item: 'https://www.srma.cz/' + path }
            ]
          }
        ]
      }).replace(/</g, '\\u003c') +
      '</script>\n' +
      '<style>' + css + '</style>\n</head>\n<body>\n<header><a href="/">SrmaLingua</a></header>\n<main>\n' +
      body +
      '\n<p><a class="cta" href="' + (ctaHref || '/') + '">Procvičit zdarma v SrmaLingua →</a></p>\n' + nav +
      '\n</main>\n<footer>SrmaLingua (www.srma.cz) • výuka němčiny, angličtiny a španělštiny zdarma, bez reklam • provozovatel a autor webu <a href="https://mareksrajer.cz">Marek Šrajer</a></footer>\n</body>\n</html>\n'
    );
  };

  var out = {};

  // --- Slovíčka podle úrovní ---
  LEVELS.forEach(function (lv) {
    var list = words[lv];
    var cats = [];
    var byCat = {};
    list.forEach(function (w) {
      if (!byCat[w.cat]) {
        byCat[w.cat] = [];
        cats.push(w.cat);
      }
      byCat[w.cat].push(w);
    });
    var body =
      '<h1>Německá slovíčka ' + lv + ' s překladem do češtiny</h1>\n' +
      '<p class="lead">Seznam ' + list.length + ' nejdůležitějších německých slov úrovně ' + lv + ' (' + LEVEL_NAME[lv] +
      ') rozdělený podle témat. Podstatná jména uvádíme se členem der, die, das. Všechna slova si můžete zdarma procvičit v aplikaci SrmaLingua – skládáním vět bez psaní a testy s výslovností.</p>\n' +
      '<p><a class="cta" href="/">Procvičit slovíčka ' + lv + ' zdarma →</a></p>\n' +
      cats
        .map(function (c) {
          return (
            '<h2>' + esc(c) + '</h2>\n<table><thead><tr><th>Německy</th><th>Česky</th></tr></thead><tbody>' +
            byCat[c]
              .map(function (w) {
                return '<tr><td class="de" lang="de">' + esc(w.de) + '</td><td>' + esc(w.cz) + '</td></tr>';
              })
              .join('') +
            '</tbody></table>'
          );
        })
        .join('\n');
    out['nemecka-slovicka-' + lv.toLowerCase() + '/index.html'] = page(
      'nemecka-slovicka-' + lv.toLowerCase() + '/',
      'Německá slovíčka ' + lv + ' – seznam s překladem | SrmaLingua',
      'Nejdůležitější německá slovíčka úrovně ' + lv + ' s českým překladem, podle témat a se členy der, die, das. Procvičte si je zdarma skládáním vět bez psaní.',
      body
    );
  });

  // --- Anglická a španělská slovíčka podle úrovní ---
  [['en', enWords, 'Anglická', 'anglických', 'Anglicky', 'anglicka'], ['es', esWords, 'Španělská', 'španělských', 'Španělsky', 'spanelska']].forEach(function (L) {
    var code = L[0], wl = L[1], Adj = L[2], gen = L[3], col = L[4], slug = L[5];
    if (!wl) return;
    LEVELS.forEach(function (lv) {
      var list = wl[lv];
      if (!list.length) return;
      var cats = [];
      var byCat = {};
      list.forEach(function (w) {
        if (!byCat[w.cat]) {
          byCat[w.cat] = [];
          cats.push(w.cat);
        }
        byCat[w.cat].push(w);
      });
      var body =
        '<h1>' + Adj + ' slovíčka ' + lv + ' s překladem do češtiny</h1>\n' +
        '<p class="lead">Seznam ' + list.length + ' nejdůležitějších ' + gen + ' slov úrovně ' + lv + ' (' + LEVEL_NAME[lv] +
        ') rozdělený podle témat. Všechna slova si můžete zdarma procvičit v aplikaci SrmaLingua – skládáním vět bez psaní a testy s výslovností.</p>\n' +
        '<p><a class="cta" href="/?kurz=' + code + '">Procvičit slovíčka ' + lv + ' zdarma →</a></p>\n' +
        cats
          .map(function (c) {
            return (
              '<h2>' + esc(c) + '</h2>\n<table><thead><tr><th>' + col + '</th><th>Česky</th></tr></thead><tbody>' +
              byCat[c]
                .map(function (w) {
                  return '<tr><td class="de" lang="' + code + '">' + esc(w.de) + '</td><td>' + esc(w.cz) + '</td></tr>';
                })
                .join('') +
              '</tbody></table>'
            );
          })
          .join('\n');
      out[slug + '-slovicka-' + lv.toLowerCase() + '/index.html'] = page(
        slug + '-slovicka-' + lv.toLowerCase() + '/',
        Adj + ' slovíčka ' + lv + ' – seznam s překladem | SrmaLingua',
        'Nejdůležitější ' + Adj.toLowerCase().replace(/á$/, 'á') + ' slovíčka úrovně ' + lv + ' s českým překladem, rozdělená podle témat. Procvičte si je zdarma skládáním vět bez psaní.',
        body,
        '/?kurz=' + code
      );
    });
  });

  // --- Der, die, das ---
  var nouns = [];
  LEVELS.forEach(function (lv) {
    words[lv].forEach(function (w) {
      var m = /^(der|die|das) ([A-ZÄÖÜ][^\s/(,]*)/.exec(w.de);
      if (m) nouns.push({ art: m[1], noun: m[2], de: w.de, cz: w.cz });
    });
  });
  var count = { der: 0, die: 0, das: 0 };
  nouns.forEach(function (n) {
    count[n.art]++;
  });
  var examples = function (art, re, max) {
    return nouns
      .filter(function (n) {
        return n.art === art && re.test(n.noun);
      })
      .slice(0, max || 6)
      .map(function (n) {
        return '<span class="ex" lang="de">' + esc(n.de) + '</span> <small>(' + esc(n.cz.replace(/\s*\(([^)]*)\)/g, ', $1')) + ')</small>';
      })
      .join(', ');
  };
  var rule = function (title, text, ex) {
    return '<div class="box"><strong>' + title + '</strong><br />' + text + (ex ? '<br />Příklady: ' + ex : '') + '</div>';
  };
  var ddBody =
    '<h1>Der, die, das: jak poznat rod německých podstatných jmen</h1>\n' +
    '<p class="lead">Člen se v němčině většinou musíte naučit spolu se slovem. Pomůže ale několik spolehlivých pravidel podle koncovky a významu. Mezi ' +
    nouns.length + ' podstatnými jmény v našem seznamu nejdůležitějších slov je ' + count.der + '× der, ' + count.die + '× die a ' + count.das + '× das.</p>\n' +
    '<h2>Die – ženský rod</h2>\n' +
    rule('Koncovky -ung, -heit, -keit, -schaft, -ion, -tät jsou vždy die', 'Platí bez výjimky.', examples('die', /(ung|heit|keit|schaft|ion|tät)$/)) +
    rule('Většina slov na -e je die', 'Častá, ale ne stoprocentní pomůcka (výjimkou jsou např. der Junge, das Auge).', examples('die', /^(?!Leute$).*e$/)) +
    '<h2>Der – mužský rod</h2>\n' +
    rule('Muži, dny v týdnu, měsíce a roční období jsou der', 'Např. der Montag, der Januar, der Sommer.', examples('der', /^(Mann|Vater|Bruder|Sohn|Onkel|Montag|Sommer|Winter|Januar|Freund|Lehrer|Arzt)/)) +
    rule('Koncovky -er (u osob), -ling, -ismus, -or jsou většinou der', '', examples('der', /(ling|ismus|or)$/)) +
    '<h2>Das – střední rod</h2>\n' +
    rule('Zdrobněliny na -chen a -lein jsou vždy das', 'Proto das Mädchen (dívka) – i když jde o ženu.', examples('das', /(chen|lein)$/)) +
    rule('Koncovky -ment, -um a slovesa použitá jako podstatná jména jsou das', 'Např. das Essen (jídlo), das Leben (život).', examples('das', /(ment|um)$|^(Essen|Mittagessen|Abendessen|Leben|Wissen|Lesen|Schwimmen)$/)) +
    '<h2>Tip na zapamatování</h2>\n<p>Učte se vždy celé spojení se členem („die Zeitung“, ne jen „Zeitung“). V aplikaci SrmaLingua jsou členy barevně odlišené, takže si rod zapamatujete i očima.</p>';
  out['der-die-das/index.html'] = page(
    'der-die-das/',
    'Der, die, das – pravidla pro německé členy | SrmaLingua',
    'Jak poznat rod německých podstatných jmen: pravidla podle koncovek (-ung, -heit, -chen…) s příklady z nejdůležitějších slov. Procvič zdarma.',
    ddBody
  );

  // --- Slovosled V2 ---
  var v2Body =
    '<h1>Německý slovosled: pravidlo V2 a sloveso na konci</h1>\n' +
    '<p class="lead">Nejdůležitější pravidlo německé věty: v oznamovací větě stojí časované sloveso vždy na <strong>2. místě</strong>. Na 1. místě může být podmět, ale i čas, místo nebo předmět – sloveso se z druhého místa nehne.</p>\n' +
    '<h2>1. Základní věta</h2>\n<div class="box"><span class="ex" lang="de">Ich lerne heute Deutsch.</span><br /><small>Učím se dnes německy.</small></div>\n' +
    '<h2>2. Inverze – na 1. místě je něco jiného než podmět</h2>\n<p>Když větu začnete časem nebo místem, podmět se přesune až za sloveso.</p>\n' +
    '<div class="box"><span class="ex" lang="de">Heute lerne ich Deutsch.</span><br /><small>Dnes se učím německy. (sloveso „lerne“ zůstává na 2. místě)</small></div>\n' +
    '<h2>3. Dvě slovesa – druhé jde na konec</h2>\n<p>U způsobových sloves (können, wollen, müssen…) a v minulém čase stojí na 2. místě časované sloveso a infinitiv nebo příčestí jde úplně na konec věty.</p>\n' +
    '<div class="box"><span class="ex" lang="de">Ich kann heute nicht kommen.</span><br /><small>Dnes nemůžu přijít.</small><br /><span class="ex" lang="de">Ich habe gestern Deutsch gelernt.</span><br /><small>Včera jsem se učil(a) německy.</small></div>\n' +
    '<h2>4. Vedlejší věta – sloveso na konci</h2>\n<p>Po spojkách jako weil, dass, wenn, ob jde časované sloveso na úplný konec vedlejší věty.</p>\n' +
    '<div class="box"><span class="ex" lang="de">Ich lerne Deutsch, weil ich in Wien arbeite.</span><br /><small>Učím se německy, protože pracuji ve Vídni.</small></div>\n' +
    '<h2>5. Otázka</h2>\n<p>V otázce bez tázacího slova je sloveso na 1. místě, s tázacím slovem (wo, wann, warum…) na 2. místě.</p>\n' +
    '<div class="box"><span class="ex" lang="de">Kommst du morgen?</span> <small>Přijdeš zítra?</small><br /><span class="ex" lang="de">Wann kommst du?</span> <small>Kdy přijdeš?</small></div>\n' +
    '<p>V aplikaci SrmaLingua tohle všechno trénujete skládáním vět z barevných bloků – bez psaní na klávesnici.</p>';
  out['slovosled-v2/index.html'] = page(
    'slovosled-v2/',
    'Německý slovosled – pravidlo V2 a inverze',
    'Pravidlo V2 v němčině jednoduše: sloveso na 2. místě, inverze, dvě slovesa ve větě a vedlejší věty se slovesem na konci. S příklady.',
    v2Body
  );
  GRAMMAR.forEach(function (g) {
    var body = '<h1>' + g.h1 + '</h1>\n<p class="lead">' + g.lead + '</p>\n' +
      g.parts.map(function (part) {
        return '<h2>' + part[0] + '</h2>\n<p>' + part[1] + '</p>\n' +
          (part[2].length ? '<div class="box">' + part[2].map(function (e) {
            return '<span class="ex" lang="de">' + esc(e[0]) + '</span><br /><small>' + esc(e[1]) + '</small>';
          }).join('<br />') + '</div>\n' : '');
      }).join('') +
      '<p>V aplikaci SrmaLingua tohle trénujete skládáním vět z barevných bloků – bez psaní na klávesnici, s vysvětlením před každou úrovní.</p>';
    out[g.path + 'index.html'] = page(g.path, g.title, g.desc, body);
  });

  // --- Německá nepravidelná slovesa: tvary z bloku VOCAB_FORMS_RAW, jen slovesa ze slovíček A1–B1 ---
  var formsRaw = /const VOCAB_FORMS_RAW = `([\s\S]*?)`/.exec(source || '');
  if (formsRaw) {
    var known = {};
    ['A1', 'A2', 'B1'].forEach(function (lv) {
      words[lv].forEach(function (w) {
        if (!known[w.de]) known[w.de] = { cz: w.cz, lv: lv };
      });
    });
    var verbs = [];
    formsRaw[1].split('\n').forEach(function (line) {
      var p = line.split('|');
      var inf = (p[0] || '').trim();
      var m = /^(\S+) · (\S+) · (hat|ist) (\S+)$/.exec((p[1] || '').trim());
      if (!m || !known[inf] || /\s/.test(inf)) return;
      var stem = inf.replace(/e?n$/, '');
      var regular = [stem + 'te', stem + 'ete'].indexOf(m[2]) >= 0 && ['ge' + stem + 't', 'ge' + stem + 'et', stem + 't', stem + 'et'].indexOf(m[4]) >= 0;
      if (!regular) verbs.push({ inf: inf, pres: m[1], prat: m[2], perf: m[3] + ' ' + m[4], cz: known[inf].cz, lv: known[inf].lv });
    });
    var vTable = function (list) {
      return '<div class="tw"><table><thead><tr><th>Infinitiv</th><th>er / sie / es</th><th>Préteritum</th><th>Perfektum</th><th>Česky</th></tr></thead><tbody>' +
        list.map(function (v) {
          return '<tr><td class="de" lang="de">' + esc(v.inf) + '</td><td lang="de">' + esc(v.pres) + '</td><td lang="de">' + esc(v.prat) + '</td><td lang="de">' + esc(v.perf) + '</td><td>' + esc(v.cz) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    };
    var vBody =
      '<h1>Německá nepravidelná slovesa – tabulka s překladem</h1>\n' +
      '<p class="lead">' + verbs.length + ' nejdůležitějších nepravidelných (silných a smíšených) německých sloves z úrovní A1–B1: tvar pro er/sie/es v přítomném čase, préteritum a perfektum s pomocným slovesem haben nebo sein. Pravidelná slovesa tvoří minulý čas na -te a ge…t (machen – machte – hat gemacht), tahle slovesa je potřeba se naučit nazpaměť.</p>\n' +
      '<p><a class="cta" href="/">Procvičit slovesa zdarma →</a></p>\n' +
      '<h2>Tip: haben, nebo sein?</h2>\n<p>Sloveso <strong>sein</strong> má v perfektu většina sloves pohybu a změny stavu (gehen – ist gegangen, werden – ist geworden), ostatní mají <strong>haben</strong>.</p>\n' +
      ['A1', 'A2', 'B1'].map(function (lv) {
        var list = verbs.filter(function (v) { return v.lv === lv; });
        return list.length ? '<h2>Úroveň ' + lv + ' (' + LEVEL_NAME[lv] + ')</h2>\n' + vTable(list) : '';
      }).join('\n');
    out['nemecka-nepravidelna-slovesa/index.html'] = page(
      'nemecka-nepravidelna-slovesa/',
      'Německá nepravidelná slovesa – tabulka s překladem | SrmaLingua',
      'Tabulka ' + verbs.length + ' nejdůležitějších nepravidelných německých sloves A1–B1: přítomný čas, préteritum, perfektum (haben/sein) a český překlad.',
      vBody
    );
  }

  // --- Anglická nepravidelná slovesa (tvary z kurzu, jen slovesa ze slovíček A1–B2 s překladem) ---
  var formsOf = function (src) {
    var m = /const VOCAB_FORMS_RAW = `([\s\S]*?)`/.exec(src || '');
    return m ? m[1].split('\n') : [];
  };
  var knownIn = function (wl, lvs) {
    var k = {};
    lvs.forEach(function (lv) {
      (wl[lv] || []).forEach(function (w) {
        if (!k[w.de]) k[w.de] = { cz: w.cz, lv: lv };
      });
    });
    return k;
  };
  if (enWords) {
    var enKnown = knownIn(enWords, ['A1', 'A2', 'B1', 'B2']);
    var enVerbs = [];
    formsOf(enSource).forEach(function (line) {
      var p = line.split('|');
      if (p.length < 2) return;
      var head = p[0].trim();
      var base = head.replace(/\s*\(.*\)/, '').trim();
      var m = /^(.+?) · (.+)$/.exec(p[1].trim());
      if (!m || /^more |^the |er$/.test(m[1]) || /^the /.test(m[2])) return;
      var clean = function (x) { return x.replace(/\s*\(.*\)/, '').trim(); };
      var past = clean(m[1]), part = clean(m[2]);
      var reg = function (w) { return w === base + 'ed' || w === base + 'd' || w === base.replace(/y$/, 'ied') || w === base + base.slice(-1) + 'ed'; };
      if (reg(past) && reg(part)) return;
      var k = enKnown[head] || enKnown[base];
      if (!k || /\s/.test(base) || enVerbs.some(function (v) { return v.key === base; })) return; // frázová slovesa (look forward to…) a duplicity sem nepatří
      enVerbs.push({ key: base, base: /\(.*\/.*\)/.test(head) ? head : base, past: past, part: part, cz: k.cz, lv: k.lv });
    });
    var enTable = function (list) {
      return '<div class="tw"><table><thead><tr><th>Infinitiv</th><th>Minulý čas</th><th>Příčestí minulé</th><th>Česky</th></tr></thead><tbody>' +
        list.map(function (v) {
          return '<tr><td class="de" lang="en">' + esc(v.base) + '</td><td lang="en">' + esc(v.past) + '</td><td lang="en">' + esc(v.part) + '</td><td>' + esc(v.cz) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
    };
    out['anglicka-nepravidelna-slovesa/index.html'] = page(
      'anglicka-nepravidelna-slovesa/',
      'Anglická nepravidelná slovesa – tabulka s překladem | SrmaLingua',
      'Tabulka ' + enVerbs.length + ' anglických nepravidelných sloves A1–B2: infinitiv, minulý čas, příčestí minulé a český překlad. Seřazeno od nejdůležitějších.',
      '<h1>Anglická nepravidelná slovesa – tabulka s překladem</h1>\n' +
        '<p class="lead">' + enVerbs.length + ' anglických nepravidelných sloves seřazených podle úrovní A1–B2: infinitiv, minulý čas (past simple) a příčestí minulé (past participle) s českým překladem. Pravidelná slovesa mají v obou tvarech -ed (play – played – played), tahle je potřeba se naučit.</p>\n' +
        '<p><a class="cta" href="/?kurz=en">Procvičit slovesa zdarma →</a></p>\n' +
        '<h2>K čemu jsou tvary</h2>\n<p><strong>Minulý čas</strong> použijete ve větě jako <span lang="en">I went home</span> (šel jsem domů), <strong>příčestí</strong> v předpřítomném čase a v trpném rodě: <span lang="en">I have gone</span>, <span lang="en">it was written</span>.</p>\n' +
        ['A1', 'A2', 'B1', 'B2'].map(function (lv) {
          var list = enVerbs.filter(function (v) { return v.lv === lv; });
          return list.length ? '<h2>Úroveň ' + lv + ' (' + LEVEL_NAME[lv] + ')</h2>\n' + enTable(list) : '';
        }).join('\n'),
      '/?kurz=en'
    );
  }

  // --- Španělská nepravidelná slovesa: časování v přítomném čase ---
  if (esWords) {
    var esKnown = knownIn(esWords, ['A1', 'A2', 'B1', 'B2', 'C1']);
    var esVerbs = [];
    formsOf(esSource).forEach(function (line) {
      var p = line.split('|');
      if (p.length < 2) return;
      var f = p[1].split(' · ').map(function (x) { return x.trim(); });
      if (f.length !== 6) return;
      var inf = p[0].trim();
      esVerbs.push({ inf: inf, f: f, cz: (esKnown[inf] || {}).cz || '', note: (p[2] || '').trim() });
    });
    var persons = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ustedes'];
    if (esVerbs.length) {
      out['spanelska-nepravidelna-slovesa/index.html'] = page(
        'spanelska-nepravidelna-slovesa/',
        'Španělská nepravidelná slovesa – časování | SrmaLingua',
        'Časování ' + esVerbs.length + ' nejdůležitějších nepravidelných španělských sloves v přítomném čase (ser, estar, tener, ir, hacer…) s českým překladem.',
        '<h1>Španělská nepravidelná slovesa – časování v přítomném čase</h1>\n' +
          '<p class="lead">' + esVerbs.length + ' nejdůležitějších nepravidelných španělských sloves a jejich tvary pro všechny osoby. Začněte slovesy ser, estar, tener a ir – bez nich se ve španělštině neobejdete.</p>\n' +
          '<p><a class="cta" href="/?kurz=es">Procvičit slovesa zdarma →</a></p>\n' +
          esVerbs.map(function (v) {
            return '<h2 lang="es">' + esc(v.inf) + (v.cz ? ' <small style="font-weight:600">– ' + esc(v.cz) + '</small>' : '') + '</h2>\n' +
              (v.note ? '<p>' + esc(v.note) + '</p>\n' : '') +
              '<div class="tw"><table><tbody>' + v.f.map(function (x, i) {
                return '<tr><td>' + persons[i] + '</td><td class="de" lang="es">' + esc(x) + '</td></tr>';
              }).join('') + '</tbody></table></div>';
          }).join('\n'),
        '/?kurz=es'
      );
    }
  }

  // --- Stránky pro učitele a rodiče (popis funkcí aplikace; držet v souladu s tím, co aplikace opravdu umí) ---
  var list = function (items) {
    return '<div class="box"><ul>' + items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>';
  };
  out['pro-ucitele/index.html'] = page(
    'pro-ucitele/',
    'Aplikace na němčinu, angličtinu a španělštinu pro školy zdarma',
    'SrmaLingua pro učitele zdarma a bez reklam: školní třídy s kódem, zadávání úkolů, kvízy živě i na doma, přehled žáků po týdnech, export do Excelu a pracovní listy.',
    '<h1>SrmaLingua pro učitele: jazyky ve škole zdarma</h1>\n' +
      '<p class="lead">Aplikace na němčinu, angličtinu a španělštinu od A1 po C1, kterou můžete používat se třídou. Žáci skládají věty z barevných kartiček, takže nic nepíší a hned vidí, kam které slovo patří. Zdarma, bez reklam a bez sledovacích cookies.</p>\n' +
      '<p><a class="cta" href="/">Vyzkoušet zdarma →</a></p>\n' +
      '<h2>Co učitel dostane</h2>\n' +
      list([
        '<strong>Školní třída s kódem</strong>: žáci se přidají kódem, vy vidíte jejich přezdívky a pokrok.',
        '<strong>Zadávání úkolů</strong>: vyberete lekci a termín, v přehledu vidíte, kdo je hotový.',
        '<strong>Přehled po týdnech</strong>: lekce a XP každého žáka za poslední 4 týdny.',
        '<strong>Výsledky do Excelu</strong>: tabulku třídy stáhnete jedním tlačítkem.',
        '<strong>Kvízy</strong>: živě na tabuli nebo na doma odkazem; žáci se připojí kódem i bez účtu.',
        '<strong>Pracovní listy k tisku</strong>: z lekcí pro starší (A1–C1) i Trénink k maturitě B1, s řešením.',
        '<strong>Pro 1. stupeň</strong>: dětské třídy s Angličtinou pro malé, obrázkové kvízy a barevné listy.'
      ]) +
      '<h2>Jak začít</h2>\n<p>Založte si účet zdarma a v Profilu požádejte o učitelský účet. Po schválení můžete zakládat třídy a kvízy. Dotazy pište na danke@srma.cz.</p>\n' +
      '<h2>Proč skládání vět</h2>\n<p>Žák nemusí umět pravopis, aby si osvojil slovosled a gramatiku. Barvy kartiček ukazují slovní druhy a chyba se hned vysvětlí. Slovíčka i věty, ve kterých chybuje, se mu samy vracejí k opakování.</p>'
  );
  out['anglictina-pro-deti-aplikace/index.html'] = page(
    'anglictina-pro-deti-aplikace/',
    'Angličtina pro děti – aplikace zdarma bez reklam',
    'Angličtina pro malé děti zdarma: obrázky, poslech, hry Pexeso a Protiklady, hvězdičky a nálepky. Bez reklam, bez žebříčků a cizích lidí, s přehledem pro rodiče.',
    '<h1>Angličtina pro děti: aplikace zdarma a bez reklam</h1>\n' +
      '<p class="lead">Dětský režim SrmaLingua učí první anglická slovíčka přes obrázky a poslech. Dítě nemusí umět číst ani psát: poslouchá, ťuká na obrázky a sbírá hvězdičky.</p>\n' +
      '<p><a class="cta" href="/anglicka-slovicka-pro-deti/">Podívat se na slovíčka →</a></p>\n' +
      '<h2>Co dítě dělá</h2>\n' +
      list([
        '<strong>22 témat</strong> od zvířátek a barev po jídlo a oblečení, každé ve třech krátkých lekcích.',
        '<strong>Hry</strong>: Pexeso, které slovo přečte nahlas, a Protiklady (big – small, day – night).',
        '<strong>Zopakuj si</strong>: slova, ve kterých se spletlo, se mu samy vrátí.',
        '<strong>Hvězdičky a nálepky</strong> za dokončené lekce.'
      ]) +
      '<h2>Co rodič</h2>\n' +
      list([
        'Až <strong>5 dětských profilů</strong> pod jedním účtem, dítě se přihlásí PINem.',
        '<strong>Přehled pro rodiče</strong>: hotová témata, hvězdičky, slova k opakování a aktivita po týdnech.',
        '<strong>Týdenní souhrn e-mailem</strong> (dá se vypnout) a <strong>pracovní listy k tisku</strong>.',
        '<strong>Bez reklam, bez žebříčků a bez kontaktu s cizími lidmi</strong>. Dítě může být jen ve třídě svého učitele.'
      ]) +
      '<p>Dětské profily přidáte v Profilu po založení vlastního účtu zdarma.</p>',
    '/?kurz=en'
  );

  // --- Pracovní listy pro děti: ukázka listu (obrázky z dětského režimu), tisk všech listů v aplikaci po přihlášení ---
  if (kidSrc) {
    var pic = function (id) {
      var m = new RegExp("^  '?" + id.replace(/-/g, '\\-') + "'?: '(<svg[^']*)',$", 'm').exec(kidSrc.pics);
      return m ? m[1] : '';
    };
    var topic = function (id) {
      var m = new RegExp("\\{ id: '" + id + "', title: '([^']+)'[^\\n]*\\n([\\s\\S]*?)\\] \\},").exec(kidSrc.words);
      var ws = [];
      var re = /\{ pic: '([^']+)', word: '([^']+)', cz: '([^']+)' \}/g;
      var w;
      while (m && (w = re.exec(m[2]))) ws.push({ pic: w[1], word: w[2], cz: w[3] });
      return { title: m ? m[1] : id, words: ws };
    };
    var titles = [];
    var tre = /\{ id: '[a-z0-9-]+', title: '([^']+)'/g;
    var t;
    while ((t = tre.exec(kidSrc.words))) titles.push(t[1]);
    var zv = topic('zviratka');
    var left = zv.words.slice(0, 6);
    var right = left.map(function (_, i) { return left[(i + 2) % left.length]; });
    var fruit = topic('ovoce').words.slice(0, 4);
    var tile = function (w, i) { return '<span class="wt c' + (i % 4) + '">' + pic(w.pic) + '</span>'; };
    var sample =
      '<div class="ws" aria-label="Ukázka pracovního listu">' +
      '<div class="wtop"><div><strong>Zvířátka</strong><br /><small>Angličtina pro malé · pracovní list</small></div><span>Jméno: ____________</span></div>' +
      '<p class="wh"><b>1</b> Spoj čarou obrázek se slovem.</p><div class="wm">' +
      left.map(function (w, i) { return '<div>' + tile(w, i) + '</div><div><span class="chip">' + esc(right[i].word) + '</span></div>'; }).join('') +
      '</div><p class="wh"><b>2</b> Doplň chybějící písmenko.</p><div class="wg">' +
      fruit.map(function (w, i) {
        var at = Math.min(1, w.word.length - 1);
        return '<div>' + tile(w, i + 1) + '<span class="gap">' + esc(w.word.split('').map(function (c, k) { return k === at ? '_' : c; }).join(' ')) + '</span></div>';
      }).join('') +
      '</div></div>';
    var body =
      '<h1>Pracovní listy z angličtiny pro děti zdarma</h1>' +
      '<p class="lead">Barevné pracovní listy k vytištění pro děti, které začínají s angličtinou: obrázky, slovíčka a jednoduché úkoly. Pro rodiče na doma i pro učitele do hodiny. Zdarma a bez reklam.</p>' +
      '<h2>Ukázka listu</h2>' + sample +
      '<h2>Co v aplikaci najdete</h2><div class="box"><ul>' +
      '<li><strong>' + titles.length + ' témat</strong> a hra Protiklady: ' + esc(titles.slice(0, 8).join(', ')) + '…</li>' +
      '<li><strong>5 druhů listů</strong>: spoj a zakroužkuj, doplň písmenko, osmisměrka, napiš slovo a mix. Každé zamíchání dá nový list.</li>' +
      '<li><strong>Vlastní list</strong>: vyberete slova z libovolných témat a napíšete si nadpis.</li>' +
      '<li><strong>Pro starší</strong>: listy z lekcí němčiny, angličtiny a španělštiny (A1–C1) s řešením a Trénink k maturitě B1.</li>' +
      '</ul></div>' +
      '<p>Listy se tisknou na A4 přímo z aplikace. Stačí si zdarma založit účet. Děti si stejná slovíčka mohou procvičit i v dětském režimu se zvukem a hvězdičkami.</p>';
    out['pracovni-listy-anglictina-pro-deti/index.html'] = page(
      'pracovni-listy-anglictina-pro-deti/',
      'Pracovní listy z angličtiny pro děti zdarma k vytištění',
      'Barevné pracovní listy z angličtiny pro děti: ' + titles.length + ' témat s obrázky, spojovačky, osmisměrky, doplňování písmen. Pro rodiče i učitele, zdarma a bez reklam.',
      body,
      '/?pracovni-listy'
    );
    // --- Anglická slovíčka pro děti s obrázky (všechna témata dětského režimu) ---
    var ids = [];
    var ire = /\{ id: '([a-z0-9-]+)', title: '[^']+'/g;
    var im;
    while ((im = ire.exec(kidSrc.words))) ids.push(im[1]);
    var kTopics = ids.map(topic).filter(function (tp) { return tp.words.length; });
    var kCount = kTopics.reduce(function (n, tp) { return n + tp.words.length; }, 0);
    var kBody =
      '<h1>Anglická slovíčka pro děti s obrázky</h1>\n' +
      '<p class="lead">' + kCount + ' prvních anglických slovíček pro děti v ' + kTopics.length + ' tématech (' + esc(kTopics.slice(0, 4).map(function (tp) { return tp.title.toLowerCase(); }).join(', ')) + ' a další). Každé slovo má obrázek a český překlad. V aplikaci si je děti procvičí hrou se zvukem a hvězdičkami, rodiče i učitelé k nim vytisknou pracovní listy.</p>\n' +
      '<p><a class="cta" href="/pracovni-listy-anglictina-pro-deti/">Pracovní listy k těmto slovíčkům →</a></p>\n' +
      kTopics.map(function (tp) {
        return '<h2>' + esc(tp.title) + '</h2>\n<div class="wg">' + tp.words.map(function (w, i) {
          return '<div>' + tile(w, i) + '<span><strong lang="en">' + esc(w.word) + '</strong><br /><small>' + esc(w.cz) + '</small></span></div>';
        }).join('') + '</div>';
      }).join('\n');
    out['anglicka-slovicka-pro-deti/index.html'] = page(
      'anglicka-slovicka-pro-deti/',
      'Anglická slovíčka pro děti s obrázky | SrmaLingua',
      'Anglická slovíčka pro děti s obrázky a překladem: ' + kTopics.length + ' témat od zvířátek po barvy. Zdarma, s hrami a pracovními listy k vytištění.',
      kBody,
      '/?kurz=en'
    );
  }
  return out;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = buildSeoPages;
}
if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
  var fs = require('fs');
  var path = require('path');
  var src = fs.readFileSync(process.argv[2], 'utf8');
  var outDir = process.argv[3]; // volitelně argv[4] = kurzy/en.tsx
  var enSrc = process.argv[4] && fs.existsSync(process.argv[4]) ? fs.readFileSync(process.argv[4], 'utf8') : null;
  var esSrc = process.argv[5] && fs.existsSync(process.argv[5]) ? fs.readFileSync(process.argv[5], 'utf8') : null;
  var appDir = path.join(__dirname, 'app');
  var kidSrc = fs.existsSync(path.join(appDir, '19-deti-obrazky.tsx'))
    ? { pics: fs.readFileSync(path.join(appDir, '19-deti-obrazky.tsx'), 'utf8'), words: fs.readFileSync(path.join(appDir, '19b-deti-obsah.tsx'), 'utf8') }
    : null;
  var pages = buildSeoPages(src, enSrc, esSrc, kidSrc);
  Object.keys(pages).forEach(function (rel) {
    var file = path.join(outDir, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, pages[rel]);
  });
  console.log('SEO stránky: ' + Object.keys(pages).length);
}
