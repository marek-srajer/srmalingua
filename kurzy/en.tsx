// ============================================================================
// KURZ: ANGLIČTINA (en) – veškerý jazykový obsah kurzu
// Vkládá se za jádro aplikace (app/*.tsx) do stejného rozsahu jako kurzy/de.tsx
// a definuje stejná jména (viz hlavička kurzy/de.tsx). Pole „de“ v datech znamená
// „cizí jazyk“ – tady angličtinu.
// ============================================================================

const COURSE_TEXT = {
  v2Badge: 'CHYBA V POŘADÍ SLOVESA',
  demoError:
    'Chyba ve slovosledu: v angličtině jde sloveso hned za podmět a předmět až za sloveso. Slova se nedají přehazovat jako v češtině – pořadí říká, kdo co dělá.',
  extraWord: 'Sloveso máš na správném místě, ale ve větě ti přebývá slovo navíc, které tam nepatří.',
  correct: 'Výborně! Naprosto správný anglický slovosled.',
  vaultLegend:
    'Barvy kartiček ukazují druh slova: modrá = podstatná jména a zájmena, červená = slovesa, žlutá = přídavná jména, předložky a příslovce.',
  patternsSubtitle:
    'Žádné složité tabulky. Anglická věta má pevné pořadí: podmět, hned za ním sloveso a teprve potom zbytek věty.'
};

// ============================================================================
// SEKCE A PRŮVODCI SKLADBOU (A1 – A2)
// ============================================================================
const SECTIONS_DATA: Section[] = [
  {
    id: 'sec-1',
    order: 1,
    level: 'A1',
    title: 'Sekce 1 (A1): Pevné pořadí podmět – sloveso – zbytek',
    subtitle: 'Po podmětu jde hned sloveso, slova se nepřehazují',
    color: 'emerald',
    guidebook: {
      title: 'Průvodce skladbou (A1): Pevné pořadí S – V – O',
      ruleSummary:
        'Anglická věta má pevné pořadí: podmět (kdo?) – sloveso (co dělá?) – předmět (co?) – a na konec místo a čas. V češtině řekneš „Kávu piju ráno“ i „Ráno piju kávu“, v angličtině ale o významu rozhoduje pořadí. Podmět musí být vždy, i když ho v češtině vynecháš („Piju“ = „I drink“).',
      formulaBlocks: [
        { label: '1. Podmět (Kdo?)', example: 'I / My sister', pos: 'noun' },
        { label: '2. Sloveso (Co dělá?)', example: 'drink / drinks', pos: 'verb' },
        { label: '3. Zbytek věty (Co? Kde?)', example: 'hot tea', pos: 'adj_prep' }
      ],
      tips: [
        'Modré kartičky (podstatná jména a zájmena) stojí na začátku jako podmět.',
        'Červená kartička (sloveso) jde hned za podmět.',
        'U he / she / it dostane sloveso v přítomném čase koncovku -s: she drinks, Tom plays.'
      ],
      examples: [
        {
          cz: 'Piju (já) horký čaj.',
          de: [
            { text: 'I', pos: 'noun' },
            { text: 'drink', pos: 'verb' },
            { text: 'hot', pos: 'adj_prep' },
            { text: 'tea', pos: 'noun' }
          ]
        },
        {
          cz: 'Moje sestra má malý byt.',
          de: [
            { text: 'My sister', pos: 'noun' },
            { text: 'has', pos: 'verb' },
            { text: 'a small', pos: 'adj_prep' },
            { text: 'flat', pos: 'noun' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-2',
    order: 2,
    level: 'A2',
    title: 'Sekce 2 (A2): Časy – teď, včera a zítra',
    subtitle: 'Pomocná slovesa am, did, will a pořadí místo – čas',
    color: 'blue',
    guidebook: {
      title: 'Průvodce skladbou (A2): Pomocná slovesa a časy',
      ruleSummary:
        'Čas v angličtině často nese pomocné sloveso: am / is / are + -ing (právě teď), did (otázka a zápor v minulosti), will (budoucnost). Pořadí zůstává pevné – podmět stojí před slovesem i tehdy, když věta začíná časem („Yesterday I worked“, ne „Yesterday worked I“). Místo jde před čas: „in the park yesterday“.',
      formulaBlocks: [
        { label: '1. Podmět (Kdo?)', example: 'We', pos: 'noun' },
        { label: '2. Pomocné sloveso', example: 'are / will', pos: 'verb' },
        { label: '3. Hlavní sloveso', example: 'playing / play', pos: 'verb' },
        { label: '4. Zbytek (Co? Kde? Kdy?)', example: 'in the garden', pos: 'adj_prep' }
      ],
      tips: [
        'Po did, will, can, should a must následuje vždy základní tvar slovesa: Did you see…?, She will come.',
        'Minulý čas: pravidelná slovesa mají -ed (worked), nepravidelná vlastní tvar (went, bought, saw).',
        'Časový údaj (yesterday, tomorrow) může stát na začátku nebo na konci, nikdy mezi podmětem a slovesem.'
      ],
      examples: [
        {
          cz: 'Děti si hrají na zahradě.',
          de: [
            { text: 'The children', pos: 'noun' },
            { text: 'are', pos: 'verb' },
            { text: 'playing', pos: 'verb' },
            { text: 'in the garden', pos: 'adj_prep' }
          ]
        },
        {
          cz: 'Včera jsem (já) šel/šla do kina.',
          de: [
            { text: 'Yesterday', pos: 'adj_prep' },
            { text: 'I', pos: 'noun' },
            { text: 'went', pos: 'verb' },
            { text: 'to the cinema', pos: 'adj_prep' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-3',
    order: 3,
    level: 'B1',
    title: 'Sekce 3 (B1): Podmínky, trpný rod a delší věty',
    subtitle: 'If, who / which, was made, used to a nepřímé otázky',
    color: 'amber',
    guidebook: {
      title: 'Průvodce skladbou (B1): Věty se skládají z více částí',
      ruleSummary:
        'Na úrovni B1 se věty prodlužují: přidáváš podmínku (If it rains, …), vztažnou větu (the man who lives next door) nebo časovou větu (when the phone rang). Každá část má uvnitř pořád pořadí podmět – sloveso. Trpný rod (is made, was built) staví na začátek věc, o které se mluví.',
      formulaBlocks: [
        { label: '1. Podmínka / úvod', example: 'If it rains', pos: 'adj_prep' },
        { label: '2. Podmět', example: 'we', pos: 'noun' },
        { label: '3. Sloveso', example: 'will stay', pos: 'verb' },
        { label: '4. Zbytek', example: 'at home', pos: 'adj_prep' }
      ],
      tips: [
        'Po if a when v budoucnosti je přítomný čas: If it rains (ne „If it will rain“).',
        'Who pro lidi, which pro věci, that pro obojí.',
        'V nepřímé otázce se nepřehazuje: Do you know where she lives?'
      ],
      examples: [
        {
          cz: 'Jestli bude pršet, zůstaneme (my) doma.',
          de: [
            { text: 'If it rains', pos: 'adj_prep' },
            { text: 'we', pos: 'noun' },
            { text: 'will', pos: 'verb' },
            { text: 'stay', pos: 'verb' },
            { text: 'at home', pos: 'adj_prep' }
          ]
        },
        {
          cz: 'Ten hrad byl postaven ve 14. století.',
          de: [
            { text: 'The castle', pos: 'noun' },
            { text: 'was', pos: 'verb' },
            { text: 'built', pos: 'verb' },
            { text: 'in the 14th century', pos: 'adj_prep' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-4',
    order: 4,
    level: 'B2',
    title: 'Sekce 4 (B2): Kdyby, nepřímá řeč a jemné odstíny',
    subtitle: 'Kondicionály, posun časů, dedukce a spojky',
    color: 'purple',
    guidebook: {
      title: 'Průvodce skladbou (B2): Čas jako nástroj významu',
      ruleSummary:
        'Na B2 nese význam hlavně volba času: minulý čas po if znamená „kdyby“ (If I had time…), had + příčestí znamená „ještě dřív“ (the train had left), posun o čas zpět značí nepřímou řeč (she said she was tired). Pořadí slov zůstává pevné, mění se tvary sloves.',
      formulaBlocks: [
        { label: '1. If + minulý čas', example: 'If I had more time', pos: 'adj_prep' },
        { label: '2. Podmět', example: 'I', pos: 'noun' },
        { label: '3. would', example: 'would', pos: 'verb' },
        { label: '4. Sloveso + zbytek', example: 'travel more', pos: 'verb' }
      ],
      tips: [
        'Would nikdy nepatří do části s if: If I had (ne „If I would have“).',
        'V nepřímé řeči: will → would, can → could, am → was, viděl → had seen.',
        "Must = určitě, can't = určitě ne, mustn't = nesmíš."
      ],
      examples: [
        {
          cz: 'Kdybych (já) byl(a) tebou, vzal(a) bych tu práci.',
          de: [
            { text: 'If I were you', pos: 'adj_prep' },
            { text: 'I', pos: 'noun' },
            { text: 'would', pos: 'verb' },
            { text: 'take', pos: 'verb' },
            { text: 'the job', pos: 'noun' }
          ]
        },
        {
          cz: 'Řekla (ona), že je unavená.',
          de: [
            { text: 'She', pos: 'noun' },
            { text: 'said', pos: 'verb' },
            { text: 'that', pos: 'adj_prep' },
            { text: 'she', pos: 'noun' },
            { text: 'was', pos: 'verb' },
            { text: 'tired', pos: 'adj_prep' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-5',
    order: 5,
    level: 'C1',
    title: 'Sekce 5 (C1): Důraz, styl a jemné posuny významu',
    subtitle: 'Smíšené kondicionály, inverze, vytýkací věty, příčestné vazby a referování',
    color: 'rose',
    guidebook: {
      title: 'Průvodce skladbou (C1): Když se pořadí slov mění kvůli důrazu',
      ruleSummary:
        'Základ zůstává: podmět – sloveso – zbytek. Na C1 se ale pořadí mění záměrně: po Never / Not only / Hardly jde pomocné sloveso před podmět (inverze), vytýkací věty přesouvají důraz (What I need is…), příčestné vazby zkracují vedlejší věty (Having finished…, she went home).',
      formulaBlocks: [
        { label: '1. Úvodní výraz', example: 'Never / Not only', pos: 'adj_prep' },
        { label: '2. Pomocné sloveso', example: 'have / did', pos: 'verb' },
        { label: '3. Podmět', example: 'I / she', pos: 'noun' },
        { label: '4. Sloveso + zbytek', example: 'seen such a mess', pos: 'verb' }
      ],
      tips: [
        'Inverze je jako v otázce: Never have I seen… (jako Have I ever seen…?), jen s důrazem.',
        'U smíšených kondicionálů hlídej, jestli české „teď“ ukazuje na dnešní následek (would be) nebo na minulý (would have been).'
      ],
      examples: [
        {
          cz: 'Nikdy jsem (já) neviděl(a) takový nepořádek.',
          de: [
            { text: 'Never', pos: 'adj_prep' },
            { text: 'have', pos: 'verb' },
            { text: 'I', pos: 'noun' },
            { text: 'seen', pos: 'verb' },
            { text: 'such a mess', pos: 'noun' }
          ]
        }
      ]
    }
  }
];

// ============================================================================
// POMOCNÉ FUNKCE (náhoda se semínkem – používá je i jádro)
// ============================================================================
type GenSpec = RawSentenceSpec;
function genRng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const genSeed = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

type EnInfo = { label: string; rule: string; formula: FormulaSlot[] };
const fs = (slot: string, q: string, pos: PartOfSpeech | 'any'): FormulaSlot => ({ slot, guidingQuestion: q, pos } as FormulaSlot);

/** Zápis kartiček: 'I:n|drink:v|hot:a|tea:n' (n = jméno/zájmeno, v = sloveso, a = ostatní) */
const EN_POS: Record<string, PartOfSpeech> = { n: 'noun', v: 'verb', a: 'adj_prep' };
function enTiles(s: string): { text: string; pos: PartOfSpeech }[] {
  return s.split('|').map((t) => {
    const i = t.lastIndexOf(':');
    return { text: t.slice(0, i), pos: EN_POS[t.slice(i + 1)] || 'adj_prep' };
  });
}
function enSpec(cz: string, tiles: string, dis: string, info: EnInfo): RawSentenceSpec {
  const de = enTiles(tiles);
  const v = de.findIndex((t) => t.pos === 'verb');
  return { cz, de, distractors: enTiles(dis), formula: info.formula, formulaLabel: info.label, rule: info.rule, verbIndex: v < 0 ? 1 : v };
}
type EnRow = [string, string, string] | [string, string, string, EnInfo];
function enLevel(n: number, sectionId: string, level: CefrLevel, title: string, subtitle: string, info: EnInfo, rows: EnRow[]): LessonNode {
  const id = `en${n}`;
  return {
    id,
    sectionId,
    level,
    title,
    subtitle,
    xpReward: 20,
    wordsCount: 20,
    vocabRankRange: [(n - 1) * 50 + 1, n * 50],
    exercises: buildExercisesForLevel(id, level, rows.map((r) => enSpec(r[0], r[1], r[2], r[3] || info)))
  };
}

// ============================================================================
// VĚTNÉ VZORCE (nápověda „Větný vzorec“ u každé věty)
// ============================================================================
const I_SVO: EnInfo = {
  label: '[1. Podmět (Kdo?)] + [2. Sloveso (Co dělá? / Jaký je?)] + [3. Zbytek věty (Co? Jaký? Kde?)]',
  rule: 'Chyba ve slovosledu: v angličtině stojí sloveso hned za podmětem a předmět až za slovesem. Pořadí slov se nedá přehazovat jako v češtině.',
  formula: [fs('1. Podmět', 'Kdo / Co?', 'noun'), fs('2. Sloveso', 'Co dělá? / Jaký je?', 'verb'), fs('3. Zbytek věty', 'Co / Jaký / Kde?', 'any')]
};
const I_NEG: EnInfo = {
  label: "[1. Podmět] + [2. don't / doesn't] + [3. Sloveso (základní tvar)] + [4. Zbytek]",
  rule: "Zápor v přítomném čase: před sloveso dáš don't (u he / she / it doesn't). Po doesn't už sloveso nemá -s: She doesn't drink, ne „doesn't drinks“.",
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs("2. don't / doesn't", 'Zápor', 'verb'), fs('3. Sloveso', 'Co (ne)dělá?', 'verb'), fs('4. Zbytek', 'Co / Kde / Kdy?', 'any')]
};
const I_Q: EnInfo = {
  label: '[1. Do / Does] + [2. Podmět] + [3. Sloveso (základní tvar)] + [4. Zbytek]',
  rule: 'Otázka v přítomném čase začíná Do (u he / she / it Does), pak podmět a základní tvar slovesa. Bez Do / Does to nejde: ne „Like you tea?“, ale „Do you like tea?“.',
  formula: [fs('1. Do / Does', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Sloveso', 'Co dělá?', 'verb'), fs('4. Zbytek', 'Co / Kde?', 'any')]
};
const I_WH: EnInfo = {
  label: '[1. Tázací slovo] + [2. do / does] + [3. Podmět] + [4. Sloveso] + [5. Zbytek]',
  rule: 'Otázka s tázacím slovem (What, Where, When): tázací slovo, pak do / does, podmět a základní tvar slovesa.',
  formula: [fs('1. Tázací slovo', 'Co / Kde / Kdy?', 'adj_prep'), fs('2. do / does', 'Pomocné sloveso', 'verb'), fs('3. Podmět', 'Kdo?', 'noun'), fs('4. Sloveso', 'Co dělá?', 'verb'), fs('5. Zbytek', 'Další?', 'any')]
};
const I_THERE: EnInfo = {
  label: '[1. There] + [2. is / are] + [3. Co?] + [4. Kde?]',
  rule: 'Vazba there is / there are = „někde něco je“. Česky začínáme místem („Na stole je…“), anglicky začíná věta There is / There are a místo jde až na konec.',
  formula: [fs('1. There', 'Úvod', 'noun'), fs('2. is / are', 'Jedno / víc?', 'verb'), fs('3. Co?', 'Co tam je?', 'noun'), fs('4. Kde?', 'Kde?', 'adj_prep')]
};
const I_FREQ: EnInfo = {
  label: '[1. Podmět] + [2. Jak často?] + [3. Sloveso] + [4. Zbytek]',
  rule: 'Příslovce četnosti (always, usually, often, sometimes, never) stojí PŘED plnovýznamovým slovesem: I always drink…, ne „I drink always…“. Never je samo záporem – žádné druhé „don’t“.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. Jak často?', 'always / never…', 'adj_prep'), fs('3. Sloveso', 'Co dělá?', 'verb'), fs('4. Zbytek', 'Co / Kdy?', 'any')]
};
const I_CAN: EnInfo = {
  label: "[1. Podmět] + [2. can / can't] + [3. Sloveso (základní tvar)] + [4. Zbytek]",
  rule: 'Po can (umím, můžu) následuje základní tvar slovesa bez „to“ a bez -s: She can swim, ne „She can swims“ ani „can to swim“.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs("2. can / can't", 'Umí / může?', 'verb'), fs('3. Sloveso', 'Co udělat?', 'verb'), fs('4. Zbytek', 'Co / Jak?', 'any')]
};
const I_CANQ: EnInfo = {
  label: '[1. Can] + [2. Podmět] + [3. Sloveso] + [4. Zbytek]',
  rule: 'Otázka s can: Can jde na začátek, za něj podmět a základní tvar slovesa. Do / Does se tu nepoužívá.',
  formula: [fs('1. Can', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Sloveso', 'Co udělat?', 'verb'), fs('4. Zbytek', 'Co?', 'any')]
};
const I_CONT: EnInfo = {
  label: '[1. Podmět] + [2. am / is / are] + [3. Sloveso -ing] + [4. Zbytek]',
  rule: 'Přítomný průběhový čas: tvar be (I am, he / she is, we / you / they are) + sloveso s -ing. Popisuje, co se děje právě teď.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. am / is / are', 'Tvar be', 'verb'), fs('3. Sloveso -ing', 'Co právě dělá?', 'verb'), fs('4. Zbytek', 'Co / Kde / Kdy?', 'any')]
};
const I_CONTQ: EnInfo = {
  label: '[(Tázací slovo)] + [am / is / are] + [Podmět] + [Sloveso -ing] + [Zbytek]',
  rule: 'Otázka v průběhovém čase: am / is / are jde před podmět (Are you listening?). Tázací slovo stojí úplně na začátku (What are you doing?).',
  formula: [fs('1. (Tázací slovo) / be', 'Otázka', 'any'), fs('2. be / Podmět', 'Kdo?', 'any'), fs('3. Sloveso -ing', 'Co dělá?', 'verb'), fs('4. Zbytek', 'Další?', 'any')]
};
const I_PAST: EnInfo = {
  label: '[1. Kdy?] + [2. Podmět] + [3. Sloveso v minulém čase] + [4. Zbytek]',
  rule: 'Minulý čas: sloveso dostane -ed (worked, played) nebo má nepravidelný tvar (went, bought). Když věta začíná časem, podmět zůstává před slovesem: „Yesterday I worked“, ne „Yesterday worked I“.',
  formula: [fs('1. Kdy?', 'Kdy?', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Sloveso (minulý čas)', 'Co udělal?', 'verb'), fs('4. Zbytek', 'Co / Kde?', 'any')]
};
const I_WAS: EnInfo = {
  label: '[1. Podmět] + [2. was / were] + [3. Zbytek]',
  rule: 'Minulý čas slovesa be: was (I, he, she, it) a were (you, we, they). Zápor: wasn’t / weren’t.',
  formula: [fs('1. Podmět', 'Kdo / Co?', 'noun'), fs('2. was / were', 'Byl / byli?', 'verb'), fs('3. Zbytek', 'Jaký / Kde?', 'any')]
};
const I_WASQ: EnInfo = {
  label: '[1. Was / Were] + [2. Podmět] + [3. Kde?] + [4. Kdy?]',
  rule: 'Otázka s was / were: sloveso jde před podmět. Místo stojí před časem.',
  formula: [fs('1. Was / Were', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Kde?', 'Kde?', 'adj_prep'), fs('4. Kdy?', 'Kdy?', 'adj_prep')]
};
const I_DIDNEG: EnInfo = {
  label: "[1. Podmět] + [2. didn't] + [3. Sloveso (základní tvar)] + [4. Zbytek]",
  rule: "Zápor v minulém čase: didn't + základní tvar slovesa. Minulost už nese did, proto sloveso zůstává v základním tvaru: I didn't go, ne „didn't went“.",
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs("2. didn't", 'Zápor', 'verb'), fs('3. Sloveso', 'Co neudělal?', 'verb'), fs('4. Zbytek', 'Co / Kam?', 'any')]
};
const I_DIDQ: EnInfo = {
  label: '[1. Did] + [2. Podmět] + [3. Sloveso (základní tvar)] + [4. Zbytek]',
  rule: 'Otázka v minulém čase: Did + podmět + základní tvar slovesa: Did you see…?, ne „Did you saw…?“.',
  formula: [fs('1. Did', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Sloveso', 'Co udělal?', 'verb'), fs('4. Zbytek', 'Co / Kdy?', 'any')]
};
const I_DIDWH: EnInfo = {
  label: '[1. Tázací slovo] + [2. did] + [3. Podmět] + [4. Sloveso] + [5. Zbytek]',
  rule: 'Otázka s tázacím slovem v minulosti: Where / What + did + podmět + základní tvar slovesa.',
  formula: [fs('1. Tázací slovo', 'Kam / Co?', 'adj_prep'), fs('2. did', 'Pomocné sloveso', 'verb'), fs('3. Podmět', 'Kdo?', 'noun'), fs('4. Sloveso', 'Co udělal?', 'verb'), fs('5. Zbytek', 'Další?', 'any')]
};
const I_GOING: EnInfo = {
  label: '[1. Podmět] + [2. am / is / are going to] + [3. Sloveso] + [4. Zbytek] + [5. Kdy?]',
  rule: 'Plán do budoucna: be going to + základní tvar slovesa (I am going to cook). Časový údaj (tomorrow, next week) dej na konec věty.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. be going to', 'Plán', 'verb'), fs('3. Sloveso', 'Co udělat?', 'verb'), fs('4. Zbytek', 'Co / Kam?', 'any'), fs('5. Kdy?', 'Kdy?', 'adj_prep')]
};
const I_GOINGQ: EnInfo = {
  label: '[1. Are / Is] + [2. Podmět] + [3. going to] + [4. Sloveso] + [5. Zbytek]',
  rule: 'Otázka na plán: Are / Is jde před podmět, za něj going to a základní tvar slovesa.',
  formula: [fs('1. Are / Is', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. going to', 'Plán', 'verb'), fs('4. Sloveso', 'Co udělat?', 'verb'), fs('5. Zbytek', 'Kam?', 'any')]
};
const I_WILL: EnInfo = {
  label: "[1. Podmět] + [2. will / won't] + [3. Sloveso] + [4. Zbytek] + [5. Kdy?]",
  rule: "Budoucnost s will: will + základní tvar slovesa pro všechny osoby (I will, she will – bez -s). Zápor je won't.",
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs("2. will / won't", 'Budoucnost', 'verb'), fs('3. Sloveso', 'Co udělá?', 'verb'), fs('4. Zbytek', 'Co / Komu?', 'any'), fs('5. Kdy?', 'Kdy?', 'adj_prep')]
};
const I_WILLQ: EnInfo = {
  label: '[1. Will] + [2. Podmět] + [3. Sloveso] + [4. Zbytek]',
  rule: 'Otázka s will: Will jde na začátek, za něj podmět a základní tvar slovesa (Will you help me?).',
  formula: [fs('1. Will', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Sloveso', 'Co udělá?', 'verb'), fs('4. Zbytek', 'Komu?', 'any')]
};
const I_COMP: EnInfo = {
  label: '[1. Podmět] + [2. is / are / was] + [3. Přídavné jméno -er / more / the -est] + [4. than … / Kde?]',
  rule: 'Stupňování: krátká přídavná jména dostanou -er / -est (taller, the tallest), dlouhá more / the most (more expensive). Nepravidelné: good – better – the best. Srovnání vyjádří than (než).',
  formula: [fs('1. Podmět', 'Kdo / Co?', 'noun'), fs('2. Sloveso be', 'Je?', 'verb'), fs('3. Stupeň', 'Jaký víc?', 'adj_prep'), fs('4. than / Kde?', 'Než kdo?', 'any')]
};
const I_MODAL: EnInfo = {
  label: '[1. Podmět] + [2. must / should / have to] + [3. Sloveso] + [4. Zbytek]',
  rule: "Po must a should následuje základní tvar slovesa bez „to“ (You should rest). Have to se časuje: I have to, she has to. Pozor: mustn't = nesmíš, don't have to = nemusíš.",
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. Způsobové sloveso', 'Musí / měl by?', 'verb'), fs('3. Sloveso', 'Co udělat?', 'verb'), fs('4. Zbytek', 'Co / Kdy?', 'any')]
};
const I_MODALQ: EnInfo = {
  label: '[1. Should] + [2. Podmět] + [3. Sloveso] + [4. Zbytek]',
  rule: 'Otázka se should: Should jde na začátek, za něj podmět a základní tvar slovesa (Should I call…?).',
  formula: [fs('1. Should', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Sloveso', 'Co udělat?', 'verb'), fs('4. Zbytek', 'Koho / Co?', 'any')]
};
const I_PERF: EnInfo = {
  label: '[1. Podmět] + [2. have / has] + [3. (never / already / just)] + [4. Příčestí] + [5. Zbytek]',
  rule: 'Předpřítomný čas: have / has + příčestí minulé (been, seen, finished). Vyjadřuje zkušenost nebo to, co se právě stalo. Never, already a just stojí mezi have a příčestím; „deset let“ = for ten years, „od roku“ = since.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. have / has', 'Pomocné sloveso', 'verb'), fs('3. (never / just…)', 'Kdy vůbec?', 'adj_prep'), fs('4. Příčestí', 'Co zažil?', 'verb'), fs('5. Zbytek', 'Kde / Co?', 'any')]
};
const I_PERFQ: EnInfo = {
  label: '[1. Have / Has] + [2. Podmět] + [3. (ever)] + [4. Příčestí] + [5. Zbytek]',
  rule: 'Otázka v předpřítomném čase: Have / Has jde před podmět, za něj příčestí. Ever = někdy, yet = už (v otázce, na konci).',
  formula: [fs('1. Have / Has', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. (ever)', 'Někdy?', 'adj_prep'), fs('4. Příčestí', 'Co?', 'verb'), fs('5. Zbytek', 'Co / už?', 'any')]
};

// --- Vzorce B1 / B2 a příběhů ---
const I_PASTCONT: EnInfo = {
  label: '[1. Podmět] + [2. was / were] + [3. Sloveso -ing] + [4. Zbytek] + [5. (when …)]',
  rule: 'Minulý průběhový čas: was / were + sloveso s -ing. Popisuje, co právě probíhalo v určitou chvíli v minulosti, často když se stalo něco jiného (when the phone rang).',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. was / were', 'Tvar be', 'verb'), fs('3. Sloveso -ing', 'Co právě dělal?', 'verb'), fs('4. Zbytek', 'Co / Kde / Kdy?', 'any')]
};
const I_PASTCONTQ: EnInfo = {
  label: '[(Tázací slovo)] + [was / were] + [Podmět] + [Sloveso -ing] + [Zbytek]',
  rule: 'Otázka v minulém průběhovém čase: was / were jde před podmět (What were you doing?).',
  formula: [fs('1. Tázací slovo', 'Co?', 'adj_prep'), fs('2. was / were', 'Tvar be', 'verb'), fs('3. Podmět', 'Kdo?', 'noun'), fs('4. Sloveso -ing', 'Co dělal?', 'verb'), fs('5. Kdy?', 'Kdy?', 'any')]
};
const I_WHILE: EnInfo = {
  label: '[1. While …,] + [2. Podmět] + [3. was / were] + [4. Sloveso -ing]',
  rule: 'While (zatímco) spojuje dva děje, které probíhaly současně. Oba bývají v průběhovém čase.',
  formula: [fs('1. While …', 'Zatímco?', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. was / were', 'Tvar be', 'verb'), fs('4. Sloveso -ing', 'Co dělal?', 'verb')]
};
const I_COND1: EnInfo = {
  label: "[1. If + přítomný čas] + [2. Podmět] + [3. will / won't] + [4. Sloveso] + [5. Zbytek]",
  rule: 'Reálná podmínka: po if je přítomný čas, ne will! Will patří až do druhé části: If it rains, we will stay at home (ne „If it will rain“).',
  formula: [fs('1. If …', 'Jestli?', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs("3. will / won't", 'Budoucnost', 'verb'), fs('4. Sloveso', 'Co udělá?', 'verb'), fs('5. Zbytek', 'Co / Kam?', 'any')]
};
const I_COND1Q: EnInfo = {
  label: '[1. What] + [2. will] + [3. Podmět] + [4. Sloveso] + [5. if + přítomný čas]',
  rule: 'Otázka s podmínkou: What will you do if you lose…? I v otázce je po if přítomný čas.',
  formula: [fs('1. Tázací slovo', 'Co?', 'adj_prep'), fs('2. will', 'Budoucnost', 'verb'), fs('3. Podmět', 'Kdo?', 'noun'), fs('4. Sloveso', 'Co udělá?', 'verb'), fs('5. if …', 'Když?', 'adj_prep')]
};
const I_PERFPAST: EnInfo = {
  label: '[1. Podmět] + [2. have / has + příčestí  NEBO  minulý čas] + [3. Zbytek] + [4. (Kdy?)]',
  rule: 'Když řekneš, KDY se to stalo (yesterday, last year, in 2015), použij minulý čas. Když čas neříkáš, nebo děj trvá dodnes (since, for, already, yet, just), použij předpřítomný čas.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. Sloveso', 'have + příčestí / minulý čas', 'verb'), fs('3. Zbytek', 'Co / Kam?', 'any'), fs('4. Kdy?', 'Kdy / jak dlouho?', 'adj_prep')]
};
const I_PERFQWH: EnInfo = {
  label: '[1. How many times / How long] + [2. have / has] + [3. Podmět] + [4. Příčestí] + [5. Zbytek]',
  rule: 'Otázka v předpřítomném čase s tázacím výrazem: have / has jde před podmět, příčestí za něj.',
  formula: [fs('1. Tázací výraz', 'Kolikrát / jak dlouho?', 'adj_prep'), fs('2. have / has', 'Pomocné sloveso', 'verb'), fs('3. Podmět', 'Kdo?', 'noun'), fs('4. Příčestí', 'Co?', 'verb'), fs('5. Zbytek', 'Co?', 'any')]
};
const I_GER: EnInfo = {
  label: '[1. Podmět] + [2. Sloveso] + [3. -ing  NEBO  to + sloveso] + [4. Zbytek]',
  rule: 'Po enjoy, finish, stop, mind, avoid následuje -ing (I enjoy reading). Po want, decide, hope, plan, need následuje to + sloveso (I want to read). Po předložce je vždy -ing (interested in taking photos).',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. Sloveso', 'Co dělá?', 'verb'), fs('3. -ing / to …', 'Jaký tvar?', 'verb'), fs('4. Zbytek', 'Co?', 'any')]
};
const I_REL: EnInfo = {
  label: '[1. Jméno] + [2. who / which / that + vedlejší věta] + [3. Sloveso] + [4. Zbytek]',
  rule: 'Who je pro lidi, which pro věci a zvířata, that pro obojí, where pro místo. Vztažná věta stojí hned za jménem, ke kterému patří.',
  formula: [fs('1. Kdo / Co?', 'Jméno', 'noun'), fs('2. who / which / that …', 'Který?', 'adj_prep'), fs('3. Sloveso', 'Co dělá / je?', 'verb'), fs('4. Zbytek', 'Jaký / Co?', 'any')]
};
const I_RELOBJ: EnInfo = {
  label: '[1. Podmět] + [2. Sloveso] + [3. Předmět] + [4. who / which / that + vedlejší věta]',
  rule: 'Vztažná věta může patřit i k předmětu na konci věty: That is the woman who helped me.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. Sloveso', 'Co dělá?', 'verb'), fs('3. Předmět', 'Koho / Co?', 'noun'), fs('4. who / which …', 'Který?', 'adj_prep')]
};
const I_PASS: EnInfo = {
  label: '[1. Co?] + [2. is / are] + [3. Příčestí] + [4. (by …) / Kde / Kdy?]',
  rule: 'Trpný rod: tvar be + příčestí minulé (made, sold, spoken). Použiješ ho, když je důležitější věc než ten, kdo ji dělá. Původce uvádí by (by millions of people).',
  formula: [fs('1. Co?', 'Věc / člověk', 'noun'), fs('2. is / are', 'Tvar be', 'verb'), fs('3. Příčestí', 'Co se s tím děje?', 'verb'), fs('4. Zbytek', 'Kým / Kde?', 'any')]
};
const I_PASSQ: EnInfo = {
  label: '[1. (When) Is / Was] + [2. Co?] + [3. Příčestí] + [4. Zbytek]',
  rule: 'Otázka v trpném rodě: tvar be jde před věc, o které se mluví (Is breakfast included? When was the bridge built?).',
  formula: [fs('1. (Tázací slovo) / be', 'Otázka', 'any'), fs('2. Co?', 'Věc', 'any'), fs('3. Příčestí', 'Co se stalo?', 'verb'), fs('4. Zbytek', 'Kde?', 'any')]
};
const I_PASSPAST: EnInfo = {
  label: '[1. Co?] + [2. was / were] + [3. Příčestí] + [4. by … / Kdy?]',
  rule: 'Trpný rod v minulosti: was / were + příčestí minulé (was built, were broken). Kdo to udělal, řekneš pomocí by (by Picasso).',
  formula: [fs('1. Co?', 'Věc / člověk', 'noun'), fs('2. was / were', 'Tvar be', 'verb'), fs('3. Příčestí', 'Co se stalo?', 'verb'), fs('4. Zbytek', 'Kým / Kdy?', 'any')]
};
const I_USED: EnInfo = {
  label: '[1. Podmět] + [2. used to] + [3. Sloveso] + [4. Zbytek]',
  rule: "Used to + sloveso = dřív jsem to dělal(a), ale už ne. Zápor didn't use to, otázka Did you use to…? (po did je use bez -d).",
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. used to', 'Dřív', 'verb'), fs('3. Sloveso', 'Co dělal?', 'verb'), fs('4. Zbytek', 'Co / Kde?', 'any')]
};
const I_USEDQ: EnInfo = {
  label: '[1. Did] + [2. Podmět] + [3. use to] + [4. Sloveso] + [5. Zbytek]',
  rule: 'Otázka: Did + podmět + use to (bez -d) + sloveso.',
  formula: [fs('1. Did', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. use to', 'Dřív', 'verb'), fs('4. Sloveso', 'Co dělal?', 'verb'), fs('5. Zbytek', 'Kam?', 'any')]
};
const I_PHR: EnInfo = {
  label: '[1. Podmět / Please] + [2. Sloveso] + [3. Předmět] + [4. Částice (up / off / on / down)]',
  rule: 'Frázové sloveso = sloveso + částice (turn off, pick up, put on). Když je předmět zájmeno (it, them, you), musí stát MEZI slovesem a částicí: turn it off, ne „turn off it“.',
  formula: [fs('1. Podmět / Please', 'Kdo?', 'any'), fs('2. Sloveso', 'Co udělat?', 'verb'), fs('3. Předmět', 'Co / Koho?', 'noun'), fs('4. Částice', 'up / off / on…', 'adj_prep')]
};
const I_INDQ: EnInfo = {
  label: '[1. Can you tell me / Do you know] + [2. Tázací slovo] + [3. Podmět] + [4. Sloveso] + [5. Zbytek]',
  rule: 'V nepřímé otázce se pořadí nepřehazuje: Can you tell me where the station is? (ne „where is the station“). Do / does / did se v ní nepoužívá.',
  formula: [fs('1. Úvod', 'Can you tell me…', 'adj_prep'), fs('2. Tázací slovo', 'Kde / Kdy?', 'adj_prep'), fs('3. Podmět', 'Kdo / Co?', 'noun'), fs('4. Sloveso', 'Co dělá?', 'verb'), fs('5. Zbytek', 'Další?', 'any')]
};
const I_COND2: EnInfo = {
  label: '[1. If + minulý čas] + [2. Podmět] + [3. would] + [4. Sloveso] + [5. Zbytek]',
  rule: 'Nereálná podmínka v přítomnosti: po if je minulý čas (If I had…, If I were you…), v druhé části would + sloveso. Ne „If I would have…“.',
  formula: [fs('1. If …', 'Kdyby?', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs("3. would / wouldn't", 'Podmiňovací', 'verb'), fs('4. Sloveso', 'Co by udělal?', 'verb'), fs('5. Zbytek', 'Co?', 'any')]
};
const I_COND2B: EnInfo = {
  label: '[1. Podmět] + [2. would] + [3. Sloveso] + [4. Zbytek] + [5. if + minulý čas]',
  rule: 'Věta s if může stát i na konci: I wouldn’t do that if I were you. Pořadí uvnitř obou částí zůstává stejné.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs("2. would / wouldn't", 'Podmiňovací', 'verb'), fs('3. Sloveso', 'Co by udělal?', 'verb'), fs('4. Zbytek', 'Co?', 'any'), fs('5. if …', 'Kdyby?', 'adj_prep')]
};
const I_COND2Q: EnInfo = {
  label: '[1. What] + [2. would] + [3. Podmět] + [4. Sloveso] + [5. if + minulý čas]',
  rule: 'Otázka: What would you do if…? Po if zůstává minulý čas.',
  formula: [fs('1. Tázací slovo', 'Co?', 'adj_prep'), fs('2. would', 'Podmiňovací', 'verb'), fs('3. Podmět', 'Kdo?', 'noun'), fs('4. Sloveso', 'Co by udělal?', 'verb'), fs('5. if …', 'Kdyby?', 'adj_prep')]
};
const I_COND3: EnInfo = {
  label: '[1. If + had + příčestí] + [2. Podmět] + [3. would have] + [4. Příčestí] + [5. Zbytek]',
  rule: 'Nereálná podmínka v minulosti (už se to nedá změnit): If + had + příčestí, would have + příčestí. If I had known, I would have come.',
  formula: [fs('1. If + had …', 'Kdyby (tehdy)?', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs("3. would (n't) have", 'Podmiňovací', 'verb'), fs('4. Příčestí', 'Co by udělal?', 'verb'), fs('5. Zbytek', 'Co?', 'any')]
};
const I_COND3B: EnInfo = {
  label: '[1. Podmět] + [2. would have] + [3. Příčestí] + [4. Zbytek] + [5. if + had + příčestí]',
  rule: 'Věta s if může stát i na konci: I would have bought it if I had had the money.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. would have', 'Podmiňovací', 'verb'), fs('3. Příčestí', 'Co by udělal?', 'verb'), fs('4. Zbytek', 'Co?', 'any'), fs('5. if …', 'Kdyby?', 'adj_prep')]
};
const I_COND3Q: EnInfo = {
  label: '[1. What] + [2. would you have] + [3. Příčestí] + [4. if + had + příčestí]',
  rule: 'Otázka ve třetím kondicionálu: What would you have done if…?',
  formula: [fs('1. Tázací slovo', 'Co?', 'adj_prep'), fs('2. would you have', 'Podmiňovací', 'verb'), fs('3. Příčestí', 'Co?', 'verb'), fs('4. if …', 'Kdyby?', 'adj_prep')]
};
const I_REP: EnInfo = {
  label: '[1. Podmět] + [2. said / told / asked] + [3. (komu)] + [4. that / if / where] + [5. Podmět] + [6. Sloveso o čas zpět]',
  rule: 'V nepřímé řeči se čas posouvá o krok zpět: am → was, will → would, can → could, minulý čas → had + příčestí. Tell potřebuje osobu (told me), say ne. Příkaz: told him to wait.',
  formula: [fs('1. Podmět', 'Kdo mluvil?', 'noun'), fs('2. said / told / asked', 'Uvozovací sloveso', 'verb'), fs('3. (Komu?)', 'me / him…', 'any'), fs('4. that / if …', 'Spojka', 'adj_prep'), fs('5. Podmět', 'Kdo?', 'noun'), fs('6. Sloveso', 'Posunutý čas', 'verb')]
};
const I_PERFCONT: EnInfo = {
  label: '[1. Podmět] + [2. have / has been] + [3. Sloveso -ing] + [4. Zbytek] + [5. for / since]',
  rule: 'Předpřítomný průběhový čas: have / has been + -ing. Jak dlouho už něco trvá: for + doba (for two hours), since + začátek (since September). Česky přítomný čas („čekám“), anglicky ne!',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. have / has been', 'Pomocná slovesa', 'verb'), fs('3. Sloveso -ing', 'Co dělá?', 'verb'), fs('4. Zbytek', 'Co / Kde?', 'any'), fs('5. for / since', 'Jak dlouho?', 'adj_prep')]
};
const I_PERFCONTQ: EnInfo = {
  label: '[1. How long] + [2. have / has] + [3. Podmět] + [4. been + -ing] + [5. Zbytek]',
  rule: 'Otázka: How long have you been working here? (ne „How long do you work here“).',
  formula: [fs('1. How long', 'Jak dlouho?', 'adj_prep'), fs('2. have / has', 'Pomocné sloveso', 'verb'), fs('3. Podmět', 'Kdo?', 'noun'), fs('4. been + -ing', 'Co dělá?', 'verb'), fs('5. Zbytek', 'Kde?', 'any')]
};
const I_PASTPERF: EnInfo = {
  label: '[1. (When …)] + [2. Podmět] + [3. had] + [4. (already / never)] + [5. Příčestí] + [6. Zbytek]',
  rule: 'Předminulý čas: had + příčestí. Říká, že se něco stalo ještě DŘÍV než jiný minulý děj: When I arrived, the train had already left.',
  formula: [fs('1. When … / Úvod', 'Kdy?', 'adj_prep'), fs('2. Podmět', 'Kdo / Co?', 'noun'), fs('3. had', 'Pomocné sloveso', 'verb'), fs('4. Příčestí', 'Co se stalo dřív?', 'verb'), fs('5. Zbytek', 'Co?', 'any')]
};
const I_PASTPERFQ: EnInfo = {
  label: '[1. Had] + [2. Podmět] + [3. Příčestí] + [4. Zbytek]',
  rule: 'Otázka v předminulém čase: Had you finished…?',
  formula: [fs('1. Had', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Příčestí', 'Co?', 'verb'), fs('4. Zbytek', 'Co / Kdy?', 'any')]
};
const I_DED: EnInfo = {
  label: "[1. Podmět] + [2. must / can't / might (have)] + [3. be / příčestí] + [4. Zbytek]",
  rule: "Dedukce: must = určitě ano, can't = určitě ne, might / may = možná. O minulosti: must have / might have / can't have + příčestí. Pozor: mustn't znamená zákaz, ne „určitě ne“.",
  formula: [fs('1. Podmět', 'Kdo / Co?', 'noun'), fs('2. must / might / can’t', 'Jak jistě?', 'verb'), fs('3. Sloveso', 'be / příčestí', 'verb'), fs('4. Zbytek', 'Co / Kde?', 'any')]
};
const I_WISH: EnInfo = {
  label: '[1. I wish / If only] + [2. Podmět] + [3. Minulý čas / had + příčestí / would] + [4. Zbytek]',
  rule: 'Přání o přítomnosti: I wish + minulý čas (I wish I had…, I wish I were…). Lítost nad minulostí: I wish + had + příčestí. Když chceš, aby někdo něco změnil: I wish you would…',
  formula: [fs('1. I wish / If only', 'Kéž by', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Sloveso', 'Posunutý čas', 'verb'), fs('4. Zbytek', 'Co?', 'any')]
};
const I_CAUS: EnInfo = {
  label: '[1. Podmět] + [2. have / get] + [3. Co?] + [4. Příčestí] + [5. Zbytek]',
  rule: 'Když něco nedělám sám, ale nechám to udělat: have / get + věc + příčestí. I had my hair cut = nechal(a) jsem se ostříhat.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. have / get', 'Nechat', 'verb'), fs('3. Co?', 'Věc', 'noun'), fs('4. Příčestí', 'Co se s tím stalo?', 'verb'), fs('5. Zbytek', 'Kdy?', 'any')]
};
const I_CAUSQ: EnInfo = {
  label: '[1. Where] + [2. did] + [3. Podmět] + [4. have] + [5. Co?] + [6. Příčestí]',
  rule: 'Otázka: Where did you have that dress made?',
  formula: [fs('1. Tázací slovo', 'Kde?', 'adj_prep'), fs('2. did', 'Pomocné sloveso', 'verb'), fs('3. Podmět', 'Kdo?', 'noun'), fs('4. have', 'Nechat', 'verb'), fs('5. Co?', 'Věc', 'noun'), fs('6. Příčestí', 'Co?', 'verb')]
};
const I_TAG: EnInfo = {
  label: '[Oznamovací věta] + [Dovětek: pomocné sloveso + zájmeno]',
  rule: "Kladná věta má záporný dovětek (You are tired, aren't you?), záporná kladný (She doesn't smoke, does she?). Dovětek používá pomocné sloveso z věty (be, do, have, can, will); u plnovýznamových sloves do / did.",
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. Sloveso', 'Co dělá?', 'verb'), fs('3. Zbytek', 'Co?', 'any'), fs('4. Dovětek', 'že ano / že ne?', 'verb')]
};
const I_LINK: EnInfo = {
  label: '[1. Although / Despite / However …] + [2. Podmět] + [3. Sloveso] + [4. Zbytek]',
  rule: 'Although / even though + celá věta (Although it was raining…). Despite + podstatné jméno nebo -ing (Despite the rain…, Despite being rich…). However začíná novou větu. Because of + podstatné jméno, because + věta.',
  formula: [fs('1. Spojka / úvod', 'Přestože / navzdory?', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Sloveso', 'Co udělal?', 'verb'), fs('4. Zbytek', 'Co / Kam?', 'any')]
};
const I_STORY: EnInfo = {
  label: '[1. (Úvod: kdy / kde?)] + [2. Podmět] + [3. Sloveso] + [4. Zbytek]',
  rule: 'Příběh: věty na sebe navazují a používají gramatiku této kapitoly. Najdi nejdřív podmět a sloveso – zbytek věty jde za ně, úvod (kdy, kde) může stát na začátku.',
  formula: [fs('1. (Úvod)', 'Kdy / Kde?', 'any'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Sloveso', 'Co dělá / udělal?', 'verb'), fs('4. Zbytek', 'Co / Kde / Jak?', 'any')]
};

// ============================================================================
// ÚROVNĚ: 20 × 10 VĚT (A1: en1–en10, A2: en11–en20)
// ============================================================================
const EN_CORE_LEVELS: LessonNode[] = [
  enLevel(1, 'sec-1', 'A1', '1. Já jsem, ty jsi (sloveso be)', 'am / is / are + zbytek věty', I_SVO, [
    ['Jsem (já) z Česka.', 'I:n|am:v|from the Czech Republic:a', 'is:v|from England:a'],
    ['Jmenuji se Anna.', 'My name:n|is:v|Anna:n', 'am:v|Your name:n'],
    ['Jsi (ty) můj nejlepší kamarád.', 'You:n|are:v|my best:a|friend:n', 'is:v|my old:a'],
    ['Můj bratr je velmi vysoký.', 'My brother:n|is:v|very tall:a', 'are:v|My sister:n'],
    ['Ta káva je horká.', 'The coffee:n|is:v|hot:a', 'cold:a|are:v'],
    ['Jsme (my) v kavárně.', 'We:n|are:v|in a café:a', 'is:v|at home:a'],
    ['Ta kniha je zajímavá.', 'The book:n|is:v|interesting:a', 'boring:a|am:v'],
    ['Oni jsou moji rodiče.', 'They:n|are:v|my parents:n', 'is:v|my friends:n'],
    ['Je (to) krásný den.', 'It:n|is:v|a beautiful:a|day:n', 'are:v|night:n'],
    ['Moje sestra je učitelka.', 'My sister:n|is:v|a teacher:n', 'are:v|a doctor:n']
  ]),
  enLevel(2, 'sec-1', 'A1', '2. Jídlo a pití', 'Podmět + sloveso + co? (přítomný čas)', I_SVO, [
    ['Piju (já) horký čaj.', 'I:n|drink:v|hot tea:n', 'cold tea:n|eat:v'],
    ['Jíme (my) čerstvý chléb.', 'We:n|eat:v|fresh bread:n', 'drink:v|old bread:n'],
    ['Piješ (ty) studenou vodu.', 'You:n|drink:v|cold water:n', 'hot water:n|drinks:v'],
    ['Kupujeme (my) zeleninu na trhu.', 'We:n|buy:v|vegetables:n|at the market:a', 'buys:v|at the shop:a'],
    ['Mám (já) rád(a) pizzu.', 'I:n|like:v|pizza:n', 'likes:v|soup:n'],
    ['Vaří (oni) dobrou polévku.', 'They:n|cook:v|good:a|soup:n', 'cooks:v|bad:a'],
    ['Jím (já) jablko každý den.', 'I:n|eat:v|an apple:n|every day:a', 'eats:v|every week:a'],
    ['Potřebujeme (my) mléko a vejce.', 'We:n|need:v|milk and eggs:n', 'needs:v|bread and butter:n'],
    ['Piju (já) kávu bez cukru.', 'I:n|drink:v|coffee:n|without sugar:a', 'with milk:a|drinks:v'],
    ['Máme (my) rádi italské jídlo.', 'We:n|like:v|Italian:a|food:n', 'French:a|eats:v']
  ]),
  enLevel(3, 'sec-1', 'A1', '3. On, ona: koncovka -s', 'he / she / it + sloveso s -s', I_SVO, [
    ['Moje máma pije černou kávu.', 'My mum:n|drinks:v|black coffee:n', 'drink:v|green tea:n'],
    ['Tom hraje fotbal.', 'Tom:n|plays:v|football:n', 'play:v|tennis:n'],
    ['Mluví (ona) anglicky velmi dobře.', 'She:n|speaks:v|English:n|very well:a', 'speak:v|very fast:a'],
    ['Můj táta pracuje v bance.', 'My dad:n|works:v|in a bank:a', 'work:v|in a shop:a'],
    ['Moje sestra studuje medicínu.', 'My sister:n|studies:v|medicine:n', 'study:v|history:n'],
    ['Bydlí (on) v Londýně.', 'He:n|lives:v|in London:a', 'live:v|in Paris:a'],
    ['Anna čte zajímavou knihu.', 'Anna:n|reads:v|an interesting:a|book:n', 'read:v|a boring:a'],
    ['Vlak odjíždí v osm.', 'The train:n|leaves:v|at eight:a', 'leave:v|at nine:a'],
    ['Můj bratr se dívá na televizi.', 'My brother:n|watches:v|TV:n', 'watch:v|My sister:n'],
    ['Obchod zavírá v šest.', 'The shop:n|closes:v|at six:a', 'close:v|opens:v']
  ]),
  enLevel(4, 'sec-1', 'A1', '4. Rodina a bydlení', 'my, your, his, her + have / has', I_SVO, [
    ['Mám (já) jednoho bratra a jednu sestru.', 'I:n|have:v|one brother and one sister:n', 'has:v|two brothers:n'],
    ['Moje sestra má malý byt.', 'My sister:n|has:v|a small:a|flat:n', 'have:v|a big:a'],
    ['Máme (my) velkou zahradu.', 'We:n|have:v|a big:a|garden:n', 'has:v|a small:a'],
    ['Jeho žena je lékařka.', 'His wife:n|is:v|a doctor:n', 'Her husband:n|are:v'],
    ['Její syn chodí do školy.', 'Her son:n|goes:v|to school:a', 'His son:n|go:v'],
    ['Naše kuchyně je nová.', 'Our kitchen:n|is:v|new:a', 'Their kitchen:n|old:a'],
    ['Máš (ty) hezký pokoj.', 'You:n|have:v|a nice:a|room:n', 'has:v|an ugly:a'],
    ['Moji rodiče bydlí na vesnici.', 'My parents:n|live:v|in a village:a', 'lives:v|in a city:a'],
    ['Jejich dům má tři ložnice.', 'Their house:n|has:v|three bedrooms:n', 'have:v|two bathrooms:n'],
    ['Moje babička má kočku.', 'My grandma:n|has:v|a cat:n', 'have:v|a dog:n']
  ]),
  enLevel(5, 'sec-1', 'A1', '5. Nákupy, barvy a ceny', 'Přídavné jméno stojí před podstatným jménem', I_SVO, [
    ['Potřebuju (já) novou bundu.', 'I:n|need:v|a new:a|jacket:n', 'an old:a|needs:v'],
    ['Ta červená taška je velmi drahá.', 'The red bag:n|is:v|very expensive:a', 'cheap:a|The blue bag:n'],
    ['Tyto boty stojí čtyřicet liber.', 'These shoes:n|cost:v|forty pounds:n', 'costs:v|fourteen pounds:n'],
    ['Chci (já) bílé tričko.', 'I:n|want:v|a white:a|T-shirt:n', 'wants:v|a black:a'],
    ['Moje máma nosí modré šaty.', 'My mum:n|wears:v|a blue:a|dress:n', 'wear:v|a green:a'],
    ['Ten obchod prodává levné oblečení.', 'That shop:n|sells:v|cheap:a|clothes:n', 'sell:v|expensive:a'],
    ['Ten chléb stojí dvě libry.', 'The bread:n|costs:v|two pounds:n', 'cost:v|ten pounds:n'],
    ['Platím (já) kartou.', 'I:n|pay:v|by card:a', 'pays:v|in cash:a'],
    ['Kupujeme (my) dárky pro děti.', 'We:n|buy:v|presents:n|for the children:a', 'buys:v|for our friends:a'],
    ['Ta černá bunda je moc velká.', 'The black jacket:n|is:v|too big:a', 'too small:a|are:v']
  ]),
  enLevel(6, 'sec-1', 'A1', "6. Zápor: don't a doesn't", "Podmět + don't / doesn't + sloveso", I_NEG, [
    ['Nepiju (já) kávu.', "I:n|don't:v|drink:v|coffee:n", "doesn't:v|drinks:v"],
    ['Moje sestra nejí maso.', "My sister:n|doesn't:v|eat:v|meat:n", "don't:v|eats:v"],
    ['Nebydlíme (my) v Praze.', "We:n|don't:v|live:v|in Prague:a", "doesn't:v|lives:v"],
    ['Tom nemluví německy.', "Tom:n|doesn't:v|speak:v|German:n", "don't:v|speaks:v"],
    ['Nemám (já) rád(a) studené mléko.', "I:n|don't:v|like:v|cold milk:n", "doesn't:v|likes:v"],
    ['Nepracují (oni) v sobotu.', "They:n|don't:v|work:v|on Saturday:a", "doesn't:v|works:v"],
    ['Můj táta nehraje golf.', "My dad:n|doesn't:v|play:v|golf:n", "don't:v|plays:v"],
    ['Nemáš (ty) čas.', "You:n|don't:v|have:v|time:n", "doesn't:v|has:v"],
    ['Autobus v neděli nejezdí.', "The bus:n|doesn't:v|run:v|on Sunday:a", "don't:v|runs:v"],
    ['Nerozumím (já) té otázce.', "I:n|don't:v|understand:v|the question:n", "doesn't:v|understands:v"]
  ]),
  enLevel(7, 'sec-1', 'A1', '7. Otázky s Do a Does', 'Do / Does + podmět + sloveso', I_Q, [
    ['Piješ (ty) kávu?', 'Do:v|you:n|drink:v|coffee:n', 'Does:v|drinks:v'],
    ['Mluví (ona) anglicky?', 'Does:v|she:n|speak:v|English:n', 'Do:v|speaks:v'],
    ['Bydlíte (vy) v Brně?', 'Do:v|you:n|live:v|in Brno:a', 'Are:v|lives:v'],
    ['Pracuje tvůj bratr v Londýně?', 'Does:v|your brother:n|work:v|in London:a', 'Do:v|works:v'],
    ['Máte (vy) rádi pizzu?', 'Do:v|you:n|like:v|pizza:n', 'Does:v|likes:v'],
    ['Hraje Tom tenis?', 'Does:v|Tom:n|play:v|tennis:n', 'Do:v|plays:v'],
    ['Máš (ty) psa?', 'Do:v|you:n|have:v|a dog:n', 'Does:v|has:v'],
    ['Kdy začíná film?', 'When:a|does:v|the film:n|start:v', 'do:v|starts:v', I_WH],
    ['Kde bydlíš (ty)?', 'Where:a|do:v|you:n|live:v', 'does:v|lives:v', I_WH],
    ['Co děláš (ty) o víkendu?', 'What:a|do:v|you:n|do:v|at the weekend:a', 'does:v|make:v', I_WH]
  ]),
  enLevel(8, 'sec-1', 'A1', '8. There is / There are', 'Co kde je: There is / are + co + kde', I_THERE, [
    ['Na stole je jablko.', 'There:n|is:v|an apple:n|on the table:a', 'are:v|under the table:a'],
    ['V parku jsou dvě kavárny.', 'There:n|are:v|two cafés:n|in the park:a', 'is:v|in the city:a'],
    ['V mém pokoji je velká postel.', 'There:n|is:v|a big bed:n|in my room:a', 'are:v|in the kitchen:a'],
    ['V lednici je mléko.', 'There:n|is:v|some milk:n|in the fridge:a', 'are:v|on the shelf:a'],
    ['Ve třídě je dvacet studentů.', 'There:n|are:v|twenty students:n|in the class:a', 'is:v|twelve students:n'],
    ['Blízko nádraží je hotel.', 'There:n|is:v|a hotel:n|near the station:a', 'are:v|near the school:a'],
    ['Na zahradě jsou tři kočky.', 'There:n|are:v|three cats:n|in the garden:a', 'is:v|three dogs:n'],
    ['V naší ulici je pekárna.', 'There:n|is:v|a bakery:n|in our street:a', 'are:v|a bank:n'],
    ['Na zdi jsou obrázky.', 'There:n|are:v|pictures:n|on the wall:a', 'is:v|on the floor:a'],
    ['V lednici není žádné máslo.', "There:n|isn't:v|any butter:n|in the fridge:a", "aren't:v|any milk:n"]
  ]),
  enLevel(9, 'sec-1', 'A1', '9. Jak často? always, usually, never', 'Příslovce četnosti stojí před slovesem', I_FREQ, [
    ['Vždycky piju (já) kávu ke snídani.', 'I:n|always:a|drink:v|coffee:n|for breakfast:a', 'often:a|drinks:v'],
    ['Obvykle vstávám (já) v sedm.', 'I:n|usually:a|get up:v|at seven:a', 'gets up:v|never:a'],
    ['Moje sestra obvykle čte v posteli.', 'My sister:n|usually:a|reads:v|in bed:a', 'read:v|always:a'],
    ['Nikdy nejím (já) maso.', 'I:n|never:a|eat:v|meat:n', "don't:v|eats:v"],
    ['Někdy hrajeme (my) tenis.', 'Sometimes:a|we:n|play:v|tennis:n', 'plays:v|Never:a'],
    ['Tom obvykle chodí do práce pěšky.', 'Tom:n|usually:a|walks:v|to work:a', 'walk:v|often:a'],
    ['Úkoly dělám (já) vždycky večer.', 'I:n|always:a|do:v|my homework:n|in the evening:a', 'does:v|in the morning:a'],
    ['Můj táta nikdy nepije alkohol.', 'My dad:n|never:a|drinks:v|alcohol:n', "doesn't:v|drink:v"],
    ['V pátek se vždycky díváme (my) na film.', 'We:n|always:a|watch:v|a film on Fridays:n', 'watches:v|often:a'],
    ['Vždycky snídá (ona) v kuchyni.', 'She:n|always:a|has:v|breakfast:n|in the kitchen:a', 'have:v|in the garden:a']
  ]),
  enLevel(10, 'sec-1', 'A1', '10. Umím, můžu: can', "can / can't + základní tvar slovesa", I_CAN, [
    ['Umím (já) plavat.', 'I:n|can:v|swim:v', "swims:v|can't:v"],
    ['Moje sestra umí hrát na kytaru.', 'My sister:n|can:v|play:v|the guitar:n', 'plays:v|the piano:n'],
    ['Neumím (já) vařit.', "I:n|can't:v|cook:v", 'can:v|cooks:v'],
    ['Můžeš (ty) mi pomoct?', 'Can:v|you:n|help:v|me:n', 'Do:v|helps:v', I_CANQ],
    ['Tom umí mluvit třemi jazyky.', 'Tom:n|can:v|speak:v|three languages:n', 'speaks:v|two languages:n'],
    ['Můžeme (my) jít do kina.', 'We:n|can:v|go:v|to the cinema:a', 'goes:v|to the theatre:a'],
    ['Můj děda neumí řídit.', "My grandad:n|can't:v|drive:v", 'drives:v|can:v'],
    ['Můžu (já) otevřít okno?', 'Can:v|I:n|open:v|the window:n', 'Do:v|opens:v', I_CANQ],
    ['Umějí (oni) velmi dobře tancovat.', 'They:n|can:v|dance:v|very well:a', 'dances:v|very badly:a'],
    ['Tady nemůžeš (ty) parkovat.', "You:n|can't:v|park:v|here:a", 'parks:v|there:a']
  ]),
  // ==========================================================================
  // SEKCE 2 (A2)
  // ==========================================================================
  enLevel(11, 'sec-2', 'A2', '1. Právě teď: průběhový čas', 'am / is / are + sloveso -ing', I_CONT, [
    ['Teď čtu (já) knihu.', 'I:n|am:v|reading:v|a book now:n', 'read:v|is:v'],
    ['Moje máma právě vaří večeři.', 'My mum:n|is:v|cooking:v|dinner right now:n', 'cooks:v|are:v'],
    ['Děti si hrají na zahradě.', 'The children:n|are:v|playing:v|in the garden:a', 'is:v|play:v'],
    ['Teď zrovna nepracuju (já).', 'I:n|am not:v|working:v|at the moment:a', "don't:v|work:v"],
    ['Venku prší.', 'It:n|is:v|raining:v|outside:a', 'rains:v|snowing:v'],
    ['Co děláš (ty)?', 'What:a|are:v|you:n|doing:v', 'do:v|is:v', I_CONTQ],
    ['Tom teď spí.', 'Tom:n|is:v|sleeping now:v', 'sleeps:v|are:v'],
    ['Čekáme (my) na autobus.', 'We:n|are:v|waiting:v|for the bus:a', 'wait:v|is:v'],
    ['Mluví (ona) po telefonu.', 'She:n|is:v|talking:v|on the phone:a', 'talks:v|are:v'],
    ['Posloucháš (ty) mě?', 'Are:v|you:n|listening:v|to me:a', 'Do:v|listen:v', I_CONTQ]
  ]),
  enLevel(12, 'sec-2', 'A2', '2. Včera: minulý čas (-ed)', 'Pravidelná slovesa: worked, played, visited', I_PAST, [
    ['Včera jsem (já) pracoval(a) na zahradě.', 'Yesterday:a|I:n|worked:v|in the garden:a', 'work:v|Tomorrow:a'],
    ['Minulý týden jsme (my) navštívili babičku.', 'Last week:a|we:n|visited:v|our grandma:n', 'visit:v|Next week:a'],
    ['V sobotu hrál (on) fotbal.', 'On Saturday:a|he:n|played:v|football:n', 'plays:v|tennis:n'],
    ['Včera večer jsme se (my) dívali na film.', 'Last night:a|we:n|watched:v|a film:n', 'watch:v|a match:n'],
    ['Dnes ráno jsem (já) uklidil(a) kuchyň.', 'This morning:a|I:n|cleaned:v|the kitchen:n', 'clean:v|the bathroom:n'],
    ['Loni studovala (ona) v Anglii.', 'Last year:a|she:n|studied:v|in England:a', 'study:v|in Scotland:a'],
    ['Včera přijeli (oni) pozdě.', 'Yesterday:a|they:n|arrived:v|late:a', 'arrive:v|early:a'],
    ['Před dvěma dny jsem (já) volal(a) mámě.', 'Two days ago:a|I:n|called:v|my mum:n', 'call:v|my dad:n'],
    ['V pondělí Tom opravil kolo.', 'On Monday:a|Tom:n|repaired:v|his bike:n', 'repair:v|his car:n'],
    ['Minulé léto jsme (my) cestovali po Itálii.', 'Last summer:a|we:n|travelled:v|around Italy:a', 'travel:v|Next summer:a']
  ]),
  enLevel(13, 'sec-2', 'A2', '3. Nepravidelná slovesa', 'went, bought, saw, ate, met…', I_PAST, [
    ['Včera jsem (já) šel/šla do kina.', 'Yesterday:a|I:n|went:v|to the cinema:a', 'go:v|to the theatre:a'],
    ['Minulý týden koupila (ona) nové auto.', 'Last week:a|she:n|bought:v|a new car:n', 'buyed:v|buy:v'],
    ['Včera jsme (my) viděli Toma ve městě.', 'Yesterday:a|we:n|saw:v|Tom:n|in town:a', 'see:v|at home:a'],
    ['V sobotu napsal (on) dlouhý dopis.', 'On Saturday:a|he:n|wrote:v|a long letter:n', 'writed:v|write:v'],
    ['Dnes ráno jsem (já) snědl(a) dva rohlíky.', 'This morning:a|I:n|ate:v|two rolls:n', 'eat:v|eated:v'],
    ['Loni jeli (oni) do Skotska.', 'Last year:a|they:n|went:v|to Scotland:a', 'goed:v|go:v'],
    ['Včera večer přišla (ona) domů pozdě.', 'Last night:a|she:n|came:v|home late:a', 'comed:v|come:v'],
    ['V neděli jsme (my) měli velký oběd.', 'On Sunday:a|we:n|had:v|a big lunch:n', 'haved:v|have:v'],
    ['Před týdnem jsem (já) potkal(a) starého kamaráda.', 'A week ago:a|I:n|met:v|an old friend:n', 'meet:v|meeted:v'],
    ['Včera zapomněl (on) klíče doma.', 'Yesterday:a|he:n|forgot:v|his keys:n|at home:a', 'forget:v|forgetted:v']
  ]),
  enLevel(14, 'sec-2', 'A2', '4. Byl, byla: was a were', 'Minulý čas slovesa be', I_WAS, [
    ['Ten film byl velmi zajímavý.', 'The film:n|was:v|very interesting:a', 'were:v|very boring:a'],
    ['Byli jsme (my) na dovolené v Řecku.', 'We:n|were:v|on holiday in Greece:a', 'was:v|in Spain:a'],
    ['Byl(a) jsem (já) velmi unavený(á).', 'I:n|was:v|very tired:a', 'were:v|very happy:a'],
    ['Moji rodiče byli v Londýně.', 'My parents:n|were:v|in London:a', 'was:v|in Paris:a'],
    ['Počasí bylo hrozné.', 'The weather:n|was:v|terrible:a', 'were:v|lovely:a'],
    ['Byl(a) jsi (ty) včera ve škole?', 'Were:v|you:n|at school:a|yesterday:a', 'Was:v|at work:a', I_WASQ],
    ['Ten hotel nebyl drahý.', "The hotel:n|wasn't:v|expensive:a", "weren't:v|very big:a"],
    ['Obchody byly zavřené.', 'The shops:n|were:v|closed:a', 'was:v|open:a'],
    ['Byl to skvělý večírek.', 'It:n|was:v|a great party:n', 'were:v|a bad party:n'],
    ['Lidé byli velmi milí.', 'The people:n|were:v|very kind:a', 'was:v|very rude:a']
  ]),
  enLevel(15, 'sec-2', 'A2', '5. Did: otázky a zápor v minulosti', "Did / didn't + základní tvar slovesa", I_DIDQ, [
    ['Viděl(a) jsi (ty) ten nový film?', 'Did:v|you:n|see:v|the new film:n', 'saw:v|Do:v'],
    ['Nešel/nešla jsem (já) do práce.', "I:n|didn't:v|go:v|to work:a", "went:v|don't:v", I_DIDNEG],
    ['Koupila (ona) ten dům?', 'Did:v|she:n|buy:v|the house:n', 'bought:v|Does:v'],
    ['Nesnídali jsme (my).', "We:n|didn't:v|have:v|breakfast:n", "had:v|don't:v", I_DIDNEG],
    ['Zavolal Tom své mámě?', 'Did:v|Tom:n|call:v|his mum:n', 'called:v|Does:v'],
    ['Nerozuměl(a) jsem (já) té otázce.', "I:n|didn't:v|understand:v|the question:n", "understood:v|don't:v", I_DIDNEG],
    ['Hráli jste (vy) včera tenis?', 'Did:v|you:n|play:v|tennis:n|yesterday:a', 'played:v|Do:v'],
    ['Moje sestra nepřišla na večírek.', "My sister:n|didn't:v|come:v|to the party:a", "came:v|doesn't:v", I_DIDNEG],
    ['Kam jste (vy) jeli na dovolenou?', 'Where:a|did:v|you:n|go:v|on holiday:a', 'went:v|do:v', I_DIDWH],
    ['Co jsi (ty) dělal(a) o víkendu?', 'What:a|did:v|you:n|do:v|at the weekend:a', 'does:v|make:v', I_DIDWH]
  ]),
  enLevel(16, 'sec-2', 'A2', '6. Plány: going to', 'be going to + sloveso, čas na konci', I_GOING, [
    ['Chystám se (já) zítra uvařit večeři.', 'I:n|am going to:v|cook:v|dinner:n|tomorrow:a', 'cooked:v|cooks:v'],
    ['Příští týden se chystáme (my) navštívit babičku.', 'We:n|are going to:v|visit:v|our grandma:n|next week:a', 'is going to:v|visited:v'],
    ['Tom se chystá koupit nové kolo.', 'Tom:n|is going to:v|buy:v|a new bike:n', 'are going to:v|bought:v'],
    ['Chystají se (oni) prodat svůj dům.', 'They:n|are going to:v|sell:v|their house:n', 'is going to:v|sold:v'],
    ['V létě se chystám (já) učit italsky.', 'I:n|am going to:v|learn:v|Italian:n|in the summer:a', 'learning:v|is going to:v'],
    ['Chystá se (ona) studovat medicínu.', 'She:n|is going to:v|study:v|medicine:n', 'are going to:v|studied:v'],
    ['Dnes večer se chystáme (my) jít do kina.', 'We:n|are going to:v|go:v|to the cinema:a|tonight:a', 'went:v|is going to:v'],
    ['Bude pršet.', 'It:n|is going to:v|rain:v', 'are going to:v|rains:v'],
    ['Nemám (já) v plánu čekat.', 'I:n|am not going to:v|wait:v', "don't:v|waiting:v"],
    ['Chystáš se (ty) jet na ten koncert?', 'Are:v|you:n|going to:v|go:v|to the concert:a', 'Do:v|went:v', I_GOINGQ]
  ]),
  enLevel(17, 'sec-2', 'A2', '7. Budoucnost s will', "will / won't + základní tvar slovesa", I_WILL, [
    ['Zítra ti (já) zavolám.', 'I:n|will:v|call:v|you:n|tomorrow:a', 'calls:v|called:v'],
    ['Pomůžu (já) ti s úkolem.', 'I:n|will:v|help:v|you:n|with your homework:a', 'helps:v|helped:v'],
    ['Zítra bude slunečno.', 'It:n|will:v|be:v|sunny:a|tomorrow:a', 'is:v|rainy:a'],
    ['Nezapomenu (já) na to.', "I:n|won't:v|forget:v|it:n", 'will:v|forgot:v'],
    ['Pošle ti (ona) zprávu.', 'She:n|will:v|send:v|you:n|a message:n', 'sends:v|sent:v'],
    ['Vlak přijede v deset.', 'The train:n|will:v|arrive:v|at ten:a', 'arrived:v|at nine:a'],
    ['Budeme (my) tam za deset minut.', 'We:n|will:v|be:v|there:a|in ten minutes:a', 'were:v|in two hours:a'],
    ['Tom nepřijde.', "Tom:n|won't:v|come:v", 'will:v|came:v'],
    ['Otevřu (já) okno.', 'I:n|will:v|open:v|the window:n', 'opened:v|opens:v'],
    ['Pomůžeš (ty) mi?', 'Will:v|you:n|help:v|me:n', 'Do:v|helped:v', I_WILLQ]
  ]),
  enLevel(18, 'sec-2', 'A2', '8. Srovnávání: bigger, more expensive', 'Druhý a třetí stupeň přídavných jmen', I_COMP, [
    ['Můj bratr je vyšší než já.', 'My brother:n|is:v|taller:a|than me:a', 'tall:a|more tall:a'],
    ['Londýn je větší než Praha.', 'London:n|is:v|bigger:a|than Prague:a', 'big:a|more big:a'],
    ['Tohle auto je dražší.', 'This car:n|is:v|more expensive:a', 'expensiver:a|are:v'],
    ['Vlak je rychlejší než autobus.', 'The train:n|is:v|faster:a|than the bus:a', 'fast:a|more fast:a'],
    ['Dnes je tepleji než včera.', 'It:n|is:v|warmer:a|today:a|than yesterday:a', 'warm:a|more warm:a'],
    ['Angličtina je jednodušší než němčina.', 'English:n|is:v|easier:a|than German:a', 'easyer:a|more easy:a'],
    ['Ten film byl lepší než kniha.', 'The film:n|was:v|better:a|than the book:a', 'gooder:a|more good:a'],
    ['Moje taška je těžší než tvoje.', 'My bag:n|is:v|heavier:a|than yours:a', 'heavy:a|than your:a'],
    ['Tohle je nejlepší restaurace ve městě.', 'This:n|is:v|the best restaurant:n|in town:a', 'the better:a|the goodest:a'],
    ['Mount Everest je nejvyšší hora na světě.', 'Mount Everest:n|is:v|the highest mountain:n|in the world:a', 'the higher:a|of the world:a']
  ]),
  enLevel(19, 'sec-2', 'A2', '9. Musím, měl bys: must, have to, should', 'Povinnost, zákaz a rada', I_MODAL, [
    ['Měl(a) bys (ty) pít víc vody.', 'You:n|should:v|drink:v|more water:n', 'drinks:v|to drink:v'],
    ['Musím (já) jít k zubaři.', 'I:n|have to:v|go:v|to the dentist:a', 'has to:v|going:v'],
    ['Musí (ona) pracovat v sobotu.', 'She:n|has to:v|work:v|on Saturday:a', 'have to:v|works:v'],
    ['Nemusíš (ty) nic platit.', "You:n|don't have to:v|pay:v|anything:n", "mustn't:v|pays:v"],
    ['Tady nesmíš (ty) kouřit.', "You:n|mustn't:v|smoke:v|here:a", "don't have to:v|smokes:v"],
    ['Měli bychom (my) odejít dřív.', 'We:n|should:v|leave:v|earlier:a', 'leaves:v|to leave:v'],
    ['Děti musí jít brzy spát.', 'The children:n|have to:v|go to bed:v|early:a', 'has to:v|late:a'],
    ['Neměl(a) bys (ty) jíst tolik cukru.', "You:n|shouldn't:v|eat:v|so much sugar:n", 'should:v|eats:v'],
    ['Musíme (my) koupit lístky předem.', 'We:n|have to:v|buy:v|the tickets:n|in advance:a', 'has to:v|bought:v'],
    ['Mám (já) zavolat lékaře?', 'Should:v|I:n|call:v|a doctor:n', 'Do:v|called:v', I_MODALQ]
  ]),
  enLevel(20, 'sec-2', 'A2', '10. Už jsem to zažil(a): předpřítomný čas', 'have / has + příčestí (been, seen, done)', I_PERF, [
    ['Nikdy jsem (já) nebyl(a) ve Skotsku.', 'I:n|have:v|never:a|been:v|to Scotland:a', 'was:v|ever:a'],
    ['Už dokončila (ona) úkol.', 'She:n|has already:v|finished:v|her homework:n', 'have already:v|finish:v'],
    ['Právě jsme (my) přijeli.', 'We:n|have:v|just:a|arrived:v', 'has:v|arrive:v'],
    ['Viděl(a) jsi (ty) někdy slona?', 'Have:v|you:n|ever:a|seen:v|an elephant:n', 'saw:v|Did:v', I_PERFQ],
    ['Tom ztratil klíče (a nemůže je najít).', 'Tom:n|has:v|lost:v|his keys:n', 'have:v|lose:v'],
    ['Ještě jsem (já) nejedl(a).', "I:n|haven't:v|eaten:v|yet:a", "didn't:v|ate:v"],
    ['Bydlíme (my) tady už deset let.', 'We:n|have:v|lived:v|here:a|for ten years:a', 'since ten years:a|live:v'],
    ['Četl(a) jsi (ty) už tu knihu?', 'Have:v|you:n|read:v|the book:n|yet:a', 'Do:v|reading:v', I_PERFQ],
    ['Moji rodiče nikdy neletěli letadlem.', 'My parents:n|have:v|never:a|flown:v|on a plane:a', 'has:v|flew:v'],
    ['Znám ho (já) od roku 2020.', 'I:n|have:v|known:v|him:n|since 2020:a', 'for 2020:a|know:v']
  ])
];

// ============================================================================
// SEKCE 3 (B1) a 4 (B2): en21–en40
// ============================================================================
const EN_B_LEVELS: LessonNode[] = [
  enLevel(21, 'sec-3', 'B1', '1. Právě jsem…: minulý průběhový čas', 'was / were + -ing (when the phone rang)', I_PASTCONT, [
    ['Když zazvonil telefon, vařil(a) jsem (já) večeři.', 'I:n|was:v|cooking:v|dinner:n|when the phone rang:a', 'were:v|cooks:v'],
    ['Včera v osm jsme se (my) dívali na film.', 'We:n|were:v|watching:v|a film:n|at eight yesterday:a', 'was:v|watches:v'],
    ['Pršelo, když jsme (my) odcházeli.', 'It:n|was:v|raining:v|when we left:a', 'rain:v|were:v'],
    ['Tom spal, když jsem (já) přišel/přišla domů.', 'Tom:n|was:v|sleeping:v|when I came home:a', 'sleep:v|were:v'],
    ['Děti si celé odpoledne hrály na zahradě.', 'The children:n|were:v|playing:v|in the garden all afternoon:a', 'was:v|plays:v'],
    ['Co jsi (ty) dělal(a) včera v deset?', 'What:a|were:v|you:n|doing:v|at ten yesterday:a', 'was:v|did:v', I_PASTCONTQ],
    ['Nedávala (ona) pozor.', "She:n|wasn't:v|paying:v|attention:n", "weren't:v|paid:v"],
    ['Zatímco jsem (já) četl(a), moje sestra vařila.', 'While I was reading,:a|my sister:n|was:v|cooking:v', 'were:v|cook:v', I_WHILE],
    ['Čekali (oni) na autobus, když začalo sněžit.', 'They:n|were:v|waiting:v|for the bus:a|when it started to snow:a', 'was:v|waits:v'],
    ['Řídil(a) jsi (ty) příliš rychle.', 'You:n|were:v|driving:v|too fast:a', 'was:v|drives:v']
  ]),
  enLevel(22, 'sec-3', 'B1', '2. Jestli…: první kondicionál', 'If + přítomný čas, will + sloveso', I_COND1, [
    ['Jestli bude pršet, zůstaneme (my) doma.', 'If it rains,:a|we:n|will:v|stay:v|at home:a', 'If it will rain,:a|stayed:v'],
    ['Když budeš (ty) pospíchat, chytíš ten vlak.', 'If you hurry,:a|you:n|will:v|catch:v|the train:n', 'If you will hurry,:a|caught:v'],
    ['Jestli bude mít (on) čas, zavolá ti.', 'If he has time,:a|he:n|will:v|call:v|you:n', 'If he will have time,:a|calls:v'],
    ['Jestli nebudeš (ty) studovat, neuděláš zkoušku.', "If you don't study,:a|you:n|won't:v|pass:v|the exam:n", "If you won't study,:a|passed:v"],
    ['Když bude hezky, půjdeme (my) na pláž.', 'If the weather is nice,:a|we:n|will:v|go:v|to the beach:a', 'If the weather will be nice,:a|went:v'],
    ['Jestli to sníš (ty), bude ti špatně.', 'If you eat that,:a|you:n|will:v|feel:v|sick:a', 'If you will eat that,:a|felt:v'],
    ['Jestli Anna přijde, budeme (my) mít radost.', 'If Anna comes,:a|we:n|will:v|be:v|happy:a', 'If Anna will come,:a|were:v'],
    ['Když mi (ty) pomůžeš, budeme hotovi dřív.', 'If you help me,:a|we:n|will:v|finish:v|sooner:a', 'If you will help me,:a|finished:v'],
    ['Jestli zmeškám (já) autobus, půjdu pěšky.', 'If I miss the bus,:a|I:n|will:v|walk:v', 'If I will miss the bus,:a|walked:v'],
    ['Co budeš (ty) dělat, když ztratíš práci?', 'What:a|will:v|you:n|do:v|if you lose your job:a', 'would:v|if you will lose your job:a', I_COND1Q]
  ]),
  enLevel(23, 'sec-3', 'B1', '3. Už jsem tam byl, nebo jsem tam byl loni?', 'Předpřítomný × minulý čas', I_PERFPAST, [
    ['V Londýně jsem (já) byl(a) dvakrát.', 'I:n|have:v|been:v|to London:a|twice:a', 'was:v|go:v'],
    ['Loni jsem (já) jel(a) do Londýna.', 'I:n|went:v|to London:a|last year:a', 'have been:v|go:v'],
    ['Už jsi (ty) snídal(a)?', 'Have:v|you:n|had:v|breakfast:n|yet:a', 'Do:v|having:v', I_PERFQ],
    ['Včera jsem (já) ztratil(a) klíče.', 'I:n|lost:v|my keys:n|yesterday:a', 'have lost:v|lose:v'],
    ['Znám (já) Annu od roku 2018.', 'I:n|have:v|known:v|Anna:n|since 2018:a', 'know:v|for 2018:a'],
    ['Kdy jsi (ty) tady začal(a) pracovat?', 'When:a|did:v|you:n|start:v|working here:a', 'have:v|started:v', I_DIDWH],
    ['Ještě jsme (my) nedostali odpověď.', "We:n|haven't:v|received:v|an answer:n|yet:a", "didn't:v|receive:v"],
    ['V roce 2015 se (oni) přestěhovali do Brna.', 'They:n|moved:v|to Brno:a|in 2015:a', 'have moved:v|move:v'],
    ['Právě jsem (já) dokončil(a) zprávu.', 'I:n|have:v|just:a|finished:v|the report:n', 'finish:v|did:v'],
    ['Kolikrát jsi (ty) viděl(a) ten film?', 'How many times:a|have:v|you:n|seen:v|that film:n', 'did:v|saw:v', I_PERFQWH]
  ]),
  enLevel(24, 'sec-3', 'B1', '4. -ing, nebo to + sloveso?', 'enjoy reading × want to read', I_GER, [
    ['Rád(a) čtu (já) detektivky.', 'I:n|enjoy:v|reading:v|detective stories:n', 'to read:v|read:v'],
    ['Chci (já) se naučit japonsky.', 'I:n|want:v|to learn:v|Japanese:n', 'learning:v|learn:v'],
    ['Přestal (on) kouřit.', 'He:n|stopped:v|smoking:v', 'to smoke:v|smoke:v'],
    ['Rozhodli jsme se (my) prodat auto.', 'We:n|decided:v|to sell:v|the car:n', 'selling:v|sell:v'],
    ['Zajímá mě (já) fotografování.', 'I:n|am:v|interested in:a|taking:v|photos:n', 'to take:v|take:v'],
    ['Nevadí ti (ty) čekat?', 'Do:v|you:n|mind:v|waiting:v', 'to wait:v|wait:v', I_Q],
    ['Doufá (ona), že vyhraje.', 'She:n|hopes:v|to win:v', 'winning:v|win:v'],
    ['Dopsal(a) jsem (já) ten dopis.', 'I:n|finished:v|writing:v|the letter:n', 'to write:v|write:v'],
    ['Potřebujeme (my) koupit nové boty.', 'We:n|need:v|to buy:v|new shoes:n', 'buying:v|buy:v'],
    ['Vyhýbá se (on) řízení v noci.', 'He:n|avoids:v|driving:v|at night:a', 'to drive:v|drive:v']
  ]),
  enLevel(25, 'sec-3', 'B1', '5. Který, která: who, which, that', 'Vztažné věty stojí hned za jménem', I_REL, [
    ['Muž, který bydlí vedle, je lékař.', 'The man:n|who lives next door:a|is:v|a doctor:n', 'which lives next door:a|are:v'],
    ['Kniha, kterou čtu, je velmi napínavá.', 'The book:n|that I am reading:a|is:v|very exciting:a', 'who I am reading:a|are:v'],
    ['To je ta žena, která mi pomohla.', 'That:n|is:v|the woman:n|who helped me:a', 'which helped me:a|are:v', I_RELOBJ],
    ['Ztratil(a) jsem (já) deštník, který jsi mi dal(a).', 'I:n|lost:v|the umbrella:n|that you gave me:a', 'who you gave me:a|lose:v', I_RELOBJ],
    ['Lidé, kteří tam pracují, jsou velmi přátelští.', 'The people:n|who work there:a|are:v|very friendly:a', 'which work there:a|is:v'],
    ['Máme (my) psa, který rád plave.', 'We:n|have:v|a dog:n|which likes swimming:a', 'who like swimming:a|has:v', I_RELOBJ],
    ['Restaurace, kterou jsi (ty) doporučil(a), byla zavřená.', 'The restaurant:n|that you recommended:a|was:v|closed:a', 'who you recommended:a|were:v'],
    ['Znáš (ty) někoho, kdo mluví čínsky?', 'Do:v|you:n|know:v|anyone:n|who speaks Chinese:a', 'which speaks Chinese:a|knows:v', I_Q],
    ['Tohle je dům, kde jsem (já) se narodil(a).', 'This:n|is:v|the house:n|where I was born:a', 'which I was born:a|are:v', I_RELOBJ],
    ['Film, který jsme (my) viděli, byl nudný.', 'The film:n|that we saw:a|was:v|boring:a', 'who we saw:a|were:v']
  ]),
  enLevel(26, 'sec-3', 'B1', '6. Trpný rod: is made, are sold', 'be + příčestí, původce s by', I_PASS, [
    ['Anglicky se mluví po celém světě.', 'English:n|is:v|spoken:v|all over the world:a', 'are:v|speaks:v'],
    ['Tyhle hodinky se vyrábějí ve Švýcarsku.', 'These watches:n|are:v|made:v|in Switzerland:a', 'is:v|make:v'],
    ['Dopisy se doručují každé ráno.', 'Letters:n|are:v|delivered:v|every morning:a', 'is:v|deliver:v'],
    ['Večeře se podává v sedm.', 'Dinner:n|is:v|served:v|at seven:a', 'are:v|serves:v'],
    ['Vstupenky se prodávají online.', 'Tickets:n|are:v|sold:v|online:a', 'is:v|sell:v'],
    ['Rýže se pěstuje v Asii.', 'Rice:n|is:v|grown:v|in Asia:a', 'are:v|grows:v'],
    ['Kancelář se uklízí každý den.', 'The office:n|is:v|cleaned:v|every day:a', 'are:v|cleans:v'],
    ['Ten program používají miliony lidí.', 'The program:n|is:v|used:v|by millions of people:a', 'are:v|uses:v'],
    ['Auta se tady neopravují.', "Cars:n|aren't:v|repaired:v|here:a", "isn't:v|repair:v"],
    ['Je v ceně zahrnutá snídaně?', 'Is:v|breakfast:n|included:v|in the price:a', 'Are:v|includes:v', I_PASSQ]
  ]),
  enLevel(27, 'sec-3', 'B1', '7. Trpný rod v minulosti: was built', 'was / were + příčestí', I_PASSPAST, [
    ['Ten hrad byl postaven ve 14. století.', 'The castle:n|was:v|built:v|in the 14th century:a', 'were:v|build:v'],
    ['Amerika byla objevena v roce 1492.', 'America:n|was:v|discovered:v|in 1492:a', 'were:v|discover:v'],
    ['Ten obraz namaloval Picasso.', 'The painting:n|was:v|painted:v|by Picasso:a', 'were:v|paints:v'],
    ['Moje kolo bylo ukradeno.', 'My bike:n|was:v|stolen:v', 'were:v|stole:v'],
    ['Okna rozbila bouře.', 'The windows:n|were:v|broken:v|by the storm:a', 'was:v|broke:v'],
    ['Všichni byli pozváni na svatbu.', 'Everyone:n|was:v|invited:v|to the wedding:a', 'were:v|invite:v'],
    ['Ty dopisy byly napsány v roce 1920.', 'The letters:n|were:v|written:v|in 1920:a', 'was:v|wrote:v'],
    ['Zápas byl zrušen kvůli dešti.', 'The match:n|was:v|cancelled:v|because of the rain:a', 'were:v|cancel:v'],
    ['Nikdo nebyl zraněn.', 'Nobody:n|was:v|hurt:v', 'were:v|hurts:v'],
    ['Kdy byl ten most postaven?', 'When:a|was:v|the bridge:n|built:v', 'were:v|build:v', I_PASSQ]
  ]),
  enLevel(28, 'sec-3', 'B1', '8. Dřív jsem…: used to', 'used to + sloveso = dřív, ale už ne', I_USED, [
    ['Dřív jsem (já) hrál(a) na klavír.', 'I:n|used to:v|play:v|the piano:n', 'use to:v|plays:v'],
    ['Dřív kouřil (on).', 'He:n|used to:v|smoke:v', 'use to:v|smokes:v'],
    ['Dřív jsme (my) bydleli na vesnici.', 'We:n|used to:v|live:v|in a village:a', 'use to:v|lives:v'],
    ['Moje babička dřív pekla chleba.', 'My grandma:n|used to:v|bake:v|bread:n', 'use to:v|bakes:v'],
    ['Dřív tady stával kostel.', 'There:n|used to:v|be:v|a church:n|here:a', 'use to:v|been:v'],
    ['Dřív jsem (já) nenosil(a) brýle.', "I:n|didn't use to:v|wear:v|glasses:n", "didn't used to:v|wore:v"],
    ['Chodil(a) jsi (ty) dřív do kina?', 'Did:v|you:n|use to:v|go:v|to the cinema:a', 'used to:v|went:v', I_USEDQ],
    ['Dřív jezdili (oni) do školy na kole.', 'They:n|used to:v|cycle:v|to school:a', 'use to:v|cycles:v'],
    ['Tom byl dřív velmi plachý.', 'Tom:n|used to:v|be:v|very shy:a', 'use to:v|been:v'],
    ['Dřív jsme (my) trávili léta u moře.', 'We:n|used to:v|spend:v|our summers:n|by the sea:a', 'use to:v|spends:v']
  ]),
  enLevel(29, 'sec-3', 'B1', '9. Frázová slovesa: turn it off', 'Zájmeno stojí mezi slovesem a částicí', I_PHR, [
    ['Prosím, vypni to.', 'Please:a|turn:v|it:n|off:a', 'on:a|turns:v'],
    ['Starám se (já) o mladšího bratra.', 'I:n|look after:v|my younger brother:n', 'look for:v|looks after:v'],
    ['Přestal(a) jsem (já) jíst sladkosti.', 'I:n|gave up:v|eating sweets:n', 'give up:v|gave off:v'],
    ['Zvedni to!', 'Pick:v|it:n|up:a', 'Picks:v|down:a'],
    ['Musíme (my) to vyřešit.', 'We:n|have to:v|sort:v|it:n|out:a', 'sorts:v|off:a'],
    ['Prosím, vyplň ten formulář.', 'Please:a|fill in:v|the form:n', 'fill up:v|fills in:v'],
    ['Obleč si to.', 'Put:v|it:n|on:a', 'Puts:v|off:a'],
    ['Nikdy se (my) nevzdáme.', 'We:n|will:v|never:a|give up:v', 'gave up:v|gives up:v'],
    ['Prosím, ztlum to.', 'Please:a|turn:v|it:n|down:a', 'up:a|turns:v'],
    ['Vyzvednu tě (já) v šest.', 'I:n|will:v|pick:v|you:n|up:a|at six:a', 'picks:v|off:a']
  ]),
  enLevel(30, 'sec-3', 'B1', '10. Víš, kde…? Nepřímé otázky', 'Can you tell me where the station is?', I_INDQ, [
    ['Můžete mi říct, kde je nádraží?', 'Can you tell me:a|where:a|the station:n|is:v', 'are:v|does:v'],
    ['Víš (ty), kdy začíná film?', 'Do you know:a|when:a|the film:n|starts:v', 'does:v|start:v'],
    ['Nevím (já), kde (ona) bydlí.', "I don't know:a|where:a|she:n|lives:v", 'does:v|live:v'],
    ['Můžeš mi říct, kolik to stojí?', 'Can you tell me:a|how much:a|it:n|costs:v', 'does:v|cost:v'],
    ['Zajímalo by mě, proč (on) odešel.', 'I wonder:a|why:a|he:n|left:v', 'did:v|leave:v'],
    ['Nevíte (vy), jestli je otevřeno?', 'Do you know:a|if:a|it:n|is:v|open:a', 'are:v|does:v'],
    ['Řekni mi, co (ty) chceš.', 'Tell me:a|what:a|you:n|want:v', 'do:v|wants:v'],
    ['Nemůžu si (já) vzpomenout, kam jsem dal(a) klíče.', "I can't remember:a|where:a|I:n|put:v|my keys:n", 'did:v|puts:v'],
    ['Můžete mi říct, jak se dostanu na letiště?', 'Can you tell me:a|how:a|I:n|can get:v|to the airport:a', 'can I get:v|do:v'],
    ['Víš (ty), kdo vyhrál?', 'Do you know:a|who:a|won:v', 'did win:v|wins:v']
  ]),
  // --------------------------------------------------------------- B2
  enLevel(31, 'sec-4', 'B2', '1. Kdybych…: druhý kondicionál', 'If + minulý čas, would + sloveso', I_COND2, [
    ['Kdybych (já) měl(a) víc času, víc bych cestoval(a).', 'If I had more time,:a|I:n|would:v|travel:v|more:a', 'If I would have more time,:a|will:v'],
    ['Kdybych (já) byl(a) tebou, vzal(a) bych tu práci.', 'If I were you,:a|I:n|would:v|take:v|the job:n', 'If I am you,:a|will:v'],
    ['Kdyby (ona) uměla řídit, koupila by si auto.', 'If she could drive,:a|she:n|would:v|buy:v|a car:n', 'If she can drive,:a|will:v'],
    ['Kdybychom (my) vyhráli v loterii, koupili bychom dům.', 'If we won the lottery,:a|we:n|would:v|buy:v|a house:n', 'If we win the lottery,:a|bought:v'],
    ['Kdyby nepršelo, šli bychom (my) ven.', "If it wasn't raining,:a|we:n|would:v|go:v|out:a", "If it isn't raining,:a|went:v"],
    ['Co bys (ty) dělal(a), kdybys ztratil(a) telefon?', 'What:a|would:v|you:n|do:v|if you lost your phone:a', 'will:v|if you lose your phone:a', I_COND2Q],
    ['Kdyby tu byl Tom, věděl by, co dělat.', 'If Tom were here,:a|he:n|would:v|know:v|what to do:a', 'If Tom is here,:a|knew:v'],
    ['Já bych to na tvém místě nedělal(a).', "I:n|wouldn't:v|do:v|that:n|if I were you:a", "won't:v|if I am you:a", I_COND2B],
    ['Kdybych (já) bydlel(a) blíž, chodil(a) bych pěšky.', 'If I lived closer,:a|I:n|would:v|walk:v', 'If I live closer,:a|walked:v'],
    ['Kdybys (ty) víc spal(a), nebyl(a) bys tak unavený(á).', "If you slept more,:a|you:n|wouldn't:v|be:v|so tired:a", "If you sleep more,:a|won't:v"]
  ]),
  enLevel(32, 'sec-4', 'B2', '2. Kdybych byl tehdy…: třetí kondicionál', 'If + had + příčestí, would have + příčestí', I_COND3, [
    ['Kdybych (já) to tehdy věděl(a), přišel/přišla bych dřív.', 'If I had known,:a|I:n|would have:v|come:v|earlier:a', 'If I would have known,:a|came:v'],
    ['Kdybychom (my) tehdy vyrazili dřív, nezmeškali bychom vlak.', "If we had left earlier,:a|we:n|wouldn't have:v|missed:v|the train:n", 'If we left earlier,:a|miss:v'],
    ['Kdyby (ona) tehdy víc studovala, udělala by zkoušku.', 'If she had studied more,:a|she:n|would have:v|passed:v|the exam:n', 'If she would have studied more,:a|pass:v'],
    ['Kdybys (ty) mi tehdy zavolal(a), pomohl(a) bych ti.', 'If you had called me,:a|I:n|would have:v|helped:v|you:n', 'If you called me,:a|help:v'],
    ['Kdyby tehdy nepršelo, hráli bychom (my) tenis.', "If it hadn't rained,:a|we:n|would have:v|played:v|tennis:n", "If it didn't rain,:a|play:v"],
    ['Kdyby Tom tehdy nejel tak rychle, neměl by nehodu.', "If Tom hadn't driven so fast,:a|he:n|wouldn't have:v|had:v|an accident:n", "If Tom didn't drive so fast,:a|have:v"],
    ['Tehdy bych (já) to koupil(a), kdybych měl(a) peníze.', 'I:n|would have:v|bought:v|it:n|if I had had the money:a', 'if I would have had the money:a|buy:v', I_COND3B],
    ['Kdybychom (my) si tehdy vzali mapu, nezabloudili bychom.', "If we had taken a map,:a|we:n|wouldn't have:v|got:v|lost:a", 'If we took a map,:a|get:v'],
    ['Kdybys (ty) mě tehdy poslechl(a), nestalo by se to.', "If you had listened to me,:a|this:n|wouldn't have:v|happened:v", 'If you listened to me,:a|happen:v'],
    ['Co bys (ty) tehdy udělal(a), kdyby ses to nedozvěděl(a)?', "What:a|would you have:v|done:v|if you hadn't found out:a", "did:v|if you didn't find out:a", I_COND3Q]
  ]),
  enLevel(33, 'sec-4', 'B2', '3. Řekla, že…: nepřímá řeč', 'Posun času o krok zpět', I_REP, [
    ['Řekla (ona), že je unavená.', 'She:n|said:v|that:a|she:n|was:v|tired:a', 'were:v|told:v'],
    ['Řekl mi (on), že přijde další den.', 'He:n|told:v|me:n|that:a|he:n|would come:v|the next day:a', 'will come:v|said:v'],
    ['Tom řekl, že umí plavat.', 'Tom:n|said:v|that:a|he:n|could:v|swim:v', 'swims:v|told:v'],
    ['Řekli (oni), že ten film už viděli.', 'They:n|said:v|that:a|they:n|had seen:v|the film:n', 'has seen:v|told:v'],
    ['Anna mi řekla, že bydlí v Londýně.', 'Anna:n|told:v|me:n|that:a|she:n|lived:v|in London:a', 'live:v|said:v'],
    ['Řekl(a) jsem (já) mu, ať počká.', 'I:n|told:v|him:n|to wait:v', 'said:v|wait:v'],
    ['Zeptala se (ona) mě, kde bydlím.', 'She:n|asked:v|me:n|where:a|I:n|lived:v', 'do I live:v|said:v'],
    ['Zeptal se (on), jestli mám čas.', 'He:n|asked:v|if:a|I:n|had:v|time:n', 'has:v|told:v'],
    ['Řekli (oni) nám, ať nemluvíme.', 'They:n|told:v|us:n|not to talk:v', "don't talk:v|said:v"],
    ['Řekla (ona), že zavolá.', 'She:n|said:v|that:a|she:n|would:v|call:v', 'calls:v|told:v']
  ]),
  enLevel(34, 'sec-4', 'B2', '4. Jak dlouho už…: předpřítomný průběhový', 'have been + -ing, for / since', I_PERFCONT, [
    ['Čekám (já) tu už dvě hodiny.', 'I:n|have been:v|waiting:v|here for two hours:a', 'am:v|here since two hours:a'],
    ['Učí se (ona) anglicky od září.', 'She:n|has been:v|learning:v|English:n|since September:a', 'have been:v|for September:a'],
    ['Celé ráno prší.', 'It:n|has been:v|raining:v|all morning:a', 'is:v|rained:v'],
    ['Jak dlouho tu (ty) pracuješ?', 'How long:a|have:v|you:n|been working:v|here:a', 'do:v|are working:v', I_PERFCONTQ],
    ['Hledáme (my) byt už měsíce.', 'We:n|have been:v|looking for:v|a flat:n|for months:a', 'are:v|since months:a'],
    ['Tom hraje na kytaru od svých deseti let.', 'Tom:n|has been:v|playing:v|the guitar:n|since he was ten:a', 'have been:v|for he was ten:a'],
    ['Silnici opravují (oni) už tři týdny.', 'They:n|have been:v|repairing:v|the road:n|for three weeks:a', 'has been:v|since three weeks:a'],
    ['Celý den (já) píšu slohovku.', 'I:n|have been:v|writing:v|an essay:n|all day:a', 'am:v|wrote:v'],
    ['Od pěti hodin (ona) pracuje na zahradě.', "She:n|has been:v|working:v|in the garden since five o'clock:a", "have been:v|in the garden for five o'clock:a"],
    ['Chodí (oni) spolu dva roky.', 'They:n|have been:v|going out:v|together:a|for two years:a', 'are:v|since two years:a']
  ]),
  enLevel(35, 'sec-4', 'B2', '5. Už předtím: předminulý čas', 'had + příčestí', I_PASTPERF, [
    ['Když jsem (já) dorazil(a), vlak už odjel.', 'When I arrived,:a|the train:n|had already:v|left:v', 'has already:v|leaved:v'],
    ['Když jsme (my) tam dorazili, film už začal.', 'When we got there,:a|the film:n|had already:v|started:v', 'has already:v|starts:v'],
    ['Do té doby jsem (já) nikdy neletěl(a) letadlem.', 'Until then,:a|I:n|had:v|never:a|been:v|on a plane:a', 'have:v|be:v'],
    ['Uvědomil(a) jsem si (já), že jsem zapomněl(a) klíče.', 'I realised:a|that:a|I:n|had:v|forgotten:v|my keys:n', 'has:v|forget:v'],
    ['Byl unavený, protože (on) celou noc pracoval.', 'He was tired:a|because:a|he:n|had:v|worked:v|all night:a', 'has:v|works:v'],
    ['Než jsem (já) přišel/přišla, (ona) už uvařila večeři.', 'She:n|had:v|cooked:v|dinner:n|before I came:a', 'has:v|cooks:v'],
    ['Když dorazila policie, zloději už utekli.', 'When the police arrived,:a|the thieves:n|had:v|escaped:v', 'have:v|escape:v'],
    ['Do té doby (ona) nikdy neviděla moře.', 'Until then,:a|she:n|had:v|never:a|seen:v|the sea:n', 'has:v|see:v'],
    ['Když jsem se (já) probudil(a), všichni už odešli.', 'When I woke up,:a|everyone:n|had:v|left:v', 'have:v|leaves:v'],
    ['Dodělal(a) jsi (ty) úkol, ještě než jsi šel/šla spát?', 'Had:v|you:n|finished:v|your homework:n|before you went to bed:a', 'Have:v|finish:v', I_PASTPERFQ]
  ]),
  enLevel(36, 'sec-4', 'B2', '6. To musí být…: dedukce', "must / can't / might (have)", I_DED, [
    ['To musí být Tom.', 'That:n|must:v|be:v|Tom:n', "can't:v|is:v"],
    ['To nemůže být pravda.', "That:n|can't:v|be:v|true:a", 'must:v|is:v'],
    ['Později možná bude pršet.', 'It:n|might:v|rain:v|later:a', 'rains:v|must:v'],
    ['Musel(a) jsi (ty) být hrozně unavený(á).', 'You:n|must have:v|been:v|very tired:a', 'must:v|was:v'],
    ['Možná (on) ztratil telefon.', 'He:n|might have:v|lost:v|his phone:n', 'might:v|loses:v'],
    ['Určitě to (ona) neviděla.', "She:n|can't have:v|seen:v|it:n", "can't:v|saw:v"],
    ['Určitě jsou (oni) doma.', 'They:n|must:v|be:v|at home:a', 'must have:v|are:v'],
    ['Možná je (on) v kanceláři.', 'He:n|may:v|be:v|in the office:a', 'is:v|must have:v'],
    ['Klíče musely spadnout za pohovku.', 'The keys:n|must have:v|fallen:v|behind the sofa:a', 'must:v|fell:v'],
    ['Tohle nemůže být náš autobus.', "This:n|can't:v|be:v|our bus:n", "can't to:v|is:v"]
  ]),
  enLevel(37, 'sec-4', 'B2', '7. Kéž by…: I wish / If only', 'Přání a lítost', I_WISH, [
    ['Kéž bych (já) měl(a) víc času.', 'I wish:a|I:n|had:v|more time:n', 'have:v|would have:v'],
    ['Kéž bych (já) byl(a) vyšší.', 'I wish:a|I:n|were:v|taller:a', 'am:v|will be:v'],
    ['Kéž bych (já) uměl(a) líp vařit.', 'I wish:a|I:n|could:v|cook:v|better:a', 'can:v|cooked:v'],
    ['Kéž bych (já) to neřekl(a).', "I wish:a|I:n|hadn't:v|said:v|that:n", "didn't:v|say:v"],
    ['Kéž bys (ty) přestal(a) mluvit!', 'I wish:a|you:n|would:v|stop:v|talking:v', 'will:v|talk:v'],
    ['Kdybychom tak (my) bydleli u moře.', 'If only:a|we:n|lived:v|by the sea:a', 'live:v|would live:v'],
    ['Kéž bych se (já) tehdy víc učil(a).', 'I wish:a|I:n|had:v|studied:v|harder:a', 'study:v|have:v'],
    ['Kéž by nepršelo.', "I wish:a|it:n|wasn't:v|raining:v", "isn't:v|won't:v"],
    ['Kéž bys (ty) tu byl(a).', 'I wish:a|you:n|were:v|here:a', 'are:v|will be:v'],
    ['Kdybych tak (já) poslechl(a) tvou radu.', 'If only:a|I:n|had:v|listened to:v|your advice:n', 'listen to:v|have:v']
  ]),
  enLevel(38, 'sec-4', 'B2', '8. Nechat si něco udělat: have it done', 'have / get + věc + příčestí', I_CAUS, [
    ['Nechal(a) jsem (já) se ostříhat.', 'I:n|had:v|my hair:n|cut:v', 'cutted:v|have:v'],
    ['Nechali jsme (my) si opravit auto.', 'We:n|had:v|the car:n|repaired:v', 'repair:v|has:v'],
    ['Musím (já) si nechat zkontrolovat oči.', 'I:n|need to:v|have:v|my eyes:n|tested:v', 'test:v|had:v'],
    ['Každý týden si (ona) nechává uklidit byt.', 'She:n|has:v|her flat:n|cleaned:v|every week:a', 'have:v|clean:v'],
    ['Kde sis (ty) nechal(a) ušít ty šaty?', 'Where:a|did:v|you:n|have:v|that dress:n|made:v', 'make:v|had:v', I_CAUSQ],
    ['Nechám si (já) dovézt nákup.', 'I:n|will have:v|the shopping:n|delivered:v', 'deliver:v|had:v'],
    ['Nechali (oni) si vymalovat dům.', 'They:n|had:v|their house:n|painted:v', 'paint:v|has:v'],
    ['Měl(a) by sis (ty) nechat opravit telefon.', 'You:n|should:v|get:v|your phone:n|fixed:v', 'fix:v|got:v'],
    ['Tom si nechal vytrhnout zub.', 'Tom:n|had:v|a tooth:n|taken out:v', 'take out:v|have:v'],
    ['Ještě jsme (my) si nenechali přeložit dokumenty.', "We:n|haven't had:v|the documents:n|translated:v|yet:a", "translate:v|hasn't had:v"]
  ]),
  enLevel(39, 'sec-4', 'B2', '9. Že ano? Tázací dovětky', "aren't you? / does she?", I_TAG, [
    ['Jsi (ty) unavený(á), že?', "You:n|are:v|tired,:a|aren't you:v", "isn't you:v|don't you:v"],
    ['Nekouří (ona), že ne?', "She:n|doesn't:v|smoke,:v|does she:v", "doesn't she:v|is she:v"],
    ['Tom přijde, že ano?', "Tom:n|will:v|come,:v|won't he:v", "isn't he:v|doesn't he:v"],
    ['Ten film jsi (ty) viděl(a), že?', "You:n|have:v|seen:v|that film,:n|haven't you:v", "didn't you:v|aren't you:v"],
    ['Neumíš (ty) plavat, že ne?', "You:n|can't:v|swim,:v|can you:v", "can't you:v|do you:v"],
    ['Bydlí (oni) tady, že?', "They:n|live:v|here,:a|don't they:v", "doesn't they:v|aren't they:v"],
    ['Včera jsi (ty) pracoval(a), že?', "You:n|worked:v|yesterday,:a|didn't you:v", "weren't you:v|don't you:v"],
    ['Nebyla (ona) doma, že ne?', "She:n|wasn't:v|at home,:a|was she:v", "wasn't she:v|did she:v"],
    ['Je to krásný den, že?', "It:n|is:v|a lovely day,:n|isn't it:v", "aren't it:v|doesn't it:v"],
    ['Pojďme na procházku, ne?', "Let's:v|go for a walk,:a|shall we:v", "will we:v|don't we:v"]
  ]),
  enLevel(40, 'sec-4', 'B2', '10. Přestože, navzdory, však', 'although, despite, however, because of', I_LINK, [
    ['Přestože pršelo, šli jsme (my) na procházku.', 'Although it was raining,:a|we:n|went:v|for a walk:a', 'Despite it was raining,:a|go:v'],
    ['Navzdory dešti jsme (my) hráli fotbal.', 'Despite the rain,:a|we:n|played:v|football:n', 'Although the rain,:a|play:v'],
    ['Přestože byl (on) unavený, pracoval dál.', 'Although he was tired,:a|he:n|kept:v|working:v', 'Despite he was tired,:a|keep:v'],
    ['Přestože je (ona) bohatá, není šťastná.', "Despite being rich,:a|she:n|isn't:v|happy:a", "Although being rich,:a|aren't:v"],
    ['Hotel byl drahý. Přesto jsme se (my) tam vrátili.', 'The hotel was expensive.:a|However,:a|we:n|went back:v', 'Although:a|go back:v'],
    ['I když jsme (my) spěchali, přišli jsme pozdě.', 'Even though we hurried,:a|we:n|arrived:v|late:a', 'Despite we hurried,:a|arrive:v'],
    ['Kvůli bouři jsme (my) zůstali doma.', 'We:n|stayed:v|at home:a|because of the storm:a', 'because the storm:a|stay:v'],
    ['Protože byl (on) nemocný, nešel do práce.', "As he was ill:a|he:n|didn't:v|go:v|to work:a", 'Because of he was ill:a|went:v'],
    ['Učí se (ona) tvrdě, aby udělala zkoušku.', 'She:n|studies:v|hard:a|so that she can pass the exam:a', 'for to pass the exam:a|study:v'],
    ['Kromě toho, že je levný, je ten hotel i čistý.', 'As well as being cheap:a|the hotel:n|is:v|clean:a', 'As well as it is cheap:a|are:v']
  ])
];

// ============================================================================
// PŘÍBĚHOVÉ ÚROVNĚ (2 v každé sekci, věty na sebe navazují)
// ============================================================================
function enStory(id: string, sectionId: string, level: CefrLevel, title: string, subtitle: string, rows: EnRow[]): LessonNode {
  return {
    id,
    sectionId,
    level,
    title,
    subtitle,
    xpReward: 30,
    wordsCount: 20,
    vocabRankRange: [1, 0],
    exercises: buildExercisesForLevel(id, level, rows.map((r) => enSpec(r[0], r[1], r[2], r[3] || I_STORY)))
  };
}
const EN_STORIES: LessonNode[] = [
  enStory('es1-1', 'sec-1', 'A1', '11. 📖 Zajíc se směje', 'Příběh: Želva a zajíc (1/2) • volně podle Ezopa', [
    ['Zajíc je velmi rychlý.', 'The hare:n|is:v|very fast:a', 'are:v|slow:a'],
    ['Želva je velmi pomalá.', 'The tortoise:n|is:v|very slow:a', 'are:v|fast:a'],
    ['Zajíc se želvě směje.', 'The hare:n|laughs at:v|the tortoise:n', 'laugh at:v|the fox:n'],
    ['Želva má nápad.', 'The tortoise:n|has:v|an idea:n', 'have:v|a problem:n'],
    ['Chce (ona) uspořádat závod.', 'She:n|wants:v|a race:n', 'want:v|a game:n'],
    ['Zajíc říká ano.', 'The hare:n|says:v|yes:a', 'say:v|no:a'],
    ['Všechna zvířata přicházejí do lesa.', 'All the animals:n|come:v|to the forest:a', 'comes:v|to the river:a'],
    ['Liška závod odstartuje.', 'The fox:n|starts:v|the race:n', 'start:v|the game:n'],
    ['Zajíc běží velmi rychle.', 'The hare:n|runs:v|very fast:a', 'run:v|very slowly:a'],
    ['Želva jde pomalu.', 'The tortoise:n|walks:v|slowly:a', 'walk:v|quickly:a']
  ]),
  enStory('es1-2', 'sec-1', 'A1', '12. 📖 Pomalu, ale jistě', 'Příběh: Želva a zajíc (2/2) • volně podle Ezopa', [
    ['Zajíc vidí velký strom.', 'The hare:n|sees:v|a big tree:n', 'see:v|a small tree:n'],
    ['Je (on) unavený.', 'He:n|is:v|tired:a', 'are:v|hungry:a'],
    ['Zajíc spí pod stromem.', 'The hare:n|sleeps:v|under the tree:a', 'sleep:v|in the tree:a'],
    ['Želva nespí.', "The tortoise:n|doesn't:v|sleep:v", "don't:v|sleeps:v", I_NEG],
    ['Jde (ona) dál a dál.', 'She:n|walks:v|on and on:a', 'walk:v|back:a'],
    ['Želva předběhne zajíce.', 'The tortoise:n|passes:v|the hare:n', 'pass:v|the fox:n'],
    ['Zajíc se probudí pozdě.', 'The hare:n|wakes up:v|late:a', 'wake up:v|early:a'],
    ['Želva je v cíli.', 'The tortoise:n|is:v|at the finish:a', 'are:v|at the start:a'],
    ['Zvířata tleskají.', 'The animals:n|clap:v', 'claps:v|cry:v'],
    ['Pomalu, ale jistě závod vyhrává.', 'Slow and steady:n|wins:v|the race:n', 'win:v|loses:v']
  ]),
  enStory('es2-1', 'sec-2', 'A2', '11. 📖 Nudný den na kopci', 'Příběh: Chlapec, který volal vlk (1/2) • volně podle Ezopa', [
    ['Kdysi dávno žil na vesnici jeden pasáček.', 'Once upon a time:a|a shepherd boy:n|lived:v|in a village:a', 'lives:v|in a city:a'],
    ['Každý den hlídal (on) ovce na kopci.', 'Every day:a|he:n|watched:v|the sheep:n|on the hill:a', 'watches:v|the cows:n'],
    ['Jednoho dne se (on) nudil.', 'One day:a|he:n|was:v|bored:a', 'were:v|happy:a'],
    ['Pak dostal (on) hloupý nápad.', 'Then:a|he:n|had:v|a silly idea:n', 'has:v|a good idea:n'],
    ['Zakřičel (on): „Vlk! Vlk!“', 'He:n|shouted:v|"Wolf! Wolf!":n', 'shouts:v|"Help!":n'],
    ['Vesničané vyběhli na kopec.', 'The villagers:n|ran:v|up the hill:a', 'run:v|down the hill:a'],
    ['Ale žádný vlk tam nebyl.', 'But:a|there:n|was:v|no wolf:n', 'were:v|a wolf:n'],
    ['Chlapec se smál.', 'The boy:n|laughed:v', 'laughs:v|cried:v'],
    ['Vesničané šli naštvaní domů.', 'The villagers:n|went:v|home:a|angry:a', 'go:v|happy:a'],
    ['Druhý den to (on) udělal znovu.', 'The next day:a|he:n|did:v|it:n|again:a', 'does:v|never:a']
  ]),
  enStory('es2-2', 'sec-2', 'A2', '12. 📖 Nikdo nepřišel', 'Příběh: Chlapec, který volal vlk (2/2) • volně podle Ezopa', [
    ['Vesničané přiběhli znovu.', 'The villagers:n|came:v|again:a', 'come:v|never:a'],
    ['A zase tam žádný vlk nebyl.', 'Again:a|there:n|was:v|no wolf:n', 'were:v|a wolf:n'],
    ['Večer vyšel z lesa skutečný vlk.', 'In the evening:a|a real wolf:n|came:v|out of the forest:a', 'comes:v|into the forest:a'],
    ['Chlapec dostal strach.', 'The boy:n|was:v|afraid:a', 'were:v|happy:a'],
    ['Křičel (on) ze všech sil.', 'He:n|shouted:v|as loud as he could:a', 'shouts:v|quietly:a'],
    ['Ale nikdo nepřišel.', 'But:a|nobody:n|came:v', 'come:v|everybody:n'],
    ['Vesničané mu nevěřili.', "The villagers:n|didn't:v|believe:v|him:n", "believed:v|doesn't:v", I_DIDNEG],
    ['Vlk sežral několik ovcí.', 'The wolf:n|ate:v|some of the sheep:n', 'eats:v|all the dogs:n'],
    ['Chlapec plakal celou noc.', 'The boy:n|cried:v|all night:a', 'cries:v|all day:a'],
    ['Lháři nikdo nevěří, ani když mluví pravdu.', 'Nobody:n|believes:v|a liar:n|even when he tells the truth:a', 'believe:v|even when he lies:a']
  ]),
  enStory('es3-1', 'sec-3', 'B1', '11. 📖 Tři domy', 'Příběh: Tři prasátka (1/2) • anglická lidová pohádka', [
    ['Kdysi dávno chtěla tři prasátka postavit vlastní domy.', 'Once upon a time:a|three little pigs:n|wanted:v|to build their own houses:a', 'wanting:v|building their own houses:a'],
    ['První prasátko postavilo dům ze slámy.', 'The first pig:n|built:v|a house:n|which was made of straw:a', 'who was made of straw:a|builds:v'],
    ['Druhé prasátko použilo klacky.', 'The second pig:n|used:v|sticks:n', 'uses:v|stones:n'],
    ['Třetí prasátko pracovalo celé dny.', 'The third pig:n|was:v|working:v|for days:a', 'were:v|works:v'],
    ['Jeho dům byl postaven z cihel.', 'His house:n|was:v|built:v|of bricks:a', 'were:v|build:v'],
    ['Jednoho dne přišel k prvnímu domu hladový vlk.', 'One day:a|a hungry wolf:n|came:v|to the first house:a', 'comes:v|to the third house:a'],
    ['Prasátko se dívalo z okna, když vlk zaklepal.', 'The pig:n|was:v|looking:v|out of the window:a|when the wolf knocked:a', 'looks:v|were:v'],
    ['Vlk foukal a foukal.', 'The wolf:n|huffed and puffed:v', 'huffs and puffs:v|sang:v'],
    ['Slaměný dům byl zničen během pár vteřin.', 'The straw house:n|was:v|destroyed:v|in seconds:a', 'were:v|destroy:v'],
    ['Prasátko utíkalo k bratrovi, který bydlel kousek odtud.', 'The pig:n|ran:v|to his brother:n|who lived nearby:a', 'which lived nearby:a|runs:v']
  ]),
  enStory('es3-2', 'sec-3', 'B1', '12. 📖 Cihlový dům', 'Příběh: Tři prasátka (2/2) • anglická lidová pohádka', [
    ['Dřevěný dům nebyl dost pevný.', "The wooden house:n|wasn't:v|strong enough:a", "weren't:v|enough strong:a"],
    ['Vlk ho také sfoukl.', 'The wolf:n|blew:v|it:n|down:a', 'blowed:v|up:a'],
    ['Obě prasátka utekla k třetímu bratrovi.', 'Both pigs:n|ran:v|to their third brother:a', 'run:v|to the forest:a'],
    ['Vlk se pokusil sfouknout cihlový dům.', 'The wolf:n|tried:v|to blow down:v|the brick house:n', 'blow down:v|tries:v'],
    ['Ale dům se ani nepohnul.', "But:a|the house:n|didn't:v|move:v", "moved:v|doesn't:v"],
    ['Vlk se rozhodl slézt dolů komínem.', 'The wolf:n|decided:v|to climb:v|down the chimney:a', 'climbing:v|decides:v'],
    ['Prasátka mezitím vařila velký hrnec vody.', 'Meanwhile:a|the pigs:n|were:v|boiling:v|a big pot of water:n', 'was:v|boils:v'],
    ['Vlk spadl přímo do horké vody.', 'The wolf:n|fell:v|into the hot water:a', 'falled:v|into the cold water:a'],
    ['Utekl (on) a už se nikdy nevrátil.', 'He:n|ran away:v|and never came back:a', 'runs away:v|and came back:a'],
    ['Od té doby bydlela prasátka spolu v cihlovém domě.', 'From then on:a|the pigs:n|lived:v|together:a|in the brick house:a', 'live:v|apart:a']
  ]),
  enStory('es4-1', 'sec-4', 'B2', '11. 📖 Socha nad městem', 'Příběh: Šťastný princ (1/2) • volně podle Oscara Wilda', [
    ['Vysoko nad městem stála socha Šťastného prince.', 'High above the city:a|stood:v|the statue of the Happy Prince:n', 'stands:v|below the city:a'],
    ['Byla pokrytá tenkými plátky zlata.', 'It:n|was:v|covered:v|with thin leaves of gold:a', 'were:v|cover:v'],
    ['Jedné noci přiletěla do města malá vlaštovka.', 'One night:a|a little swallow:n|flew:v|into the city:a', 'flied:v|flies:v'],
    ['Její přátelé už odletěli do Egypta.', 'Her friends:n|had already:v|flown:v|to Egypt:a', 'have already:v|fly:v'],
    ['Usadila se (ona) u nohou sochy.', 'She:n|settled:v|at the feet of the statue:a', 'settles:v|on the head of the statue:a'],
    ['Najednou na ni dopadla velká kapka.', 'Suddenly:a|a large drop:n|fell:v|on her:a', 'falls:v|fallen:v'],
    ['Princ plakal.', 'The Prince:n|was:v|crying:v', 'were:v|cries:v'],
    ['Řekl (on), že dřív nikdy nepoznal smutek.', 'He:n|said:v|that:a|he:n|had:v|never:a|known:v|sadness:n', 'has:v|know:v'],
    ['Teď viděl (on) všechnu bídu svého města.', 'Now:a|he:n|could see:v|all the misery of his city:n', 'can see:v|sees:v'],
    ['Kdybych se mohl hýbat, pomohl bych jim.', 'If I could move,:a|I:n|would:v|help:v|them:n', 'If I can move,:a|will:v']
  ]),
  enStory('es4-2', 'sec-4', 'B2', '12. 📖 Poslední polibek', 'Příběh: Šťastný princ (2/2) • volně podle Oscara Wilda', [
    ['Požádal (on) vlaštovku, aby odnesla rubín chudé ženě.', 'He:n|asked:v|the swallow:n|to take:v|the ruby to a poor woman:n', 'taking:v|said:v'],
    ['Vlaštovka si přála, aby byla v Egyptě.', 'The swallow:n|wished:v|she:n|were:v|in Egypt:a', 'is:v|will be:v'],
    ['Přesto zůstala (ona) a pomáhala.', 'However,:a|she:n|stayed:v|and helped:v', 'stays:v|and helps:v'],
    ['Den za dnem rozdávala (ona) zlato chudým.', 'Day after day:a|she:n|gave:v|the gold:n|to the poor:a', 'gives:v|to the rich:a'],
    ['Kdyby odletěla dřív, přežila by.', 'If she had left earlier,:a|she:n|would have:v|survived:v', 'If she left earlier,:a|survive:v'],
    ['Přišla zima a vlaštovka zeslábla.', 'Winter:n|came:v|and the swallow grew weak:a', 'comes:v|and the swallow grew strong:a'],
    ['Políbila (ona) prince a padla mu k nohám.', 'She:n|kissed:v|the Prince:n|and fell at his feet:a', 'kisses:v|and flew away:a'],
    ['V tu chvíli se uvnitř sochy něco zlomilo.', 'At that moment:a|something:n|broke:v|inside the statue:a', 'breaked:v|outside the statue:a'],
    ['Socha, která už nebyla krásná, byla stržena.', 'The statue:n|which was no longer beautiful:a|was:v|pulled down:v', 'who was no longer beautiful:a|were:v'],
    ['Anděl odnesl do nebe olověné srdce a mrtvého ptáčka.', 'An angel:n|carried:v|the lead heart and the dead bird:n|to heaven:a', 'carries:v|to the city:a']
  ])
];

// ============================================================================
// C1 – smíšené kondicionály, inverze, vytýkací věty, příčestné vazby, trpný rod v referování
// ============================================================================
const I_MIXED: EnInfo = {
  label: '[1. If + had + příčestí / minulý čas] + [2. Podmět] + [3. would / would have] + [4. Zbytek]',
  rule: 'Smíšený kondicionál: minulá příčina a dnešní následek (If I had studied…, I would be… now), nebo trvalá vlastnost a minulý následek (If I were…, I would have…). Would nikdy nepatří do části s if.',
  formula: [fs('1. If …', 'Kdyby …', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. would (have)', 'by', 'verb'), fs('4. Zbytek', 'Co, kdy?', 'any')]
};
const I_INV: EnInfo = {
  label: '[1. Never / Not only / Hardly …] + [2. Pomocné sloveso] + [3. Podmět] + [4. Sloveso] + [5. Zbytek]',
  rule: 'Inverze pro důraz: po záporném nebo omezujícím výrazu na začátku (Never, Rarely, Not only, Hardly, Only when, Under no circumstances) jde pomocné sloveso před podmět jako v otázce: Never have I seen…',
  formula: [fs('1. Úvodní výraz', 'Nikdy / Nejen …', 'adj_prep'), fs('2. Pomocné sloveso', 'have / did / had', 'verb'), fs('3. Podmět', 'Kdo?', 'noun'), fs('4. Sloveso', 'Co?', 'verb'), fs('5. Zbytek', 'Co, kdy?', 'any')]
};
const I_INVIF: EnInfo = {
  label: '[1. Had + podmět + příčestí,] + [2. Podmět] + [3. would have + příčestí] + [4. Zbytek]',
  rule: 'Podmínka bez if: Had I known = If I had known. Pomocné sloveso had jde na začátek, za ním podmět.',
  formula: [fs('1. Had I …', 'Kdybych byl …', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. would have', 'by', 'verb'), fs('4. Zbytek', 'Co, kdy?', 'any')]
};
const I_CLEFT: EnInfo = {
  label: '[1. What … / It] + [2. is / was] + [3. Na čem je důraz] + [4. who / that …]',
  rule: 'Vytýkací věta: What I need is… (To, co potřebuju, je…) nebo It was Tom who… (Byl to Tom, kdo…). Důrazný člen stojí za is / was.',
  formula: [fs('1. What … / It', 'Co / To', 'noun'), fs('2. is / was', 'je / byl', 'verb'), fs('3. Důraz', 'Na čem záleží?', 'any'), fs('4. Zbytek', 'kdo / co', 'any')]
};
const I_PART: EnInfo = {
  label: '[1. -ing / Having + příčestí / příčestí …,] + [2. Podmět] + [3. Sloveso] + [4. Zbytek]',
  rule: 'Příčestná vazba zkracuje vedlejší větu: Walking home, I met… (Když jsem šel domů…). Having finished = poté, co dokončil. Podmět hlavní věty musí být ten, kdo děj vazby dělá.',
  formula: [fs('1. Vazba', 'Když / Poté co …', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. Sloveso', 'Co udělal?', 'verb'), fs('4. Zbytek', 'Co, kam?', 'any')]
};
const I_PARTN: EnInfo = {
  label: '[1. Podstatné jméno] + [2. -ing / příčestí …] + [3. Sloveso] + [4. Zbytek]',
  rule: 'Příčestí za podstatným jménem nahrazuje vztažnou větu: the people waiting outside = the people who were waiting outside; the building built in 1900 = which was built in 1900.',
  formula: [fs('1. Kdo / co?', 'Podstatné jméno', 'noun'), fs('2. Vazba', 'který …', 'adj_prep'), fs('3. Sloveso', 'Co dělá?', 'verb'), fs('4. Zbytek', 'Jaký?', 'any')]
};
const I_REPPASS: EnInfo = {
  label: '[1. Podmět] + [2. is said / is believed / is expected] + [3. to + infinitiv / to have + příčestí] + [4. Zbytek]',
  rule: 'Neosobní referování: He is said to be… (Říká se, že je…). Pro minulost to have + příčestí: She is believed to have left. Alternativa: It is said that…',
  formula: [fs('1. Podmět', 'O kom?', 'noun'), fs('2. is said / thought', 'Říká se', 'verb'), fs('3. to + infinitiv', 'že je / že udělal', 'verb'), fs('4. Zbytek', 'Co?', 'any')]
};
const I_REPIT: EnInfo = {
  label: '[1. It] + [2. is reported / is known] + [3. that + věta]',
  rule: 'It is said / reported / known that… = Říká se / Hlásí se / Ví se, že… Za that následuje obyčejná věta.',
  formula: [fs('1. It', 'To', 'noun'), fs('2. is reported', 'Hlásí se', 'verb'), fs('3. that …', 'že …', 'any')]
};
const EN_C1_LEVELS: LessonNode[] = [
  enLevel(41, 'sec-5', 'C1', '1. Kdyby tehdy…, teď by…: smíšené kondicionály', 'Minulá příčina, dnešní následek', I_MIXED, [
    ['Kdybych (já) byl(a) studoval(a) medicínu, byl(a) bych teď lékař(ka).', 'If I had studied medicine,:a|I:n|would be:v|a doctor:n|now:a', 'If I have studied medicine,:a|would have been:v'],
    ['Kdybys (ty) včera tolik nepil(a), necítil(a) by ses teď tak špatně.', "If you hadn't drunk so much yesterday,:a|you:n|wouldn't feel:v|so bad:a|now:a", "If you didn't drink so much yesterday,:a|won't feel:v"],
    ['Kdybych (já) byl(a) organizovanější, nezmeškal(a) bych tu schůzku.', "If I were more organised,:a|I:n|wouldn't have missed:v|the meeting:n", "If I am more organised,:a|won't miss:v"],
    ['Kdyby (on) mluvil německy, byl by tu práci dostal.', 'If he spoke German,:a|he:n|would have got:v|the job:n', 'If he speaks German,:a|will get:v'],
    ['Kdybychom (my) byli tehdy koupili ten dům, byli bychom teď bohatí.', 'If we had bought that house,:a|we:n|would be:v|rich:a|now:a', 'If we have bought that house,:a|will be:v'],
    ['Kdyby (ona) nebyla tak stydlivá, byla by mu to už dávno řekla.', "If she weren't so shy,:a|she:n|would have told:v|him:n|long ago:a", "If she isn't so shy,:a|will tell:v"],
    ['Kdybych (já) si nebyl(a) zlomil(a) nohu, šel/šla bych teď lyžovat.', "If I hadn't broken my leg,:a|I:n|would go:v|skiing:v|now:a", "If I didn't break my leg,:a|will go:v"],
    ['Kdyby (oni) byli odešli dřív, už by tu byli.', 'If they had left earlier,:a|they:n|would be:v|here:a|by now:a', 'If they have left earlier,:a|are:v'],
    ['Kdybys (ty) mě byl(a) poslechl(a), nebyli bychom teď v téhle situaci.', "If you had listened to me,:a|we:n|wouldn't be:v|in this situation:a|now:a", "If you listen to me,:a|won't be:v"],
    ['Kdybych (já) neměl(a) děti, byl(a) bych se loni přestěhoval(a) do Austrálie.', "If I didn't have children,:a|I:n|would have moved:v|to Australia:a|last year:a", "If I don't have children,:a|will move:v"]
  ]),
  enLevel(42, 'sec-5', 'C1', '2. Nikdy jsem neviděl…: inverze pro důraz', 'Never have I…, Not only did she…', I_INV, [
    ['Nikdy jsem (já) neviděl(a) takový nepořádek.', 'Never:a|have:v|I:n|seen:v|such a mess:n', 'did:v|saw:v'],
    ['Nejen že (ona) vyhrála závod, ale také překonala rekord.', 'Not only:a|did:v|she:n|win:v|the race,:n|but she also broke the record:a', 'won:v|does:v'],
    ['Sotva jsme (my) dorazili, začalo pršet.', 'Hardly:a|had:v|we:n|arrived:v|when it started to rain:a', 'have:v|arrive:v'],
    ['Za žádných okolností byste (vy) neměl(a) otevírat tyto dveře.', 'Under no circumstances:a|should:v|you:n|open:v|this door:n', 'opened:v|would:v'],
    ['Málokdy jsem (já) slyšel(a) tak dobrý koncert.', 'Rarely:a|have:v|I:n|heard:v|such a good concert:n', 'has:v|hearing:v'],
    ['Teprve když (on) odešel, uvědomila si (ona) pravdu.', 'Only when he left:a|did:v|she:n|realise:v|the truth:n', 'realised:v|was:v'],
    ['Kdybych to (já) byl(a) věděl(a), přišel/přišla bych dřív.', 'Had I known,:a|I:n|would have come:v|earlier:a', 'If I knew,:a|will come:v', I_INVIF],
    ['Ani na okamžik jsem o tom (já) nepochyboval(a).', 'Not for a moment:a|did:v|I:n|doubt:v|it:n', 'doubts:v|was:v'],
    ['Vůbec jsme (my) netušili, co se stane.', 'Little:a|did:v|we:n|know:v|what would happen:a', 'knew:v|have:v'],
    ['Sotva jsem se (já) posadil(a), zazvonil telefon.', 'No sooner:a|had:v|I:n|sat down:v|than the phone rang:a', 'have:v|sit down:v']
  ]),
  enLevel(43, 'sec-5', 'C1', '3. To, co potřebuju, je…: vytýkací věty', 'What I need is…, It was Tom who…', I_CLEFT, [
    ['To, co potřebuju, je víc času.', 'What I need:n|is:v|more time:n', 'are:v|That I need:n'],
    ['Byl to Tom, kdo rozbil okno.', 'It:n|was:v|Tom:n|who broke the window:a', 'were:v|which broke the window:a'],
    ['Co mě překvapilo, byla jeho reakce.', 'What surprised me:n|was:v|his reaction:n', 'were:v|That surprised me:n'],
    ['Bylo to v Paříži, kde se (oni) poprvé setkali.', 'It:n|was:v|in Paris:a|that they first met:a', 'is:v|that they first meet:a'],
    ['Jediné, co chci, je trochu klidu.', 'All I want:n|is:v|some peace and quiet:n', 'are:v|All what I want:n'],
    ['Nebyly to peníze, co ho motivovalo.', "It:n|wasn't:v|the money:n|that motivated him:a", "weren't:v|what motivated him:a"],
    ['Co bychom (my) měli udělat, je zavolat policii.', 'What we should do:n|is:v|call the police:a', 'are:v|calling police:a'],
    ['Byla to moje babička, kdo mě naučil vařit.', 'It:n|was:v|my grandmother:n|who taught me to cook:a', 'were:v|which taught me to cook:a'],
    ['Důvod, proč jsem přišel/přišla pozdě, je, že mi ujel autobus.', 'The reason I was late:n|is:v|that I missed the bus:a', 'are:v|because of I missed the bus:a'],
    ['Teprve včera jsem se (já) o tom dozvěděl(a).', 'It:n|was:v|only yesterday:a|that I found out:a', 'is:v|when I find out:a']
  ]),
  enLevel(44, 'sec-5', 'C1', '4. Having finished…: příčestné vazby', 'Zkrácené vedlejší věty', I_PART, [
    ['Když (ona) dokončila zprávu, šla domů.', 'Having finished the report,:a|she:n|went:v|home:a', 'Have finished the report,:a|goes:v'],
    ['Cestou domů jsem (já) potkal(a) starého přítele.', 'Walking home,:a|I:n|met:v|an old friend:n', 'Walked home,:a|meet:v'],
    ['Protože (on) nevěděl, co říct, mlčel.', 'Not knowing what to say,:a|he:n|kept:v|quiet:a', "Don't knowing what to say,:a|keeps:v"],
    ['Budova, postavená v roce 1900, je dnes muzeum.', 'The building,:n|built in 1900,:a|is:v|now a museum:n', 'building in 1900,:a|are:v', I_PARTN],
    ['Když se ho zeptali, odmítl (on) odpovědět.', 'When asked,:a|he:n|refused:v|to answer:v', 'When asking,:a|refuses:v'],
    ['Lidé čekající venku začínali být netrpěliví.', 'The people:n|waiting outside:a|were:v|getting impatient:a', 'waited outside:a|was:v', I_PARTN],
    ['Poté, co (ona) strávila roky v zahraničí, mluvila plynně třemi jazyky.', 'Having spent years abroad,:a|she:n|spoke:v|three languages fluently:n', 'Having spend years abroad,:a|speaks:v'],
    ['Unavený po dlouhé cestě šel (on) rovnou spát.', 'Exhausted after the long journey,:a|he:n|went:v|straight to bed:a', 'Exhausting after the long journey,:a|goes:v'],
    ['Vzhledem k počasí jsme (my) výlet zrušili.', 'Given the weather,:a|we:n|cancelled:v|the trip:n', 'Giving the weather,:a|cancel:v'],
    ['Při psaní dopisu jsem (já) usnul(a).', 'While writing the letter,:a|I:n|fell:v|asleep:a', 'While wrote the letter,:a|fall:v']
  ]),
  enLevel(45, 'sec-5', 'C1', '5. Říká se, že…: trpný rod v referování', 'He is said to be…, She is believed to have…', I_REPPASS, [
    ['Říká se, že je (on) nejlepší kuchař ve městě.', 'He:n|is said:v|to be:v|the best cook in town:n', 'says:v|being:v'],
    ['Předpokládá se, že (ona) opustila zemi.', 'She:n|is believed:v|to have left:v|the country:n', 'believes:v|to leaving:v'],
    ['Očekává se, že ceny příští rok porostou.', 'Prices:n|are expected:v|to rise:v|next year:a', 'is expected:v|rising:v'],
    ['Má se za to, že ten obraz má hodnotu milionu liber.', 'The painting:n|is thought:v|to be worth:v|a million pounds:n', 'thinks:v|being worth:v'],
    ['Hlásí se, že při nehodě nebyl nikdo zraněn.', 'It:n|is reported:v|that nobody was injured in the accident:a', 'reports:v|that nobody is injure in the accident:a', I_REPIT],
    ['Ten most je prý nebezpečný.', 'The bridge:n|is said:v|to be:v|unsafe:a', 'are said:v|being:v'],
    ['Zloděj prý utekl oknem.', 'The thief:n|is thought:v|to have escaped:v|through the window:a', 'thinks:v|to escaping:v'],
    ['Předpokládá se, že stavba potrvá dva roky.', 'The construction:n|is expected:v|to take:v|two years:n', 'expects:v|taking:v'],
    ['Všeobecně se ví, že kouření škodí zdraví.', 'It:n|is widely known:v|that smoking damages your health:a', 'knows:v|that smoking damage your health:a', I_REPIT],
    ['Údajně lhal (on) policii.', 'He:n|is alleged:v|to have lied:v|to the police:a', 'alleges:v|to lying:v']
  ])
].map((l, i) => ({ ...l, xpReward: 70, wordsCount: 100, vocabRankRange: [2001 + i * 100, 2100 + i * 100] as [number, number] }));

// Pořadí na Cestě: v každé sekci nejdřív 10 úrovní, pak 2 příběhy
const LESSONS_DATA: LessonNode[] = ['sec-1', 'sec-2', 'sec-3', 'sec-4', 'sec-5'].reduce(
  (acc: LessonNode[], sec) =>
    acc.concat(
      EN_CORE_LEVELS.filter((l) => l.sectionId === sec),
      EN_B_LEVELS.filter((l) => l.sectionId === sec),
      EN_C1_LEVELS.filter((l) => l.sectionId === sec),
      EN_STORIES.filter((l) => l.sectionId === sec)
    ),
  []
);

// ============================================================================
// NEKONEČNÉ ÚROVNĚ – generátor anglických vět (A1 a A2)
// ============================================================================
type EnVerb = {
  base: string; pp: string; s: string; ing: string; past: string;
  cz: string[]; czPast: string; czInf: string; can?: boolean; obj: [string, string][];
};
const EN_VERBS: EnVerb[] = [
  { base: 'cook', pp: 'cooked', s: 'cooks', ing: 'cooking', past: 'cooked', cz: 'vařím vaříš vaří vaříme vaříte vaří'.split(' '), czPast: 'vařil', czInf: 'vařit', can: true,
    obj: [['dinner', 'večeři'], ['soup', 'polévku'], ['pasta', 'těstoviny'], ['rice', 'rýži'], ['fish', 'rybu']] },
  { base: 'read', pp: 'read', s: 'reads', ing: 'reading', past: 'read', cz: 'čtu čteš čte čteme čtete čtou'.split(' '), czPast: 'četl', czInf: 'číst', can: true,
    obj: [['a book', 'knihu'], ['the newspaper', 'noviny'], ['a letter', 'dopis'], ['a magazine', 'časopis'], ['an English book', 'anglickou knihu']] },
  { base: 'drink', pp: 'drunk', s: 'drinks', ing: 'drinking', past: 'drank', cz: 'piju piješ pije pijeme pijete pijí'.split(' '), czPast: 'pil', czInf: 'pít',
    obj: [['tea', 'čaj'], ['coffee', 'kávu'], ['water', 'vodu'], ['milk', 'mléko'], ['orange juice', 'pomerančový džus'], ['hot chocolate', 'horkou čokoládu']] },
  { base: 'play', pp: 'played', s: 'plays', ing: 'playing', past: 'played', cz: 'hraju hraješ hraje hrajeme hrajete hrají'.split(' '), czPast: 'hrál', czInf: 'hrát', can: true,
    obj: [['football', 'fotbal'], ['tennis', 'tenis'], ['chess', 'šachy'], ['volleyball', 'volejbal'], ['cards', 'karty']] },
  { base: 'study', pp: 'studied', s: 'studies', ing: 'studying', past: 'studied', cz: 'studuju studuješ studuje studujeme studujete studují'.split(' '), czPast: 'studoval', czInf: 'studovat',
    obj: [['English', 'angličtinu'], ['German', 'němčinu'], ['history', 'dějepis'], ['maths', 'matematiku'], ['biology', 'biologii']] },
  { base: 'wash', pp: 'washed', s: 'washes', ing: 'washing', past: 'washed', cz: 'myju myješ myje myjeme myjete myjí'.split(' '), czPast: 'myl', czInf: 'mýt',
    obj: [['the car', 'auto'], ['the dishes', 'nádobí'], ['the windows', 'okna'], ['the floor', 'podlahu']] },
  { base: 'clean', pp: 'cleaned', s: 'cleans', ing: 'cleaning', past: 'cleaned', cz: 'uklízím uklízíš uklízí uklízíme uklízíte uklízejí'.split(' '), czPast: 'uklízel', czInf: 'uklízet',
    obj: [['the kitchen', 'kuchyň'], ['the bathroom', 'koupelnu'], ['the house', 'dům'], ['the garage', 'garáž']] },
  { base: 'write', pp: 'written', s: 'writes', ing: 'writing', past: 'wrote', cz: 'píšu píšeš píše píšeme píšete píšou'.split(' '), czPast: 'psal', czInf: 'psát', can: true,
    obj: [['a letter', 'dopis'], ['an email', 'e-mail'], ['a message', 'zprávu'], ['a postcard', 'pohled'], ['a story', 'příběh']] },
  { base: 'eat', pp: 'eaten', s: 'eats', ing: 'eating', past: 'ate', cz: 'jím jíš jí jíme jíte jedí'.split(' '), czPast: 'jedl', czInf: 'jíst',
    obj: [['an apple', 'jablko'], ['bread', 'chléb'], ['a sandwich', 'sendvič'], ['salad', 'salát'], ['ice cream', 'zmrzlinu'], ['a banana', 'banán']] },
  { base: 'paint', pp: 'painted', s: 'paints', ing: 'painting', past: 'painted', cz: 'maluju maluješ maluje malujeme malujete malují'.split(' '), czPast: 'maloval', czInf: 'malovat', can: true,
    obj: [['a picture', 'obrázek'], ['the fence', 'plot'], ['the door', 'dveře'], ['a portrait', 'portrét']] }
];
type EnSubj = { en: string; low: string; p: number; cz: string; pron: boolean; g: 'x' | 'm' | 'f' | 'pl' };
const EN_SUBJ: EnSubj[] = [
  { en: 'I', low: 'I', p: 0, cz: 'já', pron: true, g: 'x' },
  { en: 'You', low: 'you', p: 1, cz: 'ty', pron: true, g: 'x' },
  { en: 'He', low: 'he', p: 2, cz: 'on', pron: true, g: 'm' },
  { en: 'She', low: 'she', p: 2, cz: 'ona', pron: true, g: 'f' },
  { en: 'We', low: 'we', p: 3, cz: 'my', pron: true, g: 'pl' },
  { en: 'They', low: 'they', p: 5, cz: 'oni', pron: true, g: 'pl' },
  { en: 'My brother', low: 'my brother', p: 2, cz: 'můj bratr', pron: false, g: 'm' },
  { en: 'My sister', low: 'my sister', p: 2, cz: 'moje sestra', pron: false, g: 'f' },
  { en: 'Tom', low: 'Tom', p: 2, cz: 'Tom', pron: false, g: 'm' },
  { en: 'Anna', low: 'Anna', p: 2, cz: 'Anna', pron: false, g: 'f' },
  { en: 'My parents', low: 'my parents', p: 5, cz: 'moji rodiče', pron: false, g: 'pl' }
];
const EN_TIME_PAST: [string, string, string][] = [['Yesterday', 'yesterday', 'včera'], ['Last week', 'last week', 'minulý týden'], ['On Sunday', 'on Sunday', 'v neděli'], ['Last night', 'last night', 'včera večer'], ['Two days ago', 'two days ago', 'před dvěma dny']];
const EN_TIME_FUT: [string, string][] = [['tomorrow', 'zítra'], ['next week', 'příští týden'], ['on Saturday', 'v sobotu'], ['tonight', 'dnes večer'], ['at the weekend', 'o víkendu']];
const CZ_AUX = ['jsem', 'jsi', '', 'jsme', 'jste', ''];
const CZ_UMET = 'umím umíš umí umíme umíte umí'.split(' ');
const CZ_CHYSTAT = 'chystám chystáš chystá chystáme chystáte chystají'.split(' ');
const CZ_BUDU = 'budu budeš bude budeme budete budou'.split(' ');
const CZ_BYCH_EN = 'bych bys by bychom byste by'.split(' ');
const CZ_KDYBY_EN = 'kdybych kdybys kdyby kdybychom kdybyste kdyby'.split(' ');
const EN_TIME_PC: [string, string][] = [['at eight yesterday', 'včera v osm'], ['at six last night', 'včera v šest večer'], ['all afternoon', 'celé odpoledne'], ['at noon yesterday', 'včera v poledne']];
const EN_IF1: [string, string, string][] = [['If it rains', 'If it will rain', 'jestli bude pršet,'], ['If it is cold', 'If it will be cold', 'když bude zima,'], ['If the weather is bad', 'If the weather will be bad', 'když bude ošklivo,']];
const czPartEn = (stem: string, g: EnSubj['g']) => (g === 'x' ? `${stem}(a)` : g === 'f' ? `${stem}a` : g === 'pl' ? `${stem}i` : stem);
const enBe = (p: number) => (p === 0 ? 'am' : p === 2 ? 'is' : 'are');
const czEnd = (s: string, end: string) => cap(s.replace(/\s+/g, ' ').trim()) + end;

const PATTERN_INFO: Record<string, EnInfo> = {
  svo: I_SVO, neg: I_NEG, q: I_Q, can: I_CAN,
  cont: I_CONT, past: I_PAST, didq: I_DIDQ, going: I_GOING, will: I_WILL,
  never: I_PERF, pastcont: I_PASTCONT, should: I_MODAL, cond1: I_COND1, cond2: I_COND2, used: I_USED
};
const GEN_PATTERNS: Record<CefrLevel, string[]> = {
  A1: ['svo', 'neg', 'q', 'can', 'svo'],
  A2: ['cont', 'past', 'didq', 'going', 'will'],
  B1: ['never', 'pastcont', 'should', 'never', 'pastcont'],
  B2: ['cond1', 'cond2', 'used', 'cond2', 'cond1'],
  C1: ['cond2', 'used', 'cond1', 'cond2', 'never']
};

function generateSentenceSpecs(cefr: CefrLevel, seedKey: string, count = 10, seen: Set<string> = new Set(), only?: string[]): GenSpec[] {
  const rnd = genRng(genSeed(`en-${seedKey}`));
  const pick = <T,>(a: T[]): T => a[Math.floor(rnd() * a.length)];
  const known = Object.values(GEN_PATTERNS).flat();
  const onlyOk = (only || []).filter((p) => known.includes(p));
  if (only && only.length && !onlyOk.length) return [];
  const patterns = onlyOk.length ? onlyOk : GEN_PATTERNS[cefr] || GEN_PATTERNS.A1;
  const out: GenSpec[] = [];
  let guard = 0;
  while (out.length < count && guard++ < 400) {
    const pat = patterns[out.length % patterns.length];
    const pool = pat === 'can' ? EN_VERBS.filter((v) => v.can) : EN_VERBS;
    const v = pick(pool);
    const objs = pat === 'used' ? v.obj.filter((o) => !/^(a|an) /.test(o[0])) : v.obj; // „used to read a letter“ nedává smysl
    if (!objs.length) continue;
    const [oEn, oCz] = pick(objs);
    // nesmysly typu „nikdy jsem nepil vodu“, „příští týden se chystám jíst chléb“
    if (pat === 'never' && ['water', 'milk', 'tea', 'bread', 'a book', 'the newspaper'].includes(oEn)) continue;
    if ((pat === 'going' || pat === 'will') && ['water', 'milk', 'tea', 'bread'].includes(oEn)) continue;
    const other = pick(EN_VERBS.filter((x) => x !== v));
    const oDis = pick(other.obj)[0];
    const s = pick(pat === 'q' || pat === 'didq' ? EN_SUBJ.filter((x) => x.p !== 0) : pat === 'cond2' ? EN_SUBJ.filter((x) => x.pron) : EN_SUBJ);
    const third = s.p === 2;
    const czV = v.cz[s.p];
    let tiles: string;
    let dis: string;
    let cz: string;
    if (pat === 'svo') {
      tiles = `${s.en}:n|${third ? v.s : v.base}:v|${oEn}:n`;
      dis = `${third ? v.base : v.s}:v|${oDis}:n`;
      cz = s.pron ? czEnd(`${czV} (${s.cz}) ${oCz}`, '.') : czEnd(`${s.cz} ${czV} ${oCz}`, '.');
    } else if (pat === 'neg') {
      tiles = `${s.en}:n|${third ? "doesn't" : "don't"}:v|${v.base}:v|${oEn}:n`;
      dis = `${third ? "don't" : "doesn't"}:v|${v.s}:v`;
      cz = s.pron ? czEnd(`ne${czV} (${s.cz}) ${oCz}`, '.') : czEnd(`${s.cz} ne${czV} ${oCz}`, '.');
    } else if (pat === 'q') {
      tiles = `${third ? 'Does' : 'Do'}:v|${s.low}:n|${v.base}:v|${oEn}:n`;
      dis = `${third ? 'Do' : 'Does'}:v|${v.s}:v`;
      cz = s.pron ? czEnd(`${czV} (${s.cz}) ${oCz}`, '?') : czEnd(`${czV} ${s.cz} ${oCz}`, '?');
    } else if (pat === 'can') {
      tiles = `${s.en}:n|can:v|${v.base}:v|${oEn}:n`;
      dis = `${v.s}:v|to ${v.base}:v`;
      cz = s.pron ? czEnd(`${CZ_UMET[s.p]} (${s.cz}) ${v.czInf} ${oCz}`, '.') : czEnd(`${s.cz} ${CZ_UMET[s.p]} ${v.czInf} ${oCz}`, '.');
    } else if (pat === 'cont') {
      const be = enBe(s.p);
      tiles = `${s.en}:n|${be}:v|${v.ing}:v|${oEn} now:n`;
      // tvar jiné osoby: „Anna washes the windows now“ (bez is) by šlo složit také
      dis = `${third ? v.base : v.s}:v|${be === 'are' ? 'is' : 'are'}:v`;
      cz = s.pron ? czEnd(`teď ${czV} (${s.cz}) ${oCz}`, '.') : czEnd(`${s.cz} teď ${czV} ${oCz}`, '.');
    } else if (pat === 'past') {
      const t = pick(EN_TIME_PAST);
      const part = czPartEn(v.czPast, s.g);
      tiles = `${t[0]}:a|${s.low}:n|${v.past}:v|${oEn}:n`;
      dis = `${v.base === v.past ? v.s : v.base}:v|${v.ing}:v`;
      const aux = CZ_AUX[s.p];
      cz = s.pron
        ? czEnd(aux ? `${t[2]} ${aux} (${s.cz}) ${part} ${oCz}` : `${t[2]} ${part} (${s.cz}) ${oCz}`, '.')
        : czEnd(`${t[2]} ${s.cz} ${part} ${oCz}`, '.');
    } else if (pat === 'didq') {
      const t = pick(EN_TIME_PAST);
      const part = czPartEn(v.czPast, s.g);
      tiles = `Did:v|${s.low}:n|${v.base}:v|${oEn}:n|${t[1]}:a`;
      dis = `${v.base === v.past ? v.s : v.past}:v|${third ? 'Does' : 'Do'}:v`;
      const aux = CZ_AUX[s.p];
      cz = s.pron
        ? czEnd(`${part} ${aux ? aux + ' ' : ''}(${s.cz}) ${t[2]} ${oCz}`, '?')
        : czEnd(`${part} ${s.cz} ${t[2]} ${oCz}`, '?');
    } else if (pat === 'going') {
      const t = pick(EN_TIME_FUT);
      const be = enBe(s.p);
      tiles = `${s.en}:n|${be} going to:v|${v.base}:v|${oEn}:n|${t[0]}:a`;
      dis = `${be === 'are' ? 'is' : 'are'} going to:v|${v.ing}:v`;
      cz = s.pron
        ? czEnd(`${t[1]} se ${CZ_CHYSTAT[s.p]} (${s.cz}) ${v.czInf} ${oCz}`, '.')
        : czEnd(`${t[1]} se ${s.cz} ${CZ_CHYSTAT[s.p]} ${v.czInf} ${oCz}`, '.');
    } else if (pat === 'never') {
      const part = czPartEn(v.czPast, s.g);
      const aux = CZ_AUX[s.p];
      tiles = `${s.en}:n|${third ? 'has' : 'have'}:v|never:a|${v.pp}:v|${oEn}:n`;
      // ne minulý čas: „She never played…“ (bez has) je také správný překlad
      dis = `${v.base !== v.pp ? v.base : v.ing}:v|ever:a`;
      cz = s.pron
        ? czEnd(aux ? `nikdy ${aux} (${s.cz}) ne${part} ${oCz}` : `nikdy ne${part} (${s.cz}) ${oCz}`, '.')
        : czEnd(`${s.cz} nikdy ne${part} ${oCz}`, '.');
    } else if (pat === 'pastcont') {
      const t = pick(EN_TIME_PC);
      const part = czPartEn(v.czPast, s.g);
      const aux = CZ_AUX[s.p];
      const be = s.p === 0 || s.p === 2 ? 'was' : 'were';
      tiles = `${s.en}:n|${be}:v|${v.ing}:v|${oEn}:n|${t[0]}:a`;
      // ne minulý čas: „He cooked rice at eight yesterday“ je také správný překlad
      dis = `${be === 'was' ? 'were' : 'was'}:v|${v.s}:v`;
      cz = s.pron
        ? czEnd(aux ? `${t[1]} ${aux} (${s.cz}) ${part} ${oCz}` : `${t[1]} ${part} (${s.cz}) ${oCz}`, '.')
        : czEnd(`${t[1]} ${s.cz} ${part} ${oCz}`, '.');
    } else if (pat === 'should') {
      const mel = czPartEn('měl', s.g);
      tiles = `${s.en}:n|should:v|${v.base}:v|${oEn}:n`;
      dis = `${v.s}:v|to ${v.base}:v`;
      cz = s.pron
        ? czEnd(`${mel} ${CZ_BYCH_EN[s.p]} (${s.cz}) ${v.czInf} ${oCz}`, '.')
        : czEnd(`${s.cz} by ${mel} ${v.czInf} ${oCz}`, '.');
    } else if (pat === 'cond1') {
      const f = pick(EN_IF1);
      tiles = `${f[0]},:a|${s.low}:n|will:v|${v.base}:v|${oEn}:n`;
      dis = `${f[1]},:a|${v.s}:v`;
      cz = s.pron
        ? czEnd(`${f[2]} ${CZ_BUDU[s.p]} (${s.cz}) ${v.czInf} ${oCz}`, '.')
        : czEnd(`${f[2]} ${s.cz} ${CZ_BUDU[s.p]} ${v.czInf} ${oCz}`, '.');
    } else if (pat === 'cond2') {
      const part = czPartEn(v.czPast, s.g);
      const mel = czPartEn('měl', s.g);
      tiles = `If ${s.low} had more time,:a|${s.low}:n|would:v|${v.base}:v|${oEn}:n`;
      dis = `If ${s.low} would have more time,:a|will:v`;
      cz = czEnd(`${CZ_KDYBY_EN[s.p]} (${s.cz}) ${mel} víc času, ${part} ${CZ_BYCH_EN[s.p]} ${oCz}`, '.');
    } else if (pat === 'used') {
      const part = czPartEn(v.czPast, s.g);
      const aux = CZ_AUX[s.p];
      tiles = `${s.en}:n|used to:v|${v.base}:v|${oEn}:n`;
      // ne minulý čas: „He ate ice cream“ by šlo složit místo „used to eat“
      dis = `use to:v|${v.s}:v`;
      cz = s.pron
        ? czEnd(aux ? `dřív ${aux} (${s.cz}) ${part} ${oCz}` : `dřív ${part} (${s.cz}) ${oCz}`, '.')
        : czEnd(`${s.cz} dřív ${part} ${oCz}`, '.');
    } else {
      const t = pick(EN_TIME_FUT);
      tiles = `${s.en}:n|will:v|${v.base}:v|${oEn}:n|${t[0]}:a`;
      dis = `${v.s}:v|${v.past === v.base ? v.ing : v.past}:v`;
      cz = s.pron
        ? czEnd(`${t[1]} ${CZ_BUDU[s.p]} (${s.cz}) ${v.czInf} ${oCz}`, '.')
        : czEnd(`${t[1]} ${s.cz} ${CZ_BUDU[s.p]} ${v.czInf} ${oCz}`, '.');
    }
    const key = tiles;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(enSpec(cz, tiles, dis, PATTERN_INFO[pat]));
  }
  return out;
}

const GEN_SECTION_CACHE: Record<string, { seen: Set<string>; levels: GenSpec[][] }> = {};
function getGeneratedLevelSpecs(sectionId: string, cefr: CefrLevel, n: number): GenSpec[] {
  const c = GEN_SECTION_CACHE[sectionId] || (GEN_SECTION_CACHE[sectionId] = { seen: new Set(), levels: [] });
  while (c.levels.length < n) {
    const idx = c.levels.length + 1;
    c.levels.push(generateSentenceSpecs(cefr, `${sectionId}-${idx}`, 10, c.seen));
  }
  return c.levels[n - 1];
}

const GEN_LESSON_RE = /^gen-(sec-\d+)-(\d+)$/;
function buildGeneratedLesson(lessonId: string): LessonNode | null {
  const m = GEN_LESSON_RE.exec(lessonId);
  if (!m) return null;
  const section = SECTIONS_DATA.find((s) => s.id === m[1]);
  const n = parseInt(m[2], 10);
  if (!section || !(n >= 1) || n > 5000) return null;
  const curatedCount = LESSONS_DATA.filter((l) => l.sectionId === section.id).length;
  return {
    id: lessonId,
    sectionId: section.id,
    level: section.level,
    title: `${curatedCount + n}. Nekonečná úroveň ${section.level}`,
    subtitle: 'Pokaždé nové věty podle pravidel této obtížnosti',
    xpReward: 20,
    wordsCount: 0,
    vocabRankRange: [1, 0],
    exercises: buildExercisesForLevel(lessonId, section.level, getGeneratedLevelSpecs(section.id, section.level, n), true)
  };
}
const genLevelsDone = (completed: string[], sectionId: string) =>
  completed.reduce((max, id) => {
    const m = GEN_LESSON_RE.exec(id);
    return m && m[1] === sectionId ? Math.max(max, parseInt(m[2], 10)) : max;
  }, 0);
const curatedOnly = (ids: string[]) => ids.filter((id) => !id.startsWith('gen-'));

// ============================================================================
// SLOVNÍ ZÁSOBA: 500 slov na každou obtížnost A1–B2 (slovo|česky|druh|kategorie)
// ============================================================================
const VOCAB_DATA: Record<CefrLevel, string> = {
  A1: `
I|já|n|Zájmena
you|ty, vy|n|Zájmena
he|on|n|Zájmena
she|ona|n|Zájmena
it|ono, to|n|Zájmena
we|my|n|Zájmena
they|oni, ony|n|Zájmena
me|mě, mi|n|Zájmena
him|jeho, jemu|n|Zájmena
her|ji, její|n|Zájmena
us|nás, nám|n|Zájmena
them|je, jim|n|Zájmena
my|můj|a|Zájmena
your|tvůj, váš|a|Zájmena
his|jeho|a|Zájmena
our|náš|a|Zájmena
their|jejich|a|Zájmena
this|tento, tohle|a|Zájmena
that|tamten, to|a|Zájmena
these|tito, tyto|a|Zájmena
those|tamti|a|Zájmena
what|co|a|Otázky
who|kdo|a|Otázky
where|kde, kam|a|Otázky
when|kdy|a|Otázky
why|proč|a|Otázky
how|jak|a|Otázky
how much|kolik (nepočitatelné)|a|Otázky
how many|kolik (počitatelné)|a|Otázky
which|který|a|Otázky
be (am / is / are)|být (jsem / je / jsou)|v|Základní slovesa
have (has)|mít (má)|v|Základní slovesa
do (does)|dělat (dělá)|v|Základní slovesa
go|jít, jet|v|Základní slovesa
come|přijít, přijet|v|Základní slovesa
can|umět, moci|v|Základní slovesa
want|chtít|v|Základní slovesa
like|mít rád|v|Základní slovesa
love|milovat|v|Základní slovesa
need|potřebovat|v|Základní slovesa
know|vědět, znát|v|Základní slovesa
think|myslet|v|Základní slovesa
see|vidět|v|Základní slovesa
look|dívat se|v|Základní slovesa
watch|sledovat|v|Základní slovesa
hear|slyšet|v|Základní slovesa
listen|poslouchat|v|Základní slovesa
say|říct|v|Základní slovesa
speak|mluvit|v|Základní slovesa
talk|povídat si|v|Základní slovesa
tell|říct (někomu), vyprávět|v|Základní slovesa
ask|ptát se|v|Základní slovesa
answer|odpovědět|v|Základní slovesa
make|vyrobit, udělat|v|Základní slovesa
get|dostat|v|Základní slovesa
give|dát|v|Základní slovesa
take|vzít|v|Základní slovesa
put|položit|v|Základní slovesa
bring|přinést|v|Základní slovesa
eat|jíst|v|Jídlo a pití
drink|pít|v|Jídlo a pití
cook|vařit|v|Jídlo a pití
buy|koupit|v|Nákupy
pay|platit|v|Nákupy
cost|stát (cena)|v|Nákupy
sell|prodávat|v|Nákupy
live|bydlet, žít|v|Bydlení
work|pracovat|v|Práce a škola
study|studovat|v|Práce a škola
learn|učit se|v|Práce a škola
teach|učit (někoho)|v|Práce a škola
read|číst|v|Práce a škola
write|psát|v|Práce a škola
open|otevřít|v|Každý den
close|zavřít|v|Každý den
start|začít|v|Každý den
finish|skončit, dokončit|v|Každý den
help|pomoct|v|Každý den
play|hrát|v|Volný čas
sing|zpívat|v|Volný čas
dance|tancovat|v|Volný čas
swim|plavat|v|Volný čas
run|běžet, běhat|v|Volný čas
walk|chodit, jít pěšky|v|Volný čas
sleep|spát|v|Každý den
wake up|probudit se|v|Každý den
get up|vstát|v|Každý den
wash|mýt|v|Každý den
clean|uklízet|v|Každý den
sit|sedět|v|Každý den
stand|stát|v|Každý den
wait|čekat|v|Každý den
stay|zůstat|v|Každý den
leave|odejít, odjet|v|Každý den
arrive|přijet, dorazit|v|Cestování
travel|cestovat|v|Cestování
drive|řídit|v|Cestování
fly|letět|v|Cestování
visit|navštívit|v|Volný čas
meet|potkat, sejít se|v|Volný čas
call|zavolat|v|Komunikace
send|poslat|v|Komunikace
understand|rozumět|v|Komunikace
remember|pamatovat si|v|Komunikace
forget|zapomenout|v|Komunikace
find|najít|v|Každý den
lose|ztratit|v|Každý den
use|používat|v|Každý den
try|zkusit|v|Každý den
wear|nosit (oblečení)|v|Oblečení
carry|nést|v|Každý den
show|ukázat|v|Každý den
feel|cítit (se)|v|Pocity
smile|usmívat se|v|Pocity
laugh|smát se|v|Pocity
cry|plakat|v|Pocity
man|muž|n|Lidé
woman|žena|n|Lidé
child (children)|dítě (děti)|n|Lidé
boy|chlapec|n|Lidé
girl|dívka|n|Lidé
baby|miminko|n|Lidé
people|lidé|n|Lidé
person|osoba|n|Lidé
friend|kamarád|n|Lidé
family|rodina|n|Rodina
mother|matka|n|Rodina
mum|máma|n|Rodina
father|otec|n|Rodina
dad|táta|n|Rodina
parents|rodiče|n|Rodina
brother|bratr|n|Rodina
sister|sestra|n|Rodina
son|syn|n|Rodina
daughter|dcera|n|Rodina
husband|manžel|n|Rodina
wife|manželka|n|Rodina
grandmother|babička|n|Rodina
grandma|babička (hovorově)|n|Rodina
grandfather|dědeček|n|Rodina
grandad|děda|n|Rodina
uncle|strýc|n|Rodina
aunt|teta|n|Rodina
cousin|bratranec, sestřenice|n|Rodina
name|jméno|n|Lidé
age|věk|n|Lidé
birthday|narozeniny|n|Lidé
food|jídlo|n|Jídlo a pití
water|voda|n|Jídlo a pití
coffee|káva|n|Jídlo a pití
tea|čaj|n|Jídlo a pití
milk|mléko|n|Jídlo a pití
juice|džus|n|Jídlo a pití
beer|pivo|n|Jídlo a pití
wine|víno|n|Jídlo a pití
bread|chléb|n|Jídlo a pití
butter|máslo|n|Jídlo a pití
cheese|sýr|n|Jídlo a pití
egg|vejce|n|Jídlo a pití
meat|maso|n|Jídlo a pití
chicken|kuře|n|Jídlo a pití
fish|ryba|n|Jídlo a pití
rice|rýže|n|Jídlo a pití
pasta|těstoviny|n|Jídlo a pití
soup|polévka|n|Jídlo a pití
salad|salát|n|Jídlo a pití
sandwich|sendvič|n|Jídlo a pití
pizza|pizza|n|Jídlo a pití
cake|dort, koláč|n|Jídlo a pití
sugar|cukr|n|Jídlo a pití
salt|sůl|n|Jídlo a pití
fruit|ovoce|n|Jídlo a pití
apple|jablko|n|Jídlo a pití
banana|banán|n|Jídlo a pití
orange|pomeranč|n|Jídlo a pití
lemon|citron|n|Jídlo a pití
strawberry|jahoda|n|Jídlo a pití
vegetables|zelenina|n|Jídlo a pití
potato|brambora|n|Jídlo a pití
tomato|rajče|n|Jídlo a pití
carrot|mrkev|n|Jídlo a pití
onion|cibule|n|Jídlo a pití
chocolate|čokoláda|n|Jídlo a pití
ice cream|zmrzlina|n|Jídlo a pití
breakfast|snídaně|n|Jídlo a pití
lunch|oběd|n|Jídlo a pití
dinner|večeře|n|Jídlo a pití
restaurant|restaurace|n|Jídlo a pití
café|kavárna|n|Jídlo a pití
menu|jídelní lístek|n|Jídlo a pití
cup|hrnek, šálek|n|Jídlo a pití
glass|sklenice|n|Jídlo a pití
plate|talíř|n|Jídlo a pití
bottle|láhev|n|Jídlo a pití
house|dům|n|Bydlení
home|domov|n|Bydlení
flat|byt|n|Bydlení
room|pokoj, místnost|n|Bydlení
kitchen|kuchyně|n|Bydlení
bedroom|ložnice|n|Bydlení
bathroom|koupelna|n|Bydlení
living room|obývací pokoj|n|Bydlení
garden|zahrada|n|Bydlení
door|dveře|n|Bydlení
window|okno|n|Bydlení
wall|zeď|n|Bydlení
floor|podlaha, patro|n|Bydlení
table|stůl|n|Bydlení
chair|židle|n|Bydlení
bed|postel|n|Bydlení
sofa|pohovka|n|Bydlení
lamp|lampa|n|Bydlení
fridge|lednice|n|Bydlení
key|klíč|n|Bydlení
street|ulice|n|Město
city|město (velké)|n|Město
town|město|n|Město
village|vesnice|n|Město
shop|obchod|n|Město
supermarket|supermarket|n|Město
market|trh|n|Město
bank|banka|n|Město
hotel|hotel|n|Město
park|park|n|Město
school|škola|n|Práce a škola
hospital|nemocnice|n|Město
station|nádraží|n|Cestování
airport|letiště|n|Cestování
church|kostel|n|Město
museum|muzeum|n|Město
cinema|kino|n|Volný čas
theatre|divadlo|n|Volný čas
library|knihovna|n|Město
post office|pošta|n|Město
bakery|pekárna|n|Město
car|auto|n|Cestování
bus|autobus|n|Cestování
train|vlak|n|Cestování
bike|kolo|n|Cestování
plane|letadlo|n|Cestování
taxi|taxi|n|Cestování
ticket|lístek, jízdenka|n|Cestování
map|mapa|n|Cestování
holiday|dovolená, prázdniny|n|Cestování
trip|výlet|n|Cestování
job|práce (zaměstnání)|n|Práce a škola
office|kancelář|n|Práce a škola
teacher|učitel|n|Práce a škola
student|student|n|Práce a škola
doctor|lékař|n|Práce a škola
nurse|zdravotní sestra|n|Práce a škola
class|třída, hodina|n|Práce a škola
lesson|lekce|n|Práce a škola
homework|domácí úkol|n|Práce a škola
book|kniha|n|Práce a škola
pen|propiska|n|Práce a škola
pencil|tužka|n|Práce a škola
paper|papír|n|Práce a škola
word|slovo|n|Práce a škola
question|otázka|n|Práce a škola
an answer|odpověď|n|Práce a škola
language|jazyk (řeč)|n|Práce a škola
English|angličtina, anglický|n|Práce a škola
computer|počítač|n|Technologie
phone|telefon|n|Technologie
email|e-mail|n|Technologie
message|zpráva|n|Technologie
internet|internet|n|Technologie
TV|televize|n|Technologie
music|hudba|n|Volný čas
song|píseň|n|Volný čas
film|film|n|Volný čas
game|hra|n|Volný čas
football|fotbal|n|Volný čas
tennis|tenis|n|Volný čas
sport|sport|n|Volný čas
party|večírek, oslava|n|Volný čas
picture|obrázek|n|Volný čas
photo|fotka|n|Volný čas
guitar|kytara|n|Volný čas
piano|klavír|n|Volný čas
dog|pes|n|Zvířata
cat|kočka|n|Zvířata
bird|pták|n|Zvířata
horse|kůň|n|Zvířata
cow|kráva|n|Zvířata
mouse|myš|n|Zvířata
animal|zvíře|n|Zvířata
clothes|oblečení|n|Oblečení
shirt|košile|n|Oblečení
T-shirt|tričko|n|Oblečení
jacket|bunda, sako|n|Oblečení
coat|kabát|n|Oblečení
dress|šaty|n|Oblečení
skirt|sukně|n|Oblečení
trousers|kalhoty|n|Oblečení
jeans|džíny|n|Oblečení
shoes|boty|n|Oblečení
hat|klobouk, čepice|n|Oblečení
bag|taška|n|Oblečení
money|peníze|n|Nákupy
price|cena|n|Nákupy
pound|libra|n|Nákupy
card|karta|n|Nákupy
present|dárek|n|Nákupy
day|den|n|Čas
night|noc|n|Čas
morning|ráno|n|Čas
afternoon|odpoledne|n|Čas
evening|večer|n|Čas
week|týden|n|Čas
weekend|víkend|n|Čas
month|měsíc|n|Čas
year|rok|n|Čas
hour|hodina|n|Čas
minute|minuta|n|Čas
time|čas|n|Čas
today|dnes|a|Čas
tomorrow|zítra|a|Čas
yesterday|včera|a|Čas
now|teď|a|Čas
Monday|pondělí|n|Dny a měsíce
Tuesday|úterý|n|Dny a měsíce
Wednesday|středa|n|Dny a měsíce
Thursday|čtvrtek|n|Dny a měsíce
Friday|pátek|n|Dny a měsíce
Saturday|sobota|n|Dny a měsíce
Sunday|neděle|n|Dny a měsíce
January|leden|n|Dny a měsíce
February|únor|n|Dny a měsíce
March|březen|n|Dny a měsíce
April|duben|n|Dny a měsíce
May|květen|n|Dny a měsíce
June|červen|n|Dny a měsíce
July|červenec|n|Dny a měsíce
August|srpen|n|Dny a měsíce
September|září|n|Dny a měsíce
October|říjen|n|Dny a měsíce
November|listopad|n|Dny a měsíce
December|prosinec|n|Dny a měsíce
spring|jaro|n|Počasí
summer|léto|n|Počasí
autumn|podzim|n|Počasí
winter|zima|n|Počasí
weather|počasí|n|Počasí
sun|slunce|n|Počasí
rain|déšť|n|Počasí
snow|sníh|n|Počasí
wind|vítr|n|Počasí
one|jedna|a|Čísla
two|dva|a|Čísla
three|tři|a|Čísla
four|čtyři|a|Čísla
five|pět|a|Čísla
six|šest|a|Čísla
seven|sedm|a|Čísla
eight|osm|a|Čísla
nine|devět|a|Čísla
ten|deset|a|Čísla
eleven|jedenáct|a|Čísla
twelve|dvanáct|a|Čísla
twenty|dvacet|a|Čísla
thirty|třicet|a|Čísla
forty|čtyřicet|a|Čísla
fifty|padesát|a|Čísla
hundred|sto|a|Čísla
thousand|tisíc|a|Čísla
first|první|a|Čísla
second|druhý|a|Čísla
red|červený|a|Barvy
blue|modrý|a|Barvy
green|zelený|a|Barvy
yellow|žlutý|a|Barvy
black|černý|a|Barvy
white|bílý|a|Barvy
brown|hnědý|a|Barvy
grey|šedý|a|Barvy
pink|růžový|a|Barvy
purple|fialový|a|Barvy
good|dobrý|a|Přídavná jména
bad|špatný|a|Přídavná jména
big|velký|a|Přídavná jména
small|malý|a|Přídavná jména
little|malý, trochu|a|Přídavná jména
new|nový|a|Přídavná jména
old|starý|a|Přídavná jména
young|mladý|a|Přídavná jména
hot|horký|a|Přídavná jména
cold|studený|a|Přídavná jména
warm|teplý|a|Přídavná jména
nice|hezký, milý|a|Přídavná jména
beautiful|krásný|a|Přídavná jména
happy|šťastný|a|Přídavná jména
sad|smutný|a|Pocity
tired|unavený|a|Pocity
hungry|hladový|a|Pocity
thirsty|žíznivý|a|Pocity
ill|nemocný|a|Pocity
fine|v pořádku|a|Pocity
tall|vysoký (člověk)|a|Přídavná jména
short|krátký, malý|a|Přídavná jména
long|dlouhý|a|Přídavná jména
fast|rychlý|a|Přídavná jména
slow|pomalý|a|Přídavná jména
easy|snadný|a|Přídavná jména
difficult|těžký, obtížný|a|Přídavná jména
cheap|levný|a|Nákupy
expensive|drahý|a|Nákupy
closed|zavřený|a|Přídavná jména
dirty|špinavý|a|Přídavná jména
interesting|zajímavý|a|Přídavná jména
boring|nudný|a|Přídavná jména
favourite|oblíbený|a|Přídavná jména
fresh|čerstvý|a|Jídlo a pití
sweet|sladký|a|Jídlo a pití
delicious|výborný (jídlo)|a|Jídlo a pití
right|správný, pravý|a|Přídavná jména
wrong|špatný (chybný)|a|Přídavná jména
left|levý|a|Přídavná jména
same|stejný|a|Přídavná jména
different|jiný, rozdílný|a|Přídavná jména
in|v|a|Předložky
on|na|a|Předložky
at|u, v (čas)|a|Předložky
under|pod|a|Předložky
next to|vedle|a|Předložky
near|blízko|a|Předložky
behind|za|a|Předložky
in front of|před|a|Předložky
between|mezi|a|Předložky
from|z, od|a|Předložky
to|do, k|a|Předložky
with|s|a|Předložky
without|bez|a|Předložky
for|pro|a|Předložky
about|o, asi|a|Předložky
after|po|a|Předložky
before|před (časově)|a|Předložky
and|a|a|Spojky
but|ale|a|Spojky
or|nebo|a|Spojky
because|protože|a|Spojky
so|takže, tak|a|Spojky
very|velmi|a|Příslovce
too|příliš, také|a|Příslovce
also|také|a|Příslovce
here|tady|a|Příslovce
there|tam|a|Příslovce
always|vždy|a|Příslovce
usually|obvykle|a|Příslovce
often|často|a|Příslovce
sometimes|někdy|a|Příslovce
never|nikdy|a|Příslovce
again|znovu|a|Příslovce
well|dobře|a|Příslovce
yes|ano|a|Fráze
no|ne|a|Fráze
not|ne (zápor)|a|Fráze
please|prosím|a|Fráze
thank you|děkuji|a|Fráze
sorry|promiňte|a|Fráze
hello|ahoj, dobrý den|a|Fráze
goodbye|na shledanou|a|Fráze
good morning|dobré ráno|a|Fráze
good night|dobrou noc|a|Fráze
excuse me|promiňte (oslovení)|a|Fráze
of course|samozřejmě|a|Fráze
all|všechno, všichni|a|Množství
some|nějaký, trochu|a|Množství
any|nějaký (v otázce), žádný|a|Množství
many|mnoho (počitatelné)|a|Množství
much|mnoho (nepočitatelné)|a|Množství
a lot of|hodně|a|Množství
every|každý|a|Množství
only|jen|a|Množství
more|víc|a|Množství
head|hlava|n|Tělo
hand|ruka|n|Tělo
arm|paže|n|Tělo
leg|noha|n|Tělo
foot (feet)|chodidlo (chodidla)|n|Tělo
eye|oko|n|Tělo
ear|ucho|n|Tělo
nose|nos|n|Tělo
mouth|ústa|n|Tělo
hair|vlasy|n|Tělo
face|obličej|n|Tělo
tooth (teeth)|zub (zuby)|n|Tělo
world|svět|n|Svět
country|země, venkov|n|Svět
sea|moře|n|Příroda
river|řeka|n|Příroda
mountain|hora|n|Příroda
lake|jezero|n|Příroda
tree|strom|n|Příroda
flower|květina|n|Příroda
beach|pláž|n|Příroda
sky|obloha|n|Příroda
the Czech Republic|Česko|n|Svět
England|Anglie|n|Svět
`,
  A2: `
Britain|Británie|n|Svět
London|Londýn|n|Svět
Czech|čeština, český|n|Svět
thing|věc|n|Každý den
idea|nápad|n|Každý den
problem|problém|n|Každý den
number|číslo|n|Každý den
colour|barva|n|Každý den
place|místo|n|Každý den
way|cesta, způsob|n|Každý den
box|krabice|n|Každý den
letter|dopis, písmeno|n|Komunikace
newspaper|noviny|n|Komunikace
magazine|časopis|n|Komunikace
umbrella|deštník|n|Každý den
a watch|hodinky|n|Každý den
clock|hodiny|n|Každý den
glasses|brýle|n|Každý den
toilet|toaleta|n|Bydlení
shower|sprcha|n|Bydlení
toy|hračka|n|Volný čas
ball|míč|n|Volný čas
neighbour|soused|n|Lidé
waiter|číšník|n|Práce a škola
shop assistant|prodavač|n|Práce a škola
driver|řidič|n|Práce a škola
a cook|kuchař|n|Práce a škola
police officer|policista|n|Práce a škola
mister (Mr)|pan|n|Lidé
Mrs|paní (oslovení)|n|Lidé
o'clock|hodin (celých)|a|Čas
half past|půl (po celé)|a|Čas
quarter|čtvrt|a|Čas
early|brzy|a|Čas
late|pozdě|a|Čas
soon|brzy (za chvíli)|a|Čas
then|potom|a|Čas
weekday|pracovní den|n|Čas
become (became)|stát se|v|Nepravidelná slovesa
begin (began)|začít|v|Nepravidelná slovesa
break (broke)|rozbít|v|Nepravidelná slovesa
build (built)|postavit|v|Nepravidelná slovesa
choose (chose)|vybrat si|v|Nepravidelná slovesa
hold (held)|držet|v|Nepravidelná slovesa
hurt (hurt)|bolet, zranit|v|Nepravidelná slovesa
keep (kept)|nechat si, držet|v|Nepravidelná slovesa
lend (lent)|půjčit (někomu)|v|Nepravidelná slovesa
let (let)|nechat, dovolit|v|Nepravidelná slovesa
mean (meant)|znamenat|v|Nepravidelná slovesa
ride (rode)|jet (na kole, koni)|v|Nepravidelná slovesa
shut (shut)|zavřít|v|Nepravidelná slovesa
spend (spent)|utratit, strávit|v|Nepravidelná slovesa
win (won)|vyhrát|v|Nepravidelná slovesa
borrow|půjčit si|v|Slovesa
believe|věřit|v|Slovesa
change|změnit|v|Slovesa
check|zkontrolovat|v|Slovesa
collect|sbírat|v|Slovesa
compare|porovnat|v|Slovesa
continue|pokračovat|v|Slovesa
cross|přejít|v|Slovesa
decide|rozhodnout se|v|Slovesa
describe|popsat|v|Slovesa
enjoy|užívat si|v|Slovesa
explain|vysvětlit|v|Slovesa
fail|neuspět, propadnout|v|Slovesa
fill|naplnit|v|Slovesa
follow|následovat, sledovat|v|Slovesa
happen|stát se, přihodit se|v|Slovesa
hate|nenávidět|v|Slovesa
hope|doufat|v|Slovesa
hurry|spěchat|v|Slovesa
invite|pozvat|v|Slovesa
join|přidat se|v|Slovesa
kiss|políbit|v|Slovesa
miss|chybět, zmeškat|v|Slovesa
move|pohnout, přestěhovat se|v|Slovesa
order|objednat|v|Slovesa
pass|projít (zkouškou), podat|v|Slovesa
plan|plánovat|v|Slovesa
practise|cvičit, trénovat|v|Slovesa
prefer|dávat přednost|v|Slovesa
prepare|připravit|v|Slovesa
promise|slíbit|v|Slovesa
pull|táhnout|v|Slovesa
push|tlačit|v|Slovesa
rent|pronajmout si|v|Slovesa
repair|opravit|v|Slovesa
repeat|opakovat|v|Slovesa
rest|odpočívat|v|Slovesa
return|vrátit (se)|v|Slovesa
save|ušetřit, zachránit|v|Slovesa
share|sdílet, dělit se|v|Slovesa
shout|křičet|v|Slovesa
smoke|kouřit|v|Slovesa
stop|zastavit (se), přestat|v|Slovesa
suggest|navrhnout|v|Slovesa
turn|otočit, odbočit|v|Slovesa
turn on|zapnout|v|Slovesa
turn off|vypnout|v|Slovesa
look for|hledat|v|Frázová slovesa
look after|starat se o|v|Frázová slovesa
pick up|vyzvednout, zvednout|v|Frázová slovesa
put on|obléct si|v|Frázová slovesa
take off|svléct, vzlétnout|v|Frázová slovesa
give up|vzdát se, přestat|v|Frázová slovesa
find out|zjistit|v|Frázová slovesa
come back|vrátit se|v|Frázová slovesa
go out|jít ven|v|Frázová slovesa
sit down|posadit se|v|Frázová slovesa
stand up|postavit se|v|Frázová slovesa
fill in|vyplnit (formulář)|v|Frázová slovesa
must|muset|v|Způsobová slovesa
should|měl by|v|Způsobová slovesa
have to|muset (nutnost)|v|Způsobová slovesa
could|mohl by, mohl|v|Způsobová slovesa
would|by (podmiňovací)|v|Způsobová slovesa
will|budoucí čas (budu)|v|Způsobová slovesa
might|možná (by)|v|Způsobová slovesa
journey|cesta (dlouhá)|n|Cestování
passport|cestovní pas|n|Cestování
luggage|zavazadla|n|Cestování
suitcase|kufr|n|Cestování
platform|nástupiště|n|Cestování
timetable|jízdní řád, rozvrh|n|Cestování
flight|let|n|Cestování
underground|metro (Londýn)|n|Cestování
bus stop|zastávka autobusu|n|Cestování
traffic|doprava, provoz|n|Cestování
traffic lights|semafor|n|Cestování
petrol|benzín|n|Cestování
road|silnice|n|Cestování
bridge|most|n|Město
corner|roh|n|Město
square|náměstí|n|Město
building|budova|n|Město
castle|hrad|n|Město
tower|věž|n|Město
pharmacy|lékárna|n|Zdraví
chemist's|drogerie, lékárna|n|Zdraví
dentist|zubař|n|Zdraví
medicine|lék, medicína|n|Zdraví
pill|prášek, pilulka|n|Zdraví
headache|bolest hlavy|n|Zdraví
toothache|bolest zubu|n|Zdraví
temperature|teplota, horečka|n|Zdraví
a cold|nachlazení|n|Zdraví
cough|kašel|n|Zdraví
appointment|schůzka (u lékaře)|n|Zdraví
health|zdraví|n|Zdraví
healthy|zdravý|a|Zdraví
sick|nemocný|a|Zdraví
pain|bolest|n|Zdraví
blood|krev|n|Zdraví
heart|srdce|n|Tělo
back|záda|n|Tělo
stomach|břicho, žaludek|n|Tělo
finger|prst|n|Tělo
knee|koleno|n|Tělo
neck|krk|n|Tělo
shoulder|rameno|n|Tělo
skin|kůže|n|Tělo
company|firma|n|Práce
boss|šéf|n|Práce
colleague|kolega|n|Práce
meeting|porada, schůzka|n|Práce
interview|pohovor, rozhovor|n|Práce
salary|plat|n|Práce
career|kariéra|n|Práce
manager|vedoucí, manažer|n|Práce
customer|zákazník|n|Práce
project|projekt|n|Práce
exam|zkouška|n|Škola
test|test|n|Škola
mark|známka|n|Škola
subject|předmět (školní)|n|Škola
maths|matematika|n|Škola
history|dějepis, historie|n|Škola
art|výtvarná výchova, umění|n|Škola
university|univerzita|n|Škola
course|kurz|n|Škola
dictionary|slovník|n|Škola
mistake|chyba|n|Škola
example|příklad|n|Škola
information|informace|n|Škola
knowledge|znalosti|n|Škola
website|webová stránka|n|Technologie
password|heslo|n|Technologie
screen|obrazovka|n|Technologie
laptop|notebook|n|Technologie
app|aplikace|n|Technologie
camera|fotoaparát|n|Technologie
video|video|n|Technologie
online|online, na internetu|a|Technologie
download|stáhnout|v|Technologie
concert|koncert|n|Volný čas
match|zápas|n|Volný čas
team|tým|n|Volný čas
player|hráč|n|Volný čas
club|klub|n|Volný čas
hobby|koníček|n|Volný čas
swimming pool|bazén|n|Volný čas
gym|posilovna|n|Volný čas
volleyball|volejbal|n|Volný čas
novel|román|n|Volný čas
story|příběh|n|Volný čas
series|seriál|n|Volný čas
actor|herec|n|Volný čas
singer|zpěvák|n|Volný čas
ticket office|pokladna|n|Volný čas
invitation|pozvánka|n|Volný čas
furniture|nábytek|n|Bydlení
mirror|zrcadlo|n|Bydlení
shelf|police|n|Bydlení
stairs|schody|n|Bydlení
roof|střecha|n|Bydlení
garage|garáž|n|Bydlení
balcony|balkon|n|Bydlení
neighbourhood|čtvrť, okolí|n|Bydlení
washing machine|pračka|n|Bydlení
dishes|nádobí|n|Bydlení
knife|nůž|n|Jídlo
fork|vidlička|n|Jídlo
spoon|lžíce|n|Jídlo
bowl|miska|n|Jídlo
pan|pánev|n|Jídlo
oven|trouba|n|Jídlo
recipe|recept|n|Jídlo
meal|jídlo (chod)|n|Jídlo
dessert|zákusek, dezert|n|Jídlo
sausage|klobása, párek|n|Jídlo
jam|džem|n|Jídlo
biscuit|sušenka|n|Jídlo
roll|rohlík|n|Jídlo
snack|svačina|n|Jídlo
bill|účet|n|Nákupy
receipt|účtenka|n|Nákupy
cash|hotovost|n|Nákupy
small change|drobné (mince)|n|Nákupy
size|velikost|n|Nákupy
sale|výprodej|n|Nákupy
discount|sleva|n|Nákupy
shopping|nakupování|n|Nákupy
shopping centre|nákupní centrum|n|Nákupy
department store|obchodní dům|n|Nákupy
wallet|peněženka|n|Nákupy
boots|kozačky, holínky|n|Oblečení
gloves|rukavice|n|Oblečení
scarf|šála|n|Oblečení
socks|ponožky|n|Oblečení
sweater|svetr|n|Oblečení
pocket|kapsa|n|Oblečení
a ring|prsten|n|Oblečení
sunny|slunečno, slunečný|a|Počasí
rainy|deštivý|a|Počasí
cloudy|zataženo|a|Počasí
windy|větrno|a|Počasí
foggy|mlhavo|a|Počasí
storm|bouřka|n|Počasí
cloud|mrak|n|Počasí
ice|led|n|Počasí
degree|stupeň|n|Počasí
forecast|předpověď|n|Počasí
nature|příroda|n|Příroda
forest|les|n|Příroda
field|pole|n|Příroda
hill|kopec|n|Příroda
island|ostrov|n|Příroda
ocean|oceán|n|Příroda
coast|pobřeží|n|Příroda
grass|tráva|n|Příroda
plant|rostlina|n|Příroda
stone|kámen|n|Příroda
star|hvězda|n|Příroda
moon|měsíc (na obloze)|n|Příroda
environment|životní prostředí|n|Příroda
pig|prase|n|Zvířata
sheep|ovce|n|Zvířata
duck|kachna|n|Zvířata
rabbit|králík|n|Zvířata
elephant|slon|n|Zvířata
Scotland|Skotsko|n|Svět
America|Amerika|n|Svět
Germany|Německo|n|Svět
Italy|Itálie|n|Svět
Spain|Španělsko|n|Svět
France|Francie|n|Svět
Greece|Řecko|n|Svět
Europe|Evropa|n|Svět
German|němčina, německý|n|Svět
French|francouzština, francouzský|n|Svět
Italian|italština, italský|n|Svět
capital|hlavní město|n|Svět
news|zprávy|n|Společnost
police|policie|n|Společnost
accident|nehoda|n|Společnost
fire|oheň, požár|n|Společnost
danger|nebezpečí|n|Společnost
future|budoucnost|n|Čas
past|minulost|n|Čas
moment|okamžik|n|Čas
century|století|n|Čas
date|datum, rande|n|Čas
midnight|půlnoc|n|Čas
noon|poledne|n|Čas
ago|před (časem)|a|Čas
already|už|a|Čas
yet|ještě, už (v otázce)|a|Čas
just|právě, jen|a|Čas
still|stále, pořád|a|Čas
ever|někdy (vůbec)|a|Čas
since|od (určitého času)|a|Čas
until|až do|a|Čas
during|během|a|Čas
later|později|a|Čas
recently|nedávno|a|Čas
tonight|dnes večer|a|Čas
last|minulý, poslední|a|Čas
next|příští, další|a|Čas
once|jednou|a|Čas
twice|dvakrát|a|Čas
better|lepší|a|Stupňování
best|nejlepší|a|Stupňování
worse|horší|a|Stupňování
worst|nejhorší|a|Stupňování
than|než|a|Stupňování
the most|nejvíc|a|Stupňování
less|méně|a|Stupňování
enough|dost|a|Množství
both|oba|a|Množství
each|každý (zvlášť)|a|Množství
few|málo (počitatelné)|a|Množství
half|polovina|a|Množství
nothing|nic|n|Zájmena
something|něco|n|Zájmena
anything|cokoli, nic (v záporu)|n|Zájmena
everything|všechno|n|Zájmena
somebody|někdo|n|Zájmena
nobody|nikdo|n|Zájmena
everybody|každý, všichni|n|Zájmena
myself|sám sebe|n|Zájmena
mine|můj (samostatně)|n|Zájmena
yours|tvůj (samostatně)|n|Zájmena
angry|naštvaný|a|Pocity
afraid|vystrašený|a|Pocity
bored|znuděný|a|Pocity
excited|nadšený|a|Pocity
worried|ustaraný|a|Pocity
surprised|překvapený|a|Pocity
nervous|nervózní|a|Pocity
proud|hrdý|a|Pocity
lonely|osamělý|a|Pocity
friendly|přátelský|a|Povaha
kind|laskavý, milý|a|Povaha
polite|zdvořilý|a|Povaha
rude|nezdvořilý, hrubý|a|Povaha
funny|vtipný|a|Povaha
lazy|líný|a|Povaha
clever|chytrý|a|Povaha
shy|stydlivý|a|Povaha
careful|opatrný|a|Povaha
honest|upřímný|a|Povaha
quiet|tichý|a|Přídavná jména
loud|hlasitý|a|Přídavná jména
busy|zaneprázdněný, rušný|a|Přídavná jména
free|volný, zdarma|a|Přídavná jména
full|plný|a|Přídavná jména
empty|prázdný|a|Přídavná jména
heavy|těžký (váha)|a|Přídavná jména
light|lehký, světlý|a|Přídavná jména
dark|tmavý|a|Přídavná jména
wide|široký|a|Přídavná jména
narrow|úzký|a|Přídavná jména
deep|hluboký|a|Přídavná jména
high|vysoký|a|Přídavná jména
low|nízký|a|Přídavná jména
strong|silný|a|Přídavná jména
weak|slabý|a|Přídavná jména
rich|bohatý|a|Přídavná jména
poor|chudý|a|Přídavná jména
famous|slavný|a|Přídavná jména
popular|oblíbený, populární|a|Přídavná jména
modern|moderní|a|Přídavná jména
traditional|tradiční|a|Přídavná jména
important|důležitý|a|Přídavná jména
possible|možný|a|Přídavná jména
impossible|nemožný|a|Přídavná jména
ready|připravený|a|Přídavná jména
safe|bezpečný|a|Přídavná jména
dangerous|nebezpečný|a|Přídavná jména
terrible|hrozný|a|Přídavná jména
wonderful|úžasný|a|Přídavná jména
great|skvělý|a|Přídavná jména
lovely|krásný, milý|a|Přídavná jména
perfect|dokonalý|a|Přídavná jména
strange|divný|a|Přídavná jména
real|skutečný|a|Přídavná jména
true|pravdivý|a|Přídavná jména
simple|jednoduchý|a|Přídavná jména
comfortable|pohodlný|a|Přídavná jména
crowded|přeplněný|a|Přídavná jména
noisy|hlučný|a|Přídavná jména
ugly|ošklivý|a|Přídavná jména
wet|mokrý|a|Přídavná jména
dry|suchý|a|Přídavná jména
soft|měkký|a|Přídavná jména
hard|tvrdý, těžký|a|Přídavná jména
round|kulatý|a|Přídavná jména
fat|tlustý|a|Přídavná jména
thin|hubený, tenký|a|Přídavná jména
pretty|hezký|a|Přídavná jména
handsome|pohledný|a|Přídavná jména
abroad|v zahraničí|a|Příslovce
almost|skoro|a|Příslovce
especially|zvláště|a|Příslovce
maybe|možná|a|Příslovce
probably|pravděpodobně|a|Příslovce
really|opravdu|a|Příslovce
quickly|rychle|a|Příslovce
slowly|pomalu|a|Příslovce
badly|špatně|a|Příslovce
carefully|opatrně|a|Příslovce
together|spolu|a|Příslovce
alone|sám|a|Příslovce
outside|venku|a|Příslovce
inside|uvnitř|a|Příslovce
upstairs|nahoře (v patře)|a|Příslovce
downstairs|dole (v přízemí)|a|Příslovce
everywhere|všude|a|Příslovce
somewhere|někde|a|Příslovce
away|pryč|a|Příslovce
instead|místo toho|a|Příslovce
around|kolem, po|a|Předložky
across|přes|a|Předložky
along|podél|a|Předložky
through|skrz|a|Předložky
into|do (dovnitř)|a|Předložky
out of|z (ven)|a|Předložky
over|nad, přes|a|Předložky
above|nad|a|Předložky
below|pod|a|Předložky
opposite|naproti|a|Předložky
by|u, autem (by car)|a|Předložky
if|jestli, pokud|a|Spojky
while|zatímco|a|Spojky
although|ačkoli|a|Spojky
first of all|nejprve|a|Spojky
finally|nakonec|a|Spojky
however|však|a|Spojky
advice|rada|n|Komunikace
conversation|rozhovor|n|Komunikace
opinion|názor|n|Komunikace
reason|důvod|n|Komunikace
joke|vtip|n|Komunikace
voice|hlas|n|Komunikace
address|adresa|n|Komunikace
postcard|pohled (pohlednice)|n|Komunikace
stamp|známka (poštovní)|n|Komunikace
envelope|obálka|n|Komunikace
form|formulář|n|Komunikace
note|poznámka, vzkaz|n|Komunikace
relationship|vztah|n|Lidé
boyfriend|přítel (partner)|n|Lidé
girlfriend|přítelkyně (partnerka)|n|Lidé
guest|host|n|Lidé
teenager|teenager|n|Lidé
adult|dospělý|n|Lidé
grandchildren|vnoučata|n|Rodina
niece|neteř|n|Rodina
nephew|synovec|n|Rodina
twins|dvojčata|n|Rodina
life|život|n|Život
death|smrt|n|Život
dream|sen|n|Život
luck|štěstí (náhoda)|n|Život
experience|zkušenost|n|Život
chance|šance|n|Život
fun|zábava|n|Život
success|úspěch|n|Život
end|konec|n|Život
beginning|začátek|n|Život
part|část|n|Život
piece|kousek|n|Život
side|strana|n|Život
middle|střed|n|Život
top|vrchol, horní část|n|Život
bottom|dno, spodek|n|Život
a kind of|druh|n|Život
group|skupina|n|Život
list|seznam|n|Život
rule|pravidlo|n|Život
sign|značka, nápis|n|Život
noise|hluk|n|Život
smell|vůně, zápach|n|Život
taste|chuť|n|Život
gift|dárek|n|Život
diary|deník, diář|n|Život
calendar|kalendář|n|Život
bike ride|projížďka na kole|n|Volný čas
souvenir|suvenýr|n|Cestování
`,
  B1: `
achieve|dosáhnout|v|Slovesa
admit|přiznat|v|Slovesa
advise|poradit|v|Slovesa
afford|dovolit si (finančně)|v|Slovesa
agree|souhlasit|v|Slovesa
allow|dovolit|v|Slovesa
appear|objevit se, zdát se|v|Slovesa
apply|ucházet se, použít|v|Slovesa
argue|hádat se|v|Slovesa
arrange|domluvit, uspořádat|v|Slovesa
attack|zaútočit|v|Slovesa
attend|navštěvovat (školu, kurz)|v|Slovesa
avoid|vyhýbat se|v|Slovesa
bake|péct|v|Slovesa
behave|chovat se|v|Slovesa
belong|patřit|v|Slovesa
blow|foukat|v|Slovesa
boil|vařit (vodu)|v|Slovesa
bother|obtěžovat|v|Slovesa
breathe|dýchat|v|Slovesa
burn|hořet, spálit|v|Slovesa
calm down|uklidnit se|v|Frázová slovesa
cancel|zrušit|v|Slovesa
care|záležet, starat se|v|Slovesa
celebrate|oslavit|v|Slovesa
charge|nabít, účtovat|v|Slovesa
chat|povídat si, chatovat|v|Slovesa
cheat|podvádět|v|Slovesa
climb|lézt, stoupat|v|Slovesa
complain|stěžovat si|v|Slovesa
complete|dokončit|v|Slovesa
concentrate|soustředit se|v|Slovesa
confirm|potvrdit|v|Slovesa
connect|připojit|v|Slovesa
consider|zvážit|v|Slovesa
contact|kontaktovat|v|Slovesa
control|ovládat|v|Slovesa
count|počítat|v|Slovesa
cover|zakrýt|v|Slovesa
create|vytvořit|v|Slovesa
cycle|jezdit na kole|v|Slovesa
damage|poškodit|v|Slovesa
deal with|řešit, vypořádat se|v|Frázová slovesa
deliver|doručit|v|Slovesa
depend|záviset|v|Slovesa
design|navrhnout|v|Slovesa
destroy|zničit|v|Slovesa
develop|rozvíjet, vyvinout|v|Slovesa
disagree|nesouhlasit|v|Slovesa
disappear|zmizet|v|Slovesa
discover|objevit|v|Slovesa
discuss|probírat, diskutovat|v|Slovesa
divide|rozdělit|v|Slovesa
earn|vydělat|v|Slovesa
encourage|povzbudit|v|Slovesa
escape|uniknout|v|Slovesa
exist|existovat|v|Slovesa
expect|očekávat|v|Slovesa
explore|prozkoumat|v|Slovesa
express|vyjádřit|v|Slovesa
fight (fought)|bojovat, prát se|v|Slovesa
fix|opravit, upevnit|v|Slovesa
fold|složit|v|Slovesa
forgive (forgave)|odpustit|v|Slovesa
freeze (froze)|zmrznout, zmrazit|v|Slovesa
get on|vycházet (s někým)|v|Frázová slovesa
get rid of|zbavit se|v|Frázová slovesa
go on|pokračovat|v|Frázová slovesa
greet|pozdravit|v|Slovesa
guess|hádat, odhadnout|v|Slovesa
hang (hung)|pověsit|v|Slovesa
imagine|představit si|v|Slovesa
improve|zlepšit|v|Slovesa
include|zahrnovat|v|Slovesa
increase|zvýšit|v|Slovesa
influence|ovlivnit|v|Slovesa
inform|informovat|v|Slovesa
injure|zranit|v|Slovesa
introduce|představit (někoho)|v|Slovesa
knock|zaklepat|v|Slovesa
land|přistát|v|Slovesa
lie (lay)|ležet|v|Slovesa
lift|zvednout|v|Slovesa
look forward to|těšit se na|v|Frázová slovesa
manage|zvládnout, řídit|v|Slovesa
marry|vzít si (koho)|v|Slovesa
measure|měřit|v|Slovesa
mention|zmínit|v|Slovesa
mind|vadit|v|Slovesa
mix|smíchat|v|Slovesa
notice|všimnout si|v|Slovesa
offer|nabídnout|v|Slovesa
own|vlastnit|v|Slovesa
pack|zabalit|v|Slovesa
perform|vystupovat, provést|v|Slovesa
point|ukázat (prstem)|v|Slovesa
pour|nalít|v|Slovesa
pray|modlit se|v|Slovesa
predict|předpovědět|v|Slovesa
pretend|předstírat|v|Slovesa
prevent|zabránit|v|Slovesa
produce|vyrábět|v|Slovesa
protect|chránit|v|Slovesa
prove|dokázat|v|Slovesa
provide|poskytnout|v|Slovesa
publish|vydat (knihu)|v|Slovesa
punish|potrestat|v|Slovesa
raise|zvednout, vychovat|v|Slovesa
reach|dosáhnout, dorazit|v|Slovesa
realise|uvědomit si|v|Slovesa
receive|obdržet|v|Slovesa
recognise|poznat (někoho)|v|Slovesa
recommend|doporučit|v|Slovesa
recycle|recyklovat|v|Slovesa
reduce|snížit|v|Slovesa
refuse|odmítnout|v|Slovesa
relax|odpočinout si|v|Slovesa
remove|odstranit|v|Slovesa
replace|nahradit|v|Slovesa
reply|odpovědět|v|Slovesa
report|ohlásit|v|Slovesa
require|vyžadovat|v|Slovesa
rescue|zachránit|v|Slovesa
reserve|rezervovat|v|Slovesa
respect|respektovat|v|Slovesa
retire|odejít do důchodu|v|Slovesa
review|zhodnotit, zopakovat|v|Slovesa
run out of|dojít (něco)|v|Frázová slovesa
search|hledat, prohledat|v|Slovesa
seem|zdát se|v|Slovesa
set up|založit, nastavit|v|Frázová slovesa
shake (shook)|třást|v|Slovesa
shine (shone)|svítit, zářit|v|Slovesa
solve|vyřešit|v|Slovesa
sort out|vyřešit, roztřídit|v|Frázová slovesa
spell|hláskovat|v|Slovesa
spread (spread)|šířit|v|Slovesa
succeed|uspět|v|Slovesa
suffer|trpět|v|Slovesa
supply|dodávat|v|Slovesa
support|podporovat|v|Slovesa
suppose|předpokládat|v|Slovesa
surprise|překvapit|v|Slovesa
survive|přežít|v|Slovesa
take part|zúčastnit se|v|Frázová slovesa
tidy|uklidit|v|Slovesa
touch|dotknout se|v|Slovesa
translate|přeložit|v|Slovesa
trust|důvěřovat|v|Slovesa
vote|hlasovat|v|Slovesa
warn|varovat|v|Slovesa
waste|plýtvat|v|Slovesa
wave|zamávat|v|Slovesa
wonder|přemýšlet, divit se|v|Slovesa
worry|dělat si starosti|v|Slovesa
wrap|zabalit (dárek)|v|Slovesa
accommodation|ubytování|n|Cestování
arrival|příjezd|n|Cestování
departure|odjezd|n|Cestování
destination|cíl cesty|n|Cestování
reservation|rezervace|n|Cestování
sightseeing|prohlídka pamětihodností|n|Cestování
tourist|turista|n|Cestování
guide|průvodce|n|Cestování
backpack|batoh|n|Cestování
border|hranice|n|Cestování
customs|celnice|n|Cestování
delay|zpoždění|n|Cestování
connection|spojení, přípoj|n|Cestování
return ticket|zpáteční jízdenka|n|Cestování
single ticket|jednosměrná jízdenka|n|Cestování
motorway|dálnice|n|Cestování
parking|parkování|n|Cestování
ferry|trajekt|n|Cestování
harbour|přístav|n|Cestování
souvenir shop|obchod se suvenýry|n|Cestování
career path|profesní dráha|n|Práce
application|žádost, přihláška|n|Práce
qualification|kvalifikace|n|Práce
employee|zaměstnanec|n|Práce
employer|zaměstnavatel|n|Práce
staff|personál|n|Práce
contract|smlouva|n|Práce
deadline|termín (uzávěrka)|n|Práce
department|oddělení|n|Práce
skill|dovednost|n|Práce
task|úkol|n|Práce
duty|povinnost|n|Práce
income|příjem|n|Práce
tax|daň|n|Práce
profit|zisk|n|Práce
loss|ztráta|n|Práce
budget|rozpočet|n|Práce
product|výrobek|n|Práce
service|služba|n|Práce
advertisement|reklama, inzerát|n|Práce
brand|značka|n|Práce
competition|soutěž, konkurence|n|Práce
industry|průmysl|n|Práce
unemployment|nezaměstnanost|n|Práce
volunteer|dobrovolník|n|Práce
pension|důchod|n|Práce
education|vzdělání|n|Vzdělávání
lecture|přednáška|n|Vzdělávání
research|výzkum|n|Vzdělávání
result|výsledek|n|Vzdělávání
grade|známka, ročník|n|Vzdělávání
essay|esej, slohová práce|n|Vzdělávání
term|pololetí, výraz|n|Vzdělávání
pupil|žák|n|Vzdělávání
professor|profesor|n|Vzdělávání
scientist|vědec|n|Vzdělávání
experiment|pokus|n|Vzdělávání
theory|teorie|n|Vzdělávání
fact|fakt|n|Vzdělávání
detail|podrobnost|n|Vzdělávání
method|metoda|n|Vzdělávání
progress|pokrok|n|Vzdělávání
effort|úsilí|n|Vzdělávání
attention|pozornost|n|Vzdělávání
memory|paměť, vzpomínka|n|Vzdělávání
ability|schopnost|n|Vzdělávání
intelligence|inteligence|n|Vzdělávání
emotion|emoce|n|Pocity
feeling|pocit|n|Pocity
fear|strach|n|Pocity
anger|hněv|n|Pocity
happiness|štěstí|n|Pocity
sadness|smutek|n|Pocity
stress|stres|n|Pocity
pleasure|potěšení|n|Pocity
pride|hrdost|n|Pocity
shame|hanba, škoda|n|Pocity
confidence|sebevědomí, důvěra|n|Pocity
mood|nálada|n|Pocity
relaxed|uvolněný|a|Pocity
embarrassed|v rozpacích|a|Pocity
disappointed|zklamaný|a|Pocity
confused|zmatený|a|Pocity
upset|rozrušený|a|Pocity
pleased|potěšený|a|Pocity
grateful|vděčný|a|Pocity
jealous|žárlivý|a|Pocity
frightened|vyděšený|a|Pocity
amazed|ohromený|a|Pocity
annoyed|otrávený|a|Pocity
calm|klidný|a|Pocity
patient|trpělivý|a|Povaha
generous|štědrý|a|Povaha
selfish|sobecký|a|Povaha
reliable|spolehlivý|a|Povaha
sensible|rozumný|a|Povaha
sensitive|citlivý|a|Povaha
confident|sebevědomý|a|Povaha
creative|tvořivý|a|Povaha
curious|zvědavý|a|Povaha
brave|statečný|a|Povaha
cheerful|veselý|a|Povaha
hard-working|pracovitý|a|Povaha
ambitious|ctižádostivý|a|Povaha
wise|moudrý|a|Povaha
stupid|hloupý|a|Povaha
silly|hloupoučký, pošetilý|a|Povaha
gentle|jemný, mírný|a|Povaha
strict|přísný|a|Povaha
fair|spravedlivý|a|Povaha
environmentally friendly|šetrný k přírodě|a|Příroda
pollution|znečištění|n|Příroda
climate|podnebí|n|Příroda
energy|energie|n|Příroda
rubbish|odpad, smetí|n|Příroda
plastic|plast|n|Příroda
earth|země (planeta), hlína|n|Příroda
air|vzduch|n|Příroda
desert|poušť|n|Příroda
jungle|džungle|n|Příroda
valley|údolí|n|Příroda
sand|písek|n|Příroda
rock|skála, kámen|n|Příroda
leaf (leaves)|list (listy)|n|Příroda
branch|větev, pobočka|n|Příroda
root|kořen|n|Příroda
seed|semínko|n|Příroda
wildlife|divoká zvěř|n|Příroda
species|druh (živočišný)|n|Příroda
nest|hnízdo|n|Zvířata
wing|křídlo|n|Zvířata
tail|ocas|n|Zvířata
fur|srst|n|Zvířata
swallow|vlaštovka|n|Zvířata
wolf|vlk|n|Zvířata
fox|liška|n|Zvířata
hare|zajíc|n|Zvířata
tortoise|želva|n|Zvířata
shepherd|pastýř|n|Zvířata
village square|náves|n|Město
area|oblast|n|Město
region|kraj|n|Město
suburb|předměstí|n|Město
centre|centrum|n|Město
crowd|dav|n|Město
citizen|občan|n|Společnost
society|společnost|n|Společnost
community|komunita|n|Společnost
culture|kultura|n|Společnost
tradition|tradice|n|Společnost
religion|náboženství|n|Společnost
politics|politika|n|Společnost
election|volby|n|Společnost
rights|práva|n|Společnost
freedom|svoboda|n|Společnost
poverty|chudoba|n|Společnost
charity|charita|n|Společnost
equality|rovnost|n|Společnost
violence|násilí|n|Společnost
thief|zloděj|n|Společnost
prison|vězení|n|Společnost
court|soud|n|Společnost
judge|soudce|n|Společnost
witness|svědek|n|Společnost
evidence|důkaz|n|Společnost
article|článek|n|Média
headline|titulek|n|Média
journalist|novinář|n|Média
reporter|reportér|n|Média
channel|kanál, program|n|Média
documentary|dokument (film)|n|Média
advert|reklama|n|Média
social media|sociální sítě|n|Média
post (online)|příspěvek|n|Média
comment|komentář|n|Média
account|účet|n|Technologie
battery|baterie|n|Technologie
charger|nabíječka|n|Technologie
device|zařízení|n|Technologie
file|soubor|n|Technologie
folder|složka|n|Technologie
link|odkaz|n|Technologie
search engine|vyhledávač|n|Technologie
software|software|n|Technologie
update|aktualizace|n|Technologie
Wi-Fi|wifi|n|Technologie
signal|signál|n|Technologie
data|data|n|Technologie
robot|robot|n|Technologie
machine|stroj|n|Technologie
invention|vynález|n|Technologie
equipment|vybavení|n|Technologie
tool|nástroj|n|Technologie
engine|motor|n|Technologie
wheel|kolo (u vozu)|n|Technologie
diet|strava, dieta|n|Zdraví
exercise (noun)|cvičení|n|Zdraví
injury|zranění|n|Zdraví
illness|nemoc|n|Zdraví
operation|operace|n|Zdraví
treatment|léčba|n|Zdraví
symptom|příznak|n|Zdraví
prescription|recept (od lékaře)|n|Zdraví
ambulance|sanitka|n|Zdraví
emergency|naléhavý případ, pohotovost|n|Zdraví
fitness|kondice|n|Zdraví
flu|chřipka|n|Zdraví
allergy|alergie|n|Zdraví
bandage|obvaz|n|Zdraví
ingredient|přísada|n|Jídlo
flavour|příchuť|n|Jídlo
portion|porce|n|Jídlo
vegetarian|vegetarián, vegetariánský|n|Jídlo
spicy|pálivý|a|Jídlo
raw|syrový|a|Jídlo
fried|smažený|a|Jídlo
boiled|vařený|a|Jídlo
baked|pečený|a|Jídlo
frozen|zmrazený|a|Jídlo
tasty|chutný|a|Jídlo
pot|hrnec|n|Jídlo
tin|plechovka|n|Jídlo
packet|balíček|n|Jídlo
slice|plátek|n|Jídlo
loaf|bochník|n|Jídlo
fashion|móda|n|Oblečení
cotton|bavlna|n|Oblečení
wool|vlna (materiál)|n|Oblečení
leather|kůže (materiál)|n|Oblečení
silk|hedvábí|n|Oblečení
button|knoflík|n|Oblečení
zip|zip|n|Oblečení
sleeve|rukáv|n|Oblečení
jewellery|šperky|n|Oblečení
necklace|náhrdelník|n|Oblečení
earrings|náušnice|n|Oblečení
apartment|byt|n|Bydlení
landlord|pronajímatel|n|Bydlení
tenant|nájemník|n|Bydlení
heating|topení|n|Bydlení
electricity|elektřina|n|Bydlení
gas|plyn|n|Bydlení
ceiling|strop|n|Bydlení
basement|suterén|n|Bydlení
gate|brána|n|Bydlení
fence|plot|n|Bydlení
chimney|komín|n|Bydlení
brick|cihla|n|Bydlení
wood|dřevo, les|n|Bydlení
straw|sláma|n|Bydlení
pump|pumpa|n|Bydlení
tap|kohoutek|n|Bydlení
sink|dřez, umyvadlo|n|Bydlení
drawer|šuplík|n|Bydlení
blanket|deka|n|Bydlení
statue|socha|n|Kultura
painting|obraz|n|Kultura
artist|umělec|n|Kultura
poem|báseň|n|Kultura
poet|básník|n|Kultura
author|autor|n|Kultura
character|postava, povaha|n|Kultura
plot|děj|n|Kultura
scene|scéna|n|Kultura
audience|publikum|n|Kultura
stage|jeviště, fáze|n|Kultura
performance|představení|n|Kultura
instrument|nástroj (hudební)|n|Kultura
drum|buben|n|Kultura
violin|housle|n|Kultura
adventure|dobrodružství|n|Kultura
fairy tale|pohádka|n|Kultura
legend|legenda|n|Kultura
prince|princ|n|Kultura
princess|princezna|n|Kultura
king|král|n|Kultura
queen|královna|n|Kultura
angel|anděl|n|Kultura
ghost|duch|n|Kultura
amount|množství|n|Obecné
average|průměr, průměrný|n|Obecné
choice|volba|n|Obecné
condition|stav, podmínka|n|Obecné
difference|rozdíl|n|Obecné
direction|směr|n|Obecné
distance|vzdálenost|n|Obecné
event|událost|n|Obecné
habit|zvyk|n|Obecné
level|úroveň|n|Obecné
mixture|směs|n|Obecné
opportunity|příležitost|n|Obecné
pair|pár|n|Obecné
permission|povolení|n|Obecné
purpose|účel|n|Obecné
quality|kvalita|n|Obecné
quantity|množství|n|Obecné
reaction|reakce|n|Obecné
situation|situace|n|Obecné
solution|řešení|n|Obecné
space|prostor, vesmír|n|Obecné
style|styl|n|Obecné
surface|povrch|n|Obecné
system|systém|n|Obecné
topic|téma|n|Obecné
truth|pravda|n|Obecné
type (noun)|typ|n|Obecné
value|hodnota|n|Obecné
view|výhled, názor|n|Obecné
weight|váha|n|Obecné
height|výška|n|Obecné
length|délka|n|Obecné
width|šířka|n|Obecné
shape|tvar|n|Obecné
circle|kruh|n|Obecné
line|čára, řada|n|Obecné
edge|okraj|n|Obecné
row|řada|n|Obecné
accurate|přesný|a|Přídavná jména
active|aktivní|a|Přídavná jména
available|dostupný|a|Přídavná jména
basic|základní|a|Přídavná jména
brief|stručný|a|Přídavná jména
certain|jistý|a|Přídavná jména
common|běžný|a|Přídavná jména
complicated|složitý|a|Přídavná jména
correct|správný|a|Přídavná jména
current|současný|a|Přídavná jména
direct|přímý|a|Přídavná jména
electric|elektrický|a|Přídavná jména
enormous|obrovský|a|Přídavná jména
exact|přesný|a|Přídavná jména
excellent|vynikající|a|Přídavná jména
exciting|napínavý, vzrušující|a|Přídavná jména
extra|navíc|a|Přídavná jména
fantastic|fantastický|a|Přídavná jména
fit|zdatný|a|Přídavná jména
foreign|cizí, zahraniční|a|Přídavná jména
fresh air|čerstvý vzduch|n|Příroda
general|obecný|a|Přídavná jména
huge|obrovský|a|Přídavná jména
ideal|ideální|a|Přídavná jména
international|mezinárodní|a|Přídavná jména
local|místní|a|Přídavná jména
lucky|šťastný (mající štěstí)|a|Přídavná jména
`,
  B2: `
abandon|opustit, vzdát se|v|Slovesa
absorb|vstřebat|v|Slovesa
accuse|obvinit|v|Slovesa
acknowledge|uznat|v|Slovesa
acquire|získat|v|Slovesa
adapt|přizpůsobit se|v|Slovesa
adjust|upravit|v|Slovesa
admire|obdivovat|v|Slovesa
adopt|adoptovat, přijmout|v|Slovesa
analyse|analyzovat|v|Slovesa
announce|oznámit|v|Slovesa
anticipate|předvídat|v|Slovesa
appeal|apelovat, lákat|v|Slovesa
appoint|jmenovat (do funkce)|v|Slovesa
appreciate|ocenit|v|Slovesa
approach|přiblížit se|v|Slovesa
approve|schválit|v|Slovesa
assess|posoudit|v|Slovesa
assume|předpokládat|v|Slovesa
assure|ujistit|v|Slovesa
attach|připojit, přiložit|v|Slovesa
attempt|pokusit se|v|Slovesa
attract|přitahovat|v|Slovesa
bear (bore)|snést, nést|v|Slovesa
beg|prosit|v|Slovesa
bend (bent)|ohnout|v|Slovesa
bet|vsadit se|v|Slovesa
blame|obviňovat, dávat vinu|v|Slovesa
bless|žehnat|v|Slovesa
boast|chlubit se|v|Slovesa
bounce|odrazit se|v|Slovesa
bury|pohřbít, zakopat|v|Slovesa
calculate|vypočítat|v|Slovesa
capture|zachytit, zajmout|v|Slovesa
cease|ustat|v|Slovesa
challenge|vyzvat, zpochybnit|v|Slovesa
claim|tvrdit, nárokovat|v|Slovesa
clarify|objasnit|v|Slovesa
collapse|zhroutit se|v|Slovesa
commit|spáchat, zavázat se|v|Slovesa
communicate|komunikovat|v|Slovesa
compete|soutěžit|v|Slovesa
conclude|uzavřít, vyvodit|v|Slovesa
conduct|provádět, dirigovat|v|Slovesa
confess|přiznat se|v|Slovesa
confront|čelit, konfrontovat|v|Slovesa
consist|skládat se|v|Slovesa
construct|stavět|v|Slovesa
consume|spotřebovat|v|Slovesa
contain|obsahovat|v|Slovesa
contribute|přispět|v|Slovesa
convince|přesvědčit|v|Slovesa
cope|zvládat|v|Slovesa
criticise|kritizovat|v|Slovesa
dare|odvážit se|v|Slovesa
declare|prohlásit|v|Slovesa
decline|odmítnout, klesat|v|Slovesa
decrease|snížit se|v|Slovesa
defeat|porazit|v|Slovesa
defend|bránit|v|Slovesa
define|definovat|v|Slovesa
demand|požadovat|v|Slovesa
deny|popřít|v|Slovesa
deserve|zasloužit si|v|Slovesa
detect|zjistit, odhalit|v|Slovesa
determine|určit|v|Slovesa
devote|věnovat|v|Slovesa
disappoint|zklamat|v|Slovesa
distinguish|rozlišit|v|Slovesa
distribute|rozdělit, distribuovat|v|Slovesa
disturb|rušit|v|Slovesa
dominate|ovládat|v|Slovesa
doubt|pochybovat|v|Slovesa
emerge|vynořit se|v|Slovesa
emphasise|zdůraznit|v|Slovesa
enable|umožnit|v|Slovesa
engage|zapojit|v|Slovesa
ensure|zajistit|v|Slovesa
establish|založit|v|Slovesa
estimate|odhadnout|v|Slovesa
evaluate|vyhodnotit|v|Slovesa
examine|prozkoumat|v|Slovesa
exceed|překročit|v|Slovesa
exchange|vyměnit|v|Slovesa
exclude|vyloučit|v|Slovesa
expand|rozšířit|v|Slovesa
explode|vybuchnout|v|Slovesa
expose|odhalit, vystavit|v|Slovesa
extend|prodloužit|v|Slovesa
fade|vyblednout|v|Slovesa
float|plout, vznášet se|v|Slovesa
focus|soustředit se|v|Slovesa
forbid (forbade)|zakázat|v|Slovesa
force|donutit|v|Slovesa
gain|získat|v|Slovesa
gather|shromáždit|v|Slovesa
generate|vytvářet|v|Slovesa
glance|letmo pohlédnout|v|Slovesa
grab|popadnout|v|Slovesa
grant|udělit|v|Slovesa
handle|zvládnout, zacházet|v|Slovesa
hesitate|váhat|v|Slovesa
highlight|zdůraznit|v|Slovesa
ignore|ignorovat|v|Slovesa
illustrate|ilustrovat|v|Slovesa
imply|naznačovat|v|Slovesa
impose|uložit, vnutit|v|Slovesa
impress|zapůsobit|v|Slovesa
indicate|ukázat, naznačit|v|Slovesa
inherit|zdědit|v|Slovesa
insist|trvat (na něčem)|v|Slovesa
inspire|inspirovat|v|Slovesa
install|nainstalovat|v|Slovesa
intend|zamýšlet|v|Slovesa
interrupt|přerušit|v|Slovesa
invest|investovat|v|Slovesa
investigate|vyšetřovat|v|Slovesa
involve|zahrnovat, zapojit|v|Slovesa
justify|ospravedlnit|v|Slovesa
launch|spustit, vypustit|v|Slovesa
lean|opřít se|v|Slovesa
maintain|udržovat, tvrdit|v|Slovesa
negotiate|vyjednávat|v|Slovesa
neglect|zanedbat|v|Slovesa
obey|poslouchat (rozkaz)|v|Slovesa
object|namítat|v|Slovesa
observe|pozorovat|v|Slovesa
obtain|získat|v|Slovesa
occupy|obsadit|v|Slovesa
occur|nastat|v|Slovesa
oppose|stavět se proti|v|Slovesa
overcome|překonat|v|Slovesa
owe|dlužit|v|Slovesa
participate|účastnit se|v|Slovesa
persuade|přemluvit|v|Slovesa
postpone|odložit|v|Slovesa
praise|chválit|v|Slovesa
preserve|zachovat|v|Slovesa
proceed|pokračovat|v|Slovesa
promote|propagovat, povýšit|v|Slovesa
propose|navrhnout|v|Slovesa
pursue|usilovat, pronásledovat|v|Slovesa
quote|citovat|v|Slovesa
recall|vybavit si|v|Slovesa
recover|zotavit se|v|Slovesa
reflect|odrážet, uvažovat|v|Slovesa
regret|litovat|v|Slovesa
reject|odmítnout|v|Slovesa
release|vydat, propustit|v|Slovesa
rely|spoléhat|v|Slovesa
remain|zůstat|v|Slovesa
remind|připomenout|v|Slovesa
represent|zastupovat|v|Slovesa
resign|odstoupit, podat výpověď|v|Slovesa
resist|odolat|v|Slovesa
resolve|vyřešit|v|Slovesa
restore|obnovit|v|Slovesa
reveal|odhalit|v|Slovesa
satisfy|uspokojit|v|Slovesa
scream|ječet|v|Slovesa
seek (sought)|hledat|v|Slovesa
select|vybrat|v|Slovesa
settle|usadit se, urovnat|v|Slovesa
shift|posunout|v|Slovesa
split (split)|rozdělit|v|Slovesa
stare|zírat|v|Slovesa
strengthen|posílit|v|Slovesa
stretch|protáhnout se|v|Slovesa
struggle|bojovat, zápasit|v|Slovesa
submit|předložit|v|Slovesa
suit|slušet, vyhovovat|v|Slovesa
surround|obklopit|v|Slovesa
suspect|podezírat|v|Slovesa
swear (swore)|přísahat, nadávat|v|Slovesa
tend|mít sklon|v|Slovesa
threaten|vyhrožovat|v|Slovesa
tolerate|tolerovat|v|Slovesa
transform|přeměnit|v|Slovesa
undergo|podstoupit|v|Slovesa
unite|sjednotit|v|Slovesa
urge|naléhat|v|Slovesa
vary|lišit se|v|Slovesa
whisper|šeptat|v|Slovesa
withdraw|stáhnout, vybrat (peníze)|v|Slovesa
bring up|vychovat, nadhodit|v|Frázová slovesa
carry on|pokračovat|v|Frázová slovesa
come up with|přijít s (nápadem)|v|Frázová slovesa
cut down on|omezit|v|Frázová slovesa
end up|skončit (někde)|v|Frázová slovesa
fall out|pohádat se|v|Frázová slovesa
figure out|přijít na to|v|Frázová slovesa
get over|překonat, vzpamatovat se|v|Frázová slovesa
give in|vzdát se, povolit|v|Frázová slovesa
hold on|počkat, vydržet|v|Frázová slovesa
look into|prošetřit|v|Frázová slovesa
look up to|vzhlížet k|v|Frázová slovesa
make up|vymyslet, usmířit se|v|Frázová slovesa
point out|upozornit|v|Frázová slovesa
put off|odložit|v|Frázová slovesa
put up with|snášet|v|Frázová slovesa
run into|narazit na|v|Frázová slovesa
show off|předvádět se|v|Frázová slovesa
take after|podobat se (rodiči)|v|Frázová slovesa
take over|převzít|v|Frázová slovesa
turn down|odmítnout|v|Frázová slovesa
turn out|ukázat se (jako)|v|Frázová slovesa
work out|cvičit, vyřešit|v|Frázová slovesa
break down|porouchat se|v|Frázová slovesa
break up|rozejít se|v|Frázová slovesa
abuse of power|zneužití moci|n|Společnost
achievement|úspěch, výkon|n|Obecné
advantage|výhoda|n|Obecné
disadvantage|nevýhoda|n|Obecné
agreement|dohoda|n|Obecné
aim|cíl|n|Obecné
alternative|alternativa|n|Obecné
analysis|analýza|n|Obecné
anxiety|úzkost|n|Pocity
appearance|vzhled|n|Obecné
approval|souhlas|n|Obecné
argument|hádka, argument|n|Obecné
aspect|hledisko|n|Obecné
assumption|předpoklad|n|Obecné
atmosphere|atmosféra|n|Obecné
attitude|postoj|n|Obecné
authority|úřad, autorita|n|Společnost
awareness|povědomí|n|Obecné
background|pozadí, původ|n|Obecné
balance|rovnováha|n|Obecné
behaviour|chování|n|Obecné
belief|víra, přesvědčení|n|Obecné
benefit|užitek, výhoda|n|Obecné
burden|břemeno|n|Obecné
campaign|kampaň|n|Společnost
capacity|kapacita|n|Obecné
cause|příčina|n|Obecné
characteristic|rys, vlastnost|n|Obecné
circumstance|okolnost|n|Obecné
professional network|profesní síť kontaktů|n|Práce
commitment|závazek|n|Obecné
comparison|srovnání|n|Obecné
complaint|stížnost|n|Obecné
concept|pojem, koncept|n|Obecné
concern|obava|n|Obecné
conclusion|závěr|n|Obecné
conflict|konflikt|n|Obecné
consequence|následek|n|Obecné
contrast|kontrast|n|Obecné
contribution|příspěvek|n|Obecné
crisis|krize|n|Společnost
criticism|kritika|n|Obecné
debate|debata|n|Společnost
democracy|demokracie|n|Společnost
description|popis|n|Obecné
development|vývoj|n|Obecné
dignity|důstojnost|n|Obecné
disaster|katastrofa|n|Společnost
discipline|disciplína|n|Obecné
discovery|objev|n|Obecné
discrimination|diskriminace|n|Společnost
disease|nemoc|n|Zdraví
economy|ekonomika|n|Společnost
effect|účinek|n|Obecné
efficiency|účinnost|n|Obecné
element|prvek|n|Obecné
emphasis|důraz|n|Obecné
entertainment|zábava|n|Kultura
environmental protection|ochrana životního prostředí|n|Příroda
evolution|vývoj, evoluce|n|Obecné
exception|výjimka|n|Obecné
existence|existence|n|Obecné
expectation|očekávání|n|Obecné
expense|výdaj|n|Práce
explanation|vysvětlení|n|Obecné
extent|rozsah|n|Obecné
failure|neúspěch|n|Obecné
feature|rys, funkce|n|Obecné
finding|zjištění|n|Obecné
foundation|základ, nadace|n|Obecné
framework|rámec|n|Obecné
function|funkce|n|Obecné
generation|generace|n|Společnost
globalisation|globalizace|n|Společnost
goal|cíl, gól|n|Obecné
growth|růst|n|Obecné
guilt|vina|n|Pocity
harm|škoda, újma|n|Obecné
heritage|dědictví|n|Kultura
identity|identita|n|Společnost
impact|dopad|n|Obecné
impression|dojem|n|Obecné
improvement|zlepšení|n|Obecné
independence|nezávislost|n|Společnost
inequality|nerovnost|n|Společnost
inflation|inflace|n|Společnost
initiative|iniciativa|n|Obecné
innovation|inovace|n|Technologie
insight|vhled|n|Obecné
inspiration|inspirace|n|Kultura
institution|instituce|n|Společnost
intention|úmysl|n|Obecné
interaction|interakce|n|Obecné
investment|investice|n|Práce
issue|problém, otázka|n|Obecné
life journey|životní cesta|n|Život
justice|spravedlnost|n|Společnost
labour|práce (manuální)|n|Práce
landscape|krajina|n|Příroda
leadership|vedení|n|Práce
lifestyle|životní styl|n|Život
limit|hranice, limit|n|Obecné
loyalty|věrnost|n|Povaha
majority|většina|n|Společnost
minority|menšina|n|Společnost
mechanism|mechanismus|n|Technologie
misery|bída, utrpení|n|Život
motivation|motivace|n|Obecné
movement|hnutí, pohyb|n|Společnost
myth|mýtus|n|Kultura
necessity|nutnost|n|Obecné
neighbourhood watch|sousedská hlídka|n|Společnost
obligation|povinnost|n|Obecné
obstacle|překážka|n|Obecné
occasion|příležitost (událost)|n|Obecné
outcome|výsledek|n|Obecné
pattern|vzor|n|Obecné
perception|vnímání|n|Obecné
perspective|perspektiva|n|Obecné
phenomenon|jev|n|Obecné
philosophy|filozofie|n|Kultura
policy|politika, zásady|n|Společnost
possibility|možnost|n|Obecné
potential|potenciál|n|Obecné
power|moc, energie|n|Společnost
pressure|tlak|n|Obecné
principle|zásada|n|Obecné
priority|priorita|n|Obecné
privacy|soukromí|n|Společnost
procedure|postup|n|Obecné
process|proces|n|Obecné
proof|důkaz|n|Obecné
property|majetek, vlastnost|n|Obecné
proportion|poměr|n|Obecné
proposal|návrh|n|Obecné
prospect|vyhlídka|n|Obecné
protest|protest|n|Společnost
psychology|psychologie|n|Vzdělávání
range|rozsah, řada|n|Obecné
reality|skutečnost|n|Obecné
recognition|uznání|n|Obecné
recovery|zotavení|n|Zdraví
reform|reforma|n|Společnost
relief|úleva|n|Pocity
reputation|pověst|n|Obecné
resource|zdroj|n|Obecné
responsibility|odpovědnost|n|Obecné
revolution|revoluce|n|Společnost
reward|odměna|n|Obecné
risk|riziko|n|Obecné
role|role|n|Obecné
sacrifice|oběť|n|Obecné
safety|bezpečnost|n|Obecné
scale|měřítko, stupnice|n|Obecné
security|bezpečnost, jistota|n|Společnost
sense|smysl|n|Obecné
sequence|sled, pořadí|n|Obecné
shortage|nedostatek|n|Obecné
significance|význam|n|Obecné
source|zdroj|n|Obecné
status|postavení|n|Společnost
strategy|strategie|n|Obecné
strength|síla|n|Obecné
structure|struktura|n|Obecné
substance|látka|n|Obecné
suggestion|návrh|n|Obecné
survey|průzkum|n|Vzdělávání
sympathy|soucit|n|Pocity
target|cíl, terč|n|Obecné
tendency|sklon|n|Obecné
tension|napětí|n|Obecné
threat|hrozba|n|Obecné
tolerance|tolerance|n|Společnost
trade|obchod|n|Práce
trend|trend|n|Obecné
trial|soudní proces, zkouška|n|Společnost
victim|oběť (osoba)|n|Společnost
virtue|ctnost|n|Povaha
vision|vize, zrak|n|Obecné
wealth|bohatství|n|Společnost
welfare|blaho, sociální péče|n|Společnost
wisdom|moudrost|n|Povaha
absolute|absolutní|a|Přídavná jména
abstract|abstraktní|a|Přídavná jména
academic|akademický|a|Přídavná jména
acceptable|přijatelný|a|Přídavná jména
adequate|přiměřený|a|Přídavná jména
aggressive|agresivní|a|Přídavná jména
alive|živý|a|Přídavná jména
anxious|úzkostný|a|Přídavná jména
apparent|zjevný|a|Přídavná jména
appropriate|vhodný|a|Přídavná jména
artificial|umělý|a|Přídavná jména
ashamed|zahanbený|a|Pocity
aware|vědomý (si)|a|Přídavná jména
bitter|hořký|a|Přídavná jména
bold|odvážný, tučný|a|Přídavná jména
brilliant|skvělý|a|Přídavná jména
capable|schopný|a|Přídavná jména
cautious|opatrný|a|Povaha
challenging|náročný|a|Přídavná jména
complex|složitý|a|Přídavná jména
considerable|značný|a|Přídavná jména
consistent|důsledný|a|Přídavná jména
constant|stálý|a|Přídavná jména
controversial|kontroverzní|a|Přídavná jména
convenient|pohodlný, vhodný|a|Přídavná jména
critical|kritický|a|Přídavná jména
crucial|zásadní|a|Přídavná jména
cruel|krutý|a|Povaha
cultural|kulturní|a|Přídavná jména
decent|slušný|a|Přídavná jména
deliberate|úmyslný|a|Přídavná jména
desperate|zoufalý|a|Pocity
detailed|podrobný|a|Přídavná jména
determined|odhodlaný|a|Povaha
distant|vzdálený|a|Přídavná jména
diverse|rozmanitý|a|Přídavná jména
domestic|domácí|a|Přídavná jména
dramatic|dramatický|a|Přídavná jména
eager|dychtivý|a|Pocity
economic|ekonomický|a|Přídavná jména
effective|účinný|a|Přídavná jména
efficient|účinný, efektivní|a|Přídavná jména
elderly|starší (člověk)|a|Přídavná jména
emotional|emotivní|a|Přídavná jména
enthusiastic|nadšený|a|Pocity
essential|nezbytný|a|Přídavná jména
eventual|konečný|a|Přídavná jména
evident|zřejmý|a|Přídavná jména
exhausted|vyčerpaný|a|Pocity
extraordinary|mimořádný|a|Přídavná jména
extreme|krajní|a|Přídavná jména
familiar|známý, povědomý|a|Přídavná jména
fascinating|fascinující|a|Přídavná jména
fierce|zuřivý|a|Přídavná jména
flexible|pružný|a|Přídavná jména
fragile|křehký|a|Přídavná jména
frequent|častý|a|Přídavná jména
fundamental|zásadní|a|Přídavná jména
genuine|pravý, upřímný|a|Přídavná jména
gradual|postupný|a|Přídavná jména
guilty|vinný|a|Pocity
harmful|škodlivý|a|Přídavná jména
harsh|drsný|a|Přídavná jména
hostile|nepřátelský|a|Přídavná jména
humble|skromný|a|Povaha
identical|totožný|a|Přídavná jména
immense|nesmírný|a|Přídavná jména
inevitable|nevyhnutelný|a|Přídavná jména
initial|počáteční|a|Přídavná jména
innocent|nevinný|a|Přídavná jména
intense|intenzivní|a|Přídavná jména
keen|nadšený, horlivý|a|Pocity
legal|právní, legální|a|Přídavná jména
lead (metal)|olovo|n|Přídavná jména
logical|logický|a|Přídavná jména
loyal|věrný|a|Povaha
mature|vyspělý|a|Povaha
mental|duševní|a|Přídavná jména
mere|pouhý|a|Přídavná jména
minor|menší, vedlejší|a|Přídavná jména
moderate|mírný|a|Přídavná jména
modest|skromný|a|Povaha
moral|morální|a|Přídavná jména
mysterious|tajemný|a|Přídavná jména
narrow-minded|úzkoprsý|a|Povaha
neutral|neutrální|a|Přídavná jména
numerous|četný|a|Přídavná jména
objective|objektivní|a|Přídavná jména
obsessed|posedlý|a|Pocity
outstanding|vynikající|a|Přídavná jména
overwhelming|ohromující|a|Přídavná jména
painful|bolestivý|a|Přídavná jména
permanent|trvalý|a|Přídavná jména
persistent|vytrvalý|a|Povaha
pleasant surprise|příjemné překvapení|n|Obecné
precise|přesný|a|Přídavná jména
pregnant|těhotná|a|Přídavná jména
primary|primární|a|Přídavná jména
productive|produktivní|a|Přídavná jména
profound|hluboký|a|Přídavná jména
promising|slibný|a|Přídavná jména
radical|radikální|a|Přídavná jména
rational|racionální|a|Přídavná jména
relevant|relevantní|a|Přídavná jména
reluctant|neochotný|a|Pocity
remarkable|pozoruhodný|a|Přídavná jména
remote|odlehlý, dálkový|a|Přídavná jména
responsible|odpovědný|a|Povaha
rough|hrubý, drsný|a|Přídavná jména
`,
  C1: `
accountability|odpovědnost, skládání účtů|n|Společnost
adversity|nepřízeň osudu|n|Pocity
advocacy|obhajoba, prosazování|n|Společnost
affluence|blahobyt|n|Ekonomika
allegation|obvinění, tvrzení|n|Právo
allocation|přidělení, rozdělení|n|Ekonomika
ambiguity|dvojznačnost|n|Komunikace
amendment|dodatek, pozměňovací návrh|n|Právo
anecdote|historka, anekdota|n|Komunikace
apprehension|obava|n|Pocity
aptitude|nadání, schopnost|n|Vzdělání
assertion|tvrzení|n|Komunikace
asset|aktivum, přínos|n|Ekonomika
autonomy|autonomie|n|Společnost
backlash|odpor, prudká reakce|n|Společnost
bargain|výhodná koupě; dohoda|n|Ekonomika
benchmark|měřítko, srovnávací hodnota|n|Práce
bias|zaujatost|n|Argumentace
blueprint|plán, návrh|n|Organizace
breakthrough|průlom|n|Věda
candour|upřímnost, otevřenost|n|Osobnost
casualty|oběť (nehody), raněný|n|Společnost
caveat|výhrada, upozornění|n|Argumentace
censorship|cenzura|n|Společnost
clarity|jasnost|n|Komunikace
clause|klauzule, věta|n|Právo
coherence|soudržnost, souvislost|n|Argumentace
coincidence|náhoda|n|Obecné
collaboration|spolupráce|n|Práce
compassion|soucit|n|Pocity
compensation|odškodnění, náhrada|n|Právo
compliance|dodržování (předpisů)|n|Právo
complacency|samolibost, uspokojení|n|Osobnost
composure|klid, vyrovnanost|n|Osobnost
compromise|kompromis|n|Komunikace
concession|ústupek|n|Komunikace
conformity|přizpůsobení se normě|n|Společnost
consensus|shoda, konsenzus|n|Komunikace
constraint|omezení|n|Organizace
contempt|pohrdání|n|Pocity
contention|spor; tvrzení|n|Argumentace
contingency|nepředvídaná událost|n|Organizace
controversy|kontroverze, spor|n|Společnost
conviction|přesvědčení; odsouzení|n|Právo
correlation|korelace, souvislost|n|Věda
credibility|důvěryhodnost|n|Komunikace
curiosity|zvědavost|n|Osobnost
deficiency|nedostatek|n|Zdraví
deficit|schodek, deficit|n|Ekonomika
deliberation|uvažování, porada|n|Organizace
depletion|vyčerpání (zdrojů)|n|Životní prostředí
deterioration|zhoršení|n|Obecné
deterrent|odstrašující prostředek|n|Společnost
dilemma|dilema|n|Obecné
diligence|pečlivost, píle|n|Osobnost
discrepancy|nesrovnalost|n|Věda
disposition|povaha, sklon|n|Osobnost
dissent|nesouhlas|n|Společnost
downturn|pokles (ekonomiky)|n|Ekonomika
drawback|nevýhoda|n|Argumentace
eloquence|výřečnost|n|Komunikace
empathy|empatie|n|Pocity
encounter|setkání|n|Obecné
endeavour|úsilí, snaha|n|Obecné
endorsement|podpora, schválení|n|Společnost
enforcement|vymáhání (práva)|n|Právo
enterprise|podnik; podnikavost|n|Ekonomika
entitlement|nárok|n|Právo
erosion|eroze, oslabování|n|Životní prostředí
ethics|etika|n|Hodnoty
exemption|výjimka, osvobození|n|Právo
expenditure|výdaje|n|Ekonomika
expertise|odbornost|n|Práce
exploitation|vykořisťování, využívání|n|Společnost
fallacy|mylná představa, klam|n|Argumentace
feasibility|proveditelnost|n|Organizace
fluctuation|kolísání|n|Ekonomika
foresight|prozíravost|n|Osobnost
fortitude|statečnost, odolnost|n|Osobnost
friction|tření; neshody|n|Komunikace
grievance|stížnost, křivda|n|Práce
guidance|vedení, rady|n|Vzdělání
hardship|strádání, nouze|n|Společnost
hindrance|překážka|n|Obecné
hostility|nepřátelství|n|Pocity
hypocrisy|pokrytectví|n|Hodnoty
implication|důsledek; náznak|n|Argumentace
incentive|pobídka, motivace|n|Ekonomika
inclination|sklon|n|Osobnost
incompetence|neschopnost|n|Práce
inconsistency|nesoulad|n|Argumentace
indifference|lhostejnost|n|Pocity
infringement|porušení (práva)|n|Právo
ingenuity|důmysl, vynalézavost|n|Osobnost
inheritance|dědictví|n|Právo
injustice|nespravedlnost|n|Hodnoty
integrity|integrita, bezúhonnost|n|Hodnoty
intervention|zásah|n|Politika
intimidation|zastrašování|n|Společnost
intuition|intuice|n|Osobnost
irony|ironie|n|Komunikace
landmark|orientační bod; mezník|n|Obecné
lawsuit|soudní spor, žaloba|n|Právo
legacy|odkaz, dědictví|n|Kultura
legislation|legislativa|n|Právo
liability|odpovědnost (právní); závazek|n|Právo
likelihood|pravděpodobnost|n|Věda
livelihood|živobytí|n|Ekonomika
loophole|klička (v zákoně), mezera|n|Právo
mandate|mandát|n|Politika
merit|zásluha|n|Hodnoty
milestone|milník|n|Organizace
misconception|mylná představa|n|Argumentace
momentum|hybnost, dynamika|n|Obecné
morale|morálka (týmu), nálada|n|Práce
nuance|odstín, nuance|n|Komunikace
nuisance|otrava, obtíž|n|Obecné
oversight|přehlédnutí; dohled|n|Organizace
paradox|paradox|n|Argumentace
peer|vrstevník, kolega|n|Společnost
penalty|trest, pokuta|n|Právo
perseverance|vytrvalost|n|Osobnost
pitfall|úskalí|n|Obecné
plight|neutěšená situace|n|Společnost
precedent|precedens|n|Právo
predicament|nesnáz|n|Obecné
prejudice|předsudek|n|Společnost
premise|předpoklad, premisa|n|Argumentace
prerequisite|předpoklad, podmínka|n|Vzdělání
proficiency|odbornost, zběhlost|n|Vzdělání
prosperity|prosperita|n|Ekonomika
provision|ustanovení; zajištění|n|Právo
rationale|zdůvodnění|n|Argumentace
reconciliation|smíření|n|Společnost
redundancy|propuštění (nadbytečnost)|n|Práce
referendum|referendum|n|Politika
refuge|útočiště|n|Společnost
regime|režim|n|Politika
reluctance|neochota|n|Pocity
remedy|náprava, lék|n|Zdraví
remorse|výčitky svědomí|n|Pocity
remuneration|odměna|n|Práce
repercussion|dopad, ozvěna|n|Argumentace
resentment|zášť, nevole|n|Pocity
resilience|odolnost|n|Osobnost
resolution|rozhodnutí, usnesení; rozlišení|n|Organizace
restraint|zdrženlivost, omezení|n|Osobnost
retaliation|odveta|n|Politika
revenue|příjmy, tržby|n|Ekonomika
rhetoric|rétorika|n|Komunikace
safeguard|pojistka, ochrana|n|Organizace
sanction|sankce|n|Politika
scrutiny|důkladné zkoumání|n|Věda
setback|nezdar, komplikace|n|Obecné
shortcoming|nedostatek, vada|n|Obecné
scepticism|skepse|n|Argumentace
solidarity|solidarita|n|Společnost
stagnation|stagnace|n|Ekonomika
stakeholder|zainteresovaná strana|n|Organizace
stigma|stigma|n|Společnost
strain|napětí, zátěž|n|Zdraví
subsidy|dotace|n|Ekonomika
surveillance|sledování, dohled|n|Společnost
sustainability|udržitelnost|n|Životní prostředí
threshold|práh|n|Obecné
transparency|transparentnost|n|Společnost
turmoil|zmatek, nepokoj|n|Společnost
turnover|obrat; fluktuace|n|Ekonomika
unrest|nepokoje|n|Politika
upheaval|převrat, otřes|n|Společnost
validity|platnost|n|Věda
venture|podnik, riskantní akce|n|Ekonomika
verdict|verdikt|n|Právo
viability|životaschopnost|n|Organizace
vulnerability|zranitelnost|n|Osobnost
whereabouts|místo pobytu|n|Obecné
yield|výnos, úroda|n|Ekonomika
zeal|horlivost|n|Osobnost
abolish|zrušit|v|Politika
accommodate|ubytovat; vyhovět|v|Obecné
accumulate|hromadit|v|Obecné
adhere to|dodržovat, držet se|v|Organizace
advocate|obhajovat, prosazovat|v|Společnost
aggravate|zhoršit|v|Obecné
alleviate|zmírnit|v|Zdraví
allocate|přidělit|v|Organizace
amend|pozměnit|v|Právo
amplify|zesílit|v|Obecné
articulate|formulovat, vyjádřit|v|Komunikace
ascertain|zjistit|v|Věda
aspire|toužit, usilovat|v|Osobnost
assert|tvrdit, prosadit|v|Komunikace
attain|dosáhnout|v|Obecné
attribute|připisovat|v|Argumentace
augment|rozšířit, zvětšit|v|Obecné
bolster|posílit|v|Obecné
circumvent|obejít|v|Právo
clamp down on|zakročit proti|v|Politika
coerce|donutit|v|Společnost
coincide|shodovat se, časově se krýt|v|Obecné
commemorate|připomínat (výročí)|v|Kultura
compile|sestavit|v|Práce
comply|vyhovět, dodržet|v|Právo
comprise|zahrnovat, skládat se z|v|Obecné
concede|připustit, uznat|v|Komunikace
condemn|odsoudit|v|Hodnoty
condone|tolerovat, schvalovat|v|Hodnoty
constitute|tvořit, představovat|v|Obecné
contemplate|zvažovat|v|Obecné
contend|tvrdit; zápasit|v|Argumentace
convey|sdělit, předat|v|Komunikace
corroborate|potvrdit|v|Věda
counteract|působit proti|v|Obecné
curb|omezit|v|Politika
curtail|omezit, zkrátit|v|Organizace
deem|považovat|v|Argumentace
deflect|odrazit, odvrátit|v|Komunikace
delegate|delegovat|v|Práce
denounce|odsoudit, udat|v|Politika
deplete|vyčerpat|v|Životní prostředí
deprive|připravit (o něco)|v|Společnost
derive|odvodit, získat|v|Věda
deteriorate|zhoršovat se|v|Obecné
deter|odradit|v|Společnost
devise|vymyslet|v|Organizace
diminish|zmenšit, snížit|v|Obecné
discern|rozeznat|v|Obecné
disclose|zveřejnit, odhalit|v|Komunikace
discredit|zdiskreditovat|v|Komunikace
disperse|rozptýlit|v|Obecné
disrupt|narušit|v|Obecné
dissuade|odradit, rozmluvit|v|Komunikace
divert|odklonit|v|Obecné
dwell on|zabývat se, rozebírat|v|Pocity
elicit|vyvolat, získat (odpověď)|v|Komunikace
embark on|pustit se do|v|Obecné
embrace|přijmout; obejmout|v|Obecné
endorse|podpořit, schválit|v|Společnost
endure|snášet, vydržet|v|Pocity
enhance|zlepšit, zvýšit|v|Obecné
entail|obnášet|v|Obecné
envisage|předpokládat, představit si|v|Organizace
eradicate|vymýtit|v|Zdraví
escalate|eskalovat|v|Politika
evoke|vyvolat (vzpomínku)|v|Kultura
exacerbate|zhoršit|v|Obecné
exaggerate|přehánět|v|Komunikace
exempt|osvobodit (od povinnosti)|v|Právo
exert|vyvíjet (tlak, vliv)|v|Obecné
exploit|zneužít, využít|v|Společnost
facilitate|usnadnit|v|Organizace
fluctuate|kolísat|v|Ekonomika
forfeit|ztratit, propadnout|v|Právo
formulate|formulovat|v|Komunikace
foster|podporovat; pěstovat|v|Společnost
frustrate|zmařit; frustrovat|v|Pocity
hamper|brzdit, překážet|v|Obecné
harness|využít (energii)|v|Životní prostředí
hinder|bránit, překážet|v|Obecné
impair|zhoršit, oslabit|v|Zdraví
impede|bránit, zdržovat|v|Obecné
implement|zavést, provést|v|Organizace
incur|utrpět, způsobit si (náklady)|v|Ekonomika
induce|vyvolat, přimět|v|Obecné
infer|vyvodit|v|Argumentace
infringe|porušit|v|Právo
instigate|podnítit|v|Společnost
intervene|zasáhnout|v|Politika
jeopardise|ohrozit|v|Obecné
lament|naříkat, litovat|v|Pocity
legitimise|legitimizovat|v|Politika
linger|přetrvávat, otálet|v|Obecné
mitigate|zmírnit|v|Obecné
mobilise|mobilizovat|v|Politika
necessitate|vyžadovat|v|Obecné
nurture|pečovat, rozvíjet|v|Vzdělání
obscure|zastřít|v|Obecné
offset|vyrovnat, kompenzovat|v|Ekonomika
outweigh|převážit|v|Argumentace
overhaul|přepracovat, generálně opravit|v|Organizace
overlook|přehlédnout|v|Obecné
override|přehlasovat, mít přednost|v|Organizace
overturn|zvrátit|v|Právo
perpetuate|udržovat, zvěčňovat|v|Společnost
persevere|vytrvat|v|Osobnost
pertain to|týkat se|v|Obecné
pinpoint|přesně určit|v|Věda
plead|prosit; prohlásit se (vinným)|v|Právo
ponder|přemítat|v|Obecné
precede|předcházet|v|Obecné
preclude|vyloučit, znemožnit|v|Obecné
prevail|převládnout, zvítězit|v|Obecné
procure|opatřit, zajistit|v|Ekonomika
prohibit|zakázat|v|Právo
proliferate|množit se|v|Obecné
prompt|podnítit|v|Obecné
reconcile|smířit, sladit|v|Společnost
rectify|napravit|v|Obecné
refrain from|zdržet se|v|Obecné
refute|vyvrátit|v|Argumentace
reinforce|posílit|v|Obecné
relinquish|vzdát se|v|Obecné
reprimand|pokárat|v|Práce
resent|nelibě nést|v|Pocity
retain|udržet, ponechat si|v|Obecné
retrieve|získat zpět|v|Obecné
revoke|zrušit, odvolat|v|Právo
scrutinise|důkladně zkoumat|v|Věda
shun|vyhýbat se|v|Společnost
soar|prudce stoupnout|v|Ekonomika
speculate|spekulovat|v|Argumentace
stipulate|stanovit|v|Právo
streamline|zefektivnit|v|Organizace
substantiate|doložit|v|Argumentace
succumb|podlehnout|v|Pocity
supersede|nahradit|v|Obecné
sustain|udržet; utrpět|v|Obecné
tackle|řešit, utkat se s|v|Obecné
thrive|prosperovat, dařit se|v|Obecné
undermine|podkopat|v|Obecné
underpin|podpírat, být základem|v|Argumentace
underscore|zdůraznit|v|Komunikace
uphold|potvrdit, zachovat|v|Právo
validate|potvrdit, ověřit|v|Věda
waive|upustit od, prominout|v|Právo
wane|slábnout|v|Obecné
withstand|odolat|v|Obecné
yield to|ustoupit, podlehnout|v|Obecné
abrupt|náhlý, příkrý|a|Hodnocení
adamant|neústupný|a|Osobnost
adept|zběhlý|a|Osobnost
adverse|nepříznivý|a|Hodnocení
affluent|zámožný|a|Ekonomika
ambivalent|rozpolcený|a|Pocity
amiable|přívětivý|a|Osobnost
apprehensive|znepokojený|a|Pocity
arbitrary|libovolný, svévolný|a|Hodnocení
astute|bystrý, prozíravý|a|Osobnost
authentic|autentický|a|Hodnocení
benevolent|laskavý, dobrotivý|a|Osobnost
blatant|očividný, nestoudný|a|Hodnocení
candid|upřímný|a|Osobnost
coherent|souvislý, srozumitelný|a|Komunikace
commendable|chvályhodný|a|Hodnocení
compelling|přesvědčivý, poutavý|a|Hodnocení
comprehensive|komplexní, úplný|a|Hodnocení
conducive|příznivý (k)|a|Hodnocení
conscientious|svědomitý|a|Osobnost
conspicuous|nápadný|a|Hodnocení
contentious|sporný|a|Hodnocení
credible|věrohodný|a|Hodnocení
cumbersome|těžkopádný|a|Hodnocení
daunting|odstrašující, skličující|a|Pocity
detrimental|škodlivý|a|Hodnocení
diligent|pilný|a|Osobnost
discreet|diskrétní|a|Osobnost
dubious|pochybný|a|Hodnocení
elusive|nepolapitelný|a|Hodnocení
eminent|význačný|a|Hodnocení
empirical|empirický|a|Věda
exemplary|příkladný|a|Hodnocení
exhaustive|vyčerpávající, úplný|a|Hodnocení
explicit|výslovný|a|Komunikace
far-fetched|přitažený za vlasy|a|Hodnocení
feasible|proveditelný|a|Hodnocení
fervent|vášnivý, horlivý|a|Pocity
futile|marný|a|Hodnocení
gullible|důvěřivý, naivní|a|Osobnost
hazardous|nebezpečný|a|Hodnocení
imminent|bezprostřední|a|Hodnocení
impartial|nestranný|a|Hodnoty
impeccable|bezvadný|a|Hodnocení
implicit|implicitní, nevyslovený|a|Komunikace
inadvertent|neúmyslný|a|Hodnocení
incessant|neustálý|a|Hodnocení
indispensable|nepostradatelný|a|Hodnocení
inherent|vrozený, neodmyslitelný|a|Hodnocení
innate|vrozený|a|Osobnost
insightful|pronikavý, bystrý|a|Hodnocení
intricate|spletitý|a|Hodnocení
intrinsic|vnitřní, podstatný|a|Hodnocení
judicious|uvážlivý|a|Osobnost
lenient|shovívavý|a|Osobnost
lucrative|výnosný|a|Ekonomika
meticulous|pečlivý, puntičkářský|a|Osobnost
mundane|všední|a|Hodnocení
negligent|nedbalý|a|Osobnost
notorious|nechvalně známý|a|Hodnocení
oblivious|nevšímavý|a|Osobnost
obsolete|zastaralý|a|Hodnocení
ominous|zlověstný|a|Hodnocení
pervasive|všudypřítomný|a|Hodnocení
plausible|věrohodný|a|Hodnocení
pragmatic|pragmatický|a|Osobnost
precarious|nejistý, vratký|a|Hodnocení
prevalent|rozšířený, převládající|a|Hodnocení
prolific|plodný|a|Kultura
prominent|prominentní, výrazný|a|Hodnocení
prudent|rozvážný|a|Osobnost
redundant|nadbytečný; propuštěný|a|Práce
resilient|odolný|a|Osobnost
robust|robustní, pevný|a|Hodnocení
scrupulous|svědomitý, úzkostlivý|a|Osobnost
seamless|plynulý, hladký|a|Hodnocení
spontaneous|spontánní|a|Osobnost
stringent|přísný|a|Hodnocení
subtle|jemný, nenápadný|a|Hodnocení
superficial|povrchní|a|Hodnocení
susceptible|náchylný|a|Zdraví
tangible|hmatatelný|a|Hodnocení
tedious|únavný, nudný|a|Hodnocení
tentative|předběžný, váhavý|a|Hodnocení
tenacious|houževnatý|a|Osobnost
transient|přechodný|a|Hodnocení
trivial|bezvýznamný|a|Hodnocení
unprecedented|bezprecedentní|a|Hodnocení
viable|životaschopný|a|Hodnocení
vigilant|ostražitý|a|Osobnost
volatile|nestálý, výbušný|a|Hodnocení
vulnerable|zranitelný|a|Osobnost
accordingly|podle toho, proto|a|Spojovací výrazy
admittedly|nutno přiznat|a|Spojovací výrazy
albeit|byť, i když|a|Spojovací výrazy
arguably|pravděpodobně, dalo by se tvrdit|a|Spojovací výrazy
conversely|naopak|a|Spojovací výrazy
consequently|v důsledku toho|a|Spojovací výrazy
furthermore|navíc|a|Spojovací výrazy
hence|proto, odtud|a|Spojovací výrazy
inevitably|nevyhnutelně|a|Spojovací výrazy
likewise|stejně tak|a|Spojovací výrazy
moreover|kromě toho|a|Spojovací výrazy
nevertheless|nicméně|a|Spojovací výrazy
nonetheless|přesto|a|Spojovací výrazy
notwithstanding|navzdory|a|Spojovací výrazy
presumably|pravděpodobně|a|Spojovací výrazy
seemingly|zdánlivě|a|Spojovací výrazy
thereby|tím|a|Spojovací výrazy
whereas|zatímco|a|Spojovací výrazy
whereby|čímž, podle něhož|a|Spojovací výrazy
in the wake of|v důsledku, po|a|Spojovací výrazy
on the grounds that|s odůvodněním, že|a|Spojovací výrazy
with regard to|pokud jde o|a|Spojovací výrazy
in light of|s ohledem na|a|Spojovací výrazy
by virtue of|díky, na základě|a|Spojovací výrazy
in accordance with|v souladu s|a|Spojovací výrazy
on behalf of|jménem (koho)|a|Spojovací výrazy
in the absence of|v nepřítomnosti, při absenci|a|Spojovací výrazy
for the sake of|kvůli, pro|a|Spojovací výrazy
at the expense of|na úkor|a|Spojovací výrazy
to the extent that|do té míry, že|a|Spojovací výrazy
bear in mind|mít na paměti|v|Ustálená spojení
come to terms with|smířit se s|v|Ustálená spojení
take into account|vzít v úvahu|v|Ustálená spojení
draw a conclusion|vyvodit závěr|v|Ustálená spojení
raise awareness|zvyšovat povědomí|v|Ustálená spojení
pose a threat|představovat hrozbu|v|Ustálená spojení
play it by ear|improvizovat|v|Ustálená spojení
cut corners|odbývat to, šetřit na nesprávném místě|v|Ustálená spojení
get the hang of|přijít na to, osvojit si|v|Ustálená spojení
keep a low profile|nevystrkovat se|v|Ustálená spojení
make ends meet|vyjít s penězi|v|Ustálená spojení
miss the point|nepochopit podstatu|v|Ustálená spojení
pull your weight|přiložit ruku k dílu|v|Ustálená spojení
take for granted|brát jako samozřejmost|v|Ustálená spojení
weigh up|zvážit|v|Ustálená spojení
iron out|vyžehlit (problémy)|v|Ustálená spojení
phase out|postupně zrušit|v|Ustálená spojení
rule out|vyloučit|v|Ustálená spojení
stem from|pramenit z|v|Ustálená spojení
brush up on|oprášit (znalosti)|v|Ustálená spojení
fall through|zkrachovat, nevyjít|v|Ustálená spojení
follow through|dotáhnout do konce|v|Ustálená spojení
gloss over|zamlčet, přejít|v|Ustálená spojení
step down|odstoupit|v|Ustálená spojení
the bottom line|podstata věci|n|Ustálená spojení
a double-edged sword|dvousečná zbraň|n|Ustálená spojení
the tip of the iceberg|špička ledovce|n|Ustálená spojení
a vicious circle|bludný kruh|n|Ustálená spojení
a grey area|šedá zóna|n|Ustálená spojení
a blessing in disguise|štěstí v neštěstí|n|Ustálená spojení
a wake-up call|varovný signál|n|Ustálená spojení
common ground|společná řeč, shoda|n|Ustálená spojení
the status quo|současný stav|n|Ustálená spojení
a catch-22|bezvýchodná situace|n|Ustálená spojení
hindsight|zpětný pohled|n|Ustálená spojení
the last straw|poslední kapka|n|Ustálená spojení
a red herring|falešná stopa|n|Ustálená spojení
a learning curve|křivka učení|n|Ustálená spojení
a turning point|bod obratu|n|Ustálená spojení
the benefit of the doubt|výhoda pochybnosti (důvěra navzdory pochybnostem)|n|Ustálená spojení
by and large|celkově vzato|a|Ustálená spojení
in the long run|z dlouhodobého hlediska|a|Ustálená spojení
on the verge of|na pokraji|a|Ustálená spojení
off the record|neoficiálně|a|Ustálená spojení
to a certain extent|do určité míry|a|Ustálená spojení
in retrospect|zpětně|a|Ustálená spojení
at stake|v sázce|a|Ustálená spojení
up to date|aktuální|a|Ustálená spojení
out of the blue|z čistého nebe|a|Ustálená spojení
under way|v běhu, probíhající|a|Ustálená spojení
`
};

// Ručně vybraná slova s ukázkovou větou (jdou v Trezoru první)
const CURATED_CORE_WORDS: Omit<VocabWord, 'id' | 'rank'>[] = [
  { de: 'I', cz: 'já', pos: 'noun', level: 'A1', category: 'Zájmena', exampleDe: 'I drink hot tea.', exampleCz: 'Piju (já) horký čaj.' },
  { de: 'be (am / is / are)', cz: 'být (jsem / je / jsou)', pos: 'verb', level: 'A1', category: 'Základní slovesa', exampleDe: 'My brother is very tall.', exampleCz: 'Můj bratr je velmi vysoký.' },
  { de: 'have (has)', cz: 'mít (má)', pos: 'verb', level: 'A1', category: 'Základní slovesa', exampleDe: 'My sister has a small flat.', exampleCz: 'Moje sestra má malý byt.' },
  { de: 'drink', cz: 'pít', pos: 'verb', level: 'A1', category: 'Jídlo a pití', exampleDe: 'My mum drinks black coffee.', exampleCz: 'Moje máma pije černou kávu.' },
  { de: 'like', cz: 'mít rád', pos: 'verb', level: 'A1', category: 'Základní slovesa', exampleDe: 'We like Italian food.', exampleCz: 'Máme (my) rádi italské jídlo.' },
  { de: 'live', cz: 'bydlet, žít', pos: 'verb', level: 'A1', category: 'Bydlení', exampleDe: 'He lives in London.', exampleCz: 'Bydlí (on) v Londýně.' },
  { de: 'speak', cz: 'mluvit', pos: 'verb', level: 'A1', category: 'Základní slovesa', exampleDe: 'She speaks English very well.', exampleCz: 'Mluví (ona) anglicky velmi dobře.' },
  { de: 'can', cz: 'umět, moci', pos: 'verb', level: 'A1', category: 'Základní slovesa', exampleDe: 'My sister can play the guitar.', exampleCz: 'Moje sestra umí hrát na kytaru.' },
  { de: 'tea', cz: 'čaj', pos: 'noun', level: 'A1', category: 'Jídlo a pití', exampleDe: 'I drink hot tea.', exampleCz: 'Piju (já) horký čaj.' },
  { de: 'bread', cz: 'chléb', pos: 'noun', level: 'A1', category: 'Jídlo a pití', exampleDe: 'We eat fresh bread.', exampleCz: 'Jíme (my) čerstvý chléb.' },
  { de: 'flat', cz: 'byt', pos: 'noun', level: 'A1', category: 'Bydlení', exampleDe: 'My sister has a small flat.', exampleCz: 'Moje sestra má malý byt.' },
  { de: 'garden', cz: 'zahrada', pos: 'noun', level: 'A1', category: 'Bydlení', exampleDe: 'There are three cats in the garden.', exampleCz: 'Na zahradě jsou tři kočky.' },
  { de: 'always', cz: 'vždy', pos: 'adj_prep', level: 'A1', category: 'Příslovce', exampleDe: 'I always drink coffee for breakfast.', exampleCz: 'Vždycky piju (já) kávu ke snídani.' },
  { de: 'never', cz: 'nikdy', pos: 'adj_prep', level: 'A1', category: 'Příslovce', exampleDe: 'I never eat meat.', exampleCz: 'Nikdy nejím (já) maso.' },
  { de: 'expensive', cz: 'drahý', pos: 'adj_prep', level: 'A1', category: 'Nákupy', exampleDe: 'The red bag is very expensive.', exampleCz: 'Ta červená taška je velmi drahá.' },
  { de: 'go (went)', cz: 'jít, jet (šel)', pos: 'verb', level: 'A2', category: 'Nepravidelná slovesa', exampleDe: 'Yesterday I went to the cinema.', exampleCz: 'Včera jsem (já) šel/šla do kina.' },
  { de: 'buy (bought)', cz: 'koupit (koupil)', pos: 'verb', level: 'A2', category: 'Nepravidelná slovesa', exampleDe: 'Last week she bought a new car.', exampleCz: 'Minulý týden koupila (ona) nové auto.' },
  { de: 'see (saw, seen)', cz: 'vidět (viděl)', pos: 'verb', level: 'A2', category: 'Nepravidelná slovesa', exampleDe: 'Did you see the new film?', exampleCz: 'Viděl(a) jsi (ty) ten nový film?' },
  { de: 'meet (met)', cz: 'potkat (potkal)', pos: 'verb', level: 'A2', category: 'Nepravidelná slovesa', exampleDe: 'A week ago I met an old friend.', exampleCz: 'Před týdnem jsem (já) potkal(a) starého kamaráda.' },
  { de: 'forget (forgot)', cz: 'zapomenout (zapomněl)', pos: 'verb', level: 'A2', category: 'Nepravidelná slovesa', exampleDe: "I won't forget it.", exampleCz: 'Nezapomenu (já) na to.' },
  { de: 'should', cz: 'měl by', pos: 'verb', level: 'A2', category: 'Způsobová slovesa', exampleDe: 'You should drink more water.', exampleCz: 'Měl(a) bys (ty) pít víc vody.' },
  { de: 'have to', cz: 'muset', pos: 'verb', level: 'A2', category: 'Způsobová slovesa', exampleDe: 'She has to work on Saturday.', exampleCz: 'Musí (ona) pracovat v sobotu.' },
  { de: 'weather', cz: 'počasí', pos: 'noun', level: 'A2', category: 'Počasí', exampleDe: 'The weather was terrible.', exampleCz: 'Počasí bylo hrozné.' },
  { de: 'holiday', cz: 'dovolená', pos: 'noun', level: 'A2', category: 'Cestování', exampleDe: 'Where did you go on holiday?', exampleCz: 'Kam jste (vy) jeli na dovolenou?' },
  { de: 'already', cz: 'už', pos: 'adj_prep', level: 'A2', category: 'Čas', exampleDe: 'She has already finished her homework.', exampleCz: 'Už dokončila (ona) úkol.' },
  { de: 'than', cz: 'než', pos: 'adj_prep', level: 'A2', category: 'Stupňování', exampleDe: 'London is bigger than Prague.', exampleCz: 'Londýn je větší než Praha.' }
];

// Příkladové věty ke slovíčkům: zdroj je kurzy/priklady/en-*.txt, vkládá je tools/priklady.py.
// <PRIKLADY>
const VOCAB_EXAMPLES_RAW = `
you|Are you hungry?|Máš hlad?
he|He works in a bank.|Pracuje (on) v bance.
she|She lives in Brno.|Bydlí (ona) v Brně.
it|It is very cold today.|Dnes je velká zima.
we|We go to school by bus.|Jezdíme do školy autobusem.
they|They have two children.|Mají (oni) dvě děti.
me|Can you help me?|Můžeš mi pomoct?
him|I see him every day.|Vidím ho každý den.
her|I call her every evening.|Volám jí každý večer.
us|Come with us!|Pojď s námi!
them|I like them very much.|Mám je moc rád.
my|My name is Jana.|Jmenuji se Jana.
your|Is this your bag?|Je to tvoje taška?
his|His car is red.|Jeho auto je červené.
our|Our house is small.|Náš dům je malý.
their|Their dog is very friendly.|Jejich pes je velmi přátelský.
this|This book is interesting.|Tahle kniha je zajímavá.
that|That house is very old.|Tamten dům je velmi starý.
these|These shoes are new.|Tyto boty jsou nové.
those|Those flowers are beautiful.|Tamty květiny jsou krásné.
what|What is your name?|Jak se jmenuješ?
who|Who is that man?|Kdo je ten muž?
where|Where do you live?|Kde bydlíš?
when|When does the film start?|Kdy začíná ten film?
why|Why are you sad?|Proč jsi smutný?
how|How are you?|Jak se máš?
how much|How much is this T-shirt?|Kolik stojí to tričko?
how many|How many brothers do you have?|Kolik máš bratrů?
which|Which colour do you like?|Kterou barvu máš rád?
do (does)|What do you do at the weekend?|Co děláš o víkendu?
go|I go to work by bike.|Jezdím do práce na kole.
come|Can you come to my party?|Můžeš přijít na můj večírek?
want|I want a cup of tea.|Chci šálek čaje.
love|I love my family.|Miluji svou rodinu.
need|I need a new phone.|Potřebuji nový telefon.
know|I don't know the answer.|Neznám odpověď.
think|I think it is a good idea.|Myslím, že je to dobrý nápad.
see|I can see the sea from my window.|Z okna vidím moře.
look|Look at this photo!|Podívej se na tuhle fotku!
watch|We watch TV in the evening.|Večer se díváme na televizi.
hear|Can you hear me?|Slyšíš mě?
listen|I listen to music every day.|Každý den poslouchám hudbu.
say|What did you say?|Co jsi říkal?
talk|We talk on the phone every Sunday.|Každou neděli si povídáme po telefonu.
tell|Tell me about your holiday.|Vyprávěj mi o své dovolené.
ask|Can I ask you a question?|Můžu se tě na něco zeptat?
answer|Please answer the question.|Odpověz prosím na otázku.
make|I make breakfast every morning.|Každé ráno dělám snídani.
get|I get a lot of emails.|Dostávám hodně e-mailů.
give|Give me the key, please.|Dej mi prosím klíč.
take|Take an umbrella, it is raining.|Vezmi si deštník, prší.
put|Put the book on the table.|Polož knihu na stůl.
bring|Can you bring me a glass of water?|Můžeš mi přinést sklenici vody?
eat|I eat an apple every day.|Každý den sním jablko.
cook|My dad cooks on Sundays.|Táta vaří v neděli.
buy|I want to buy a new jacket.|Chci si koupit novou bundu.
pay|Can I pay by card?|Můžu zaplatit kartou?
cost|How much does the ticket cost?|Kolik stojí lístek?
sell|They sell fresh bread here.|Prodávají tu čerstvý chleba.
work|I work in an office.|Pracuji v kanceláři.
study|My sister studies in Prague.|Moje sestra studuje v Praze.
learn|I learn English every day.|Každý den se učím anglicky.
teach|She teaches maths at a school.|Učí matematiku na škole.
read|I read a book in bed.|V posteli čtu knihu.
write|I write an email to my teacher.|Píšu e-mail učiteli.
open|Can you open the window?|Můžeš otevřít okno?
close|Please close the door.|Zavři prosím dveře.
start|The lesson starts at nine.|Lekce začíná v devět.
finish|I finish work at five.|Končím v práci v pět.
help|Can I help you?|Můžu vám pomoct?
play|The children play in the garden.|Děti si hrají na zahradě.
sing|She sings very well.|Zpívá (ona) velmi dobře.
dance|Do you like to dance?|Rád tancuješ?
swim|I swim in the lake in summer.|V létě plavu v jezeře.
run|I run in the park every morning.|Každé ráno běhám v parku.
walk|I walk to school.|Chodím do školy pěšky.
sleep|The baby sleeps a lot.|Miminko hodně spí.
wake up|I wake up at six o'clock.|Probouzím se v šest hodin.
get up|I get up early on Mondays.|V pondělí vstávám brzy.
wash|Wash your hands before dinner.|Před večeří si umyj ruce.
clean|I clean my room on Saturday.|V sobotu uklízím svůj pokoj.
sit|Sit down, please.|Posaďte se, prosím.
stand|Don't stand in the doorway.|Nestůj ve dveřích.
wait|Wait for me, please!|Počkej na mě, prosím!
stay|I stay at home today.|Dnes zůstávám doma.
leave|The train leaves at ten.|Vlak odjíždí v deset.
arrive|We arrive in London at noon.|Do Londýna přijedeme v poledne.
travel|I love to travel.|Moc rád cestuji.
drive|My mum drives to work.|Máma jezdí do práce autem.
fly|We fly to Spain in July.|V červenci letíme do Španělska.
visit|I visit my grandma every week.|Každý týden navštěvuji babičku.
meet|Let's meet at the café.|Sejdeme se v kavárně.
call|I call my mum every day.|Každý den volám mámě.
send|Send me a message.|Pošli mi zprávu.
understand|I don't understand this word.|Nerozumím tomuto slovu.
remember|Do you remember my name?|Pamatuješ si moje jméno?
forget|Don't forget your ticket!|Nezapomeň si lístek!
find|I can't find my keys.|Nemůžu najít klíče.
lose|I always lose my pen.|Pořád ztrácím propisku.
use|Can I use your phone?|Můžu použít tvůj telefon?
try|Try this cake, it's delicious!|Ochutnej ten koláč, je výborný!
wear|I wear jeans every day.|Každý den nosím džíny.
carry|Can you carry my bag?|Můžeš mi pomoct nést tašku?
show|Show me your photos!|Ukaž mi své fotky!
feel|I feel tired today.|Dnes se cítím unavený.
smile|She always smiles.|Vždycky se usmívá.
laugh|We laugh a lot together.|Spolu se hodně smějeme.
cry|The baby is crying.|Miminko pláče.
man|That man is my teacher.|Tamten muž je můj učitel.
woman|The woman in the red dress is my aunt.|Ta žena v červených šatech je moje teta.
child (children)|The children are at school.|Děti jsou ve škole.
boy|The boy plays football.|Ten chlapec hraje fotbal.
girl|The girl has long hair.|Ta dívka má dlouhé vlasy.
baby|The baby is two months old.|Miminku jsou dva měsíce.
people|There are many people in the park.|V parku je hodně lidí.
person|She is a very nice person.|Je to velmi milý člověk.
friend|Tom is my best friend.|Tom je můj nejlepší kamarád.
family|I have a big family.|Mám velkou rodinu.
mother|My mother is a doctor.|Moje matka je lékařka.
mum|My mum makes great pancakes.|Máma dělá skvělé palačinky.
father|My father works in a factory.|Můj otec pracuje v továrně.
dad|My dad likes football.|Táta má rád fotbal.
parents|My parents live in a village.|Moji rodiče bydlí na vesnici.
brother|My brother is twelve.|Mému bratrovi je dvanáct.
sister|My sister lives in London.|Moje sestra bydlí v Londýně.
son|Their son goes to school.|Jejich syn chodí do školy.
daughter|My daughter likes horses.|Moje dcera má ráda koně.
husband|Her husband is a teacher.|Její manžel je učitel.
wife|His wife works in a hospital.|Jeho manželka pracuje v nemocnici.
grandmother|My grandmother is eighty years old.|Mé babičce je osmdesát let.
grandma|Grandma makes the best cakes.|Babička peče nejlepší koláče.
grandfather|My grandfather reads the newspaper.|Můj dědeček čte noviny.
grandad|Grandad has a big garden.|Děda má velkou zahradu.
uncle|My uncle lives in Canada.|Můj strýc žije v Kanadě.
aunt|My aunt has three cats.|Moje teta má tři kočky.
cousin|My cousin is my best friend.|Můj bratranec je můj nejlepší kamarád.
name|What's your name?|Jak se jmenuješ?
age|Please write your name and age.|Napište prosím své jméno a věk.
birthday|When is your birthday?|Kdy máš narozeniny?
food|I love Italian food.|Miluji italské jídlo.
water|Can I have a glass of water?|Můžu dostat sklenici vody?
coffee|I drink coffee every morning.|Každé ráno piju kávu.
milk|Do you take milk in your tea?|Dáváš si do čaje mléko?
juice|I have orange juice for breakfast.|K snídani piju pomerančový džus.
beer|He drinks a beer after work.|Po práci si dá pivo.
wine|Would you like a glass of wine?|Dáte si sklenku vína?
butter|I need bread and butter.|Potřebuji chleba a máslo.
cheese|I like cheese sandwiches.|Mám rád sýrové sendviče.
egg|I eat an egg for breakfast.|K snídani jím vejce.
meat|She doesn't eat meat.|Nejí (ona) maso.
chicken|We have chicken and rice for dinner.|K večeři máme kuře s rýží.
fish|I eat fish on Fridays.|V pátek jím rybu.
rice|Rice is cheap and good.|Rýže je levná a dobrá.
pasta|The children love pasta.|Děti milují těstoviny.
soup|The soup is very hot.|Polévka je velmi horká.
salad|I'll have a green salad, please.|Dám si zelený salát, prosím.
sandwich|I eat a sandwich for lunch.|K obědu jím sendvič.
pizza|Let's order a pizza!|Objednejme si pizzu!
cake|Mum makes a cake for my birthday.|Máma peče dort k mým narozeninám.
sugar|I drink tea without sugar.|Piju čaj bez cukru.
salt|Can you pass me the salt?|Můžeš mi podat sůl?
fruit|Fruit is good for you.|Ovoce je zdravé.
apple|An apple a day is healthy.|Jablko denně je zdravé.
banana|Monkeys love bananas.|Opice milují banány.
orange|This orange is very sweet.|Tenhle pomeranč je velmi sladký.
lemon|I drink tea with lemon.|Piju čaj s citronem.
strawberry|Strawberries are red and sweet.|Jahody jsou červené a sladké.
vegetables|Eat more vegetables!|Jez víc zeleniny!
potato|We have potatoes with fish.|Máme brambory s rybou.
tomato|I put tomatoes in the salad.|Dávám do salátu rajčata.
carrot|Rabbits like carrots.|Králíci mají rádi mrkev.
onion|Cut the onion, please.|Nakrájej prosím cibuli.
chocolate|I love dark chocolate.|Miluji hořkou čokoládu.
ice cream|Let's have an ice cream!|Dáme si zmrzlinu!
breakfast|I have breakfast at seven.|Snídám v sedm.
lunch|What do you have for lunch?|Co máš k obědu?
dinner|Dinner is ready!|Večeře je hotová!
restaurant|We eat at a restaurant on Saturday.|V sobotu jíme v restauraci.
café|Let's meet at the café.|Sejdeme se v kavárně.
menu|Can I see the menu, please?|Můžu vidět jídelní lístek, prosím?
cup|Would you like a cup of tea?|Dáš si šálek čaje?
glass|A glass of milk, please.|Sklenici mléka, prosím.
plate|Put the plates on the table.|Dej talíře na stůl.
bottle|Can I have a bottle of water?|Můžu dostat láhev vody?
house|They live in a big house.|Bydlí ve velkém domě.
home|I am at home now.|Teď jsem doma.
room|My room is small but nice.|Můj pokoj je malý, ale hezký.
kitchen|Mum is in the kitchen.|Máma je v kuchyni.
bedroom|The bedroom is upstairs.|Ložnice je nahoře.
bathroom|Where is the bathroom?|Kde je koupelna?
living room|We watch TV in the living room.|V obýváku se díváme na televizi.
door|Somebody is at the door.|Někdo je u dveří.
window|Open the window, please.|Otevři prosím okno.
wall|There is a picture on the wall.|Na zdi visí obraz.
floor|The cat is sleeping on the floor.|Kočka spí na podlaze.
table|The keys are on the table.|Klíče jsou na stole.
chair|This chair is very comfortable.|Tahle židle je velmi pohodlná.
bed|I go to bed at ten.|Chodím spát v deset.
sofa|Dad is sleeping on the sofa.|Táta spí na pohovce.
lamp|Turn on the lamp, please.|Rozsviť prosím lampu.
fridge|The milk is in the fridge.|Mléko je v lednici.
key|I can't find my key.|Nemůžu najít klíč.
street|I live in a quiet street.|Bydlím v klidné ulici.
city|London is a big city.|Londýn je velké město.
town|I live in a small town.|Bydlím v malém městě.
village|My grandma lives in a village.|Babička bydlí na vesnici.
shop|The shop opens at eight.|Obchod otevírá v osm.
supermarket|I buy food at the supermarket.|Jídlo kupuji v supermarketu.
market|We buy vegetables at the market.|Zeleninu kupujeme na trhu.
bank|The bank is next to the post office.|Banka je vedle pošty.
hotel|Our hotel is near the beach.|Náš hotel je blízko pláže.
park|Let's go to the park.|Pojďme do parku.
school|My son goes to school by bus.|Můj syn jezdí do školy autobusem.
hospital|My sister works in a hospital.|Moje sestra pracuje v nemocnici.
station|The station is five minutes from here.|Nádraží je odsud pět minut.
airport|We take a taxi to the airport.|Na letiště jedeme taxíkem.
church|There is an old church in the village.|Ve vesnici je starý kostel.
museum|The museum is closed on Monday.|Muzeum je v pondělí zavřené.
cinema|Let's go to the cinema tonight.|Pojďme dnes večer do kina.
theatre|We go to the theatre once a month.|Do divadla chodíme jednou za měsíc.
library|I borrow books from the library.|Půjčuji si knihy v knihovně.
post office|Where is the post office?|Kde je pošta?
bakery|I buy bread at the bakery.|Chleba kupuji v pekárně.
car|My car is very old.|Moje auto je velmi staré.
bus|The bus is late again.|Autobus má zase zpoždění.
train|I go to Prague by train.|Do Prahy jezdím vlakem.
bike|I ride my bike to work.|Do práce jezdím na kole.
plane|The plane leaves at six.|Letadlo odlétá v šest.
taxi|Let's take a taxi.|Vezměme si taxi.
ticket|I need a ticket to Brno.|Potřebuji lístek do Brna.
map|Can you show me on the map?|Můžete mi to ukázat na mapě?
holiday|We are on holiday in Italy.|Jsme na dovolené v Itálii.
trip|We have a school trip tomorrow.|Zítra máme školní výlet.
job|I have a new job.|Mám novou práci.
office|My office is on the second floor.|Moje kancelář je ve druhém patře.
teacher|Our teacher is very nice.|Naše učitelka je velmi milá.
student|He is a student at the university.|Je studentem na univerzitě.
doctor|I need to see a doctor.|Musím k lékaři.
nurse|The nurse is very kind.|Ta zdravotní sestra je velmi laskavá.
class|There are twenty students in my class.|V mé třídě je dvacet studentů.
lesson|The English lesson starts at ten.|Hodina angličtiny začíná v deset.
homework|I do my homework after school.|Domácí úkoly dělám po škole.
book|I am reading a good book.|Čtu dobrou knihu.
pen|Can I borrow your pen?|Můžu si půjčit tvou propisku?
pencil|Write your name with a pencil.|Napiš své jméno tužkou.
paper|I need a piece of paper.|Potřebuji kousek papíru.
word|What does this word mean?|Co znamená to slovo?
question|I have a question.|Mám otázku.
an answer|I don't have an answer.|Nemám odpověď.
language|English is an international language.|Angličtina je mezinárodní jazyk.
English|I speak a little English.|Mluvím trochu anglicky.
computer|I work on the computer all day.|Celý den pracuji na počítači.
phone|My phone is in my bag.|Můj telefon je v tašce.
email|I'll send you an email.|Pošlu ti e-mail.
message|I have a message from Tom.|Mám zprávu od Toma.
internet|I read the news on the internet.|Zprávy čtu na internetu.
TV|There is a good film on TV tonight.|Dnes večer dávají v televizi dobrý film.
music|What music do you like?|Jakou hudbu máš rád?
song|This is my favourite song.|To je moje oblíbená písnička.
film|The film is very funny.|Ten film je velmi vtipný.
game|Let's play a game!|Pojďme si zahrát hru!
football|My brother plays football.|Můj bratr hraje fotbal.
tennis|We play tennis on Wednesdays.|Ve středu hrajeme tenis.
sport|What is your favourite sport?|Jaký je tvůj oblíbený sport?
party|Come to my birthday party!|Přijď na moji narozeninovou oslavu!
picture|The child is drawing a picture.|Dítě kreslí obrázek.
photo|Can you take a photo of us?|Můžete nás vyfotit?
guitar|My friend plays the guitar.|Můj kamarád hraje na kytaru.
piano|She plays the piano very well.|Hraje velmi dobře na klavír.
dog|Our dog is black and white.|Náš pes je černobílý.
cat|The cat is sleeping on my bed.|Kočka spí na mé posteli.
bird|A bird is singing in the tree.|Na stromě zpívá pták.
horse|My daughter rides a horse.|Moje dcera jezdí na koni.
cow|There are cows on the farm.|Na farmě jsou krávy.
mouse|The cat is looking at a mouse.|Kočka se dívá na myš.
animal|What is your favourite animal?|Jaké je tvoje oblíbené zvíře?
clothes|I need new clothes.|Potřebuji nové oblečení.
shirt|He is wearing a white shirt.|Má na sobě bílou košili.
T-shirt|I wear a T-shirt in summer.|V létě nosím tričko.
jacket|Take your jacket, it's cold.|Vezmi si bundu, je zima.
coat|I wear a warm coat in winter.|V zimě nosím teplý kabát.
dress|She has a beautiful red dress.|Má krásné červené šaty.
skirt|This skirt is too short.|Tahle sukně je moc krátká.
trousers|These trousers are too long.|Tyhle kalhoty jsou moc dlouhé.
jeans|I like my old jeans.|Mám rád svoje staré džíny.
shoes|Take off your shoes, please.|Zuj si prosím boty.
hat|He is wearing a black hat.|Má na hlavě černý klobouk.
bag|My bag is very heavy.|Moje taška je velmi těžká.
money|I don't have much money.|Nemám moc peněz.
price|The price is very good.|Ta cena je velmi dobrá.
pound|The book costs ten pounds.|Ta kniha stojí deset liber.
card|Can I pay by card?|Můžu platit kartou?
present|This present is for you.|Tenhle dárek je pro tebe.
day|Have a nice day!|Hezký den!
night|I sleep eight hours every night.|Každou noc spím osm hodin.
morning|I drink coffee in the morning.|Ráno piju kávu.
afternoon|I play tennis in the afternoon.|Odpoledne hraji tenis.
evening|We watch films in the evening.|Večer se díváme na filmy.
week|I go swimming twice a week.|Plavat chodím dvakrát týdně.
weekend|What are you doing at the weekend?|Co děláš o víkendu?
month|My holiday is next month.|Dovolenou mám příští měsíc.
year|I am twenty years old.|Je mi dvacet let.
hour|The lesson is one hour long.|Lekce trvá hodinu.
minute|Wait a minute, please.|Počkej chvilku, prosím.
time|What time is it?|Kolik je hodin?
today|Today is Monday.|Dnes je pondělí.
tomorrow|See you tomorrow!|Uvidíme se zítra!
yesterday|I was at home yesterday.|Včera jsem byl doma.
now|I am busy now.|Teď nemám čas.
Monday|I start work on Monday.|V pondělí začínám v práci.
Tuesday|We have English on Tuesday.|V úterý máme angličtinu.
Wednesday|The shop is closed on Wednesday.|Obchod je ve středu zavřený.
Thursday|I visit my grandma on Thursday.|Ve čtvrtek navštěvuji babičku.
Friday|On Friday we go to the cinema.|V pátek jdeme do kina.
Saturday|I don't work on Saturday.|V sobotu nepracuji.
Sunday|On Sunday we have lunch with my parents.|V neděli obědváme s rodiči.
January|January is a cold month.|Leden je studený měsíc.
February|My birthday is in February.|Narozeniny mám v únoru.
March|Spring starts in March.|Jaro začíná v březnu.
April|It often rains in April.|V dubnu často prší.
May|We have exams in May.|V květnu máme zkoušky.
June|School ends in June.|Škola končí v červnu.
July|We go to the sea in July.|V červenci jezdíme k moři.
August|August is very hot.|Srpen je velmi horký.
September|School starts in September.|Škola začíná v září.
October|The leaves are yellow in October.|V říjnu jsou listy žluté.
November|November is often grey.|Listopad je často šedivý.
December|Christmas is in December.|Vánoce jsou v prosinci.
spring|In spring the trees are green.|Na jaře jsou stromy zelené.
summer|In summer we go swimming.|V létě chodíme plavat.
autumn|I love the colours of autumn.|Miluji barvy podzimu.
winter|In winter it snows.|V zimě sněží.
weather|What's the weather like today?|Jaké je dnes počasí?
sun|The sun is shining.|Svítí slunce.
rain|I don't like rain.|Nemám rád déšť.
snow|The children are playing in the snow.|Děti si hrají ve sněhu.
wind|The wind is very strong today.|Vítr je dnes velmi silný.
one|I have one brother.|Mám jednoho bratra.
two|I have two cats.|Mám dvě kočky.
three|We stay for three days.|Zůstaneme tři dny.
four|There are four people in my family.|Moje rodina má čtyři členy.
five|The bus comes in five minutes.|Autobus přijede za pět minut.
six|I get up at six.|Vstávám v šest.
seven|A week has seven days.|Týden má sedm dní.
eight|I work eight hours a day.|Pracuji osm hodin denně.
nine|The shop opens at nine.|Obchod otevírá v devět.
ten|It costs ten pounds.|Stojí to deset liber.
eleven|My son is eleven.|Mému synovi je jedenáct.
twelve|A year has twelve months.|Rok má dvanáct měsíců.
twenty|There are twenty students in the class.|Ve třídě je dvacet studentů.
thirty|My mum is thirty-five.|Mámě je třicet pět.
forty|The trip takes forty minutes.|Cesta trvá čtyřicet minut.
fifty|My dad is fifty years old.|Tátovi je padesát let.
hundred|The ticket costs a hundred crowns.|Lístek stojí sto korun.
thousand|There are a thousand people at the concert.|Na koncertě je tisíc lidí.
first|This is my first English lesson.|To je moje první hodina angličtiny.
second|We live on the second floor.|Bydlíme ve druhém patře.
red|I have a red car.|Mám červené auto.
blue|The sky is blue.|Nebe je modré.
green|The grass is green.|Tráva je zelená.
yellow|Bananas are yellow.|Banány jsou žluté.
black|I like black coffee.|Mám rád černou kávu.
white|Snow is white.|Sníh je bílý.
brown|She has brown eyes.|Má hnědé oči.
grey|The sky is grey today.|Nebe je dnes šedé.
pink|My daughter loves pink.|Moje dcera miluje růžovou.
purple|She is wearing a purple dress.|Má na sobě fialové šaty.
good|This is a good book.|To je dobrá kniha.
bad|The weather is bad today.|Dnes je špatné počasí.
big|They have a big garden.|Mají velkou zahradu.
small|I live in a small flat.|Bydlím v malém bytě.
little|Can I have a little milk?|Můžu dostat trochu mléka?
new|I have a new phone.|Mám nový telefon.
old|This is a very old church.|To je velmi starý kostel.
young|My teacher is young.|Můj učitel je mladý.
hot|It's very hot today.|Dnes je velké horko.
cold|The water is cold.|Voda je studená.
warm|It's warm in the kitchen.|V kuchyni je teplo.
nice|Have a nice weekend!|Hezký víkend!
beautiful|Prague is a beautiful city.|Praha je krásné město.
happy|I am very happy today.|Dnes jsem velmi šťastný.
sad|Why are you so sad?|Proč jsi tak smutný?
tired|I am tired after work.|Po práci jsem unavený.
hungry|Are you hungry?|Máš hlad?
thirsty|I am thirsty, can I have some water?|Mám žízeň, můžu dostat vodu?
ill|My son is ill today.|Můj syn je dnes nemocný.
fine|I'm fine, thank you.|Mám se dobře, děkuji.
tall|My brother is very tall.|Můj bratr je velmi vysoký.
short|The film is very short.|Ten film je velmi krátký.
long|She has long hair.|Má dlouhé vlasy.
fast|This train is very fast.|Tenhle vlak je velmi rychlý.
slow|The bus is very slow.|Ten autobus je velmi pomalý.
easy|English is easy for me.|Angličtina je pro mě snadná.
difficult|This exercise is difficult.|Tohle cvičení je těžké.
cheap|The tickets are cheap.|Lístky jsou levné.
closed|The bank is closed on Sunday.|Banka je v neděli zavřená.
dirty|My shoes are dirty.|Mám špinavé boty.
interesting|This book is very interesting.|Tahle kniha je velmi zajímavá.
boring|The film was boring.|Ten film byl nudný.
favourite|Pizza is my favourite food.|Pizza je moje oblíbené jídlo.
fresh|I buy fresh bread every morning.|Každé ráno kupuji čerstvý chleba.
sweet|This cake is too sweet.|Ten dort je moc sladký.
delicious|The soup is delicious!|Ta polévka je výborná!
right|You are right.|Máš pravdu.
wrong|Sorry, that's the wrong answer.|Promiň, to je špatná odpověď.
left|Turn left at the bank.|U banky zahněte doleva.
same|We are in the same class.|Jsme ve stejné třídě.
different|My sister and I are very different.|Já a moje sestra jsme velmi rozdílné.
in|My keys are in my bag.|Klíče mám v tašce.
on|The cup is on the table.|Hrnek je na stole.
at|I'll meet you at the station at six.|Sejdeme se na nádraží v šest.
under|The cat is under the bed.|Kočka je pod postelí.
next to|The bank is next to the café.|Banka je vedle kavárny.
near|I live near the park.|Bydlím blízko parku.
behind|The garden is behind the house.|Zahrada je za domem.
in front of|I'll wait in front of the cinema.|Počkám před kinem.
between|The shop is between the bank and the hotel.|Obchod je mezi bankou a hotelem.
from|I am from the Czech Republic.|Jsem z Česka.
to|I go to work by tram.|Do práce jezdím tramvají.
with|I live with my parents.|Bydlím s rodiči.
without|I drink coffee without sugar.|Piju kávu bez cukru.
for|This present is for my mum.|Tenhle dárek je pro mámu.
about|This book is about a dog.|Tahle kniha je o psovi.
after|I go to the gym after work.|Po práci chodím do posilovny.
before|Wash your hands before lunch.|Před obědem si umyj ruce.
and|I have a dog and a cat.|Mám psa a kočku.
but|The hotel is nice, but expensive.|Hotel je hezký, ale drahý.
or|Tea or coffee?|Čaj, nebo kávu?
because|I'm at home because I'm ill.|Jsem doma, protože jsem nemocný.
so|It was raining, so we stayed at home.|Pršelo, takže jsme zůstali doma.
very|Thank you very much!|Moc děkuji!
too|This bag is too heavy.|Tahle taška je příliš těžká.
also|I also speak German.|Mluvím také německy.
here|Come here, please.|Pojď sem, prosím.
there|Look, there is the bus!|Podívej, tam je autobus!
usually|I usually get up at seven.|Obvykle vstávám v sedm.
often|We often go to the cinema.|Často chodíme do kina.
sometimes|Sometimes I cook dinner.|Někdy vařím večeři.
again|Can you say that again, please?|Můžeš to prosím zopakovat?
well|She speaks English very well.|Mluví anglicky velmi dobře.
yes|Yes, I would love to come.|Ano, moc rád přijdu.
no|No, thank you.|Ne, děkuji.
not|I am not tired.|Nejsem unavený.
please|A coffee, please.|Kávu, prosím.
thank you|Thank you for your help.|Děkuji za pomoc.
sorry|Sorry, I'm late.|Promiň, jdu pozdě.
hello|Hello, my name is Petr.|Dobrý den, jmenuji se Petr.
goodbye|Goodbye, see you tomorrow!|Na shledanou, uvidíme se zítra!
good morning|Good morning, how are you?|Dobré ráno, jak se máš?
good night|Good night, sleep well!|Dobrou noc, dobře se vyspi!
excuse me|Excuse me, where is the station?|Promiňte, kde je nádraží?
of course|Of course I can help you.|Samozřejmě ti můžu pomoct.
all|All my friends are here.|Všichni moji kamarádi jsou tady.
some|I need some milk.|Potřebuji trochu mléka.
any|Do you have any brothers?|Máš nějaké bratry?
many|There are many shops in this street.|V této ulici je mnoho obchodů.
much|I don't have much time.|Nemám moc času.
a lot of|She has a lot of friends.|Má hodně kamarádů.
every|I swim every Saturday.|Každou sobotu plavu.
only|I have only five pounds.|Mám jen pět liber.
more|Can I have more tea?|Můžu dostat víc čaje?
head|My head hurts.|Bolí mě hlava.
hand|Raise your hand, please.|Zvedni prosím ruku.
arm|I broke my arm.|Zlomil jsem si ruku.
leg|My leg hurts after the run.|Po běhu mě bolí noha.
foot (feet)|My feet are cold.|Mám studené nohy.
eye|She has green eyes.|Má zelené oči.
ear|My ear hurts.|Bolí mě ucho.
nose|The baby has a small nose.|Miminko má malý nos.
mouth|Open your mouth, please.|Otevři prosím pusu.
hair|My sister has short hair.|Moje sestra má krátké vlasy.
face|Wash your face!|Umyj si obličej!
tooth (teeth)|I brush my teeth twice a day.|Čistím si zuby dvakrát denně.
world|I want to travel around the world.|Chci cestovat kolem světa.
country|Which country are you from?|Z jaké země jsi?
sea|The sea is warm in August.|V srpnu je moře teplé.
river|There is a river in our town.|V našem městě je řeka.
mountain|We climb the mountain in summer.|V létě lezeme na horu.
lake|We swim in the lake.|Plaveme v jezeře.
tree|There is a big tree in our garden.|Na naší zahradě je velký strom.
flower|I bring flowers for my mum.|Nesu mámě květiny.
beach|We spend all day on the beach.|Celý den trávíme na pláži.
sky|The sky is blue today.|Obloha je dnes modrá.
the Czech Republic|I live in the Czech Republic.|Žiju v Česku.
England|My friend lives in England.|Můj kamarád žije v Anglii.
Britain|Tea is very popular in Britain.|Čaj je v Británii velmi oblíbený.
London|We spent a week in London.|Strávili jsme týden v Londýně.
Czech|My English friend is learning Czech.|Můj anglický kamarád se učí česky.
thing|I have a lot of things to do today.|Dnes musím udělat spoustu věcí.
idea|That's a great idea!|To je skvělý nápad!
problem|We have a small problem.|Máme malý problém.
number|What's your phone number?|Jaké máš telefonní číslo?
colour|What colour is your new car?|Jakou barvu má tvoje nové auto?
place|This is a nice place for a picnic.|Tohle je hezké místo na piknik.
way|Can you tell me the way to the station?|Můžete mi říct cestu na nádraží?
box|Put the toys back in the box.|Dej hračky zpátky do krabice.
letter|I got a letter from my grandma.|Dostal jsem dopis od babičky.
newspaper|My dad reads the newspaper every morning.|Táta každé ráno čte noviny.
magazine|She is reading a fashion magazine.|Čte módní časopis.
umbrella|Take an umbrella, it might rain.|Vezmi si deštník, může pršet.
a watch|He got a watch for his birthday.|K narozeninám dostal hodinky.
clock|The clock in the kitchen is slow.|Hodiny v kuchyni jdou pozadu.
glasses|I can't read without my glasses.|Bez brýlí nemůžu číst.
toilet|Excuse me, where is the toilet?|Promiňte, kde je toaleta?
shower|I always have a shower in the morning.|Ráno se vždycky osprchuji.
toy|The children are playing with their toys.|Děti si hrají s hračkami.
ball|The dog is running after the ball.|Pes běží za míčem.
neighbour|Our neighbour has a big dog.|Náš soused má velkého psa.
waiter|The waiter brought us the menu.|Číšník nám přinesl jídelní lístek.
shop assistant|The shop assistant was very helpful.|Prodavač byl velmi ochotný.
driver|The bus driver was very friendly.|Řidič autobusu byl velmi přátelský.
a cook|My uncle works as a cook in a hotel.|Můj strýc pracuje jako kuchař v hotelu.
police officer|A police officer helped us find the way.|Policista nám pomohl najít cestu.
mister (Mr)|Mr Brown is our new teacher.|Pan Brown je náš nový učitel.
Mrs|Mrs Smith lives next door.|Paní Smithová bydlí vedle.
o'clock|The film starts at eight o'clock.|Film začíná v osm hodin.
half past|The bus leaves at half past seven.|Autobus odjíždí v půl osmé.
quarter|It's a quarter past ten.|Je čtvrt na jedenáct.
early|I get up early on weekdays.|Ve všední dny vstávám brzy.
late|Sorry I'm late!|Promiň, že jdu pozdě!
soon|See you soon!|Brzy na viděnou!
then|First we had lunch, then we went to the park.|Nejdřív jsme poobědvali, potom jsme šli do parku.
weekday|On a weekday I get up at six.|Ve všední den vstávám v šest.
become (became)|She became a doctor in 2020.|V roce 2020 se stala lékařkou.
begin (began)|The concert began at nine.|Koncert začal v devět.
break (broke)|I broke my phone yesterday.|Včera jsem rozbil telefon.
build (built)|They built a new school in our town.|V našem městě postavili novou školu.
choose (chose)|She chose the red dress.|Vybrala si červené šaty.
hold (held)|Hold my hand when we cross the road.|Drž mě za ruku, až budeme přecházet silnici.
hurt (hurt)|I hurt my leg playing football.|Při fotbale jsem si zranil nohu.
keep (kept)|You can keep the book.|Tu knihu si můžeš nechat.
lend (lent)|Can you lend me some money?|Můžeš mi půjčit nějaké peníze?
let (let)|Let me help you.|Nech mě ti pomoct.
mean (meant)|What does this word mean?|Co znamená tohle slovo?
ride (rode)|I rode my bike to school.|Jel jsem do školy na kole.
shut (shut)|Shut the door, please.|Zavři prosím dveře.
spend (spent)|We spent the whole day at the beach.|Celý den jsme strávili na pláži.
win (won)|Our team won the match.|Náš tým vyhrál zápas.
borrow|Can I borrow your pen?|Můžu si půjčit tvoje pero?
believe|I don't believe you.|Nevěřím ti.
change|I want to change my job.|Chci změnit práci.
check|Please check your email.|Zkontroluj si prosím e-mail.
collect|My brother collects stamps.|Můj bratr sbírá známky.
compare|Compare the prices before you buy.|Než koupíš, porovnej ceny.
continue|Let's continue after lunch.|Pokračujme po obědě.
cross|Be careful when you cross the street.|Dávej pozor, když přecházíš ulici.
decide|I can't decide what to wear.|Nemůžu se rozhodnout, co si vzít na sebe.
describe|Can you describe the man?|Můžete toho muže popsat?
enjoy|Did you enjoy the party?|Užil sis večírek?
explain|Can you explain this to me?|Můžeš mi to vysvětlit?
fail|He failed his driving test.|Neuspěl u řidičské zkoušky.
fill|Fill the bottle with water.|Naplň láhev vodou.
follow|Follow me, please.|Pojďte za mnou, prosím.
happen|What happened?|Co se stalo?
hate|I hate getting up early.|Nesnáším brzké vstávání.
hope|I hope you feel better soon.|Doufám, že se ti brzy uleví.
hurry|Hurry up, we're late!|Pospěš si, jdeme pozdě!
invite|I want to invite you to my wedding.|Chci tě pozvat na svou svatbu.
join|Would you like to join us?|Chceš se k nám přidat?
kiss|She kissed her son goodnight.|Políbila syna na dobrou noc.
miss|I missed the bus this morning.|Dnes ráno mi ujel autobus.
move|We moved to a bigger flat.|Přestěhovali jsme se do většího bytu.
order|Are you ready to order?|Můžete si objednat?
pass|Can you pass me the salt, please?|Můžeš mi prosím podat sůl?
plan|We are planning a trip to Scotland.|Plánujeme výlet do Skotska.
practise|I practise the piano every day.|Každý den cvičím na klavír.
prefer|I prefer tea to coffee.|Dávám přednost čaji před kávou.
prepare|Mum is preparing dinner.|Máma připravuje večeři.
promise|I promise I'll call you.|Slibuji, že ti zavolám.
pull|Pull the door to open it.|Dveře se otevírají zatažením.
push|Push the button.|Zmáčkni tlačítko.
rent|We rented a car for a week.|Pronajali jsme si auto na týden.
repair|Can you repair my bike?|Můžeš mi opravit kolo?
repeat|Could you repeat that, please?|Mohl byste to prosím zopakovat?
rest|You should rest after work.|Po práci bys měl odpočívat.
return|I have to return the books to the library.|Musím vrátit knihy do knihovny.
save|I'm saving money for a new laptop.|Šetřím na nový notebook.
share|Let's share the pizza.|Rozdělme se o pizzu.
shout|Please don't shout.|Nekřič, prosím.
smoke|My grandad doesn't smoke any more.|Děda už nekouří.
stop|The bus stops in front of the school.|Autobus staví před školou.
suggest|What do you suggest?|Co navrhuješ?
turn|Turn right at the end of the street.|Na konci ulice zahněte doprava.
turn on|Can you turn on the light?|Můžeš rozsvítit?
turn off|Turn off your phone, please.|Vypněte prosím telefon.
look for|I'm looking for my keys.|Hledám klíče.
look after|My mum looks after my children.|Moje máma hlídá moje děti.
pick up|I'll pick you up at the airport.|Vyzvednu tě na letišti.
put on|Put on your coat, it's cold.|Obleč si kabát, je zima.
take off|Please take off your shoes.|Zujte si prosím boty.
give up|Don't give up!|Nevzdávej to!
find out|I want to find out more about the course.|Chci zjistit víc o tom kurzu.
come back|When will you come back?|Kdy se vrátíš?
go out|Let's go out tonight.|Pojďme dnes večer ven.
sit down|Please sit down.|Posaďte se, prosím.
stand up|Stand up, please.|Postavte se, prosím.
fill in|Please fill in this form.|Vyplňte prosím tento formulář.
must|You must wear a seatbelt.|Musíš být připoutaný.
could|Could you help me, please?|Mohl bys mi prosím pomoct?
would|I would like a cup of coffee.|Dal bych si šálek kávy.
will|I will call you tomorrow.|Zítra ti zavolám.
might|It might rain later.|Později možná bude pršet.
journey|The journey takes three hours.|Cesta trvá tři hodiny.
passport|Don't forget your passport!|Nezapomeň si pas!
luggage|How much luggage do you have?|Kolik máte zavazadel?
suitcase|My suitcase is very heavy.|Můj kufr je velmi těžký.
platform|The train leaves from platform four.|Vlak odjíždí ze čtvrtého nástupiště.
timetable|Check the timetable before you go.|Než vyrazíš, podívej se do jízdního řádu.
flight|Our flight is at six in the morning.|Náš let je v šest ráno.
underground|We took the underground to the museum.|Jeli jsme metrem do muzea.
bus stop|I'll wait for you at the bus stop.|Počkám na tebe na zastávce.
traffic|There is a lot of traffic in the city centre.|V centru města je hustý provoz.
traffic lights|Turn left at the traffic lights.|Na semaforu zahněte doleva.
petrol|We need to buy petrol.|Musíme natankovat.
road|Be careful on the road.|Buď na silnici opatrný.
bridge|Let's walk across the bridge.|Pojďme přes most.
corner|The bank is on the corner.|Banka je na rohu.
square|There is a market in the main square.|Na hlavním náměstí je trh.
building|That building is very old.|Ta budova je velmi stará.
castle|We visited an old castle.|Navštívili jsme starý hrad.
tower|You can see the whole city from the tower.|Z věže je vidět celé město.
pharmacy|Is there a pharmacy near here?|Je tu poblíž lékárna?
chemist's|I bought some shampoo at the chemist's.|V drogerii jsem koupil šampon.
dentist|I'm going to the dentist tomorrow.|Zítra jdu k zubaři.
medicine|Take this medicine three times a day.|Ber tenhle lék třikrát denně.
pill|Take one pill after each meal.|Ber jednu tabletu po každém jídle.
headache|I have a terrible headache.|Strašně mě bolí hlava.
toothache|I've got toothache.|Bolí mě zub.
temperature|The child has a high temperature.|Dítě má vysokou horečku.
a cold|I've got a cold.|Jsem nachlazený.
cough|I have a bad cough.|Mám ošklivý kašel.
appointment|I have an appointment with the doctor at ten.|V deset jsem objednaný k lékaři.
health|Sport is good for your health.|Sport je dobrý pro zdraví.
healthy|I try to eat healthy food.|Snažím se jíst zdravě.
sick|I feel sick.|Je mi špatně.
pain|I have a pain in my back.|Bolí mě v zádech.
blood|The nurse took some blood.|Sestra mi vzala krev.
heart|My heart is beating fast.|Srdce mi rychle bije.
back|My back hurts.|Bolí mě záda.
stomach|I have a stomach ache.|Bolí mě břicho.
finger|I cut my finger.|Řízl jsem se do prstu.
knee|I fell and hurt my knee.|Upadl jsem a poranil si koleno.
neck|My neck hurts.|Bolí mě krk.
shoulder|She put her hand on my shoulder.|Položila mi ruku na rameno.
skin|Use sun cream to protect your skin.|Použij opalovací krém na ochranu kůže.
company|She works for a big company.|Pracuje pro velkou firmu.
boss|My boss is very nice.|Můj šéf je velmi milý.
colleague|My colleague helped me with the project.|Kolega mi pomohl s projektem.
meeting|The meeting starts at nine.|Porada začíná v devět.
interview|I have a job interview tomorrow.|Zítra mám pracovní pohovor.
salary|The salary is good.|Plat je dobrý.
career|She wants a career in medicine.|Chce dělat kariéru v medicíně.
manager|I'd like to speak to the manager.|Chtěl bych mluvit s vedoucím.
customer|The customer is always right.|Zákazník má vždycky pravdu.
project|We are working on a new project.|Pracujeme na novém projektu.
exam|I have an English exam on Friday.|V pátek mám zkoušku z angličtiny.
test|We have a maths test tomorrow.|Zítra píšeme test z matematiky.
mark|I got a good mark in history.|Z dějepisu jsem dostal dobrou známku.
subject|What's your favourite subject?|Jaký je tvůj oblíbený předmět?
maths|Maths is my favourite subject.|Matematika je můj oblíbený předmět.
history|I love history.|Miluji dějepis.
art|We paint pictures in art.|Ve výtvarce malujeme obrázky.
university|My sister goes to university in Prague.|Moje sestra studuje na univerzitě v Praze.
course|I'm doing an English course.|Chodím na kurz angličtiny.
dictionary|Look the word up in the dictionary.|Najdi to slovo ve slovníku.
mistake|Everybody makes mistakes.|Každý dělá chyby.
example|Can you give me an example?|Můžeš mi dát příklad?
information|I need more information.|Potřebuji víc informací.
knowledge|Her knowledge of history is amazing.|Její znalosti dějepisu jsou úžasné.
website|You can book tickets on our website.|Vstupenky si můžete rezervovat na našich stránkách.
password|I forgot my password.|Zapomněl jsem heslo.
screen|The screen on my phone is broken.|Displej na mém telefonu je rozbitý.
laptop|I do my homework on my laptop.|Domácí úkoly dělám na notebooku.
app|This app helps me learn English.|Tahle aplikace mi pomáhá učit se anglicky.
camera|I took a lot of photos with my new camera.|Novým foťákem jsem nafotil spoustu fotek.
video|Did you see the video I sent you?|Viděl jsi to video, co jsem ti poslal?
online|I buy most things online.|Většinu věcí kupuji na internetu.
download|You can download the app for free.|Aplikaci si můžeš stáhnout zdarma.
concert|We went to a concert last night.|Včera večer jsme byli na koncertě.
match|Did you watch the football match?|Díval ses na ten fotbalový zápas?
team|Which team do you support?|Kterému týmu fandíš?
player|He is the best player in the team.|Je to nejlepší hráč v týmu.
club|I'm a member of a tennis club.|Jsem členem tenisového klubu.
hobby|Photography is my hobby.|Focení je můj koníček.
swimming pool|There is a swimming pool in our hotel.|V našem hotelu je bazén.
gym|I go to the gym three times a week.|Do posilovny chodím třikrát týdně.
volleyball|We play volleyball on the beach.|Na pláži hrajeme volejbal.
novel|I'm reading a novel by Agatha Christie.|Čtu román od Agathy Christie.
story|Tell me a story, Dad!|Tati, vyprávěj mi příběh!
series|We are watching a new TV series.|Díváme se na nový seriál.
actor|He is my favourite actor.|Je to můj oblíbený herec.
singer|She is a famous singer.|Je to slavná zpěvačka.
ticket office|You can buy tickets at the ticket office.|Lístky můžete koupit v pokladně.
invitation|Thank you for the invitation.|Děkuji za pozvání.
furniture|We need new furniture for the living room.|Potřebujeme nový nábytek do obýváku.
mirror|She looked at herself in the mirror.|Podívala se do zrcadla.
shelf|Put the books on the shelf.|Dej knihy na polici.
stairs|Take the stairs, the lift is broken.|Jdi po schodech, výtah je rozbitý.
roof|There is a cat on the roof.|Na střeše je kočka.
garage|The car is in the garage.|Auto je v garáži.
balcony|We have breakfast on the balcony.|Snídáme na balkoně.
neighbourhood|We live in a quiet neighbourhood.|Bydlíme v klidné čtvrti.
washing machine|The washing machine is broken.|Pračka je rozbitá.
dishes|It's your turn to do the dishes.|Teď jsi na řadě s nádobím ty.
knife|Be careful, the knife is sharp.|Pozor, nůž je ostrý.
fork|Can I have a fork, please?|Můžu dostat vidličku, prosím?
spoon|You need a spoon for the soup.|Na polévku potřebuješ lžíci.
bowl|I eat cereal from a bowl.|Cereálie jím z misky.
pan|Heat some oil in a pan.|Rozehřej na pánvi trochu oleje.
oven|The cake is in the oven.|Dort je v troubě.
recipe|Can you give me the recipe for this cake?|Můžeš mi dát recept na tenhle dort?
meal|Breakfast is the most important meal of the day.|Snídaně je nejdůležitější jídlo dne.
dessert|What's for dessert?|Co je jako dezert?
sausage|We had sausages for dinner.|K večeři jsme měli párky.
jam|I like toast with strawberry jam.|Mám rád toust s jahodovým džemem.
biscuit|Would you like a biscuit with your tea?|Dáš si k čaji sušenku?
roll|I had a cheese roll for lunch.|K obědu jsem měl rohlík se sýrem.
snack|I always have a snack after school.|Po škole si vždycky dám svačinu.
bill|Can we have the bill, please?|Můžeme dostat účet, prosím?
receipt|Keep the receipt.|Schovej si účtenku.
cash|Can I pay in cash?|Můžu platit v hotovosti?
small change|I don't have any small change.|Nemám žádné drobné.
size|What size are you?|Jakou máš velikost?
sale|There's a sale at my favourite shop.|V mém oblíbeném obchodě je výprodej.
discount|Students get a ten percent discount.|Studenti mají desetiprocentní slevu.
shopping|I go shopping on Saturdays.|V sobotu chodím nakupovat.
shopping centre|Let's meet at the shopping centre.|Sejdeme se v nákupním centru.
department store|I bought the jacket in a department store.|Tu bundu jsem koupil v obchodním domě.
wallet|I lost my wallet.|Ztratil jsem peněženku.
boots|I need new winter boots.|Potřebuji nové zimní boty.
gloves|Wear your gloves, it's freezing.|Vezmi si rukavice, mrzne.
scarf|She gave me a warm scarf.|Dala mi teplou šálu.
socks|I can't find my socks.|Nemůžu najít ponožky.
sweater|This sweater is very warm.|Tenhle svetr je velmi teplý.
pocket|My phone is in my pocket.|Telefon mám v kapse.
a ring|He bought her a ring.|Koupil jí prsten.
sunny|It's sunny today.|Dnes je slunečno.
rainy|It was a cold, rainy day.|Byl to studený, deštivý den.
cloudy|It's cloudy, but it isn't raining.|Je zataženo, ale neprší.
windy|It's very windy today.|Dnes hodně fouká.
foggy|It was foggy in the morning.|Ráno bylo mlhavo.
storm|There was a big storm last night.|Včera v noci byla velká bouřka.
cloud|There isn't a cloud in the sky.|Na obloze není ani mráček.
ice|Be careful, there's ice on the road.|Pozor, na silnici je led.
degree|It's thirty degrees today!|Dnes je třicet stupňů!
forecast|The forecast says it will rain.|Předpověď říká, že bude pršet.
nature|I love spending time in nature.|Rád trávím čas v přírodě.
forest|We went for a walk in the forest.|Šli jsme na procházku do lesa.
field|There are cows in the field.|Na poli jsou krávy.
hill|Our house is on a hill.|Náš dům stojí na kopci.
island|We spent our holiday on a Greek island.|Dovolenou jsme strávili na řeckém ostrově.
ocean|The Atlantic Ocean is very big.|Atlantský oceán je velmi velký.
coast|We drove along the coast.|Jeli jsme podél pobřeží.
grass|Don't walk on the grass.|Nechoď po trávě.
plant|I water my plants every day.|Každý den zalévám květiny.
stone|The house is made of stone.|Ten dům je z kamene.
star|You can see a lot of stars tonight.|Dnes v noci je vidět spousta hvězd.
moon|The moon is very bright tonight.|Měsíc dnes v noci jasně svítí.
environment|We must protect the environment.|Musíme chránit životní prostředí.
pig|There are pigs on my uncle's farm.|Na strýcově farmě jsou prasata.
sheep|There are many sheep in Scotland.|Ve Skotsku je hodně ovcí.
duck|The children are feeding the ducks.|Děti krmí kachny.
rabbit|My daughter has a white rabbit.|Moje dcera má bílého králíka.
elephant|Elephants are very big animals.|Sloni jsou velmi velká zvířata.
Scotland|Edinburgh is the capital of Scotland.|Edinburgh je hlavní město Skotska.
America|My cousin lives in America.|Můj bratranec žije v Americe.
Germany|We drove through Germany to France.|Jeli jsme přes Německo do Francie.
Italy|Italy is famous for its food.|Itálie je slavná svým jídlem.
Spain|It's very hot in Spain in summer.|Ve Španělsku je v létě velké horko.
France|Paris is in France.|Paříž je ve Francii.
Greece|We went to Greece last summer.|Loni v létě jsme byli v Řecku.
Europe|I want to travel around Europe.|Chci cestovat po Evropě.
German|I speak a little German.|Mluvím trochu německy.
French|She is learning French at school.|Ve škole se učí francouzsky.
Italian|We had dinner at an Italian restaurant.|Večeřeli jsme v italské restauraci.
capital|Prague is the capital of the Czech Republic.|Praha je hlavní město Česka.
news|Did you hear the news?|Slyšel jsi tu novinku?
police|Call the police!|Zavolej policii!
accident|There was an accident on the motorway.|Na dálnici se stala nehoda.
fire|There was a fire in the old factory.|Ve staré továrně hořelo.
danger|The sign says: Danger!|Na ceduli stojí: Nebezpečí!
future|What do you want to do in the future?|Co chceš dělat v budoucnu?
past|In the past, people didn't have phones.|V minulosti lidé neměli telefony.
moment|Wait a moment, please.|Počkejte chvilku, prosím.
century|The castle is from the 14th century.|Hrad je ze 14. století.
date|What's the date today?|Kolikátého je dnes?
midnight|The party ended at midnight.|Večírek skončil o půlnoci.
noon|We have lunch at noon.|Obědváme v poledne.
ago|I met him two years ago.|Potkal jsem ho před dvěma lety.
yet|Have you finished yet?|Už jsi skončil?
just|I've just arrived.|Právě jsem přijel.
still|Are you still at work?|Jsi pořád v práci?
ever|Have you ever been to London?|Byl jsi někdy v Londýně?
since|I've lived here since 2019.|Bydlím tady od roku 2019.
until|The shop is open until eight.|Obchod má otevřeno do osmi.
during|I fell asleep during the film.|Během filmu jsem usnul.
later|I'll call you later.|Zavolám ti později.
recently|I haven't seen him recently.|Poslední dobou jsem ho neviděl.
tonight|What are you doing tonight?|Co děláš dnes večer?
last|I saw her last week.|Viděl jsem ji minulý týden.
next|See you next week!|Uvidíme se příští týden!
once|I go swimming once a week.|Plavat chodím jednou týdně.
twice|I've been to Italy twice.|V Itálii jsem byl dvakrát.
better|I feel much better today.|Dnes se cítím mnohem lépe.
best|She is my best friend.|Je to moje nejlepší kamarádka.
worse|The weather is worse than yesterday.|Počasí je horší než včera.
worst|It was the worst day of my life.|Byl to nejhorší den mého života.
the most|Which do you like the most?|Který se ti líbí nejvíc?
less|I should eat less sugar.|Měl bych jíst méně cukru.
enough|We don't have enough time.|Nemáme dost času.
both|Both my parents are teachers.|Oba moji rodiče jsou učitelé.
each|Each student has a book.|Každý student má knihu.
few|Very few people came to the meeting.|Na schůzku přišlo jen velmi málo lidí.
half|I'll be back in half an hour.|Vrátím se za půl hodiny.
nothing|There is nothing in the fridge.|V lednici nic není.
something|I want to tell you something.|Chci ti něco říct.
anything|Do you need anything?|Potřebuješ něco?
everything|Everything is ready.|Všechno je připravené.
somebody|Somebody is at the door.|Někdo je u dveří.
nobody|Nobody knows the answer.|Nikdo nezná odpověď.
everybody|Everybody likes her.|Všichni ji mají rádi.
myself|I made this cake myself.|Ten dort jsem udělal sám.
mine|This bag is mine.|Tahle taška je moje.
yours|Is this pen yours?|Je tohle pero tvoje?
angry|Why are you angry with me?|Proč se na mě zlobíš?
afraid|I'm afraid of spiders.|Bojím se pavouků.
bored|I'm bored. Let's do something.|Nudím se. Pojďme něco dělat.
excited|The children are excited about Christmas.|Děti se nemůžou dočkat Vánoc.
worried|I'm worried about my exam.|Mám obavy ze zkoušky.
surprised|I was surprised to see him.|Překvapilo mě, že ho vidím.
nervous|I'm always nervous before an exam.|Před zkouškou jsem vždycky nervózní.
proud|We are very proud of you.|Jsme na tebe velmi hrdí.
lonely|She feels lonely in the big city.|Ve velkém městě se cítí osamělá.
friendly|The people here are very friendly.|Lidé tady jsou velmi přátelští.
kind|It's very kind of you.|To je od vás velmi laskavé.
polite|Be polite to your grandma.|Buď k babičce zdvořilý.
rude|Don't be rude!|Nebuď nezdvořilý!
funny|My dad tells funny jokes.|Táta vypráví vtipné vtipy.
lazy|Don't be so lazy!|Nebuď tak líný!
clever|She is a very clever girl.|Je to velmi chytrá dívka.
shy|My son is a bit shy.|Můj syn je trochu stydlivý.
careful|Be careful on the stairs!|Dávej pozor na schodech!
honest|Please be honest with me.|Buď ke mně prosím upřímný.
quiet|Please be quiet, the baby is sleeping.|Buďte prosím potichu, miminko spí.
loud|The music is too loud.|Ta hudba je moc hlasitá.
busy|I'm very busy this week.|Tento týden mám hodně práce.
free|Are you free tonight?|Máš dnes večer volno?
full|The restaurant is full.|Restaurace je plná.
empty|The streets are empty at night.|V noci jsou ulice prázdné.
heavy|This box is too heavy for me.|Tahle krabice je na mě moc těžká.
light|My bag is very light.|Moje taška je velmi lehká.
dark|It gets dark early in winter.|V zimě se brzy stmívá.
wide|The river is very wide here.|Řeka je tady velmi široká.
narrow|The streets in the old town are narrow.|Ulice ve starém městě jsou úzké.
deep|Is the water deep here?|Je tu voda hluboká?
high|The mountains are very high.|Ty hory jsou velmi vysoké.
low|The prices are very low.|Ceny jsou velmi nízké.
strong|He is very strong.|Je velmi silný.
weak|I feel weak after my illness.|Po nemoci se cítím slabý.
rich|He is very rich.|Je velmi bohatý.
poor|They are poor, but happy.|Jsou chudí, ale šťastní.
famous|She is a famous actress.|Je to slavná herečka.
popular|This café is very popular.|Tahle kavárna je velmi oblíbená.
modern|They live in a modern flat.|Bydlí v moderním bytě.
traditional|We had a traditional English breakfast.|Měli jsme tradiční anglickou snídani.
important|This is a very important meeting.|To je velmi důležitá porada.
possible|Is it possible to pay by card?|Je možné platit kartou?
impossible|It's impossible to park here.|Tady se nedá zaparkovat.
ready|Are you ready?|Jsi připravený?
safe|Is it safe to swim here?|Dá se tady bezpečně plavat?
dangerous|This road is dangerous.|Tahle silnice je nebezpečná.
terrible|The weather was terrible.|Počasí bylo hrozné.
wonderful|We had a wonderful time.|Měli jsme se úžasně.
great|The food was great!|Jídlo bylo skvělé!
lovely|What a lovely day!|To je krásný den!
perfect|Your English is perfect.|Tvoje angličtina je dokonalá.
strange|That's strange.|To je divné.
real|Is that a real diamond?|Je to skutečný diamant?
true|Is it true?|Je to pravda?
simple|The rules are simple.|Pravidla jsou jednoduchá.
comfortable|This chair is very comfortable.|Tahle židle je velmi pohodlná.
crowded|The bus was very crowded.|Autobus byl velmi přeplněný.
noisy|Our street is very noisy.|Naše ulice je velmi hlučná.
ugly|What an ugly building!|To je ošklivá budova!
wet|My hair is still wet.|Mám ještě mokré vlasy.
dry|Is the washing dry yet?|Je už prádlo suché?
soft|The bed is very soft.|Ta postel je velmi měkká.
hard|The exam was very hard.|Zkouška byla velmi těžká.
round|We have a round table in the kitchen.|V kuchyni máme kulatý stůl.
fat|Our cat is very fat.|Naše kočka je velmi tlustá.
thin|He is tall and thin.|Je vysoký a hubený.
pretty|She has a pretty dress.|Má hezké šaty.
handsome|Her brother is very handsome.|Její bratr je velmi pohledný.
abroad|I want to study abroad.|Chci studovat v zahraničí.
almost|I'm almost ready.|Jsem skoro hotový.
especially|I love fruit, especially apples.|Miluji ovoce, zvlášť jablka.
maybe|Maybe we can meet tomorrow.|Možná se můžeme sejít zítra.
probably|It will probably rain tomorrow.|Zítra bude pravděpodobně pršet.
really|I really like your new haircut.|Tvůj nový účes se mi opravdu líbí.
quickly|Come quickly!|Pojď rychle!
slowly|Please speak slowly.|Mluvte prosím pomalu.
badly|I slept badly last night.|V noci jsem špatně spal.
carefully|Listen carefully.|Poslouchej pozorně.
together|Let's do it together.|Udělejme to spolu.
alone|She lives alone.|Žije sama.
outside|The children are playing outside.|Děti si hrají venku.
inside|Let's go inside, it's cold.|Pojďme dovnitř, je zima.
upstairs|My bedroom is upstairs.|Moje ložnice je nahoře.
downstairs|The kitchen is downstairs.|Kuchyně je dole.
everywhere|I looked everywhere for my keys.|Hledal jsem klíče všude.
somewhere|I left my phone somewhere.|Někde jsem nechal telefon.
away|Go away!|Jdi pryč!
instead|We didn't go out. We watched a film instead.|Nešli jsme ven. Místo toho jsme se dívali na film.
around|We walked around the town.|Prošli jsme se po městě.
across|We swam across the lake.|Přeplavali jsme jezero.
along|We walked along the river.|Šli jsme podél řeky.
through|The train goes through a long tunnel.|Vlak projíždí dlouhým tunelem.
into|She went into the shop.|Vešla do obchodu.
out of|He took his phone out of his pocket.|Vytáhl telefon z kapsy.
over|The plane is flying over the sea.|Letadlo letí nad mořem.
above|There is a lamp above the table.|Nad stolem je lampa.
below|The temperature is below zero.|Teplota je pod nulou.
opposite|The bank is opposite the station.|Banka je naproti nádraží.
by|I go to work by car.|Do práce jezdím autem.
if|If it rains, we'll stay at home.|Jestli bude pršet, zůstaneme doma.
while|I listen to music while I cook.|Při vaření poslouchám hudbu.
although|Although it was cold, we went swimming.|Ačkoli byla zima, šli jsme plavat.
first of all|First of all, thank you for coming.|Nejprve děkuji, že jste přišli.
finally|Finally, the bus arrived.|Nakonec autobus přijel.
however|The hotel was nice. However, it was expensive.|Hotel byl hezký. Byl však drahý.
advice|Can you give me some advice?|Můžeš mi poradit?
conversation|We had a long conversation.|Měli jsme dlouhý rozhovor.
opinion|In my opinion, it's a good idea.|Podle mého názoru je to dobrý nápad.
reason|What's the reason?|Jaký je důvod?
joke|Do you know any good jokes?|Znáš nějaké dobré vtipy?
voice|She has a beautiful voice.|Má krásný hlas.
address|Can you write your address here?|Můžete sem napsat svou adresu?
postcard|Send me a postcard from London!|Pošli mi pohled z Londýna!
stamp|I need a stamp for this letter.|Na tenhle dopis potřebuji známku.
envelope|Put the letter in the envelope.|Dej dopis do obálky.
form|Please fill in the form.|Vyplňte prosím formulář.
note|I left a note on the table.|Nechal jsem vzkaz na stole.
relationship|They have a good relationship.|Mají dobrý vztah.
boyfriend|Her boyfriend is from Ireland.|Její přítel je z Irska.
girlfriend|He's going to the cinema with his girlfriend.|Jde se svou přítelkyní do kina.
guest|We have guests tonight.|Dnes večer máme hosty.
teenager|Teenagers love their phones.|Teenageři milují své telefony.
adult|Tickets for adults cost ten pounds.|Vstupenky pro dospělé stojí deset liber.
grandchildren|My grandma has six grandchildren.|Moje babička má šest vnoučat.
niece|My niece is three years old.|Mé neteři jsou tři roky.
nephew|My nephew plays the guitar.|Můj synovec hraje na kytaru.
twins|My sisters are twins.|Moje sestry jsou dvojčata.
life|Life is beautiful.|Život je krásný.
death|His death was a shock for everyone.|Jeho smrt byla pro všechny šok.
dream|I had a strange dream last night.|V noci se mi zdál divný sen.
luck|Good luck!|Hodně štěstí!
experience|Do you have any experience with children?|Máte nějaké zkušenosti s dětmi?
chance|This is a great chance for you.|To je pro tebe skvělá šance.
fun|Have fun!|Bav se!
success|The party was a big success.|Večírek měl velký úspěch.
end|See you at the end of the week.|Uvidíme se na konci týdne.
beginning|The beginning of the film was boring.|Začátek filmu byl nudný.
part|This is my favourite part of the book.|Tohle je moje oblíbená část knihy.
piece|Would you like a piece of cake?|Dáš si kousek dortu?
side|Drive on the left side of the road.|Jezdi po levé straně silnice.
middle|There is a table in the middle of the room.|Uprostřed místnosti je stůl.
top|We climbed to the top of the hill.|Vylezli jsme na vrchol kopce.
bottom|The keys are at the bottom of my bag.|Klíče jsou na dně mé tašky.
a kind of|It's a kind of fruit.|Je to druh ovoce.
group|We travelled in a group.|Cestovali jsme ve skupině.
list|I made a shopping list.|Udělal jsem si nákupní seznam.
rule|You have to follow the rules.|Musíš dodržovat pravidla.
sign|The sign says: No parking.|Na ceduli stojí: Zákaz parkování.
noise|What's that noise?|Co je to za hluk?
smell|I love the smell of fresh bread.|Miluji vůni čerstvého chleba.
taste|This soup has a strange taste.|Tahle polévka má divnou chuť.
gift|This gift is for you.|Tenhle dárek je pro tebe.
diary|I write in my diary every evening.|Každý večer si píšu deník.
calendar|I'll write it in my calendar.|Zapíšu si to do kalendáře.
bike ride|Let's go for a bike ride.|Pojďme se projet na kole.
souvenir|I bought a souvenir for my mum.|Koupil jsem mámě suvenýr.
achieve|She achieved her goal of running a marathon.|Dosáhla svého cíle uběhnout maraton.
admit|He admitted that he had made a mistake.|Přiznal, že udělal chybu.
advise|The doctor advised me to rest for a few days.|Lékař mi poradil, abych pár dní odpočíval.
afford|We can't afford a new car this year.|Letos si nemůžeme dovolit nové auto.
agree|I agree with you completely.|Naprosto s tebou souhlasím.
allow|My parents didn't allow me to go to the party.|Rodiče mi nedovolili jít na večírek.
appear|A strange man appeared at the door.|U dveří se objevil podivný muž.
apply|I've applied for a job at the bank.|Ucházel jsem se o místo v bance.
argue|My brother and I often argue about politics.|S bratrem se často hádáme o politice.
arrange|Can you arrange a meeting for Monday?|Můžeš domluvit schůzku na pondělí?
attack|The dog attacked the postman.|Pes napadl pošťáka.
attend|She attends evening classes twice a week.|Dvakrát týdně navštěvuje večerní kurzy.
avoid|I try to avoid sugar.|Snažím se vyhýbat cukru.
bake|My grandma bakes bread every Saturday.|Babička peče každou sobotu chleba.
behave|The children behaved very well today.|Děti se dnes chovaly velmi hezky.
belong|Who does this umbrella belong to?|Komu patří tenhle deštník?
blow|The wind was blowing all night.|Celou noc foukal vítr.
boil|Boil the water before you make the tea.|Než uděláš čaj, uvař vodu.
bother|I'm sorry to bother you, but I need your help.|Promiňte, že vás obtěžuji, ale potřebuji vaši pomoc.
breathe|Breathe deeply and relax.|Zhluboka dýchej a uvolni se.
burn|I burnt my finger on the oven.|Spálil jsem si prst o troubu.
calm down|Calm down, everything will be fine.|Uklidni se, všechno bude v pořádku.
cancel|The flight was cancelled because of the storm.|Let byl kvůli bouři zrušen.
care|I don't care what other people think.|Nezajímá mě, co si myslí ostatní.
celebrate|We celebrated our anniversary in a nice restaurant.|Výročí jsme oslavili v pěkné restauraci.
charge|I need to charge my phone.|Musím si nabít telefon.
chat|We chatted for hours on the phone.|Povídali jsme si po telefonu celé hodiny.
cheat|He was caught cheating in the exam.|Přistihli ho při podvádění u zkoušky.
climb|We climbed to the top of the mountain.|Vylezli jsme na vrchol hory.
complain|The guests complained about the noise.|Hosté si stěžovali na hluk.
complete|Please complete the form in capital letters.|Vyplňte prosím formulář velkými písmeny.
concentrate|I can't concentrate with this music on.|Při téhle hudbě se nemůžu soustředit.
confirm|Please confirm your booking by email.|Potvrďte prosím svou rezervaci e-mailem.
connect|I can't connect to the Wi-Fi.|Nemůžu se připojit k wi-fi.
consider|We are considering moving to the countryside.|Zvažujeme, že se přestěhujeme na venkov.
contact|Please contact us if you have any questions.|Pokud máte nějaké otázky, kontaktujte nás prosím.
control|He couldn't control his anger.|Nedokázal ovládnout svůj hněv.
count|Count to ten before you answer.|Než odpovíš, napočítej do deseti.
cover|Snow covered the whole garden.|Sníh pokryl celou zahradu.
create|The company created two hundred new jobs.|Firma vytvořila dvě stě nových pracovních míst.
cycle|I cycle to work when the weather is nice.|Když je hezky, jezdím do práce na kole.
damage|The storm damaged the roof of our house.|Bouře poškodila střechu našeho domu.
deal with|I'll deal with the problem tomorrow.|S tím problémem se vypořádám zítra.
deliver|The parcel will be delivered on Friday.|Balík bude doručen v pátek.
depend|It depends on the weather.|Záleží na počasí.
design|She designs clothes for a famous brand.|Navrhuje oblečení pro slavnou značku.
destroy|The fire destroyed the old factory.|Požár zničil starou továrnu.
develop|The company is developing a new product.|Firma vyvíjí nový výrobek.
disagree|I'm afraid I disagree with you.|Obávám se, že s tebou nesouhlasím.
disappear|My keys have disappeared again.|Moje klíče zase zmizely.
discover|Scientists have discovered a new species of bird.|Vědci objevili nový druh ptáka.
discuss|We need to discuss this with the boss.|Musíme to probrat se šéfem.
divide|Divide the cake into eight pieces.|Rozděl dort na osm kousků.
earn|How much do you earn a month?|Kolik vyděláváš za měsíc?
encourage|My teacher encouraged me to study abroad.|Můj učitel mě povzbudil ke studiu v zahraničí.
escape|The prisoner escaped through the window.|Vězeň utekl oknem.
exist|Do you think ghosts exist?|Myslíš, že duchové existují?
expect|We expect about fifty guests.|Očekáváme asi padesát hostů.
explore|We spent the day exploring the old town.|Celý den jsme prozkoumávali staré město.
express|It's hard to express my feelings in English.|Je těžké vyjádřit své pocity anglicky.
fight (fought)|The two boys fought in the playground.|Ti dva chlapci se prali na hřišti.
fix|Can you fix my bike?|Můžeš mi opravit kolo?
fold|Fold the paper in half.|Přelož papír napůl.
forgive (forgave)|She forgave him for being late.|Odpustila mu, že přišel pozdě.
freeze (froze)|The lake froze last winter.|Loni v zimě zamrzlo jezero.
get on|I get on well with my colleagues.|S kolegy vycházím dobře.
get rid of|We need to get rid of this old sofa.|Musíme se zbavit téhle staré pohovky.
go on|Please go on with your story.|Pokračuj prosím ve vyprávění.
greet|The host greeted every guest at the door.|Hostitel u dveří pozdravil každého hosta.
guess|Guess who I met today!|Hádej, koho jsem dnes potkal!
hang (hung)|She hung the picture on the wall.|Pověsila obraz na zeď.
imagine|I can't imagine living without music.|Neumím si představit život bez hudby.
improve|I want to improve my English.|Chci si zlepšit angličtinu.
include|The price includes breakfast.|Cena zahrnuje snídani.
increase|The number of tourists has increased.|Počet turistů vzrostl.
influence|The weather influences my mood.|Počasí ovlivňuje moji náladu.
inform|We will inform you about any changes.|O všech změnách vás budeme informovat.
injure|Two people were injured in the accident.|Při nehodě byli zraněni dva lidé.
introduce|Let me introduce my wife.|Dovolte, abych vám představil svou ženu.
knock|Please knock before you come in.|Než vejdeš, zaklepej prosím.
land|The plane landed safely.|Letadlo bezpečně přistálo.
lie (lay)|I lay on the beach all afternoon.|Celé odpoledne jsem ležel na pláži.
lift|Can you help me lift this box?|Můžeš mi pomoct zvednout tuhle krabici?
look forward to|I'm looking forward to the holidays.|Těším se na prázdniny.
manage|She manages a team of ten people.|Řídí tým deseti lidí.
marry|He married his childhood friend.|Vzal si svou kamarádku z dětství.
measure|The nurse measured my blood pressure.|Sestra mi změřila krevní tlak.
mention|He didn't mention the problem.|O tom problému se nezmínil.
mind|Do you mind if I open the window?|Vadí vám, když otevřu okno?
mix|Mix the flour with the eggs.|Smíchej mouku s vejci.
notice|Did you notice anything strange?|Všiml sis něčeho divného?
offer|They offered me a job in London.|Nabídli mi práci v Londýně.
own|My parents own a small hotel.|Moji rodiče vlastní malý hotel.
pack|Have you packed your suitcase yet?|Už máš sbalený kufr?
perform|The band will perform in Prague next month.|Kapela bude příští měsíc vystupovat v Praze.
point|Don't point at people!|Neukazuj na lidi prstem!
pour|Can you pour me a glass of water?|Můžeš mi nalít sklenici vody?
pray|My grandmother prays every evening.|Moje babička se každý večer modlí.
predict|Nobody can predict the future.|Nikdo nedokáže předpovědět budoucnost.
pretend|He pretended to be asleep.|Předstíral, že spí.
prevent|Washing your hands helps prevent illness.|Mytí rukou pomáhá předcházet nemocem.
produce|This factory produces cars.|Tahle továrna vyrábí auta.
protect|Sunglasses protect your eyes.|Sluneční brýle chrání oči.
prove|Can you prove it?|Můžeš to dokázat?
provide|The hotel provides free Wi-Fi.|Hotel poskytuje wi-fi zdarma.
publish|Her first novel was published in 2020.|Její první román vyšel v roce 2020.
punish|The children were punished for lying.|Děti byly potrestány za lhaní.
raise|Raise your hand if you know the answer.|Zvedni ruku, jestli znáš odpověď.
reach|We reached the hotel late at night.|Do hotelu jsme dorazili pozdě v noci.
realise|I didn't realise it was so late.|Neuvědomil jsem si, že je tak pozdě.
receive|Did you receive my email?|Dostal jsi můj e-mail?
recognise|I didn't recognise you with your new haircut.|S novým účesem jsem tě nepoznal.
recommend|Can you recommend a good restaurant?|Můžeš doporučit nějakou dobrou restauraci?
recycle|We recycle paper, glass and plastic.|Recyklujeme papír, sklo a plasty.
reduce|We need to reduce our costs.|Musíme snížit náklady.
refuse|She refused to answer the question.|Odmítla odpovědět na otázku.
relax|I relax by listening to music.|Odpočívám při poslechu hudby.
remove|Please remove your shoes before entering.|Před vstupem se prosím zujte.
replace|We need to replace the old windows.|Musíme vyměnit stará okna.
reply|She hasn't replied to my message yet.|Ještě mi neodpověděla na zprávu.
report|You should report the theft to the police.|Krádež bys měl nahlásit policii.
require|This job requires good English.|Tahle práce vyžaduje dobrou angličtinu.
rescue|The firefighters rescued the cat from the tree.|Hasiči zachránili kočku ze stromu.
reserve|I'd like to reserve a table for four.|Chtěl bych si rezervovat stůl pro čtyři.
respect|You should respect other people's opinions.|Měl bys respektovat názory ostatních.
retire|My father retired last year.|Můj otec loni odešel do důchodu.
review|Let's review what we learned last week.|Zopakujme si, co jsme se naučili minulý týden.
run out of|We've run out of milk.|Došlo nám mléko.
search|The police searched the whole house.|Policie prohledala celý dům.
seem|You seem tired.|Vypadáš unaveně.
set up|They set up their own company.|Založili si vlastní firmu.
shake (shook)|He shook my hand.|Potřásl mi rukou.
shine (shone)|The sun shone all day.|Celý den svítilo slunce.
solve|We finally solved the problem.|Konečně jsme ten problém vyřešili.
sort out|Don't worry, I'll sort it out.|Neboj, já to vyřeším.
spell|How do you spell your surname?|Jak se hláskuje vaše příjmení?
spread (spread)|The news spread quickly.|Zpráva se rychle rozšířila.
succeed|If you work hard, you will succeed.|Když budeš tvrdě pracovat, uspěješ.
suffer|Many people suffer from back pain.|Mnoho lidí trpí bolestmi zad.
supply|The company supplies schools with computers.|Firma dodává školám počítače.
support|My family always supports me.|Moje rodina mě vždycky podporuje.
suppose|I suppose you're right.|Předpokládám, že máš pravdu.
surprise|The news surprised everyone.|Ta zpráva všechny překvapila.
survive|Only a few plants survived the winter.|Zimu přežilo jen pár rostlin.
take part|Twenty teams took part in the competition.|Soutěže se zúčastnilo dvacet týmů.
tidy|Tidy your room before you go out.|Než půjdeš ven, ukliď si pokoj.
touch|Please don't touch the paintings.|Prosím nesahejte na obrazy.
translate|Can you translate this letter into English?|Můžeš přeložit tenhle dopis do angličtiny?
trust|I trust you completely.|Úplně ti věřím.
vote|Who did you vote for?|Pro koho jsi hlasoval?
warn|I warned you about the dog!|Varoval jsem tě před tím psem!
waste|Don't waste your money on that.|Neplýtvej na to penězi.
wave|She waved goodbye from the train.|Z vlaku zamávala na rozloučenou.
wonder|I wonder what she's doing now.|Zajímalo by mě, co teď dělá.
worry|Don't worry, everything will be fine.|Neboj se, všechno bude v pořádku.
wrap|I need some paper to wrap the present.|Potřebuji papír na zabalení dárku.
accommodation|The price includes flights and accommodation.|Cena zahrnuje letenky a ubytování.
arrival|Please tell us your time of arrival.|Sdělte nám prosím čas svého příjezdu.
departure|Departure is at 6 a.m.|Odjezd je v 6 ráno.
destination|We reached our destination after ten hours.|Do cíle cesty jsme dorazili po deseti hodinách.
reservation|I have a reservation for two nights.|Mám rezervaci na dvě noci.
sightseeing|We went sightseeing in Rome.|V Římě jsme si prohlíželi pamětihodnosti.
tourist|The city is full of tourists in summer.|V létě je město plné turistů.
guide|Our guide spoke excellent English.|Náš průvodce mluvil vynikající angličtinou.
backpack|I travelled around Asia with just a backpack.|Cestoval jsem po Asii jen s batohem.
border|We crossed the border into Austria.|Překročili jsme hranici do Rakouska.
customs|We had to show our passports at customs.|Na celnici jsme museli ukázat pasy.
delay|There was a two-hour delay at the airport.|Na letišti bylo dvouhodinové zpoždění.
connection|I missed my connection in Frankfurt.|Ve Frankfurtu mi ujel přípoj.
return ticket|A return ticket to Brno, please.|Zpáteční jízdenku do Brna, prosím.
single ticket|A single ticket costs two pounds.|Jednosměrná jízdenka stojí dvě libry.
motorway|The motorway was closed after the accident.|Po nehodě byla dálnice uzavřená.
parking|Parking is free on Sundays.|V neděli je parkování zdarma.
ferry|We took the ferry to the island.|Na ostrov jsme jeli trajektem.
harbour|The boats are in the harbour.|Lodě jsou v přístavu.
souvenir shop|We bought some postcards in the souvenir shop.|V obchodě se suvenýry jsme koupili pár pohlednic.
career path|Teaching is a popular career path.|Učitelství je oblíbená profesní dráha.
application|I sent my application last week.|Svoji přihlášku jsem poslal minulý týden.
qualification|What qualifications do you need for this job?|Jakou kvalifikaci potřebujete pro tuhle práci?
employee|The company has three hundred employees.|Firma má tři sta zaměstnanců.
employer|My employer pays for my English course.|Zaměstnavatel mi platí kurz angličtiny.
staff|The hotel staff were very friendly.|Personál hotelu byl velmi přátelský.
contract|I signed a one-year contract.|Podepsal jsem smlouvu na rok.
deadline|The deadline for the project is Friday.|Termín odevzdání projektu je v pátek.
department|She works in the sales department.|Pracuje v obchodním oddělení.
skill|Communication is an important skill.|Komunikace je důležitá dovednost.
task|My first task was to answer emails.|Mým prvním úkolem bylo odpovídat na e-maily.
duty|It's your duty to help.|Je tvou povinností pomoct.
income|Their income is quite low.|Jejich příjem je dost nízký.
tax|The price includes tax.|Cena je včetně daně.
profit|The company made a big profit last year.|Firma měla loni velký zisk.
loss|The shop made a loss this month.|Obchod byl tento měsíc ve ztrátě.
budget|We are on a tight budget.|Máme omezený rozpočet.
product|This product is made in Germany.|Tento výrobek je vyroben v Německu.
service|The service in the restaurant was excellent.|Obsluha v restauraci byla vynikající.
advertisement|I saw an advertisement for a flat in the newspaper.|V novinách jsem viděl inzerát na byt.
brand|What brand is your laptop?|Jaké značky je tvůj notebook?
competition|There is a lot of competition in this market.|Na tomto trhu je velká konkurence.
industry|He works in the car industry.|Pracuje v automobilovém průmyslu.
unemployment|Unemployment has fallen this year.|Nezaměstnanost letos klesla.
volunteer|She works as a volunteer at the animal shelter.|Pracuje jako dobrovolnice v útulku.
pension|My grandparents live on their pension.|Moji prarodiče žijí z důchodu.
education|Education is very important to my parents.|Vzdělání je pro mé rodiče velmi důležité.
lecture|The lecture starts at nine.|Přednáška začíná v devět.
research|She is doing research on climate change.|Dělá výzkum změny klimatu.
result|The results of the test were good.|Výsledky testu byly dobré.
grade|She got the best grade in the class.|Dostala nejlepší známku ve třídě.
essay|I have to write an essay about my hometown.|Musím napsat slohovou práci o svém rodném městě.
term|The summer term ends in June.|Letní pololetí končí v červnu.
pupil|The school has five hundred pupils.|Škola má pět set žáků.
professor|Our professor is an expert in history.|Náš profesor je odborník na historii.
scientist|Scientists are looking for a cure.|Vědci hledají lék.
experiment|We did an interesting experiment in chemistry.|V chemii jsme dělali zajímavý pokus.
theory|It's just a theory.|Je to jen teorie.
fact|It's a fact that smoking is bad for you.|Je fakt, že kouření škodí zdraví.
detail|Tell me every detail!|Řekni mi každou podrobnost!
method|This is a new method of learning languages.|To je nová metoda učení jazyků.
progress|You've made great progress in English.|V angličtině jsi udělal velký pokrok.
effort|Learning a language takes a lot of effort.|Naučit se jazyk stojí hodně úsilí.
attention|Pay attention, please!|Dávejte prosím pozor!
memory|I have a terrible memory for names.|Mám hroznou paměť na jména.
ability|She has the ability to make people laugh.|Má schopnost rozesmát lidi.
intelligence|Dolphins are known for their intelligence.|Delfíni jsou známí svou inteligencí.
emotion|He doesn't show his emotions.|Nedává najevo své emoce.
feeling|I have a feeling that something is wrong.|Mám pocit, že něco není v pořádku.
fear|She overcame her fear of flying.|Překonala strach z létání.
anger|He couldn't hide his anger.|Nedokázal skrýt svůj hněv.
happiness|Money doesn't buy happiness.|Za peníze si štěstí nekoupíš.
sadness|There was sadness in her eyes.|V jejích očích byl smutek.
stress|Exercise helps reduce stress.|Cvičení pomáhá snižovat stres.
pleasure|It was a pleasure to meet you.|Bylo mi potěšením vás poznat.
pride|He looked at his son with pride.|Podíval se na syna s hrdostí.
shame|What a shame you can't come!|To je škoda, že nemůžeš přijít!
confidence|She speaks English with confidence.|Mluví anglicky sebevědomě.
mood|You're in a good mood today.|Dnes máš dobrou náladu.
relaxed|I feel relaxed after my holiday.|Po dovolené se cítím uvolněně.
embarrassed|I was so embarrassed when I fell over.|Když jsem upadl, strašně jsem se styděl.
disappointed|I was disappointed with the hotel.|Byl jsem zklamaný z hotelu.
confused|I'm confused. Can you explain it again?|Jsem zmatený. Můžeš to vysvětlit znovu?
upset|She was upset because she failed the exam.|Byla rozrušená, protože neuspěla u zkoušky.
pleased|I'm pleased to hear that.|To rád slyším.
grateful|I'm very grateful for your help.|Jsem vám velmi vděčný za pomoc.
jealous|He's jealous of his brother's success.|Žárlí na bratrův úspěch.
frightened|The child was frightened by the storm.|Dítě se bouřky vyděsilo.
amazed|I was amazed by the view.|Ten výhled mě ohromil.
annoyed|I'm annoyed because the bus is late again.|Jsem otrávený, protože autobus má zase zpoždění.
calm|Stay calm and listen.|Zůstaň v klidu a poslouchej.
patient|Be patient, the doctor will be here soon.|Buď trpělivý, lékař tu bude brzy.
generous|My uncle is very generous.|Můj strýc je velmi štědrý.
selfish|Don't be so selfish!|Nebuď tak sobecký!
reliable|He is a very reliable worker.|Je to velmi spolehlivý pracovník.
sensible|That's a very sensible idea.|To je velmi rozumný nápad.
sensitive|She is very sensitive to criticism.|Je velmi citlivá na kritiku.
confident|He feels confident about the interview.|Na pohovor se cítí sebejistě.
creative|My daughter is very creative.|Moje dcera je velmi tvořivá.
curious|Children are naturally curious.|Děti jsou přirozeně zvědavé.
brave|The firefighter was very brave.|Hasič byl velmi statečný.
cheerful|She is always cheerful in the morning.|Ráno je vždycky veselá.
hard-working|My parents are very hard-working.|Moji rodiče jsou velmi pracovití.
ambitious|He is very ambitious and wants to be a manager.|Je velmi ctižádostivý a chce být manažerem.
wise|My grandfather was a wise man.|Můj dědeček byl moudrý muž.
stupid|It was a stupid mistake.|Byla to hloupá chyba.
silly|Don't be silly!|Nebuď hloupý!
gentle|Be gentle with the baby.|Buď na miminko jemný.
strict|Our maths teacher is very strict.|Náš učitel matematiky je velmi přísný.
fair|That's not fair!|To není spravedlivé!
environmentally friendly|We try to buy environmentally friendly products.|Snažíme se kupovat výrobky šetrné k přírodě.
pollution|Air pollution is a big problem in big cities.|Znečištění ovzduší je ve velkých městech velký problém.
climate|The climate here is mild.|Zdejší podnebí je mírné.
energy|Solar energy is becoming more popular.|Solární energie je čím dál oblíbenější.
rubbish|Please put the rubbish in the bin.|Dej prosím odpadky do koše.
plastic|We should use less plastic.|Měli bychom používat méně plastů.
earth|The Earth goes round the Sun.|Země obíhá kolem Slunce.
air|Let's go outside and get some fresh air.|Pojďme ven na čerstvý vzduch.
desert|The Sahara is the largest hot desert in the world.|Sahara je největší horká poušť na světě.
jungle|Many animals live in the jungle.|V džungli žije mnoho zvířat.
valley|The village lies in a green valley.|Vesnice leží v zeleném údolí.
sand|The children are playing in the sand.|Děti si hrají v písku.
rock|We sat on a big rock by the sea.|Seděli jsme na velké skále u moře.
leaf (leaves)|The leaves turn yellow in autumn.|Na podzim listy žloutnou.
branch|A bird is sitting on the branch.|Na větvi sedí pták.
root|This tree has very deep roots.|Tenhle strom má velmi hluboké kořeny.
seed|I planted some seeds in the garden.|Zasadil jsem na zahradě pár semínek.
wildlife|The park is full of wildlife.|Park je plný divoké zvěře.
species|This species of bird is very rare.|Tento druh ptáka je velmi vzácný.
nest|There is a bird's nest in the tree.|Na stromě je ptačí hnízdo.
wing|The bird has a broken wing.|Ten pták má zlomené křídlo.
tail|The dog is wagging its tail.|Pes vrtí ocasem.
fur|Our cat has soft white fur.|Naše kočka má měkkou bílou srst.
swallow|The swallows come back in spring.|Vlaštovky se vracejí na jaře.
wolf|Wolves live in groups.|Vlci žijí ve smečkách.
fox|A fox came into our garden last night.|Včera v noci nám na zahradu přišla liška.
hare|The hare runs very fast.|Zajíc běhá velmi rychle.
tortoise|Tortoises can live for over a hundred years.|Želvy se mohou dožít přes sto let.
shepherd|The shepherd looks after the sheep.|Pastýř se stará o ovce.
village square|There is a big tree in the village square.|Na návsi stojí velký strom.
area|This area is popular with tourists.|Tahle oblast je oblíbená u turistů.
region|The wine from this region is excellent.|Víno z tohoto kraje je vynikající.
suburb|We live in a quiet suburb.|Bydlíme na klidném předměstí.
centre|The hotel is in the centre of town.|Hotel je v centru města.
crowd|There was a huge crowd at the concert.|Na koncertě byl obrovský dav.
citizen|Every citizen has the right to vote.|Každý občan má volební právo.
society|We live in a modern society.|Žijeme v moderní společnosti.
community|We have a strong community in our village.|V naší vesnici máme silnou komunitu.
culture|I'm interested in British culture.|Zajímám se o britskou kulturu.
tradition|It's a tradition to eat carp at Christmas.|Na Vánoce je tradicí jíst kapra.
religion|Religion is important to many people.|Náboženství je pro mnoho lidí důležité.
politics|I'm not very interested in politics.|O politiku se moc nezajímám.
election|The election will be held in October.|Volby se budou konat v říjnu.
rights|Children have rights too.|I děti mají svá práva.
freedom|Freedom of speech is very important.|Svoboda slova je velmi důležitá.
poverty|Many people still live in poverty.|Mnoho lidí stále žije v chudobě.
charity|She gives money to charity every month.|Každý měsíc dává peníze na charitu.
equality|They are fighting for equality.|Bojují za rovnost.
violence|There is too much violence in films.|Ve filmech je příliš mnoho násilí.
thief|The thief stole my bike.|Zloděj mi ukradl kolo.
prison|He spent five years in prison.|Strávil pět let ve vězení.
court|The case went to court.|Případ šel k soudu.
judge|The judge listened to both sides.|Soudce vyslechl obě strany.
witness|Were there any witnesses to the accident?|Byli u té nehody nějací svědci?
evidence|There is no evidence that he did it.|Neexistuje žádný důkaz, že to udělal.
article|I read an interesting article about sleep.|Četl jsem zajímavý článek o spánku.
headline|The story was in all the headlines.|Ta zpráva byla na všech titulních stranách.
journalist|She works as a journalist for a newspaper.|Pracuje jako novinářka pro noviny.
reporter|A reporter interviewed the mayor.|Reportér udělal rozhovor se starostou.
channel|What's on the other channel?|Co dávají na druhém programu?
documentary|We watched a documentary about whales.|Dívali jsme se na dokument o velrybách.
advert|There are too many adverts on TV.|V televizi je příliš mnoho reklam.
social media|Teenagers spend hours on social media.|Teenageři tráví na sociálních sítích celé hodiny.
post (online)|Her post got a thousand likes.|Její příspěvek získal tisíc lajků.
comment|Thanks for your comment!|Díky za komentář!
account|I need to create a new account.|Musím si založit nový účet.
battery|My phone battery is low.|Baterie v telefonu je skoro vybitá.
charger|Can I borrow your charger?|Můžu si půjčit tvoji nabíječku?
device|You can use the app on any device.|Aplikaci můžeš používat na jakémkoli zařízení.
file|I saved the file on my desktop.|Uložil jsem soubor na plochu.
folder|Put all the photos in one folder.|Dej všechny fotky do jedné složky.
link|I'll send you the link.|Pošlu ti odkaz.
search engine|I use a search engine to find information.|K hledání informací používám vyhledávač.
software|The software needs to be updated.|Software je potřeba aktualizovat.
update|There's a new update for this app.|Pro tuhle aplikaci je nová aktualizace.
Wi-Fi|What's the Wi-Fi password?|Jaké je heslo k wifi?
signal|There's no signal in the mountains.|Na horách není signál.
data|The company collects data about its customers.|Firma shromažďuje data o svých zákaznících.
robot|In the future, robots will do many jobs.|V budoucnu budou mnoho prací dělat roboti.
machine|The coffee machine is broken.|Kávovar je rozbitý.
invention|The telephone was a great invention.|Telefon byl skvělý vynález.
equipment|You don't need special equipment for running.|Na běhání nepotřebuješ žádné zvláštní vybavení.
tool|You need the right tool for the job.|Na tu práci potřebuješ správný nástroj.
engine|The car's engine is making a strange noise.|Motor auta vydává divný zvuk.
wheel|We had to change the wheel.|Museli jsme vyměnit kolo.
diet|A healthy diet includes lots of vegetables.|Zdravá strava obsahuje hodně zeleniny.
exercise (noun)|Regular exercise is good for your heart.|Pravidelné cvičení prospívá srdci.
injury|He had a serious knee injury.|Měl vážné zranění kolena.
illness|She missed school because of illness.|Kvůli nemoci chyběla ve škole.
operation|The operation was successful.|Operace byla úspěšná.
treatment|The treatment takes several weeks.|Léčba trvá několik týdnů.
symptom|What are the symptoms of flu?|Jaké jsou příznaky chřipky?
prescription|You need a prescription for this medicine.|Na tenhle lék potřebujete recept.
ambulance|Call an ambulance!|Zavolejte sanitku!
emergency|In an emergency, call 112.|V nouzi volejte 112.
fitness|I go to the gym to improve my fitness.|Chodím do posilovny, abych si zlepšil kondici.
flu|Half of my class has got flu.|Polovina mé třídy má chřipku.
allergy|I have an allergy to cats.|Mám alergii na kočky.
bandage|The nurse put a bandage on my arm.|Sestra mi dala na ruku obvaz.
ingredient|What are the ingredients of this cake?|Jaké přísady jsou v tomhle dortu?
flavour|What flavour of ice cream would you like?|Jakou příchuť zmrzliny si dáš?
portion|The portions here are huge.|Porce jsou tady obrovské.
vegetarian|My sister has been vegetarian for ten years.|Moje sestra je vegetariánka už deset let.
spicy|Indian food is often very spicy.|Indické jídlo bývá často velmi pálivé.
raw|You can eat these vegetables raw.|Tuhle zeleninu můžeš jíst syrovou.
fried|I don't eat much fried food.|Moc smažených jídel nejím.
boiled|I'd like a boiled egg for breakfast.|K snídani bych si dal vařené vejce.
baked|We had baked potatoes for dinner.|K večeři jsme měli pečené brambory.
frozen|I bought some frozen vegetables.|Koupil jsem mraženou zeleninu.
tasty|The soup was very tasty.|Polévka byla velmi chutná.
pot|There's soup in the pot.|V hrnci je polévka.
tin|Open a tin of tomatoes.|Otevři plechovku rajčat.
packet|I bought a packet of biscuits.|Koupil jsem balíček sušenek.
slice|Would you like a slice of bread?|Dáš si plátek chleba?
loaf|A loaf of bread, please.|Bochník chleba, prosím.
fashion|She's very interested in fashion.|Velmi se zajímá o módu.
cotton|This shirt is made of cotton.|Tahle košile je z bavlny.
wool|My grandma knitted me a wool scarf.|Babička mi upletla vlněnou šálu.
leather|He bought a leather jacket.|Koupil si koženou bundu.
silk|She wore a silk dress.|Měla na sobě hedvábné šaty.
button|A button came off my coat.|Upadl mi knoflík z kabátu.
zip|The zip on my bag is broken.|Zip na mé tašce je rozbitý.
sleeve|The sleeves are too long.|Rukávy jsou moc dlouhé.
jewellery|She doesn't wear much jewellery.|Nenosí moc šperků.
necklace|He gave her a beautiful necklace.|Dal jí krásný náhrdelník.
earrings|These earrings belonged to my grandmother.|Tyhle náušnice patřily mé babičce.
apartment|We rent a small apartment in the city centre.|Pronajímáme si malý byt v centru.
landlord|Our landlord is going to repair the heating.|Náš pronajímatel opraví topení.
tenant|The tenants have to pay the rent on time.|Nájemníci musí platit nájem včas.
heating|The heating doesn't work.|Topení nefunguje.
electricity|The electricity bill is very high this month.|Účet za elektřinu je tento měsíc velmi vysoký.
gas|We cook with gas.|Vaříme na plynu.
ceiling|The ceiling in the old house is very high.|Strop ve starém domě je velmi vysoký.
basement|We keep our bikes in the basement.|Kola máme v suterénu.
gate|Please close the gate.|Zavřete prosím bránu.
fence|The dog jumped over the fence.|Pes přeskočil plot.
chimney|There is a bird on the chimney.|Na komíně sedí pták.
brick|The house is made of red brick.|Dům je z červených cihel.
wood|The table is made of wood.|Ten stůl je ze dřeva.
straw|The roof was made of straw.|Střecha byla ze slámy.
pump|I need a pump for my bike tyres.|Potřebuji pumpu na pneumatiky u kola.
tap|Turn off the tap!|Zavři kohoutek!
sink|The dishes are in the sink.|Nádobí je v dřezu.
drawer|The knives are in the top drawer.|Nože jsou v horním šuplíku.
blanket|Can I have an extra blanket?|Můžu dostat deku navíc?
statue|There is a statue of the king in the square.|Na náměstí stojí socha krále.
painting|This painting is very valuable.|Tenhle obraz je velmi cenný.
artist|He is a famous artist.|Je to slavný umělec.
poem|She wrote a poem for her mother.|Napsala báseň pro svou maminku.
poet|Shakespeare was a great poet.|Shakespeare byl velký básník.
author|Who is the author of this book?|Kdo je autorem této knihy?
character|The main character of the book is a young girl.|Hlavní postavou knihy je mladá dívka.
plot|The plot of the film was very complicated.|Děj filmu byl velmi složitý.
scene|This is my favourite scene in the film.|Tohle je moje oblíbená scéna ve filmu.
audience|The audience loved the show.|Publiku se představení moc líbilo.
stage|The actors came on stage.|Herci přišli na jeviště.
performance|Her performance was excellent.|Její výkon byl vynikající.
instrument|Do you play an instrument?|Hraješ na nějaký nástroj?
drum|My son plays the drums.|Můj syn hraje na bicí.
violin|She has played the violin since she was six.|Hraje na housle od šesti let.
adventure|Our trip was a real adventure.|Náš výlet byl skutečné dobrodružství.
fairy tale|My grandma used to tell me fairy tales.|Babička mi vyprávěla pohádky.
legend|There is an old legend about this castle.|O tomto hradu existuje stará legenda.
prince|The prince lived in a big castle.|Princ žil ve velkém hradu.
princess|The little girl wants to be a princess.|Malá holčička chce být princeznou.
king|The king ruled the country for forty years.|Král vládl zemi čtyřicet let.
queen|The queen visited our town.|Královna navštívila naše město.
angel|There is an angel on top of the Christmas tree.|Na špičce vánočního stromku je anděl.
ghost|Do you believe in ghosts?|Věříš na duchy?
amount|A large amount of money was stolen.|Byla ukradena velká částka peněz.
average|The average age of our students is twenty.|Průměrný věk našich studentů je dvacet let.
choice|You have no choice.|Nemáš na výběr.
condition|The car is in good condition.|Auto je v dobrém stavu.
difference|What's the difference between these two words?|Jaký je rozdíl mezi těmito dvěma slovy?
direction|Are we going in the right direction?|Jdeme správným směrem?
distance|The distance from here to the beach is two kilometres.|Vzdálenost odsud na pláž je dva kilometry.
event|The concert was the biggest event of the year.|Koncert byl největší událostí roku.
habit|Smoking is a bad habit.|Kouření je zlozvyk.
level|What level is your English?|Jakou úroveň má tvoje angličtina?
mixture|Pour the mixture into a bowl.|Nalij směs do mísy.
opportunity|This is a great opportunity for you.|To je pro tebe skvělá příležitost.
pair|I need a new pair of shoes.|Potřebuji nový pár bot.
permission|You need permission to take photos here.|Na focení tady potřebujete povolení.
purpose|What is the purpose of your visit?|Jaký je účel vaší návštěvy?
quality|The quality of the food is excellent.|Kvalita jídla je vynikající.
quantity|We bought a large quantity of paper.|Koupili jsme velké množství papíru.
reaction|What was his reaction?|Jaká byla jeho reakce?
situation|It's a difficult situation.|Je to těžká situace.
solution|We need to find a solution.|Musíme najít řešení.
space|There isn't enough space in the car.|V autě není dost místa.
style|I like your style.|Líbí se mi tvůj styl.
surface|The surface of the table is very smooth.|Povrch stolu je velmi hladký.
system|The school has a new computer system.|Škola má nový počítačový systém.
topic|What's the topic of your presentation?|Jaké je téma tvé prezentace?
truth|Tell me the truth.|Řekni mi pravdu.
type (noun)|What type of music do you like?|Jaký typ hudby máš rád?
value|The value of the house has increased.|Hodnota domu vzrostla.
view|The view from the hotel was amazing.|Výhled z hotelu byl úžasný.
weight|I want to lose weight.|Chci zhubnout.
height|What's your height?|Jakou máš výšku?
length|What's the length of the room?|Jakou délku má místnost?
width|Measure the width of the window.|Změř šířku okna.
shape|The cake is in the shape of a heart.|Dort má tvar srdce.
circle|Draw a circle on the paper.|Nakresli na papír kruh.
line|Draw a straight line.|Nakresli rovnou čáru.
edge|Don't stand too close to the edge.|Nestůj moc blízko okraje.
row|We sat in the front row.|Seděli jsme v první řadě.
accurate|The information was not accurate.|Ta informace nebyla přesná.
active|My grandmother is very active for her age.|Moje babička je na svůj věk velmi aktivní.
available|Is this room available tonight?|Je tento pokoj dnes v noci volný?
basic|I only have a basic knowledge of German.|Mám jen základní znalost němčiny.
brief|He gave a brief speech.|Pronesl krátký projev.
certain|Are you certain about that?|Jsi si tím jistý?
common|Smith is a very common name in England.|Smith je v Anglii velmi běžné jméno.
complicated|The instructions are very complicated.|Ten návod je velmi složitý.
correct|All your answers are correct.|Všechny tvoje odpovědi jsou správné.
current|What is the current situation?|Jaká je současná situace?
direct|Is there a direct flight to New York?|Je nějaký přímý let do New Yorku?
electric|We have an electric car.|Máme elektrické auto.
enormous|They live in an enormous house.|Bydlí v obrovském domě.
exact|What's the exact time?|Kolik je přesně hodin?
excellent|You did an excellent job.|Odvedl jsi vynikající práci.
exciting|The match was very exciting.|Zápas byl velmi napínavý.
extra|Can I have an extra pillow?|Můžu dostat polštář navíc?
fantastic|We had a fantastic time in Spain.|Ve Španělsku jsme se měli fantasticky.
fit|My dad is very fit for his age.|Můj táta je na svůj věk ve velmi dobré kondici.
foreign|How many foreign languages do you speak?|Kolika cizími jazyky mluvíš?
fresh air|I need some fresh air.|Potřebuji čerstvý vzduch.
general|This is a general rule.|To je obecné pravidlo.
huge|They have a huge garden.|Mají obrovskou zahradu.
ideal|This is the ideal place for a holiday.|Tohle je ideální místo na dovolenou.
international|It's an international school.|Je to mezinárodní škola.
local|We bought vegetables at the local market.|Zeleninu jsme koupili na místním trhu.
lucky|You're lucky to have such good friends.|Máš štěstí, že máš tak dobré přátele.
abandon|They had to abandon the car in the snow.|Museli nechat auto ve sněhu.
absorb|Plants absorb water through their roots.|Rostliny vstřebávají vodu kořeny.
accuse|He was accused of stealing the money.|Byl obviněn z krádeže peněz.
acknowledge|She acknowledged that she had made a mistake.|Uznala, že udělala chybu.
acquire|She acquired a good knowledge of German during her stay.|Během pobytu získala dobrou znalost němčiny.
adapt|Children adapt quickly to new situations.|Děti se rychle přizpůsobují novým situacím.
adjust|You can adjust the height of the chair.|Výšku židle si můžete upravit.
admire|I really admire her courage.|Opravdu obdivuji její odvahu.
adopt|They adopted a little girl from Vietnam.|Adoptovali malou holčičku z Vietnamu.
analyse|We need to analyse the results carefully.|Musíme výsledky pečlivě analyzovat.
announce|The company announced its new product yesterday.|Firma včera oznámila svůj nový výrobek.
anticipate|We don't anticipate any problems.|Nepředpokládáme žádné problémy.
appeal|The police have appealed for witnesses.|Policie vyzvala svědky, aby se přihlásili.
appoint|She was appointed head of the department.|Byla jmenována vedoucí oddělení.
appreciate|I really appreciate your help.|Opravdu si cením tvé pomoci.
approach|As we approached the town, it started to rain.|Když jsme se blížili k městu, začalo pršet.
approve|The plan was approved by the council.|Plán schválila rada.
assess|The teacher assesses each student individually.|Učitel hodnotí každého studenta individuálně.
assume|I assume you've already heard the news.|Předpokládám, že už jsi tu zprávu slyšel.
assure|I can assure you that everything is fine.|Můžu vás ujistit, že je všechno v pořádku.
attach|I've attached my CV to the email.|K e-mailu jsem přiložil svůj životopis.
attempt|He attempted to climb the mountain alone.|Pokusil se vylézt na horu sám.
attract|The festival attracts thousands of visitors.|Festival přitahuje tisíce návštěvníků.
bear (bore)|I can't bear this noise any longer.|Ten hluk už nevydržím.
beg|He begged her to stay.|Prosil ji, aby zůstala.
bend (bent)|Bend your knees when you lift something heavy.|Když zvedáš něco těžkého, pokrč kolena.
bet|I bet you can't do it!|Vsadím se, že to nedokážeš!
blame|Don't blame me for your mistakes.|Neobviňuj mě ze svých chyb.
bless|Bless you!|Na zdraví!
boast|He's always boasting about his car.|Pořád se chlubí svým autem.
bounce|The ball bounced off the wall.|Míč se odrazil od zdi.
bury|The dog buried a bone in the garden.|Pes zakopal na zahradě kost.
calculate|Can you calculate the total cost?|Můžeš vypočítat celkové náklady?
capture|The photo captures the beauty of the mountains.|Fotografie zachycuje krásu hor.
cease|The company ceased trading last year.|Firma loni ukončila činnost.
challenge|He challenged me to a game of chess.|Vyzval mě na partii šachů.
claim|He claims that he saw a UFO.|Tvrdí, že viděl UFO.
clarify|Could you clarify what you mean?|Mohl byste objasnit, co máte na mysli?
collapse|The old bridge collapsed during the storm.|Starý most se během bouře zřítil.
commit|He committed a serious crime.|Spáchal závažný trestný čin.
communicate|We communicate mainly by email.|Komunikujeme hlavně e-mailem.
compete|Twenty teams will compete for the title.|O titul bude soutěžit dvacet týmů.
conclude|The report concludes that the plan is too expensive.|Zpráva dochází k závěru, že plán je příliš drahý.
conduct|The survey was conducted last spring.|Průzkum byl proveden loni na jaře.
confess|He confessed to the crime.|K činu se přiznal.
confront|We have to confront the problem.|Musíme se tomu problému postavit.
consist|The team consists of five people.|Tým se skládá z pěti lidí.
construct|They are constructing a new bridge.|Staví nový most.
consume|Older cars consume more fuel.|Starší auta spotřebovávají víc paliva.
contain|This drink contains a lot of sugar.|Tenhle nápoj obsahuje hodně cukru.
contribute|Everyone contributed to the success of the project.|Každý přispěl k úspěchu projektu.
convince|She convinced me to apply for the job.|Přesvědčila mě, abych se o tu práci ucházel.
cope|How do you cope with stress?|Jak zvládáš stres?
criticise|The film was criticised for being too long.|Film byl kritizován za to, že je příliš dlouhý.
dare|I didn't dare to tell him the truth.|Neodvážil jsem se mu říct pravdu.
declare|The government declared a state of emergency.|Vláda vyhlásila výjimečný stav.
decline|She declined the invitation politely.|Pozvání zdvořile odmítla.
decrease|The number of smokers has decreased.|Počet kuřáků klesl.
defeat|Our team defeated the champions.|Náš tým porazil šampiony.
defend|You need to defend your opinion.|Musíš svůj názor obhájit.
define|How would you define success?|Jak bys definoval úspěch?
demand|The workers are demanding higher wages.|Dělníci požadují vyšší mzdy.
deny|He denied everything.|Všechno popřel.
deserve|You deserve a break.|Zasloužíš si pauzu.
detect|The test can detect the disease early.|Test dokáže nemoc odhalit včas.
determine|Your genes determine the colour of your eyes.|Geny určují barvu očí.
devote|She devoted her life to helping others.|Zasvětila svůj život pomoci druhým.
disappoint|I'm sorry to disappoint you.|Promiň, že tě zklamu.
distinguish|Can you distinguish between the twins?|Rozeznáš ta dvojčata od sebe?
distribute|The food was distributed to the poor.|Jídlo bylo rozděleno chudým.
disturb|Please do not disturb.|Prosím nerušit.
dominate|One company dominates the market.|Trh ovládá jedna firma.
doubt|I doubt that he will come.|Pochybuji, že přijde.
emerge|New problems emerged during the project.|Během projektu se objevily nové problémy.
emphasise|The teacher emphasised the importance of practice.|Učitel zdůraznil důležitost procvičování.
enable|The new software enables us to work faster.|Nový software nám umožňuje pracovat rychleji.
engage|The teacher tries to engage all the students.|Učitel se snaží zapojit všechny studenty.
ensure|Please ensure that all windows are closed.|Zajistěte prosím, aby byla všechna okna zavřená.
establish|The company was established in 1990.|Firma byla založena v roce 1990.
estimate|We estimate that the work will take two weeks.|Odhadujeme, že práce bude trvat dva týdny.
evaluate|We need to evaluate the results of the project.|Musíme vyhodnotit výsledky projektu.
examine|The doctor examined my throat.|Lékař mi prohlédl krk.
exceed|The cost exceeded our budget.|Náklady překročily náš rozpočet.
exchange|We exchanged phone numbers.|Vyměnili jsme si telefonní čísla.
exclude|Some players were excluded from the team.|Někteří hráči byli z týmu vyloučeni.
expand|The company plans to expand into Asia.|Firma plánuje expandovat do Asie.
explode|The bomb exploded in the night.|Bomba vybuchla v noci.
expose|The article exposed the scandal.|Článek odhalil skandál.
extend|We decided to extend our stay by two days.|Rozhodli jsme se prodloužit pobyt o dva dny.
fade|The colours have faded in the sun.|Barvy na slunci vybledly.
float|Leaves were floating on the water.|Na vodě pluly listy.
focus|Try to focus on one thing at a time.|Zkus se soustředit vždy jen na jednu věc.
forbid (forbade)|Her father forbade her to go out.|Otec jí zakázal chodit ven.
force|Nobody forced you to come.|Nikdo tě nenutil přijít.
gain|She gained a lot of experience abroad.|V zahraničí získala spoustu zkušeností.
gather|A crowd gathered in the square.|Na náměstí se shromáždil dav.
generate|Wind turbines generate electricity.|Větrné turbíny vyrábějí elektřinu.
glance|She glanced at her watch.|Letmo pohlédla na hodinky.
grab|He grabbed his coat and ran out.|Popadl kabát a vyběhl ven.
grant|The bank granted us a loan.|Banka nám poskytla úvěr.
handle|She handled the situation very well.|Situaci zvládla velmi dobře.
hesitate|Don't hesitate to contact me.|Neváhejte mě kontaktovat.
highlight|The report highlights the need for change.|Zpráva zdůrazňuje potřebu změny.
ignore|He completely ignored my advice.|Moji radu úplně ignoroval.
illustrate|Let me illustrate this with an example.|Dovolte mi to ilustrovat na příkladu.
imply|Are you implying that I'm lying?|Naznačuješ, že lžu?
impose|The government imposed a new tax.|Vláda zavedla novou daň.
impress|She impressed everyone with her speech.|Svým projevem na všechny zapůsobila.
indicate|The results indicate a clear trend.|Výsledky ukazují jasný trend.
inherit|He inherited the house from his grandparents.|Dům zdědil po prarodičích.
insist|She insisted on paying for dinner.|Trvala na tom, že večeři zaplatí.
inspire|Her story inspired many young people.|Její příběh inspiroval mnoho mladých lidí.
install|I need to install the new version.|Musím nainstalovat novou verzi.
intend|What do you intend to do after university?|Co máš v úmyslu dělat po univerzitě?
interrupt|Sorry to interrupt, but there's a phone call for you.|Promiňte, že ruším, ale máte telefon.
invest|They invested all their savings in the business.|Investovali všechny úspory do podnikání.
investigate|The police are investigating the accident.|Policie nehodu vyšetřuje.
involve|The job involves a lot of travelling.|Ta práce zahrnuje hodně cestování.
justify|How can you justify such a high price?|Jak můžete ospravedlnit tak vysokou cenu?
launch|The company launched a new app.|Firma spustila novou aplikaci.
lean|Don't lean on the door.|Neopírej se o dveře.
maintain|It's important to maintain a healthy weight.|Je důležité udržovat si zdravou váhu.
negotiate|We are negotiating a new contract.|Vyjednáváme novou smlouvu.
neglect|The garden has been neglected for years.|Zahrada byla léta zanedbávaná.
obey|Soldiers must obey orders.|Vojáci musí poslouchat rozkazy.
object|Does anyone object to this plan?|Má někdo námitky proti tomuto plánu?
observe|Scientists observed the birds for a year.|Vědci pozorovali ptáky celý rok.
obtain|You need to obtain a visa first.|Nejdřív musíte získat vízum.
occupy|The building is occupied by three companies.|V budově sídlí tři firmy.
occur|The accident occurred at about midnight.|Nehoda se stala kolem půlnoci.
oppose|Many people oppose the new law.|Mnoho lidí je proti novému zákonu.
overcome|She overcame many difficulties.|Překonala mnoho obtíží.
owe|I owe you twenty pounds.|Dlužím ti dvacet liber.
participate|All students must participate in the project.|Všichni studenti se musí zapojit do projektu.
persuade|I persuaded him to come with us.|Přemluvil jsem ho, aby šel s námi.
postpone|The meeting has been postponed until Friday.|Porada byla odložena na pátek.
praise|The teacher praised her for her good work.|Učitel ji pochválil za dobrou práci.
preserve|We must preserve our old buildings.|Musíme zachovat naše staré budovy.
proceed|Please proceed to gate 12.|Pokračujte prosím k bráně 12.
promote|He was promoted to manager.|Byl povýšen na manažera.
propose|He proposed to her on the beach.|Požádal ji o ruku na pláži.
pursue|She wants to pursue a career in law.|Chce se věnovat kariéře v právu.
quote|He quoted a famous writer in his speech.|Ve svém projevu citoval slavného spisovatele.
recall|I can't recall his name.|Nemůžu si vybavit jeho jméno.
recover|It took him weeks to recover from the flu.|Trvalo mu týdny, než se zotavil z chřipky.
reflect|The lake reflects the mountains.|V jezeře se odrážejí hory.
regret|I regret not studying harder.|Lituji, že jsem se neučil víc.
reject|My application was rejected.|Moje žádost byla zamítnuta.
release|The band released a new album.|Kapela vydala nové album.
rely|You can always rely on me.|Vždycky se na mě můžeš spolehnout.
remain|Please remain seated.|Zůstaňte prosím sedět.
remind|Remind me to call my mother.|Připomeň mi, abych zavolal mámě.
represent|She represents her country at the Olympics.|Reprezentuje svou zemi na olympiádě.
resign|The minister resigned after the scandal.|Ministr po skandálu odstoupil.
resist|I couldn't resist eating another piece of cake.|Nemohl jsem odolat dalšímu kousku dortu.
resolve|The problem was resolved quickly.|Problém byl rychle vyřešen.
restore|They restored the old castle.|Starý hrad zrekonstruovali.
reveal|He finally revealed the truth.|Nakonec odhalil pravdu.
satisfy|Nothing satisfies him.|Nic ho neuspokojí.
scream|She screamed when she saw the spider.|Když uviděla pavouka, vykřikla.
seek (sought)|Many people sought help from the charity.|Mnoho lidí hledalo pomoc u charity.
select|Select the language you want.|Vyberte požadovaný jazyk.
settle|They settled in a small village.|Usadili se v malé vesnici.
shift|The focus has shifted to online sales.|Pozornost se přesunula k online prodeji.
split (split)|We split the bill.|Účet jsme si rozdělili.
stare|Don't stare at people!|Nezírej na lidi!
strengthen|Exercise strengthens your muscles.|Cvičení posiluje svaly.
stretch|Stretch your arms above your head.|Protáhni si ruce nad hlavu.
struggle|She struggled to find a job.|Těžko hledala práci.
submit|Please submit your application by Friday.|Svou přihlášku prosím odevzdejte do pátku.
suit|That colour really suits you.|Ta barva ti opravdu sluší.
surround|The house is surrounded by trees.|Dům je obklopený stromy.
suspect|The police suspect that he stole the car.|Policie ho podezírá, že ukradl auto.
swear (swore)|He swore that he would never do it again.|Přísahal, že to už nikdy neudělá.
tend|I tend to eat too much when I'm stressed.|Když jsem ve stresu, mívám sklon jíst příliš.
threaten|He threatened to call the police.|Vyhrožoval, že zavolá policii.
tolerate|I won't tolerate this behaviour.|Takové chování nebudu tolerovat.
transform|The old factory was transformed into a museum.|Stará továrna byla přeměněna na muzeum.
undergo|He had to undergo an operation.|Musel podstoupit operaci.
unite|The tragedy united the whole country.|Tragédie sjednotila celou zemi.
urge|The doctor urged him to stop smoking.|Lékař na něj naléhal, aby přestal kouřit.
vary|Prices vary from shop to shop.|Ceny se v jednotlivých obchodech liší.
whisper|She whispered something in my ear.|Pošeptala mi něco do ucha.
withdraw|I need to withdraw some cash.|Potřebuji vybrat nějakou hotovost.
bring up|She was brought up by her grandparents.|Vychovali ji prarodiče.
carry on|Carry on, I'm listening.|Pokračuj, poslouchám.
come up with|She came up with a great idea.|Přišla se skvělým nápadem.
cut down on|I'm trying to cut down on coffee.|Snažím se omezit kávu.
end up|We ended up staying at home.|Nakonec jsme zůstali doma.
fall out|They fell out over money.|Pohádali se kvůli penězům.
figure out|I can't figure out how this works.|Nemůžu přijít na to, jak to funguje.
get over|It took her a long time to get over the divorce.|Trvalo jí dlouho, než se vzpamatovala z rozvodu.
give in|My parents finally gave in and bought me a dog.|Rodiče nakonec povolili a koupili mi psa.
hold on|Hold on, I'll be back in a minute.|Počkej, za minutu jsem zpátky.
look into|We will look into your complaint.|Vaši stížnost prošetříme.
look up to|I've always looked up to my older brother.|Vždycky jsem vzhlížel ke svému staršímu bratrovi.
make up|He made up an excuse.|Vymyslel si výmluvu.
point out|She pointed out a mistake in my essay.|Upozornila mě na chybu v mé slohové práci.
put off|Don't put off your homework until tomorrow.|Neodkládej domácí úkol na zítřek.
put up with|I can't put up with his behaviour any more.|Jeho chování už nemůžu snášet.
run into|I ran into an old friend in town.|Ve městě jsem narazil na starého kamaráda.
show off|He likes to show off his new car.|Rád se předvádí se svým novým autem.
take after|She takes after her mother.|Je po mamince.
take over|A big company took over our firm.|Naši firmu převzala velká společnost.
turn down|She turned down the job offer.|Nabídku práce odmítla.
turn out|The party turned out to be great fun.|Večírek se ukázal jako skvělá zábava.
work out|I work out at the gym three times a week.|Třikrát týdně cvičím v posilovně.
break down|Our car broke down on the motorway.|Naše auto se porouchalo na dálnici.
break up|They broke up after three years.|Po třech letech se rozešli.
abuse of power|The minister was accused of abuse of power.|Ministr byl obviněn ze zneužití moci.
achievement|Winning the prize was a great achievement.|Získání ceny byl velký úspěch.
advantage|One advantage of living here is the low cost.|Jednou z výhod bydlení tady jsou nízké náklady.
disadvantage|The main disadvantage is the noise.|Hlavní nevýhodou je hluk.
agreement|We finally reached an agreement.|Konečně jsme dospěli k dohodě.
aim|The aim of the project is to help young people.|Cílem projektu je pomoct mladým lidem.
alternative|Is there an alternative to this plan?|Existuje k tomuto plánu alternativa?
analysis|The analysis shows a clear trend.|Analýza ukazuje jasný trend.
anxiety|Many students suffer from anxiety before exams.|Mnoho studentů trpí před zkouškami úzkostí.
appearance|She changed her appearance completely.|Úplně změnila svůj vzhled.
approval|We need the approval of the director.|Potřebujeme souhlas ředitele.
argument|They had an argument about money.|Pohádali se kvůli penězům.
aspect|We need to consider every aspect of the problem.|Musíme zvážit každé hledisko problému.
assumption|Your assumption is wrong.|Tvůj předpoklad je chybný.
atmosphere|The restaurant has a friendly atmosphere.|Restaurace má přátelskou atmosféru.
attitude|He has a very positive attitude to life.|Má velmi pozitivní postoj k životu.
authority|The local authorities closed the road.|Místní úřady silnici uzavřely.
awareness|The campaign raised awareness of the problem.|Kampaň zvýšila povědomí o problému.
background|People from different backgrounds work here.|Pracují tu lidé s různým původem.
balance|It's important to find a balance between work and life.|Je důležité najít rovnováhu mezi prací a životem.
behaviour|His behaviour at the party was terrible.|Jeho chování na večírku bylo hrozné.
belief|It's a common belief that cats have nine lives.|Je rozšířené přesvědčení, že kočky mají devět životů.
benefit|Regular exercise has many benefits.|Pravidelné cvičení má mnoho výhod.
burden|He didn't want to be a burden to his family.|Nechtěl být pro rodinu břemenem.
campaign|The campaign against smoking was successful.|Kampaň proti kouření byla úspěšná.
capacity|The stadium has a capacity of 50,000.|Stadion má kapacitu 50 000 lidí.
cause|What was the cause of the fire?|Co bylo příčinou požáru?
characteristic|Patience is one of her best characteristics.|Trpělivost je jedním z jejích nejlepších rysů.
circumstance|Under no circumstances should you open this door.|Za žádných okolností neotvírejte tyto dveře.
professional network|A strong professional network can help your career.|Silná profesní síť kontaktů může pomoct vaší kariéře.
commitment|The job requires a lot of commitment.|Ta práce vyžaduje velké nasazení.
comparison|In comparison with last year, sales are higher.|Ve srovnání s loňským rokem jsou tržby vyšší.
complaint|We received a complaint from a customer.|Dostali jsme stížnost od zákazníka.
concept|The concept of time is different in every culture.|Pojetí času je v každé kultuře jiné.
concern|There is growing concern about air pollution.|Rostou obavy ze znečištění ovzduší.
conclusion|What conclusion did you come to?|K jakému závěru jsi dospěl?
conflict|There is a conflict between the two departments.|Mezi oběma odděleními je konflikt.
consequence|You have to accept the consequences.|Musíš přijmout následky.
contrast|There is a big contrast between rich and poor.|Mezi bohatými a chudými je velký kontrast.
contribution|Thank you for your contribution.|Děkujeme za váš příspěvek.
crisis|The country is going through an economic crisis.|Země prochází hospodářskou krizí.
criticism|He doesn't take criticism well.|Kritiku nenese dobře.
debate|There was a heated debate about the new law.|O novém zákonu proběhla vášnivá debata.
democracy|Free elections are essential in a democracy.|Svobodné volby jsou v demokracii nezbytné.
description|Can you give me a description of the man?|Můžete mi toho muže popsat?
development|The development of the new drug took ten years.|Vývoj nového léku trval deset let.
dignity|Everyone deserves to be treated with dignity.|Každý si zaslouží důstojné zacházení.
disaster|The holiday was a complete disaster.|Dovolená byla naprostá katastrofa.
discipline|Learning a language requires discipline.|Učení se jazyka vyžaduje disciplínu.
discovery|The discovery of penicillin changed medicine.|Objev penicilinu změnil medicínu.
discrimination|Discrimination at work is illegal.|Diskriminace v práci je nezákonná.
disease|Heart disease is a common cause of death.|Nemoci srdce jsou častou příčinou úmrtí.
economy|The economy is growing slowly.|Ekonomika roste pomalu.
effect|The medicine had no effect.|Lék neměl žádný účinek.
efficiency|We need to improve the efficiency of our system.|Musíme zlepšit účinnost našeho systému.
element|Trust is an important element of any relationship.|Důvěra je důležitým prvkem každého vztahu.
emphasis|The school puts emphasis on languages.|Škola klade důraz na jazyky.
entertainment|There's plenty of entertainment for children.|Pro děti je tu spousta zábavy.
environmental protection|Environmental protection should be a priority.|Ochrana životního prostředí by měla být prioritou.
evolution|Darwin's theory of evolution is well known.|Darwinova evoluční teorie je dobře známá.
exception|There is an exception to every rule.|Každé pravidlo má výjimku.
existence|The museum's existence is in danger.|Existence muzea je v ohrožení.
expectation|The film didn't meet my expectations.|Film nesplnil moje očekávání.
expense|We can't afford such an expense.|Takový výdaj si nemůžeme dovolit.
explanation|There must be a simple explanation.|Musí existovat jednoduché vysvětlení.
extent|To some extent, I agree with you.|Do jisté míry s tebou souhlasím.
failure|The project was a complete failure.|Projekt byl naprostým neúspěchem.
feature|The phone has many useful features.|Telefon má mnoho užitečných funkcí.
finding|The findings of the study were surprising.|Zjištění studie byla překvapivá.
foundation|Trust is the foundation of a good relationship.|Důvěra je základem dobrého vztahu.
framework|We need a clear framework for the project.|Potřebujeme jasný rámec projektu.
function|What is the function of this button?|Jakou funkci má tohle tlačítko?
generation|The older generation doesn't understand social media.|Starší generace nerozumí sociálním sítím.
globalisation|Globalisation has changed the way we work.|Globalizace změnila způsob, jakým pracujeme.
goal|What is your main goal this year?|Jaký je tvůj hlavní cíl na tento rok?
growth|The country has seen strong economic growth.|Země zažila silný hospodářský růst.
guilt|She felt a strong sense of guilt.|Cítila silný pocit viny.
harm|A little sun won't do you any harm.|Trocha slunce ti neublíží.
heritage|The old town is part of our cultural heritage.|Staré město je součástí našeho kulturního dědictví.
identity|Language is an important part of our identity.|Jazyk je důležitou součástí naší identity.
impact|Social media has a big impact on young people.|Sociální sítě mají velký dopad na mladé lidi.
impression|She made a good impression at the interview.|Na pohovoru udělala dobrý dojem.
improvement|There has been a big improvement in your English.|Tvoje angličtina se výrazně zlepšila.
independence|The country gained independence in 1918.|Země získala nezávislost v roce 1918.
inequality|Inequality between rich and poor is growing.|Nerovnost mezi bohatými a chudými roste.
inflation|Inflation has made everything more expensive.|Inflace všechno zdražila.
initiative|She took the initiative and organised the trip.|Chopila se iniciativy a zorganizovala výlet.
innovation|The company is known for innovation.|Firma je známá inovacemi.
insight|The book gives an interesting insight into his life.|Kniha poskytuje zajímavý vhled do jeho života.
inspiration|Nature is a great source of inspiration.|Příroda je skvělým zdrojem inspirace.
institution|The university is a respected institution.|Univerzita je respektovaná instituce.
intention|I have no intention of moving.|Nemám v úmyslu se stěhovat.
interaction|The game encourages interaction between players.|Hra podporuje interakci mezi hráči.
investment|Buying a house is a big investment.|Koupě domu je velká investice.
issue|Climate change is a global issue.|Změna klimatu je celosvětový problém.
life journey|Every experience is part of our life journey.|Každá zkušenost je součástí životní cesty.
justice|They are fighting for justice.|Bojují za spravedlnost.
labour|The cost of labour is high in this country.|Náklady na práci jsou v této zemi vysoké.
landscape|The landscape in Scotland is breathtaking.|Krajina ve Skotsku bere dech.
leadership|The team needs strong leadership.|Tým potřebuje silné vedení.
lifestyle|He has a very healthy lifestyle.|Má velmi zdravý životní styl.
limit|There is a speed limit of 50 km/h in town.|Ve městě platí omezení rychlosti na 50 km/h.
loyalty|Dogs are famous for their loyalty.|Psi jsou známí svou věrností.
majority|The majority of students passed the exam.|Většina studentů zkoušku udělala.
minority|Only a minority of people voted against it.|Proti hlasovala jen menšina lidí.
mechanism|The mechanism of the clock is very old.|Mechanismus hodin je velmi starý.
misery|The war brought misery to millions.|Válka přinesla utrpení milionům lidí.
motivation|I've lost my motivation to study.|Ztratil jsem motivaci ke studiu.
movement|The green movement is growing.|Zelené hnutí roste.
myth|It's a myth that bats are blind.|Je to mýtus, že netopýři jsou slepí.
necessity|A car is a necessity in the countryside.|Auto je na venkově nutnost.
neighbourhood watch|Our street has a neighbourhood watch.|V naší ulici funguje sousedská hlídka.
obligation|You are under no obligation to buy anything.|Nejste povinni nic kupovat.
obstacle|Language can be an obstacle to integration.|Jazyk může být překážkou integrace.
occasion|We only use the good plates on special occasions.|Dobré talíře používáme jen při zvláštních příležitostech.
outcome|We are waiting for the outcome of the election.|Čekáme na výsledek voleb.
pattern|There is a pattern in his behaviour.|V jeho chování je určitý vzorec.
perception|Our perception of time changes as we get older.|S přibývajícím věkem se mění naše vnímání času.
perspective|Try to see it from my perspective.|Zkus se na to podívat z mého pohledu.
phenomenon|Social media is a relatively new phenomenon.|Sociální sítě jsou poměrně nový jev.
philosophy|My philosophy is to enjoy every day.|Moje životní filozofie je užívat si každý den.
policy|The company has a strict policy on smoking.|Firma má přísné zásady ohledně kouření.
possibility|There's a possibility that it will rain.|Je možné, že bude pršet.
potential|She has great potential as a singer.|Jako zpěvačka má velký potenciál.
power|The president has a lot of power.|Prezident má velkou moc.
pressure|She works well under pressure.|Pod tlakem pracuje dobře.
principle|It's against my principles.|To je proti mým zásadám.
priority|Safety is our top priority.|Bezpečnost je naší nejvyšší prioritou.
privacy|Everyone has the right to privacy.|Každý má právo na soukromí.
procedure|What is the procedure for applying?|Jaký je postup podání přihlášky?
process|Learning a language is a long process.|Učení se jazyka je dlouhý proces.
proof|Do you have any proof?|Máš nějaký důkaz?
property|The police found the stolen property.|Policie našla ukradený majetek.
proportion|A large proportion of students live at home.|Velká část studentů bydlí doma.
proposal|The council rejected the proposal.|Rada návrh zamítla.
prospect|The job offers good prospects for promotion.|Ta práce nabízí dobré vyhlídky na povýšení.
protest|Thousands of people joined the protest.|K protestu se připojily tisíce lidí.
psychology|She is studying psychology at university.|Studuje psychologii na univerzitě.
range|The shop sells a wide range of products.|Obchod prodává širokou škálu výrobků.
reality|The reality is different from what we expected.|Skutečnost je jiná, než jsme čekali.
recognition|She received recognition for her work.|Za svou práci získala uznání.
recovery|We wish you a quick recovery.|Přejeme vám rychlé zotavení.
reform|The government is planning a reform of the health system.|Vláda plánuje reformu zdravotnictví.
relief|What a relief!|To je úleva!
reputation|The restaurant has an excellent reputation.|Restaurace má vynikající pověst.
resource|Water is a precious resource.|Voda je vzácný zdroj.
responsibility|Taking care of a pet is a big responsibility.|Péče o domácího mazlíčka je velká odpovědnost.
revolution|The Velvet Revolution took place in 1989.|Sametová revoluce proběhla v roce 1989.
reward|There is a reward for finding the lost dog.|Za nalezení ztraceného psa je odměna.
risk|There is a risk of flooding.|Hrozí povodně.
role|Parents play an important role in education.|Rodiče hrají ve vzdělávání důležitou roli.
sacrifice|Her parents made many sacrifices for her.|Rodiče pro ni přinesli mnoho obětí.
safety|For your own safety, wear a helmet.|Pro vlastní bezpečnost noste helmu.
scale|On a scale from one to ten, how happy are you?|Na stupnici od jedné do deseti, jak jsi šťastný?
security|Security at the airport is very strict.|Bezpečnostní kontroly na letišti jsou velmi přísné.
sense|He has a good sense of humour.|Má dobrý smysl pro humor.
sequence|Put the pictures in the right sequence.|Seřaď obrázky ve správném pořadí.
shortage|There is a shortage of doctors in rural areas.|Na venkově je nedostatek lékařů.
significance|The significance of this discovery is enormous.|Význam tohoto objevu je obrovský.
source|What is the source of this information?|Jaký je zdroj této informace?
status|Owning a car was once a status symbol.|Vlastnit auto bylo kdysi symbolem postavení.
strategy|We need a new marketing strategy.|Potřebujeme novou marketingovou strategii.
strength|Patience is one of her greatest strengths.|Trpělivost je jednou z jejích největších předností.
structure|The structure of the essay is clear.|Struktura slohové práce je jasná.
substance|This substance is dangerous.|Tahle látka je nebezpečná.
suggestion|Do you have any suggestions?|Máte nějaké návrhy?
survey|According to a recent survey, most people work from home.|Podle nedávného průzkumu většina lidí pracuje z domova.
sympathy|I have a lot of sympathy for her.|Hodně s ní soucítím.
target|We have reached our sales target.|Dosáhli jsme svého prodejního cíle.
tendency|He has a tendency to exaggerate.|Má sklon přehánět.
tension|There is tension between the two countries.|Mezi oběma zeměmi panuje napětí.
threat|Climate change is a serious threat.|Změna klimatu je vážná hrozba.
tolerance|We need more tolerance in society.|Ve společnosti potřebujeme víc tolerance.
trade|Trade between the two countries is growing.|Obchod mezi oběma zeměmi roste.
trend|Working from home is a growing trend.|Práce z domova je rostoucí trend.
trial|The trial lasted three weeks.|Soudní proces trval tři týdny.
victim|The victims of the accident were taken to hospital.|Oběti nehody byly převezeny do nemocnice.
virtue|Patience is a virtue.|Trpělivost je ctnost.
vision|The company has a clear vision for the future.|Firma má jasnou vizi do budoucna.
wealth|Health is more important than wealth.|Zdraví je důležitější než bohatství.
welfare|The government is responsible for the welfare of its citizens.|Vláda odpovídá za blaho svých občanů.
wisdom|With age comes wisdom.|S věkem přichází moudrost.
absolute|I have absolute confidence in you.|Mám v tebe absolutní důvěru.
abstract|I don't understand abstract art.|Nerozumím abstraktnímu umění.
academic|She has an excellent academic record.|Má vynikající studijní výsledky.
acceptable|This behaviour is not acceptable.|Takové chování není přijatelné.
adequate|The salary is adequate for my needs.|Plat je pro mé potřeby přiměřený.
aggressive|The dog became aggressive.|Pes začal být agresivní.
alive|Is the fish still alive?|Je ta ryba ještě živá?
anxious|She was anxious about the exam results.|Měla obavy z výsledků zkoušky.
apparent|It soon became apparent that he was lying.|Brzy bylo zjevné, že lže.
appropriate|Jeans are not appropriate for a job interview.|Džíny se na pracovní pohovor nehodí.
artificial|This juice contains no artificial colours.|Tento džus neobsahuje žádná umělá barviva.
ashamed|He was ashamed of what he had done.|Styděl se za to, co udělal.
aware|Are you aware of the risks?|Jsi si vědom rizik?
bitter|The coffee tastes bitter.|Ta káva je hořká.
bold|It was a bold decision.|Bylo to odvážné rozhodnutí.
brilliant|That's a brilliant idea!|To je skvělý nápad!
capable|She is capable of doing much better.|Je schopná výrazně lepšího výkonu.
cautious|Be cautious when you drive in the snow.|Při jízdě ve sněhu buď opatrný.
challenging|The new job is very challenging.|Nová práce je velmi náročná.
complex|It's a complex problem.|Je to složitý problém.
considerable|The project cost a considerable amount of money.|Projekt stál značnou částku peněz.
consistent|You need to be consistent with children.|K dětem musíš být důsledný.
constant|The constant noise is driving me crazy.|Ten neustálý hluk mě přivádí k šílenství.
controversial|The new law is very controversial.|Nový zákon je velmi kontroverzní.
convenient|Is Monday convenient for you?|Hodí se ti pondělí?
critical|The situation is critical.|Situace je kritická.
crucial|This is a crucial moment in the game.|To je zásadní moment zápasu.
cruel|It's cruel to keep animals in small cages.|Je kruté držet zvířata v malých klecích.
cultural|Prague has a rich cultural life.|Praha má bohatý kulturní život.
decent|He earns a decent salary.|Vydělává slušný plat.
deliberate|It was a deliberate attack.|Byl to úmyslný útok.
desperate|They were desperate for help.|Zoufale potřebovali pomoc.
detailed|She gave a detailed description of the thief.|Podala podrobný popis zloděje.
determined|She is determined to win.|Je odhodlaná vyhrát.
distant|We could hear distant thunder.|Slyšeli jsme vzdálené hřmění.
diverse|London is a very diverse city.|Londýn je velmi rozmanité město.
domestic|Domestic flights are cheaper.|Vnitrostátní lety jsou levnější.
dramatic|There has been a dramatic increase in prices.|Ceny dramaticky vzrostly.
eager|The students are eager to learn.|Studenti dychtí po vědění.
economic|The country is facing economic problems.|Země čelí ekonomickým problémům.
effective|This medicine is very effective.|Tento lék je velmi účinný.
efficient|The new heating system is very efficient.|Nový topný systém je velmi úsporný.
elderly|We help elderly people with their shopping.|Pomáháme starším lidem s nákupy.
emotional|It was a very emotional moment.|Byla to velmi emotivní chvíle.
enthusiastic|The children were enthusiastic about the trip.|Děti byly z výletu nadšené.
essential|Water is essential for life.|Voda je pro život nezbytná.
eventual|The eventual winner was a young runner from Kenya.|Konečným vítězem se stal mladý běžec z Keni.
evident|It was evident that she was unhappy.|Bylo zřejmé, že je nešťastná.
exhausted|I'm exhausted after the long journey.|Po dlouhé cestě jsem vyčerpaný.
extraordinary|She is an extraordinary woman.|Je to mimořádná žena.
extreme|Avoid extreme temperatures.|Vyhněte se extrémním teplotám.
familiar|Your face looks familiar.|Váš obličej mi je povědomý.
fascinating|The documentary was fascinating.|Ten dokument byl fascinující.
fierce|There was fierce competition for the job.|O to místo byla tvrdá konkurence.
flexible|I have flexible working hours.|Mám pružnou pracovní dobu.
fragile|Be careful, the glass is fragile.|Opatrně, to sklo je křehké.
frequent|There are frequent trains to London.|Do Londýna jezdí vlaky často.
fundamental|There is a fundamental difference between the two systems.|Mezi oběma systémy je zásadní rozdíl.
genuine|Is this a genuine diamond?|Je tohle pravý diamant?
gradual|There has been a gradual improvement.|Došlo k postupnému zlepšení.
guilty|The jury found him guilty.|Porota ho uznala vinným.
harmful|Smoking is harmful to your health.|Kouření škodí zdraví.
harsh|The winters here are very harsh.|Zimy jsou tady velmi drsné.
hostile|The crowd was hostile.|Dav byl nepřátelský.
humble|Despite his success, he remained humble.|Navzdory úspěchu zůstal skromný.
identical|The twins are identical.|Ta dvojčata jsou jednovaječná.
immense|The project was an immense success.|Projekt měl nesmírný úspěch.
inevitable|Change is inevitable.|Změna je nevyhnutelná.
initial|My initial reaction was surprise.|Moje počáteční reakcí bylo překvapení.
innocent|He claims he is innocent.|Tvrdí, že je nevinný.
intense|The heat was intense.|Horko bylo intenzivní.
keen|He's very keen on football.|Je velký fanoušek fotbalu.
legal|Is it legal to park here?|Je legální tady parkovat?
lead (metal)|Old water pipes were often made of lead.|Staré vodovodní trubky byly často z olova.
logical|There must be a logical explanation.|Musí existovat logické vysvětlení.
loyal|He has always been a loyal friend.|Vždycky byl věrným přítelem.
mature|She is very mature for her age.|Na svůj věk je velmi vyspělá.
mental|Mental health is just as important as physical health.|Duševní zdraví je stejně důležité jako fyzické.
mere|The mere thought of it makes me nervous.|Pouhá myšlenka na to mě znervózňuje.
minor|It's only a minor problem.|Je to jen menší problém.
moderate|Moderate exercise is good for you.|Mírné cvičení je zdravé.
modest|He is very modest about his success.|O svém úspěchu mluví velmi skromně.
moral|It's a moral question.|Je to morální otázka.
mysterious|A mysterious man appeared at the door.|U dveří se objevil tajemný muž.
narrow-minded|Don't be so narrow-minded!|Nebuď tak úzkoprsý!
neutral|Switzerland is a neutral country.|Švýcarsko je neutrální země.
numerous|We have received numerous complaints.|Obdrželi jsme četné stížnosti.
objective|Journalists should be objective.|Novináři by měli být objektivní.
obsessed|He is obsessed with computer games.|Je posedlý počítačovými hrami.
outstanding|She did an outstanding job.|Odvedla vynikající práci.
overwhelming|The response was overwhelming.|Ohlas byl ohromující.
painful|The injection was quite painful.|Injekce byla docela bolestivá.
permanent|Is this a permanent job?|Je tohle stálá práce?
persistent|He has a persistent cough.|Má přetrvávající kašel.
pleasant surprise|Your visit was a pleasant surprise.|Tvoje návštěva byla příjemné překvapení.
precise|Can you be more precise?|Můžeš být přesnější?
pregnant|My sister is pregnant with twins.|Moje sestra je těhotná s dvojčaty.
primary|Our primary goal is customer satisfaction.|Naším primárním cílem je spokojenost zákazníků.
productive|It was a very productive meeting.|Byla to velmi produktivní porada.
profound|The book had a profound effect on me.|Ta kniha na mě měla hluboký vliv.
promising|He is a very promising young player.|Je to velmi slibný mladý hráč.
radical|We need radical changes.|Potřebujeme radikální změny.
rational|There must be a rational explanation.|Musí existovat racionální vysvětlení.
relevant|This information is not relevant.|Tato informace není relevantní.
reluctant|He was reluctant to talk about his past.|Nerad mluvil o své minulosti.
remarkable|She made a remarkable recovery.|Pozoruhodně se zotavila.
remote|They live in a remote village in the mountains.|Bydlí v odlehlé vesnici na horách.
responsible|Who is responsible for this mess?|Kdo je zodpovědný za ten nepořádek?
rough|The sea was rough.|Moře bylo rozbouřené.
accountability|There is a lack of accountability in the government.|Ve vládě chybí odpovědnost.
adversity|She showed great courage in the face of adversity.|Tváří v tvář nepřízni osudu projevila velkou odvahu.
advocacy|The charity focuses on advocacy for children's rights.|Charita se zaměřuje na prosazování práv dětí.
affluence|The town's affluence is obvious from the big houses.|Blahobyt města je zřejmý z velkých domů.
allegation|He denied all the allegations.|Popřel všechna obvinění.
allocation|The allocation of funds will be decided next week.|O rozdělení peněz se rozhodne příští týden.
ambiguity|The ambiguity of the contract caused problems.|Dvojznačnost smlouvy způsobila problémy.
amendment|Parliament voted on the amendment.|Parlament hlasoval o pozměňovacím návrhu.
anecdote|He told a funny anecdote about his first job.|Vyprávěl vtipnou historku o své první práci.
apprehension|She felt some apprehension before the interview.|Před pohovorem cítila jistou obavu.
aptitude|He has a natural aptitude for languages.|Má přirozené nadání na jazyky.
assertion|There is no evidence for this assertion.|Pro toto tvrzení neexistuje žádný důkaz.
asset|She is a real asset to the team.|Je pro tým skutečným přínosem.
autonomy|The region wants more autonomy.|Region chce větší autonomii.
backlash|The decision caused a huge backlash on social media.|Rozhodnutí vyvolalo na sociálních sítích obrovský odpor.
bargain|This jacket was a real bargain.|Tahle bunda byla opravdu výhodná koupě.
benchmark|These results set a new benchmark for the industry.|Tyto výsledky stanovily pro odvětví nové měřítko.
bias|The report shows a clear bias against young people.|Zpráva vykazuje jasnou zaujatost vůči mladým lidem.
blueprint|The plan could be a blueprint for other cities.|Plán by mohl být vzorem pro jiná města.
breakthrough|Scientists have made a major breakthrough.|Vědci dosáhli velkého průlomu.
candour|I appreciate your candour.|Vážím si tvé upřímnosti.
casualty|There were no casualties in the accident.|Při nehodě nebyly žádné oběti.
caveat|There is one caveat: the offer ends on Friday.|Je tu jedna výhrada: nabídka končí v pátek.
censorship|The film was banned because of censorship.|Film byl kvůli cenzuře zakázán.
clarity|The instructions lack clarity.|Pokynům chybí jasnost.
clause|Read every clause of the contract carefully.|Přečti si pozorně každou klauzuli smlouvy.
coherence|The essay lacks coherence.|Eseji chybí souvislost.
coincidence|What a coincidence to meet you here!|Jaká náhoda, že tě tu potkávám!
collaboration|The book was written in collaboration with a journalist.|Kniha vznikla ve spolupráci s novinářem.
compassion|She treats her patients with compassion.|Ke svým pacientům se chová se soucitem.
compensation|The victims received compensation.|Oběti dostaly odškodnění.
compliance|The company must ensure compliance with the new rules.|Firma musí zajistit dodržování nových pravidel.
complacency|Complacency is the biggest danger after a success.|Samolibost je po úspěchu největším nebezpečím.
composure|She kept her composure despite the pressure.|Navzdory tlaku si zachovala klid.
compromise|After long talks they reached a compromise.|Po dlouhých jednáních dospěli ke kompromisu.
concession|The government made several concessions to the strikers.|Vláda udělala stávkujícím několik ústupků.
conformity|The school demands strict conformity to the rules.|Škola vyžaduje přísné dodržování pravidel.
consensus|There is a broad consensus on this issue.|V této otázce panuje široká shoda.
constraint|We have to work within tight budget constraints.|Musíme pracovat v rámci přísných rozpočtových omezení.
contempt|He spoke about his rivals with contempt.|O svých soupeřích mluvil s pohrdáním.
contention|The new road is a point of contention.|Nová silnice je předmětem sporu.
contingency|We need a plan for every contingency.|Potřebujeme plán pro každou nepředvídanou situaci.
controversy|The decision caused a lot of controversy.|Rozhodnutí vyvolalo velkou kontroverzi.
conviction|She spoke with great conviction.|Mluvila s velkým přesvědčením.
correlation|There is a strong correlation between sleep and health.|Mezi spánkem a zdravím existuje silná souvislost.
credibility|The scandal damaged his credibility.|Skandál poškodil jeho důvěryhodnost.
curiosity|Children are full of curiosity.|Děti jsou plné zvědavosti.
deficiency|Vitamin D deficiency is common in winter.|Nedostatek vitaminu D je v zimě běžný.
deficit|The country has a large budget deficit.|Země má velký rozpočtový schodek.
deliberation|After much deliberation, the jury reached a verdict.|Po dlouhém uvažování porota vynesla verdikt.
depletion|The depletion of natural resources is alarming.|Vyčerpávání přírodních zdrojů je alarmující.
deterioration|Doctors noticed a deterioration in his health.|Lékaři zaznamenali zhoršení jeho zdraví.
deterrent|High fines act as a deterrent.|Vysoké pokuty působí odstrašujícím účinkem.
dilemma|She faced a difficult dilemma.|Stála před těžkým dilematem.
diligence|His diligence was rewarded with a promotion.|Jeho píle byla odměněna povýšením.
discrepancy|There is a discrepancy between the two reports.|Mezi oběma zprávami je nesrovnalost.
disposition|He has a cheerful disposition.|Má veselou povahu.
dissent|The regime does not tolerate dissent.|Režim netoleruje nesouhlas.
downturn|Many firms closed during the economic downturn.|Během hospodářského poklesu mnoho firem zavřelo.
drawback|The main drawback is the price.|Hlavní nevýhodou je cena.
eloquence|Everyone admired the eloquence of her speech.|Všichni obdivovali výřečnost jejího projevu.
empathy|A good doctor needs empathy.|Dobrý lékař potřebuje empatii.
encounter|It was a strange encounter.|Bylo to podivné setkání.
endeavour|Starting a company is a risky endeavour.|Založit firmu je riskantní podnik.
endorsement|The project has the endorsement of the mayor.|Projekt má podporu starosty.
enforcement|Stricter enforcement of the law is needed.|Je třeba přísnější vymáhání zákona.
enterprise|The government supports small enterprises.|Vláda podporuje malé podniky.
entitlement|Every employee has an entitlement to holiday pay.|Každý zaměstnanec má nárok na náhradu mzdy za dovolenou.
erosion|Trees protect the soil from erosion.|Stromy chrání půdu před erozí.
ethics|The scientist was criticised for his ethics.|Vědec byl kritizován za svou etiku.
exemption|Students can apply for an exemption from the fee.|Studenti mohou požádat o osvobození od poplatku.
expenditure|Public expenditure on health has risen.|Veřejné výdaje na zdravotnictví vzrostly.
expertise|We need someone with technical expertise.|Potřebujeme někoho s technickou odborností.
exploitation|The film is about the exploitation of workers.|Film je o vykořisťování dělníků.
fallacy|It is a fallacy that money brings happiness.|Je klam, že peníze přinášejí štěstí.
feasibility|We are doing a feasibility study.|Provádíme studii proveditelnosti.
fluctuation|There are big fluctuations in the price of oil.|Cena ropy hodně kolísá.
foresight|She had the foresight to save money.|Byla natolik prozíravá, že šetřila peníze.
fortitude|He bore the pain with great fortitude.|Bolest snášel s velkou statečností.
friction|There is some friction between the two departments.|Mezi oběma odděleními panují určité neshody.
grievance|Employees can raise a grievance with HR.|Zaměstnanci mohou podat stížnost personálnímu oddělení.
guidance|New students receive guidance from a mentor.|Noví studenti dostávají rady od mentora.
hardship|The war brought great hardship to the region.|Válka přinesla regionu velké strádání.
hindrance|The noise was a hindrance to my work.|Hluk byl překážkou v mé práci.
hostility|There was open hostility between the neighbours.|Mezi sousedy panovalo otevřené nepřátelství.
hypocrisy|His hypocrisy annoys me.|Jeho pokrytectví mě rozčiluje.
implication|What are the implications of this decision?|Jaké jsou důsledky tohoto rozhodnutí?
incentive|Lower taxes are an incentive for investment.|Nižší daně jsou pobídkou k investicím.
inclination|I have no inclination to argue.|Nemám chuť se hádat.
incompetence|The accident was caused by incompetence.|Nehodu způsobila neschopnost.
inconsistency|There are several inconsistencies in his story.|V jeho příběhu je několik nesouladů.
indifference|His indifference to the problem shocked us.|Jeho lhostejnost k problému nás šokovala.
infringement|This is an infringement of copyright.|To je porušení autorských práv.
ingenuity|The solution shows real ingenuity.|Řešení ukazuje skutečný důmysl.
inheritance|She used her inheritance to buy a flat.|Za své dědictví si koupila byt.
injustice|They fought against social injustice.|Bojovali proti sociální nespravedlnosti.
integrity|She is a woman of great integrity.|Je to žena velké bezúhonnosti.
intervention|The situation requires immediate intervention.|Situace vyžaduje okamžitý zásah.
intimidation|Witnesses complained of intimidation.|Svědci si stěžovali na zastrašování.
intuition|Trust your intuition.|Věř své intuici.
irony|The irony is that he never travelled himself.|Ironií je, že on sám nikdy necestoval.
landmark|The tower is the city's most famous landmark.|Věž je nejslavnější dominantou města.
lawsuit|The family filed a lawsuit against the hospital.|Rodina podala žalobu na nemocnici.
legacy|The artist left a remarkable legacy.|Umělec zanechal pozoruhodný odkaz.
legislation|New legislation will protect consumers.|Nová legislativa ochrání spotřebitele.
liability|The company accepted liability for the damage.|Firma převzala odpovědnost za škodu.
likelihood|There is little likelihood of rain today.|Dnes je malá pravděpodobnost deště.
livelihood|Fishing is their only livelihood.|Rybaření je jejich jediné živobytí.
loophole|They found a loophole in the tax law.|Našli kličku v daňovém zákoně.
mandate|The government has a mandate to reform the system.|Vláda má mandát systém reformovat.
merit|Each idea should be judged on its merits.|Každý nápad by se měl posuzovat podle svých kvalit.
milestone|Finishing school is an important milestone.|Dokončení školy je důležitý milník.
misconception|It is a common misconception that bats are blind.|Je to rozšířená mylná představa, že netopýři jsou slepí.
momentum|The campaign is gaining momentum.|Kampaň nabírá na síle.
morale|Morale in the team is very low.|Morálka v týmu je velmi nízká.
nuance|Translators must understand every nuance.|Překladatelé musí rozumět každé nuanci.
nuisance|The noise from the road is a real nuisance.|Hluk ze silnice je opravdová otrava.
oversight|The error was due to an oversight.|Chyba vznikla přehlédnutím.
paradox|It is a paradox that the richest countries are the unhappiest.|Je paradoxem, že nejbohatší země jsou nejnešťastnější.
peer|Teenagers are strongly influenced by their peers.|Dospívající jsou silně ovlivněni svými vrstevníky.
penalty|The penalty for speeding is a heavy fine.|Trestem za překročení rychlosti je vysoká pokuta.
perseverance|Learning a language takes perseverance.|Naučit se jazyk vyžaduje vytrvalost.
pitfall|The book warns about the pitfalls of online dating.|Kniha varuje před úskalími online seznamování.
plight|The film highlights the plight of refugees.|Film upozorňuje na neutěšenou situaci uprchlíků.
precedent|This case could set a dangerous precedent.|Tento případ by mohl vytvořit nebezpečný precedens.
predicament|I found myself in an awkward predicament.|Ocitl(a) jsem se v nepříjemné nesnázi.
prejudice|We must fight prejudice in society.|Musíme bojovat proti předsudkům ve společnosti.
premise|The argument is based on a false premise.|Argument je založen na mylném předpokladu.
prerequisite|A degree is a prerequisite for this job.|Vysokoškolský titul je podmínkou pro tuto práci.
proficiency|The job requires proficiency in English.|Práce vyžaduje dobrou znalost angličtiny.
prosperity|The new factory brought prosperity to the town.|Nová továrna přinesla městu prosperitu.
provision|The contract includes a provision for early termination.|Smlouva obsahuje ustanovení o předčasném ukončení.
rationale|What is the rationale behind this decision?|Jaké je zdůvodnění tohoto rozhodnutí?
reconciliation|The meeting was a step towards reconciliation.|Setkání bylo krokem ke smíření.
redundancy|The factory announced two hundred redundancies.|Továrna oznámila propuštění dvou set lidí.
referendum|The country will hold a referendum next year.|Země uspořádá příští rok referendum.
refuge|They found refuge in a church.|Našli útočiště v kostele.
regime|The regime collapsed in 1989.|Režim se zhroutil v roce 1989.
reluctance|She agreed, but with obvious reluctance.|Souhlasila, ale se zjevnou neochotou.
remedy|There is no simple remedy for this problem.|Na tento problém neexistuje jednoduchá náprava.
remorse|He showed no remorse for what he had done.|Neprojevil žádnou lítost nad tím, co udělal.
remuneration|The remuneration is excellent.|Odměna je výborná.
repercussion|The scandal had serious repercussions.|Skandál měl vážné dopady.
resentment|There is growing resentment against the new tax.|Vůči nové dani roste nevole.
resilience|Children often show remarkable resilience.|Děti často projevují pozoruhodnou odolnost.
resolution|The UN passed a resolution.|OSN přijala rezoluci.
restraint|The police showed great restraint.|Policie projevila velkou zdrženlivost.
retaliation|The attack was in retaliation for the sanctions.|Útok byl odvetou za sankce.
revenue|Tourism is the main source of revenue.|Cestovní ruch je hlavním zdrojem příjmů.
rhetoric|His speech was full of empty rhetoric.|Jeho projev byl plný prázdné rétoriky.
safeguard|We need safeguards against fraud.|Potřebujeme ochranu proti podvodům.
sanction|The EU imposed sanctions on the country.|EU uvalila na zemi sankce.
scrutiny|The minister's decisions are under close scrutiny.|Rozhodnutí ministra jsou pod drobnohledem.
setback|The injury was a serious setback for his career.|Zranění bylo pro jeho kariéru vážným nezdarem.
shortcoming|Every system has its shortcomings.|Každý systém má své nedostatky.
scepticism|The plan was received with scepticism.|Plán byl přijat se skepsí.
solidarity|Workers went on strike in solidarity.|Dělníci stávkovali ze solidarity.
stagnation|The economy is in a period of stagnation.|Ekonomika je v období stagnace.
stakeholder|All stakeholders were invited to the meeting.|Na schůzku byly pozvány všechny zainteresované strany.
stigma|There is still a stigma attached to mental illness.|Na duševní nemoci stále ulpívá stigma.
strain|The long hours put a strain on their marriage.|Dlouhá pracovní doba zatěžovala jejich manželství.
subsidy|Farmers receive subsidies from the EU.|Zemědělci dostávají dotace od EU.
surveillance|The building is under video surveillance.|Budova je pod kamerovým dohledem.
sustainability|The company focuses on sustainability.|Firma se zaměřuje na udržitelnost.
threshold|Prices have crossed a psychological threshold.|Ceny překročily psychologický práh.
transparency|Citizens demand more transparency.|Občané požadují větší transparentnost.
turmoil|The country was in political turmoil.|Země byla v politickém zmatku.
turnover|The company has an annual turnover of ten million.|Firma má roční obrat deset milionů.
unrest|There has been unrest in the capital.|V hlavním městě došlo k nepokojům.
upheaval|Moving abroad was a huge upheaval for the children.|Stěhování do zahraničí bylo pro děti obrovským otřesem.
validity|Some scientists question the validity of the study.|Někteří vědci zpochybňují platnost studie.
venture|The joint venture was a great success.|Společný podnik byl velkým úspěchem.
verdict|The jury reached a unanimous verdict.|Porota vynesla jednomyslný verdikt.
viability|We doubt the viability of the project.|Pochybujeme o životaschopnosti projektu.
vulnerability|The test revealed a vulnerability in the software.|Test odhalil zranitelnost softwaru.
whereabouts|His whereabouts are unknown.|Jeho pobyt je neznámý.
yield|This year's yield of wheat is lower.|Letošní úroda pšenice je nižší.
zeal|She works with great zeal.|Pracuje s velkou horlivostí.
abolish|Slavery was abolished in the 19th century.|Otroctví bylo zrušeno v 19. století.
accommodate|The hotel can accommodate 200 guests.|Hotel může ubytovat 200 hostů.
accumulate|Dust accumulates quickly in this room.|Prach se v této místnosti rychle hromadí.
adhere to|All members must adhere to the rules.|Všichni členové musí dodržovat pravidla.
advocate|She advocates equal rights for women.|Prosazuje rovná práva pro ženy.
aggravate|Stress can aggravate the symptoms.|Stres může příznaky zhoršit.
alleviate|The medicine helps to alleviate the pain.|Lék pomáhá zmírnit bolest.
allocate|More money will be allocated to schools.|Školám bude přiděleno víc peněz.
amend|The law was amended last year.|Zákon byl loni pozměněn.
amplify|The microphone amplifies her voice.|Mikrofon zesiluje její hlas.
articulate|He found it hard to articulate his feelings.|Bylo pro něj těžké vyjádřit své pocity.
ascertain|The police are trying to ascertain the cause of the fire.|Policie se snaží zjistit příčinu požáru.
aspire|She aspires to become a judge.|Touží stát se soudkyní.
assert|He asserted that he was innocent.|Tvrdil, že je nevinný.
attain|Few students attain such high grades.|Jen málo studentů dosáhne tak dobrých známek.
attribute|Doctors attribute the illness to poor diet.|Lékaři připisují nemoc špatné stravě.
augment|He works evenings to augment his income.|Večer pracuje, aby si zvýšil příjem.
bolster|The good news bolstered her confidence.|Dobrá zpráva posílila její sebevědomí.
circumvent|They tried to circumvent the rules.|Snažili se obejít pravidla.
clamp down on|The police are clamping down on illegal parking.|Policie zakročuje proti nelegálnímu parkování.
coerce|He was coerced into signing the contract.|Byl donucen smlouvu podepsat.
coincide|My birthday coincides with the holiday.|Moje narozeniny připadají na svátek.
commemorate|A statue was built to commemorate the victims.|Na památku obětí byla postavena socha.
compile|We compiled a list of all members.|Sestavili jsme seznam všech členů.
comply|All products must comply with safety standards.|Všechny výrobky musí splňovat bezpečnostní normy.
comprise|The course comprises ten lessons.|Kurz se skládá z deseti lekcí.
concede|He conceded that he had made a mistake.|Připustil, že udělal chybu.
condemn|The attack was condemned by world leaders.|Útok odsoudili světoví lídři.
condone|We cannot condone violence of any kind.|Nemůžeme tolerovat násilí jakéhokoli druhu.
constitute|Women constitute half of the workforce.|Ženy tvoří polovinu pracovní síly.
contemplate|She is contemplating a career change.|Zvažuje změnu kariéry.
contend|Critics contend that the plan will fail.|Kritici tvrdí, že plán selže.
convey|Words cannot convey how grateful I am.|Slova nedokážou vyjádřit, jak jsem vděčný(á).
corroborate|A witness corroborated her story.|Svědek potvrdil její výpověď.
counteract|The drug counteracts the effects of the poison.|Lék působí proti účinkům jedu.
curb|The government wants to curb inflation.|Vláda chce omezit inflaci.
curtail|The trip was curtailed because of the storm.|Výlet byl kvůli bouři zkrácen.
deem|The building was deemed unsafe.|Budova byla považována za nebezpečnou.
deflect|He tried to deflect attention from his mistakes.|Snažil se odvést pozornost od svých chyb.
delegate|A good manager knows how to delegate.|Dobrý manažer umí delegovat.
denounce|The minister denounced the violence.|Ministr odsoudil násilí.
deplete|Overfishing has depleted fish stocks.|Nadměrný rybolov vyčerpal zásoby ryb.
deprive|The prisoners were deprived of sleep.|Vězni byli připraveni o spánek.
derive|Many English words are derived from Latin.|Mnoho anglických slov je odvozeno z latiny.
deteriorate|Her health deteriorated rapidly.|Její zdraví se rychle zhoršovalo.
deter|The cameras deter thieves.|Kamery odrazují zloděje.
devise|They devised a clever plan.|Vymysleli chytrý plán.
diminish|The pain will diminish over time.|Bolest časem zeslábne.
discern|I could discern a figure in the fog.|V mlze jsem rozeznal(a) postavu.
disclose|The company refused to disclose the details.|Firma odmítla zveřejnit podrobnosti.
discredit|The newspaper tried to discredit the politician.|Noviny se snažily politika zdiskreditovat.
disperse|The police dispersed the crowd.|Policie rozehnala dav.
disrupt|The strike disrupted train services.|Stávka narušila železniční dopravu.
dissuade|I tried to dissuade him from leaving.|Snažil(a) jsem se mu odchod rozmluvit.
divert|Traffic was diverted because of the accident.|Doprava byla kvůli nehodě odkloněna.
dwell on|Don't dwell on your mistakes.|Nezabývej se pořád svými chybami.
elicit|The question elicited no response.|Otázka nevyvolala žádnou odpověď.
embark on|She embarked on a new career.|Pustila se do nové kariéry.
embrace|The company embraced the new technology.|Firma novou technologii přijala.
endorse|The party endorsed her as their candidate.|Strana ji podpořila jako svou kandidátku.
endure|They had to endure years of poverty.|Museli snášet roky chudoby.
enhance|Good lighting enhances the room.|Dobré osvětlení místnost zkrášlí.
entail|What does the job entail?|Co ta práce obnáší?
envisage|We envisage opening a second shop next year.|Předpokládáme, že příští rok otevřeme druhý obchod.
eradicate|The disease has been eradicated.|Nemoc byla vymýcena.
escalate|The conflict escalated quickly.|Konflikt rychle eskaloval.
evoke|The song evokes memories of my childhood.|Píseň vyvolává vzpomínky na mé dětství.
exacerbate|The drought exacerbated the food crisis.|Sucho zhoršilo potravinovou krizi.
exaggerate|Don't exaggerate, it wasn't that bad.|Nepřeháněj, nebylo to tak hrozné.
exempt|Children are exempt from the fee.|Děti jsou od poplatku osvobozeny.
exert|The lobby exerts strong pressure on politicians.|Lobby vyvíjí na politiky silný tlak.
exploit|The workers were exploited for years.|Dělníci byli léta vykořisťováni.
facilitate|The new software facilitates communication.|Nový software usnadňuje komunikaci.
fluctuate|Prices fluctuate from month to month.|Ceny kolísají měsíc od měsíce.
forfeit|If you cancel, you forfeit the deposit.|Pokud zrušíš, přijdeš o zálohu.
formulate|We need to formulate a clear strategy.|Musíme formulovat jasnou strategii.
foster|The school fosters creativity.|Škola podporuje kreativitu.
frustrate|The rain frustrated our plans.|Déšť zmařil naše plány.
hamper|Bad weather hampered the rescue.|Špatné počasí brzdilo záchranu.
harness|We must harness the power of the sun.|Musíme využít sílu slunce.
hinder|The injury hindered his progress.|Zranění brzdilo jeho pokrok.
impair|Alcohol impairs your judgement.|Alkohol zhoršuje úsudek.
impede|Fallen trees impeded traffic.|Popadané stromy bránily dopravě.
implement|The new rules will be implemented in May.|Nová pravidla budou zavedena v květnu.
incur|The company incurred heavy losses.|Firma utrpěla velké ztráty.
induce|The drug may induce sleepiness.|Lék může vyvolat ospalost.
infer|What can we infer from these results?|Co můžeme z těchto výsledků vyvodit?
infringe|The law infringes on our freedom.|Zákon porušuje naši svobodu.
instigate|Who instigated the fight?|Kdo vyvolal tu rvačku?
intervene|The teacher intervened to stop the argument.|Učitel zasáhl, aby hádku ukončil.
jeopardise|One mistake could jeopardise the whole project.|Jedna chyba by mohla ohrozit celý projekt.
lament|Older people often lament the loss of traditions.|Starší lidé často naříkají nad ztrátou tradic.
legitimise|The election legitimised the new government.|Volby legitimizovaly novou vládu.
linger|The smell of smoke lingered for days.|Zápach kouře přetrvával několik dní.
mitigate|Trees help to mitigate the effects of heat.|Stromy pomáhají zmírnit účinky horka.
mobilise|The party mobilised thousands of volunteers.|Strana zmobilizovala tisíce dobrovolníků.
necessitate|The changes will necessitate new training.|Změny si vyžádají nové školení.
nurture|Parents should nurture their children's talents.|Rodiče by měli rozvíjet talent svých dětí.
obscure|Clouds obscured the view.|Mraky zakryly výhled.
offset|The higher costs were offset by increased sales.|Vyšší náklady byly vyrovnány vyššími prodeji.
outweigh|The benefits outweigh the risks.|Přínosy převažují nad riziky.
overhaul|The tax system needs a complete overhaul.|Daňový systém potřebuje úplné přepracování.
overlook|It is easy to overlook small details.|Je snadné přehlédnout drobné detaily.
override|Safety overrides all other concerns.|Bezpečnost má přednost před vším ostatním.
overturn|The court overturned the decision.|Soud rozhodnutí zvrátil.
perpetuate|The media often perpetuate stereotypes.|Média často udržují stereotypy.
persevere|If you persevere, you will succeed.|Když vytrváš, uspěješ.
pertain to|The rules pertain to all employees.|Pravidla se týkají všech zaměstnanců.
pinpoint|Engineers pinpointed the cause of the failure.|Inženýři přesně určili příčinu poruchy.
plead|He pleaded guilty to the charges.|Přiznal se k obviněním.
ponder|She pondered the question for a long time.|Dlouho nad tou otázkou přemítala.
precede|A short speech preceded the dinner.|Večeři předcházel krátký projev.
preclude|His injury precludes him from playing.|Zranění mu znemožňuje hrát.
prevail|In the end, common sense prevailed.|Nakonec zvítězil zdravý rozum.
procure|The army procured new equipment.|Armáda opatřila nové vybavení.
prohibit|Smoking is prohibited in the building.|V budově je kouření zakázáno.
proliferate|Fake news proliferates on social media.|Falešné zprávy se na sociálních sítích množí.
prompt|The accident prompted a new safety campaign.|Nehoda podnítila novou bezpečnostní kampaň.
reconcile|It is hard to reconcile work and family.|Je těžké sladit práci a rodinu.
rectify|We will rectify the mistake immediately.|Chybu okamžitě napravíme.
refrain from|Please refrain from smoking.|Zdržte se prosím kouření.
refute|She refuted the allegations.|Vyvrátila obvinění.
reinforce|The experience reinforced her belief.|Ta zkušenost posílila její přesvědčení.
relinquish|He refused to relinquish control.|Odmítl vzdát se kontroly.
reprimand|He was reprimanded for being late.|Byl pokárán za pozdní příchod.
resent|She resented being treated like a child.|Nesla nelibě, že s ní jednají jako s dítětem.
retain|The company wants to retain its best staff.|Firma si chce udržet své nejlepší zaměstnance.
retrieve|I managed to retrieve the lost files.|Podařilo se mi získat zpět ztracené soubory.
revoke|His licence was revoked.|Jeho licence byla odebrána.
scrutinise|The committee will scrutinise the plans.|Výbor plány důkladně prozkoumá.
shun|After the scandal he was shunned by his friends.|Po skandálu se mu přátelé vyhýbali.
soar|House prices have soared.|Ceny domů prudce stouply.
speculate|It is too early to speculate about the cause.|Je příliš brzy spekulovat o příčině.
stipulate|The contract stipulates a three-month notice period.|Smlouva stanoví tříměsíční výpovědní lhůtu.
streamline|The company streamlined its processes.|Firma zefektivnila své procesy.
substantiate|Can you substantiate your claim?|Můžete své tvrzení doložit?
succumb|He finally succumbed to temptation.|Nakonec podlehl pokušení.
supersede|The old model has been superseded.|Starý model byl nahrazen.
sustain|The economy cannot sustain this growth.|Ekonomika nemůže tento růst udržet.
tackle|We must tackle the problem of homelessness.|Musíme řešit problém bezdomovectví.
thrive|The business is thriving.|Podniku se daří.
undermine|The scandal undermined public trust.|Skandál podkopal důvěru veřejnosti.
underpin|Research underpins all our decisions.|Výzkum je základem všech našich rozhodnutí.
underscore|The accident underscores the need for better roads.|Nehoda zdůrazňuje potřebu lepších silnic.
uphold|The court upheld the original verdict.|Soud potvrdil původní rozsudek.
validate|The results were validated by another lab.|Výsledky ověřila jiná laboratoř.
waive|The bank waived the fee.|Banka poplatek prominula.
wane|Interest in the project began to wane.|Zájem o projekt začal slábnout.
withstand|The building can withstand earthquakes.|Budova dokáže odolat zemětřesení.
yield to|He refused to yield to pressure.|Odmítl ustoupit tlaku.
abrupt|The meeting came to an abrupt end.|Schůzka náhle skončila.
adamant|She was adamant that she was right.|Neústupně trvala na tom, že má pravdu.
adept|He is adept at solving problems.|Je zběhlý v řešení problémů.
adverse|The drug has no adverse effects.|Lék nemá žádné nežádoucí účinky.
affluent|They live in an affluent suburb.|Žijí v zámožném předměstí.
ambivalent|I feel ambivalent about the new job.|Z nové práce mám smíšené pocity.
amiable|He is an amiable young man.|Je to přívětivý mladý muž.
apprehensive|She was apprehensive about the exam.|Měla ze zkoušky obavy.
arbitrary|The decision seemed completely arbitrary.|Rozhodnutí se zdálo úplně svévolné.
astute|She is an astute businesswoman.|Je bystrá podnikatelka.
authentic|The restaurant serves authentic Italian food.|Restaurace podává autentické italské jídlo.
benevolent|He was a benevolent ruler.|Byl to laskavý vládce.
blatant|That is a blatant lie!|To je nestoudná lež!
candid|Let me be candid with you.|Dovol mi, abych byl(a) upřímný(á).
coherent|He was too tired to give a coherent answer.|Byl příliš unavený, aby dal souvislou odpověď.
commendable|Her honesty is commendable.|Její poctivost je chvályhodná.
compelling|She made a compelling argument.|Předložila přesvědčivý argument.
comprehensive|The guide gives a comprehensive overview.|Průvodce podává komplexní přehled.
conducive|The quiet room is conducive to studying.|Klidná místnost je příznivá pro učení.
conscientious|She is a conscientious worker.|Je svědomitá pracovnice.
conspicuous|He felt conspicuous in his bright suit.|Ve svém nápadném obleku se cítil nápadně.
contentious|Immigration is a contentious issue.|Přistěhovalectví je sporné téma.
credible|We need a credible witness.|Potřebujeme věrohodného svědka.
cumbersome|The old system is slow and cumbersome.|Starý systém je pomalý a těžkopádný.
daunting|Starting again was a daunting prospect.|Začít znovu byla skličující vyhlídka.
detrimental|Smoking is detrimental to your health.|Kouření škodí tvému zdraví.
diligent|He is a diligent student.|Je to pilný student.
discreet|Please be discreet about this.|Buď prosím v tomhle diskrétní.
dubious|The offer sounds dubious.|Nabídka zní pochybně.
elusive|Success remained elusive.|Úspěch zůstával nepolapitelný.
eminent|He is an eminent scientist.|Je to význačný vědec.
empirical|There is no empirical evidence for this.|Pro to neexistuje žádný empirický důkaz.
exemplary|Her conduct was exemplary.|Její chování bylo příkladné.
exhaustive|The list is not exhaustive.|Seznam není úplný.
explicit|The instructions were quite explicit.|Pokyny byly zcela výslovné.
far-fetched|The story sounds rather far-fetched.|Ten příběh zní dost přitaženě za vlasy.
feasible|Is it feasible to finish by Friday?|Dá se to stihnout do pátku?
fervent|She is a fervent supporter of the club.|Je vášnivou fanynkou klubu.
futile|All our efforts were futile.|Všechno naše úsilí bylo marné.
gullible|He is so gullible that he believes everything.|Je tak důvěřivý, že všemu věří.
hazardous|The chemicals are hazardous to health.|Chemikálie jsou zdraví nebezpečné.
imminent|The storm is imminent.|Bouře je bezprostředně na spadnutí.
impartial|A judge must be impartial.|Soudce musí být nestranný.
impeccable|His English is impeccable.|Jeho angličtina je bezvadná.
implicit|There was an implicit threat in his words.|V jeho slovech byla skrytá hrozba.
inadvertent|It was an inadvertent mistake.|Byla to neúmyslná chyba.
incessant|The incessant noise drove me mad.|Neustálý hluk mě přiváděl k šílenství.
indispensable|A good dictionary is indispensable.|Dobrý slovník je nepostradatelný.
inherent|There are risks inherent in every investment.|Každá investice s sebou nese riziko.
innate|She has an innate sense of rhythm.|Má vrozený smysl pro rytmus.
insightful|It was an insightful comment.|To byla bystrá poznámka.
intricate|The carpet has an intricate pattern.|Koberec má spletitý vzor.
intrinsic|Art has intrinsic value.|Umění má vnitřní hodnotu.
judicious|We need a judicious use of resources.|Potřebujeme uvážlivé využívání zdrojů.
lenient|The judge was too lenient.|Soudce byl příliš shovívavý.
lucrative|It is a very lucrative business.|Je to velmi výnosný byznys.
meticulous|She is meticulous about details.|Na detaily je velmi pečlivá.
mundane|He was tired of his mundane job.|Měl dost své všední práce.
negligent|The hospital was found negligent.|Nemocnice byla shledána nedbalou.
notorious|The area is notorious for crime.|Čtvrť je nechvalně známá kriminalitou.
oblivious|He was oblivious to the danger.|Nebezpečí si vůbec nevšímal.
obsolete|This technology is now obsolete.|Tato technologie je dnes zastaralá.
ominous|There was an ominous silence.|Panovalo zlověstné ticho.
pervasive|Corruption is pervasive in the system.|Korupce je v systému všudypřítomná.
plausible|Her explanation sounds plausible.|Její vysvětlení zní věrohodně.
pragmatic|We need a pragmatic approach.|Potřebujeme pragmatický přístup.
precarious|Their financial situation is precarious.|Jejich finanční situace je nejistá.
prevalent|The disease is prevalent in tropical regions.|Nemoc je rozšířená v tropických oblastech.
prolific|He was a prolific writer.|Byl to plodný spisovatel.
prominent|She is a prominent lawyer.|Je to přední právnička.
prudent|It would be prudent to wait.|Bylo by rozumné počkat.
redundant|Two hundred workers were made redundant.|Dvě stě dělníků bylo propuštěno.
resilient|Children are often more resilient than adults.|Děti jsou často odolnější než dospělí.
robust|The economy remains robust.|Ekonomika zůstává silná.
scrupulous|He is scrupulous about paying his debts.|Je úzkostlivě svědomitý ve splácení dluhů.
seamless|The transition was seamless.|Přechod proběhl hladce.
spontaneous|The audience burst into spontaneous applause.|Publikum propuklo ve spontánní potlesk.
stringent|The rules are very stringent.|Pravidla jsou velmi přísná.
subtle|There is a subtle difference between the two words.|Mezi těmi dvěma slovy je jemný rozdíl.
superficial|His knowledge is rather superficial.|Jeho znalosti jsou spíš povrchní.
susceptible|Young children are susceptible to infections.|Malé děti jsou náchylné k infekcím.
tangible|We need tangible results.|Potřebujeme hmatatelné výsledky.
tedious|Filling in forms is tedious.|Vyplňování formulářů je únavné.
tentative|We made a tentative agreement.|Uzavřeli jsme předběžnou dohodu.
tenacious|She is tenacious and never gives up.|Je houževnatá a nikdy se nevzdává.
transient|The pain is only transient.|Bolest je jen přechodná.
trivial|Don't worry about such trivial matters.|Nedělej si starosti s takovými maličkostmi.
unprecedented|The crisis is unprecedented.|Krize je bezprecedentní.
viable|Is this a viable alternative?|Je to životaschopná alternativa?
vigilant|Stay vigilant at all times.|Zůstaňte vždy ostražití.
volatile|The situation is highly volatile.|Situace je velmi nestálá.
vulnerable|Elderly people are particularly vulnerable.|Starší lidé jsou obzvlášť zranitelní.
accordingly|He was treated accordingly.|Podle toho s ním bylo zacházeno.
admittedly|Admittedly, the plan has some weaknesses.|Nutno přiznat, že plán má určité slabiny.
albeit|He agreed, albeit reluctantly.|Souhlasil, byť neochotně.
arguably|She is arguably the best player in the world.|Je pravděpodobně nejlepší hráčkou na světě.
conversely|Some people like the heat; conversely, others hate it.|Někteří lidé mají rádi horko, jiní ho naopak nesnášejí.
consequently|He was ill and consequently missed the exam.|Byl nemocný, a proto zmeškal zkoušku.
furthermore|The flat is cheap; furthermore, it is close to work.|Byt je levný a navíc je blízko práce.
hence|The road was closed, hence the delay.|Silnice byla uzavřená, odtud to zpoždění.
inevitably|Inevitably, prices will rise.|Ceny nevyhnutelně porostou.
likewise|She is generous, and likewise her husband.|Je štědrá a stejně tak její manžel.
moreover|The plan is cheap; moreover, it is easy.|Plán je levný, a kromě toho snadný.
nevertheless|It was raining; nevertheless, we went out.|Pršelo, nicméně jsme šli ven.
nonetheless|The task was difficult; nonetheless, they finished it.|Úkol byl těžký, přesto ho dokončili.
notwithstanding|Notwithstanding the bad weather, the event was a success.|Navzdory špatnému počasí měla akce úspěch.
presumably|Presumably, he forgot about the meeting.|Pravděpodobně na schůzku zapomněl.
seemingly|It was a seemingly simple question.|Byla to zdánlivě jednoduchá otázka.
thereby|He signed the contract, thereby accepting the terms.|Podepsal smlouvu, a tím přijal podmínky.
whereas|He likes coffee, whereas she prefers tea.|On má rád kávu, zatímco ona dává přednost čaji.
whereby|We set up a system whereby everyone can vote online.|Zavedli jsme systém, podle něhož může každý hlasovat online.
in the wake of|In the wake of the scandal, the minister resigned.|Po skandálu ministr odstoupil.
on the grounds that|He was refused entry on the grounds that he had no visa.|Byl mu odepřen vstup s odůvodněním, že nemá vízum.
with regard to|With regard to your question, I will reply tomorrow.|Pokud jde o vaši otázku, odpovím zítra.
in light of|In light of the new evidence, the case was reopened.|S ohledem na nové důkazy byl případ znovu otevřen.
by virtue of|She got the job by virtue of her experience.|Práci získala díky své praxi.
in accordance with|The work was done in accordance with the rules.|Práce byla provedena v souladu s pravidly.
on behalf of|I am writing on behalf of my client.|Píšu jménem svého klienta.
in the absence of|In the absence of the director, I will chair the meeting.|V nepřítomnosti ředitele povedu schůzi já.
for the sake of|They stayed together for the sake of the children.|Zůstali spolu kvůli dětem.
at the expense of|He succeeded at the expense of his health.|Uspěl na úkor svého zdraví.
to the extent that|The noise increased to the extent that we had to leave.|Hluk zesílil do té míry, že jsme museli odejít.
bear in mind|Bear in mind that the shops close early on Sundays.|Měj na paměti, že obchody v neděli zavírají brzy.
come to terms with|It took her years to come to terms with the loss.|Trvalo jí roky, než se se ztrátou smířila.
take into account|You should take the costs into account.|Měl(a) bys vzít v úvahu náklady.
draw a conclusion|It is too early to draw a conclusion.|Je příliš brzy vyvodit závěr.
raise awareness|The campaign aims to raise awareness of climate change.|Kampaň má zvýšit povědomí o změně klimatu.
pose a threat|The virus poses a threat to public health.|Virus představuje hrozbu pro veřejné zdraví.
play it by ear|We have no fixed plan, so let's play it by ear.|Nemáme pevný plán, tak budeme improvizovat.
cut corners|Don't cut corners when it comes to safety.|Na bezpečnosti nešetři.
get the hang of|After a few days you'll get the hang of it.|Po pár dnech se do toho dostaneš.
keep a low profile|After the scandal he kept a low profile.|Po skandálu se nevystrkoval.
make ends meet|Many families struggle to make ends meet.|Mnoho rodin má problém vyjít s penězi.
miss the point|I think you have missed the point.|Myslím, že jsi nepochopil(a) podstatu.
pull your weight|Everyone in the team must pull their weight.|Každý v týmu musí přiložit ruku k dílu.
take for granted|We often take our health for granted.|Své zdraví často bereme jako samozřejmost.
weigh up|You need to weigh up the pros and cons.|Musíš zvážit výhody a nevýhody.
iron out|We still need to iron out a few problems.|Ještě musíme vyřešit pár problémů.
phase out|Petrol cars will be phased out.|Auta na benzín budou postupně vyřazena.
rule out|The police have ruled out murder.|Policie vyloučila vraždu.
stem from|His problems stem from his childhood.|Jeho problémy pramení z dětství.
brush up on|I need to brush up on my French.|Musím si oprášit francouzštinu.
fall through|The deal fell through at the last minute.|Obchod na poslední chvíli zkrachoval.
follow through|It's easy to make plans, but hard to follow through.|Plány je snadné dělat, ale těžké je dotáhnout.
gloss over|The report glosses over the main problems.|Zpráva hlavní problémy zamlčuje.
step down|The CEO stepped down after the crisis.|Generální ředitel po krizi odstoupil.
the bottom line|The bottom line is that we need more money.|Podstata věci je, že potřebujeme víc peněz.
a double-edged sword|Social media is a double-edged sword.|Sociální sítě jsou dvousečná zbraň.
the tip of the iceberg|These cases are just the tip of the iceberg.|Tyto případy jsou jen špičkou ledovce.
a vicious circle|Poverty and poor health form a vicious circle.|Chudoba a špatné zdraví tvoří bludný kruh.
a grey area|The use of AI in schools is still a grey area.|Využití AI ve školách je stále šedou zónou.
a blessing in disguise|Losing that job was a blessing in disguise.|Ztráta té práce byla štěstím v neštěstí.
a wake-up call|The flood was a wake-up call for the town.|Povodeň byla pro město varovným signálem.
common ground|We need to find some common ground.|Musíme najít společnou řeč.
the status quo|Many people prefer the status quo.|Mnoho lidí dává přednost současnému stavu.
a catch-22|It's a catch-22: no job without experience, no experience without a job.|Je to bezvýchodná situace: bez praxe nedostaneš práci a bez práce nezískáš praxi.
hindsight|With hindsight, I should have said no.|Zpětně vzato jsem měl(a) říct ne.
the last straw|His rude comment was the last straw.|Jeho hrubá poznámka byla poslední kapkou.
a red herring|The missing key was a red herring.|Chybějící klíč byl falešnou stopou.
a learning curve|There is a steep learning curve with this software.|S tímto softwarem je ze začátku hodně učení.
a turning point|The meeting was a turning point in her career.|Setkání bylo bodem obratu v její kariéře.
the benefit of the doubt|I'll give him the benefit of the doubt.|Budu mu věřit, dokud se neprokáže opak.
by and large|By and large, the trip was a success.|Celkově vzato byl výlet úspěšný.
in the long run|In the long run, it will save money.|Z dlouhodobého hlediska to ušetří peníze.
on the verge of|The company is on the verge of bankruptcy.|Firma je na pokraji bankrotu.
off the record|Off the record, he admitted the mistake.|Neoficiálně chybu přiznal.
to a certain extent|To a certain extent, I agree with you.|Do určité míry s tebou souhlasím.
in retrospect|In retrospect, it was the right decision.|Zpětně to bylo správné rozhodnutí.
at stake|Thousands of jobs are at stake.|V sázce jsou tisíce pracovních míst.
up to date|Keep your software up to date.|Udržuj svůj software aktuální.
out of the blue|She called me out of the blue.|Zavolala mi z čistého nebe.
under way|Preparations are already under way.|Přípravy už probíhají.
`;
// </PRIKLADY>
// Tvary a další významy: zdroj je kurzy/tvary/en-*.txt, vkládá je tools/tvary.py.
// <TVARY>
const VOCAB_FORMS_RAW = `
be (am / is / are)|was / were · been|
have (has)|had · had|have got = mít (BrE)
drink|drank · drunk|
like|liked · liked|like (předl.) = jako (like a child)
live|lived · lived|live [lajv] (příd. jm.) = živý, naživo
speak|spoke · spoken|
can|could|plechovka (a can of beer)
tea|jen j. č.|odpolední svačina (BrE)
bread|jen j. č.: a loaf / a slice of bread|
flat|Pl. flats|plochý, rovný; prázdná pneumatika
garden|Pl. gardens|
expensive|more expensive · the most expensive|
it||to (počasí, čas: It's cold. It's five.)
her||ji, její
do (does)|did · done|
go|went · gone (been = byl tam a vrátil se)|
come|came · come|
think|thought · thought|
see|saw · seen|chápat (I see. = Aha, chápu.)
look|looked · looked|vypadat (You look tired.)
watch|watched · watched|hodinky (a watch)
hear|heard · heard|
say|said · said|
tell|told · told|
make|made · made|
get|got · got (AmE gotten)|dostat, koupit, dojet, stát se (get tired)
give|gave · given|
take|took · taken|trvat (It takes an hour.)
put|put · put|
bring|brought · brought|
eat|ate · eaten|
buy|bought · bought|
pay|paid · paid|
cost|cost · cost|
sell|sold · sold|
study|studied · studied|pracovna (a study)
teach|taught · taught|
read|read · read (vyslov. [red])|
write|wrote · written|
open|opened · opened|otevřený
close|closed · closed|blízký [klous] (close friend)
stop|stopped · stopped|zastávka (bus stop)
play|played · played|divadelní hra
sing|sang · sung|
swim|swam · swum|
run|ran · run|řídit (run a business)
sleep|slept · slept|
wake up|woke up · woken up|
get up|got up · got up|
sit|sat · sat|
stand|stood · stood|snést (I can't stand it.)
leave|left · left|nechat, opustit
drive|drove · driven|
fly|flew · flown|moucha (a fly)
meet|met · met|
send|sent · sent|
understand|understood · understood|
forget|forgot · forgotten|
find|found · found|
lose|lost · lost|
try|tried · tried|
wear|wore · worn|
carry|carried · carried|
show|showed · shown|pořad, představení
feel|felt · felt|
cry|cried · cried|křičet
man|Pl. men|
woman|Pl. women [wimin]|
child (children)|Pl. children|
baby|Pl. babies|
people|j. č. person|národ (a people, Pl. peoples)
person|Pl. people|
family|Pl. families|
wife|Pl. wives|
husband|Pl. husbands|
name|Pl. names|jmenovat
fish|Pl. fish|rybařit
egg|Pl. eggs|
sandwich|Pl. sandwiches|
potato|Pl. potatoes|
tomato|Pl. tomatoes|
strawberry|Pl. strawberries|
orange|Pl. oranges|oranžový
glass|Pl. glasses|sklo; Pl. glasses = brýle
water|jen j. č.|zalévat
milk|jen j. č.|
juice|jen j. č.|
cheese|jen j. č.|
rice|jen j. č.|
sugar|jen j. č.|
salt|jen j. č.|
fruit|obvykle j. č.|
vegetables|j. č. vegetable|
butter|jen j. č.|
meat|jen j. č.|
chicken|Pl. chickens|kuřecí maso (bez členu)
home|Pl. homes|domů, doma (go home, at home)
room|Pl. rooms|místo, prostor (no room)
floor|Pl. floors|patro (the second floor)
key|Pl. keys|klíčový (key role)
city|Pl. cities|
shelf|Pl. shelves|
bank|Pl. banks|břeh (řeky)
park|Pl. parks|parkovat
library|Pl. libraries|
bus|Pl. buses|
train|Pl. trains|trénovat
plane|Pl. planes|rovina
ticket|Pl. tickets|pokuta (parking ticket)
holiday|Pl. holidays|svátek
class|Pl. classes|třída, vyučovací hodina
book|Pl. books|rezervovat (book a table)
paper|Pl. papers|noviny (a paper); písemná práce
homework|jen j. č.|
answer|answered · answered|odpověď (an answer)
an answer|Pl. answers|
phone|Pl. phones|telefonovat
message|Pl. messages|
music|jen j. č.|
film|Pl. films|natáčet
game|Pl. games|zápas
party|Pl. parties|strana (politická)
picture|Pl. pictures|obrázek, fotka; Pl. the pictures = kino (BrE)
dog|Pl. dogs|
mouse|Pl. mice|myš (počítačová, Pl. i mouses)
sheep|Pl. sheep|
clothes|jen množné číslo|
trousers|jen množné číslo: a pair of trousers|
jeans|jen množné číslo|
dress|Pl. dresses|oblékat se (get dressed)
shoes|j. č. shoe|
money|jen j. č.|
pound|Pl. pounds|libra (váha 0,45 kg)
card|Pl. cards|karta, pohlednice
present|Pl. presents|přítomný; současnost; představit
day|Pl. days|
night|Pl. nights|
time|Pl. times|krát (three times)
week|Pl. weeks|
spring|Pl. springs|pramen; pružina
weather|jen j. č.|
rain|jen j. č.|pršet
snow|jen j. č.|sněžit
wind|Pl. winds|vinout [wajnd] (wound · wound)
good|better · the best|
bad|worse · the worst|
big|bigger · the biggest|
small|smaller · the smallest|
little|less · the least (množství) / smaller (velikost)|
new|newer · the newest|
old|older · the oldest (elder = starší sourozenec)|
young|younger · the youngest|
hot|hotter · the hottest|pálivý
cold|colder · the coldest|nachlazení (a cold)
warm|warmer · the warmest|
nice|nicer · the nicest|
beautiful|more beautiful · the most beautiful|
happy|happier · the happiest|
sad|sadder · the saddest|
tired|more tired · the most tired|
hungry|hungrier · the hungriest|
thirsty|thirstier · the thirstiest|
ill|worse · the worst|
fine|finer · the finest|pokuta (a fine); jemný
tall|taller · the tallest|
short|shorter · the shortest|
long|longer · the longest|toužit (long for)
fast|faster · the fastest|postit se
slow|slower · the slowest|
easy|easier · the easiest|
difficult|more difficult · the most difficult|
cheap|cheaper · the cheapest|
dirty|dirtier · the dirtiest|
interesting|more interesting · the most interesting|
boring|more boring · the most boring|
right||pravý, vpravo; právo (a right)
left||levý, vlevo (také: past of leave)
well||studna; dobře (better · best)
fresh|fresher · the freshest|
sweet|sweeter · the sweetest|bonbon (BrE: sweets)
many|more · the most|
much|more · the most|
mind|minded · minded|mysl
foot (feet)|Pl. feet|stopa (délka 30 cm)
tooth (teeth)|Pl. teeth|
hair|obvykle j. č. (her hair is long)|a hair = jeden vlas
hand|Pl. hands|ručička (hodin); podat (hand me)
face|Pl. faces|čelit (face a problem)
country|Pl. countries|venkov (the country)
go (went)|went · gone|
buy (bought)|bought · bought|
see (saw, seen)|saw · seen|
meet (met)|met · met|
forget (forgot)|forgot · forgotten|
should||
have to|had to · had to|
thing|Pl. things|
box|Pl. boxes|
letter|Pl. letters|písmeno
a watch|Pl. watches|
glasses|jen množné číslo: a pair of glasses|
toy|Pl. toys|
mister (Mr)|Pl. Messrs (zřídka)|
become (became)|became · become|
begin (began)|began · begun|
break (broke)|broke · broken|přestávka (a break)
build (built)|built · built|
choose (chose)|chose · chosen|
hold (held)|held · held|konat (hold a meeting)
hurt (hurt)|hurt · hurt|bolet
keep (kept)|kept · kept|pořád něco dělat (keep going)
lend (lent)|lent · lent|
let (let)|let · let|pronajmout (BrE: to let)
mean (meant)|meant · meant|lakomý, zlý (příd. jm.)
ride (rode)|rode · ridden|jízda
shut (shut)|shut · shut|
spend (spent)|spent · spent|
win (won)|won · won|
change|changed · changed|drobné (small change); změna
cross|crossed · crossed|kříž; naštvaný
decide|decided · decided|
enjoy|enjoyed · enjoyed|
fail|failed · failed|neuspět (u zkoušky)
happen|happened · happened|
hurry|hurried · hurried|
invite|invited · invited|
miss|missed · missed|zmeškat; stýskat se
move|moved · moved|stěhovat se
order|ordered · ordered|pořadí; rozkaz
pass|passed · passed|projít (zkouškou); podat
plan|planned · planned|
practise|practised · practised|
prefer|preferred · preferred|
rest|rested · rested|zbytek (the rest)
return|returned · returned|vrátit (něco)
save|saved · saved|zachránit; uložit (soubor)
turn|turned · turned|pořadí (It's your turn.)
look for|looked for · looked for|
look after|looked after · looked after|
pick up|picked up · picked up|vyzvednout (někoho)
put on|put on · put on|
take off|took off · taken off|vzlétnout (o letadle)
give up|gave up · given up|
find out|found out · found out|
come back|came back · come back|
go out|went out · gone out|
sit down|sat down · sat down|
stand up|stood up · stood up|
fill in|filled in · filled in|
must|(had to)|
could|(past of can)|
would|(past of will)|
will|would|vůle; závěť
might|(past of may)|moc, síla
journey|Pl. journeys|
luggage|jen j. č.|
traffic|jen j. č.|
traffic lights|j. č. a traffic light|
petrol|jen j. č.|
bridge|Pl. bridges|
pharmacy|Pl. pharmacies|
medicine|Pl. medicines|lékařství
a cold|Pl. colds|
cough|Pl. coughs|kašlat
health|jen j. č.|
pain|Pl. pains|
blood|jen j. č.|
back|Pl. backs|zpět, zpátky
company|Pl. companies|společnost (Thanks for the company.)
salary|Pl. salaries|
boss|Pl. bosses|
match|Pl. matches|zápalka; hodit se k (match)
mark|Pl. marks|skvrna; označit
subject|Pl. subjects|podmět (ve větě)
history|Pl. histories|
art|jen j. č.|
university|Pl. universities|
course|Pl. courses|chod (jídla); of course = samozřejmě
dictionary|Pl. dictionaries|
information|jen j. č. (a piece of information)|
knowledge|jen j. č.|
series|Pl. series|
story|Pl. stories|patro (AmE)
hobby|Pl. hobbies|
furniture|jen j. č. (a piece of furniture)|
stairs|jen množné číslo|
roof|Pl. roofs|
dishes|j. č. dish|jídlo (a dish)
knife|Pl. knives|
bill|Pl. bills|bankovka (AmE); návrh zákona
cash|jen j. č.|
size|Pl. sizes|
sale|Pl. sales|on sale = v prodeji / ve slevě
shopping|jen j. č.|
wallet|Pl. wallets|
scarf|Pl. scarves|
boots|j. č. boot|kufr auta (the boot, BrE)
gloves|j. č. glove|
socks|j. č. sock|
a ring|Pl. rings|zavolat (ring me)
sunny|sunnier · the sunniest|
rainy|rainier · the rainiest|
cloudy|cloudier · the cloudiest|
windy|windier · the windiest|
foggy|foggier · the foggiest|
ice|jen j. č.|
degree|Pl. degrees|titul (vysokoškolský)
forecast|forecast · forecast|předpovědět
nature|jen j. č.|povaha
island|Pl. islands|
grass|jen j. č.|
plant|Pl. plants|závod, továrna; zasadit
stone|Pl. stones|
news|jen j. č. (The news is good.)|
police|jen množné číslo (The police are here.)|
fire|Pl. fires|vyhodit z práce; střílet
danger|Pl. dangers|
future|jen j. č.|
past|jen j. č.|kolem (walk past); po (half past)
century|Pl. centuries|
date|Pl. dates|rande; datle
better||lépe; zlepšit
best||nejlépe
worse||hůře
worst||nejhůře
less|the least|
few|fewer · the fewest|
half|Pl. halves|
nothing|jen j. č.|
myself|Pl. ourselves|
angry|angrier · the angriest|
afraid|more afraid · the most afraid|
friendly|friendlier · the friendliest|
kind|kinder · the kindest|druh (a kind of)
polite|politer / more polite · the politest|
rude|ruder · the rudest|
funny|funnier · the funniest|zvláštní (a funny smell)
lazy|lazier · the laziest|
clever|cleverer · the cleverest|
shy|shyer · the shyest|
careful|more careful · the most careful|
quiet|quieter · the quietest|
loud|louder · the loudest|
busy|busier · the busiest|obsazený (linka)
free|freer · the freest|zdarma
full|fuller · the fullest|sytý (I'm full.)
empty|emptier · the emptiest|vyprázdnit
heavy|heavier · the heaviest|silný (heavy rain)
light|lighter · the lightest|světlo; zapálit (lit · lit)
dark|darker · the darkest|tma
wide|wider · the widest|
narrow|narrower · the narrowest|
deep|deeper · the deepest|
high|higher · the highest|
low|lower · the lowest|
strong|stronger · the strongest|
weak|weaker · the weakest|
rich|richer · the richest|tučný (o jídle)
poor|poorer · the poorest|chudák (poor thing)
great|greater · the greatest|skvělý
lovely|lovelier · the loveliest|
simple|simpler · the simplest|
ugly|uglier · the ugliest|
wet|wetter · the wettest|
dry|drier · the driest|sušit
soft|softer · the softest|
hard|harder · the hardest|pilně (work hard)
fat|fatter · the fattest|tuk
thin|thinner · the thinnest|
pretty|prettier · the prettiest|docela (pretty good)
handsome|more handsome · the most handsome|
strange|stranger · the strangest|cizí
real|more real · the most real|
true|truer · the truest|
advice|jen j. č. (a piece of advice)|
reason|Pl. reasons|rozum
form|Pl. forms|tvar; tvořit
note|Pl. notes|bankovka (BrE); nota
life|Pl. lives|
dream|Pl. dreams|snít (dreamt · dreamt)
luck|jen j. č.|
experience|Pl. experiences|zážitek; zažít
fun|jen j. č.|
piece|Pl. pieces|
side|Pl. sides|
a kind of|Pl. kinds of|
sign|Pl. signs|podepsat
smell|Pl. smells|čichat, vonět (smelt · smelt)
taste|Pl. tastes|chutnat; vkus
diary|Pl. diaries|
grandchildren|j. č. grandchild|
twins|j. č. twin|
teenager|Pl. teenagers|
admit|admitted · admitted|přijmout (do nemocnice, na školu)
agree|agreed · agreed|
allow|allowed · allowed|
apply|applied · applied|použít (pravidlo)
argue|argued · argued|tvrdit
attack|attacked · attacked|
attend|attended · attended|
blow|blew · blown|rána (úder)
burn|burnt / burned · burnt / burned|
cancel|cancelled · cancelled|
care|cared · cared|péče
charge|charged · charged|nabíjet; účtovat
chat|chatted · chatted|
cheat|cheated · cheated|
complain|complained · complained|
cover|covered · covered|obal, obálka (knihy)
deal with|dealt with · dealt with|
depend|depended · depended|
develop|developed · developed|vyvolat (fotky)
divide|divided · divided|
earn|earned · earned|
fight (fought)|fought · fought|boj
fix|fixed · fixed|opravit; stanovit
forgive (forgave)|forgave · forgiven|
freeze (froze)|froze · frozen|
get on|got on · got on|vycházet s (get on with sb)
go on|went on · gone on|dít se (What's going on?)
guess|guessed · guessed|
hang (hung)|hung · hung|oběsit (hanged · hanged)
lie (lay)|lay · lain|lhát (lied · lied)
land|landed · landed|země, pevnina
lift|lifted · lifted|výtah (BrE)
look forward to|looked forward to · looked forward to|
manage|managed · managed|zvládnout
marry|married · married|
notice|noticed · noticed|oznámení; výpověď
own|owned · owned|vlastní (my own)
point|pointed · pointed|bod; smysl (What's the point?)
prove|proved · proved / proven|
raise|raised · raised|zvýšení platu (a raise, AmE)
reach|reached · reached|
reply|replied · replied|odpověď
run out of|ran out of · run out of|
set up|set up · set up|
shake (shook)|shook · shaken|
shine (shone)|shone · shone|
spell|spelt / spelled · spelt / spelled|kouzlo
spread (spread)|spread · spread|pomazánka
suffer|suffered · suffered|
supply|supplied · supplied|zásoba
surprise|surprised · surprised|překvapení
take part|took part · taken part|
tidy|tidied · tidied|uklizený
trust|trusted · trusted|důvěra
wave|waved · waved|vlna
wonder|wondered · wondered|zázrak
worry|worried · worried|starost
wrap|wrapped · wrapped|
accommodation|jen j. č. (BrE)|
customs|jen množné číslo|
staff|jen j. č. (The staff are …)|
tax|Pl. taxes|
industry|Pl. industries|píle
duty|Pl. duties|clo (duty-free)
research|jen j. č.|zkoumat
progress|jen j. č.|
term|Pl. terms|pololetí; termín (odborný výraz)
memory|Pl. memories|paměť (počítače)
ability|Pl. abilities|
happiness|jen j. č.|
stress|jen j. č.|důraz; přízvuk
pollution|jen j. č.|
energy|Pl. energies|
rubbish|jen j. č.|nesmysl (Rubbish!)
earth|jen j. č.|Země (the Earth)
air|jen j. č.|
sand|jen j. č.|
rock|Pl. rocks|rock (hudba); houpat
leaf (leaves)|Pl. leaves|
branch|Pl. branches|pobočka
species|Pl. species|
wolf|Pl. wolves|
fox|Pl. foxes|
shepherd|Pl. shepherds|
society|Pl. societies|spolek
community|Pl. communities|
rights|j. č. right|
poverty|jen j. č.|
charity|Pl. charities|dobročinnost
violence|jen j. č.|
thief|Pl. thieves|
court|Pl. courts|kurt (tenisový); dvůr
evidence|jen j. č.|
channel|Pl. channels|průliv (the Channel)
account|Pl. accounts|účet (bankovní); popis
battery|Pl. batteries|
data|jen j. č. / Pl. (jedn. datum)|
equipment|jen j. č.|
diet|Pl. diets|strava
injury|Pl. injuries|
treatment|Pl. treatments|zacházení
flu|jen j. č.|
allergy|Pl. allergies|
spicy|spicier · the spiciest|
tasty|tastier · the tastiest|
tin|Pl. tins|cín
loaf|Pl. loaves|
fashion|Pl. fashions|způsob
cotton|jen j. č.|
wool|jen j. č.|
jewellery|jen j. č.|
earrings|j. č. earring|
electricity|jen j. č.|
gas|Pl. gases|benzín (AmE)
wood|Pl. woods|les (the woods)
straw|Pl. straws|brčko
tap|Pl. taps|klepnout, ťuknout
blanket|Pl. blankets|
fairy tale|Pl. fairy tales|
princess|Pl. princesses|
amount|Pl. amounts|
choice|Pl. choices|
direction|Pl. directions|Pl. directions = popis cesty
opportunity|Pl. opportunities|
pair|Pl. pairs|
permission|jen j. č.|
quality|Pl. qualities|vlastnost
quantity|Pl. quantities|
space|jen j. č.|vesmír; mezera
truth|Pl. truths|
height|Pl. heights|
length|Pl. lengths|
width|Pl. widths|
calm|calmer · the calmest|
patient|more patient · the most patient|pacient (a patient)
generous|more generous · the most generous|
reliable|more reliable · the most reliable|
sensible|more sensible · the most sensible|rozumný (pozor: ne citlivý)
sensitive|more sensitive · the most sensitive|citlivý
brave|braver · the bravest|
cheerful|more cheerful · the most cheerful|
wise|wiser · the wisest|
stupid|more stupid / stupider · the most stupid|
silly|sillier · the silliest|
gentle|gentler · the gentlest|
strict|stricter · the strictest|
fair|fairer · the fairest|světlý (fair hair); veletrh, pouť
common|more common / commoner · the most common|
exact|more exact · the most exact|
fit|fitter · the fittest|padnout (o oblečení)
foreign|(nestupňuje se)|
general|more general|generál
huge|(obvykle se nestupňuje)|
lucky|luckier · the luckiest|
bear (bore)|bore · borne|medvěd (a bear); snést (I can't bear it.)
beg|begged · begged|
bend (bent)|bent · bent|zatáčka
bet|bet · bet|sázka
bury|buried · buried|
commit|committed · committed|spáchat (commit a crime)
dare|dared · dared|
deny|denied · denied|
forbid (forbade)|forbade · forbidden|
grab|grabbed · grabbed|
imply|implied · implied|
occupy|occupied · occupied|
occur|occurred · occurred|napadnout (It occurred to me.)
overcome|overcame · overcome|
rely|relied · relied|rely on = spolehnout se na
satisfy|satisfied · satisfied|
seek (sought)|sought · sought|
split (split)|split · split|
stare|stared · stared|
submit|submitted · submitted|
swear (swore)|swore · sworn|nadávat
undergo|underwent · undergone|
vary|varied · varied|
withdraw|withdrew · withdrawn|vybrat (peníze z bankomatu)
bring up|brought up · brought up|vychovat; nadhodit (téma)
carry on|carried on · carried on|
come up with|came up with · come up with|
cut down on|cut down on · cut down on|
end up|ended up · ended up|
fall out|fell out · fallen out|
figure out|figured out · figured out|
get over|got over · got over|
give in|gave in · given in|odevzdat (práci)
hold on|held on · held on|Hold on! = Počkej!
look into|looked into · looked into|
look up to|looked up to · looked up to|
make up|made up · made up|usmířit se; líčit se (make-up)
point out|pointed out · pointed out|
put off|put off · put off|odradit
put up with|put up with · put up with|
run into|ran into · run into|
show off|showed off · shown off|
take after|took after · taken after|
take over|took over · taken over|
turn down|turned down · turned down|ztlumit
turn out|turned out · turned out|
work out|worked out · worked out|cvičit (v posilovně)
break down|broke down · broken down|zhroutit se (psychicky)
break up|broke up · broken up|
object|objected · objected|předmět (an object)
appeal|appealed · appealed|lákat (It appeals to me.); odvolání
approach|approached · approached|přístup
challenge|challenged · challenged|výzva
claim|claimed · claimed|nárok; reklamace
conduct|conducted · conducted|dirigovat; chování (conduct)
contain|contained · contained|
decline|declined · declined|pokles
demand|demanded · demanded|poptávka
estimate|estimated · estimated|odhad
handle|handled · handled|klika, rukojeť
launch|launched · launched|spuštění, uvedení na trh
lean|leant / leaned · leant / leaned|štíhlý, libový
remain|remained · remained|
settle|settled · settled|usadit se
shift|shifted · shifted|směna (night shift)
suit|suited · suited|oblek
analysis|Pl. analyses|
crisis|Pl. crises|
phenomenon|Pl. phenomena|
behaviour|jen j. č. (BrE)|
labour|jen j. č. (BrE)|práce; porod
wealth|jen j. č.|
wisdom|jen j. č.|
welfare|jen j. č.|sociální dávky (AmE)
justice|jen j. č.|
safety|jen j. č.|
privacy|jen j. č.|
guilt|jen j. č.|
harm|jen j. č.|ublížit
relief|jen j. č.|úleva; pomoc (humanitární)
property|Pl. properties|nemovitost; vlastnost
policy|Pl. policies|pojistka (insurance policy)
issue|Pl. issues|číslo (časopisu); vydat
power|Pl. powers|elektřina (power cut)
trade|jen j. č.|řemeslo; obchodovat
trial|Pl. trials|soudní proces
range|Pl. ranges|pohoří; sporák (AmE)
scale|Pl. scales|váhy (Pl. scales); šupina
sense|Pl. senses|smysl; make sense = dávat smysl
source|Pl. sources|
status|jen j. č.|
cause|Pl. causes|způsobit
bitter|more bitter / bitterer · the most bitter|
bold|bolder · the boldest|tučné (písmo)
cruel|crueller · the cruellest|
eager|more eager · the most eager|
fierce|fiercer · the fiercest|
harsh|harsher · the harshest|
humble|humbler · the humblest|
keen|keener · the keenest|
remote|more remote · the most remote|dálkový ovladač (a remote)
rough|rougher · the roughest|přibližný (a rough guess)
minor||nezletilý (a minor); vedlejší
primary||základní (primary school)
lead (metal)|jen j. č.|vést [li:d] (led · led)
withstand|withstood · withstood|
override|overrode · overridden|
uphold|upheld · upheld|
overhaul|overhauled · overhauled|generální oprava (an overhaul)
offset|offset · offset|
forfeit|forfeited · forfeited|
underpin|underpinned · underpinned|
curb|curbed · curbed|obrubník (BrE kerb)
deter|deterred · deterred|
infer|inferred · inferred|
plead|pleaded (AmE pled) · pleaded|
soar|soared · soared|
waive|waived · waived|
yield|Pl. yields|vynést; ustoupit (yield to)
whereabouts|jen množné / jednotné číslo (His whereabouts are unknown.)|
hindsight|jen j. č.|
merit|Pl. merits|zasloužit si (merit attention)
remedy|Pl. remedies|napravit (remedy a situation)
penalty|Pl. penalties|penalta (ve fotbale)
landmark|Pl. landmarks|přelomový (a landmark decision)
resolution|Pl. resolutions|předsevzetí (New Year's resolution)
provision|Pl. provisions|Pl. provisions = zásoby jídla
peer|Pl. peers|pozorně se dívat (peer at)
novel|-|román (a novel)
redundant|-|propuštěný pro nadbytečnost (be made redundant)
adverse|more adverse · the most adverse|
subtle|subtler · the subtlest|
candid|more candid · the most candid|upřímná fotka (a candid photo)
astute|more astute · the most astute|
volatile|more volatile · the most volatile|těkavý (chemie)
robust|more robust · the most robust|
`;
// </TVARY>
const VOCAB_FORMS: Record<string, [string, string]> = {};
VOCAB_FORMS_RAW.split('\n').forEach((line) => {
  const [w, forms, more] = line.split('|');
  if (w && (forms || more)) VOCAB_FORMS[w] = [forms || '', more || ''];
});
const VOCAB_EXAMPLES: Record<string, [string, string]> = {};
VOCAB_EXAMPLES_RAW.split('\n').forEach((line) => {
  const [w, de, cz] = line.split('|');
  if (w && de && cz) VOCAB_EXAMPLES[w] = [de, cz];
});

function buildFull2000Vocabulary(): VocabWord[] {
  // Ručně vybraná slova s ukázkovými větami jdou první, pak seznam slov podle obtížnosti
  // (max. 500 na obtížnost, žádné slovo se neopakuje). Angličtina zatím A1 a A2.
  const posMap: Record<string, PartOfSpeech> = { n: 'noun', v: 'verb', a: 'adj_prep' };
  const keyOf = (de: string) => de.replace(/\s*\(.*?\)/g, '').trim().toLowerCase();
  const seen = new Set<string>();
  const result: VocabWord[] = [];
  const levels: CefrLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1'];
  levels.forEach((level) => {
    const bucket: Omit<VocabWord, 'id' | 'rank'>[] = [];
    CURATED_CORE_WORDS.filter((w) => w.level === level).forEach((w) => {
      const k = keyOf(w.de);
      if (!seen.has(k)) {
        seen.add(k);
        bucket.push(w);
      }
    });
    VOCAB_DATA[level].split('\n').forEach((line) => {
      const parts = line.split('|');
      if (parts.length !== 4 || bucket.length >= 500) return;
      const [de, cz, pos, category] = parts;
      const k = keyOf(de);
      if (seen.has(k)) return;
      seen.add(k);
      const ex = VOCAB_EXAMPLES[de];
      bucket.push({ de, cz, pos: posMap[pos] || 'adj_prep', level, category, exampleDe: ex ? ex[0] : '', exampleCz: ex ? ex[1] : '' });
    });
    bucket.forEach((w) => {
      const rank = result.length + 1;
      const f = VOCAB_FORMS[w.de];
      result.push(f ? { ...w, forms: f[0] || undefined, more: f[1] || undefined, id: rank, rank } : { ...w, id: rank, rank });
    });
  });
  return result;
}

// ============================================================================
// PŘEHLED VĚTNÝCH VZORCŮ
// ============================================================================
const GRAMMAR_PATTERNS = [
  {
    id: 'pat-svo',
    title: '1. Oznamovací věta: podmět – sloveso – předmět',
    badge: 'Základní vzorec (A1)',
    description: 'Podmět stojí na začátku, hned za ním sloveso a za slovesem předmět. Pořadí určuje význam – „The dog sees the cat“ je něco jiného než „The cat sees the dog“.',
    blocks: [
      { pos: 'noun' as PartOfSpeech, slot: '1. Podmět (Kdo?)', word: 'My sister' },
      { pos: 'verb' as PartOfSpeech, slot: '2. Sloveso (Co dělá?)', word: 'has' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '3. Přívlastek (Jaký?)', word: 'a small' },
      { pos: 'noun' as PartOfSpeech, slot: '4. Předmět (Co?)', word: 'flat.' }
    ],
    cz: 'Moje sestra má malý byt.'
  },
  {
    id: 'pat-do',
    title: '2. Otázka a zápor s do / does',
    badge: 'Pomocné sloveso (A1)',
    description: "V přítomném čase potřebuje otázka Do / Does a zápor don't / doesn't. Hlavní sloveso pak zůstává v základním tvaru (bez -s).",
    blocks: [
      { pos: 'verb' as PartOfSpeech, slot: '1. Do / Does', word: 'Does' },
      { pos: 'noun' as PartOfSpeech, slot: '2. Podmět (Kdo?)', word: 'she' },
      { pos: 'verb' as PartOfSpeech, slot: '3. Sloveso', word: 'speak' },
      { pos: 'noun' as PartOfSpeech, slot: '4. Předmět (Co?)', word: 'English?' }
    ],
    cz: 'Mluví (ona) anglicky?'
  },
  {
    id: 'pat-freq',
    title: '3. Jak často? Příslovce před slovesem',
    badge: 'Častá chyba (A1)',
    description: 'Always, usually, often, sometimes a never stojí mezi podmětem a slovesem. Česky říkáme „Piju vždycky kávu“, anglicky ale „I always drink coffee“.',
    blocks: [
      { pos: 'noun' as PartOfSpeech, slot: '1. Podmět (Kdo?)', word: 'I' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '2. Jak často?', word: 'always' },
      { pos: 'verb' as PartOfSpeech, slot: '3. Sloveso', word: 'drink' },
      { pos: 'noun' as PartOfSpeech, slot: '4. Předmět (Co?)', word: 'coffee.' }
    ],
    cz: 'Vždycky piju (já) kávu.'
  },
  {
    id: 'pat-cont',
    title: '4. Co se děje právě teď: am / is / are + -ing',
    badge: 'Průběhový čas (A2)',
    description: 'Pro děj, který právě probíhá, použij tvar be a sloveso s -ing. Prostý tvar (I read) znamená, co dělám obvykle.',
    blocks: [
      { pos: 'noun' as PartOfSpeech, slot: '1. Podmět (Kdo?)', word: 'The children' },
      { pos: 'verb' as PartOfSpeech, slot: '2. am / is / are', word: 'are' },
      { pos: 'verb' as PartOfSpeech, slot: '3. Sloveso -ing', word: 'playing' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '4. Kde?', word: 'in the garden.' }
    ],
    cz: 'Děti si hrají na zahradě.'
  },
  {
    id: 'pat-past',
    title: '5. Minulý čas: čas na začátku, podmět zůstává před slovesem',
    badge: 'Pozor na inverzi (A2)',
    description: 'I když věta začíná časem (Yesterday, Last week), podmět zůstává před slovesem. Žádné „Yesterday went I“. Otázka a zápor v minulosti mají did / didn’t a základní tvar slovesa.',
    blocks: [
      { pos: 'adj_prep' as PartOfSpeech, slot: '1. Kdy?', word: 'Yesterday' },
      { pos: 'noun' as PartOfSpeech, slot: '2. Podmět (Kdo?)', word: 'I' },
      { pos: 'verb' as PartOfSpeech, slot: '3. Sloveso (minulý čas)', word: 'went' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '4. Kam?', word: 'to the cinema.' }
    ],
    cz: 'Včera jsem (já) šel/šla do kina.'
  },
  {
    id: 'pat-will',
    title: '6. Budoucnost: will a going to',
    badge: 'Budoucnost (A2)',
    description: 'Will + sloveso pro rozhodnutí a předpověď (I will call you), be going to + sloveso pro plán (We are going to visit…). Časový údaj patří na konec.',
    blocks: [
      { pos: 'noun' as PartOfSpeech, slot: '1. Podmět (Kdo?)', word: 'I' },
      { pos: 'verb' as PartOfSpeech, slot: '2. will', word: 'will' },
      { pos: 'verb' as PartOfSpeech, slot: '3. Sloveso', word: 'call' },
      { pos: 'noun' as PartOfSpeech, slot: '4. Komu?', word: 'you' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '5. Kdy?', word: 'tomorrow.' }
    ],
    cz: 'Zítra ti (já) zavolám.'
  },
  {
    id: 'pat-if',
    title: '7. Podmínky: If …, will / would',
    badge: 'Kondicionály (B1–B2)',
    description: 'Reálná podmínka: If + přítomný čas, will + sloveso. Nereálná: If + minulý čas, would + sloveso. Will ani would nikdy nepatří do části s if.',
    blocks: [
      { pos: 'adj_prep' as PartOfSpeech, slot: '1. If + minulý čas', word: 'If I had more time,' },
      { pos: 'noun' as PartOfSpeech, slot: '2. Podmět', word: 'I' },
      { pos: 'verb' as PartOfSpeech, slot: '3. would', word: 'would' },
      { pos: 'verb' as PartOfSpeech, slot: '4. Sloveso', word: 'travel' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '5. Zbytek', word: 'more.' }
    ],
    cz: 'Kdybych (já) měl(a) víc času, víc bych cestoval(a).'
  },
  {
    id: 'pat-pass',
    title: '8. Trpný rod: věc na začátku',
    badge: 'Trpný rod (B1)',
    description: 'Když je důležitější věc než ten, kdo ji dělá, dej ji na začátek a použij be + příčestí. Původce můžeš doplnit s by.',
    blocks: [
      { pos: 'noun' as PartOfSpeech, slot: '1. Co?', word: 'The castle' },
      { pos: 'verb' as PartOfSpeech, slot: '2. was / were', word: 'was' },
      { pos: 'verb' as PartOfSpeech, slot: '3. Příčestí', word: 'built' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '4. Kdy?', word: 'in the 14th century.' }
    ],
    cz: 'Ten hrad byl postaven ve 14. století.'
  }
];

// ============================================================================
// ÚVODY K LEKCÍM – vysvětlení před první návštěvou úrovně (lze přeskočit i kdykoliv vyvolat přes ℹ️)
// ============================================================================
type IntroChunk = { text: string; pos: PartOfSpeech; slot: string };

const LESSON_HOW_IT_WORKS: string[] = [
  'Úroveň má 10 vět. U každé vidíš český překlad a pod ním banku slov – barevné kartičky s kousky anglické věty.',
  'Klikáním na kartičky skládáš větu ve správném pořadí. Kliknutím na kartičku v sestavené větě ji vrátíš zpět do banky.',
  'Barvy ti napoví roli slova: 🔵 modrá = jména a zájmena (kdo, co), 🔴 červená = slovesa včetně pomocných (am, do, will, can), 🟡 žlutá = předložky, přídavná jména a příslovce (jak, kde, kdy).',
  'V bance jsou vždy dvě kartičky navíc (chytáky). Do věty nepatří – bývá to jiný tvar slovesa (drink / drinks) nebo podobné slovo, tak si je dobře prohlédni.',
  'Máš 5 srdíček. Každá chyba stojí jedno a věta se uloží do Chybovníku, kde si ji můžeš procvičit znovu. V Klidném režimu jsou srdíčka neomezená.',
  'Věty č. 3, 6 a 9 jsou poslechové: větu neuvidíš česky, ale uslyšíš ji anglicky (čte ji syntéza řeči tvého prohlížeče, britská angličtina) a skládáš, co slyšíš. Po správném složení se ukáže český překlad. Když teď nemůžeš poslouchat, poslech jde na 15 minut vypnout.',
  'Tlačítko „💡 Zobrazit nápovědu (Větný vzorec)“ ukáže, co patří na které místo. „Ukázka chyby slovosledu“ předvede nejčastější chybu.',
  'Po správné odpovědi uslyšíš celou větu. Za dokončenou úroveň dostaneš XP – sčítají se s XP z ostatních jazyků.'
];

// Témata školního režimu (Učivo ze školy): převzaté úrovně + generátor podle vzorců; overeno:false = nové věty ještě nezkontroloval člověk
// Nové věty tématu (extra): řádky jako u enLevel
const enExtra = (info: EnInfo, rows: EnRow[]): RawSentenceSpec[] => rows.map((r) => enSpec(r[0], r[1], r[2], r[3] || info));
const I_HAVEGOTQ: EnInfo = {
  label: '[1. Have / Has] + [2. Podmět] + [3. got] + [4. Co?]',
  rule: 'Otázka s have got: Have (u he / she / it Has) jde na začátek, za ním podmět a got. Bez do / does: ne „Do you have got…?“, ale „Have you got…?“.',
  formula: [fs('1. Have / Has', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. got', '', 'verb'), fs('4. Zbytek', 'Co?', 'any')]
};
const I_HAVETOQ: EnInfo = {
  label: '[1. Do / Does] + [2. Podmět] + [3. have to] + [4. Sloveso] + [5. Zbytek]',
  rule: 'Otázka s have to se tvoří s Do (u he / she / it Does) a have to zůstává bez -s: Does she have to…?, ne „Does she has to…?“.',
  formula: [fs('1. Do / Does', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. have to', 'Musí?', 'verb'), fs('4. Sloveso', 'Co udělat?', 'verb'), fs('5. Zbytek', 'Co / Kam?', 'any')]
};
const I_S_PLURAL: EnInfo = {
  label: '[1. Podmět (množné číslo)] + [2. Sloveso (are / bez -s)] + [3. Zbytek]',
  rule: 'Množné číslo má většinou -s, ale pozor na nepravidelné tvary: children, men, women, feet, teeth, mice, geese, people, sheep. Podmět v množném čísle má are a sloveso bez -s: The children are…, ne „The childs is…“.',
  formula: [fs('1. Podmět', 'Kdo / Co? (víc)', 'noun'), fs('2. Sloveso', 'Co dělají? / Jací jsou?', 'verb'), fs('3. Zbytek', 'Co / Jaký / Kde?', 'any')]
};
const I_S_PREP: EnInfo = {
  label: '[1. Podmět] + [2. Sloveso] + [3. (Co?)] + [4. in / on / at + Kde? / Kdy?]',
  rule: 'in = uvnitř, ve městě, v měsíci, roce, ročním období a části dne (in the box, in July, in the morning). on = na povrchu a ve dny (on the table, on Monday). at = na určitém místě a v hodinu (at school, at home, at seven o’clock, at the weekend, at night).',
  formula: [fs('1. Podmět', 'Kdo / Co?', 'noun'), fs('2. Sloveso', 'Co dělá? / Je?', 'verb'), fs('3. Zbytek', 'Co?', 'any'), fs('4. in / on / at', 'Kde / Kdy?', 'adj_prep')]
};
const I_S_POSS: EnInfo = {
  label: '[1. Podmět (my / Tom’s …)] + [2. Sloveso] + [3. Zbytek (… mine / yours)]',
  rule: 'Před jménem: my, your, his, her, its, our, their (my bag). Samostatně bez jména: mine, yours, his, hers, ours, theirs – bez apostrofu (The bag is mine). Čí: Tom’s dog, u množného čísla na -s jen apostrof za s (my parents’ car), ale the children’s room.',
  formula: [fs('1. Podmět', 'Čí? / Kdo?', 'noun'), fs('2. Sloveso', 'Co dělá? / Je?', 'verb'), fs('3. Zbytek', 'Čí / Co?', 'any')]
};
const I_S_WHQ: EnInfo = {
  label: '[1. Tázací slovo] + [2. is / are / do / does / did / can / have] + [3. Podmět] + [4. Sloveso] + [5. Zbytek]',
  rule: 'Tázací slovo jde na začátek, za ním pomocné sloveso a pak podmět: Where do you live?, ne „Where you live?“. Po do / does / did / can je základní tvar slovesa. Když se ptáš na podmět (Who lives here?, Which bus goes…?), do / does nepotřebuješ.',
  formula: [fs('1. Tázací slovo', 'Co / Kde / Kdy / Proč?', 'adj_prep'), fs('2. Pomocné sloveso', 'is / do / did / can?', 'verb'), fs('3. Podmět', 'Kdo?', 'noun'), fs('4. Sloveso', 'Co dělá?', 'verb'), fs('5. Zbytek', 'Další?', 'any')]
};
const I_S_IMP: EnInfo = {
  label: "[1. (Please / Don't / Let's)] + [2. Sloveso (základní tvar)] + [3. Zbytek]",
  rule: "Rozkaz nemá podmět: začíná rovnou základním tvarem slovesa (Open the window, Be quiet). Zákaz: Don't + sloveso, ne „Not run“. Návrh „pojďme“: Let's + sloveso bez to (Let's go). Zdvořile přidej Please.",
  formula: [fs("1. (Please / Don't / Let's)", 'Prosba / zákaz / návrh?', 'any'), fs('2. Sloveso', 'Co udělej?', 'verb'), fs('3. Zbytek', 'Co / Kde / Jak?', 'any')]
};
const I_S_SOME: EnInfo = {
  label: '[1. Podmět] + [2. Sloveso] + [3. some / any / much / many] + [4. Co?]',
  rule: 'Some (nějaký, trochu) patří do oznamovací věty, any do záporu a otázky: I have got some apples, I haven’t got any money. Many jen s počitatelnými (many friends), much s nepočitatelnými (much time); v oznamovací větě „hodně“ = a lot of.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. Sloveso', 'Co dělá?', 'verb'), fs('3. some / any…', 'Kolik?', 'adj_prep'), fs('4. Co?', 'Čeho?', 'noun')]
};
const I_S_THEREQ: EnInfo = {
  label: '[1. Is / Are] + [2. there] + [3. any + co?] + [4. Kde?]',
  rule: 'Otázka s there is / there are: Is / Are jde na začátek, za ním there. V otázce je any, ne some: Is there any milk in the fridge?',
  formula: [fs('1. Is / Are', 'Otázka', 'verb'), fs('2. there', '', 'noun'), fs('3. any + co?', 'Co tam je?', 'any'), fs('4. Kde?', 'Kde?', 'adj_prep')]
};
const I_S_HOWQ: EnInfo = {
  label: '[1. How many / How much] + [2. Co?] + [3. Pomocné sloveso] + [4. Podmět] + [5. Sloveso] + [6. Zbytek]',
  rule: 'How many = kolik kusů (počitatelné v množném čísle: How many friends…?), How much = kolik čeho (nepočitatelné: How much water…?). Za tím obyčejná otázka: do / does / have + podmět + sloveso.',
  formula: [fs('1. How many / much', 'Kolik?', 'adj_prep'), fs('2. Co?', 'Čeho?', 'noun'), fs('3. Pomocné sloveso', 'do / have / are', 'verb'), fs('4. Podmět', 'Kdo?', 'noun'), fs('5. Sloveso', 'Co dělá?', 'any'), fs('6. Zbytek', 'Kde / Kdy?', 'any')]
};
const I_S_ART: EnInfo = {
  label: '[1. Podmět] + [2. Sloveso] + [3. a / an / the / bez členu + co?] + [4. Zbytek]',
  rule: 'A před souhláskou, an před samohláskovou výslovností (a dog, an apple, an hour). A / an = jeden, nějaký (i u povolání: She is a nurse), the = ten konkrétní, známý nebo jediný (the door, the sun). Obecně o věcech v množném čísle nebo nepočitatelných člen nedáváš (I like dogs). Play the guitar, ale play football; bez členu at home, to school, by bus, to bed.',
  formula: [fs('1. Podmět', 'Kdo / Co?', 'noun'), fs('2. Sloveso', 'Co dělá? / Jaký je?', 'verb'), fs('3. Člen + co?', 'a / an / the?', 'any'), fs('4. Zbytek', 'Kde / Kdy?', 'any')]
};
const I_S_FREQBE: EnInfo = {
  label: '[1. Podmět] + [2. am / is / are] + [3. Jak často?] + [4. Jaký / Kde?]',
  rule: 'U slovesa be stojí příslovce četnosti ZA ním: She is always late, ne „She always is late“. U ostatních sloves je před slovesem: She always walks.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. am / is / are', 'Je?', 'verb'), fs('3. Jak často?', 'always / never…', 'adj_prep'), fs('4. Zbytek', 'Jaký / Kde?', 'any')]
};
const I_S_FREQQ: EnInfo = {
  label: '[1. How often] + [2. do / does] + [3. Podmět] + [4. Sloveso] + [5. Zbytek]',
  rule: 'Na četnost se ptáš How often + do (u he / she / it does) + podmět + základní tvar slovesa: How often does Tom go…?, ne „How often Tom goes…?“.',
  formula: [fs('1. How often', 'Jak často?', 'adj_prep'), fs('2. do / does', 'Otázka', 'verb'), fs('3. Podmět', 'Kdo?', 'noun'), fs('4. Sloveso', 'Co dělá?', 'verb'), fs('5. Zbytek', 'Co / Kam?', 'any')]
};
const I_S_COND0: EnInfo = {
  label: '[1. If / When + přítomný čas] + [2. Podmět] + [3. Sloveso (přítomný čas)] + [4. Zbytek]',
  rule: 'Nultý kondicionál = obecná pravda, která platí vždycky. V obou částech je přítomný čas prostý (u he / she / it s -s): If you heat ice, it melts. Žádné will.',
  formula: [fs('1. If / When …', 'Kdy? Za jaké podmínky?', 'adj_prep'), fs('2. Podmět', 'Kdo / Co?', 'noun'), fs('3. Sloveso', 'Co se stane?', 'verb'), fs('4. Zbytek', 'Co / Jak?', 'any')]
};
const I_S_COND0B: EnInfo = {
  label: '[1. Podmět] + [2. Sloveso (přítomný čas)] + [3. if / when + přítomný čas]',
  rule: 'Podmínka může stát i na konci, pak bez čárky: Plants grow if they get enough light. I po if / when je přítomný čas, ne will.',
  formula: [fs('1. Podmět', 'Kdo / Co?', 'noun'), fs('2. Sloveso', 'Co se stane?', 'verb'), fs('3. if / when …', 'Kdy?', 'adj_prep')]
};
const I_S_COND0Q: EnInfo = {
  label: '[1. What] + [2. happens / do + podmět + do] + [3. if / when + přítomný čas]',
  rule: 'Otázka na obecnou pravdu: What happens if…? (Co se stane, když…?) nebo What do you do when…? I v otázce je po if / when přítomný čas, ne will.',
  formula: [fs('1. What', 'Co?', 'adj_prep'), fs('2. Sloveso', 'Co se stane / dělá?', 'verb'), fs('3. if / when …', 'Kdy?', 'adj_prep')]
};
const I_S_PHR2: EnInfo = {
  label: '[1. Podmět] + [2. Frázové sloveso] + [3. Zbytek]',
  rule: 'Frázové sloveso je jeden celek s vlastním významem (get up = vstávat, look for = hledat, look after = starat se). U look for / look after / get on jde předmět vždycky až ZA celé sloveso: I am looking for my keys.',
  formula: [fs('1. Podmět', 'Kdo?', 'noun'), fs('2. Frázové sloveso', 'Co dělá?', 'verb'), fs('3. Zbytek', 'Co / Koho / Kdy?', 'any')]
};
const I_S_CAUSQ: EnInfo = {
  label: '[1. (Kde / Kdy) + pomocné sloveso] + [2. Podmět] + [3. have] + [4. Co?] + [5. Příčestí]',
  rule: 'Otázka s have something done: pomocné sloveso podle času jde před podmět (do / does, did, have, are … going to), have a příčestí zůstávají za ním: Where do you have your hair cut?, Have you had your computer repaired?',
  formula: [fs('1. Otázka', 'Kde / Kdy? + pomocné sloveso', 'any'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. have', 'Nechat', 'verb'), fs('4. Co?', 'Věc', 'noun'), fs('5. Příčestí', 'Co se s tím stane?', 'verb')]
};
const I_S_FUTCONT: EnInfo = {
  label: "[1. Kdy? (…,)] + [2. Podmět] + [3. will be / won't be] + [4. Sloveso -ing] + [5. Zbytek]",
  rule: 'Budoucí průběhový čas: will be + -ing. Co bude v určitou chvíli v budoucnu zrovna probíhat: This time tomorrow, I will be flying. Po when (až) je přítomný čas, ne will: When you arrive, …',
  formula: [fs('1. Kdy?', 'V kterou chvíli?', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. will be', 'Pomocná slovesa', 'verb'), fs('4. Sloveso -ing', 'Co bude dělat?', 'verb'), fs('5. Zbytek', 'Co / Kde?', 'any')]
};
const I_S_FUTPERF: EnInfo = {
  label: "[1. By … (Do kdy?)] + [2. Podmět] + [3. will have / won't have] + [4. Příčestí] + [5. Zbytek]",
  rule: 'Předbudoucí čas: will have + příčestí. Co už bude hotové do určité chvíle v budoucnu: By Friday, I will have finished. „Do pátku“ je by Friday, ne until Friday. Po by the time (než) je přítomný čas, ne will.',
  formula: [fs('1. By …', 'Do kdy?', 'adj_prep'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. will have', 'Pomocná slovesa', 'verb'), fs('4. Příčestí', 'Co bude hotové?', 'verb'), fs('5. Zbytek', 'Co?', 'any')]
};
const I_S_FUTQ: EnInfo = {
  label: '[1. (What) Will] + [2. Podmět] + [3. be + -ing / have + příčestí] + [4. Zbytek]',
  rule: 'Otázka: Will jde před podmět, za něj be + -ing (Will you be using…?) nebo have + příčestí (Will you have finished…?).',
  formula: [fs('1. Will', 'Otázka', 'verb'), fs('2. Podmět', 'Kdo?', 'noun'), fs('3. be -ing / have + příčestí', 'Co bude dělat / mít hotové?', 'verb'), fs('4. Zbytek', 'Co / Kdy?', 'any')]
};
const SCHOOL_TOPICS: SchoolTopic[] = [
  { id: 'be', title: 'Sloveso be (am/is/are)', group: 'dalsi', grade: '3. tř.', explain: "Sloveso be se mění podle podmětu: I am, he/she/it is, we/you/they are. Věta se skládá: podmět + am/is/are + zbytek. Zápor: am not, isn't, aren't (I am not tired). Česky „mám hlad, je mi zima, je mi 12“ se řekne s be (I am hungry, I am cold, I am twelve years old).", example: 'I:n|am:v|a student.:n', levels: ['en1'], extra: enExtra(I_SVO, [
    ['Je mi (já) dvanáct let.', 'I:n|am:v|twelve years old:a', 'have:v|is:v'],
    ['Můj pes je malý a černý.', 'My dog:n|is:v|small and black:a', 'are:v|My cat:n'],
    ['Jsme (my) ve stejné třídě.', 'We:n|are:v|in the same class:a', 'is:v|am:v'],
    ['Náš učitel je velmi milý.', 'Our teacher:n|is:v|very nice:a', 'are:v|very strict:a'],
    ['Moji kamarádi jsou v parku.', 'My friends:n|are:v|in the park:a', 'is:v|am:v'],
    ['Ten pes má hlad.', 'The dog:n|is:v|hungry:a', 'has:v|are:v'],
    ['Je mi (já) zima.', 'I:n|am:v|cold:a', 'have:v|is:v'],
    ['Je (on) z Anglie.', 'He:n|is:v|from England:a', 'are:v|am:v'],
    ['Ta jablka jsou zelená.', 'The apples:n|are:v|green:a', 'is:v|red:a'],
    ['Moje máma je doma.', 'My mum:n|is:v|at home:a', 'are:v|at school:a'],
    ['Nejsem (já) unavený(á).', 'I:n|am not:v|tired:a', "isn't:v|aren't:v"],
    ['Můj bratr není doma.', "My brother:n|isn't:v|at home:a", "aren't:v|am not:v"],
    ['Nejsme (my) ve škole.', "We:n|aren't:v|at school:a", "isn't:v|am not:v"],
    ['Moje oblíbená barva je modrá.', 'My favourite colour:n|is:v|blue:a', 'are:v|red:a'],
    ['Ty a já jsme kamarádi.', 'You and I:n|are:v|friends:n', 'am:v|is:v'],
    ['Je (to) moje nová taška.', 'It:n|is:v|my new:a|bag:n', 'are:v|old:a'],
    ['Moje babička je stará, ale veselá.', 'My grandma:n|is:v|old but cheerful:a', 'are:v|young:a'],
    ['Dnes je pondělí.', 'Today:n|is:v|Monday:n', 'are:v|Sunday:n'],
    ['Ty knihy jsou na stole.', 'The books:n|are:v|on the table:a', 'is:v|under the table:a'],
    ['Tom a Anna jsou sourozenci.', 'Tom and Anna:n|are:v|brother and sister:n', 'is:v|am:v']
  ]), overeno: true },
  { id: 'privlastnovaci', title: 'Přivlastňovací tvary (my / mine, Tom\'s)', group: 'dalsi', grade: '3. tř.', explain: 'Před jménem: my, your, his, her, its, our, their (my bag, its toy). Samostatně bez jména: mine, yours, his, hers, ours, theirs (The bag is mine). Čí: Tom’s dog, u množného čísla na -s jen apostrof (my parents’ car), ale the children’s room.', example: "This:n|is:v|Tom's bike.:n", levels: [], extra: enExtra(I_S_POSS, [
    ['Moje máma je učitelka.', 'My mum:n|is:v|a teacher:n', 'Mine mum:n|Me mum:n'],
    ['Tvůj pes je velmi chytrý.', 'Your dog:n|is:v|very clever:a', 'You dog:n|Yours dog:n'],
    ['Jeho jméno je Tom.', 'His name:n|is:v|Tom:n', 'He name:n|Him name:n'],
    ['Její kočka má modré oči.', 'Her cat:n|has:v|blue eyes:n', 'She cat:n|Hers cat:n'],
    ['Náš dům je blízko školy.', 'Our house:n|is:v|near the school:a', 'Ours house:n|Us house:n'],
    ['Jejich auto je červené.', 'Their car:n|is:v|red:a', 'They car:n|Theirs car:n'],
    ['Ten pes má rád svou misku.', 'The dog:n|likes:v|its bowl:n', "it's bowl:n|it bowl:n"],
    ['Tom a jeho sestra jsou ve škole.', 'Tom and his sister:n|are:v|at school:a', 'Tom and him sister:n|Tom and he sister:n'],
    ['Moji rodiče milují svou zahradu.', 'My parents:n|love:v|their garden:n', 'they garden:n|theirs garden:n'],
    ['Anna miluje svého psa.', 'Anna:n|loves:v|her dog:n', 'his dog:n|she dog:n'],
    ['Tahle taška je moje.', 'This bag:n|is:v|mine:a', 'my:a|me:a'],
    ['To kolo je jeho.', 'That bike:n|is:v|his:a', "him:a|he's:a"],
    ['Ten deštník je její.', 'The umbrella:n|is:v|hers:a', "her's:a|her:a"],
    ['Ten dům je náš.', 'That house:n|is:v|ours:a', "our's:a|our:a"],
    ['Ty klíče jsou jejich.', 'The keys:n|are:v|theirs:a', "their's:a|their:a"],
    ['Ty boty jsou moje, ne tvoje.', 'The shoes:n|are:v|mine,:a|not yours:a', 'my,:a|not your:a'],
    ['Tvoje taška je větší než moje.', 'Your bag:n|is:v|bigger:a|than mine:a', 'than my:a|than me:a'],
    ['Tomův pes je černý.', "Tom's dog:n|is:v|black:a", 'Toms dog:n|The dog of Tom:n'],
    ['Annina máma je lékařka.', "Anna's mum:n|is:v|a doctor:n", 'Annas mum:n|Anna mum:n'],
    ['Pokoj mojí sestry je malý.', "My sister's room:n|is:v|small:a", 'My sisters room:n|My sister room:n'],
    ['Auto mých rodičů je staré.', "My parents' car:n|is:v|old:a", "My parent's car:n|My parents's car:n"],
    ['Pokoj mých bratrů je velký.', "My brothers' room:n|is:v|big:a", "My brother's room:n|My brothers's room:n"],
    ['Dětský pokoj je nahoře.', "The children's room:n|is:v|upstairs:a", "The childrens' room:n|The childrens room:n"],
    ['Tom je kamarád mého bratra.', "Tom:n|is:v|my brother's friend:n", 'my brothers friend:n|my brother friend:n'],
    ['Náš pes miluje svou hračku.', 'Our dog:n|loves:v|its toy:n', "it's toy:n|it toy:n"],
    ['Naši sousedé mají nové auto.', 'Our neighbours:n|have got:v|a new car:n', 'Ours neighbours:n|has got:v'],
    ['Jejich učitel je přísný.', 'Their teacher:n|is:v|strict:a', 'There teacher:n|Theirs teacher:n'],
    ['Jeho sestra hraje na klavír.', 'His sister:n|plays:v|the piano:n', "He's sister:n|Him sister:n"],
    ['Její bratr chodí do mé třídy.', 'Her brother:n|is:v|in my class:a', "She's brother:n|in mine class:a"],
    ['Myju si (já) ruce.', 'I:n|wash:v|my hands:n', 'mine hands:n|me hands:n']
  ]), overeno: true },
  { id: 'have-got', title: 'have got / has got', group: 'dalsi', grade: '3.–4. tř.', explain: "Co mám: I/you/we/they have got, he/she/it has got. Zápor haven't / hasn't got, otázka Have / Has + podmět + got…?", example: 'She:n|has got:v|a brother.:n', levels: [], extra: enExtra(I_SVO, [
    ['Mám (já) nové kolo.', 'I:n|have got:v|a new:a|bike:n', 'has got:v|an old:a'],
    ['Můj kamarád má dvě sestry.', 'My friend:n|has got:v|two sisters:n', 'have got:v|two sister:n'],
    ['Máme (my) psa a kočku.', 'We:n|have got:v|a dog and a cat:n', 'has got:v|are:v'],
    ['Ona má dlouhé vlasy.', 'She:n|has got:v|long hair:n', 'have got:v|long hairs:n'],
    ['Máš (ty) hezký úsměv.', 'You:n|have got:v|a nice:a|smile:n', 'has got:v|are:v'],
    ['Nemám (já) mobil.', "I:n|haven't got:v|a phone:n", "hasn't got:v|don't got:v"],
    ['Můj bratr nemá kolo.', "My brother:n|hasn't got:v|a bike:n", "haven't got:v|doesn't got:v"],
    ['Naše škola má velkou tělocvičnu.', 'Our school:n|has got:v|a big:a|gym:n', 'have got:v|a small:a'],
    ['Moji rodiče mají červené auto.', 'My parents:n|have got:v|a red car:n', 'has got:v|a car red:n'],
    ['Ten pes má hnědé uši.', 'The dog:n|has got:v|brown ears:n', 'have got:v|ears brown:n'],
    ['Mají (oni) tři děti.', 'They:n|have got:v|three children:n', 'has got:v|three childs:n'],
    ['Tom má modré oči.', 'Tom:n|has got:v|blue eyes:n', 'have got:v|eyes blue:n'],
    ['Dnes nemáme (my) žádný úkol.', "We:n|haven't got:v|any homework:n|today:a", "hasn't got:v|any homeworks:n"],
    ['Moje sestra má nový telefon.', 'My sister:n|has got:v|a new:a|phone:n', 'have got:v|an old:a'],
    ['Bolí mě (já) hlava.', 'I:n|have got:v|a headache:n', 'has got:v|am:v'],
    ['Ona nemá sourozence.', "She:n|hasn't got:v|any brothers or sisters:n", "haven't got:v|doesn't got:v"],
    ['Ten hotel má bazén.', 'The hotel:n|has got:v|a swimming pool:n', 'have got:v|are:v'],
    ['Můj děda má šedé vousy.', 'My grandad:n|has got:v|a grey beard:n', 'have got:v|a beard grey:n'],
    ['Máme (my) nového spolužáka.', 'We:n|have got:v|a new:a|classmate:n', 'has got:v|an new:a'],
    ['Moje kamarádka má hodně knih.', 'My friend:n|has got:v|a lot of books:n', 'have got:v|a lot of book:n'],
    ['Mám (já) dva bratry.', 'I:n|have got:v|two brothers:n', 'has got:v|two brother:n'],
    ['Tvůj byt má balkon.', 'Your flat:n|has got:v|a balcony:n', 'have got:v|are:v'],
    ['Nemáme (my) auto.', "We:n|haven't got:v|a car:n", "hasn't got:v|don't got:v"],
    ['Ta kočka má zelené oči.', 'The cat:n|has got:v|green eyes:n', 'have got:v|eyes green:n'],
    ['Moji prarodiče mají velkou zahradu.', 'My grandparents:n|have got:v|a big:a|garden:n', 'has got:v|a small:a'],
    ['Anna nemá čas.', "Anna:n|hasn't got:v|time:n", "haven't got:v|doesn't got:v"],
    ['Máš (ty) domácího mazlíčka?', 'Have:v|you:n|got:v|a pet:n', 'Has:v|Do:v', I_HAVEGOTQ],
    ['Má tvoje sestra kolo?', 'Has:v|your sister:n|got:v|a bike:n', 'Have:v|Does:v', I_HAVEGOTQ],
    ['Máte (vy) nějaké otázky?', 'Have:v|you:n|got:v|any questions:n', 'Has:v|Do:v', I_HAVEGOTQ],
    ['Má (on) bratra?', 'Has:v|he:n|got:v|a brother:n', 'Have:v|Does:v', I_HAVEGOTQ]
  ]), overeno: true },
  { id: 'there-is', title: 'There is / There are', group: 'dalsi', grade: '3.–4. tř.', explain: "Co kde je: There is + jedno (There is a cat), There are + víc (There are two cats), pak kde. Zápor There isn't / There aren't + any (There aren't any eggs), otázka Is there…? / Are there…?", example: 'There:n|are:v|two books:n|on the table.:a', levels: ['en8'], extra: enExtra(I_THERE, [
    ['Ve třídě je tabule.', 'There:n|is:v|a board:n|in the classroom:a', 'are:v|boards:n'],
    ['V mém penálu jsou tři tužky.', 'There:n|are:v|three pencils:n|in my pencil case:a', 'is:v|three pencil:n'],
    ['Na stole je počítač.', 'There:n|is:v|a computer:n|on the table:a', 'are:v|computers:n'],
    ['V naší škole je jídelna.', 'There:n|is:v|a canteen:n|in our school:a', 'are:v|canteens:n'],
    ['V lese je hodně stromů.', 'There:n|are:v|a lot of trees:n|in the forest:a', 'is:v|a lot of tree:n'],
    ['V mé tašce je svačina.', 'There:n|is:v|a snack:n|in my bag:a', 'are:v|snacks:n'],
    ['Na zahradě je pes.', 'There:n|is:v|a dog:n|in the garden:a', 'are:v|on the garden:a'],
    ['Ve městě jsou dvě kina.', 'There:n|are:v|two cinemas:n|in the town:a', 'is:v|two cinema:n'],
    ['Pod postelí je kočka.', 'There:n|is:v|a cat:n|under the bed:a', 'are:v|on the bed:a'],
    ['V lednici nejsou žádná vajíčka.', "There:n|aren't:v|any eggs:n|in the fridge:a", "isn't:v|no eggs:n"],
    ['V naší třídě není počítač.', "There:n|isn't:v|a computer:n|in our classroom:a", "aren't:v|no computer:n"],
    ['Na obrázku jsou dvě děti.', 'There:n|are:v|two children:n|in the picture:a', 'is:v|on the picture:a'],
    ['Ve váze jsou květiny.', 'There:n|are:v|flowers:n|in the vase:a', 'is:v|a flowers:n'],
    ['V parku je hřiště.', 'There:n|is:v|a playground:n|in the park:a', 'are:v|playgrounds:n'],
    ['Na poličce je hodně knih.', 'There:n|are:v|a lot of books:n|on the shelf:a', 'is:v|in the shelf:a'],
    ['V naší ulici není obchod.', "There:n|isn't:v|a shop:n|in our street:a", "aren't:v|no shop:n"],
    ['Ve sklenici je voda.', 'There:n|is:v|some water:n|in the glass:a', 'are:v|a water:n'],
    ['V autobuse je hodně lidí.', 'There:n|are:v|a lot of people:n|on the bus:a', 'is:v|a lot of peoples:n'],
    ['Na nebi je duha.', 'There:n|is:v|a rainbow:n|in the sky:a', 'are:v|on the sky:a'],
    ['V mém pokoji jsou dvě okna.', 'There:n|are:v|two windows:n|in my room:a', 'is:v|two window:n']
  ]), overeno: true },
  { id: 'can', title: "can / can't", group: 'dalsi', grade: '3.–4. tř.', explain: "Umím a můžu: podmět + can / can't + základní tvar slovesa, bez -s a bez to (She can swim, I can't cook). Otázka: Can + podmět + sloveso…? (Can you help me?, Where can I buy…?), bez do / does.", example: 'She:n|can:v|swim:v|very well.:a', levels: ['en10'], gen: ['can'], extra: enExtra(I_CAN, [
    ['Moje máma umí mluvit německy.', 'My mum:n|can:v|speak:v|German:n', 'speaks:v|to speak:v'],
    ['Neumím (já) jezdit na kole.', "I:n|can't:v|ride:v|a bike:n", 'rides:v|to ride:v'],
    ['Tom neumí plavat.', "Tom:n|can't:v|swim:v", "doesn't can:v|swims:v"],
    ['Umíš (ty) hrát na klavír?', 'Can:v|you:n|play:v|the piano:n', 'Do:v|plays:v', I_CANQ],
    ['Můžu (já) jít ven?', 'Can:v|I:n|go:v|out:a', 'Do:v|goes:v', I_CANQ],
    ['Moje sestra umí krásně kreslit.', 'My sister:n|can:v|draw:v|beautifully:a', 'draws:v|beautiful:a'],
    ['Dnes nemůžeme (my) přijít.', "We:n|can't:v|come:v|today:a", 'comes:v|to come:v'],
    ['Umí tvůj bratr vařit?', 'Can:v|your brother:n|cook:v', 'Does:v|cooks:v', I_CANQ],
    ['Ptáci umějí létat.', 'Birds:n|can:v|fly:v', 'flies:v|can to:v'],
    ['Anna neumí zpívat.', "Anna:n|can't:v|sing:v", 'sings:v|not can:v'],
    ['Můžeš (ty) mi půjčit pero?', 'Can:v|you:n|lend:v|me:n|a pen:n', 'Do:v|borrow:v', I_CANQ],
    ['Moji rodiče umějí lyžovat.', 'My parents:n|can:v|ski:v', 'skis:v|skiing:v'],
    ['Nemůžu (já) najít klíče.', "I:n|can't:v|find:v|my keys:n", 'finds:v|found:v'],
    ['Umějí (oni) mluvit anglicky?', 'Can:v|they:n|speak:v|English:n', 'Do:v|speaks:v', I_CANQ],
    ['Můj pes umí chytit míček.', 'My dog:n|can:v|catch:v|a ball:n', 'catches:v|to catch:v'],
    ['Můžeš (ty) jít s námi do kina.', 'You:n|can:v|come:v|to the cinema with us:a', 'comes:v|to come:v'],
    ['Tom umí opravit kolo.', 'Tom:n|can:v|fix:v|a bike:n', 'fixes:v|can to:v'],
    ['Nemůže (ona) přijít na oslavu.', "She:n|can't:v|come:v|to the party:a", "doesn't can:v|comes:v"],
    ['Kde můžu (já) koupit lístky?', 'Where:a|can:v|I:n|buy:v|tickets:n', 'does:v|buys:v', I_S_WHQ],
    ['Moje babička neumí používat počítač.', "My grandma:n|can't:v|use:v|a computer:n", 'uses:v|using:v']
  ]), overeno: true },
  { id: 'plural', title: 'Množné číslo', group: 'dalsi', grade: '4. tř.', explain: 'Množné číslo: většinou přidáš -s (cats, toys), po -s, -x, -ch, -sh -es (buses, boxes, peaches), u souhlásky + y -ies (libraries, stories), u některých slov na -f / -fe -ves (knives, leaves, shelves), u tomato -es (tomatoes), ale photos. Nepravidelně: child – children, man – men, woman – women, foot – feet, tooth – teeth, mouse – mice, goose – geese, person – people, sheep – sheep. S množným číslem je are a sloveso bez -s (The children are…, Cats catch…, They don’t like…).', example: 'The children:n|are:v|in the garden.:a', levels: [], extra: enExtra(I_S_PLURAL, [
    ['Ty děti si hrají na hřišti.', 'The children:n|are playing:v|in the playground:a', 'The childs:n|is playing:v'],
    ['Ti muži jsou hasiči.', 'The men:n|are:v|firefighters:n', 'The mans:n|is:v'],
    ['Ty ženy pracují v nemocnici.', 'The women:n|work:v|in a hospital:a', 'The womans:n|works:v'],
    ['Ty ženy jsou moje tety.', 'Those women:n|are:v|my aunts:n', 'Those womans:n|is:v'],
    ['Po výletě mě bolí nohy.', 'My feet:n|hurt:v|after the trip:a', 'My foots:n|hurts:v'],
    ['Čistím si (já) zuby dvakrát denně.', 'I:n|brush:v|my teeth:n|twice a day:a', 'my tooths:n|brushes:v'],
    ['Ten pes má ostré zuby.', 'The dog:n|has got:v|sharp teeth:n', 'have got:v|sharp tooths:n'],
    ['V naší třídě je šestnáct dětí.', 'There:n|are:v|sixteen children:n|in our class:a', 'is:v|sixteen childs:n', I_THERE],
    ['Ty děti nemají rády zeleninu.', "The children:n|don't like:v|vegetables:n", "The childrens:n|doesn't like:v"],
    ['Děti mají rády zmrzlinu.', 'Children:n|like:v|ice cream:n', 'Childrens:n|likes:v'],
    ['Ti lidé jsou moc milí.', 'The people:n|are:v|very nice:a', 'The peoples:n|is:v'],
    ['Ti lidé čekají na autobus.', 'Those people:n|are waiting:v|for the bus:a', 'Those peoples:n|is waiting:v'],
    ['Kočky chytají myši.', 'Cats:n|catch:v|mice:n', 'mouses:n|catches:v'],
    ['Na farmě jsou husy.', 'There:n|are:v|geese:n|on the farm:a', 'is:v|gooses:n', I_THERE],
    ['Moje babička má dvě ovce.', 'My grandma:n|has got:v|two sheep:n', 'have got:v|two sheeps:n'],
    ['Máme (my) dvě kočky.', 'We:n|have:v|two cats:n', 'has:v|two cat:n'],
    ['Ty autobusy jsou červené.', 'The buses:n|are:v|red:a', 'The bus:n|is:v'],
    ['Na stole jsou dvě krabice.', 'There:n|are:v|two boxes:n|on the table:a', 'is:v|two boxs:n', I_THERE],
    ['Ty sklenice jsou čisté.', 'The glasses:n|are:v|clean:a', 'The glasss:n|is:v'],
    ['Ty broskve jsou sladké.', 'The peaches:n|are:v|sweet:a', 'The peachs:n|is:v'],
    ['Ve městě jsou tři knihovny.', 'There:n|are:v|three libraries:n|in the town:a', 'is:v|three librarys:n', I_THERE],
    ['Moji kamarádi mají rádi párty.', 'My friends:n|like:v|parties:n', 'likes:v|partys:n'],
    ['Ty příběhy jsou zajímavé.', 'The stories:n|are:v|interesting:a', 'The storys:n|is:v'],
    ['Ty hračky jsou na zemi.', 'The toys:n|are:v|on the floor:a', 'The toies:n|is:v'],
    ['Ty nože jsou ostré.', 'The knives:n|are:v|sharp:a', 'The knifes:n|is:v'],
    ['Ty listy jsou žluté.', 'The leaves:n|are:v|yellow:a', 'The leafs:n|is:v'],
    ['V mém pokoji jsou dvě police.', 'There:n|are:v|two shelves:n|in my room:a', 'is:v|two shelfs:n', I_THERE],
    ['Ta rajčata jsou zralá.', 'The tomatoes:n|are:v|ripe:a', 'The tomatos:n|is:v'],
    ['Ty fotky jsou z naší dovolené.', 'The photos:n|are:v|from our holiday:a', 'The photoes:n|is:v'],
    ['Ti kluci jsou z Anglie.', 'The boys:n|are:v|from England:a', 'The boyes:n|is:v']
  ]), overeno: true },
  { id: 'predlozky', title: 'Předložky in / on / at', group: 'dalsi', grade: '4. tř.', explain: 'in = uvnitř a ve větším místě, v měsíci, roce, ročním období a části dne (in the box, in bed, in the picture, in London, in a village, in July, in 2012, in summer, in the morning). on = na povrchu a ve dny (on the table, on the wall, on the roof, on Monday, on my birthday). at = na určitém místě a v určitý čas (at school, at home, at work, at a concert, at the bus stop, at seven o’clock, at the weekend, at night).', example: 'The party:n|is:v|on Saturday.:a', levels: [], extra: enExtra(I_S_PREP, [
    ['Kočka je v krabici.', 'The cat:n|is:v|in the box:a', 'on the box:a|at the box:a'],
    ['Tvůj mobil je na stole.', 'Your phone:n|is:v|on the table:a', 'in the table:a|at the table:a'],
    ['Tom je ve škole.', 'Tom:n|is:v|at school:a', 'on school:a|are:v'],
    ['Moje máma je v práci.', 'My mum:n|is:v|at work:a', 'on work:a|are:v'],
    ['Bydlíme (my) v Londýně.', 'We:n|live:v|in London:a', 'at London:a|on London:a'],
    ['Jsou (oni) doma.', 'They:n|are:v|at home:a', 'in home:a|on home:a'],
    ['Na zdi je obraz.', 'There:n|is:v|a picture:n|on the wall:a', 'in the wall:a|at the wall:a', I_THERE],
    ['Jsem (já) na zastávce.', 'I:n|am:v|at the bus stop:a', 'in the bus stop:a|on the bus stop:a'],
    ['Ty klíče jsou v mé tašce.', 'The keys:n|are:v|in my bag:a', 'on my bag:a|at my bag:a'],
    ['Na obrázku je pes.', 'There:n|is:v|a dog:n|in the picture:a', 'on the picture:a|at the picture:a', I_THERE],
    ['Můj táta je v kuchyni.', 'My dad:n|is:v|in the kitchen:a', 'on the kitchen:a|at the kitchen:a'],
    ['Sešit je na poličce.', 'The exercise book:n|is:v|on the shelf:a', 'in the shelf:a|at the shelf:a'],
    ['Moje babička bydlí na vesnici.', 'My grandma:n|lives:v|in a village:a', 'on a village:a|at a village:a'],
    ['Je (on) v posteli.', 'He:n|is:v|in bed:a', 'on bed:a|at bed:a'],
    ['Jsme (my) na koncertě.', 'We:n|are:v|at a concert:a', 'on a concert:a|is:v'],
    ['Na střeše sedí pták.', 'A bird:n|is sitting:v|on the roof:a', 'in the roof:a|at the roof:a'],
    ['Narodil(a) jsem se (já) v červenci.', 'I:n|was born:v|in July:a', 'on July:a|at July:a'],
    ['Narodil se (on) v roce 2012.', 'He:n|was born:v|in 2012:a', 'on 2012:a|at 2012:a'],
    ['Moje narozeniny jsou v květnu.', 'My birthday:n|is:v|in May:a', 'on May:a|at May:a'],
    ['V pondělí máme (my) angličtinu.', 'We:n|have:v|English:n|on Mondays:a', 'in Mondays:a|at Mondays:a'],
    ['V sobotu nechodíme (my) do školy.', "We:n|don't go:v|to school:a|on Saturdays:a", 'in Saturdays:a|at Saturdays:a'],
    ['O narozeninách dostávám (já) dárky.', 'I:n|get:v|presents:n|on my birthday:a', 'in my birthday:a|at birthday:a'],
    ['Vstávám (já) v sedm hodin.', "I:n|get up:v|at seven o'clock:a", "in seven o'clock:a|on seven o'clock:a"],
    ['Škola začíná v osm.', 'School:n|starts:v|at eight:a', 'in eight:a|on eight:a'],
    ['Film začíná v půl osmé.', 'The film:n|starts:v|at half past seven:a', 'in half past seven:a|on half past seven:a'],
    ['O víkendu hraju (já) tenis.', 'I:n|play:v|tennis:n|at the weekend:a', 'in the weekend:a|on weekend:a'],
    ['Ráno piju (já) čaj.', 'I:n|drink:v|tea:n|in the morning:a', 'on the morning:a|at the morning:a'],
    ['Odpoledne mám (já) trénink fotbalu.', 'I:n|have:v|football practice:n|in the afternoon:a', 'on the afternoon:a|at the afternoon:a'],
    ['Sovy loví v noci.', 'Owls:n|hunt:v|at night:a', 'in night:a|on night:a'],
    ['V létě jezdíme (my) k moři.', 'We:n|go:v|to the seaside:a|in summer:a', 'on summer:a|at summer:a']
  ]), overeno: true },
  { id: 'wh-questions', title: 'Otázky s what, where, when…', group: 'dalsi', grade: '4. tř.', explain: 'Tázací slovo (what, where, when, who, why, how, how old, how many, how much, whose, which, what time, what colour) jde na začátek, za něj is / are, do / does, did, can nebo have … got a pak podmět (Where do you live?, What did you do?, Why are you crying?, How many children are there…?). Když se ptáš na podmět, do / does nepotřebuješ (Who lives here?, Which bus goes…?).', example: 'How old:a|is:v|your brother?:n', levels: [], extra: enExtra(I_S_WHQ, [
    ['Kde je tvoje taška?', 'Where:a|is:v|your bag:n', 'are:v|does:v'],
    ['Kde jsou moje klíče?', 'Where:a|are:v|my keys:n', 'is:v|do:v'],
    ['Jak se máš (ty)?', 'How:a|are:v|you:n', 'is:v|do:v'],
    ['Jak se jmenuješ (ty)?', 'What:a|is:v|your name:n', 'How:a|are:v'],
    ['Kolik je ti (ty) let?', 'How old:a|are:v|you:n', 'have:v|is:v'],
    ['Odkud jsi (ty)?', 'Where:a|are:v|you:n|from:a', 'do:v|is:v'],
    ['Kdy máš (ty) narozeniny?', 'When:a|is:v|your birthday:n', 'are:v|have:v'],
    ['Kdo je tvůj nejlepší kamarád?', 'Who:a|is:v|your best friend:n', 'are:v|Whose:a'],
    ['Jakou barvu má tvoje kolo?', 'What colour:a|is:v|your bike:n', 'has:v|are:v'],
    ['Kolik stojí tahle bunda?', 'How much:a|is:v|this jacket:n', 'How many:a|are:v'],
    ['Čí je tenhle mobil?', 'Whose phone:a|is:v|this:n', "Who's phone:a|are:v"],
    ['Kolik máš (ty) sourozenců?', 'How many brothers and sisters:a|have:v|you:n|got:v', 'has:v|How much brothers and sisters:a'],
    ['Kolik dětí je ve vaší třídě?', 'How many children:a|are:v|there:n|in your class:a', 'is:v|How much children:a'],
    ['Kde bydlí tvoje babička?', 'Where:a|does:v|your grandma:n|live:v', 'do:v|lives:v'],
    ['Jakou práci dělá tvůj táta?', 'What job:a|does:v|your dad:n|do:v', 'make:v|is:v'],
    ['Kdy začíná hodina angličtiny?', 'When:a|does:v|the English lesson:n|start:v', 'do:v|starts:v'],
    ['Jak jezdíš (ty) do školy?', 'How:a|do:v|you:n|get:v|to school:a', 'does:v|gets:v'],
    ['Proč se učíš (ty) angličtinu?', 'Why:a|do:v|you:n|learn:v|English:n', 'does:v|learns:v'],
    ['Který film chceš (ty) vidět?', 'Which film:a|do:v|you:n|want:v|to see:v', 'does:v|see:v'],
    ['Kdo bydlí v tom domě?', 'Who:a|lives:v|in that house:a', 'live:v|do:v'],
    ['Který autobus jede do centra?', 'Which bus:a|goes:v|to the centre:a', 'go:v|does:v'],
    ['Co jsi (ty) dělal(a) včera?', 'What:a|did:v|you:n|do:v|yesterday:a', 'does:v|done:v'],
    ['Kam jste (vy) jeli na prázdniny?', 'Where:a|did:v|you:n|go:v|on holiday:a', 'went:v|do:v'],
    ['Proč jsi (ty) včera nepřišel/nepřišla?', "Why:a|didn't:v|you:n|come:v|yesterday:a", "came:v|don't:v"],
    ['V kolik hodin jsi (ty) vstal(a)?', 'What time:a|did:v|you:n|get up:v', 'got up:v|do:v'],
    ['Co umíš (ty) vařit?', 'What:a|can:v|you:n|cook:v', 'do:v|cooking:v'],
    ['Kde se můžeme (my) sejít?', 'Where:a|can:v|we:n|meet:v', 'do:v|meeting:v'],
    ['Proč pláčeš (ty)?', 'Why:a|are:v|you:n|crying:v', 'do:v|cry:v'],
    ['Na co se (ty) právě díváš?', 'What:a|are:v|you:n|watching:v', 'do:v|watch:v'],
    ['Proč se Tom teď směje?', 'Why:a|is:v|Tom:n|laughing now:v', 'does:v|laughs now:v']
  ]), overeno: true },
  { id: 'present-simple', title: 'Přítomný čas prostý', group: 'casy', grade: '4.–5. tř.', explain: 'Co dělám pravidelně: podmět + sloveso, u he/she/it přidej -s. Zápor a otázka se tvoří s do / does.', example: 'He:n|plays:v|football:n|every day.:a', levels: ['en3','en6','en7','en2','en9'], gen: ['svo','neg','q'], overeno: true },
  { id: 'present-cont', title: 'Přítomný čas průběhový', group: 'casy', grade: '5. tř.', explain: "Co dělám právě teď: podmět + am/is/are + sloveso s -ing (I am reading). Zápor am not / isn't / aren't (Tom isn't listening), otázka Am / Is / Are + podmět + -ing…? (Are you listening?, What are you doing?).", example: 'They:n|are watching:v|TV:n|now.:a', levels: ['en11'], gen: ['cont'], extra: enExtra(I_CONT, [
    ['Anna teď dělá úkol.', 'Anna:n|is:v|doing:v|her homework now:n', 'does:v|are:v'],
    ['Právě teď neprší.', "It:n|isn't:v|raining:v|right now:a", "doesn't:v|rains:v"],
    ['Co (ona) teď čte?', 'What:a|is:v|she:n|reading now:v', 'does:v|reads now:v', I_CONTQ],
    ['Táta teď myje auto.', 'My dad:n|is:v|washing:v|the car now:n', 'washes:v|are:v'],
    ['Teď se (já) nedívám na televizi.', "I:n|am not:v|watching:v|TV now:n", "don't:v|watch:v"],
    ['Proč se (vy) smějete?', 'Why:a|are:v|you:n|laughing:v', 'do:v|laugh:v', I_CONTQ],
    ['Děti teď kreslí obrázky.', 'The children:n|are:v|drawing:v|pictures now:n', 'is:v|draw:v'],
    ['Tom teď neposlouchá.', "Tom:n|isn't:v|listening now:v", "doesn't:v|listens now:v"],
    ['Moji kamarádi teď hrají fotbal.', 'My friends:n|are:v|playing:v|football now:n', 'is:v|play:v'],
    ['Vaříš (ty) něco?', 'Are:v|you:n|cooking:v|something:n', 'Do:v|cook:v', I_CONTQ],
    ['Pes právě štěká.', 'The dog:n|is:v|barking now:v', 'barks now:v|are:v'],
    ['Teď se (my) učíme na test.', 'We:n|are:v|studying:v|for a test now:a', 'is:v|study:v'],
    ['Mluví Anna právě s učitelem?', 'Is:v|Anna:n|talking:v|to the teacher now:a', 'Does:v|talks:v', I_CONTQ],
    ['Táta teď nepracuje.', "My dad:n|isn't:v|working now:v", "doesn't:v|works now:v"],
    ['Kam jdeš (ty)?', 'Where:a|are:v|you:n|going:v', 'do:v|go:v', I_CONTQ],
    ['Sněží!', 'It:n|is:v|snowing:v', 'snows:v|are:v'],
    ['Anna má dnes na sobě červené šaty.', 'Anna:n|is:v|wearing:v|a red dress today:n', 'wears:v|are:v'],
    ['Nesměju se (já) ti.', "I:n|am not:v|laughing:v|at you:a", "don't:v|laugh:v"],
    ['Hrají si děti venku?', 'Are:v|the children:n|playing:v|outside:a', 'Do:v|play:v', I_CONTQ],
    ['Tom teď obědvá.', 'Tom:n|is:v|having:v|lunch now:n', 'has:v|are:v']
  ]), overeno: true },
  { id: 'imperative', title: 'Rozkazovací způsob', group: 'dalsi', grade: '5. tř.', explain: "Rozkaz nemá podmět: začni rovnou základním tvarem slovesa (Open the window, Be quiet). Zákaz: Don't + sloveso (Don't run), návrh „pojďme“: Let's + sloveso bez to (Let's go home). Zdvořile přidej Please na začátek (Please help me).", example: "Don't:v|be:v|late.:a", levels: [], extra: enExtra(I_S_IMP, [
    ['Otevři okno.', 'Open:v|the window:n', 'Opens:v|To open:v'],
    ['Prosím, zavři dveře.', 'Please:a|close:v|the door:n', 'closes:v|to close:v'],
    ['Prosím, pomoz mi.', 'Please:a|help:v|me:n', 'helps:v|I:n'],
    ['Buď zticha.', 'Be:v|quiet:a', 'Are:v|quietly:a'],
    ['Dej si pozor!', 'Be:v|careful:a', 'Are:v|carefully:a'],
    ['Prosím, buď na sestru hodný(á).', 'Please:a|be:v|nice to your sister:a', 'are:v|nice on your sister:a'],
    ['Poslouchejte pozorně.', 'Listen:v|carefully:a', 'Listens:v|careful:a'],
    ['Podívej se na tabuli.', 'Look:v|at the board:a', 'Looks:v|on the board:a'],
    ['Sedni si.', 'Sit:v|down:a', 'Sits:v|Sitting:v'],
    ['Vypni televizi.', 'Turn off:v|the TV:n', 'Turns off:v|To turn off:v'],
    ['Umyj si ruce.', 'Wash:v|your hands:n', 'Washes:v|you hands:n'],
    ['Otevřete si učebnice na straně deset.', 'Open:v|your books:n|at page ten:a', 'Opens:v|Opening:v'],
    ['Přines si zítra pastelky.', 'Bring:v|your crayons:n|tomorrow:a', 'Brings:v|To bring:v'],
    ['Řekni mi pravdu.', 'Tell:v|me:n|the truth:n', 'Say:v|Tells:v'],
    ['Počkej na mě.', 'Wait:v|for me:a', 'Waits:v|to me:a'],
    ['Opakujte po mně.', 'Repeat:v|after me:a', 'Repeats:v|behind me:a'],
    ['Neběhej na chodbě.', "Don't:v|run:v|in the corridor:a", 'Not:v|runs:v'],
    ['Nebuď smutný(á).', "Don't:v|be:v|sad:a", 'Not:v|are:v'],
    ['Nezapomeň si svačinu.', "Don't:v|forget:v|your snack:n", 'Not:v|forgets:v'],
    ['Nesahej na to.', "Don't:v|touch:v|that:n", "Doesn't:v|touches:v"],
    ['Nemluv tak nahlas.', "Don't:v|talk:v|so loudly:a", 'Not:v|talks:v'],
    ['Nekřič na mě.', "Don't:v|shout:v|at me:a", 'Not:v|on me:a'],
    ['Nechoď ven bez bundy.', "Don't:v|go out:v|without a jacket:a", 'Not:v|goes out:v'],
    ['Nedělej si starosti.', "Don't:v|worry:v", 'Not:v|worries:v'],
    ['Pojďme si zahrát fotbal.', "Let's:v|play:v|football:n", 'to play:v|playing:v'],
    ['Pojďme domů.', "Let's:v|go:v|home:a", 'to go:v|to home:a'],
    ['Pojďme se učit spolu.', "Let's:v|study:v|together:a", 'to study:v|studying:v'],
    ['Zeptejme se učitele.', "Let's:v|ask:v|the teacher:n", 'Let:v|asking:v'],
    ['Pojďme se podívat na film.', "Let's:v|watch:v|a film:n", 'to watch:v|watching:v'],
    ['Pojďme si dát pauzu.', "Let's:v|have:v|a break:n", 'to have:v|make:v']
  ]), overeno: true },
  { id: 'past-simple', title: 'Minulý čas prostý', group: 'casy', grade: '6. tř.', explain: 'Co se stalo: pravidelná slovesa mají -ed (played), nepravidelná vlastní tvar (went). Zápor a otázka s did + základní tvar.', example: 'I:n|played:v|football:n|yesterday.:a', levels: ['en12','en13','en15'], gen: ['past','didq'], overeno: true },
  { id: 'was-were', title: 'Minulý čas slovesa be (was/were)', group: 'casy', grade: '6. tř.', explain: "Byl jsem a byli jsme: I/he/she/it was, we/you/they were. Zápor wasn't / weren't, otázka Was / Were na začátku.", example: 'We:n|were:v|at school:a|yesterday.:a', levels: ['en14'], extra: enExtra(I_WAS, [
    ['Včera jsem (já) byl(a) nemocný(á).', 'I:n|was:v|ill:a|yesterday:a', 'were:v|am:v'],
    ['Ten test byl lehký.', 'The test:n|was:v|easy:a', 'were:v|easily:a'],
    ['Moji kamarádi byli na koncertě.', 'My friends:n|were:v|at the concert:a', 'was:v|are:v'],
    ['Byla (ona) moje první učitelka.', 'She:n|was:v|my first:a|teacher:n', 'were:v|is:v'],
    ['Ty boty byly moc drahé.', 'The shoes:n|were:v|too expensive:a', 'was:v|too much expensive:a'],
    ['Včera byla zima.', 'It:n|was:v|cold:a|yesterday:a', 'were:v|is:v'],
    ['Nebyl(a) jsem (já) doma.', "I:n|wasn't:v|at home:a", "weren't:v|didn't:v"],
    ['Nebyli jsme (my) unavení.', "We:n|weren't:v|tired:a", "wasn't:v|didn't:v"],
    ['Ta hodina nebyla nudná.', "The lesson:n|wasn't:v|boring:a", "weren't:v|didn't:v"],
    ['Byl to dlouhý den.', 'It:n|was:v|a long day:n', 'were:v|a day long:n'],
    ['Můj děda byl pilot.', 'My grandad:n|was:v|a pilot:n', 'were:v|is:v'],
    ['Moje známky byly dobré.', 'My marks:n|were:v|good:a', 'was:v|well:a'],
    ['Byl Tom včera nemocný?', 'Was:v|Tom:n|ill:a|yesterday:a', 'Were:v|Did:v', I_WASQ],
    ['Byli jste (vy) v kině?', 'Were:v|you:n|at the cinema:a', 'Was:v|Did:v', I_WASQ],
    ['Byla tvoje sestra na výletě?', 'Was:v|your sister:n|on the trip:a', 'Were:v|Did:v', I_WASQ],
    ['Byli tvoji rodiče doma?', 'Were:v|your parents:n|at home:a', 'Was:v|Did:v', I_WASQ],
    ['Ten dort byl výborný.', 'The cake:n|was:v|delicious:a', 'were:v|deliciously:a'],
    ['Ta písnička byla krásná.', 'The song:n|was:v|beautiful:a', 'were:v|beautifully:a'],
    ['Při hodině byli všichni zticha.', 'Everyone:n|was:v|quiet:a|in the lesson:a', 'were:v|quietly:a'],
    ['Minulý týden jsme (my) byli v Praze.', 'We:n|were:v|in Prague:a|last week:a', 'was:v|in the last week:a']
  ]), overeno: true },
  { id: 'going-to', title: 'going to', group: 'casy', grade: '6. tř.', explain: "Plány do budoucna: podmět + am/is/are + going to + základní tvar slovesa (I am going to visit my aunt). Zápor am not / isn't / aren't going to, otázka Am / Is / Are + podmět + going to…? (Are you going to buy it?, What are you going to do?). Také předpověď podle toho, co právě vidíš (It is going to rain, That cup is going to fall).", example: 'I:n|am going to:v|visit:v|my aunt.:n', levels: ['en16'], gen: ['going'], extra: enExtra(I_GOING, [
    ['Chystá se (ona) o víkendu uklidit svůj pokoj.', 'She:n|is going to:v|tidy:v|her room:n|at the weekend:a', 'are going to:v|tidies:v'],
    ['Tom se nechystá jít na oslavu.', "Tom:n|isn't going to:v|go:v|to the party:a", "doesn't going to:v|goes:v"],
    ['Chystáš se (ty) koupit nový telefon?', 'Are:v|you:n|going to:v|buy:v|a new phone:n', 'Do:v|bought:v', I_GOINGQ],
    ['Co se (ty) chystáš dělat o prázdninách?', 'What:a|are:v|you:n|going to:v|do:v|in the holidays:a', 'is:v|doing:v', I_S_WHQ],
    ['Moji rodiče se chystají vymalovat kuchyň.', 'My parents:n|are going to:v|paint:v|the kitchen:n', 'is going to:v|painted:v'],
    ['Nechystám se (já) dnes večer učit.', "I:n|am not going to:v|study:v|tonight:a", "don't going to:v|studying:v"],
    ['Chystá se Anna zpívat na školním koncertě?', 'Is:v|Anna:n|going to:v|sing:v|at the school concert:a', 'Does:v|sings:v', I_GOINGQ],
    ['Pozor, ten hrnek spadne!', 'Careful,:a|that cup:n|is going to:v|fall:v', 'are going to:v|falls:v'],
    ['Můj bratr se chystá příští rok studovat v Anglii.', 'My brother:n|is going to:v|study:v|in England next year:a', 'are going to:v|studies:v'],
    ['Chystají se (oni) postavit nový bazén.', 'They:n|are going to:v|build:v|a new swimming pool:n', 'is going to:v|built:v'],
    ['Kdy se (ty) chystáš uklidit pokoj?', 'When:a|are:v|you:n|going to:v|tidy:v|your room:n', 'do:v|tidying:v', I_S_WHQ],
    ['Letos se (my) nechystáme jet k moři.', "We:n|aren't going to:v|go:v|to the seaside this year:a", "don't going to:v|went:v"],
    ['Chystám se (já) napsat Tomovi e-mail.', 'I:n|am going to:v|write:v|Tom an email:n', 'is going to:v|writing:v'],
    ['Moje sestra se chystá obarvit si vlasy.', 'My sister:n|is going to:v|dye:v|her hair:n', 'are going to:v|dyed:v'],
    ['Chystá se táta umýt auto?', 'Is:v|Dad:n|going to:v|wash:v|the car:n', 'Does:v|washed:v', I_GOINGQ],
    ['Anna se chystá naučit hrát na kytaru.', 'Anna:n|is going to:v|learn:v|to play the guitar:a', 'are going to:v|learns:v'],
    ['Letos se (ona) nechystá hrát tenis.', "She:n|isn't going to:v|play:v|tennis this year:n", "aren't going to:v|plays:v"],
    ['Kde se (vy) chystáte bydlet?', 'Where:a|are:v|you:n|going to:v|live:v', 'do:v|living:v', I_S_WHQ],
    ['Chystáme se (my) zítra jít do zoo.', 'We:n|are going to:v|go:v|to the zoo tomorrow:a', 'is going to:v|going:v'],
    ['Chystáš se (ty) sníst ten koláč?', 'Are:v|you:n|going to:v|eat:v|that cake:n', 'Do:v|ate:v', I_GOINGQ]
  ]), overeno: true },
  { id: 'some-any', title: 'some / any, much / many', group: 'dalsi', grade: '6. tř.', explain: 'Some (nějaký, trochu) patří do oznamovací věty, any do záporu a otázky (I have got some apples. I haven’t got any money. Is there any milk?). Many dáváš k počitatelným v množném čísle (many friends), much k nepočitatelným (much time) – hlavně v záporu a v otázce How many…? / How much…?; v oznamovací větě je „hodně“ a lot of (a lot of homework).', example: 'I:n|have got:v|some:a|sweets.:n', levels: [], extra: enExtra(I_S_SOME, [
    ['Mám (já) v tašce nějaká jablka.', 'I:n|have got:v|some:a|apples:n|in my bag:a', 'any:a|has got:v'],
    ['Potřebujeme (my) trochu mléka.', 'We:n|need:v|some:a|milk:n', 'any:a|needs:v'],
    ['Máma koupila nějaké banány.', 'My mum:n|bought:v|some:a|bananas:n', 'any:a|buyed:v'],
    ['V lednici je trochu sýra.', 'There:n|is:v|some:a|cheese:n|in the fridge:a', 'any:a|are:v', I_THERE],
    ['Na stole jsou nějaké knihy.', 'There:n|are:v|some:a|books:n|on the table:a', 'any:a|is:v', I_THERE],
    ['Chci (já) trochu vody.', 'I:n|want:v|some:a|water:n', 'any:a|wants:v'],
    ['Tom má nějaké nové kamarády.', 'Tom:n|has got:v|some:a|new friends:n', 'any:a|have got:v'],
    ['Nemám (já) žádné peníze.', "I:n|haven't got:v|any:a|money:n", 'some:a|moneys:n'],
    ['V lednici není žádný džus.', "There:n|isn't:v|any:a|juice:n|in the fridge:a", "some:a|aren't:v", I_THERE],
    ['Nemáme (my) žádný chleba.', "We:n|haven't got:v|any:a|bread:n", "some:a|hasn't got:v"],
    ['Ve třídě nejsou žádné židle.', "There:n|aren't:v|any:a|chairs:n|in the classroom:a", "some:a|isn't:v", I_THERE],
    ['Nekoupil(a) jsem (já) žádné ovoce.', "I:n|didn't buy:v|any:a|fruit:n", "some:a|didn't bought:v"],
    ['Můj bratr nejí žádnou zeleninu.', "My brother:n|doesn't eat:v|any:a|vegetables:n", "some:a|doesn't eats:v"],
    ['V parku nejsou žádní lidé.', "There:n|aren't:v|any:a|people:n|in the park:a", 'some:a|peoples:n', I_THERE],
    ['Máš (ty) nějaká domácí zvířata?', 'Have:v|you:n|got:v|any:a|pets:n', 'Do:v|a:a', I_HAVEGOTQ],
    ['Je v lednici nějaké mléko?', 'Is:v|there:n|any:a|milk:n|in the fridge:a', 'Are:v|a:a', I_S_THEREQ],
    ['Máš (ty) nějaké pastelky?', 'Have:v|you:n|got:v|any:a|crayons:n', 'Has:v|a:a', I_HAVEGOTQ],
    ['Jsou na zahradě nějaké stromy?', 'Are:v|there:n|any:a|trees:n|in the garden:a', 'Is:v|a:a', I_S_THEREQ],
    ['Potřebuješ (ty) nějakou pomoc?', 'Do:v|you:n|need:v|any:a|help:n', 'Does:v|a:a', I_Q],
    ['Koupil(a) jsi (ty) nějaký chleba?', 'Did:v|you:n|buy:v|any:a|bread:n', 'bought:v|a:a', I_DIDQ],
    ['Kolik hodin spíš (ty) každou noc?', 'How many:a|hours:n|do:v|you:n|sleep:v|every night:a', 'How much:a|sleeps:v', I_S_HOWQ],
    ['Kolik vody piješ (ty) každý den?', 'How much:a|water:n|do:v|you:n|drink:v|every day:a', 'How many:a|does:v', I_S_HOWQ],
    ['Kolik žáků je ve tvé třídě?', 'How many:a|pupils:n|are:v|there:n|in your class:a', 'How much:a|is:v', I_S_HOWQ],
    ['Kolik cukru si dáváš (ty) do čaje?', 'How much:a|sugar:n|do:v|you:n|put:v|in your tea:a', 'How many:a|puts:v', I_S_HOWQ],
    ['Nemám (já) moc času.', "I:n|haven't got:v|much:a|time:n", 'many:a|times:n'],
    ['Nemá (ona) moc kamarádů.', "She:n|hasn't got:v|many:a|friends:n", "much:a|haven't got:v"],
    ['Máme (my) hodně úkolů.', 'We:n|have got:v|a lot of:a|homework:n', 'many:a|homeworks:n'],
    ['Tom má hodně kamarádů.', 'Tom:n|has got:v|a lot of:a|friends:n', 'much:a|have got:v'],
    ['Nejím (já) moc sladkostí.', "I:n|don't eat:v|many:a|sweets:n", "much:a|doesn't eat:v"],
    ['Nepiju (já) moc mléka.', "I:n|don't drink:v|much:a|milk:n", 'many:a|milks:n']
  ]), overeno: true },
  { id: 'frequency', title: 'Jak často? always, usually, never', group: 'dalsi', grade: '6. tř.', explain: 'Příslovce četnosti (always, usually, often, sometimes, never) stojí před plnovýznamovým slovesem (I always walk to school), ale za am / is / are (She is always late). Never je samo záporem – žádné další don’t. Sometimes může stát i na začátku věty (Sometimes we play tennis). Otázka: How often do / does + podmět + sloveso…? nebo Do you always…?', example: 'She:n|is:v|always:a|late.:a', levels: ['en9'], extra: enExtra(I_FREQ, [
    ['Anna vždycky chodí pozdě.', 'Anna:n|is:v|always:a|late:a', 'are:v|am:v', I_S_FREQBE],
    ['Ráno jsem (já) vždycky unavený(á).', 'I:n|am:v|always:a|tired:a|in the morning:a', 'is:v|are:v', I_S_FREQBE],
    ['Náš učitel je vždycky milý.', 'Our teacher:n|is:v|always:a|nice:a', 'are:v|be:v', I_S_FREQBE],
    ['Moji rodiče nejsou nikdy doma před šestou.', 'My parents:n|are:v|never:a|at home before six:a', "aren't:v|is:v", I_S_FREQBE],
    ['Tom je obvykle v dobré náladě.', 'Tom:n|is:v|usually:a|in a good mood:a', 'are:v|be:v', I_S_FREQBE],
    ['V zimě je vždycky zima.', 'It:n|is:v|always:a|cold in winter:a', 'are:v|has:v', I_S_FREQBE],
    ['Ten obchod je v neděli vždycky zavřený.', 'The shop:n|is:v|always:a|closed on Sundays:a', 'are:v|close:v', I_S_FREQBE],
    ['O víkendu nikdy nejsme (my) ve škole.', 'We:n|are:v|never:a|at school at weekends:a', "aren't:v|is:v", I_S_FREQBE],
    ['Do školy chodím (já) vždycky pěšky.', 'I:n|always:a|walk:v|to school:a', 'walks:v|am:v'],
    ['Táta nikdy nevaří.', 'Dad:n|never:a|cooks:v', "doesn't:v|cook:v"],
    ['Anna obvykle dělá úkoly po škole.', 'Anna:n|usually:a|does:v|her homework:n|after school:a', 'do:v|makes:v'],
    ['V sobotu nikdy nevstáváme (my) brzy.', 'We:n|never:a|get up:v|early on Saturdays:a', 'gets up:v|getting up:v'],
    ['Můj bratr vždycky jí moc rychle.', 'My brother:n|always:a|eats:v|too fast:a', 'eat:v|is:v'],
    ['Nikdy se (já) nedívám na televizi.', 'I:n|never:a|watch:v|TV:n', 'watches:v|am:v'],
    ['Moji kamarádi obvykle hrají fotbal v parku.', 'My friends:n|usually:a|play:v|football:n|in the park:a', 'plays:v|the football:n'],
    ['Máma vždycky pije čaj s mlékem.', 'My mum:n|always:a|drinks:v|tea with milk:n', 'drink:v|is:v'],
    ['Jak často hraješ (ty) tenis?', 'How often:a|do:v|you:n|play:v|tennis:n', 'does:v|plays:v', I_S_FREQQ],
    ['Jak často chodí Tom do kina?', 'How often:a|does:v|Tom:n|go:v|to the cinema:a', 'do:v|goes:v', I_S_FREQQ],
    ['Jak často si (ty) uklízíš pokoj?', 'How often:a|do:v|you:n|tidy:v|your room:n', 'does:v|tidies:v', I_S_FREQQ],
    ['Chodíš (ty) vždycky spát v devět?', 'Do:v|you:n|always:a|go:v|to bed at nine:a', 'Are:v|goes:v', I_Q]
  ]), overeno: true },
  { id: 'will', title: 'will', group: 'casy', grade: '7. tř.', explain: "Budoucnost, předpověď, slib a nabídka: podmět + will / won't + základní tvar slovesa, bez -s (I will help you, It won't be difficult). Otázka Will + podmět + sloveso…? (Will you be there?, Who will win?). Často po I think (I think it will rain).", example: 'It:n|will:v|rain:v|tomorrow.:a', levels: ['en17'], gen: ['will'], extra: enExtra(I_WILL, [
    ['Myslím, že zítra bude pršet.', 'I think:a|it:n|will:v|rain:v|tomorrow:a', 'rains:v|is:v'],
    ['Počkám (já) na tebe před školou.', 'I:n|will:v|wait:v|for you outside the school:a', 'waits:v|am:v'],
    ['Slibuju, že to nikomu neřeknu.', "I promise:a|I:n|won't:v|tell:v|anyone:n", "don't:v|told:v"],
    ['Myslíš (ty), že vyhrajeme?', 'Do you think:a|we:n|will:v|win:v', 'wins:v|won:v'],
    ['Tom zítra nepřijde do školy.', "Tom:n|won't:v|come:v|to school tomorrow:a", "don't:v|comes:v"],
    ['Budeš (ty) na oslavě?', 'Will:v|you:n|be:v|at the party:a', 'Are:v|is:v', I_WILLQ],
    ['V budoucnu budou auta létat.', 'In the future,:a|cars:n|will:v|fly:v', 'flies:v|flying:v'],
    ['Za chvíli jsem (já) zpátky.', 'I:n|will:v|be:v|back in a minute:a', 'am:v|was:v'],
    ['Kolik mu bude příští rok let?', 'How old:a|will:v|he:n|be:v|next year:a', 'is:v|does:v', I_S_WHQ],
    ['Anna ti pošle fotky.', 'Anna:n|will:v|send:v|you:n|the photos:n', 'sends:v|sended:v'],
    ['To nebude těžké.', "It:n|won't:v|be:v|difficult:a", "isn't:v|not:v"],
    ['Myslím, že se ti ten film bude líbit.', 'I think:a|you:n|will:v|like:v|the film:n', 'likes:v|liked:v'],
    ['Já ponesu tu tašku.', 'I:n|will:v|carry:v|the bag:n', 'carries:v|carried:v'],
    ['Budou tam (oni) včas?', 'Will:v|they:n|be:v|there on time:a', 'Are:v|were:v', I_WILLQ],
    ['Moje sestra bude mít v červnu osmnáct.', 'My sister:n|will:v|be:v|eighteen in June:a', 'has:v|is:v'],
    ['Kdo vyhraje ten zápas?', 'Who:a|will:v|win:v|the match:n', 'does:v|wins:v', I_S_WHQ],
    ['Táta nám to vysvětlí.', 'Dad:n|will:v|explain:v|it to us:a', 'explains:v|explained:v'],
    ['Neboj se, nebudu (já) se zlobit.', "Don't worry,:a|I:n|won't:v|be:v|angry:a", "don't:v|am:v"],
    ['Budeš (ty) mít zítra čas?', 'Will:v|you:n|have:v|time tomorrow:n', 'Are:v|has:v', I_WILLQ],
    ['Moji prarodiče přijedou v sobotu.', 'My grandparents:n|will:v|arrive:v|on Saturday:a', 'arrives:v|arrived:v']
  ]), overeno: true },
  { id: 'comparison', title: 'Stupňování přídavných jmen', group: 'dalsi', grade: '7. tř.', explain: 'Krátká přídavná jména mají -er (bigger), dlouhá more (more expensive), porovnáváš pomocí than. Nejvyšší stupeň: the + -est (the biggest) / the most (the most expensive). Nepravidelně: good – better – the best, bad – worse – the worst.', example: 'My bag:n|is:v|bigger:a|than yours.:a', levels: ['en18'], extra: enExtra(I_COMP, [
    ['Můj pokoj je menší než tvůj.', 'My room:n|is:v|smaller:a|than yours:a', 'more small:a|than your:a'],
    ['Zima je chladnější než podzim.', 'Winter:n|is:v|colder:a|than autumn:a', 'more cold:a|then autumn:a'],
    ['Matematika je těžší než angličtina.', 'Maths:n|is:v|more difficult:a|than English:a', 'difficulter:a|that English:a'],
    ['Moje sestra je starší než já.', 'My sister:n|is:v|older:a|than me:a', 'more old:a|oldest:a'],
    ['Tvoje kolo je lepší než moje.', 'Your bike:n|is:v|better:a|than mine:a', 'more good:a|than my:a'],
    ['Ten test byl horší než minulý.', 'The test:n|was:v|worse:a|than the last one:a', 'badder:a|more bad:a'],
    ['Můj telefon je novější než tvůj.', 'My phone:n|is:v|newer:a|than yours:a', 'more new:a|than your:a'],
    ['Ta kniha je zajímavější než ten film.', 'The book:n|is:v|more interesting:a|than the film:a', 'interestinger:a|most interesting:a'],
    ['Tenhle obchod je levnější.', 'This shop:n|is:v|cheaper:a', 'more cheap:a|more cheaper:a'],
    ['Dnes jsem (já) šťastnější než včera.', 'I:n|am:v|happier:a|today:a|than yesterday:a', 'happyer:a|happiest:a'],
    ['Je to nejvyšší budova ve městě.', 'It:n|is:v|the tallest building:n|in the town:a', 'the most tall:a|of the town:a'],
    ['Tom je nejrychlejší ve třídě.', 'Tom:n|is:v|the fastest:a|in the class:a', 'the faster:a|the most fast:a'],
    ['Tohle je nejhorší den mého života.', 'This:n|is:v|the worst day:n|of my life:a', 'the baddest:a|the most bad:a'],
    ['Zlato je dražší než stříbro.', 'Gold:n|is:v|more expensive:a|than silver:a', 'expensiver:a|then silver:a'],
    ['Moje babička je nejstarší v rodině.', 'My grandma:n|is:v|the oldest:a|in the family:a', 'the older:a|the most old:a'],
    ['Vlak je pomalejší než letadlo.', 'The train:n|is:v|slower:a|than the plane:a', 'more slow:a|then the plane:a'],
    ['Tohle je nejkrásnější místo na světě.', 'This:n|is:v|the most beautiful place:n|in the world:a', 'the beautifulest:a|of the world:a'],
    ['Nil je delší než Vltava.', 'The Nile:n|is:v|longer:a|than the Vltava:a', 'more long:a|longest:a'],
    ['Dnešní úkol byl jednodušší.', "Today's homework:n|was:v|easier:a", 'more easy:a|easyer:a'],
    ['Leden je nejchladnější měsíc.', 'January:n|is:v|the coldest month:n', 'the colder:a|the most cold:a']
  ]), overeno: true },
  { id: 'modals', title: 'must / have to / should', group: 'dalsi', grade: '7. tř.', explain: "Povinnost a rada: must / have to = musím, mustn't = nesmím, don't have to = nemusím, should = měl bys. Za nimi vždy základní tvar slovesa. Otázka: Do you have to…? / Should I…?", example: 'You:n|should:v|drink:v|more water.:n', levels: ['en19'], gen: ['should'], extra: enExtra(I_MODAL, [
    ['Musím (já) se učit na test.', 'I:n|have to:v|study:v|for the test:a', 'has to:v|studying:v'],
    ['Tom musí nosit brýle.', 'Tom:n|has to:v|wear:v|glasses:n', 'have to:v|wears:v'],
    ['Musíme (my) nosit školní uniformu.', 'We:n|have to:v|wear:v|a school uniform:n', 'has to:v|wearing:v'],
    ['Ve škole nesmíš (ty) používat mobil.', "You:n|mustn't:v|use:v|your phone:n|at school:a", "don't have to:v|uses:v"],
    ['Zítra nemusím (já) vstávat brzy.', "I:n|don't have to:v|get up:v|early:a|tomorrow:a", "mustn't:v|gets up:v"],
    ['V knihovně musíš (ty) být zticha.', 'You:n|must:v|be:v|quiet:a|in the library:a', 'to be:v|are:v'],
    ['Nesmíme (my) přijít pozdě.', "We:n|mustn't:v|be:v|late:a", "don't have to:v|are:v"],
    ['Moje sestra musí každý den cvičit na klavír.', 'My sister:n|has to:v|practise:v|the piano:n|every day:a', 'have to:v|practises:v'],
    ['Nemusíš (ty) mi pomáhat.', "You:n|don't have to:v|help:v|me:n", "mustn't:v|helps:v"],
    ['Musí (oni) dodělat ten projekt.', 'They:n|have to:v|finish:v|the project:n', 'has to:v|finishing:v'],
    ['Musím (já) si uklidit pokoj.', 'I:n|must:v|tidy:v|my room:n', 'to tidy:v|tidies:v'],
    ['Musí Anna nosit uniformu?', 'Does:v|Anna:n|have to:v|wear:v|a uniform:n', 'Do:v|has to:v', I_HAVETOQ],
    ['Musíš (ty) zítra do školy?', 'Do:v|you:n|have to:v|go:v|to school:a|tomorrow:a', 'Does:v|must:v', I_HAVETOQ],
    ['Nemusíme (my) nosit přezůvky.', "We:n|don't have to:v|wear:v|slippers:n", "doesn't have to:v|wears:v"],
    ['Musí (on) brát léky každý den.', 'He:n|has to:v|take:v|his medicine:n|every day:a', 'have to:v|takes:v'],
    ['Během testu nesmíš (ty) mluvit.', "You:n|mustn't:v|talk:v|during the test:a", "don't have to:v|talks:v"],
    ['Dnes nemusí (ona) vařit.', "She:n|doesn't have to:v|cook:v|today:a", "don't have to:v|cooks:v"],
    ['Musíte (vy) mluvit anglicky.', 'You:n|must:v|speak:v|English:n', 'to speak:v|speaks:v'],
    ['Musím (já) být doma do deseti.', 'I:n|have to:v|be:v|home:a|by ten:a', 'has to:v|am:v'],
    ['Musí (oni) čekat venku.', 'They:n|have to:v|wait:v|outside:a', 'has to:v|waiting:v']
  ]), overeno: true },
  { id: 'articles', title: 'Členy a / an / the', group: 'dalsi', grade: '7. tř. / SŠ', explain: 'A před souhláskou, an před samohláskovou výslovností (a dog, an apple, an hour). A / an = jeden, nějaký, i u povolání (She is a nurse); the = ten konkrétní, známý nebo jediný (the door, the sun, the highest mountain). Obecně o věcech v množném čísle nebo nepočitatelných člen nedáváš (I like dogs. Milk is healthy.). Play the guitar, ale play football; bez členu také at home, to school, by bus, to bed.', example: 'She:n|is:v|an English teacher.:n', levels: [], extra: enExtra(I_S_ART, [
    ['Mám (já) v tašce jablko.', 'I:n|have got:v|an apple:n|in my bag:a', 'a apple:n|has got:v'],
    ['Můj táta je inženýr.', 'My dad:n|is:v|an engineer:n', 'a engineer:n|engineer:n'],
    ['Moje teta je zdravotní sestra.', 'My aunt:n|is:v|a nurse:n', 'an nurse:n|nurse:n'],
    ['Čekali jsme (my) hodinu.', 'We:n|waited:v|for an hour:a', 'for a hour:a|waits:v'],
    ['Tom má deštník.', 'Tom:n|has got:v|an umbrella:n', 'a umbrella:n|umbrella:n'],
    ['Je (to) zajímavá kniha.', 'It:n|is:v|an interesting book:n', 'a interesting book:n|interesting book:n'],
    ['Je (to) jednoduchá otázka.', 'It:n|is:v|an easy question:n', 'a easy question:n|easy question:n'],
    ['Potřebuju (já) nové pero.', 'I:n|need:v|a new pen:n', 'an new pen:n|new pen:n'],
    ['Babička má na zahradě starý strom.', 'My grandma:n|has got:v|an old tree:n|in her garden:a', 'a old tree:n|old tree:n'],
    ['Na stole je jablko a banán.', 'There:n|is:v|an apple and a banana:n|on the table:a', 'an apple and an banana:n|are:v', I_THERE],
    ['Prosím, zhasni světlo.', 'Please:a|turn off:v|the light:n', 'a light:n|light:n', I_S_IMP],
    ['Dnes svítí slunce.', 'The sun:n|is shining:v|today:a', 'A sun:n|Sun:n'],
    ['Podívej se na měsíc!', 'Look:v|at the moon:a', 'at a moon:a|at moon:a', I_S_IMP],
    ['Ten film, který jsme (my) viděli včera, byl skvělý.', 'The film:n|we saw yesterday:a|was:v|great:a', 'A film:n|Film:n'],
    ['Kde je klíč od auta?', 'Where:a|is:v|the car key:n', 'a car key:n|car key:n', I_S_WHQ],
    ['Máma je v obýváku.', 'Mum:n|is:v|in the living room:a', 'in a living room:a|in living room:a'],
    ['Učitel napsal větu na tabuli.', 'The teacher:n|wrote:v|a sentence:n|on the board:a', 'on board:a|an sentence:n'],
    ['Everest je nejvyšší hora na světě.', 'Everest:n|is:v|the highest mountain:n|in the world:a', 'highest mountain:n|in world:a'],
    ['Hraju (já) na kytaru.', 'I:n|play:v|the guitar:n', 'plays:v|a guitar:n'],
    ['Moje sestra hraje na klavír.', 'My sister:n|plays:v|the piano:n', 'play:v|a piano:n'],
    ['Hrajeme (my) fotbal každou sobotu.', 'We:n|play:v|football:n|every Saturday:a', 'the football:n|a football:n'],
    ['Tom hraje tenis.', 'Tom:n|plays:v|tennis:n', 'the tennis:n|play:v'],
    ['Mám (já) rád(a) psy.', 'I:n|like:v|dogs:n', 'a dogs:n|likes:v'],
    ['Mléko je zdravé.', 'Milk:n|is:v|healthy:a', 'A milk:n|are:v'],
    ['Kočky nemají rády vodu.', "Cats:n|don't like:v|water:n", "a water:n|doesn't like:v"],
    ['Jablka jsou zdravá.', 'Apples:n|are:v|healthy:a', 'An apples:n|is:v'],
    ['Tom je teď doma.', 'Tom:n|is:v|at home now:a', 'at the home now:a|are:v'],
    ['Chodím (já) do školy pěšky.', 'I:n|walk:v|to school:a', 'to the school:a|walks:v'],
    ['Jezdíme (my) do školy autobusem.', 'We:n|go:v|to school by bus:a', 'to school by the bus:a|goes:v'],
    ['Chodím (já) spát v deset.', 'I:n|go:v|to bed:a|at ten:a', 'to the bed:a|goes:v']
  ]), overeno: true },
  { id: 'present-perfect', title: 'Předpřítomný čas', group: 'casy', grade: '8. tř.', explain: "Zkušenost, výsledek nebo děj, který trvá dodnes: have / has + třetí tvar slovesa (I have seen, She has finished). Ever (někdy), never (nikdy), already (už) a just (právě) stojí mezi have a třetím tvarem, yet (už / ještě ne) na konci; for = po dobu (for ten years), since = od (since 2020), so far = zatím. Zápor haven't / hasn't, otázka Have / Has + podmět + třetí tvar…? (Have you ever been…?, How long have you had…?).", example: 'I:n|have never:v|seen:v|snow.:n', levels: ['en20'], gen: ['never'], extra: enExtra(I_PERF, [
    ['Byl(a) jsi (ty) někdy v Itálii?', 'Have:v|you:n|ever:a|been:v|to Italy:a', 'Did:v|was:v', I_PERFQ],
    ['Tom nikdy nejedl sushi.', 'Tom:n|has:v|never:a|eaten:v|sushi:n', 'have:v|ate:v'],
    ['Anna právě přišla domů.', 'Anna:n|has:v|just:a|come:v|home:a', 'have:v|came:v'],
    ['Už jsem (já) uklidil(a) pokoj.', 'I:n|have already:v|tidied:v|my room:n', 'has already:v|tidy:v'],
    ['Ještě jsi (ty) neodpověděl(a) na moji zprávu.', "You:n|haven't:v|answered:v|my message yet:n", "didn't:v|answer:v"],
    ['Bydlí (oni) v Praze od roku 2019.', 'They:n|have:v|lived:v|in Prague since 2019:a', 'are:v|live:v'],
    ['Znáš (ty) Annu dlouho?', 'Have:v|you:n|known:v|Anna:n|for long:a', 'Do:v|know:v', I_PERFQ],
    ['Tento týden jsem (já) přečetl(a) dvě knihy.', 'I:n|have:v|read:v|two books this week:n', 'am:v|readed:v'],
    ['Zatím jsme (my) se naučili sto slovíček.', 'We:n|have:v|learnt:v|a hundred words so far:n', 'has:v|learn:v'],
    ['Dodělal už Tom úkol?', 'Has:v|Tom:n|finished:v|his homework:n|yet:a', 'Have:v|finish:v', I_PERFQ],
    ['Moje babička nikdy nepoužívala mobil.', 'My grandma:n|has:v|never:a|used:v|a mobile phone:n', 'have:v|use:v'],
    ['Táta mi právě koupil nové kolo.', 'Dad:n|has:v|just:a|bought:v|me a new bike:n', 'have:v|buyed:v'],
    ['Ještě (oni) nepřijeli.', "They:n|haven't:v|arrived:v|yet:a", "didn't:v|arrive:v"],
    ['Ochutnal(a) jsi (ty) někdy indické jídlo?', 'Have:v|you:n|ever:a|tried:v|Indian food:n', 'Did:v|try:v', I_PERFQ],
    ['Tom si zlomil ruku (a teď má sádru).', 'Tom:n|has:v|broken:v|his arm:n', 'have:v|broke:v'],
    ['Moje sestra už napsala všechny pohledy.', 'My sister:n|has already:v|written:v|all the postcards:n', 'have already:v|wrote:v'],
    ['Od pondělí jsem (já) Annu neviděl(a).', "I:n|haven't:v|seen:v|Anna since Monday:n", "didn't:v|saw:v"],
    ['Jak dlouho máš (ty) toho psa?', 'How long:a|have:v|you:n|had:v|that dog:n', 'do:v|has:v', I_PERFQWH],
    ['Moje kamarádka mi ještě nevrátila knihu.', "My friend:n|hasn't:v|given:v|my book back yet:a", "didn't:v|gave:v"],
    ['Ten obchod je zavřený od rána.', 'The shop:n|has:v|been:v|closed since this morning:a', 'is:v|was:v']
  ]), overeno: true },
  { id: 'past-cont', title: 'Minulý čas průběhový', group: 'casy', grade: '8. tř.', explain: "Co v minulosti zrovna probíhalo: was / were + sloveso s -ing (I was reading). Často s when (když ho něco přerušilo: when you called) nebo while (zatímco). Zápor wasn't / weren't, otázka Was / Were + podmět + -ing…? (What were you doing?).", example: 'I:n|was reading:v|when you called.:a', levels: ['en21'], gen: ['pastcont'], extra: enExtra(I_PASTCONT, [
    ['Když jsem se (já) probudil(a), svítilo slunce.', 'The sun:n|was:v|shining:v|when I woke up:a', 'were:v|shone:v'],
    ['Anna si zrovna četla, když zazvonil zvonek.', 'Anna:n|was:v|reading:v|when the bell rang:a', 'were:v|reads:v'],
    ['Co jste (vy) dělali, když zhaslo světlo?', 'What:a|were:v|you:n|doing:v|when the lights went out:a', 'was:v|did:v', I_PASTCONTQ],
    ['Nespal(a) jsem (já), když jsi volal(a).', "I:n|wasn't:v|sleeping:v|when you called:a", "weren't:v|didn't:v"],
    ['Děti zrovna dělaly hluk, když přišel učitel.', 'The children:n|were:v|making:v|a noise:n|when the teacher came in:a', 'was:v|made:v'],
    ['Ve tři hodiny jsme (my) zrovna hráli fotbal.', "We:n|were:v|playing:v|football at three o'clock:n", 'was:v|played:v'],
    ['Zrovna jsme (my) obědvali, když přišel Tom.', 'We:n|were:v|having:v|lunch:n|when Tom arrived:a', 'was:v|had:v'],
    ['Proč jsi (ty) plakal(a), když jsem tě viděl(a)?', 'Why:a|were:v|you:n|crying:v|when I saw you:a', 'did:v|cried:v', I_PASTCONTQ],
    ['Zatímco táta vařil, my jsme prostírali stůl.', 'While Dad was cooking,:a|we:n|were:v|laying:v|the table:n', 'was:v|laid:v', I_WHILE],
    ['Nepršelo, když jsme (my) vyšli ven.', "It:n|wasn't:v|raining:v|when we went out:a", "didn't:v|rained:v"],
    ['Moje sestra zrovna telefonovala, když jsem (já) přišel/přišla.', 'My sister:n|was:v|talking:v|on the phone when I came in:a', 'were:v|talked:v'],
    ['Celý den sněžilo.', 'It:n|was:v|snowing:v|all day:a', 'were:v|snowed:v'],
    ['Hráli (oni) si venku, když začala bouřka?', 'Were:v|they:n|playing:v|outside when the storm started:a', 'Was:v|Did:v', I_PASTCONTQ],
    ['Zrovna jsem (já) psal(a) úkol, když vypadl proud.', 'I:n|was:v|doing:v|my homework:n|when the power went off:a', 'were:v|did:v'],
    ['Moji rodiče se zrovna dívali na zprávy.', 'My parents:n|were:v|watching:v|the news:n', 'was:v|watched:v'],
    ['Kam jsi (ty) šel/šla, když jsem tě včera potkal(a)?', 'Where:a|were:v|you:n|going:v|when I met you yesterday:a', 'did:v|went:v', I_PASTCONTQ],
    ['Neposlouchali (oni), když učitel mluvil.', "They:n|weren't:v|listening:v|when the teacher was talking:a", "wasn't:v|didn't:v"],
    ['Pes štěkal celou noc.', 'The dog:n|was:v|barking:v|all night:a', 'were:v|barked:v'],
    ['Zatímco jsem se (já) učil(a), bratr hrál hry.', 'While I was studying,:a|my brother:n|was:v|playing:v|games:n', 'were:v|played:v', I_WHILE],
    ['Šel/šla jsi (ty) zrovna do školy, když jsem ti volal(a)?', 'Were:v|you:n|walking:v|to school when I called you:a', 'Was:v|Did:v', I_PASTCONTQ]
  ]), overeno: true },
  { id: 'phrasal', title: 'Frázová slovesa', group: 'dalsi', grade: '8. tř.', explain: 'Frázové sloveso = sloveso + částice, které spolu mají vlastní význam (get up = vstávat, look for = hledat, give up = vzdát se, turn off = vypnout, put on = obléct si). Když je předmět zájmeno (it, them, us), stojí mezi slovesem a částicí: turn it off, ne „turn off it“. U look for, look after (starat se) a look forward to (těšit se na) jde předmět vždycky až za ně: I am looking for my keys.', example: 'Please:a|turn:v|it:n|off.:a', levels: ['en29'], extra: enExtra(I_PHR, [
    ['Vstávám (já) každý den v sedm.', 'I:n|get up:v|at seven every day:a', 'gets up:v|get on:v', I_S_PHR2],
    ['Tom se probudil pozdě.', 'Tom:n|woke up:v|late:a', 'wake up:v|waked up:v', I_S_PHR2],
    ['Hledám (já) svoje klíče.', 'I:n|am looking for:v|my keys:n', 'am looking after:v|looking for:v', I_S_PHR2],
    ['Máma se stará o babičku.', 'My mum:n|looks after:v|my grandma:n', 'look after:v|looks for:v', I_S_PHR2],
    ['Můžeš (ty) to zapnout?', 'Can:v|you:n|turn:v|it:n|on:a', 'off:a|turns:v', I_CANQ],
    ['Tvoje boty jsou mokré, sundej si je.', 'Your shoes are wet,:a|take:v|them:n|off:a', 'takes:v|on:a'],
    ['Tady jsou tvoje rukavice, natáhni si je.', 'Here are your gloves,:a|put:v|them:n|on:a', 'puts:v|off:a'],
    ['Táta nás vyzvedne po škole.', 'Dad:n|will:v|pick:v|us:n|up after school:a', 'picks:v|picking:v'],
    ['Nevzdávej to!', "Don't:v|give up:v", 'gives up:v|give off:v', I_S_PHR2],
    ['Táta přestal kouřit.', 'My dad:n|gave up:v|smoking:n', 'give up:v|to smoke:n', I_S_PHR2],
    ['Zjistil(a) jsem (já), kde (on) bydlí.', 'I:n|found out:v|where he lives:a', 'find out:v|founded out:v', I_S_PHR2],
    ['Ten chleba je starý, vyhoď ho.', 'This bread is old,:a|throw:v|it:n|away:a', 'throws:v|off:a'],
    ['Máš (ty) v pokoji nepořádek, ukliď ho.', 'Your room is a mess,:a|tidy:v|it:n|up:a', 'tidies:v|off:a'],
    ['Zapiš si to.', 'Write:v|it:n|down:a', 'Writes:v|off:a'],
    ['Nastupujeme (my) do autobusu.', 'We:n|are getting on:v|the bus:n', 'are getting in:v|getting on:v', I_S_PHR2],
    ['Vystup na příští zastávce.', 'Get off:v|at the next stop:a', 'Get down:v|Gets off:v', I_S_PHR2],
    ['Těším se (já) na prázdniny.', 'I:n|am looking forward to:v|the holidays:n', 'am looking forward:v|am look forward to:v', I_S_PHR2],
    ['Vychází (ona) dobře se svým bratrem.', 'She:n|gets on well:v|with her brother:a', 'get on well:v|gets in well:v', I_S_PHR2],
    ['Můžeš (ty) mi to vrátit?', 'Can:v|you:n|give:v|it:n|back to me:a', 'gives:v|giving:v', I_CANQ],
    ['Ty boty jsou hezké, zkus si je.', 'Those shoes are nice,:a|try:v|them:n|on:a', 'tries:v|in:a']
  ]), overeno: true },
  { id: 'cond0', title: '0. kondicionál (If…, present)', group: 'casy', grade: '8. tř. / SŠ', explain: 'Nultý kondicionál vyjadřuje obecnou pravdu, která platí vždycky: If / When + přítomný čas, přítomný čas (If you heat ice, it melts). Ve větě není will. Podmínka může stát i na konci (Plants grow if they get enough light). Zápor don’t / doesn’t (When it rains, we don’t play outside), otázka What happens if…? / What do you do when…?', example: 'If you heat ice,:a|it:n|melts.:v', levels: [], extra: enExtra(I_S_COND0, [
    ['Když zahřeješ vodu na 100 stupňů, vždycky začne vřít.', 'If you heat water to 100 degrees,:a|it:n|boils:v', 'boil:v|is boil:v'],
    ['Když voda zmrzne, vždycky se změní v led.', 'When water freezes,:a|it:n|turns:v|into ice:a', 'turn:v|When water freeze,:a'],
    ['Když smícháš červenou a modrou, vždycky dostaneš fialovou.', 'If you mix red and blue,:a|you:n|get:v|purple:a', 'gets:v|If you mixes red and blue,:a'],
    ['Když prší, tráva vždycky zmokne.', 'When it rains,:a|the grass:n|gets:v|wet:a', 'get:v|When it rain,:a'],
    ['Když rostliny nezaléváš, vždycky uschnou.', "If you don't water plants,:a|they:n|die:v", "dies:v|If you doesn't water plants,:a"],
    ['Když spadneš do vody, vždycky zmokneš.', 'If you fall into water,:a|you:n|get:v|wet:a', 'gets:v|If you falls into water,:a'],
    ['Když sním (já) moc čokolády, vždycky mě bolí břicho.', 'If I eat too much chocolate,:a|I:n|get:v|a stomach ache:n', 'gets:v|If I eats too much chocolate,:a'],
    ['Když se (já) nevyspím, jsem vždycky unavený(á).', "If I don't sleep enough,:a|I:n|am:v|tired:a", "is:v|If I doesn't sleep enough,:a"],
    ['Když je Tom nervózní, vždycky si kouše nehty.', 'When Tom is nervous,:a|he:n|bites:v|his nails:n', 'bite:v|When Tom are nervous,:a'],
    ['Když zapadne slunce, vždycky se setmí.', 'When the sun goes down,:a|it:n|gets:v|dark:a', 'get:v|When the sun go down,:a'],
    ['Když se máma zlobí, vždycky křičí.', 'When Mum is angry,:a|she:n|shouts:v', 'shout:v|When Mum are angry,:a'],
    ['Když stiskneš tohle tlačítko, vždycky se rozsvítí světlo.', 'If you press this button,:a|the light:n|comes on:v', 'come on:v|If you presses this button,:a'],
    ['Když náš pes vidí kočku, vždycky štěká.', 'When our dog sees a cat,:a|it:n|barks:v', 'bark:v|When our dog see a cat,:a'],
    ['Když hodíš kámen do vody, vždycky se potopí.', 'If you throw a stone into water,:a|it:n|sinks:v', 'sink:v|If you throws a stone into water,:a'],
    ['Když dáš olej do vody, vždycky plave na hladině.', 'If you put oil in water,:a|it:n|floats:v', 'float:v|If you puts oil in water,:a'],
    ['Když je mi (já) zima, vždycky piju horký čaj.', 'When I am cold,:a|I:n|always:a|drink:v|hot tea:n', 'drinks:v|When I is cold,:a'],
    ['Když mají kočky hlad, vždycky mňoukají.', 'When cats are hungry,:a|they:n|miaow:v', 'miaows:v|When cats is hungry,:a'],
    ['Když (ty) nejíš, vždycky dostaneš hlad.', "If you don't eat,:a|you:n|get:v|hungry:a", "gets:v|If you doesn't eat,:a"],
    ['Rostliny rostou, když mají dost světla.', 'Plants:n|grow:v|if they get enough light:a', 'grows:v|if they will get enough light:a', I_S_COND0B],
    ['Železo rezaví, když zmokne.', 'Iron:n|rusts:v|if it gets wet:a', 'rust:v|if it will get wet:a', I_S_COND0B],
    ['Mléko vždycky zkysne, když ho necháš (ty) na slunci.', 'Milk:n|goes sour:v|if you leave it in the sun:a', 'go sour:v|if you will leave it in the sun:a', I_S_COND0B],
    ['Můj táta vždycky usne, když se dívá na televizi.', 'My dad:n|always:a|falls asleep:v|when he watches TV:a', 'fall asleep:v|when he will watch TV:a', I_S_COND0B],
    ['Anna se vždycky začervená, když mluví před třídou.', 'Anna:n|always:a|goes red:v|when she speaks in front of the class:a', 'go red:v|when she will speak in front of the class:a', I_S_COND0B],
    ['Mám (já) vždycky radost, když vyhrajeme.', 'I:n|am:v|always:a|happy when we win:a', 'is:v|happy when we will win:a', I_S_COND0B],
    ['Co se stane, když smícháš žlutou a modrou?', 'What:a|happens:v|if you mix yellow and blue:a', 'happen:v|if you will mix yellow and blue:a', I_S_COND0Q],
    ['Co se stane, když zahřeješ čokoládu?', 'What:a|happens:v|if you heat chocolate:a', 'happen:v|if you heats chocolate:a', I_S_COND0Q],
    ['Co (ty) děláš, když se nudíš?', 'What:a|do you do:v|when you are bored:a', 'does you do:v|when you will be bored:a', I_S_COND0Q],
    ['Co dělá tvůj pes, když je sám doma?', 'What:a|does your dog do:v|when it is home alone:a', 'do your dog do:v|when it will be home alone:a', I_S_COND0Q],
    ['Když prší, nehrajeme (my) venku.', "When it rains,:a|we:n|don't play:v|outside:a", "doesn't play:v|When it will rain,:a"],
    ['Když je Tom unavený, neučí se.', "When Tom is tired,:a|he:n|doesn't study:v", "don't study:v|When Tom will be tired,:a"]
  ]), overeno: true },
  { id: 'perfect-vs-past', title: 'Předpřítomný, nebo minulý čas?', group: 'casy', grade: '8.–9. tř.', explain: 'Když řekneš, kdy se to stalo (yesterday, last year, in 2020, two days ago, When…?), použij minulý čas (I went, Did you see…?). Když čas neřekneš nebo období ještě trvá (ever, never, already, yet, just, so far, this week, since, for), použij have / has + příčestí (I have seen, Has she written…?, I haven\'t finished).', example: 'I:n|saw:v|Tom:n|yesterday.:a', levels: ['en23'], extra: enExtra(I_PERFPAST, [
    ['Včera jsme (my) viděli Toma v parku.', 'We:n|saw:v|Tom:n|in the park yesterday:a', 'have seen:v|see:v'],
    ['Už jsem (já) ten film viděl(a).', 'I:n|have already:v|seen:v|that film:n', 'saw:v|did:v'],
    ['Moji rodiče nikdy nebyli v Americe.', 'My parents:n|have:v|never:a|been:v|to America:a', 'were:v|went:v'],
    ['Minulý rok jsme (my) jeli k moři.', 'Last year,:a|we:n|went:v|to the seaside:a', 'have gone:v|go:v'],
    ['Před dvěma dny jsem (já) potkal(a) Annu.', 'I:n|met:v|Anna:n|two days ago:a', 'have met:v|meet:v'],
    ['Tento týden jsem (já) nebyl(a) v bazénu.', "I:n|haven't:v|been:v|to the pool this week:a", "wasn't:v|didn't:v"],
    ['Kdy jsi (ty) přijel(a) do Prahy?', 'When:a|did:v|you:n|arrive:v|in Prague:a', 'have:v|arrived:v', I_DIDWH],
    ['Jel(a) jsi (ty) někdy na koni?', 'Have:v|you:n|ever:a|ridden:v|a horse:n', 'Did:v|rode:v', I_PERFQ],
    ['Viděl(a) jsi (ty) včera ten zápas?', 'Did:v|you:n|watch:v|the match:n|yesterday:a', 'Have:v|watched:v', I_DIDQ],
    ['Tom právě odešel.', 'Tom:n|has:v|just:a|left:v', 'have:v|leave:v'],
    ['V roce 2020 jsme (my) měli online výuku.', 'In 2020,:a|we:n|had:v|online lessons:n', 'have had:v|have:v'],
    ['Tom ještě nedopsal úkol.', "Tom:n|hasn't:v|finished:v|his homework:n|yet:a", "didn't:v|finish:v"],
    ['Zatím jsme (my) vyhráli tři zápasy.', 'We:n|have:v|won:v|three matches:n|so far:a', 'did:v|win:v'],
    ['Moje sestra se narodila v roce 2012.', 'My sister:n|was born:v|in 2012:a', 'has been born:v|is born:v'],
    ['Před týdnem jsme (my) psali test z angličtiny.', 'We:n|had:v|an English test:n|a week ago:a', 'have had:v|have:v'],
    ['Napsala už Anna tu slohovku?', 'Has:v|Anna:n|written:v|the essay:n|yet:a', 'Did:v|wrote:v', I_PERFQ],
    ['Jsem (já) nemocný(á) od pondělí.', 'I:n|have been:v|ill:a|since Monday:a', 'am:v|was:v'],
    ['Znám (já) svoje kamarády už pět let.', 'I:n|have known:v|my friends:n|for five years:a', 'know:v|since five years:a'],
    ['Včera Anna nešla do školy.', "Anna:n|didn't go:v|to school:a|yesterday:a", "hasn't gone:v|didn't went:v"],
    ['Moje sestra ještě nikdy nehrála golf.', 'My sister:n|has:v|never:a|played:v|golf:n', 'did:v|play:v']
  ]), overeno: true },
  { id: 'cond1', title: '1. kondicionál (If…, will)', group: 'casy', grade: '9. tř.', explain: "Reálná podmínka: If + přítomný čas, will / won't + základní tvar slovesa (If it rains, we will stay at home). Po if nikdy will, ani v záporu (If you don't study, you won't pass). Otázka: What will you do if…? / Will you come if…?", example: 'If it rains,:a|we:n|will stay:v|at home.:a', levels: ['en22'], gen: ['cond1'], extra: enExtra(I_COND1, [
    ['Jestli budeš (ty) zlobit, nepůjdeš ven.', "If you are naughty,:a|you:n|won't:v|go:v|out:a", 'If you will be naughty,:a|went:v'],
    ['Když Tom přijde pozdě, učitel se bude zlobit.', 'If Tom is late,:a|the teacher:n|will:v|be:v|angry:a', 'If Tom will be late,:a|is:v'],
    ['Jestli si (ty) nevezmeš bundu, nastydneš.', "If you don't take a jacket,:a|you:n|will:v|catch:v|a cold:n", "If you won't take a jacket,:a|caught:v"],
    ['Jestli bude zítra hezky, pojedeme (my) na výlet.', 'If it is nice tomorrow,:a|we:n|will:v|go:v|on a trip:a', 'If it will be nice tomorrow,:a|went:v'],
    ['Jestli mi (ty) pomůžeš s matikou, koupím ti zmrzlinu.', 'If you help me with maths,:a|I:n|will:v|buy:v|you an ice cream:n', 'If you will help me with maths,:a|bought:v'],
    ['Jestli Anna nestihne autobus, přijde pozdě.', 'If Anna misses the bus,:a|she:n|will:v|be:v|late:a', 'If Anna will miss the bus,:a|is:v'],
    ['Co budeme (my) dělat, jestli bude pršet?', 'What:a|will:v|we:n|do:v|if it rains:a', 'would:v|if it will rain:a', I_COND1Q],
    ['Jestli se (ty) budeš učit, dostaneš dobrou známku.', 'If you study,:a|you:n|will:v|get:v|a good mark:n', 'If you will study,:a|got:v'],
    ['Když moji rodiče budou souhlasit, pojedu (já) na tábor.', 'If my parents agree,:a|I:n|will:v|go:v|to summer camp:a', 'If my parents will agree,:a|went:v'],
    ['Jestli zmáčkneš (ty) to tlačítko, dveře se otevřou.', 'If you press this button,:a|the door:n|will:v|open:v', 'If you will press this button,:a|opens:v'],
    ['Jestli Tom nebude mít čas, nepřijde.', "If Tom doesn't have time,:a|he:n|won't:v|come:v", "If Tom won't have time,:a|came:v"],
    ['Jestli zapomeneš (ty) klíče, nedostaneš se domů.', "If you forget your keys,:a|you:n|won't:v|get:v|into the house:a", 'If you will forget your keys,:a|got:v'],
    ['Jestli bude sněžit, postavíme (my) sněhuláka.', 'If it snows,:a|we:n|will:v|build:v|a snowman:n', 'If it will snow,:a|built:v'],
    ['Jestli tě (já) uvidím, zamávám ti.', 'If I see you,:a|I:n|will:v|wave:v|to you:a', 'If I will see you,:a|waved:v'],
    ['Kde budeš (ty) spát, jestli ti ujede poslední vlak?', 'Where:a|will:v|you:n|sleep:v|if you miss the last train:a', 'would:v|if you will miss the last train:a', I_COND1Q],
    ['Jestli náš tým vyhraje, dostaneme (my) pohár.', 'If our team wins,:a|we:n|will:v|get:v|a cup:n', 'If our team will win,:a|got:v'],
    ['Jestli nebudeš (ty) jíst, budeš mít hlad.', "If you don't eat,:a|you:n|will:v|be:v|hungry:a", "If you won't eat,:a|are:v"],
    ['Jestli se táta vrátí brzy, zahrajeme (my) si šachy.', 'If Dad comes home early,:a|we:n|will:v|play:v|chess:n', 'If Dad will come home early,:a|played:v'],
    ['Jestli budeš (ty) jíst tolik sladkostí, budou tě bolet zuby.', 'If you eat so many sweets,:a|your teeth:n|will:v|hurt:v', 'If you will eat so many sweets,:a|hurts:v'],
    ['Pojedeš (ty) s námi, jestli budeš mít čas?', 'Will:v|you:n|come:v|with us if you have time:a', 'Are:v|with us if you will have time:a', I_WILLQ]
  ]), overeno: true },
  { id: 'passive', title: 'Trpný rod', group: 'dalsi', grade: '9. tř. / SŠ', explain: "Důležitý je děj, ne kdo ho dělá: am / is / are nebo was / were + třetí tvar slovesa (is made, was built). Kdo to udělal, přidáš s by (was painted by Picasso). Zápor isn't / aren't / wasn't (Cars aren't repaired here), otázka Is / Was + podmět + třetí tvar (Was the cake baked at home?).", example: 'The house:n|was built:v|in 1990.:a', levels: ['en26','en27'], extra: enExtra(I_PASS, [
    ['Tenhle sýr se vyrábí ve Francii.', 'This cheese:n|is:v|made:v|in France:a', 'are:v|make:v'],
    ['Ten dopis byl poslán včera.', 'The letter:n|was:v|sent:v|yesterday:a', 'were:v|send:v', I_PASSPAST],
    ['Harryho Pottera napsala J. K. Rowlingová.', 'Harry Potter:n|was:v|written:v|by J. K. Rowling:a', 'were:v|wrote:v', I_PASSPAST],
    ['Naše třída se uklízí každý pátek.', 'Our classroom:n|is:v|cleaned:v|every Friday:a', 'are:v|cleans:v'],
    ['Telefon byl vynalezen v 19. století.', 'The telephone:n|was:v|invented:v|in the 19th century:a', 'were:v|invent:v', I_PASSPAST],
    ['Ty fotky byly pořízeny v Itálii.', 'The photos:n|were:v|taken:v|in Italy:a', 'was:v|took:v', I_PASSPAST],
    ['Káva se pěstuje v Brazílii.', 'Coffee:n|is:v|grown:v|in Brazil:a', 'are:v|growed:v'],
    ['Ty stromy byly zasazeny před sto lety.', 'The trees:n|were:v|planted:v|a hundred years ago:a', 'was:v|plant:v', I_PASSPAST],
    ['Kde se vyrábějí tahle auta?', 'Where:a|are:v|these cars:n|made:v', 'is:v|make:v', I_PASSQ],
    ['Byl ten dort upečený doma?', 'Was:v|the cake:n|baked:v|at home:a', 'Were:v|bake:v', I_PASSQ]
  ]), overeno: true },
  { id: 'tags', title: 'Tázací dovětky (…, isn\'t it?)', group: 'dalsi', grade: '9. tř. / SŠ', explain: "Kladná věta má záporný dovětek (It is cold, isn't it?), záporná kladný (You don't smoke, do you?). V dovětku je pomocné sloveso z věty (be, have, can, will, should) a zájmeno podmětu; u ostatních sloves do / does / did (Tom plays, doesn't he?). Pozor: I am → aren't I, Let's → shall we.", example: "It:n|is:v|cold,:a|isn't it?:v", levels: ['en39'], extra: enExtra(I_TAG, [
    ['Anna je tvoje sestra, že?', "Anna:n|is:v|your sister,:n|isn't she:v", "isn't it:v|doesn't she:v"],
    ['Nemáš (ty) hlad, že ne?', "You:n|aren't:v|hungry,:a|are you:v", "aren't you:v|do you:v"],
    ['Tom vyhrál ten závod, že?', "Tom:n|won:v|the race,:n|didn't he:v", "wasn't he:v|doesn't he:v"],
    ['Tvoji rodiče v neděli nepracují, že ne?', "Your parents:n|don't:v|work:v|on Sundays,:a|do they:v", "don't they:v|are they:v"],
    ['Včera jsi (ty) byl(a) ve škole, že?', "You:n|were:v|at school:a|yesterday,:a|weren't you:v", "didn't you:v|wasn't you:v"],
    ['Anna nepřišla, že ne?', "Anna:n|didn't:v|come,:v|did she:v", "didn't she:v|does she:v"],
    ['Umíš (ty) anglicky, že?', "You:n|can:v|speak:v|English,:n|can't you:v", "don't you:v|aren't you:v"],
    ['Nepůjdeš (ty) tam, že ne?', "You:n|won't:v|go:v|there,:a|will you:v", "won't you:v|do you:v"],
    ['Jsem (já) v tvém týmu, že?', "I:n|am:v|on your team,:a|aren't I:v", "am not I:v|isn't I:v"],
    ['Pojďme si zahrát fotbal, ne?', "Let's:v|play:v|football,:n|shall we:v", "do we:v|shan't we:v"],
    ['Máš (ty) psa, že?', "You:n|have got:v|a dog,:n|haven't you:v", "aren't you:v|hasn't you:v"],
    ['Tom už odešel, že?', "Tom:n|has:v|already:a|left,:v|hasn't he:v", "didn't he:v|isn't he:v"],
    ['Nedodělal(a) jsi (ty) úkol, že ne?', "You:n|haven't:v|finished:v|your homework,:n|have you:v", "haven't you:v|did you:v"],
    ['Ten test byl těžký, že?', "The test:n|was:v|difficult,:a|wasn't it:v", "isn't it:v|wasn't he:v"],
    ['Tvoje sestra bydlí v Brně, že?', "Your sister:n|lives:v|in Brno,:a|doesn't she:v", "isn't she:v|don't she:v"],
    ['Ta kočka není tvoje, že ne?', "That cat:n|isn't:v|yours,:a|is it:v", "isn't it:v|does it:v"],
    ['Měli bychom (my) jít domů, že?', "We:n|should:v|go:v|home,:a|shouldn't we:v", "don't we:v|wouldn't we:v"],
    ['Tvůj táta nemá rád kočky, že ne?', "Your dad:n|doesn't:v|like:v|cats,:n|does he:v", "doesn't he:v|is he:v"],
    ['Ti kluci jsou z Anglie, že?', "Those boys:n|are:v|from England,:a|aren't they:v", "isn't they:v|don't they:v"],
    ['Nebyli (oni) na výletě, že ne?', "They:n|weren't:v|on the trip,:a|were they:v", "weren't they:v|did they:v"]
  ]), overeno: true },
  { id: 'used-to', title: 'used to', group: 'casy', grade: 'SŠ', explain: "Dřív jsem, ale už ne: podmět + used to + základní tvar slovesa (I used to live in Prague). Zápor didn't use to, otázka Did + podmět + use to…? – po did bez -d (Did you use to…?, Where did you use to live?). Dřív tu byl / bylo: There used to be…", example: 'I:n|used to:v|live:v|in Prague.:a', levels: ['en28'], gen: ['used'], extra: enExtra(I_USED, [
    ['Dřív jsem se (já) bál(a) tmy.', 'I:n|used to:v|be:v|afraid of the dark:a', 'use to:v|was:v'],
    ['Moje máma dřív hrála volejbal.', 'My mum:n|used to:v|play:v|volleyball:n', 'use to:v|played:v'],
    ['Dřív (on) nejedl zeleninu.', "He:n|didn't use to:v|eat:v|vegetables:n", "didn't used to:v|ate:v"],
    ['Měl(a) jsi (ty) dřív dlouhé vlasy?', 'Did:v|you:n|use to:v|have:v|long hair:n', 'used to:v|had:v', I_USEDQ],
    ['V našem městě dřív bylo kino.', 'There:n|used to:v|be:v|a cinema in our town:n', 'use to:v|was:v'],
    ['Tom dřív chodil do školy pěšky.', 'Tom:n|used to:v|walk:v|to school:a', 'use to:v|walks:v'],
    ['Dřív jsme (my) neměli psa.', "We:n|didn't use to:v|have:v|a dog:n", "didn't used to:v|had:v"],
    ['Kde jsi (ty) dřív bydlel(a)?', 'Where:a|did:v|you:n|use to:v|live:v', 'used to:v|lived:v', I_USEDQ],
    ['Dřív jsem (já) nosil(a) rovnátka.', 'I:n|used to:v|wear:v|braces:n', 'use to:v|wore:v'],
    ['Moje babička dřív učila na naší škole.', 'My grandma:n|used to:v|teach:v|at our school:a', 'use to:v|taught:v'],
    ['Dřív (ona) neměla ráda ryby.', "She:n|didn't use to:v|like:v|fish:n", "didn't used to:v|liked:v"],
    ['Hrál Tom dřív hokej?', 'Did:v|Tom:n|use to:v|play:v|ice hockey:n', 'used to:v|played:v', I_USEDQ],
    ['Dřív jsme (my) jezdili na dovolenou do Chorvatska.', 'We:n|used to:v|go:v|on holiday to Croatia:a', 'use to:v|went:v'],
    ['Můj táta dřív pracoval v bance.', 'My dad:n|used to:v|work:v|in a bank:a', 'use to:v|worked:v'],
    ['Dřív jsem se (já) každý večer díval(a) na pohádky.', 'I:n|used to:v|watch:v|cartoons every evening:n', 'use to:v|watched:v'],
    ['Dřív v zimě víc sněžilo.', 'It:n|used to:v|snow:v|more in winter:a', 'use to:v|snowed:v'],
    ['Chodila Anna dřív na balet?', 'Did:v|Anna:n|use to:v|do:v|ballet:n', 'used to:v|did:v', I_USEDQ],
    ['Dřív jsme (my) nebydleli v Brně.', "We:n|didn't use to:v|live:v|in Brno:a", "didn't used to:v|lived:v"],
    ['Moji rodiče dřív hodně cestovali.', 'My parents:n|used to:v|travel:v|a lot:a', 'use to:v|travelled:v'],
    ['Můj bratr dřív nesnášel školu.', 'My brother:n|used to:v|hate:v|school:n', 'use to:v|hated:v']
  ]), overeno: true },
  { id: 'relative', title: 'Vztažné věty (who, which, that)', group: 'dalsi', grade: 'SŠ', explain: 'Who / that pro lidi, which / that pro věci, where pro místo (kde), whose = čí (jehož, jejíž). Vztažná věta stojí hned za slovem, ke kterému se vztahuje.', example: 'The man:n|who:a|lives:v|next door:a|is:v|a doctor.:n', levels: ['en25'], extra: enExtra(I_REL, [
    ['Dívka, která sedí vedle mě, je moje kamarádka.', 'The girl:n|who sits next to me:a|is:v|my friend:n', 'which sits next to me:a|are:v'],
    ['Kolo, které jsem (já) dostal(a) k narozeninám, je modré.', 'The bike:n|that I got for my birthday:a|is:v|blue:a', 'who I got for my birthday:a|are:v'],
    ['Učitel, který nás učí angličtinu, je z Kanady.', 'The teacher:n|who teaches us English:a|is:v|from Canada:a', 'which teaches us English:a|are:v'],
    ['Mám (já) kamaráda, který mluví třemi jazyky.', 'I:n|have:v|a friend:n|who speaks three languages:a', 'which speaks three languages:a|has:v', I_RELOBJ],
    ['Tohle je město, kde bydlí moje babička.', 'This:n|is:v|the town:n|where my grandma lives:a', 'which my grandma lives:a|are:v', I_RELOBJ],
    ['Hra, kterou jsme (my) hráli, byla zábavná.', 'The game:n|that we played:a|was:v|fun:a', 'who we played:a|were:v'],
    ['Kluci, kteří hrají fotbal, jsou z mé třídy.', 'The boys:n|who play football:a|are:v|from my class:a', 'which play football:a|is:v'],
    ['Mám (já) rád(a) filmy, které mají šťastný konec.', 'I:n|like:v|films:n|which have a happy ending:a', 'who have a happy ending:a|likes:v', I_RELOBJ],
    ['Autobus, který jede do centra, je plný.', 'The bus:n|which goes to the centre:a|is:v|full:a', 'who goes to the centre:a|are:v'],
    ['Znáš (ty) toho kluka, který stojí u dveří?', 'Do:v|you:n|know:v|the boy:n|who is standing by the door:a', 'which is standing by the door:a|knows:v', I_Q],
    ['To je ta kniha, o které jsem (já) ti říkal(a).', 'That:n|is:v|the book:n|that I told you about:a', 'who I told you about:a|are:v', I_RELOBJ],
    ['Holka, jejíž táta je pilot, sedí vedle mě.', 'The girl:n|whose dad is a pilot:a|sits:v|next to me:a', "who's dad is a pilot:a|sit:v"],
    ['Dort, který upekla máma, byl výborný.', 'The cake:n|that my mum baked:a|was:v|delicious:a', 'who my mum baked:a|were:v'],
    ['Lidé, kteří čtou knihy, vědí víc.', 'People:n|who read books:a|know:v|more:a', 'which read books:a|knows:v'],
    ['Našel/našla jsem (já) peněženku, kterou jsi (ty) ztratil(a).', 'I:n|found:v|the wallet:n|that you lost:a', 'who you lost:a|find:v', I_RELOBJ],
    ['Žena, která prodává lístky, je moc milá.', 'The woman:n|who sells the tickets:a|is:v|very nice:a', 'which sells the tickets:a|are:v'],
    ['Tohle je obchod, kde jsem (já) koupil(a) svoje boty.', 'This:n|is:v|the shop:n|where I bought my shoes:a', 'which I bought my shoes:a|are:v', I_RELOBJ],
    ['Film, který dávají v kině, je pro děti.', 'The film:n|that is on at the cinema:a|is:v|for children:a', 'who is on at the cinema:a|are:v'],
    ['Mám (já) sestru, která studuje v Brně.', 'I:n|have:v|a sister:n|who studies in Brno:a', 'which studies in Brno:a|has:v', I_RELOBJ],
    ['Počítač, který máme (my) ve třídě, je starý.', 'The computer:n|that we have in our classroom:a|is:v|old:a', 'who we have in our classroom:a|are:v']
  ]), overeno: true },
  { id: 'cond2', title: '2. kondicionál', group: 'casy', grade: 'SŠ', explain: "Nereálná podmínka (teď nebo kdykoli): If + minulý čas, would / wouldn't + základní tvar slovesa (If I had more time, I would travel). U be můžeš po if dát were i was (If I were you, If it wasn't so cold), could = uměl / mohl (If she could drive). Část s if může stát i na konci (I wouldn't do that if I were you), otázka What would you do if…? / Would you…?", example: 'If I:n|had:v|more time,:a|I would travel.:a', levels: ['en31'], gen: ['cond2'], extra: enExtra(I_COND2, [
    ['Kdybych (já) byl(a) bohatý(á), koupil(a) bych si loď.', 'If I were rich,:a|I:n|would:v|buy:v|a boat:n', 'If I would be rich,:a|will:v'],
    ['Kdyby Tom měl psa, chodil by s ním každý den ven.', 'If Tom had a dog,:a|he:n|would:v|walk:v|it every day:n', 'If Tom has a dog,:a|will:v'],
    ['Kdybychom (my) bydleli u moře, plavali bychom každý den.', 'If we lived by the sea,:a|we:n|would:v|swim:v|every day:a', 'If we would live by the sea,:a|swam:v'],
    ['Řekl(a) bys (ty) mi, kdybys znal(a) odpověď?', 'Would:v|you:n|tell:v|me:n|if you knew the answer:a', 'Will:v|if you know the answer:a', I_COND2Q],
    ['Kdyby (ona) nebyla nemocná, šla by do školy.', "If she wasn't ill,:a|she:n|would:v|go:v|to school:a", "If she isn't ill,:a|will:v"],
    ['Kdyby bylo tepleji, šli bychom (my) plavat.', 'If it was warmer,:a|we:n|would:v|go:v|swimming:a', 'If it is warmer,:a|went:v'],
    ['Kdybych (já) mohl(a), létal(a) bych.', 'If I could,:a|I:n|would:v|fly:v', 'If I can,:a|flew:v'],
    ['Co bys (ty) koupil(a), kdybys měl(a) milion?', 'What:a|would:v|you:n|buy:v|if you had a million:a', 'will:v|if you would have a million:a', I_COND2Q],
    ['Kdyby mě (oni) pozvali, šel/šla bych.', 'If they invited me,:a|I:n|would:v|go:v', 'If they invite me,:a|will:v'],
    ['Kdybys (ty) víc trénoval(a), hrál(a) bys líp.', 'If you trained more,:a|you:n|would:v|play:v|better:a', 'If you would train more,:a|will:v'],
    ['Kdyby Anna uměla vařit, uvařila by nám večeři.', 'If Anna could cook,:a|she:n|would:v|make:v|us dinner:n', 'If Anna can cook,:a|will:v'],
    ['Já bych to nekoupil(a), kdybych to nepotřeboval(a).', "I:n|wouldn't:v|buy:v|it:n|if I didn't need it:a", "won't:v|if I don't need it:a", I_COND2B],
    ['Kdybych (já) neměl(a) tolik úkolů, šel/šla bych ven.', "If I didn't have so much homework,:a|I:n|would:v|go:v|out:a", "If I don't have so much homework,:a|will:v"],
    ['Kdyby můj bratr nebyl tak líný, uklidil by si pokoj.', "If my brother weren't so lazy,:a|he:n|would:v|tidy:v|his room:n", "If my brother isn't so lazy,:a|will:v"],
    ['Kam bys (ty) jel(a), kdybys mohl(a) jet kamkoli?', 'Where:a|would:v|you:n|go:v|if you could go anywhere:a', 'will:v|if you can go anywhere:a', I_COND2Q],
    ['Kdyby (oni) měli auto, nemuseli by jezdit autobusem.', "If they had a car,:a|they:n|wouldn't:v|have to:v|take the bus:a", "If they have a car,:a|won't:v"],
    ['Já bych byl(a) šťastný(á), kdybych měl(a) kočku.', 'I:n|would:v|be:v|happy:a|if I had a cat:a', 'will:v|if I would have a cat:a', I_COND2B],
    ['Kdyby táta nepracoval tak pozdě, hrál by s námi víc.', "If Dad didn't work so late,:a|he:n|would:v|play:v|with us more:a", "If Dad doesn't work so late,:a|will:v"],
    ['Kdyby nebyla taková zima, hráli bychom (my) venku.', "If it wasn't so cold,:a|we:n|would:v|play:v|outside:a", "If it isn't so cold,:a|played:v"],
    ['Kdybych (já) byl(a) učitel(ka), nedával(a) bych úkoly.', "If I were a teacher,:a|I:n|wouldn't:v|give:v|homework:n", "If I am a teacher,:a|won't:v"]
  ]), overeno: true },
  { id: 'reported', title: 'Nepřímá řeč', group: 'dalsi', grade: 'SŠ', explain: 'Co kdo řekl: said (that) / told + komu (that) a čas se posune o krok zpět (am → was, will → would, did → had done). Rozkaz: told me to + sloveso. Otázka: asked if / where…, za tím slovosled oznamovací věty (where the station was).', example: 'She:n|said:v|that she was tired.:a', levels: ['en33'], extra: enExtra(I_REP, [
    ['Tom řekl, že má hlad.', 'Tom:n|said:v|that:a|he:n|was:v|hungry:a', 'told:v|has:v'],
    ['Řekla mi (ona), že ten den nemůže přijít.', "She:n|told:v|me:n|that:a|she:n|couldn't come:v|that day:a", "said:v|can't come:v"],
    ['Učitel nám řekl, ať otevřeme učebnice.', 'The teacher:n|told:v|us:n|to open:v|our books:n', 'said:v|open:v'],
    ['Máma mi řekla, ať si uklidím pokoj.', 'My mum:n|told:v|me:n|to tidy:v|my room:n', 'said:v|tidy:v'],
    ['Zeptal se mě (on), kolik mi je let.', 'He:n|asked:v|me:n|how old:a|I:n|was:v', 'am I:v|said:v'],
    ['Zeptala se (ona), jestli mám rád(a) pizzu.', 'She:n|asked:v|if:a|I:n|liked:v|pizza:n', 'do I like:v|said:v'],
    ['Řekl (on), že už tu knihu četl.', 'He:n|said:v|that:a|he:n|had already read:v|the book:n', 'told:v|have already read:v'],
    ['Anna řekla, že druhý den pojede do Londýna.', 'Anna:n|said:v|that:a|she:n|would go:v|to London:a|the next day:a', 'told:v|will go:v'],
    ['Řekli nám (oni), ať nečekáme.', 'They:n|told:v|us:n|not to wait:v', "said:v|don't wait:v"],
    ['Zeptal se mě (on), kde je nádraží.', 'He:n|asked:v|me:n|where:a|the station:n|was:v', 'is the station:v|said:v'],
    ['Řekla (ona), že předchozí den byla nemocná.', 'She:n|said:v|that:a|she:n|had been:v|ill:a|the day before:a', 'told:v|has been:v'],
    ['Kamarád mi řekl, že má nový telefon.', 'My friend:n|told:v|me:n|that:a|he:n|had:v|a new phone:n', 'said:v|have:v'],
    ['Zeptala se (ona), proč jdu (já) pozdě.', 'She:n|asked:v|why:a|I:n|was:v|late:a', 'was I:v|said:v'],
    ['Řekl(a) jsem (já) jim, že jsem unavený(á).', 'I:n|told:v|them:n|that:a|I:n|was:v|tired:a', 'said:v|were:v'],
    ['Učitel se zeptal, kdo to napsal.', 'The teacher:n|asked:v|who:a|had written:v|it:n', 'did write:v|said:v'],
    ['Táta řekl, že nás odveze do školy.', 'Dad:n|said:v|that:a|he:n|would take:v|us:n|to school:a', 'told:v|would to take:v'],
    ['Zeptal se (on), jestli může jít s námi.', 'He:n|asked:v|if:a|he:n|could:v|come:v|with us:a', 'can he:v|said:v'],
    ['Doktor mi řekl, ať zůstanu v posteli.', 'The doctor:n|told:v|me:n|to stay:v|in bed:a', 'said:v|stay:v'],
    ['Řekli (oni), že prohráli zápas.', 'They:n|said:v|that:a|they:n|had lost:v|the match:n', 'told:v|has lost:v'],
    ['Zeptala se mě (ona), co dělám.', 'She:n|asked:v|me:n|what:a|I:n|was doing:v', 'am I doing:v|said:v']
  ]), overeno: true },
  { id: 'past-perfect', title: 'Předminulý čas', group: 'casy', grade: 'SŠ', explain: 'Co bylo ještě dřív než jiný děj v minulosti: had + třetí tvar slovesa.', example: 'I:n|had finished:v|before he came.:a', levels: ['en35'], extra: enExtra(I_PASTPERF, [
    ['Když jsme (my) přišli do školy, hodina už začala.', 'When we got to school,:a|the lesson:n|had already:v|started:v', 'has already:v|start:v'],
    ['Když jsem (já) přišel/přišla domů, máma už odešla.', 'When I got home,:a|my mum:n|had already:v|left:v', 'has already:v|leave:v'],
    ['Do té doby jsem (já) nikdy nejedl(a) sushi.', 'Until then,:a|I:n|had:v|never:a|eaten:v|sushi:n', 'have:v|ate:v'],
    ['Když dorazili hasiči, oheň už zhasl.', 'When the firefighters arrived,:a|the fire:n|had already:v|gone out:v', 'has already:v|went out:v'],
    ['Byla (ona) smutná, protože ztratila psa.', 'She was sad:a|because:a|she:n|had:v|lost:v|her dog:n', 'has:v|lose:v'],
    ['Nemohl(a) jsem (já) zaplatit, protože jsem zapomněl(a) peněženku.', "I couldn't pay:a|because:a|I:n|had:v|forgotten:v|my wallet:n", 'have:v|forgot:v'],
    ['Když jsem (já) zapnul(a) televizi, zápas už skončil.', 'When I turned on the TV,:a|the match:n|had already:v|finished:v', 'has already:v|finish:v'],
    ['Do té doby (on) nikdy nebyl v zahraničí.', 'Until then,:a|he:n|had:v|never:a|been:v|abroad:a', 'has:v|was:v'],
    ['Než jsme (my) odešli, uklidili jsme kuchyň.', 'We:n|had:v|cleaned:v|the kitchen:n|before we left:a', 'have:v|clean:v'],
    ['Když přišel učitel, žáci už test dopsali.', 'When the teacher came in,:a|the pupils:n|had already:v|finished:v|the test:n', 'have already:v|finish:v'],
    ['Měl(a) jsem (já) hlad, protože jsem nesnídal(a).', "I was hungry:a|because:a|I:n|hadn't:v|had:v|breakfast:n", "haven't:v|have:v"],
    ['Poznal(a) jsem (já) ho, protože jsem ho už předtím viděl(a).', 'I recognised him:a|because:a|I:n|had:v|seen:v|him:n|before:a', 'have:v|saw:v'],
    ['Když jsme (my) přijeli, obchod už zavřel.', 'When we arrived,:a|the shop:n|had already:v|closed:v', 'has already:v|close:v'],
    ['Byl(a) jsi (ty) už předtím někdy v Londýně?', 'Had:v|you:n|ever:a|been:v|to London:a|before:a', 'Has:v|went:v', I_PASTPERFQ],
    ['Udělal(a) jsi (ty) úkol, než jsi šel/šla ven?', 'Had:v|you:n|done:v|your homework:n|before you went out:a', 'Has:v|did:v', I_PASTPERFQ],
    ['Když jsem se (já) vrátil(a), někdo mi snědl svačinu.', 'When I came back,:a|someone:n|had:v|eaten:v|my snack:n', 'has:v|ate:v'],
    ['Tom nevěděl, že koncert už začal.', "Tom didn't know:a|that:a|the concert:n|had already:v|started:v", 'has already:v|starts:v'],
    ['Do té doby jsme (my) nikdy neviděli sníh.', 'Until then,:a|we:n|had:v|never:a|seen:v|snow:n', 'have:v|saw:v'],
    ['Když jsem (já) zavolal(a), (ona) už odešla.', 'She:n|had already:v|left:v|when I called:a', 'has already:v|leaves:v'],
    ['Učitel se zlobil, protože jsme (my) neudělali úkol.', "The teacher was angry:a|because:a|we:n|hadn't:v|done:v|our homework:n", "haven't:v|did:v"]
  ]), overeno: true },
  { id: 'cond3', title: '3. kondicionál', group: 'casy', grade: 'SŠ', explain: 'Co by bylo, kdyby se v minulosti stalo něco jiného: If + had + třetí tvar, would have + třetí tvar slovesa.', example: 'If I:n|had studied,:v|I would have passed.:a', levels: ['en32'], extra: enExtra(I_COND3, [
    ['Kdybych se (já) tehdy víc učil(a), dostal(a) bych lepší známku.', 'If I had studied more,:a|I:n|would have:v|got:v|a better mark:n', 'If I would have studied more,:a|get:v'],
    ['Kdybys (ty) tehdy vstal(a) dřív, nepřišel/nepřišla bys pozdě.', "If you had got up earlier,:a|you:n|wouldn't have:v|been:v|late:a", 'If you would have got up earlier,:a|was:v'],
    ['Kdyby mě (on) tehdy pozval, šel/šla bych na tu oslavu.', 'If he had invited me,:a|I:n|would have:v|gone:v|to the party:a', 'If he would have invited me,:a|went:v'],
    ['Kdyby bylo tehdy hezky, jeli bychom (my) k moři.', 'If the weather had been nice,:a|we:n|would have:v|gone:v|to the seaside:a', 'If the weather would have been nice,:a|go:v'],
    ['Kdybych (já) tehdy věděl(a), že jsi nemocný(á), navštívil(a) bych tě.', 'If I had known you were ill,:a|I:n|would have:v|visited:v|you:n', 'If I would have known you were ill,:a|visit:v'],
    ['Kdyby (ona) tehdy nezmeškala autobus, přišla by včas.', "If she hadn't missed the bus,:a|she:n|would have:v|arrived:v|on time:a", "If she wouldn't have missed the bus,:a|arrive:v"],
    ['Kdybychom (my) tehdy měli víc času, dokončili bychom to.', 'If we had had more time,:a|we:n|would have:v|finished:v|it:n', 'If we would have had more time,:a|finish:v'],
    ['Kdyby Tom tehdy nespadl, vyhrál by závod.', "If Tom hadn't fallen,:a|he:n|would have:v|won:v|the race:n", "If Tom wouldn't have fallen,:a|win:v"],
    ['Zavolal(a) bych ti (já) tehdy, kdybych měl(a) tvoje číslo.', 'I:n|would have:v|called:v|you:n|if I had had your number:a', 'if I would have had your number:a|call:v', I_COND3B],
    ['Kdyby (oni) tehdy jeli autem, byli by tam dřív.', 'If they had gone by car,:a|they:n|would have:v|got:v|there earlier:a', 'If they would have gone by car,:a|get:v'],
    ['Kdybys (ty) mi tehdy řekl(a) pravdu, nezlobil(a) bych se.', "If you had told me the truth,:a|I:n|wouldn't have:v|been:v|angry:a", 'If you would have told me the truth,:a|be:v'],
    ['Kdyby tehdy nesněžilo, jeli bychom (my) na výlet.', "If it hadn't snowed,:a|we:n|would have:v|gone:v|on a trip:a", "If it wouldn't have snowed,:a|go:v"],
    ['Kdyby si (ona) tehdy vzala deštník, nezmokla by.', "If she had taken an umbrella,:a|she:n|wouldn't have:v|got:v|wet:a", 'If she would have taken an umbrella,:a|get:v'],
    ['Kdybych (já) tehdy neusnul(a), viděl(a) bych konec filmu.', "If I hadn't fallen asleep,:a|I:n|would have:v|seen:v|the end of the film:n", "If I wouldn't have fallen asleep,:a|saw:v"],
    ['Co bys (ty) tehdy dělal(a), kdybys prohrál(a)?', 'What:a|would you have:v|done:v|if you had lost:a', 'did:v|if you would have lost:a', I_COND3Q],
    ['Kam bys (ty) tehdy jel(a), kdybys vyhrál(a) ty peníze?', 'Where:a|would you have:v|gone:v|if you had won the money:a', 'went:v|if you would have won the money:a', I_COND3Q],
    ['Kdyby nám učitel tehdy pomohl, neudělali bychom chybu.', "If the teacher had helped us,:a|we:n|wouldn't have:v|made:v|a mistake:n", 'If the teacher would have helped us,:a|make:v'],
    ['Kdybych (já) tehdy šetřil(a), koupil(a) bych si to kolo.', 'If I had saved money,:a|I:n|would have:v|bought:v|that bike:n', 'If I would have saved money,:a|buy:v'],
    ['Byli bychom (my) tehdy šťastnější, kdyby přišel.', 'We:n|would have:v|been:v|happier:a|if he had come:a', 'if he would have come:a|be:v', I_COND3B],
    ['Kdyby ses (ty) tehdy díval(a), viděl(a) bys to.', 'If you had looked,:a|you:n|would have:v|seen:v|it:n', 'If you would have looked,:a|saw:v']
  ]), overeno: true },
  { id: 'ing-to', title: '-ing, nebo to + sloveso?', group: 'dalsi', grade: 'SŠ', explain: 'Po enjoy, finish, mind, avoid, stop (přestat) a keep (pořád) dáš sloveso s -ing (I enjoy reading). Po want, decide, hope, plan, need, agree, promise, offer a would like dáš to + sloveso (I want to go). Po předložce je vždy -ing (good at swimming, tired of waiting, look forward to seeing, thank you for helping).', example: 'I:n|enjoy:v|playing:v|football.:n', levels: ['en24'], extra: enExtra(I_GER, [
    ['Tom rád hraje počítačové hry.', 'Tom:n|enjoys:v|playing:v|computer games:n', 'to play:v|play:v'],
    ['Chceš (ty) jít ven?', 'Do:v|you:n|want:v|to go:v|out:a', 'going:v|go:v', I_Q],
    ['Plánujeme (my) jet na kole k jezeru.', 'We:n|plan:v|to cycle:v|to the lake:a', 'cycling:v|cycle:v'],
    ['Jsem (já) dobrý(á) v plavání.', 'I:n|am:v|good at:a|swimming:v', 'to swim:v|swim:v'],
    ['Moje sestra přestala jíst maso.', 'My sister:n|stopped:v|eating:v|meat:n', 'to eat:v|eat:v'],
    ['Tom se rozhodl přidat k fotbalovému týmu.', 'Tom:n|decided:v|to join:v|the football team:n', 'joining:v|join:v'],
    ['Dočetl(a) jsi (ty) tu knihu?', 'Did:v|you:n|finish:v|reading:v|the book:n', 'to read:v|finished:v', I_DIDQ],
    ['Potřebuju (já) si odpočinout.', 'I:n|need:v|to rest:v', 'resting:v|rest:v'],
    ['Doufáme (my), že tě brzy uvidíme.', 'We:n|hope:v|to see:v|you soon:n', 'seeing:v|see:v'],
    ['Anna se vyhýbá cestování autobusem.', 'Anna:n|avoids:v|travelling:v|by bus:a', 'to travel:v|travel:v'],
    ['Pořád (on) mluví o fotbale.', 'He:n|keeps:v|talking:v|about football:a', 'to talk:v|talk:v'],
    ['Rád(a) bych (já) šel/šla do kina.', 'I:n|would like:v|to go:v|to the cinema:a', 'going:v|go:v'],
    ['Souhlasil (on), že mi pomůže.', 'He:n|agreed:v|to help:v|me:n', 'helping:v|help:v'],
    ['Nevadí mi (já) vstávat brzy.', "I:n|don't mind:v|getting up:v|early:a", 'to get up:v|get up:v'],
    ['Těším se (já), až tě uvidím.', 'I:n|am looking forward to:v|seeing:v|you:n', 'to see:v|see:v'],
    ['Tom už má dost čekání.', 'Tom:n|is:v|tired of:a|waiting:v', 'to wait:v|wait:v'],
    ['Slíbil(a) jsi (ty), že přijdeš.', 'You:n|promised:v|to come:v', 'coming:v|come:v'],
    ['Máma se nabídla, že nás odveze.', 'My mum:n|offered:v|to drive:v|us:n', 'driving:v|drive:v'],
    ['Dokončili (oni) úklid třídy.', 'They:n|finished:v|cleaning:v|the classroom:n', 'to clean:v|clean:v'],
    ['Děkuju (já) ti, že jsi mi pomohl(a).', 'Thank you for:a|helping:v|me:n', 'to help:v|help:v']
  ]), overeno: true },
  { id: 'deduction', title: 'Odhady: must, might, can\'t', group: 'dalsi', grade: 'SŠ', explain: "Odhad: must = určitě ano (He must be tired), can't = určitě ne (It can't be true), might / may = možná (She might be ill), might not = možná ne. O minulosti: must / can't / might (not) have + příčestí (He must have forgotten). Pozor: mustn't znamená zákaz, ne „určitě ne“.", example: 'He:n|must:v|be:v|tired.:a', levels: ['en36'], extra: enExtra(I_DED, [
    ['Tom určitě má hlad.', 'Tom:n|must:v|be:v|hungry:a', 'must to:v|is:v'],
    ['To určitě není Annin telefon.', "That:n|can't:v|be:v|Anna's phone:n", "can't to:v|isn't:v"],
    ['Možná je (ona) nemocná.', 'She:n|might:v|be:v|ill:a', 'might to:v|is:v'],
    ['Učitel možná přijde pozdě.', 'The teacher:n|might:v|be:v|late:a', 'must:v|will:v'],
    ['Určitě si (ty) děláš legraci.', 'You:n|must:v|be:v|joking:v', "mustn't:v|are:v"],
    ['Tom určitě zapomněl na trénink.', 'Tom:n|must have:v|forgotten:v|about training:a', 'must:v|forgot:v'],
    ['Anna to určitě neudělala.', "Anna:n|can't have:v|done:v|it:n", "can't:v|did:v"],
    ['Možná nás (oni) neviděli.', 'They:n|might not have:v|seen:v|us:n', 'might not:v|saw:v'],
    ['Po zápase jsou (oni) určitě unavení.', 'They:n|must:v|be:v|tired after the match:a', 'must to:v|are:v'],
    ['Venku možná prší.', 'It:n|might:v|be:v|raining outside:v', 'might to:v|is:v'],
    ['Ten kluk určitě není z naší školy.', "That boy:n|can't:v|be:v|from our school:a", "can't to:v|isn't:v"],
    ['Možná jsem (já) nechal(a) klíče ve škole.', 'I:n|might have:v|left:v|my keys:n|at school:a', 'might:v|leave:v'],
    ['Ten výlet určitě byl drahý.', 'The trip:n|must have:v|been:v|expensive:a', 'must:v|was:v'],
    ['Ta odpověď určitě není správná.', "That answer:n|can't:v|be:v|right:a", "can't to:v|isn't:v"],
    ['Anna o tom možná neví.', 'Anna:n|might not:v|know:v|about it:a', 'might not to:v|knows:v'],
    ['Pes určitě něco slyšel.', 'The dog:n|must have:v|heard:v|something:n', 'must:v|hear:v'],
    ['Tom určitě nedostal mou zprávu.', "Tom:n|can't have:v|got:v|my message:n", "can't:v|didn't:v"],
    ['Možná (oni) zmeškali autobus.', 'They:n|might have:v|missed:v|the bus:n', 'might:v|miss:v'],
    ['Ty boty určitě stojí hodně peněz.', 'Those shoes:n|must:v|cost:v|a lot of money:n', 'must to:v|costs:v'],
    ['Ten film možná bude nudný.', 'The film:n|might:v|be:v|boring:a', 'might to:v|will:v']
  ]), overeno: true },
  { id: 'indirect-q', title: 'Nepřímé otázky (Do you know where…?)', group: 'dalsi', grade: 'SŠ', explain: 'Po Do you know / Can you tell me / I wonder / I don\'t know / Tell me / Ask … přijde tázací slovo (where, when, what, why, how old…) nebo if (jestli) a pak normální pořadí oznamovací věty: podmět + sloveso (Do you know where my bag is?, I wonder if it will rain). Do / does / did se tu nepoužívá (Can you tell me where you bought it?).', example: 'Do you know:a|where:a|Tom:n|lives?:v', levels: ['en30'], extra: enExtra(I_INDQ, [
    ['Víš (ty), kde je moje taška?', 'Do you know:a|where:a|my bag:n|is:v', 'are:v|does:v'],
    ['Můžeš mi říct, v kolik jede vlak?', 'Can you tell me:a|what time:a|the train:n|leaves:v', 'does:v|leave:v'],
    ['Nevím (já), proč je Anna smutná.', "I don't know:a|why:a|Anna:n|is:v|sad:a", 'does:v|are:v'],
    ['Zajímalo by mě, kolik je hodin.', 'I wonder:a|what time:a|it:n|is:v', 'is it:v|does:v'],
    ['Víš (ty), jestli Tom přijde?', 'Do you know:a|if:a|Tom:n|will come:v', 'will Tom come:v|does:v'],
    ['Můžeš mi říct, kde jsi (ty) koupil(a) ty boty?', 'Can you tell me:a|where:a|you:n|bought:v|those shoes:n', 'did:v|did you buy:v'],
    ['Nevím (já), kdo je ten kluk.', "I don't know:a|who:a|that boy:n|is:v", 'is that boy:v|are:v'],
    ['Zajímalo by mě, jestli bude zítra pršet.', 'I wonder:a|if:a|it:n|will rain:v|tomorrow:a', 'will it rain:v|rains:v'],
    ['Víš (ty), co Anna teď dělá?', 'Do you know:a|what:a|Anna:n|is doing now:v', 'is Anna doing now:v|are doing now:v'],
    ['Řekni mi, kam (ty) jdeš.', 'Tell me:a|where:a|you:n|are going:v', 'are you going:v|do:v'],
    ['Nepamatuju si (já), kde Tom bydlí.', "I can't remember:a|where:a|Tom:n|lives:v", 'does:v|does Tom live:v'],
    ['Víš (ty), proč učitel odešel ze třídy?', 'Do you know:a|why:a|the teacher:n|left:v|the classroom:n', 'did:v|leave:v'],
    ['Zeptej se Toma, jestli chce jít s námi.', 'Ask Tom:a|if:a|he:n|wants:v|to come with us:a', 'does he want:v|want:v'],
    ['Nevím (já), jak se to jmenuje.', "I don't know:a|what:a|it:n|is called:v", 'is it called:v|calls:v'],
    ['Víš (ty), kolik je Anně let?', 'Do you know:a|how old:a|Anna:n|is:v', 'is Anna:v|has:v'],
    ['Zajímalo by mě, kde jsou moje klíče.', 'I wonder:a|where:a|my keys:n|are:v', 'are my keys:v|is:v'],
    ['Můžeš mi říct, kdy jsi (ty) přišel/přišla?', 'Can you tell me:a|when:a|you:n|arrived:v', 'did you arrive:v|did:v'],
    ['Víš (ty), kdo snědl můj dort?', 'Do you know:a|who:a|ate:v|my cake:n', 'did eat:v|eaten:v'],
    ['Nevím (já), kde (my) jsme.', "I don't know:a|where:a|we:n|are:v", 'are we:v|is:v'],
    ['Můžeš mi říct, jak se vyslovuje tohle slovo?', 'Can you tell me:a|how:a|this word:n|is pronounced:v', 'is this word pronounced:v|pronounces:v']
  ]), overeno: true },
  { id: 'wish', title: 'I wish / If only', group: 'dalsi', grade: 'SŠ', explain: "Přání o přítomnosti: I wish / If only + minulý čas (I wish I had a dog, I wish I were / was taller, I wish I could swim, I wish I didn't have to…). Lítost nad minulostí: I wish + had / hadn't + třetí tvar (I wish I hadn't said that). Když tě u druhých něco štve: I wish you would / wouldn't + sloveso.", example: 'I wish:a|I:n|could:v|fly.:v', levels: ['en37'], extra: enExtra(I_WISH, [
    ['Kéž bych (já) měl(a) psa.', 'I wish:a|I:n|had:v|a dog:n', 'have:v|would have:v'],
    ['Kéž bych (já) bydlel(a) blíž ke škole.', 'I wish:a|I:n|lived:v|closer to school:a', 'live:v|would live:v'],
    ['Kéž bych (já) uměl(a) plavat.', 'I wish:a|I:n|could:v|swim:v', 'can:v|swam:v'],
    ['Kéž by moje sestra nebyla tak líná.', "I wish:a|my sister:n|wasn't:v|so lazy:a", "isn't:v|won't be:v"],
    ['Kéž bych (já) zítra nemusel(a) do školy.', "I wish:a|I:n|didn't have to:v|go:v|to school tomorrow:a", "don't have to:v|wouldn't have to:v"],
    ['Kéž bych (já) znal(a) odpověď.', 'I wish:a|I:n|knew:v|the answer:n', 'know:v|knowed:v'],
    ['Kéž by nám učitel nedával tolik úkolů.', "I wish:a|the teacher:n|wouldn't:v|give:v|us:n|so much homework:n", "won't:v|gives:v"],
    ['Kéž bys (ty) konečně uklidil(a) svůj pokoj!', 'I wish:a|you:n|would:v|tidy:v|your room:n', 'will:v|to tidy:v'],
    ['Kéž by brácha přestal křičet!', 'I wish:a|my brother:n|would:v|stop:v|shouting:v', 'will:v|shouts:v'],
    ['Kéž by táta nekouřil.', "I wish:a|my dad:n|didn't:v|smoke:v", "doesn't:v|smoked:v"],
    ['Kéž bych (já) včera nešel/nešla spát tak pozdě.', "I wish:a|I:n|hadn't:v|gone:v|to bed so late last night:a", "didn't:v|went:v"],
    ['Kéž bych (já) tehdy nesnědl(a) celou pizzu.', "I wish:a|I:n|hadn't:v|eaten:v|the whole pizza:n", "didn't:v|ate:v"],
    ['Kéž bychom (my) tehdy vyhráli ten zápas.', 'I wish:a|we:n|had:v|won:v|the match:n', 'have:v|win:v'],
    ['Kéž bys (ty) mi to řekl(a) dřív.', 'I wish:a|you:n|had:v|told:v|me:n|earlier:a', 'would:v|tell:v'],
    ['Kéž bych se (já) včera nepohádal(a) s Annou.', "I wish:a|I:n|hadn't:v|argued:v|with Anna yesterday:a", "didn't:v|argue:v"],
    ['Kdybych tak (já) měl(a) víc kamarádů.', 'If only:a|I:n|had:v|more friends:n', 'have:v|would have:v'],
    ['Kdybych tak (já) byl(a) starší.', 'If only:a|I:n|were:v|older:a', 'am:v|would be:v'],
    ['Kdybych tak (já) tehdy nezmeškal(a) autobus.', "If only:a|I:n|hadn't:v|missed:v|the bus:n", "didn't:v|miss:v"],
    ['Kdyby tak Anna mohla přijít.', 'If only:a|Anna:n|could:v|come:v', 'can:v|came:v'],
    ['Kéž by moji rodiče nepracovali tak dlouho.', "I wish:a|my parents:n|didn't:v|work:v|such long hours:n", "don't:v|worked:v"]
  ]), overeno: true },
  { id: 'have-done', title: 'Nechat si něco udělat (have it done)', group: 'dalsi', grade: 'SŠ', explain: "Když něco nedělám sám, ale nechám to udělat: have / get + věc + třetí tvar (I have my hair cut, I had my bike repaired, I will have / am going to have it painted, You should get it fixed). Zápor a otázka jako u běžného slovesa have: I didn't have…, She doesn't have…, Where do you have your hair cut?, Have you had it repaired?", example: 'She:n|had:v|her bike:n|repaired.:v', levels: ['en38'], extra: enExtra(I_CAUS, [
    ['Každý měsíc se (já) nechávám ostříhat.', 'I:n|have:v|my hair:n|cut:v|every month:a', 'has:v|cutted:v'],
    ['Táta si každou sobotu nechává umýt auto.', 'My dad:n|has:v|the car:n|washed:v|every Saturday:a', 'have:v|wash:v'],
    ['Nechali jsme (my) si nainstalovat nová okna.', 'We:n|had:v|new windows:n|installed:v', 'install:v|has:v'],
    ['Anna si nechala propíchnout uši.', 'Anna:n|had:v|her ears:n|pierced:v', 'pierce:v|have:v'],
    ['Zítra si (já) nechám spravit kolo.', 'I:n|am going to:v|have:v|my bike:n|repaired:v|tomorrow:a', 'repair:v|had:v'],
    ['Příští týden si (oni) nechají opravit střechu.', 'They:n|will:v|have:v|the roof:n|repaired:v|next week:a', 'repair:v|has:v'],
    ['Kde se (ty) necháváš stříhat?', 'Where:a|do:v|you:n|have:v|your hair:n|cut:v', 'does:v|cutted:v', I_S_CAUSQ],
    ['Kde si Tom nechal vytisknout fotky?', 'Where:a|did:v|Tom:n|have:v|his photos:n|printed:v', 'had:v|print:v', I_CAUSQ],
    ['Nechal(a) sis (ty) už opravit počítač?', 'Have:v|you:n|had:v|your computer:n|repaired:v|yet:a', 'Did:v|repair:v', I_S_CAUSQ],
    ['Musíš (ty) si nechat zkrátit ty kalhoty.', 'You:n|need to:v|get:v|those trousers:n|shortened:v', 'shorten:v|got:v'],
    ['Ve škole jsme (my) se nechali vyfotit.', 'We:n|had:v|our photo:n|taken:v|at school:a', 'took:v|has:v'],
    ['Máma si nechala ušít nové šaty.', 'My mum:n|had:v|a new dress:n|made:v', 'make:v|has:v'],
    ['Babička si nechala zkontrolovat srdce.', 'My grandma:n|had:v|her heart:n|checked:v', 'check:v|have:v'],
    ['Nenechal(a) jsem (já) si opravit hodinky.', "I:n|didn't have:v|my watch:n|repaired:v", "didn't had:v|repair:v"],
    ['Moje sestra si nenechává dělat nehty.', "My sister:n|doesn't have:v|her nails:n|done:v", "doesn't has:v|do:v"],
    ['Nechal(a) jsem (já) si spravit brýle.', 'I:n|got:v|my glasses:n|fixed:v', 'fix:v|get:v'],
    ['Kdy si (vy) necháte vymalovat byt?', 'When:a|are:v|you:n|going to have:v|your flat:n|painted:v', 'is:v|paint:v', I_S_CAUSQ],
    ['Měl(a) by sis (ty) nechat zkontrolovat zuby.', 'You:n|should:v|have:v|your teeth:n|checked:v', 'check:v|had:v'],
    ['Moji rodiče si často nechávají dovézt jídlo.', 'My parents:n|often have:v|food:n|delivered:v', 'often has:v|deliver:v'],
    ['Tom si nechal obarvit vlasy na modro.', 'Tom:n|had:v|his hair:n|dyed:v|blue:a', 'dye:v|have:v']
  ]), overeno: true },
  { id: 'pp-cont', title: 'Předpřítomný průběhový čas', group: 'casy', grade: 'SŠ', explain: "Co už nějakou dobu trvá a pořád probíhá: have / has been + sloveso s -ing (I have been waiting, she has been reading). Jak dlouho: for + doba (for two hours), since + začátek (since Monday). Zápor haven't / hasn't been + -ing, otázka How long have / has + podmět + been + -ing?", example: 'She:n|has been:v|reading:v|for two hours.:a', levels: ['en34'], extra: enExtra(I_PERFCONT, [
    ['Už hodinu (já) dělám úkoly.', 'I:n|have been:v|doing:v|my homework:n|for an hour:a', 'am:v|since an hour:a'],
    ['Anna už dvacet minut telefonuje.', 'Anna:n|has been:v|talking:v|on the phone for twenty minutes:a', 'have been:v|on the phone since twenty minutes:a'],
    ['Kluci už od oběda hrají fotbal.', 'The boys:n|have been:v|playing:v|football:n|since lunch:a', 'has been:v|for lunch:a'],
    ['Už od rána (já) uklízím svůj pokoj.', 'I:n|have been:v|tidying:v|my room:n|since this morning:a', 'am:v|from this morning:a'],
    ['Jak dlouho už (ty) čekáš?', 'How long:a|have:v|you:n|been waiting:v', 'are:v|are waiting:v', I_PERFCONTQ],
    ['Jak dlouho už Tom chodí na karate?', 'How long:a|has:v|Tom:n|been doing:v|karate:n', 'does:v|have:v', I_PERFCONTQ],
    ['Jak dlouho už se (ty) učíš na kytaru?', 'How long:a|have:v|you:n|been learning:v|the guitar:n', 'do:v|are learning:v', I_PERFCONTQ],
    ['Jak dlouho už prší?', 'How long:a|has:v|it:n|been raining:v', 'is:v|have:v', I_PERFCONTQ],
    ['Máma už tři hodiny vaří.', 'My mum:n|has been:v|cooking:v|for three hours:a', 'is:v|since three hours:a'],
    ['Sněží už od včerejška.', 'It:n|has been:v|snowing:v|since yesterday:a', 'is:v|for yesterday:a'],
    ['Už půl hodiny (my) stojíme ve frontě.', 'We:n|have been:v|standing:v|in the queue for half an hour:a', 'are:v|in the queue since half an hour:a'],
    ['Už dva roky (oni) šetří peníze.', 'They:n|have been:v|saving money:v|for two years:a', 'has been:v|since two years:a'],
    ['Už od září (já) chodím na plavání.', 'I:n|have been:v|going:v|to swimming lessons:a|since September:a', 'am:v|for September:a'],
    ['Pes už celé odpoledne štěká.', 'The dog:n|has been:v|barking:v|all afternoon:a', 'have been:v|is:v'],
    ['Už týden (já) nespím dobře.', "I:n|haven't been:v|sleeping:v|well:a|for a week:a", "don't:v|since a week:a"],
    ['Tom už hodinu sedí u počítače.', 'Tom:n|has been:v|sitting:v|at the computer for an hour:a', 'is:v|at the computer since an hour:a'],
    ['Už od pondělí (my) zkoušíme divadelní hru.', 'We:n|have been:v|rehearsing:v|the play:n|since Monday:a', 'are:v|for Monday:a'],
    ['Už deset minut (ty) hledáš klíče.', 'You:n|have been:v|looking for:v|your keys:n|for ten minutes:a', 'are:v|since ten minutes:a'],
    ['Moji rodiče už od rána malují obývák.', 'My parents:n|have been:v|painting:v|the living room:n|since this morning:a', 'has been:v|from this morning:a'],
    ['Už od letních prázdnin (já) čtu tuhle knihu.', 'I:n|have been:v|reading:v|this book:n|since the summer holidays:a', 'am:v|for the summer holidays:a']
  ]), overeno: true },
  { id: 'future-cont-perf', title: 'Budoucí průběhový a předbudoucí čas', group: 'casy', grade: 'SŠ', explain: "Co bude v určitou chvíli zrovna probíhat: will be / won't be + -ing (This time tomorrow, I will be flying). Co už bude hotové do určité doby: will have / won't have + třetí tvar (By Friday, I will have finished; „do pátku“ = by Friday, ne until). Otázka: Will you be using…? / Will you have finished…? Po when (až) a by the time (než) je přítomný čas.", example: 'This time tomorrow,:a|I:n|will be:v|swimming.:v', levels: [], extra: enExtra(I_S_FUTCONT, [
    ['Zítra v tuto dobu (já) poletím do Londýna.', 'This time tomorrow,:a|I:n|will be:v|flying:v|to London:a', 'will:v|fly:v'],
    ['Zítra v osm budu (já) zrovna psát test z matematiky.', 'At eight tomorrow,:a|I:n|will be:v|taking:v|a maths test:n', 'will:v|took:v'],
    ['Příští týden v tuhle dobu budeme (my) ležet na pláži.', 'This time next week,:a|we:n|will be:v|lying:v|on the beach:a', 'will:v|laying:v'],
    ['V sobotu ráno bude Tom zrovna hrát fotbal.', 'On Saturday morning,:a|Tom:n|will be:v|playing:v|football:n', 'will:v|plays:v'],
    ['Až přijdeš (ty), budu (já) zrovna vařit večeři.', 'When you arrive,:a|I:n|will be:v|cooking:v|dinner:n', 'When you will arrive,:a|cook:v'],
    ['Dnes v devět večer bude (ona) už spát.', 'At nine tonight,:a|she:n|will be:v|sleeping:v', 'will:v|sleeps:v'],
    ['Zítra v tuto dobu nebudeme (my) sedět ve škole.', "This time tomorrow,:a|we:n|won't be:v|sitting:v|in class:a", 'will not:v|sit:v'],
    ['Ve čtyři nebude máma zrovna řídit.', "At four o'clock,:a|my mum:n|won't be:v|driving:v", "won't:v|drives:v"],
    ['Zítra touhle dobou budeme (my) zrovna jet na hory.', 'This time tomorrow,:a|we:n|will be:v|travelling:v|to the mountains:a', 'will:v|travelled:v'],
    ['Až skončí hodina, budu (já) na tebe čekat před školou.', 'When the lesson ends,:a|I:n|will be:v|waiting:v|for you outside the school:a', 'When the lesson will end,:a|wait:v'],
    ['V pondělí v tuhle dobu bude (on) sedět v letadle.', 'This time on Monday,:a|he:n|will be:v|sitting:v|on the plane:a', 'will:v|sits:v'],
    ['Až (ty) zavoláš, budou (oni) zrovna obědvat.', 'When you call,:a|they:n|will be:v|having:v|lunch:n', 'When you will call,:a|have:v'],
    ['Budeš (ty) zítra večer používat svůj notebook?', 'Will:v|you:n|be using:v|your laptop:n|tomorrow evening:a', 'Are:v|using:v', I_S_FUTQ],
    ['Co budeš (ty) dělat zítra v tuhle dobu?', 'What:a|will:v|you:n|be doing:v|this time tomorrow:a', 'are:v|doing:v', I_S_FUTQ],
    ['Bude Anna zítra v osm zrovna trénovat?', 'Will:v|Anna:n|be training:v|at eight tomorrow:a', 'Is:v|training:v', I_S_FUTQ],
    ['Do pátku už budu (já) mít ten projekt hotový.', 'By Friday,:a|I:n|will have:v|finished:v|the project:n', 'Until Friday,:a|finish:v', I_S_FUTPERF],
    ['Než se (ty) vrátíš, budu (já) mít uklizený pokoj.', 'By the time you get back,:a|I:n|will have:v|tidied:v|my room:n', 'By the time you will get back,:a|tidy:v', I_S_FUTPERF],
    ['Do konce roku bude mít Tom přečtených dvacet knih.', 'By the end of the year,:a|Tom:n|will have:v|read:v|twenty books:n', 'Until the end of the year,:a|readed:v', I_S_FUTPERF],
    ['V sedm už budeme (my) mít po večeři.', 'By seven,:a|we:n|will have:v|had:v|dinner:n', 'Until seven,:a|have:v', I_S_FUTPERF],
    ['Než tam (my) dorazíme, film už začne.', 'By the time we get there,:a|the film:n|will have:v|started:v', 'By the time we will get there,:a|start:v', I_S_FUTPERF],
    ['Do června už se (ona) naučí řídit.', 'By June,:a|she:n|will have:v|learnt:v|to drive:v', 'Until June,:a|learn:v', I_S_FUTPERF],
    ['Do příštího léta budou mít (oni) postavený nový dům.', 'By next summer,:a|they:n|will have:v|built:v|their new house:n', 'Until next summer,:a|builded:v', I_S_FUTPERF],
    ['Do pondělí ještě nebudu (já) mít tu knihu dočtenou.', "By Monday,:a|I:n|won't have:v|finished:v|the book:n", "won't:v|finish:v", I_S_FUTPERF],
    ['Než se máma vrátí, ještě nebudeme (my) mít hotové úkoly.', "By the time Mum gets back,:a|we:n|won't have:v|finished:v|our homework:n", 'By the time Mum will get back,:a|finish:v', I_S_FUTPERF],
    ['Budeš (ty) mít do večera hotový úkol?', 'Will:v|you:n|have finished:v|your homework:n|by this evening:a', 'Have:v|until this evening:a', I_S_FUTQ],
    ['Bude mít Tom do devíti sbalenou tašku?', 'Will:v|Tom:n|have packed:v|his bag:n|by nine:a', 'Has:v|until nine:a', I_S_FUTQ],
    ['Do příštího roku budu (já) mít našetřeno na kolo.', 'By next year,:a|I:n|will have:v|saved:v|enough for a bike:a', 'Until next year,:a|save:v', I_S_FUTPERF],
    ['Do pěti už (on) odejde.', 'By five,:a|he:n|will have:v|left:v', 'Until five,:a|leaved:v', I_S_FUTPERF],
    ['Než přijdou hosté, budeme (my) mít uklizený celý byt.', 'By the time the guests arrive,:a|we:n|will have:v|cleaned:v|the whole flat:n', 'By the time the guests will arrive,:a|clean:v', I_S_FUTPERF],
    ['Do konce prázdnin už (ty) zapomeneš všechna slovíčka.', 'By the end of the holidays,:a|you:n|will have:v|forgotten:v|all the words:n', 'Until the end of the holidays,:a|forgot:v', I_S_FUTPERF]
  ]), overeno: true },
  { id: 'participle', title: 'Příčestné vazby (Having finished…)', group: 'dalsi', grade: 'SŠ', explain: 'Příčestná vazba zkrátí vedlejší větu: -ing pro děj ve stejnou dobu (Walking home, I saw… = když jsem šel domů; i s while / after: While waiting…, After getting home…), Having + třetí tvar pro děj, který proběhl dřív (Having finished my homework, I…), zápor s not / never na začátku (Not knowing the way…). Třetí tvar má trpný význam (Written in simple English, … = napsaná) a za podstatným jménem vazba nahrazuje vztažnou větu (the girl sitting next to me, the letter sent last week).', example: 'Walking home,:a|I:n|saw:v|a fox.:n', levels: ['en44'], extra: enExtra(I_PART, [
    ['Poté, co jsem (já) dodělal(a) úkol, šel/šla jsem ven.', 'Having finished my homework,:a|I:n|went:v|out:a', 'Finished my homework,:a|go:v'],
    ['Protože se (on) cítil unavený, šel brzy spát.', 'Feeling tired,:a|he:n|went:v|to bed early:a', 'Felt tired,:a|goes:v'],
    ['Když (ona) otevřela dveře, uviděla psa.', 'Opening the door,:a|she:n|saw:v|a dog:n', 'Opened the door,:a|sees:v'],
    ['Cestou do školy jsme (my) našli peněženku.', 'Walking to school,:a|we:n|found:v|a wallet:n', 'Walked to school,:a|find:v'],
    ['Poté, co (on) snědl večeři, umyl nádobí.', 'Having eaten dinner,:a|he:n|washed:v|the dishes:n', 'Having ate dinner,:a|wash:v'],
    ['Poté, co (ona) prohrála zápas, plakala.', 'Having lost the match,:a|she:n|cried:v', 'Having lose the match,:a|cries:v'],
    ['Protože jsem (já) neznal(a) cestu, zeptal(a) jsem se policisty.', 'Not knowing the way,:a|I:n|asked:v|a police officer:n', 'Not knew the way,:a|ask:v'],
    ['Ten obraz, namalovaný před sto lety, je velmi cenný.', 'The painting,:n|painted a hundred years ago,:a|is:v|very valuable:a', 'painting a hundred years ago,:a|are:v', I_PARTN],
    ['Protože je ta kniha napsaná jednoduchou angličtinou, snadno se čte.', 'Written in simple English,:a|the book:n|is:v|easy to read:a', 'Writing in simple English,:a|are:v'],
    ['Vyděšený bouřkou se pes schoval pod postel.', 'Frightened by the storm,:a|the dog:n|hid:v|under the bed:a', 'Frightening by the storm,:a|hides:v'],
    ['Dívka sedící vedle mě je moje nejlepší kamarádka.', 'The girl:n|sitting next to me:a|is:v|my best friend:n', 'sits next to me:a|are:v', I_PARTN],
    ['Kluk hrající na kytaru je Annin bratr.', "The boy:n|playing the guitar:a|is:v|Anna's brother:n", 'plays the guitar:a|are:v', I_PARTN],
    ['Auta zaparkovaná před školou patří učitelům.', 'The cars:n|parked outside the school:a|belong:v|to the teachers:a', 'parking outside the school:a|belongs:v', I_PARTN],
    ['Většina věcí prodávaných v tom obchodě je vyrobená v Číně.', 'Most of the things:n|sold in that shop:a|are:v|made in China:a', 'selling in that shop:a|is:v', I_PARTN],
    ['Lidé žijící ve městech často nemají dost pohybu.', "People:n|living in cities:a|often don't get:v|enough exercise:n", "lived in cities:a|often doesn't get:v", I_PARTN],
    ['Dopis poslaný minulý týden ještě nedorazil.', "The letter:n|sent last week:a|hasn't arrived:v|yet:a", "sending last week:a|haven't arrived:v", I_PARTN],
    ['Protože jsem (já) nikdy předtím nebyl(a) v Londýně, nevěděl(a) jsem, kam jít.', "Never having been to London before,:a|I:n|didn't know:v|where to go:a", "Never been to London before,:a|don't know:v"],
    ['Poté, co si (oni) koupili lístky, šli do kina.', 'Having bought the tickets,:a|they:n|went:v|into the cinema:a', 'Having buyed the tickets,:a|go:v'],
    ['Při čekání na autobus jsem (já) četl(a) knihu.', 'While waiting for the bus,:a|I:n|read:v|a book:n', 'While waited for the bus,:a|reads:v'],
    ['Po příchodu domů si (on) pustil televizi.', 'After getting home,:a|he:n|turned on:v|the TV:n', 'After got home,:a|turns on:v']
  ]), overeno: true }
];

const SECTION_INTROS: Record<
  CefrLevel,
  { title: string; paragraphs: string[]; example: { cz: string; chunks: IntroChunk[] }; tips: string[] }
> = {
  A1: {
    title: 'Pevné pořadí: podmět – sloveso – zbytek věty',
    paragraphs: [
      'Angličtina skoro nemá pády ani koncovky, a proto o významu rozhoduje pořadí slov. V oznamovací větě stojí na začátku podmět (kdo něco dělá), hned za ním sloveso a za slovesem zbytek: předmět, místo, čas.',
      'V češtině můžeš říct „Kávu piju ráno“ i „Ráno piju kávu“. Anglicky je správně „I drink coffee in the morning“ – předmět jde hned za sloveso a nedá se dát dopředu.',
      'Podmět musí být vždycky. Česky stačí „Piju čaj“, anglicky musíš říct, kdo pije: „I drink tea“. Proto v zadání uvidíš doplněk v závorce, třeba „(já)“ nebo „(my)“.',
      'U he / she / it (a u jednoho člověka nebo věci, např. My mum, Tom) dostane sloveso v přítomném čase koncovku -s: I drink, ale she drinks. Je to nejčastější chyba začátečníků – chytáky v bance na ni rády útočí.',
      'Otázky a zápory v přítomném čase potřebují pomocné sloveso do / does: Do you like tea?, She doesn’t eat meat. Naučíš se je v 6. a 7. úrovni.'
    ],
    example: {
      cz: 'Moje sestra má malý byt.',
      chunks: [
        { text: 'My sister', pos: 'noun', slot: '1. Podmět' },
        { text: 'has', pos: 'verb', slot: '2. Sloveso' },
        { text: 'a small', pos: 'adj_prep', slot: '3. Jaký?' },
        { text: 'flat', pos: 'noun', slot: '4. Co?' }
      ]
    },
    tips: [
      'Nejdřív najdi modrou kartičku s podmětem a hned za ni dej červené sloveso.',
      'Přídavné jméno stojí před podstatným jménem a nemění se: a red bag, red bags.',
      'Člen a / an patří k jednomu počitatelnému předmětu (a book, an apple), the k něčemu konkrétnímu (the book = ta kniha).'
    ]
  },
  A2: {
    title: 'Časy a pomocná slovesa',
    paragraphs: [
      'Pořadí podmět – sloveso – zbytek platí dál. Novinkou jsou časy: anglický čas často tvoří pomocné sloveso, které stojí hned za podmětem, a za ním hlavní sloveso.',
      'Právě teď: am / is / are + -ing (I am reading). Minulost: tvar s -ed nebo nepravidelný tvar (worked, went). Otázka a zápor v minulosti: did / didn’t + základní tvar (Did you see…?, I didn’t go). Budoucnost: will nebo be going to + základní tvar.',
      'Když věta začíná časem (Yesterday, Last week), podmět zůstává před slovesem: „Yesterday I went…“. Pokud znáš němčinu, pozor – inverze jako „Gestern ging ich“ v angličtině není.',
      'Místo stojí před časem: „I met Tom in the park yesterday“. Časový údaj na konci věty je v angličtině nejpřirozenější, na začátku je důraznější.',
      'Na konci sekce přijdou srovnávání (bigger, more expensive), způsobová slovesa (must, should, have to) a předpřítomný čas (I have never been…).'
    ],
    example: {
      cz: 'Včera jsem (já) šel/šla do kina.',
      chunks: [
        { text: 'Yesterday', pos: 'adj_prep', slot: '1. Kdy?' },
        { text: 'I', pos: 'noun', slot: '2. Podmět' },
        { text: 'went', pos: 'verb', slot: '3. Sloveso' },
        { text: 'to the cinema', pos: 'adj_prep', slot: '4. Kam?' }
      ]
    },
    tips: [
      'Po did, will, can, should a must je vždy základní tvar slovesa – žádné -s ani -ed.',
      'Chytáky jsou často vymyšlené tvary jako „buyed“ nebo „goed“. Nepravidelná slovesa se musí naučit zpaměti (buy – bought, go – went).',
      'Úroveň ti řekne, kam patří čas: v minulém čase začíná věta časem, u will a going to je čas na konci.'
    ]
  },
  B1: {
    title: 'Delší věty: podmínky, vztažné věty a trpný rod',
    paragraphs: [
      'Na B1 už spojuješ víc myšlenek do jedné věty. Přidáváš podmínku (If it rains, …), časovou větu (when the phone rang, while I was reading) nebo vztažnou větu, která upřesní jméno (the man who lives next door).',
      'Každá část věty si drží svoje pořadí podmět – sloveso. Celé vedlejší věty jsou v aplikaci často na jedné žluté kartičce, abys viděl(a), kam v hlavní větě patří.',
      'Po if a when v budoucnosti se používá přítomný čas: If it rains, we will stay at home. „If it will rain“ je chyba, kterou chytáky rády nabízejí.',
      'Trpný rod (is made, was built) staví na začátek věc, o které se mluví. Česky často říkáme „se“: „Rýže se pěstuje v Asii“ = „Rice is grown in Asia“.',
      'Dále přijdou -ing / to po slovesech (enjoy reading × want to read), used to (dřív), frázová slovesa (turn it off) a nepřímé otázky (Do you know where she lives?).'
    ],
    example: {
      cz: 'Muž, který bydlí vedle, je lékař.',
      chunks: [
        { text: 'The man', pos: 'noun', slot: '1. Kdo?' },
        { text: 'who lives next door', pos: 'adj_prep', slot: '2. Který?' },
        { text: 'is', pos: 'verb', slot: '3. Sloveso' },
        { text: 'a doctor', pos: 'noun', slot: '4. Co?' }
      ]
    },
    tips: [
      'Who je pro lidi, which pro věci a zvířata, that pro obojí.',
      'Zájmeno u frázového slovesa jde doprostřed: pick it up, turn it off.',
      'V nepřímé otázce se nepřehazuje a není v ní do / does: Can you tell me where the station is?'
    ]
  },
  B2: {
    title: 'Volba času nese význam',
    paragraphs: [
      'Na B2 je pořadí slov pořád stejné, ale význam čím dál víc nese tvar slovesa. Minulý čas po if neznamená minulost, ale „kdyby“: If I had more time, I would travel more.',
      'Třetí kondicionál mluví o minulosti, kterou už nejde změnit: If I had known, I would have come. Předminulý čas (had + příčestí) říká „ještě dřív“: When I arrived, the train had left.',
      'V nepřímé řeči se čas posouvá o krok zpět: „I am tired“ → She said that she was tired. Tell potřebuje osobu (told me), say ne.',
      'Dedukce: must = určitě, can’t = určitě ne, might = možná; o minulosti must have been. Přání: I wish I had…, I wish I hadn’t said that.',
      'Na konci přijdou have something done (nechat si něco udělat), tázací dovětky (aren’t you?) a spojky although, despite a however.'
    ],
    example: {
      cz: 'Kdybych (já) byl(a) tebou, vzal(a) bych tu práci.',
      chunks: [
        { text: 'If I were you', pos: 'adj_prep', slot: '1. If …' },
        { text: 'I', pos: 'noun', slot: '2. Podmět' },
        { text: 'would', pos: 'verb', slot: '3. would' },
        { text: 'take', pos: 'verb', slot: '4. Sloveso' },
        { text: 'the job', pos: 'noun', slot: '5. Co?' }
      ]
    },
    tips: [
      'Would nikdy do části s if: If I had (ne „If I would have“).',
      'For + doba, since + začátek: for two hours, since September. Česky „čekám dvě hodiny“, anglicky „I have been waiting for two hours“.',
      'Chytáky na B2 bývají správná slova ve špatném čase – hlídej si tvar slovesa.'
    ]
  },
  C1: {
    title: 'Pořadí slov jako nástroj důrazu',
    paragraphs: [
      'Na C1 už znáš všechny časy. Nové je, že pořadí slov měníš kvůli důrazu a stylu – hlavně v psané a formální angličtině.',
      'Smíšené kondicionály kombinují minulost a přítomnost: If I had studied medicine, I would be a doctor now.',
      'Inverze: po Never, Rarely, Not only, Hardly nebo Only when jde pomocné sloveso před podmět – Never have I seen… Had I known… = If I had known…',
      'Vytýkací věty (What I need is…, It was Tom who…), příčestné vazby (Having finished…, Walking home…) a neosobní referování (He is said to be…) zní přirozeně v novinách i v práci.'
    ],
    example: {
      cz: 'Nikdy jsem (já) neviděl(a) takový nepořádek.',
      chunks: [
        { text: 'Never', pos: 'adj_prep', slot: '1. Úvodní výraz' },
        { text: 'have', pos: 'verb', slot: '2. Pomocné sloveso' },
        { text: 'I', pos: 'noun', slot: '3. Podmět' },
        { text: 'seen', pos: 'verb', slot: '4. Sloveso' },
        { text: 'such a mess', pos: 'noun', slot: '5. Zbytek' }
      ]
    },
    tips: [
      'Po inverzi následuje základní tvar slovesa, pokud je pomocné sloveso did: Not only did she win (ne „won“).',
      'Chytáky jsou často téměř správné tvary: If I have studied, to leaving, being worth – hlídej, co po čem následuje.',
      'Slovíčka C1 jsou často formální (mitigate, albeit, notwithstanding). V Trezoru u nich najdeš příkladovou větu.'
    ]
  }
};

const STORY_INTRO_NOTE: Record<string, string> = {
  es1: 'Příběhová úroveň: věty na sebe navazují a vyprávějí bajku Želva a zajíc (volně podle Ezopa). Gramatika zůstává A1 – podmět, sloveso (u he / she / it s -s), zbytek.',
  es2: 'Příběhová úroveň: věty vyprávějí bajku Chlapec, který volal vlk (volně podle Ezopa). Procvičuješ minulý čas z A2 – i když věta začíná časem, podmět zůstává před slovesem.',
  es3: 'Příběhová úroveň: věty vyprávějí anglickou lidovou pohádku Tři prasátka. Najdeš v ní trpný rod, minulý průběhový čas a vztažné věty z B1.',
  es4: 'Příběhová úroveň: věty vyprávějí pohádku Šťastný princ (volně podle Oscara Wilda). Používá kondicionály, předminulý čas a nepřímou řeč z B2.'
};

const LEVEL_INTROS: Record<string, string[]> = {
  en41: ['Začíná sekce C1: smíšené kondicionály. Minulá příčina a dnešní následek (If I had studied…, I would be… now), nebo trvalý stav a minulý následek (If I were…, I would have…).'],
  en42: ['Inverze pro důraz: Never have I seen…, Not only did she…, Hardly had we arrived… Pomocné sloveso jde před podmět jako v otázce.', 'Had I known = If I had known (podmínka bez if).'],
  en43: ['Vytýkací věty: What I need is more time. It was Tom who broke the window. Důraz je na tom, co stojí za is / was.'],
  en44: ['Příčestné vazby: Walking home, I met… / Having finished the report, she went home. Zkracují vedlejší věty a zní spisovněji.'],
  en45: ['Neosobní referování: He is said to be… / She is believed to have left. Pro minulost to have + příčestí.', 'Za touto úrovní pokračují nekonečné úrovně C1 s generovanými větami.'],
  en1: ['První kroky se slovesem be: I am, you are, he / she / it is, we / they are.', 'Česky „je“ může chybět („Venku krásně“), anglicky ho vždy potřebuješ: „It is a beautiful day“.'],
  en2: ['Jídlo a pití. Přítomný prostý čas: I drink, we eat, they cook – sloveso má základní tvar.', 'Přídavné jméno (hot, fresh, Italian) stojí před podstatným jménem.'],
  en3: ['Třetí osoba: he, she, it nebo jeden člověk (My mum, Tom). Sloveso dostane -s: drinks, plays, works.', 'Po sykavce -es (watches), po souhlásce + y → -ies (studies).'],
  en4: ['Rodina a bydlení. Přivlastňovací zájmena my, your, his, her, our, their stojí před podstatným jménem a s ním tvoří jeden celek – jednu kartičku.', 'Have = mít, ale he / she / it has.'],
  en5: ['Nákupy, barvy a ceny. Přídavné jméno je vždy před podstatným jménem a nemá koncovky: a new jacket, new jackets.', 'Cost / costs = stát (o ceně): The bread costs two pounds.'],
  en6: ["Zápor: don't (do not) a doesn't (does not) před základním tvarem slovesa.", "Po doesn't sloveso ztrácí -s: She doesn't eat meat (ne „doesn't eats“)."],
  en7: ['Otázky: Do / Does na začátek, za něj podmět a základní tvar slovesa.', 'Tázací slova (What, Where, When) stojí úplně na začátku, pak teprve do / does.'],
  en8: ['There is (jedna věc) / There are (víc věcí) = někde něco je.', 'Česky začínáš místem („V parku jsou…“), anglicky začínáš There a místo dáš na konec.'],
  en9: ['Jak často: always, usually, often, sometimes, never.', 'Stojí mezi podmětem a slovesem: I always drink… Never je sám záporem – žádné „I don’t never“.'],
  en10: ['Can = umím / můžu. Za ním je základní tvar slovesa bez „to“ a bez -s: She can swim.', "Zápor can't, otázka Can you…? Je to poslední klasická úroveň A1 – za ní tě čeká příběh Želva a zajíc."],
  en11: ['Začíná sekce A2: přítomný průběhový čas. am / is / are + sloveso s -ing = co se děje právě teď.', 'Srovnej: I read books (čtu obecně) × I am reading a book (čtu teď).'],
  en12: ['Minulý čas pravidelných sloves: -ed (worked, visited, played; study → studied).', 'Věta začíná časem (Yesterday, Last week), ale podmět zůstává před slovesem. „Two days ago“ = před dvěma dny (ago jde za časový údaj).'],
  en13: ['Nepravidelná slovesa: go – went, buy – bought, see – saw, eat – ate, meet – met, come – came…', 'Chytáky obsahují vymyšlené tvary (buyed, goed) – pozor na ně.'],
  en14: ['Minulý čas slovesa be: I / he / she / it was, you / we / they were.', 'Zápor wasn’t / weren’t, otázka Were you…?'],
  en15: ["Otázky a zápory v minulosti: Did… ? a didn't. Minulost nese did, takže sloveso je v základním tvaru.", 'Did you see? (ne „Did you saw?“), I didn’t go (ne „didn’t went“).'],
  en16: ['Plány: be going to + sloveso (I am going to cook).', 'Časový údaj (tomorrow, next week, tonight) dej na konec věty.'],
  en17: ["Budoucnost s will: rozhodnutí, sliby a předpovědi. Will / won't + základní tvar pro všechny osoby.", 'Will you help me? = Pomůžeš mi?'],
  en18: ['Srovnávání: tall – taller – the tallest, expensive – more expensive – the most expensive.', 'Nepravidelné: good – better – the best, bad – worse – the worst. Než = than.'],
  en19: ['Povinnost a rada: must / have to (musím), should (měl bych).', "Pozor na rozdíl: mustn't = nesmíš, don't have to = nemusíš."],
  en21: ['Začíná sekce B1: minulý průběhový čas. was / were + -ing = co právě probíhalo, když se stalo něco jiného.', 'Delší vedlejší věty (when the phone rang) jsou na jedné žluté kartičce.'],
  en22: ['První kondicionál: reálná podmínka. If + přítomný čas, will + sloveso.', 'Pozor na chyták „If it will rain“ – po if will nepatří.'],
  en23: ['Předpřítomný, nebo minulý čas? Když řekneš kdy (yesterday, in 2015), použij minulý čas. Bez času nebo s since / for / yet předpřítomný.'],
  en24: ['Po enjoy, finish, stop, mind, avoid → -ing. Po want, decide, hope, need → to + sloveso.', 'Stopped smoking = přestal kouřit, stopped to smoke = zastavil se, aby si zapálil.'],
  en25: ['Vztažné věty: who (lidé), which (věci), that (obojí), where (místo).', 'Celá vztažná věta je jedna kartička – stojí hned za jménem, které upřesňuje.'],
  en26: ['Trpný rod v přítomnosti: is / are + příčestí. Česky často „se“: Anglicky se mluví… = English is spoken…'],
  en27: ['Trpný rod v minulosti: was / were + příčestí (was built, were broken). Kdo to udělal: by Picasso.'],
  en28: ['Used to = dřív, ale už ne. I used to play the piano.', "Zápor didn't use to, otázka Did you use to…? (po did bez -d)."],
  en29: ['Frázová slovesa: turn off, pick up, put on, give up, look after.', 'Je-li předmět zájmeno, jde doprostřed: turn it off, ne „turn off it“.'],
  en30: ['Nepřímé otázky: Can you tell me where the station is? Pořadí se nepřehazuje a do / does se nepoužívá.', 'Poslední klasická úroveň B1 – za ní je příběh Tři prasátka.'],
  en31: ['Začíná sekce B2: druhý kondicionál. If + minulý čas, would + sloveso = nereálná situace teď.', 'If I were you = kdybych byl(a) tebou (were i pro I).'],
  en32: ['Třetí kondicionál: If + had + příčestí, would have + příčestí. Minulost, kterou už nejde změnit.'],
  en33: ['Nepřímá řeč: čas se posouvá o krok zpět (is → was, will → would, can → could, saw → had seen).', 'Tell somebody, ale say something. Příkaz: told him to wait.'],
  en34: ['Předpřítomný průběhový čas: have / has been + -ing. Jak dlouho už něco trvá.', 'For + doba (for two hours), since + začátek (since September). „Since two hours“ je chyba.'],
  en35: ['Předminulý čas: had + příčestí. Co se stalo ještě dřív než jiný minulý děj.'],
  en36: ["Dedukce: must (určitě), can't (určitě ne), might / may (možná). O minulosti must have been, might have lost.", "Mustn't znamená zákaz, ne „určitě ne“."],
  en37: ['I wish / If only: přání o přítomnosti (I wish I had…) a lítost nad minulostí (I wish I hadn’t said that).'],
  en38: ['Have something done = nechat si něco udělat: I had my hair cut. V hovoru často get: get your phone fixed.'],
  en39: ["Tázací dovětky: kladná věta → záporný dovětek (You are tired, aren't you?), záporná → kladný (She doesn't smoke, does she?)."],
  en40: ['Spojky: although + věta, despite + podstatné jméno / -ing, however na začátku nové věty, because of + podstatné jméno.', 'Poslední klasická úroveň B2 – za ní je příběh Šťastný princ a nekonečný trénink.'],
  'es1-1': ['Bajka o rychlém zajíci a pomalé želvě. Všechny věty jsou v přítomném čase: The hare runs, the tortoise walks.'],
  'es1-2': ['Závod pokračuje. Zajíc usne pod stromem… Všimni si záporu doesn’t sleep.'],
  'es2-1': ['Pasáček se na kopci nudí a vymyslí hloupý žert. Minulý čas: lived, watched, shouted, ran.'],
  'es2-2': ['Minule pasáček dvakrát oklamal vesničany. Teď přichází skutečný vlk.'],
  'es3-1': ['Tři prasátka staví domy ze slámy, klacků a cihel. Trpný rod (was built) a minulý průběhový čas (was working).'],
  'es3-2': ['Minule vlk sfoukl slaměný dům. Teď přijde na řadu dřevěný a cihlový.'],
  'es4-1': ['Socha prince stojí nad městem a vlaštovka se u ní zastaví na noc. Předminulý čas (had flown) a nepřímá řeč.'],
  'es4-2': ['Minule princ uviděl bídu svého města. Teď vlaštovka rozdává jeho zlato. Kondicionály a přání (wished she were…).'],
  en20: ['Předpřítomný čas: have / has + příčestí (been, seen, finished). Zkušenost (I have never been…) nebo čerstvá událost (We have just arrived).', 'Deset let = for ten years, od roku 2020 = since 2020. Poslední klasická úroveň A2 – za ní je příběh Chlapec, který volal vlk.']
};
