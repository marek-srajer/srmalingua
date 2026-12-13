// ============================================================================
// KURZ: ŠPANĚLŠTINA (es) – veškerý jazykový obsah kurzu
// Vkládá se za jádro aplikace (app/*.tsx) do stejného rozsahu jako kurzy/de.tsx
// a definuje stejná jména (viz hlavička kurzy/de.tsx). Pole „de“ v datech znamená
// „cizí jazyk“ – tady španělštinu (evropská, es-ES).
// STAV: v přípravě – kurz vidí jen Admin (PREVIEW_COURSES v app/06-zaklad.tsx).
// Hotovo: sekce A1–C1 (50 úrovní + 10 dílů příběhu Don Quijote), nekonečné úrovně, slovíčka A1–C1.
// Zdroje pro kontrolu: zdroje/spanelstina (FreeDict es–cs, Hunspell es_ES, Fundéu).
// ============================================================================

const COURSE_TEXT = {
  v2Badge: 'CHYBA V POŘADÍ SLOV',
  demoError:
    'Chyba ve slovosledu: ve španělštině stojí přídavné jméno většinou za podstatným jménem (un café caliente) a zápor „no“ vždy těsně před slovesem.',
  extraWord: 'Pořadí máš správně, ale ve větě ti přebývá slovo navíc, které tam nepatří.',
  correct: '¡Muy bien! Naprosto správná španělská věta.',
  vaultLegend:
    'Barvy kartiček ukazují druh slova: modrá = podstatná jména a zájmena, červená = slovesa, žlutá = přídavná jména, předložky a příslovce. U podstatných jmen je člen el (mužský rod) nebo la (ženský rod).',
  patternsSubtitle:
    'Žádné složité tabulky. Španělská věta je české hodně podobná: podmět se často vynechává, sloveso nese osobu v koncovce a přídavné jméno jde za podstatné jméno.'
};

// ============================================================================
// SEKCE A PRŮVODCE SKLADBOU (A1–C1)
// ============================================================================
const SECTIONS_DATA: Section[] = [
  {
    id: 'sec-1',
    order: 1,
    level: 'A1',
    title: 'Sekce 1 (A1): Sloveso nese osobu, přídavné jméno jde za',
    subtitle: 'Podmět často vynecháš, zápor „no“ stojí před slovesem',
    color: 'emerald',
    guidebook: {
      title: 'Průvodce skladbou (A1): Sloveso – předmět – jaký?',
      ruleSummary:
        'Španělská věta je české podobná: z koncovky slovesa poznáš, kdo něco dělá, takže podmět (yo, tú…) se většinou vynechá – „Bebo té“ = „Piju čaj“. Velký rozdíl je u přídavných jmen: stojí za podstatným jménem a mění se podle rodu a čísla – „un café caliente“, „una sopa caliente“, „dos cafés calientes“.',
      formulaBlocks: [
        { label: '1. Podmět (Kdo?) – často chybí', example: 'Mi hermana / –', pos: 'noun' },
        { label: '2. Sloveso (Co dělá?)', example: 'bebo / bebe', pos: 'verb' },
        { label: '3. Předmět (Co?)', example: 'café', pos: 'noun' },
        { label: '4. Jaký? Kde?', example: 'caliente / en casa', pos: 'adj_prep' }
      ],
      tips: [
        'Červená kartička (sloveso) svou koncovkou říká osobu: bebo = já, bebes = ty, bebe = on / ona.',
        'Přídavné jméno (žlutá kartička) dej za podstatné jméno: una camisa roja.',
        'Zápor je jednoduchý: „no“ těsně před sloveso – No bebo café.'
      ],
      examples: [
        {
          cz: 'Piju horký čaj.',
          de: [
            { text: 'Bebo', pos: 'verb' },
            { text: 'té', pos: 'noun' },
            { text: 'caliente', pos: 'adj_prep' }
          ]
        },
        {
          cz: 'Moje sestra kupuje bílou košili.',
          de: [
            { text: 'Mi hermana', pos: 'noun' },
            { text: 'compra', pos: 'verb' },
            { text: 'una camisa', pos: 'noun' },
            { text: 'blanca', pos: 'adj_prep' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-2',
    order: 2,
    level: 'A2',
    title: 'Sekce 2 (A2): Časy – včera, dnes, dřív a zítra',
    subtitle: 'Minulý čas, he comido, estar + -ando a budoucnost',
    color: 'blue',
    guidebook: {
      title: 'Průvodce skladbou (A2): Čas poznáš podle koncovky',
      ruleSummary:
        'Pořadí slov zůstává jako v A1, novinkou jsou časy. Španělština má dva hlavní minulé časy: ukončený děj (ayer comí = včera jsem jedl) a opakovaný děj nebo popis (de niño comía = jako dítě jsem jídal). Pro dnešek a zkušenost se ve Španělsku používá he comido. Právě probíhající děj = estoy comiendo.',
      formulaBlocks: [
        { label: '1. Kdy?', example: 'Ayer / Hoy / De niño', pos: 'adj_prep' },
        { label: '2. Sloveso v čase', example: 'comí / he comido / comía', pos: 'verb' },
        { label: '3. Co? Kde?', example: 'en un restaurante', pos: 'noun' }
      ],
      tips: [
        'Časový údaj (ayer, hoy, mañana) ti napoví, jaký čas použít.',
        'Hlídej čárky nad písmeny (přízvuk): compró (koupil) × compro (kupuju), habló (mluvil) × hablo (mluvím).',
        'Mezi he / has / ha a příčestí nikdy nic nevkládej: Ya he comido.'
      ],
      examples: [
        {
          cz: 'Včera jsem pracoval do sedmi.',
          de: [
            { text: 'Ayer', pos: 'adj_prep' },
            { text: 'trabajé', pos: 'verb' },
            { text: 'hasta las siete', pos: 'adj_prep' }
          ]
        },
        {
          cz: 'Moje máma (právě) vaří.',
          de: [
            { text: 'Mi madre', pos: 'noun' },
            { text: 'está', pos: 'verb' },
            { text: 'cocinando', pos: 'verb' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-3',
    order: 3,
    level: 'B1',
    title: 'Sekce 3 (B1): Subjunktiv, rozkazy a vyprávění',
    subtitle: 'Chci, abys…; až přijdeš…; řekl, že…',
    color: 'amber',
    guidebook: {
      title: 'Průvodce skladbou (B1): Subjunktiv – když něco chceš, cítíš nebo plánuješ',
      ruleSummary:
        'Na B1 přibývá subjunktiv – zvláštní tvar slovesa po přání, radách a po „až“ v budoucnosti: quiero que vengas, cuando llegues. Pořadí slov se nemění, mění se koncovka: -ar slovesa dostanou -e (hable), -er/-ir slovesa -a (coma, viva).',
      formulaBlocks: [
        { label: '1. Přání / spojka', example: 'Quiero que / Cuando', pos: 'verb' },
        { label: '2. Subjunktiv', example: 'vengas / llegues', pos: 'verb' },
        { label: '3. Zbytek', example: 'a casa', pos: 'adj_prep' }
      ],
      tips: [
        'Po quiero que, espero que, para que a cuando (o budoucnosti) jde subjunktiv.',
        'Kladný rozkaz: abre, ven, dime. Záporný: no abras, no vengas, no me digas.',
        'Dvě zájmena: nepřímé před přímým – te lo doy, se lo digo (le + lo = se lo).'
      ],
      examples: [
        {
          cz: 'Chci, abys přišel.',
          de: [
            { text: 'Quiero que', pos: 'verb' },
            { text: 'vengas', pos: 'verb' }
          ]
        },
        {
          cz: 'Až přijdeš domů, zavolej mi.',
          de: [
            { text: 'Cuando llegues a casa', pos: 'adj_prep' },
            { text: 'llámame', pos: 'verb' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-4',
    order: 4,
    level: 'B2',
    title: 'Sekce 4 (B2): Podmínky, pochybnosti a jemné rozdíly',
    subtitle: 'Si tuviera…, no creo que…, ojalá',
    color: 'purple',
    guidebook: {
      title: 'Průvodce skladbou (B2): Nereálné podmínky a minulý subjunktiv',
      ruleSummary:
        'Na B2 mluvíš o tom, co by mohlo být: si tuviera tiempo, viajaría (kdybych měl čas, cestoval bych). O minulosti, kterou už nezměníš: si lo hubiera sabido, habría venido. Po pochybnostech a pocitech (no creo que, me alegra que) jde subjunktiv.',
      formulaBlocks: [
        { label: '1. Si + subjunktiv', example: 'Si tuviera tiempo', pos: 'adj_prep' },
        { label: '2. Podmiňovací způsob', example: 'viajaría', pos: 'verb' },
        { label: '3. Zbytek', example: 'más', pos: 'adj_prep' }
      ],
      tips: [
        'Po „si“ (kdyby) nikdy nestojí tvar na -ría: si tuviera (ne „si tendría“).',
        'Minulý subjunktiv má koncovku -ra: viniera, tuviera, hablara.',
        'Ser × estar mění význam: es listo (chytrý) × está listo (připravený).'
      ],
      examples: [
        {
          cz: 'Kdybych měl čas, četl bych víc.',
          de: [
            { text: 'Si tuviera tiempo', pos: 'adj_prep' },
            { text: 'leería', pos: 'verb' },
            { text: 'más', pos: 'adj_prep' }
          ]
        },
        {
          cz: 'Nemyslím si, že má pravdu.',
          de: [
            { text: 'No creo que', pos: 'verb' },
            { text: 'tenga', pos: 'verb' },
            { text: 'razón', pos: 'noun' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-5',
    order: 5,
    level: 'C1',
    title: 'Sekce 5 (C1): Styl, důraz a idiomy',
    subtitle: 'Smíšené podmínky, formální styl, ustálená spojení',
    color: 'rose',
    guidebook: {
      title: 'Průvodce skladbou (C1): Pořadí slov a tvary jako nástroj stylu',
      ruleSummary:
        'Na C1 už znáš všechny časy. Teď je kombinuješ (si hubiera estudiado, ahora sería médico), zdůrazňuješ (lo importante es…, fue él quien…), zkracuješ vedlejší věty (al salir, de haberlo sabido) a mluvíš formálně (le ruego que, quisiera). Přidávají se i ustálená spojení, která se nepřekládají doslova.',
      formulaBlocks: [
        { label: '1. Důraz / podmínka', example: 'Lo importante / Si hubiera…', pos: 'noun' },
        { label: '2. Sloveso', example: 'es / sería', pos: 'verb' },
        { label: '3. Zbytek', example: 'que seas feliz', pos: 'adj_prep' }
      ],
      tips: [
        'Lo + přídavné jméno = „to …“: lo importante, lo mejor, lo difícil que es.',
        'Nechtěná nehoda: se me olvidó, se me rompió – vždy se před me / te / le.',
        'Pozor na pravopis: aun así (= přesto) bez čárky, creo que bez „de“.'
      ],
      examples: [
        {
          cz: 'Důležité je, abys byl šťastný.',
          de: [
            { text: 'Lo importante', pos: 'noun' },
            { text: 'es', pos: 'verb' },
            { text: 'que seas feliz', pos: 'adj_prep' }
          ]
        },
        {
          cz: 'Zapomněl jsem klíče.',
          de: [
            { text: 'Se me olvidaron', pos: 'verb' },
            { text: 'las llaves', pos: 'noun' }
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

type EsInfo = { label: string; rule: string; formula: FormulaSlot[] };
const fs = (slot: string, q: string, pos: PartOfSpeech | 'any'): FormulaSlot => ({ slot, guidingQuestion: q, pos } as FormulaSlot);

/** Zápis kartiček: 'Bebo:v|té:n|caliente:a' (n = jméno/zájmeno, v = sloveso, a = ostatní) */
const ES_POS: Record<string, PartOfSpeech> = { n: 'noun', v: 'verb', a: 'adj_prep' };
function esTiles(s: string): { text: string; pos: PartOfSpeech }[] {
  return s.split('|').map((t) => {
    const i = t.lastIndexOf(':');
    return { text: t.slice(0, i), pos: ES_POS[t.slice(i + 1)] || 'adj_prep' };
  });
}
function esSpec(cz: string, tiles: string, dis: string, info: EsInfo): RawSentenceSpec {
  const de = esTiles(tiles);
  const v = de.findIndex((t) => t.pos === 'verb');
  return { cz, de, distractors: esTiles(dis), formula: info.formula, formulaLabel: info.label, rule: info.rule, verbIndex: v < 0 ? 1 : v };
}
type EsRow = [string, string, string] | [string, string, string, EsInfo];
function esLevel(n: number, sectionId: string, level: CefrLevel, title: string, subtitle: string, info: EsInfo, rows: EsRow[]): LessonNode {
  const id = `es${n}`;
  return {
    id,
    sectionId,
    level,
    title,
    subtitle,
    xpReward: 20,
    wordsCount: 20,
    vocabRankRange: [(n - 1) * 50 + 1, n * 50],
    exercises: buildExercisesForLevel(id, level, rows.map((r) => esSpec(r[0], r[1], r[2], r[3] || info)))
  };
}

// ============================================================================
// VĚTNÉ VZORCE (nápověda „Větný vzorec“ u každé věty)
// ============================================================================
const I_SER: EsInfo = {
  label: '[1. Podmět (často chybí)] + [2. ser / estar] + [3. Kdo? Jaký? Kde?]',
  rule: 'Chyba ve slovosledu: sloveso „být“ (ser / estar) stojí za podmětem. Když podmět chybí, začíná věta slovesem: Soy de Chequia.',
  formula: [fs('1. Podmět', 'Kdo / Co?', 'noun'), fs('2. Sloveso', 'Je?', 'verb'), fs('3. Zbytek věty', 'Kdo / Jaký / Kde?', 'any')]
};
const I_SVO: EsInfo = {
  label: '[1. Podmět (často chybí)] + [2. Sloveso] + [3. Co?] + [4. Jaký? Kde?]',
  rule: 'Chyba ve slovosledu: sloveso jde na začátek (nebo hned za podmět), za něj předmět. Přídavné jméno stojí za podstatným jménem: té caliente, pan fresco.',
  formula: [fs('1. Podmět', 'Kdo? (může chybět)', 'noun'), fs('2. Sloveso', 'Co dělá?', 'verb'), fs('3. Předmět', 'Co?', 'noun'), fs('4. Zbytek', 'Jaký / Kde?', 'any')]
};
const I_NEG: EsInfo = {
  label: '[1. Podmět (často chybí)] + [2. no] + [3. Sloveso] + [4. Zbytek]',
  rule: 'Chyba ve slovosledu: zápor „no“ stojí vždy těsně před slovesem. Žádné „Como no carne“.',
  formula: [fs('1. Podmět', 'Kdo? (může chybět)', 'noun'), fs('2. no', 'Zápor', 'adj_prep'), fs('3. Sloveso', 'Co (ne)dělá?', 'verb'), fs('4. Zbytek', 'Co / Kde?', 'any')]
};
const I_Q: EsInfo = {
  label: '[1. Tázací slovo] + [2. Sloveso] + [3. Zbytek]',
  rule: 'Chyba ve slovosledu: tázací slovo (dónde, qué, cuándo…) jde na začátek a hned za ním sloveso. Tázací slova mají vždy čárku nad samohláskou (přízvuk): dónde, qué, cómo.',
  formula: [fs('1. Tázací slovo', 'Kde / Co / Jak?', 'adj_prep'), fs('2. Sloveso', 'Co dělá?', 'verb'), fs('3. Zbytek', 'Kdo / Co?', 'any')]
};
const I_YESNO: EsInfo = {
  label: '[1. Sloveso] + [2. Zbytek]',
  rule: 'Otázka bez tázacího slova vypadá jako oznamovací věta – rozhoduje intonace. Začni slovesem.',
  formula: [fs('1. Sloveso', 'Co dělá?', 'verb'), fs('2. Zbytek', 'Co / Kde?', 'any')]
};
const I_HAY: EsInfo = {
  label: '[1. Kde?] + [2. hay] + [3. Co?]',
  rule: 'Chyba ve slovosledu: „hay“ (= je / jsou, existuje) má jen jeden tvar pro jednotné i množné číslo. Konkrétní věc (ta banka) ale používá „está / están“.',
  formula: [fs('1. Kde?', 'Kde?', 'adj_prep'), fs('2. hay', 'Je / jsou?', 'verb'), fs('3. Co?', 'Co tam je?', 'noun')]
};
const I_GUSTA: EsInfo = {
  label: '[1. Komu?] + [2. gusta / gustan] + [3. Co?]',
  rule: 'Chyba ve slovosledu: u „gustar“ je na začátku to, komu se to líbí (me, te, le, nos), pak gusta (jedna věc) nebo gustan (víc věcí) a nakonec co.',
  formula: [fs('1. Komu?', 'Me / Te / Le…', 'noun'), fs('2. gusta / gustan', 'Líbí se?', 'verb'), fs('3. Co?', 'Co se líbí?', 'any')]
};
const I_IRA: EsInfo = {
  label: '[1. Podmět (často chybí)] + [2. voy a / puedo…] + [3. Sloveso v infinitivu] + [4. Zbytek]',
  rule: 'Chyba ve slovosledu: po „voy a“, „puedo“ nebo „sé“ následuje druhé sloveso v neurčitém tvaru (-ar, -er, -ir).',
  formula: [fs('1. Podmět', 'Kdo? (může chybět)', 'noun'), fs('2. Sloveso', 'Půjde / může?', 'verb'), fs('3. Infinitiv', 'Co dělat?', 'verb'), fs('4. Zbytek', 'Co / Kdy?', 'any')]
};

// ============================================================================
// ÚROVNĚ A1: es1–es10, každá 10 vět
// ============================================================================
const ES_CORE_LEVELS: LessonNode[] = [
  esLevel(1, 'sec-1', 'A1', '1. Kdo jsem: sloveso ser', 'soy / eres / es + kdo? odkud? jaký?', I_SER, [
    ['Jsem z Česka.', 'Soy:v|de Chequia:a', 'Es:v|de España:a'],
    ['Jmenuji se Anna.', 'Me llamo:v|Anna:n', 'Te llamas:v|María:n'],
    ['Jsi můj nejlepší přítel.', 'Eres:v|mi mejor:a|amigo:n', 'Soy:v|amiga:n'],
    ['Můj bratr je velmi vysoký.', 'Mi hermano:n|es:v|muy alto:a', 'está:v|muy alta:a'],
    ['Ta kniha je zajímavá.', 'El libro:n|es:v|interesante:a', 'La libro:n|está:v'],
    ['Jsme Češi.', 'Somos:v|checos:a', 'Son:v|checo:a'],
    ['Moje sestra je učitelka.', 'Mi hermana:n|es:v|profesora:n', 'profesor:n|está:v'],
    ['Oni jsou moji rodiče.', 'Ellos:n|son:v|mis padres:n', 'es:v|mi padres:n'],
    ['Ten dům je velký a moderní.', 'La casa:n|es:v|grande y moderna:a', 'El casa:n|grande y moderno:a'],
    ['Dnes je pondělí.', 'Hoy:a|es:v|lunes:n', 'está:v|el lunes:n']
  ]),
  esLevel(2, 'sec-1', 'A1', '2. Kde a jak: sloveso estar', 'estoy / estás / está + kde? jak se má?', I_SER, [
    ['Jsem doma.', 'Estoy:v|en casa:a', 'Soy:v|a casa:a'],
    ['Jsem unavený.', 'Estoy:v|cansado:a', 'Soy:v|cansados:a'],
    ['Káva je studená.', 'El café:n|está:v|frío:a', 'es:v|fría:a'],
    ['Madrid je ve Španělsku.', 'Madrid:n|está:v|en España:a', 'es:v|a España:a'],
    ['Moji rodiče jsou v práci.', 'Mis padres:n|están:v|en el trabajo:a', 'son:v|está:v'],
    ['Banka je zavřená.', 'El banco:n|está:v|cerrado:a', 'es:v|cerrada:a'],
    ['Jsme v kavárně.', 'Estamos:v|en una cafetería:a', 'Somos:v|Están:v'],
    ['Moje sestra je nemocná.', 'Mi hermana:n|está:v|enferma:a', 'es:v|enfermo:a'],
    ['Klíče jsou na stole.', 'Las llaves:n|están:v|en la mesa:a', 'Los llaves:n|son:v'],
    ['Polévka je horká.', 'La sopa:n|está:v|caliente:a', 'El sopa:n|es:v']
  ]),
  esLevel(3, 'sec-1', 'A1', '3. Jídlo a pití', 'sloveso s koncovkou + co? + jaký?', I_SVO, [
    ['Piju horký čaj.', 'Bebo:v|té:n|caliente:a', 'Bebe:v|fríos:a'],
    ['Jíme čerstvý chléb.', 'Comemos:v|pan:n|fresco:a', 'Comen:v|fresca:a'],
    ['Piješ studenou vodu.', 'Bebes:v|agua:n|fría:a', 'Bebe:v|frío:a'],
    ['Kupujeme zeleninu na trhu.', 'Compramos:v|verdura:n|en el mercado:a', 'Compran:v|al mercado:a'],
    ['Vaříme zeleninovou polévku.', 'Cocinamos:v|sopa de verduras:n', 'Cocina:v|sopa de pollo:n'],
    ['Jím jablko každý den.', 'Como:v|una manzana:n|cada día:a', 'Come:v|cada semana:a'],
    ['Potřebujeme mléko a vejce.', 'Necesitamos:v|leche y huevos:n', 'Necesitan:v|leche y pan:n'],
    ['Piju kávu bez cukru.', 'Tomo:v|café:n|sin azúcar:a', 'Toma:v|con leche:a'],
    ['Moje máma připravuje večeři.', 'Mi madre:n|prepara:v|la cena:n', 'preparo:v|el cena:n'],
    ['Moji přátelé pijí pivo.', 'Mis amigos:n|beben:v|cerveza:n', 'bebe:v|vino:n']
  ]),
  esLevel(4, 'sec-1', 'A1', '4. Rodina a bydlení', 'mi, tu, su + tener (mít)', I_SVO, [
    ['Mám jednoho bratra a jednu sestru.', 'Tengo:v|un hermano y una hermana:n', 'Tiene:v|dos hermanos:n'],
    ['Můj táta pracuje v bance.', 'Mi padre:n|trabaja:v|en un banco:a', 'trabajo:v|en una tienda:a'],
    ['Bydlíme v malém bytě.', 'Vivimos:v|en un piso:a|pequeño:a', 'Viven:v|pequeña:a'],
    ['Moje babička má kočku.', 'Mi abuela:n|tiene:v|un gato:n', 'tengo:v|un perro:n'],
    ['Můj bratr píše dopis.', 'Mi hermano:n|escribe:v|una carta:n', 'escribo:v|un carta:n'],
    ['Moje sestra má dvě děti.', 'Mi hermana:n|tiene:v|dos hijos:n', 'tienen:v|dos hijo:n'],
    ['Naši sousedé jsou velmi milí.', 'Nuestros vecinos:n|son:v|muy simpáticos:a', 'Nuestro vecinos:n|están:v'],
    ['Moje máma čte noviny.', 'Mi madre:n|lee:v|el periódico:n', 'leo:v|la periódico:n'],
    ['Otevíráš okno.', 'Abres:v|la ventana:n', 'Abre:v|la puerta:n'],
    ['Můj dědeček bydlí ve vesnici.', 'Mi abuelo:n|vive:v|en un pueblo:a', 'vivo:v|en una ciudad:a']
  ]),
  esLevel(5, 'sec-1', 'A1', '5. Nákupy, barvy a ceny', 'přídavné jméno za podstatným: una camiseta roja', I_SVO, [
    ['Chci červené tričko.', 'Quiero:v|una camiseta:n|roja:a', 'Quiere:v|rojo:a'],
    ['Ta bunda stojí padesát eur.', 'La chaqueta:n|cuesta:v|cincuenta euros:a', 'cuestan:v|El chaqueta:n'],
    ['Hledám černé boty.', 'Busco:v|unos zapatos:n|negros:a', 'Busca:v|negras:a'],
    ['Kupuje (ona) bílou košili.', 'Compra:v|una camisa:n|blanca:a', 'Compro:v|blanco:a'],
    ['Ty kalhoty jsou moc drahé.', 'Los pantalones:n|son:v|muy caros:a', 'es:v|muy caras:a'],
    ['Potřebuju novou tašku.', 'Necesito:v|una bolsa:n|nueva:a', 'Necesita:v|nuevo:a'],
    ['Jablka stojí dvě eura.', 'Las manzanas:n|cuestan:v|dos euros:a', 'cuesta:v|Los manzanas:n'],
    ['Obchod je otevřený.', 'La tienda:n|está:v|abierta:a', 'es:v|abierto:a'],
    ['Prodávají čerstvé ryby.', 'Venden:v|pescado:n|fresco:a', 'Vende:v|fresca:a'],
    ['Nosím zelený svetr.', 'Llevo:v|un jersey:n|verde:a', 'Lleva:v|verdes:a']
  ]),
  esLevel(6, 'sec-1', 'A1', '6. Zápor: no před slovesem', 'no + sloveso', I_NEG, [
    ['Nejím maso.', 'No:a|como:v|carne:n', 'Nada:a|come:v'],
    ['Moje sestra nepije kávu.', 'Mi hermana:n|no:a|bebe:v|café:n', 'bebo:v|nada:a'],
    ['Nemáme čas.', 'No:a|tenemos:v|tiempo:n', 'tienen:v|Nunca:a'],
    ['Nebydlím v Praze.', 'No:a|vivo:v|en Praga:a', 'vive:v|a Praga:a'],
    ['Můj táta nemluví anglicky.', 'Mi padre:n|no:a|habla:v|inglés:n', 'hablo:v|ingles:n'],
    ['Dnes nepracujeme.', 'Hoy:a|no:a|trabajamos:v', 'trabajan:v|nada:a'],
    ['Banka není otevřená.', 'El banco:n|no:a|está:v|abierto:a', 'es:v|abierta:a'],
    ['Nerozumím.', 'No:a|entiendo:v', 'entiende:v|Nada:a'],
    ['Oni nemají auto.', 'Ellos:n|no:a|tienen:v|coche:n', 'tiene:v|coches:n'],
    ['Nikdy nepiju mléko.', 'Nunca:a|bebo:v|leche:n', 'Siempre:a|bebe:v']
  ]),
  esLevel(7, 'sec-1', 'A1', '7. Otázky', 'tázací slovo + sloveso', I_Q, [
    ['Mluvíš španělsky?', 'Hablas:v|español:n', 'Hablo:v|Habla:v', I_YESNO],
    ['Kde bydlíš?', 'Dónde:a|vives:v', 'Donde:a|vive:v'],
    ['Co piješ?', 'Qué:a|bebes:v', 'Que:a|bebe:v'],
    ['Kolik stojí ten chléb?', 'Cuánto:a|cuesta:v|el pan:n', 'Cuanto:a|cuestan:v'],
    ['Jak se jmenuješ?', 'Cómo:a|te llamas:v', 'Como:a|se llama:v'],
    ['Kdy začíná ten film?', 'Cuándo:a|empieza:v|la película:n', 'Cuando:a|empiezan:v'],
    ['Máš hlad?', 'Tienes:v|hambre:n', 'Estás:v|Tiene:v', I_YESNO],
    ['Kdo je ten muž?', 'Quién:n|es:v|ese hombre:n', 'Quien:n|está:v'],
    ['Proč se učíš španělsky?', 'Por qué:a|estudias:v|español:n', 'Porque:a|estudia:v'],
    ['Odkud jsi?', 'De dónde:a|eres:v', 'Dónde:a|estás:v']
  ]),
  esLevel(8, 'sec-1', 'A1', '8. Hay = někde něco je', 'kde? + hay + co?', I_HAY, [
    ['V parku je fontána.', 'En el parque:a|hay:v|una fuente:n', 'está:v|un fuente:n'],
    ['Ve městě je hodně restaurací.', 'En la ciudad:a|hay:v|muchos restaurantes:n', 'están:v|muchas restaurantes:n'],
    ['V lednici není mléko.', 'En la nevera:a|no:a|hay:v|leche:n', 'está:v|nada:a', I_NEG],
    ['Je tady někde banka?', 'Hay:v|un banco:n|por aquí:a', 'Está:v|el banco:n', I_YESNO],
    ['Na stole jsou dvě knihy.', 'En la mesa:a|hay:v|dos libros:n', 'son:v|dos libro:n'],
    ['Ve třídě je dvacet studentů.', 'En la clase:a|hay:v|veinte estudiantes:n', 'están:v|veinte estudiante:n'],
    ['Banka je vedle pošty.', 'El banco:n|está:v|al lado de correos:a', 'hay:v|es:v', I_SER],
    ['V mém pokoji je postel a stůl.', 'En mi habitación:a|hay:v|una cama y una mesa:n', 'es:v|un cama:n'],
    ['V centru je hodně turistů.', 'En el centro:a|hay:v|muchos turistas:n', 'están:v|mucho turistas:n'],
    ['Kde je nádraží?', 'Dónde:a|está:v|la estación:n', 'hay:v|el estación:n', I_Q]
  ]),
  esLevel(9, 'sec-1', 'A1', '9. Mám rád = me gusta', 'komu? + gusta / gustan + co?', I_GUSTA, [
    ['Mám rád kávu.', 'Me:n|gusta:v|el café:n', 'gustan:v|Yo:n'],
    ['Mám rád psy.', 'Me:n|gustan:v|los perros:n', 'gusta:v|el perros:n'],
    ['Moje sestra má ráda čokoládu.', 'A mi hermana:n|le:n|gusta:v|el chocolate:n', 'les:n|gustan:v'],
    ['Nemám rád rajčata.', 'No:a|me:n|gustan:v|los tomates:n', 'gusta:v|te:n'],
    ['Máš rád fotbal?', 'Te:n|gusta:v|el fútbol:n', 'Le:n|gustan:v'],
    ['Máme rádi italské jídlo.', 'Nos:n|gusta:v|la comida:n|italiana:a', 'gustamos:v|italiano:a'],
    ['Rád čtu.', 'Me:n|gusta:v|leer:v', 'leo:v|gustan:v'],
    ['Mým rodičům se líbí Barcelona.', 'A mis padres:n|les:n|gusta:v|Barcelona:n', 'le:n|gustan:v'],
    ['Líbí se ti ty boty?', 'Te:n|gustan:v|los zapatos:n', 'gusta:v|Me:n'],
    ['Ráda tancuje.', 'Le:n|gusta:v|bailar:v', 'baila:v|Les:n']
  ]),
  esLevel(10, 'sec-1', 'A1', '10. Plány a možnosti', 'voy a / puedo / sé + infinitiv', I_IRA, [
    ['Zítra jdu do kina.', 'Mañana:a|voy:v|al cine:a', 'va:v|a el cine:a', I_SVO],
    ['Budu studovat medicínu.', 'Voy a:v|estudiar:v|medicina:n', 'Va a:v|estudio:v'],
    ['Dnes večer budeme vařit těstoviny.', 'Esta noche:a|vamos a:v|cocinar:v|pasta:n', 'van a:v|cocinando:v'],
    ['Umíš plavat?', 'Sabes:v|nadar:v', 'Conoces:v|nadas:v'],
    ['Můžu otevřít okno?', 'Puedo:v|abrir:v|la ventana:n', 'Sé:v|abro:v'],
    ['Moje sestra pojede do Španělska.', 'Mi hermana:n|va a:v|viajar:v|a España:a', 'van a:v|en España:a'],
    ['Nemůžeme přijít.', 'No:a|podemos:v|venir:v', 'pueden:v|venimos:v', I_NEG],
    ['Jdeš na večírek?', 'Vas:v|a la fiesta:a', 'Va:v|en la fiesta:a', I_YESNO],
    ['Moji přátelé můžou přijít zítra.', 'Mis amigos:n|pueden:v|venir:v|mañana:a', 'puede:v|vienen:v'],
    ['O víkendu se budu dívat na film.', 'El fin de semana:a|voy a:v|ver:v|una película:n', 'va a:v|viendo:v']
  ])
];


// ============================================================================
// ÚROVNĚ A2: es11–es20
// ============================================================================
const I_REFL: EsInfo = {
  label: '[1. Podmět (často chybí)] + [2. me / te / se… + sloveso] + [3. Zbytek]',
  rule: 'Chyba ve slovosledu: zvratné zájmeno (me, te, se, nos) stojí těsně před slovesem a musí odpovídat osobě: me levanto, te levantas, se levanta.',
  formula: [fs('1. Podmět', 'Kdo? (může chybět)', 'noun'), fs('2. Zvratné sloveso', 'Co dělá?', 'verb'), fs('3. Zbytek', 'Kdy / Kde / Co?', 'any')]
};
const I_GER: EsInfo = {
  label: '[1. Podmět (často chybí)] + [2. estar] + [3. sloveso -ando / -iendo] + [4. Zbytek]',
  rule: 'Chyba ve slovosledu: děj, který právě probíhá = estar + tvar na -ando / -iendo (estoy comiendo). Estar se časuje, -ando / -iendo se nemění.',
  formula: [fs('1. Podmět', 'Kdo? (může chybět)', 'noun'), fs('2. estar', 'Je?', 'verb'), fs('3. -ando / -iendo', 'Co právě dělá?', 'verb'), fs('4. Zbytek', 'Co / Kde?', 'any')]
};
const I_PRET: EsInfo = {
  label: '[1. Kdy?] + [2. Podmět (často chybí)] + [3. Sloveso v minulém čase] + [4. Zbytek]',
  rule: 'Chyba: ukončený děj v minulosti (ayer, la semana pasada, en 2020) má minulý čas – trabajé, comimos, fue. Pozor na čárku nad písmenem: compró (koupil) × compro (kupuju).',
  formula: [fs('1. Kdy?', 'Kdy?', 'adj_prep'), fs('2. Podmět', 'Kdo? (může chybět)', 'noun'), fs('3. Sloveso', 'Co udělal?', 'verb'), fs('4. Zbytek', 'Co / Kde?', 'any')]
};
const I_PERF: EsInfo = {
  label: '[1. Kdy? (hoy, ya, nunca…)] + [2. he / has / ha… + příčestí] + [3. Zbytek]',
  rule: 'Chyba: pro dnešek, tento týden a životní zkušenost se ve Španělsku používá haber + příčestí (he comido). Mezi he a příčestí nic nevkládej.',
  formula: [fs('1. Kdy?', 'Dnes / už / nikdy?', 'adj_prep'), fs('2. Sloveso', 'he / has / ha + -ado / -ido', 'verb'), fs('3. Zbytek', 'Co / Kde?', 'any')]
};
const I_IMP: EsInfo = {
  label: '[1. Kdy? (de niño, antes, cada verano)] + [2. Sloveso -aba / -ía] + [3. Zbytek]',
  rule: 'Chyba: pro to, co se dělo opakovaně nebo jak to bylo dřív (popis), se používá souminulý čas: vivía, jugábamos, tenía.',
  formula: [fs('1. Kdy?', 'Dřív / když?', 'adj_prep'), fs('2. Sloveso', 'Co dělával?', 'verb'), fs('3. Zbytek', 'Co / Kde?', 'any')]
};
const I_COMP: EsInfo = {
  label: '[1. Kdo / Co?] + [2. ser] + [3. más / menos / tan … que / como] + [4. Než kdo?]',
  rule: 'Chyba: srovnání = más … que (víc než), menos … que (méně než), tan … como (stejně jako). Bueno → mejor, malo → peor.',
  formula: [fs('1. Kdo / Co?', 'Kdo?', 'noun'), fs('2. Sloveso', 'Je?', 'verb'), fs('3. Srovnání', 'Jaký víc / méně?', 'adj_prep'), fs('4. Než', 'Než kdo / co?', 'any')]
};
const I_FUT: EsInfo = {
  label: '[1. Kdy?] + [2. Sloveso v budoucím čase] + [3. Zbytek]',
  rule: 'Chyba: budoucí čas má koncovky přímo na infinitivu: hablaré, comerás, vivirá. Nepravidelné: tendré, haré, diré, saldré, podré.',
  formula: [fs('1. Kdy?', 'Kdy?', 'adj_prep'), fs('2. Sloveso', 'Co udělá?', 'verb'), fs('3. Zbytek', 'Co / Kde?', 'any')]
};
const I_OBL: EsInfo = {
  label: '[1. Podmět (často chybí)] + [2. tengo que / hay que / debería] + [3. Infinitiv] + [4. Zbytek]',
  rule: 'Chyba: povinnost = tener que + infinitiv (tengo que ir). Hay que = je třeba (pro všechny). Po que jde vždy neurčitý tvar slovesa.',
  formula: [fs('1. Podmět', 'Kdo? (může chybět)', 'noun'), fs('2. Musí', 'Tengo que?', 'verb'), fs('3. Infinitiv', 'Co dělat?', 'verb'), fs('4. Zbytek', 'Co / Kdy?', 'any')]
};
const I_HORA: EsInfo = {
  label: '[1. Es la / Son las] + [2. Hodina] nebo [Co se děje] + [a las …]',
  rule: 'Chyba: jedna hodina = es la una, ostatní = son las dos, son las tres… V kolik? = a las ocho. Pozor: česky „půl šesté“ = las cinco y media.',
  formula: [fs('1. Sloveso', 'Je / jsou?', 'verb'), fs('2. Kolik?', 'Kolik hodin?', 'any')]
};

const ES_A2_LEVELS: LessonNode[] = [
  esLevel(11, 'sec-2', 'A2', '11. Můj den: zvratná slovesa', 'me levanto, te duchas, se llama', I_REFL, [
    ['Vstávám v sedm.', 'Me levanto:v|a las siete:a', 'Se levanta:v|Levanto:v'],
    ['Moje sestra se sprchuje ráno.', 'Mi hermana:n|se ducha:v|por la mañana:a', 'me ducho:v|de la mañana:a'],
    ['Jak se jmenuje tvůj pes?', 'Cómo:a|se llama:v|tu perro:n', 'te llamas:v|Como:a', I_Q],
    ['Oblékáme se rychle.', 'Nos vestimos:v|rápido:a', 'Se visten:v|Vestimos:v'],
    ['Děti chodí spát v devět.', 'Los niños:n|se acuestan:v|a las nueve:a', 'se acuesta:v|en las nueve:a'],
    ['Myju si ruce.', 'Me lavo:v|las manos:n', 'Lavo:v|los manos:n'],
    ['Můj táta se holí každý den.', 'Mi padre:n|se afeita:v|todos los días:a', 'me afeito:v|cada los días:a'],
    ['V kolik hodin vstáváš?', 'A qué hora:a|te levantas:v', 'Qué hora:a|se levanta:v', I_Q],
    ['Moc se nudím.', 'Me aburro:v|mucho:a', 'Aburro:v|muy:a'],
    ['Na večírku se bavíme.', 'Nos divertimos:v|en la fiesta:a', 'Se divierten:v|a la fiesta:a']
  ]),
  esLevel(12, 'sec-2', 'A2', '12. Právě teď: estar + -ando', 'estoy comiendo, está lloviendo', I_GER, [
    ['Teď (právě) jím.', 'Ahora:a|estoy:v|comiendo:v', 'soy:v|comer:v'],
    ['Moje máma (právě) vaří.', 'Mi madre:n|está:v|cocinando:v', 'cocinar:v|estoy:v'],
    ['Co (právě) děláš?', 'Qué:a|estás:v|haciendo:v', 'Que:a|hacer:v', I_Q],
    ['Děti si (právě) hrají na zahradě.', 'Los niños:n|están:v|jugando:v|en el jardín:a', 'juega:v|jugar:v'],
    ['Právě prší.', 'Está:v|lloviendo:v', 'Es:v|lluvia:n'],
    ['(Právě) se učím na zkoušku.', 'Estoy:v|estudiando:v|para el examen:a', 'Soy:v|por el examen:a'],
    ['Můj bratr (právě) spí.', 'Mi hermano:n|está:v|durmiendo:v', 'dormiendo:v|es:v'],
    ['(Právě) čteme zajímavou knihu.', 'Estamos:v|leyendo:v|un libro:n|interesante:a', 'leendo:v|Somos:v'],
    ['Na koho (právě) čekáš?', 'A quién:a|estás:v|esperando:v', 'Quien:a|esperar:v', I_Q],
    ['Moji rodiče (právě) sledují film.', 'Mis padres:n|están:v|viendo:v|una película:n', 'está:v|veyendo:v']
  ]),
  esLevel(13, 'sec-2', 'A2', '13. Včera: minulý čas (pravidelná slovesa)', 'trabajé, comimos, compró', I_PRET, [
    ['Včera jsem pracoval do sedmi.', 'Ayer:a|trabajé:v|hasta las siete:a', 'trabajo:v|trabajó:v'],
    ['Minulý týden jsme navštívili babičku.', 'La semana pasada:a|visitamos:v|a la abuela:n', 'visitaron:v|la abuela:n'],
    ['Včera jsi mi nezavolal.', 'Ayer:a|no:a|me llamaste:v', 'me llamó:v|nada:a'],
    ['Moje sestra koupila nové auto.', 'Mi hermana:n|compró:v|un coche:n|nuevo:a', 'compro:v|nueva:a'],
    ['V roce 2020 jsme bydleli v Madridu.', 'En 2020:a|vivimos:v|en Madrid:a', 'viven:v|a Madrid:a'],
    ['Jedli jsme v italské restauraci.', 'Comimos:v|en un restaurante:a|italiano:a', 'Comieron:v|italiana:a'],
    ['Ten film začal v osm.', 'La película:n|empezó:v|a las ocho:a', 'empieza:v|en las ocho:a'],
    ['Napsal mi dlouhý dopis.', 'Me:n|escribió:v|una carta:n|larga:a', 'escribe:v|largo:a'],
    ['Včera večer jsem se díval na televizi.', 'Anoche:a|vi:v|la televisión:n', 'veo:v|vió:v'],
    ['Kdy jsi přijel?', 'Cuándo:a|llegaste:v', 'llegó:v|Cuando:a', I_Q]
  ]),
  esLevel(14, 'sec-2', 'A2', '14. Minulý čas: fui, tuve, hice', 'nepravidelná slovesa v minulosti', I_PRET, [
    ['Loni jsem jel do Španělska.', 'El año pasado:a|fui:v|a España:a', 'iba:v|en España:a'],
    ['Co jsi dělal o víkendu?', 'Qué:a|hiciste:v|el fin de semana:a', 'haces:v|hizo:v', I_Q],
    ['Včera jsem měl hodně práce.', 'Ayer:a|tuve:v|mucho trabajo:n', 'tengo:v|tuvo:v'],
    ['Byli jsme dva týdny na pláži.', 'Estuvimos:v|dos semanas:a|en la playa:a', 'Estamos:v|Estuvieron:v'],
    ['Moji přátelé přišli pozdě.', 'Mis amigos:n|vinieron:v|tarde:a', 'venieron:v|vienen:v'],
    ['Řekl mi pravdu.', 'Me:n|dijo:v|la verdad:n', 'dició:v|dice:v'],
    ['Nemohl jsem spát.', 'No:a|pude:v|dormir:v', 'podí:v|puedo:v'],
    ['Dala mi dárek.', 'Me:n|dio:v|un regalo:n', 'dió:v|da:v'],
    ['Kde jsi byl včera?', 'Dónde:a|estuviste:v|ayer:a', 'estás:v|estuvo:v', I_Q],
    ['Ten koncert byl úžasný.', 'El concierto:n|fue:v|increíble:a', 'es:v|fui:v']
  ]),
  esLevel(15, 'sec-2', 'A2', '15. Dnes a už: he comido', 'haber + příčestí (-ado / -ido)', I_PERF, [
    ['Dnes jsem vypil hodně kávy.', 'Hoy:a|he bebido:v|mucho café:n', 'he bebiendo:v|ha bebido:v'],
    ['Už jsi jedl?', 'Ya:a|has comido:v', 'ha comido:v|has comer:v'],
    ['Nikdy jsem nebyl v Mexiku.', 'Nunca:a|he estado:v|en México:a', 'he sido:v|ha estado:v'],
    ['Tento týden jsme hodně pracovali.', 'Esta semana:a|hemos trabajado:v|mucho:a', 'han trabajado:v|hemos trabajo:v'],
    ['Ztratil jsem klíče.', 'He perdido:v|las llaves:n', 'Ha perdido:v|los llaves:n'],
    ['Moje sestra ještě nepřišla.', 'Mi hermana:n|todavía no:a|ha llegado:v', 'he llegado:v|ya no:a'],
    ['Viděl jsi ten film?', 'Has visto:v|la película:n', 'Has veído:v|Ha visto:v', I_YESNO],
    ['Co jsi dnes dělal?', 'Qué:a|has hecho:v|hoy:a', 'has hacido:v|ha hecho:v', I_Q],
    ['Napsali jsme e-mail.', 'Hemos escrito:v|un correo:n', 'Hemos escribido:v|Han escrito:v'],
    ['Otevřeli nový obchod.', 'Han abierto:v|una tienda:n|nueva:a', 'Han abrido:v|nuevo:a']
  ]),
  esLevel(16, 'sec-2', 'A2', '16. Dřív to bylo jinak: vivía, tenía', 'souminulý čas -aba / -ía', I_IMP, [
    ['Když jsem byl malý, bydlel jsem na vesnici.', 'De niño:a|vivía:v|en un pueblo:a', 'vivo:v|vivió:v'],
    ['Můj děda každý den četl noviny.', 'Mi abuelo:n|leía:v|el periódico:n|todos los días:a', 'leo:v|lee:v'],
    ['Dřív jsme hrávali fotbal.', 'Antes:a|jugábamos:v|al fútbol:n', 'jugabamos:v|el fútbol:n'],
    ['Včera bylo velké horko.', 'Ayer:a|hizo:v|mucho calor:n', 'estaba:v|mucha calor:n'],
    ['Moje máma pracovala v nemocnici.', 'Mi madre:n|trabajaba:v|en un hospital:a', 'trabajabas:v|trabaja:v'],
    ['Měli jsme velkého psa.', 'Teníamos:v|un perro:n|grande:a', 'Tenemos:v|Tenían:v'],
    ['Ve škole jsem byl hodně stydlivý.', 'En la escuela:a|era:v|muy tímido:a', 'soy:v|tímida:a'],
    ['Každé léto jsme jezdili k moři.', 'Cada verano:a|íbamos:v|al mar:a', 'ibamos:v|a el mar:a'],
    ['Moji prarodiče neměli televizi.', 'Mis abuelos:n|no:a|tenían:v|televisión:n', 'tenía:v|tienen:v', I_NEG],
    ['Bylo mi deset let.', 'Tenía:v|diez años:n', 'Era:v|Tengo:v']
  ]),
  esLevel(17, 'sec-2', 'A2', '17. Srovnávání: más … que', 'větší, lepší, stejně jako', I_COMP, [
    ['Můj bratr je vyšší než já.', 'Mi hermano:n|es:v|más alto que:a|yo:n', 'mí:n|más alto de:a'],
    ['Madrid je větší než Sevilla.', 'Madrid:n|es:v|más grande que:a|Sevilla:n', 'más grande de:a|está:v'],
    ['Tohle tričko je levnější.', 'Esta camiseta:n|es:v|más barata:a', 'Este camiseta:n|más barato:a'],
    ['Vlak je rychlejší než autobus.', 'El tren:n|es:v|más rápido que:a|el autobús:n', 'más rápido como:a|está:v'],
    ['Tvoje auto je lepší než moje.', 'Tu coche:n|es:v|mejor que:a|el mío:n', 'más mejor que:a|mío:n'],
    ['Je to nejlepší restaurace ve městě.', 'Es:v|el mejor restaurante:n|de la ciudad:a', 'a la ciudad:a|la mejor restaurante:n'],
    ['Anna je stejně vysoká jako Marta.', 'Anna:n|es:v|tan alta como:a|Marta:n', 'tan alta que:a|más alta como:a'],
    ['Dnes je menší horko než včera.', 'Hoy:a|hace:v|menos calor que:a|ayer:a', 'es:v|menos calor de:a'],
    ['Španělština je snazší než němčina.', 'El español:n|es:v|más fácil que:a|el alemán:n', 'está:v|más fácil como:a'],
    ['Moje babička je nejstarší v rodině.', 'Mi abuela:n|es:v|la mayor:a|de la familia:a', 'a la familia:a|el mayor:a']
  ]),
  esLevel(18, 'sec-2', 'A2', '18. Budoucnost: hablaré, tendré', 'budoucí čas', I_FUT, [
    ['Zítra bude pršet.', 'Mañana:a|lloverá:v', 'llovió:v|llovará:v'],
    ['Příští rok budu studovat v Madridu.', 'El año que viene:a|estudiaré:v|en Madrid:a', 'estudiaría:v|estudié:v'],
    ['Zavolám ti později.', 'Te:n|llamaré:v|más tarde:a', 'llamará:v|Me:n'],
    ['Budeš mít v sobotu čas?', 'Tendrás:v|tiempo:n|el sábado:a', 'Tenerás:v|en el sábado:a', I_YESNO],
    ['V létě pojedeme k moři.', 'En verano:a|iremos:v|al mar:a', 'iramos:v|a el mar:a'],
    ['Moji rodiče přijedou v pondělí.', 'Mis padres:n|llegarán:v|el lunes:a', 'llegará:v|en lunes:a'],
    ['Co budeš dělat o prázdninách?', 'Qué:a|harás:v|en vacaciones:a', 'hacerás:v|hará:v', I_Q],
    ['Nikdy to nezapomenu.', 'Nunca:a|lo:n|olvidaré:v', 'olvidará:v|le:n'],
    ['Bude to drahé.', 'Será:v|caro:a', 'Seré:v|Serán:v'],
    ['Zítra ti to řeknu.', 'Mañana:a|te lo:n|diré:v', 'deciré:v|se lo:n']
  ]),
  esLevel(19, 'sec-2', 'A2', '19. Musím: tener que, hay que', 'povinnost + infinitiv', I_OBL, [
    ['Musím jít k doktorovi.', 'Tengo que:v|ir:v|al médico:a', 'Tengo de:v|a el médico:a'],
    ['Musíme brzy vstávat.', 'Tenemos que:v|levantarnos:v|temprano:a', 'Tienen que:v|levantarse:v'],
    ['Nemusíš platit.', 'No:a|tienes que:v|pagar:v', 'tienes:v|pagas:v'],
    ['Je potřeba mít pas.', 'Hay que:v|tener:v|pasaporte:n', 'Hay de:v|tienes:v'],
    ['Měl bys víc spát.', 'Deberías:v|dormir:v|más:a', 'Debes de:v|duermes:v'],
    ['Moje sestra musí v sobotu pracovat.', 'Mi hermana:n|tiene que:v|trabajar:v|el sábado:a', 'tengo que:v|en el sábado:a'],
    ['Tady se nesmí kouřit.', 'Aquí:a|no se puede:v|fumar:v', 'no puede:v|fuma:v'],
    ['Co mám dělat?', 'Qué:a|tengo que:v|hacer:v', 'Que:a|haces:v', I_Q],
    ['Studenti musí mluvit španělsky.', 'Los estudiantes:n|tienen que:v|hablar:v|español:n', 'tiene que:v|hablan:v'],
    ['Musím ti něco říct.', 'Tengo que:v|decirte:v|algo:n', 'decir te:v|nada:n']
  ]),
  esLevel(20, 'sec-2', 'A2', '20. Kolik je hodin a kdy', 'es la una, son las dos, a las ocho', I_HORA, [
    ['Je jedna hodina.', 'Es:v|la una:n', 'Son:v|el uno:n'],
    ['Jsou tři hodiny.', 'Son:v|las tres:n', 'Es:v|los tres:n'],
    ['Snídám v osm.', 'Desayuno:v|a las ocho:a', 'Desayuna:v|en las ocho:a', I_SVO],
    ['Obchod otevírá v devět.', 'La tienda:n|abre:v|a las nueve:a', 'abren:v|en las nueve:a', I_SVO],
    ['Je půl šesté.', 'Son:v|las cinco y media:n', 'las seis y media:n|Es:v'],
    ['Je čtvrt na tři.', 'Son:v|las dos y cuarto:n', 'las tres y cuarto:n|Es:v'],
    ['Moje narozeniny jsou v květnu.', 'Mi cumpleaños:n|es:v|en mayo:a', 'está:v|de mayo:a', I_SER],
    ['Vlak odjíždí ve dvě odpoledne.', 'El tren:n|sale:v|a las dos de la tarde:a', 'salen:v|a los dos de la tarde:a', I_SVO],
    ['V kolik začíná kurz?', 'A qué hora:a|empieza:v|el curso:n', 'Qué hora:a|empiezan:v', I_Q],
    ['Pracuju od pondělí do pátku.', 'Trabajo:v|de lunes a viernes:a', 'Trabaja:v|del lunes a viernes:a', I_SVO]
  ])
];

// ============================================================================
// ÚROVNĚ B1 (es21–es30), B2 (es31–es40), C1 (es41–es50)
// ============================================================================
const inf = (label: string, rule: string, slots: [string, string, PartOfSpeech | 'any'][]): EsInfo => ({
  label,
  rule,
  formula: slots.map(([a, b, c]) => fs(a, b, c))
});
const I_SUBJ = inf('[Přání / pocit + que] + [Sloveso v subjunktivu] + [Zbytek]',
  'Chyba: po quiero que, espero que, es importante que, necesito que následuje subjunktiv (vengas, estés, hablemos), ne oznamovací tvar.',
  [['1. Hlavní věta', 'Quiero que / Espero que', 'verb'], ['2. Subjunktiv', 'Co ať se stane?', 'verb'], ['3. Zbytek', 'Co / Jak?', 'any']]);
const I_SUBJT = inf('[Kdy / proč: cuando, para que, hasta que + subjunktiv] + [Hlavní věta]',
  'Chyba: když mluvíš o budoucnosti, po cuando, en cuanto, hasta que, antes de que a para que jde subjunktiv: cuando llegues, para que puedas.',
  [['1. Vedlejší věta', 'Kdy / proč?', 'adj_prep'], ['2. Hlavní sloveso', 'Co udělá?', 'verb'], ['3. Zbytek', 'Co?', 'any']]);
const I_COND = inf('[Podmět (často chybí)] + [Sloveso v podmiňovacím způsobu (-ía)] + [Zbytek]',
  'Chyba: „bych“ = podmiňovací způsob, koncovka -ía na celém infinitivu: hablaría, comería, me gustaría. Nepravidelné: podría, tendría, haría, diría, querría, sabría.',
  [['1. Podmět', 'Kdo? (může chybět)', 'noun'], ['2. Sloveso -ía', 'Co by udělal?', 'verb'], ['3. Zbytek', 'Co / Kde?', 'any']]);
const I_IMPER = inf('[Rozkaz] + [Zbytek]',
  'Chyba: kladný rozkaz pro „ty“ = tvar 3. osoby (abre, come); nepravidelné ven, haz, di, ten, pon, sal, ve. Zápor = no + subjunktiv (no abras, no digas). Zájmena se připojují na konec kladného rozkazu: dime, siéntate.',
  [['1. Rozkaz', 'Co udělej?', 'verb'], ['2. Zbytek', 'Co / Kde?', 'any']]);
const I_PRON = inf('[Zájmena me / te / se + lo / la] + [Sloveso] + [Zbytek]',
  'Chyba: nepřímé zájmeno jde před přímé (te lo, me la). Le / les + lo / la se mění na se lo / se la. Obě zájmena stojí před časovaným slovesem.',
  [['1. Zájmena', 'Komu? Co?', 'noun'], ['2. Sloveso', 'Co udělá?', 'verb'], ['3. Zbytek', 'Kdy?', 'any']]);
const I_PRETIMP = inf('[Pozadí: souminulý čas (-aba / -ía)] + [Událost: minulý čas]',
  'Chyba: děj v pozadí (co probíhalo, jak to bylo) = dormía, estaba leyendo, hacía buen tiempo. Krátká událost, která ho přerušila = sonó, llegó, conocí.',
  [['1. Pozadí', 'Co se dělo?', 'any'], ['2. Událost', 'Co se stalo?', 'verb'], ['3. Zbytek', 'Co / Kdo?', 'any']]);
const I_REL = inf('[Kdo / Co + que / donde / lo que] + [Sloveso] + [Zbytek]',
  'Chyba: který = que (pro lidi i věci), kde = donde (bez čárky ve vztažné větě), to, co = lo que. S předložkou: con la que, en la que, al que.',
  [['1. Kdo / Co', 'O kom / čem?', 'noun'], ['2. Sloveso', 'Co dělá / je?', 'verb'], ['3. Zbytek', 'Jaký?', 'any']]);
const I_SE = inf('[Kde?] + [se + sloveso ve 3. osobě] + [Co?]',
  'Chyba: „se mluví, prodává se“ = se + 3. osoba. Sloveso se řídí věcí: se vende un piso, se venden pisos.',
  [['1. Kde?', 'Kde?', 'adj_prep'], ['2. se + sloveso', 'Co se dělá?', 'verb'], ['3. Co?', 'Co?', 'any']]);
const I_PLUS = inf('[Kdy?] + [había / habías… + příčestí] + [Zbytek]',
  'Chyba: děj, který proběhl ještě dřív než jiný minulý děj = había + příčestí (había salido, habíamos comido).',
  [['1. Kdy?', 'Kdy?', 'adj_prep'], ['2. había + příčestí', 'Co se stalo dřív?', 'verb'], ['3. Zbytek', 'Co?', 'any']]);
const I_IND = inf('[Dice / Dijo / Preguntó] + [que / si / qué… + věta]',
  'Chyba: v nepřímé řeči po minulém čase se čas posouvá: está → estaba, vendrá → vendría, ha comido → había comido. Otázka bez tázacího slova = si.',
  [['1. Kdo co řekl', 'Dijo / Preguntó', 'verb'], ['2. Obsah', 'Co řekl?', 'adj_prep']]);
const I_EMO = inf('[Pocit / pochybnost + que] + [Sloveso v subjunktivu] + [Zbytek]',
  'Chyba: po no creo que, me alegra que, es una pena que, tengo miedo de que a me molesta que jde subjunktiv.',
  [['1. Pocit', 'No creo que / Me alegra que', 'verb'], ['2. Subjunktiv', 'Co?', 'verb'], ['3. Zbytek', 'Co / Jak?', 'any']]);
const I_IMPSUBJ = inf('[Hlavní věta v minulosti + que] + [Subjunktiv minulý (-ra)] + [Zbytek]',
  'Chyba: když je hlavní věta v minulosti nebo podmiňovacím způsobu, subjunktiv má tvar na -ra: quería que vinieras, me dijo que esperara.',
  [['1. Hlavní věta', 'Quería que…', 'verb'], ['2. Subjunktiv -ra', 'Co?', 'verb'], ['3. Zbytek', 'Co?', 'any']]);
const I_SI2 = inf('[Si + subjunktiv -ra] + [Podmiňovací způsob -ía]',
  'Chyba: nereálná podmínka = si tuviera (nikdy „si tendría“), v hlavní větě tendría / iría / haría.',
  [['1. Si + -ra', 'Kdyby…', 'adj_prep'], ['2. Sloveso -ía', 'Co by?', 'verb'], ['3. Zbytek', 'Co?', 'any']]);
const I_SI3 = inf('[Si + hubiera + příčestí] + [habría + příčestí]',
  'Chyba: o minulosti, kterou už nejde změnit: si lo hubiera sabido, habría venido. „Si habría…“ je vždy chyba.',
  [['1. Si hubiera…', 'Kdyby býval…', 'adj_prep'], ['2. habría + příčestí', 'Co by býval?', 'verb'], ['3. Zbytek', 'Co?', 'any']]);
const I_PERIF = inf('[Sloveso + předložka] + [Infinitiv / -ando]',
  'Chyba: acabar de + infinitiv = právě jsem, dejar de = přestat, volver a = znovu, empezar a = začít, seguir / llevar + -ando = pořád, už (doba).',
  [['1. Vazba', 'Acabo de / Sigue…', 'verb'], ['2. Infinitiv / -ando', 'Co?', 'verb'], ['3. Zbytek', 'Kde / Jak dlouho?', 'any']]);
const I_PROB = inf('[Budoucí čas = asi, nejspíš] + [Zbytek]',
  'Chyba: dohad o přítomnosti = budoucí čas (estará enfermo = asi je nemocný), o minulosti = habrá + příčestí (habrá salido = asi odešel).',
  [['1. Sloveso', 'Asi…', 'verb'], ['2. Zbytek', 'Co / Kde?', 'any']]);
const I_CONC = inf('[Aunque / A pesar de / Sin embargo…] + [Hlavní věta]',
  'Chyba: aunque + oznamovací způsob = přestože (fakt), aunque + subjunktiv = i kdyby. A pesar de bez „que“ před podstatným jménem.',
  [['1. Přípustka', 'I když…', 'adj_prep'], ['2. Hlavní sloveso', 'Co?', 'verb'], ['3. Zbytek', 'Jaký?', 'any']]);
const I_SERESTAR = inf('[Kdo / Co] + [ser / estar] + [Jaký?]',
  'Chyba: ser = vlastnost, estar = stav. Es listo = je chytrý, está listo = je připravený. Es aburrido = je nudný, está aburrido = nudí se.',
  [['1. Kdo / Co', 'Kdo?', 'noun'], ['2. ser / estar', 'Je?', 'verb'], ['3. Jaký?', 'Jaký?', 'any']]);
const I_OJALA = inf('[Ojalá / Que / como si] + [Subjunktiv] + [Zbytek]',
  'Chyba: po ojalá, que (přání) a como si jde vždy subjunktiv: ojalá ganemos, que tengas un buen día, como si lo supiera.',
  [['1. Přání', 'Kéž / Ať…', 'any'], ['2. Subjunktiv', 'Co?', 'verb'], ['3. Zbytek', 'Co?', 'any']]);
const I_MIX = inf('[Si + hubiera… / Si + -ra] + [Podmiňovací způsob přítomný / minulý]',
  'Chyba: smíšená podmínka spojuje minulost s přítomností: si hubiera estudiado, ahora sería médico. V části po „si“ (kdyby) nikdy nestojí tvar na -ría.',
  [['1. Podmínka', 'Kdyby…', 'adj_prep'], ['2. Následek', 'Co by (teď)?', 'verb'], ['3. Zbytek', 'Co?', 'any']]);
const I_LO = inf('[Lo + přídavné jméno / Lo que…] + [es / fue] + [Zbytek]',
  'Chyba: „to důležité“ = lo importante (ne „el importante“), „to, co“ = lo que. Lo difícil que es = jak je to těžké.',
  [['1. Lo…', 'Co je…?', 'noun'], ['2. Sloveso', 'je / bylo', 'verb'], ['3. Zbytek', 'Co?', 'any']]);
const I_CUANTO = inf('[Cuanto más / tan … que / no solo … sino] + [Zbytek]',
  'Chyba: čím víc…, tím víc = cuanto más…, más…; tak … že = tan + přídavné jméno + que (tanto + podstatné jméno); nejen…, ale i = no solo…, sino también.',
  [['1. První část', 'Čím / tak…', 'adj_prep'], ['2. Druhá část', 'Tím / že…', 'any']]);
const I_CONJ = inf('[En cuanto / siempre que / a no ser que + subjunktiv] + [Hlavní věta]',
  'Chyba: en cuanto (jakmile), siempre que (pokud), a no ser que (ledaže), con tal de que (pokud) + subjunktiv o budoucnosti.',
  [['1. Spojka + subjunktiv', 'Jakmile / pokud…', 'adj_prep'], ['2. Hlavní sloveso', 'Co?', 'verb'], ['3. Zbytek', 'Co?', 'any']]);
const I_FORMAL = inf('[Zdvořilá forma (usted, quisiera, le ruego)] + [Zbytek]',
  'Chyba: ve formálním styku se vyká (usted = 3. osoba): le ruego que me llame, su respuesta. Quisiera = rád bych.',
  [['1. Zdvořilé sloveso', 'Quisiera / Le ruego…', 'verb'], ['2. Zbytek', 'Co?', 'any']]);
const I_PASS = inf('[Co?] + [ser + příčestí (rod a číslo!)] + [por + kdo?]',
  'Chyba: trpný rod = ser + příčestí, které se shoduje s podmětem (la novela fue escrita). Původce = por (ne „para“, ne „de“).',
  [['1. Co?', 'Co?', 'noun'], ['2. ser + příčestí', 'Bylo uděláno?', 'verb'], ['3. Kým / kdy?', 'por…', 'any']]);
const I_SEINV = inf('[Se + me / te / le… + sloveso] + [Co?]',
  'Chyba: nechtěná nehoda = se + komu + sloveso podle věci: se me olvidaron las llaves, se me rompió el vaso. Pořadí vždy se me, nikdy „me se“.',
  [['1. Se + komu + sloveso', 'Co se stalo?', 'verb'], ['2. Co?', 'Co?', 'noun']]);
const I_INF = inf('[De + infinitiv / Al + infinitiv / -ando / příčestí] + [Hlavní věta]',
  'Chyba: de haberlo sabido = kdybych byl věděl, al salir = při odchodu, siendo así = když je to tak. Po al a de je infinitiv, ne -ando.',
  [['1. Zkrácená věta', 'Kdyby / při…', 'adj_prep'], ['2. Hlavní sloveso', 'Co?', 'verb'], ['3. Zbytek', 'Co?', 'any']]);
const I_IDIOM = inf('[Sloveso] + [Ustálené spojení]',
  'Chyba: ustálená spojení se nepřekládají doslova – každé slovo musí být přesně jako ve frázi (tomar el pelo, costar un ojo de la cara).',
  [['1. Sloveso', 'Co?', 'verb'], ['2. Fráze', 'Jak se to říká?', 'any']]);
const I_CONECT = inf('[Spojovací výraz] + [Věta]',
  'Chyba: spojovací výrazy mají pevný tvar: por lo tanto, en primer lugar, al contrario, aun así (bez čárky), creo que (bez „de“).',
  [['1. Spojovací výraz', 'Jak navazuje?', 'adj_prep'], ['2. Sloveso', 'Co?', 'verb'], ['3. Zbytek', 'Co?', 'any']]);

const ES_B1_LEVELS: LessonNode[] = [
  esLevel(21, 'sec-3', 'B1', '21. Chci, abys…: subjunktiv', 'quiero que vengas, espero que estés bien', I_SUBJ, [
    ['Chci, abys přišel.', 'Quiero que:v|vengas:v', 'vienes:v|venir:v'],
    ['Doufám, že se máš dobře.', 'Espero que:v|estés:v|bien:a', 'estás:v|eres:v'],
    ['Moje máma chce, abych víc studoval.', 'Mi madre:n|quiere que:v|estudie:v|más:a', 'estudio:v|estudiar:v'],
    ['Je důležité, abychom přišli včas.', 'Es importante que:v|lleguemos:v|a tiempo:a', 'llegamos:v|llegar:v'],
    ['Potřebuju, abys mi pomohl.', 'Necesito que:v|me ayudes:v', 'me ayudas:v|ayudarme:v'],
    ['Učitel chce, abychom mluvili španělsky.', 'El profesor:n|quiere que:v|hablemos:v|español:n', 'hablamos:v|hablar:v'],
    ['Doufám, že zítra nebude pršet.', 'Espero que:v|mañana:a|no llueva:v', 'no llueve:v|no lloverá:v'],
    ['Nechci, abys odešel.', 'No quiero que:v|te vayas:v', 'te vas:v|irte:v'],
    ['Je možné, že má pravdu.', 'Es posible que:v|tenga:v|razón:n', 'tiene:v|tener:v'],
    ['Řekni mu, ať zavolá.', 'Dile que:v|llame:v', 'llama:v|llamar:v']
  ]),
  esLevel(22, 'sec-3', 'B1', '22. Až přijdeš…: cuando + subjunktiv', 'cuando llegues, para que puedas, hasta que', I_SUBJT, [
    ['Až přijdeš domů, zavolej mi.', 'Cuando llegues a casa:a|llámame:v', 'Cuando llegas a casa:a|me llama:v'],
    ['Až budu mít peníze, koupím si auto.', 'Cuando tenga dinero:a|me compraré:v|un coche:n', 'Cuando tendré dinero:a|me compré:v'],
    ['Dám ti klíč, abys mohl vejít.', 'Te doy:v|la llave:n|para que puedas entrar:a', 'para que puedes entrar:a|Te da:v'],
    ['Zavolám ti, jakmile to budu vědět.', 'Te llamaré:v|en cuanto lo sepa:a', 'en cuanto lo sé:a|Te llamé:v'],
    ['Odejdeme, než začne pršet.', 'Nos iremos:v|antes de que empiece a llover:a', 'antes de que empieza a llover:a|Nos fuimos:v'],
    ['Mluv pomalu, aby ti rozuměli.', 'Habla:v|despacio:a|para que te entiendan:a', 'para que te entienden:a|Hablas:v'],
    ['Až budeš ve Španělsku, napiš mi.', 'Cuando estés en España:a|escríbeme:v', 'Cuando estás en España:a|me escribió:v'],
    ['Počkám, dokud nepřijdeš.', 'Esperaré:v|hasta que vengas:a', 'hasta que vienes:a|Esperé:v'],
    ['Neodejdu, dokud mi to nevysvětlíš.', 'No me iré:v|hasta que me lo expliques:a', 'hasta que me lo explicas:a|No me fui:v'],
    ['Vysvětlím ti to, abys to pochopil.', 'Te lo explico:v|para que lo entiendas:a', 'para que lo entiendes:a|Te la explico:v']
  ]),
  esLevel(23, 'sec-3', 'B1', '23. Rád bych…: podmiňovací způsob', 'me gustaría, podrías, deberías', I_COND, [
    ['Rád bych cestoval po Jižní Americe.', 'Me gustaría:v|viajar:v|por Sudamérica:a', 'Me gustará:v|viajo:v'],
    ['Mohl bys mi pomoct?', 'Podrías:v|ayudarme:v', 'Podrás:v|me ayudar:v'],
    ['Měl bys jít k lékaři.', 'Deberías:v|ir:v|al médico:a', 'Debería:v|a el médico:a'],
    ['Na tvém místě bych to nekupoval.', 'Yo que tú:a|no lo compraría:v', 'no lo compraré:v|Yo como tú:a'],
    ['Dal bych si kávu.', 'Tomaría:v|un café:n', 'Tomarías:v|Tomé:v'],
    ['Bylo by lepší počkat.', 'Sería:v|mejor:a|esperar:v', 'Sea:v|esperando:v'],
    ['Kdo by to řekl?', 'Quién:a|lo diría:v', 'lo decería:v|Quien:a'],
    ['Chtěli bychom si rezervovat stůl.', 'Querríamos:v|reservar:v|una mesa:n', 'Querrían:v|reservamos:v'],
    ['Nevěděl bych, co dělat.', 'No sabría:v|qué hacer:a', 'No sabré:v|que hacer:a'],
    ['Moje sestra by ráda studovala medicínu.', 'A mi hermana:n|le gustaría:v|estudiar:v|medicina:n', 'les gustaría:v|estudia:v']
  ]),
  esLevel(24, 'sec-3', 'B1', '24. Rozkazy: abre, no abras', 'kladný a záporný rozkaz pro „ty“', I_IMPER, [
    ['Otevři okno.', 'Abre:v|la ventana:n', 'Abres:v|Abra:v'],
    ['Neotvírej okno.', 'No abras:v|la ventana:n', 'No abre:v|No abres:v'],
    ['Pojď sem.', 'Ven:v|aquí:a', 'Vienes:v|Viene:v'],
    ['Řekni mi pravdu.', 'Dime:v|la verdad:n', 'Me dice:v|Dice me:v'],
    ['Nic mu neříkej.', 'No le digas:v|nada:a', 'No le dices:v|Dile:v'],
    ['Udělej si úkoly.', 'Haz:v|los deberes:n', 'Hace:v|Haces:v'],
    ['Posaď se, prosím.', 'Siéntate:v|por favor:a', 'Te sientas:v|Siéntase:v'],
    ['Neboj se.', 'No tengas:v|miedo:n', 'No tienes:v|Ten:v'],
    ['Dej mi to hned.', 'Dámelo:v|ahora mismo:a', 'Me lo da:v|Dálo me:v'],
    ['Nezapomeň na klíče.', 'No te olvides:v|de las llaves:a', 'No te olvidas:v|de los llaves:a']
  ]),
  esLevel(25, 'sec-3', 'B1', '25. Dám ti to: te lo, se lo', 'dvě zájmena za sebou', I_PRON, [
    ['Dám ti to zítra.', 'Te lo:n|daré:v|mañana:a', 'Lo te:n|daría:v'],
    ['Pošlu jí to e-mailem.', 'Se lo:n|mandaré:v|por correo electrónico:a', 'Le lo:n|mandó:v'],
    ['Chci si to koupit.', 'Lo:n|quiero:v|comprar:v', 'Le:n|compro:v'],
    ['Marii? Ano, viděl jsem ji včera.', 'Sí:a|la:n|vi:v|ayer:a', 'le:n|vió:v'],
    ['Řekl jsem jim to.', 'Se lo:n|dije:v', 'Les lo:n|dijé:v'],
    ['Klíče? Nemám je.', 'No:a|las:n|tengo:v', 'los:n|tiene:v'],
    ['Můžeš mi to vysvětlit?', 'Me lo:n|puedes:v|explicar:v', 'Lo me:n|puedo:v'],
    ['Ten film (la película)? Ještě jsem ho neviděl.', 'Todavía no:a|la:n|he visto:v', 'lo:n|he veído:v'],
    ['Ten dárek ti koupím.', 'Te lo:n|compro:v', 'Lo te:n|compra:v'],
    ['Ty fotky? Ukaž mi je, prosím.', 'Enséñamelas:v|por favor:a', 'Enséñamelos:v|Enseñame las:v']
  ]),
  esLevel(26, 'sec-3', 'B1', '26. Pozadí a událost v minulosti', 'dormía, cuando sonó el teléfono', I_PRETIMP, [
    ['Když jsem spal, zazvonil telefon.', 'Mientras dormía:a|sonó:v|el teléfono:n', 'Mientras dormí:a|sonaba:v'],
    ['Četl jsem si, když přišel můj bratr.', 'Estaba leyendo:v|cuando llegó mi hermano:a', 'cuando llegaba mi hermano:a|Estuve leyendo:v'],
    ['Bylo hezky, a tak jsme šli na pláž.', 'Hacía buen tiempo:a|así que fuimos:v|a la playa:a', 'así que vamos:v|en la playa:a'],
    ['Když jsem byl v Madridu, poznal jsem Lucii.', 'Cuando estaba en Madrid:a|conocí:v|a Lucía:n', 'conozco:v|en Madrid:a'],
    ['Bylo mi dvacet, když jsem začal pracovat.', 'Tenía veinte años:a|cuando empecé:v|a trabajar:v', 'cuando empezaba:v|Tuve veinte años:a'],
    ['Pršelo, když jsme vycházeli z domu.', 'Llovía:v|cuando salimos de casa:a', 'Llueve:v|cuando saldremos de casa:a'],
    ['Zatímco vařila, poslouchala rádio.', 'Mientras cocinaba:a|escuchaba:v|la radio:n', 'escucha:v|Mientras cocinó:a'],
    ['Včera jsem potkal starého kamaráda.', 'Ayer:a|me encontré con:v|un viejo amigo:n', 'me encontraba con:v|una vieja amiga:n'],
    ['Ten dům byl velký a měl zahradu.', 'La casa:n|era:v|grande y tenía jardín:a', 'fue:v|grande y tuvo jardín:a'],
    ['Najednou někdo zaklepal na dveře.', 'De repente:a|alguien:n|llamó:v|a la puerta:a', 'llamaba:v|en la puerta:a']
  ]),
  esLevel(27, 'sec-3', 'B1', '27. Vztažné věty: que, donde, lo que', 'muž, který…; to, co…', I_REL, [
    ['To je muž, který bydlí vedle.', 'Es:v|el hombre:n|que vive al lado:a', 'quien vive al lado:a|cual vive al lado:a'],
    ['Kniha, kterou čtu, je zajímavá.', 'El libro que leo:n|es:v|interesante:a', 'El libro cual leo:n|está:v'],
    ['To je restaurace, kde jsme se poznali.', 'Es:v|el restaurante:n|donde nos conocimos:a', 'que nos conocimos:a|dónde nos conocimos:a'],
    ['Nerozumím tomu, co říkáš.', 'No:a|entiendo:v|lo que dices:a', 'que dices:a|el que dices:a'],
    ['Holka, se kterou mluvíš, je moje sestra.', 'La chica con la que hablas:n|es:v|mi hermana:n', 'La chica que hablas:n|está:v'],
    ['Město, ve kterém bydlím, je malé.', 'La ciudad en la que vivo:n|es:v|pequeña:a', 'La ciudad que vivo:n|pequeño:a'],
    ['Dělej, co chceš.', 'Haz:v|lo que quieras:a', 'que quieres:a|Hace:v'],
    ['Kamarád, kterému jsem psal, neodpověděl.', 'El amigo al que escribí:n|no contestó:v', 'El amigo que escribí:n|no contesta:v'],
    ['To je to, co potřebuju.', 'Es:v|lo que necesito:a', 'que necesito:a|lo cual necesito:a'],
    ['Lidé, kteří tu pracují, jsou milí.', 'Las personas que trabajan aquí:n|son:v|amables:a', 'Las personas quienes trabajan aquí:n|están:v']
  ]),
  esLevel(28, 'sec-3', 'B1', '28. Tady se mluví…: se + sloveso', 'se habla, se vende, se alquilan', I_SE, [
    ['Tady se mluví španělsky.', 'Aquí:a|se habla:v|español:n', 'se hablan:v|habla:v'],
    ['Prodává se byt.', 'Se vende:v|piso:n', 'Se venden:v|Vende:v'],
    ['Pronajímají se pokoje.', 'Se alquilan:v|habitaciones:n', 'Se alquila:v|Alquilan se:v'],
    ['Jak se to píše?', 'Cómo:a|se escribe:v', 'se escriben:v|Como:a', I_Q],
    ['Ve Španělsku se večeří pozdě.', 'En España:a|se cena:v|tarde:a', 'se cenan:v|cena:v'],
    ['Tady se nesmí parkovat.', 'Aquí:a|no se puede:v|aparcar:v', 'no se pueden:v|aparca:v'],
    ['Hledá se číšník.', 'Se busca:v|camarero:n', 'Se buscan:v|Busca:v'],
    ['Kde se kupují vstupenky?', 'Dónde:a|se compran:v|las entradas:n', 'se compra:v|Donde:a', I_Q],
    ['Říká se, že bude pršet.', 'Se dice:v|que va a llover:a', 'Se dicen:v|que va llover:a'],
    ['V téhle restauraci se dobře jí.', 'En este restaurante:a|se come:v|bien:a', 'se comen:v|bueno:a']
  ]),
  esLevel(29, 'sec-3', 'B1', '29. Už předtím: había salido', 'předminulý čas', I_PLUS, [
    ['Když jsem dorazil, vlak už odjel.', 'Cuando llegué:a|el tren:n|ya había salido:v', 'ya ha salido:v|ya salía:v'],
    ['Nikdy předtím jsem nebyl v Mexiku.', 'Nunca antes:a|había estado:v|en México:a', 'habría estado:v|había sido:v'],
    ['Řekla mi, že už jedla.', 'Me dijo:v|que ya había comido:a', 'que ya habría comido:a|que ya comía:a'],
    ['Zapomněl jsem, co jsi mi řekl.', 'Olvidé:v|lo que me habías dicho:a', 'lo que me habías decido:a|Olvidaba:v'],
    ['Film už začal, když jsme dorazili.', 'La película:n|ya había empezado:v|cuando llegamos:a', 'ya ha empezado:v|cuando llegábamos:a'],
    ['Nikdy jsem neviděl takové moře.', 'Nunca:a|había visto:v|un mar así:n', 'había veído:v|habías visto:v'],
    ['Byli unavení, protože pracovali celou noc.', 'Estaban cansados:a|porque habían trabajado:v|toda la noche:a', 'porque han trabajado:v|todo la noche:a'],
    ['Už jsme se najedli, když zavolal.', 'Ya:a|habíamos comido:v|cuando llamó:a', 'hemos comido:v|cuando llamaba:a'],
    ['Nevěděl jsem, že ses přestěhoval.', 'No sabía:v|que te habías mudado:a', 'que te has mudado:a|No sé:v'],
    ['Uvědomil jsem si, že jsem zapomněl klíče.', 'Me di cuenta de:v|que había olvidado las llaves:a', 'que he olvidado las llaves:a|Me daba cuenta de:v']
  ]),
  esLevel(30, 'sec-3', 'B1', '30. Řekl, že…: nepřímá řeč', 'dice que, dijo que, preguntó si', I_IND, [
    ['Říká, že je unavený.', 'Dice:v|que está cansado:a', 'que es cansado:a|Dijo:v'],
    ['Řekla, že přijde zítra.', 'Dijo:v|que vendría mañana:a', 'que vendrías mañana:a|Dice:v'],
    ['Ptá se, kde bydlíš.', 'Pregunta:v|dónde vives:a', 'donde vives:a|Preguntó:v'],
    ['Řekl mi, že má hlad.', 'Me dijo:v|que tenía hambre:a', 'que tuvo hambre:a|Me dice:v'],
    ['Zeptala se mě, jestli mluvím španělsky.', 'Me preguntó:v|si hablaba español:a', 'que hablaba español:a|Me pregunta:v'],
    ['Řekli, že už jedli.', 'Dijeron:v|que ya habían comido:a', 'que ya han comido:a|Dicen:v'],
    ['Píše, že se mu Madrid líbí.', 'Escribe:v|que le gusta Madrid:a', 'que le gustan Madrid:a|Escribió:v'],
    ['Řekl mi, ať na něj počkám.', 'Me dijo:v|que lo esperara:a', 'que lo espero:a|Me dice:v'],
    ['Ptali se, v kolik začíná koncert.', 'Preguntaron:v|a qué hora empezaba el concierto:a', 'a que hora empezaba el concierto:a|Preguntan:v'],
    ['Myslel jsem, že jsi doma.', 'Pensaba:v|que estabas en casa:a', 'que eras en casa:a|Pienso:v']
  ])
];

const ES_B2_LEVELS: LessonNode[] = [
  esLevel(31, 'sec-4', 'B2', '31. Nemyslím si, že…: pocity a pochybnosti', 'no creo que, me alegra que, es una pena que', I_EMO, [
    ['Nemyslím si, že má pravdu.', 'No creo que:v|tenga:v|razón:n', 'tiene:v|tener:v'],
    ['Mám radost, že jsi přišel.', 'Me alegra que:v|hayas venido:v', 'has venido:v|habías venido:v'],
    ['Je škoda, že nemůžeš přijít.', 'Es una pena que:v|no puedas:v|venir:v', 'no puedes:v|vienes:v'],
    ['Nejsem si jistý, že to funguje.', 'No estoy seguro de que:v|funcione:v', 'funciona:v|funcionará:v'],
    ['Vadí mi, když lidi křičí.', 'Me molesta que:v|la gente:n|grite:v', 'grita:v|gritan:v'],
    ['Je divné, že ještě nevolal.', 'Es raro que:v|todavía no:a|haya llamado:v', 'ha llamado:v|llamó:v'],
    ['Bojím se, že bude příliš pozdě.', 'Tengo miedo de que:v|sea:v|demasiado tarde:a', 'es:v|esté:v'],
    ['Nemyslím si, že přijdou.', 'No creo que:v|vengan:v', 'vienen:v|vendrán:v'],
    ['Je normální, že jsi nervózní.', 'Es normal que:v|estés:v|nervioso:a', 'estás:v|eres:v'],
    ['Nelíbí se mi, že lžeš.', 'No me gusta que:v|mientas:v', 'mientes:v|mentir:v']
  ]),
  esLevel(32, 'sec-4', 'B2', '32. Chtěl jsem, abys…: quería que vinieras', 'minulý subjunktiv -ra', I_IMPSUBJ, [
    ['Chtěl jsem, abys přišel.', 'Quería que:v|vinieras:v', 'vengas:v|venías:v'],
    ['Řekla mi, abych počkal.', 'Me dijo que:v|esperara:v', 'esperaba:v|esperé:v'],
    ['Bylo nutné, abychom odešli.', 'Era necesario que:v|nos fuéramos:v', 'nos vayamos:v|nos íbamos:v'],
    ['Požádal jsem ho, aby mi pomohl.', 'Le pedí que:v|me ayudara:v', 'me ayude:v|me ayudaba:v'],
    ['Nechtěli, abychom to věděli.', 'No querían que:v|lo supiéramos:v', 'lo sepamos:v|lo sabíamos:v'],
    ['Učitel nám řekl, abychom mluvili španělsky.', 'El profesor:n|nos dijo que:v|habláramos:v|español:n', 'hablemos:v|hablábamos:v'],
    ['Doufal jsem, že bude hezky.', 'Esperaba que:v|hiciera:v|buen tiempo:n', 'haga:v|hacía:v'],
    ['Bylo by lepší, kdybys zůstal.', 'Sería mejor que:v|te quedaras:v', 'te quedes:v|te quedabas:v'],
    ['Dal mi peníze, abych si koupil vstupenku.', 'Me dio:v|dinero:n|para que comprara:a|la entrada:n', 'para que compre:a|para comprara:a'],
    ['Nebylo možné, aby přišel včas.', 'No era posible que:v|llegara:v|a tiempo:a', 'llegue:v|llegaba:v']
  ]),
  esLevel(33, 'sec-4', 'B2', '33. Kdybych měl…: si tuviera', 'nereálná podmínka', I_SI2, [
    ['Kdybych měl čas, četl bych víc.', 'Si tuviera tiempo:a|leería:v|más:a', 'Si tendría tiempo:a|leía:v'],
    ['Kdybych byl tebou, vzal bych tu práci.', 'Si yo fuera tú:a|aceptaría:v|el trabajo:n', 'Si yo sería tú:a|acepto:v'],
    ['Kdybychom vyhráli v loterii, cestovali bychom.', 'Si ganáramos la lotería:a|viajaríamos:v', 'Si ganaríamos la lotería:a|viajábamos:v'],
    ['Co bys dělal, kdybys byl bohatý?', 'Qué harías:v|si fueras rico:a', 'si serías rico:a|Qué hacías:v'],
    ['Kdyby nepršelo, šli bychom ven.', 'Si no lloviera:a|saldríamos:v', 'Si no llovería:a|salimos:v'],
    ['Kdybys víc studoval, udělal bys zkoušku.', 'Si estudiaras más:a|aprobarías:v', 'Si estudiarías más:a|apruebas:v'],
    ['Kdybych uměl vařit, vařil bych každý den.', 'Si supiera cocinar:a|cocinaría:v|todos los días:a', 'Si sabría cocinar:a|cocino:v'],
    ['Kdyby tu byla, pomohla by nám.', 'Si estuviera aquí:a|nos ayudaría:v', 'Si estaría aquí:a|nos ayuda:v'],
    ['Kdybych měl auto, jel bych k moři.', 'Si tuviera coche:a|iría:v|al mar:a', 'Si tengo coche:a|iré:v'],
    ['Kdyby to bylo levnější, koupil bych to.', 'Si fuera más barato:a|lo compraría:v', 'Si sería más barato:a|lo compré:v']
  ]),
  esLevel(34, 'sec-4', 'B2', '34. Kdybych to býval věděl…', 'si lo hubiera sabido, habría venido', I_SI3, [
    ['Kdybych to býval věděl, byl bych přišel.', 'Si lo hubiera sabido:a|habría venido:v', 'Si lo habría sabido:a|había venido:v'],
    ['Kdybys mi býval zavolal, byl bych ti pomohl.', 'Si me hubieras llamado:a|te habría ayudado:v', 'Si me habrías llamado:a|te había ayudado:v'],
    ['Kdybychom vyrazili dřív, nebyli bychom přišli pozdě.', 'Si hubiéramos salido antes:a|no habríamos llegado:v|tarde:a', 'Si habríamos salido antes:a|no hemos llegado:v'],
    ['Kdyby se byl učil, byl by zkoušku udělal.', 'Si hubiera estudiado:a|habría aprobado:v', 'Si habría estudiado:a|había aprobado:v'],
    ['Kdyby nebylo pršelo, byli bychom šli na pláž.', 'Si no hubiera llovido:a|habríamos ido:v|a la playa:a', 'Si no habría llovido:a|habíamos ido:v'],
    ['Já bych to (tehdy) neudělal.', 'Yo:n|no lo habría hecho:v', 'no lo habría hacido:v|no lo había hecho:v'],
    ['Kdybys tam byl býval, byl bys to viděl.', 'Si hubieras estado allí:a|lo habrías visto:v', 'Si habrías estado allí:a|lo habrías veído:v'],
    ['Co bys byl udělal, kdyby ti to řekla?', 'Qué habrías hecho:v|si te lo hubiera dicho:a', 'si te lo habría dicho:a|Qué habías hecho:v'],
    ['Kdyby mi byli pomohli, byl bych skončil dřív.', 'Si me hubieran ayudado:a|habría terminado:v|antes:a', 'Si me habrían ayudado:a|había terminado:v'],
    ['Kdybych si byl vzal deštník, nebyl bych zmokl.', 'Si hubiera cogido el paraguas:a|no me habría mojado:v', 'Si habría cogido el paraguas:a|no me había mojado:v']
  ]),
  esLevel(35, 'sec-4', 'B2', '35. Právě jsem…, přestal jsem…', 'acabar de, dejar de, volver a, llevar + -ando', I_PERIF, [
    ['Právě jsem přišel.', 'Acabo de:v|llegar:v', 'Acabo:v|llegado:v'],
    ['Přestal jsem kouřit.', 'He dejado de:v|fumar:v', 'He dejado:v|fumando:v'],
    ['Pořád pracuje ve stejné firmě.', 'Sigue:v|trabajando:v|en la misma empresa:a', 'trabajar:v|Sigue de:v'],
    ['Znovu mi zavolal.', 'Volvió a:v|llamarme:v', 'Volvió:v|llamándome:v'],
    ['Začalo pršet.', 'Empezó a:v|llover:v', 'Empezó:v|lloviendo:v'],
    ['Španělštinu se učím už dva roky.', 'Llevo:v|dos años:a|estudiando:v|español:n', 'estudiar:v|Hago:v'],
    ['Chystám se odejít.', 'Estoy a punto de:v|salir:v', 'Estoy a punto:v|saliendo:v'],
    ['Povídali jsme si dál celou noc.', 'Seguimos:v|hablando:v|toda la noche:a', 'hablar:v|todo la noche:a'],
    ['Obvykle vstávám v sedm.', 'Suelo:v|levantarme:v|a las siete:a', 'Suelo de:v|levantándome:v'],
    ['Zrovna jsem ti chtěl zavolat.', 'Iba a:v|llamarte:v|ahora mismo:a', 'Fui a:v|llamándote:v']
  ]),
  esLevel(36, 'sec-4', 'B2', '36. Asi, nejspíš: estará, habrá salido', 'budoucí čas pro dohad a habré terminado', I_PROB, [
    ['V pět už budu mít hotovo.', 'A las cinco:a|ya habré terminado:v', 'ya habría terminado:v|ya he terminado:v'],
    ['Bude asi deset hodin.', 'Serán:v|las diez:n', 'Son:v|Será:v'],
    ['Asi je nemocný.', 'Estará:v|enfermo:a', 'Será:v|Está:v'],
    ['Asi už odešli.', 'Ya:a|se habrán ido:v', 'se habrían ido:v|se han ido:v'],
    ['Do zítřka to budu mít hotové.', 'Para mañana:a|lo habré terminado:v', 'lo habría terminado:v|lo terminaba:v'],
    ['Kdo to asi může být?', 'Quién:a|será:v', 'Quien:a|es:v', I_Q],
    ['Asi měla hodně práce.', 'Habrá tenido:v|mucho trabajo:n', 'Habré tenido:v|mucha trabajo:n'],
    ['Bude mu asi tak čtyřicet.', 'Tendrá:v|unos cuarenta años:n', 'Tendré:v|unas cuarenta años:n'],
    ['Kde asi jsou moje klíče?', 'Dónde:a|estarán:v|mis llaves:n', 'Donde:a|serán:v', I_Q],
    ['Za rok už budeme bydlet v Madridu.', 'Dentro de un año:a|ya estaremos viviendo:v|en Madrid:a', 'ya estaríamos viviendo:v|hace un año:a']
  ]),
  esLevel(37, 'sec-4', 'B2', '37. I když…, přesto…', 'aunque, a pesar de, sin embargo', I_CONC, [
    ['I kdyby pršelo, půjdu ven.', 'Aunque llueva:a|saldré:v', 'Aunque lloverá:a|saldría:v'],
    ['Přestože je bohatý, není šťastný.', 'Aunque es rico:a|no es:v|feliz:a', 'no son:v|Aunque está rico:a'],
    ['Navzdory dešti jsme hráli.', 'A pesar de la lluvia:a|jugamos:v', 'A pesar la lluvia:a|jugaremos:v'],
    ['Je to drahé, ale stojí to za to.', 'Es caro:a|pero vale:v|la pena:n', 'pero valga:v|el pena:n'],
    ['Mám málo času, přesto ti pomůžu.', 'Tengo poco tiempo:a|sin embargo te ayudaré:v', 'sin embargo te ayudaría:v|Tengo pocos tiempo:a'],
    ['Ať se stane cokoli, zavolej mi.', 'Pase lo que pase:a|llámame:v', 'Pasa lo que pasa:a|me llamó:v'],
    ['I když jsem unavený, dokončím to.', 'Aunque estoy cansado:a|lo terminaré:v', 'Aunque soy cansado:a|lo terminaría:v'],
    ['Ačkoli se snažil, nepovedlo se mu to.', 'Aunque lo intentó:a|no lo consiguió:v', 'Aunque lo intente:a|no lo consigue:v'],
    ['Ať řekneš cokoli, názor nezměním.', 'Digas lo que digas:a|no cambiaré:v|de opinión:a', 'Dices lo que dices:a|de opinion:a'],
    ['Je to sice těžké, ale možné.', 'Aunque es difícil:a|es:v|posible:a', 'Aunque es difíciles:a|está:v']
  ]),
  esLevel(38, 'sec-4', 'B2', '38. Ser × estar mění význam', 'es listo × está listo, trpný rod', I_SERESTAR, [
    ['Je chytrý.', 'Es:v|listo:a', 'Está:v|lista:a'],
    ['Jsem připravený.', 'Estoy:v|listo:a', 'Soy:v|preparando:a'],
    ['Ten film je nudný.', 'La película:n|es:v|aburrida:a', 'son:v|aburrido:a'],
    ['Nudím se.', 'Estoy:v|aburrido:a', 'Soy:v|aburriendo:a'],
    ['Ta polévka je výborná.', 'La sopa:n|está:v|riquísima:a', 'son:v|riquísimo:a'],
    ['Jeho rodina je bohatá.', 'Su familia:n|es:v|rica:a', 'está:v|rico:a'],
    ['Ten dům byl postaven v roce 1900.', 'La casa:n|fue construida:v|en 1900:a', 'estaba construida:v|fue construido:v'],
    ['Okno je otevřené.', 'La ventana:n|está:v|abierta:a', 'es:v|abierto:a'],
    ['Ten člověk je velmi otevřený.', 'Esa persona:n|es:v|muy abierta:a', 'está:v|muy abierto:a'],
    ['Koncert bude v parku.', 'El concierto:n|será:v|en el parque:a', 'estará:v|en la parque:a']
  ]),
  esLevel(39, 'sec-4', 'B2', '39. Řekl, že zavolá: posun časů', 'nepřímá řeč v minulosti', I_IND, [
    ['Řekl, že zavolá.', 'Dijo:v|que llamaría:a', 'que llamaba:a|Dice:v'],
    ['Řekla mi, že tam nikdy nebyla.', 'Me dijo:v|que nunca había estado allí:a', 'que nunca ha estado allí:a|Me dice:v'],
    ['Zeptal se mě, co budu dělat.', 'Me preguntó:v|qué haría:a', 'que haría:a|Me pregunta:v'],
    ['Slíbili, že to dokončí do pátku.', 'Prometieron:v|que lo terminarían para el viernes:a', 'que lo terminaran para el viernes:a|Prometen:v'],
    ['Vysvětlila, že je nemocná.', 'Explicó:v|que estaba enferma:a', 'que era enferma:a|Explica:v'],
    ['Požádal mě, abych mu pomohl.', 'Me pidió:v|que lo ayudara:a', 'que lo ayudo:a|Me pide:v'],
    ['Ptala se, jestli jsem už jedl.', 'Preguntó:v|si ya había comido:a', 'si ya he comido:a|Pregunta:v'],
    ['Řekli nám, ať nečekáme.', 'Nos dijeron:v|que no esperáramos:a', 'que no esperamos:a|Nos dicen:v'],
    ['Myslel jsem, že přijdeš.', 'Pensé:v|que vendrías:a', 'que vienes:a|Pienso:v'],
    ['Napsala, že se jí po nás stýská.', 'Escribió:v|que nos echaba de menos:a', 'que nos echaba de menor:a|Escribe:v']
  ]),
  esLevel(40, 'sec-4', 'B2', '40. Kéž by…, jako by…', 'ojalá, que tengas, como si', I_OJALA, [
    ['Kéž by tu byl.', 'Ojalá:a|estuviera aquí:v', 'estaría aquí:v|está aquí:v'],
    ['Snad zítra nebude pršet.', 'Ojalá:a|mañana no llueva:v', 'mañana no lloverá:v|mañana no llueve:v'],
    ['Mluví, jako by všechno věděl.', 'Habla:v|como si lo supiera todo:a', 'como si lo sabe todo:a|como si lo sabría todo:a'],
    ['Kéž bych měl víc času.', 'Ojalá:a|tuviera más tiempo:v', 'tendría más tiempo:v|tengo más tiempo:v'],
    ['Dívá se na mě, jako by mě neznal.', 'Me mira:v|como si no me conociera:a', 'como si no me conoce:a|Me miro:v'],
    ['Kéž bych to byl věděl.', 'Ojalá:a|lo hubiera sabido:v', 'lo habría sabido:v|lo había sabido:v'],
    ['Ať se ti daří!', 'Que te vaya:v|bien:a', 'Que te va:v|bueno:a'],
    ['Ať máš hezký den!', 'Que tengas:v|un buen día:n', 'Que tienes:v|un bueno día:n'],
    ['Choval se, jako by se nic nestalo.', 'Se comportó:v|como si no hubiera pasado nada:a', 'como si no ha pasado nada:a|Se comporta:v'],
    ['Doufejme, že vyhrajeme.', 'Ojalá:a|ganemos:v', 'ganamos:v|ganaremos:v']
  ])
];

const ES_C1_LEVELS: LessonNode[] = [
  esLevel(41, 'sec-5', 'C1', '41. Smíšené podmínky', 'si hubiera estudiado, ahora sería…', I_MIX, [
    ['Kdybych byl studoval medicínu, byl bych teď lékař.', 'Si hubiera estudiado medicina:a|ahora sería:v|médico:n', 'ahora habría sido:v|Si habría estudiado medicina:a'],
    ['Kdyby nebyl tak líný, už by to měl hotové.', 'Si no fuera tan perezoso:a|ya lo habría terminado:v', 'Si no sería tan perezoso:a|ya lo terminaba:v'],
    ['Kdybych byl tehdy vzal tu práci, bydlel bych teď v Barceloně.', 'Si hubiera aceptado aquel trabajo:a|ahora viviría:v|en Barcelona:a', 'Si aceptaría aquel trabajo:a|ahora habría vivido:v'],
    ['Kdybys mě byl poslechl, neměl bys teď problémy.', 'Si me hubieras escuchado:a|ahora no tendrías:v|problemas:n', 'Si me escucharías:a|ahora no tienes:v'],
    ['Kdyby uměla anglicky, byla by to místo dostala.', 'Si supiera inglés:a|habría conseguido:v|el puesto:n', 'Si sabría inglés:a|había conseguido:v'],
    ['Kdybychom nebyli zmeškali vlak, byli bychom už doma.', 'Si no hubiéramos perdido el tren:a|ya estaríamos:v|en casa:a', 'Si no habríamos perdido el tren:a|ya estábamos:v'],
    ['Kdyby mi na tom nezáleželo, neříkal bych ti to.', 'Si no me importara:a|no te lo diría:v', 'Si no me importaría:a|no te lo dije:v'],
    ['Kdyby nebylo pršelo, byli bychom teď na pláži.', 'Si no hubiera llovido:a|ahora estaríamos:v|en la playa:a', 'Si no habría llovido:a|ahora estábamos:v'],
    ['Kdybych byl bohatší, byl bych ten dům koupil už loni.', 'Si fuera más rico:a|habría comprado:v|esa casa el año pasado:n', 'Si sería más rico:a|compraría:v'],
    ['Kdyby mi byl řekl pravdu, teď bych mu věřil.', 'Si me hubiera dicho la verdad:a|ahora le creería:v', 'Si me habría dicho la verdad:a|ahora le creía:v']
  ]),
  esLevel(42, 'sec-5', 'C1', '42. Lo importante es…, lo que necesito…', 'důraz pomocí lo', I_LO, [
    ['Důležité je, abys byl šťastný.', 'Lo importante:n|es:v|que seas feliz:a', 'El importante:n|que eres feliz:a'],
    ['Co potřebuju, je klid.', 'Lo que necesito:n|es:v|tranquilidad:n', 'Que necesito:n|está:v'],
    ['Nejhorší bylo čekání.', 'Lo peor:n|fue:v|la espera:n', 'El peor:n|estuvo:v'],
    ['Nevíš, jak je to těžké.', 'No sabes:v|lo difícil que es:a', 'cómo difícil que es:a|No sabe:v'],
    ['Byl to on, kdo to rozbil.', 'Fue él:v|quien lo rompió:a', 'que lo rompió:a|Fue ella:v'],
    ['Zajímavé je, že nikdo nic neviděl.', 'Lo curioso:n|es:v|que nadie vio nada:a', 'El curioso:n|que nadie no vio nada:a'],
    ['Co mě štve, je jeho arogance.', 'Lo que me molesta:n|es:v|su arrogancia:n', 'Que me molesta:n|está:v'],
    ['Překvapilo mě, jak rychle mluví.', 'Me sorprendió:v|lo rápido que habla:a', 'lo rápido que hable:a|Me sorprende:v'],
    ['Tam, kde bydlím, je klid.', 'Donde vivo:a|hay:v|tranquilidad:n', 'Dónde vivo:a|es:v'],
    ['Nejlepší na tom je cena.', 'Lo mejor:n|es:v|el precio:n', 'El mejor:n|está:v']
  ]),
  esLevel(43, 'sec-5', 'C1', '43. Čím víc…, tím víc', 'cuanto más, tan … que, no solo … sino', I_CUANTO, [
    ['Čím víc studuješ, tím víc víš.', 'Cuanto más estudias:a|más:a|sabes:v', 'Tanto más estudias:a|sabe:v'],
    ['Čím dřív, tím líp.', 'Cuanto antes:a|mejor:a', 'Cuanto más antes:a|más mejor:a'],
    ['Čím je starší, tím je moudřejší.', 'Cuanto mayor es:a|más sabio:a|es:v', 'Cuanto más mayor es:a|está:v'],
    ['Čím méně jíš, tím větší máš hlad.', 'Cuanto menos comes:a|más hambre:n|tienes:v', 'Cuanto menos come:a|tiene:v'],
    ['Čím víc o tom přemýšlím, tím míň tomu rozumím.', 'Cuanto más lo pienso:a|menos:a|lo entiendo:v', 'Cuanto más le pienso:a|lo entiende:v'],
    ['Mám tolik práce, že nemám na nic čas.', 'Tengo:v|tanto trabajo:n|que no tengo tiempo para nada:a', 'tan trabajo:n|que no tengo tiempo por nada:a'],
    ['Byl tak unavený, že hned usnul.', 'Estaba:v|tan cansado:a|que se durmió enseguida:a', 'tanto cansado:a|Era:v'],
    ['Mluví tak rychle, že mu nerozumím.', 'Habla:v|tan rápido:a|que no lo entiendo:a', 'tanto rápido:a|Hable:v'],
    ['Je nejen chytrá, ale i pracovitá.', 'No solo:a|es:v|lista:a|sino también trabajadora:a', 'pero también trabajadora:a|está:v'],
    ['Buď přijdeš ty, nebo půjdu já.', 'O vienes tú:a|o voy:v|yo:n', 'Ni vienes tú:a|vengo:v']
  ]),
  esLevel(44, 'sec-5', 'C1', '44. Jakmile, pokud, ledaže', 'en cuanto, siempre que, a no ser que', I_CONJ, [
    ['Jakmile dorazím, napíšu ti.', 'En cuanto llegue:a|te escribiré:v', 'En cuanto llegaré:a|te escribí:v'],
    ['Pomůžu ti, pokud mi to vysvětlíš.', 'Te ayudaré:v|siempre que me lo expliques:a', 'siempre que me lo explicas:a|Te ayudé:v'],
    ['Přijdu, ledaže by pršelo.', 'Iré:v|a no ser que llueva:a', 'a no ser que llueve:a|Fui:v'],
    ['Půjčím ti to, pokud mi to vrátíš.', 'Te lo presto:v|con tal de que me lo devuelvas:a', 'con tal de que me lo devuelves:a|Te la presto:v'],
    ['Pokaždé, když ho vidím, směje se.', 'Siempre que lo veo:a|se ríe:v', 'Siempre que lo vea:a|se reía:v'],
    ['Sotva jsme dojedli, odešel.', 'Apenas terminamos de comer:a|se fue:v', 'Apenas terminemos de comer:a|se iba:v'],
    ['Odjedeme, jakmile bude hotovo.', 'Nos iremos:v|en cuanto esté listo:a', 'en cuanto está listo:a|Nos fuimos:v'],
    ['Nikam nepůjdeš, dokud si neuklidíš pokoj.', 'No saldrás:v|hasta que ordenes tu habitación:a', 'hasta que ordenas tu habitación:a|No saliste:v'],
    ['Uvidíme se v pondělí, pokud se nic nestane.', 'Nos vemos:v|el lunes:a|salvo que pase algo:a', 'salvo que pasa algo:a|en el lunes:a'],
    ['Jakmile budeš znát výsledky, dej mi vědět.', 'En cuanto sepas los resultados:a|avísame:v', 'En cuanto sabes los resultados:a|me avisó:v']
  ]),
  esLevel(45, 'sec-5', 'C1', '45. Formální španělština', 'quisiera, le ruego, sería tan amable', I_FORMAL, [
    ['Rád bych si rezervoval pokoj.', 'Quisiera:v|reservar:v|una habitación:n', 'Quisiero:v|reservo:v'],
    ['Prosím vás, abyste mi zavolal.', 'Le ruego que:v|me llame:v', 'me llama:v|me llamas:v'],
    ['Byl byste tak laskav a pomohl mi?', 'Sería usted tan amable de:v|ayudarme:v', 'Serías usted tan amable de:v|me ayuda:v'],
    ['Dovolte, abych se představil.', 'Permítame:v|presentarme:v', 'Permite me:v|me presento:v'],
    ['Těším se na vaši odpověď.', 'Quedo a la espera de:v|su respuesta:n', 'Quedo esperando de:v|tu respuesta:n'],
    ['Omluvte prosím potíže.', 'Disculpe:v|las molestias:n', 'Disculpa:v|los molestias:n'],
    ['Mohl byste mi říct, kde je nádraží?', 'Podría decirme:v|dónde está la estación:a', 'Podrías decirme:v|donde está la estación:a'],
    ['Bylo by možné změnit termín?', 'Sería posible:v|cambiar la cita:a', 'Serías posible:v|cambiando la cita:a'],
    ['Děkuji vám za pozornost.', 'Le agradezco:v|su atención:n', 'Te agradezco:v|tu atención:n'],
    ['Dovoluji si vám připomenout, že lhůta končí zítra.', 'Me permito:v|recordarle que:a|el plazo termina mañana:a', 'recordarte que:a|Me permití:v']
  ]),
  esLevel(46, 'sec-5', 'C1', '46. Trpný rod: fue escrita por…', 'ser + příčestí + por', I_PASS, [
    ['Ten román napsal Cervantes.', 'La novela:n|fue escrita:v|por Cervantes:a', 'fue escrito:v|de Cervantes:a'],
    ['Most byl postaven v roce 1990.', 'El puente:n|fue construido:v|en 1990:a', 'fue construida:v|estuvo construido:v'],
    ['Zákon byl schválen parlamentem.', 'La ley:n|fue aprobada:v|por el Parlamento:a', 'fue aprobado:v|para el Parlamento:a'],
    ['Výsledky budou zveřejněny zítra.', 'Los resultados:n|serán publicados:v|mañana:a', 'serán publicadas:v|estarán publicando:v'],
    ['Zloděj byl zatčen policií.', 'El ladrón:n|fue detenido:v|por la policía:a', 'fue detenida:v|para la policía:a'],
    ['Obraz byl prodán za milion eur.', 'El cuadro:n|fue vendido:v|por un millón de euros:a', 'fue vendida:v|para un millón de euros:a'],
    ['Projekt byl zrušen kvůli nedostatku peněz.', 'El proyecto:n|fue cancelado:v|por falta de dinero:a', 'fue cancelada:v|para falta de dinero:a'],
    ['Rozhodnutí bylo přijato jednomyslně.', 'La decisión:n|fue tomada:v|por unanimidad:a', 'fue tomado:v|de unanimidad:a'],
    ['Dopis byl doručen včas.', 'La carta:n|fue entregada:v|a tiempo:a', 'fue entregado:v|al tiempo:a'],
    ['Muzeum ročně navštíví milion lidí.', 'El museo:n|es visitado:v|por un millón de personas al año:a', 'es visitada:v|para un millón de personas al año:a']
  ]),
  esLevel(47, 'sec-5', 'C1', '47. Nechtěně: se me olvidó', 'se + me / te / le + sloveso', I_SEINV, [
    ['Zapomněl jsem klíče.', 'Se me olvidaron:v|las llaves:n', 'Se me olvidó:v|Me se olvidaron:v'],
    ['Rozbila se mi sklenice.', 'Se me rompió:v|el vaso:n', 'Se me rompieron:v|Me se rompió:v'],
    ['Spadl mi mobil.', 'Se me cayó:v|el móvil:n', 'Me cayó:v|Se me cayeron:v'],
    ['Ztratily se mu peníze.', 'Se le perdió:v|el dinero:n', 'Se le perdieron:v|Le se perdió:v'],
    ['Došlo nám mléko.', 'Se nos acabó:v|la leche:n', 'Se nos acabaron:v|Nos se acabó:v'],
    ['Napadla mě skvělá myšlenka.', 'Se me ocurrió:v|una idea genial:n', 'Me ocurrió:v|Se me ocurrieron:v'],
    ['Připálilo se ti jídlo.', 'Se te quemó:v|la comida:n', 'Se te quemaron:v|Te se quemó:v'],
    ['Ujel nám autobus.', 'Se nos escapó:v|el autobús:n', 'Se nos escaparon:v|Nos escapó:v'],
    ['Vybila se mi baterie.', 'Se me ha acabado:v|la batería:n', 'Se me han acabado:v|Me se ha acabado:v'],
    ['Dětem se vylilo mléko.', 'A los niños:n|se les cayó:v|la leche:n', 'se le cayó:v|se les cayeron:v']
  ]),
  esLevel(48, 'sec-5', 'C1', '48. Zkrácené věty: al salir, de haberlo sabido', 'infinitiv, -ando a příčestí místo vedlejší věty', I_INF, [
    ['Kdybych to býval věděl, nepřišel bych.', 'De haberlo sabido:a|no habría venido:v', 'De haberlo sabiendo:a|no había venido:v'],
    ['Když je to tak, souhlasím.', 'Siendo así:a|estoy de acuerdo:v', 'Estando así:a|soy de acuerdo:v'],
    ['Po skončení schůze všichni odešli.', 'Terminada la reunión:a|todos se fueron:v', 'Terminado la reunión:a|todos se iban:v'],
    ['Ve spěchu jsem zapomněl peněženku.', 'Con las prisas:a|olvidé:v|la cartera:n', 'En las prisas:a|olvidaba:v'],
    ['Když budeš trénovat, zlepšíš se.', 'Entrenando:a|mejorarás:v', 'Entrenar:a|mejorarías:v'],
    ['Hned jak dorazil, začal pracovat.', 'Nada más llegar:a|empezó a trabajar:v', 'Nada más llegando:a|empezaba a trabajar:v'],
    ['Kdyby ses víc snažil, dokázal bys to.', 'De esforzarte más:a|lo conseguirías:v', 'De esforzándote más:a|lo conseguirás:v'],
    ['Při odchodu zhasni světlo.', 'Al salir:a|apaga:v|la luz:n', 'Al saliendo:a|apagaste:v'],
    ['Když jsem uviděl tu zprávu, zavolal jsem jí.', 'Al ver la noticia:a|la llamé:v', 'Al viendo la noticia:a|le llamaba:v'],
    ['Vzhledem k situaci zůstaneme doma.', 'Dada la situación:a|nos quedaremos:v|en casa:a', 'Dado la situación:a|nos quedaríamos:v']
  ]),
  esLevel(49, 'sec-5', 'C1', '49. Ustálená spojení', 'estar en las nubes, tomar el pelo…', I_IDIOM, [
    ['Je duchem nepřítomný.', 'Está:v|en las nubes:a', 'Es:v|en los nubes:a'],
    ['Dělá si ze mě legraci.', 'Me está tomando:v|el pelo:n', 'Me está cogiendo:v|la pelo:n'],
    ['Stálo to majlant.', 'Costó:v|un ojo de la cara:n', 'una mano de la cara:n|Cuesta:v'],
    ['Řekl jsem mu to na rovinu.', 'Se lo dije:v|sin pelos en la lengua:a', 'sin pelos en la boca:a|Le lo dije:v'],
    ['To je jiná kapitola.', 'Eso es:v|harina de otro costal:n', 'pan de otro costal:n|Eso está:v'],
    ['Je to hračka.', 'Es:v|pan comido:n', 'Está:v|pan comiendo:n'],
    ['Něco se tu nezdá.', 'Aquí:a|hay gato encerrado:v', 'hay perro encerrado:v|es gato encerrado:v'],
    ['Mám toho plné zuby.', 'Estoy:v|hasta las narices:a', 'Soy:v|hasta la nariz:a'],
    ['Zabít dvě mouchy jednou ranou.', 'Matar:v|dos pájaros de un tiro:n', 'dos moscas de un tiro:n|Matando:v'],
    ['Vyspím se na to.', 'Lo consultaré:v|con la almohada:a', 'con el almohada:a|Lo consultaría:v']
  ]),
  esLevel(50, 'sec-5', 'C1', '50. Spojovací výrazy v textu', 'por lo tanto, al contrario, aun así', I_CONECT, [
    ['Za prvé vám děkuji.', 'En primer lugar:a|les agradezco:v', 'En primero lugar:a|les agradezca:v'],
    ['Proto jsme se rozhodli odejít.', 'Por lo tanto:a|decidimos:v|marcharnos:v', 'Por lo tan:a|decidiéramos:v'],
    ['Kromě toho je to levnější.', 'Además:a|es:v|más barato:a', 'Además de:a|está:v'],
    ['Na jedné straně je to drahé, na druhé praktické.', 'Por un lado:a|es:v|caro:a|por otro es práctico:a', 'por otra es práctico:a|está:v'],
    ['Naopak, myslím, že máš pravdu.', 'Al contrario:a|creo que:v|tienes razón:a', 'Por contrario:a|creo de que:v'],
    ['Co se týče ceny, je přijatelná.', 'En cuanto al precio:a|es:v|razonable:a', 'En cuanto el precio:a|está:v'],
    ['Stručně řečeno, byl to úspěch.', 'En resumen:a|fue:v|un éxito:n', 'En resumido:a|será:v'],
    ['Přesto jsme to nevzdali.', 'Aun así:a|no nos rendimos:v', 'Aún así:a|no nos rendíamos:v'],
    ['Je jasné, že to nefunguje.', 'Está claro que:v|no funciona:v', 'Está claro de que:v|no funcione:v'],
    ['Dá se říct, že projekt skončil.', 'Se puede decir que:v|el proyecto:n|ha terminado:v', 'Se puede decir de que:v|ha terminando:v']
  ])
];


// ============================================================================
// PŘÍBĚH: DON QUIJOTE (2 díly na konci každé sekce, věty na sebe navazují)
// Volně převyprávěno podle románu Miguela de Cervantes (1605 a 1615, volné dílo).
// ============================================================================
const I_STORY: EsInfo = {
  label: '[1. (Úvod: kdy / kde?)] + [2. Podmět (často chybí)] + [3. Sloveso] + [4. Zbytek]',
  rule: 'Příběh: věty na sebe navazují a používají gramatiku této kapitoly. Najdi nejdřív sloveso – podmět stojí před ním (nebo chybí), zbytek věty jde za něj. Úvod (kdy, kde) může stát na začátku.',
  formula: [fs('1. (Úvod)', 'Kdy / Kde?', 'any'), fs('2. Podmět', 'Kdo? (může chybět)', 'noun'), fs('3. Sloveso', 'Co dělá / udělal?', 'verb'), fs('4. Zbytek', 'Co / Kde / Jak?', 'any')]
};
function esStory(n: number, sectionId: string, level: CefrLevel, title: string, rows: EsRow[]): LessonNode {
  const id = `esq${n}`;
  return {
    id,
    sectionId,
    level,
    title: `📖 ${title}`,
    subtitle: `Příběh: Don Quijote (${n}/10) • volně podle Cervantese`,
    xpReward: 30,
    wordsCount: 20,
    vocabRankRange: [1, 0],
    exercises: buildExercisesForLevel(id, level, rows.map((r) => esSpec(r[0], r[1], r[2], r[3] || I_STORY)))
  };
}
const ES_STORIES: LessonNode[] = [
  esStory(1, 'sec-1', 'A1', 'Muž, který četl knihy', [
    ['V jedné vesnici v La Manche žije jeden pán.', 'En un pueblo de La Mancha:a|vive:v|un señor:n', 'viven:v|una señora:n'],
    ['Jmenuje se Alonso Quijano.', 'Se llama:v|Alonso Quijano:n', 'Me llamo:v|Te llamas:v'],
    ['Je starý a velmi hubený.', 'Es:v|viejo y muy delgado:a', 'Son:v|vieja y muy delgada:a'],
    ['Má hodně knih.', 'Tiene:v|muchos libros:n', 'Tengo:v|muchas libros:n'],
    ['Líbí se mu rytířské romány.', 'Le:n|gustan:v|los libros de caballerías:a', 'gusta:v|Me:n', I_GUSTA],
    ['Čte ve dne v noci.', 'Lee:v|día y noche:a', 'Leen:v|noche y días:a'],
    ['Skoro nespí a nejí.', 'Casi:a|no:a|duerme:v|ni come:a', 'duermo:v|y no comer:a'],
    ['V jeho pokoji jsou stovky knih.', 'En su habitación:a|hay:v|cientos de libros:n', 'están:v|ciento de libros:n', I_HAY],
    ['Jeho hlava je plná rytířů a obrů.', 'Su cabeza:n|está:v|llena de caballeros y gigantes:a', 'es:v|lleno de caballeros y gigantes:a'],
    ['Chce být rytířem.', 'Quiere:v|ser:v|caballero:n', 'Quieres:v|estar:v', I_IRA]
  ]),
  esStory(2, 'sec-1', 'A1', 'Rytíř a jeho kůň', [
    ['Ve sklepě má staré brnění.', 'En el sótano:a|tiene:v|una armadura vieja:n', 'tienes:v|una armadura viejo:n'],
    ['Jeho kůň je starý a slabý.', 'Su caballo:n|es:v|viejo y débil:a', 'son:v|vieja y débil:a'],
    ['Kůň se jmenuje Rocinante.', 'El caballo:n|se llama:v|Rocinante:n', 'La caballo:n|me llamo:v'],
    ['On se teď jmenuje Don Quijote de la Mancha.', 'Ahora:a|se llama:v|Don Quijote de la Mancha:n', 'se llaman:v|Don Quijote en la Mancha:n'],
    ['Každý rytíř potřebuje dámu.', 'Cada caballero:n|necesita:v|una dama:n', 'necesitan:v|un dama:n'],
    ['Jeho dáma je Dulcinea z Tobosa.', 'Su dama:n|es:v|Dulcinea del Toboso:n', 'está:v|Dulcinea de el Toboso:n'],
    ['Ve skutečnosti je Dulcinea obyčejná venkovanka.', 'En realidad:a|Dulcinea:n|es:v|una campesina normal:n', 'está:v|un campesino normal:n'],
    ['Ale Don Quijote to neví.', 'Pero Don Quijote:n|no:a|lo sabe:v', 'lo sabes:v|nada:a', I_NEG],
    ['Zítra půjde hledat dobrodružství.', 'Mañana:a|va a buscar:v|aventuras:n', 'vas a buscar:v|aventureros:n', I_IRA],
    ['Velmi brzy ráno vyjíždí z vesnice.', 'Muy temprano:a|sale:v|del pueblo:a', 'sales:v|de el pueblo:a']
  ]),
  esStory(3, 'sec-2', 'A2', 'Hostinec, nebo hrad?', [
    ['Večer dorazil k hostinci.', 'Al anochecer:a|llegó:v|a una venta:a', 'llega:v|en una venta:a'],
    ['Myslel si, že je to hrad.', 'Pensó:v|que era un castillo:a', 'Piensa:v|que fue un castillo:a'],
    ['Hostinský byl veselý muž.', 'El ventero:n|era:v|un hombre alegre:n', 'está:v|una hombre alegre:n'],
    ['Don Quijote před ním poklekl.', 'Don Quijote:n|se arrodilló:v|delante de él:a', 'se arrodilla:v|delante de ella:a'],
    ['Požádal ho o velmi zvláštní věc.', 'Le pidió:v|una cosa:n|muy rara:a', 'Le pide:v|un cosa:n'],
    ['Tu noc hlídal své zbraně.', 'Esa noche:a|vigiló:v|sus armas:n', 'vigila:v|su armas:n'],
    ['Ráno ho hostinský pasoval na rytíře.', 'Por la mañana:a|el ventero:n|lo armó:v|caballero:n', 'lo arma:v|caballera:n'],
    ['Všichni lidé v hostinci se smáli.', 'Toda la gente de la venta:n|se reía:v', 'se reían:v|Todos la gente:n'],
    ['Don Quijote byl velmi spokojený.', 'Don Quijote:n|estaba:v|muy contento:a', 'era:v|muy contenta:a'],
    ['Teď byl opravdový rytíř.', 'Ahora:a|era:v|un caballero de verdad:n', 'estaba:v|una caballera de verdad:n']
  ]),
  esStory(4, 'sec-2', 'A2', 'Sancho Panza', [
    ['První výprava neskončila dobře.', 'La primera salida:n|no:a|terminó:v|bien:a', 'terminaba:v|buena:a'],
    ['Don Quijote se vrátil domů zraněný.', 'Don Quijote:n|volvió:v|a casa:a|herido:a', 'vuelve:v|en casa:a'],
    ['Potom si hledal zbrojnoše.', 'Después:a|buscó:v|un escudero:n', 'busca:v|una escudera:n'],
    ['Ve vesnici žil chudý rolník jménem Sancho Panza.', 'En el pueblo:a|vivía:v|un campesino pobre:n|llamado Sancho Panza:a', 'viví:v|llamada Sancho Panza:a'],
    ['Sancho byl malý a tlustý.', 'Sancho:n|era:v|bajo y gordo:a', 'estaba:v|baja y gorda:a'],
    ['Don Quijote mu slíbil ostrov.', 'Don Quijote:n|le prometió:v|una isla:n', 'le promete:v|un isla:n'],
    ['Sancho chtěl být guvernérem.', 'Sancho:n|quería:v|ser gobernador:a', 'quieres:v|estar gobernador:a'],
    ['Jednou v noci tajně odjeli.', 'Una noche:a|se fueron:v|en secreto:a', 'se van:v|de secreto:a'],
    ['Sancho jel na oslu.', 'Sancho:n|iba:v|en un burro:a', 'vas:v|a un burro:a'],
    ['Celý den mluvili o dobrodružstvích.', 'Todo el día:a|hablaron:v|de aventuras:a', 'hablan:v|sobre aventura:a']
  ]),
  esStory(5, 'sec-3', 'B1', 'Větrné mlýny', [
    ['Když jeli přes pole, uviděli třicet větrných mlýnů.', 'Mientras cruzaban el campo:a|vieron:v|treinta molinos de viento:n', 'Mientras cruzaron el campo:a|veían:v'],
    ['Don Quijote řekl, že jsou to obři.', 'Don Quijote:n|dijo:v|que eran gigantes:a', 'que estaban gigantes:a|dice:v'],
    ['Sancho mu odpověděl, že jsou to jen mlýny.', 'Sancho:n|le respondió:v|que solo eran molinos:a', 'que solo estaban molinos:a|le responde:v'],
    ['„Nebojuj s nimi!“', 'No:a|luches:v|contra ellos:a', 'luchas:v|lucha:v'],
    ['„Chci, abys tu na mě počkal.“', 'Quiero que:v|me esperes:v|aquí:a', 'me esperas:v|Quiero de que:v'],
    ['Potom zaútočil na první mlýn.', 'Luego:a|atacó:v|el primer molino:n', 'atacaba:v|el primero molino:n'],
    ['Vítr pohnul lopatkami mlýna.', 'El viento:n|movió:v|las aspas del molino:n', 'mueve:v|los aspas del molino:n'],
    ['Kůň i rytíř spadli na zem.', 'El caballo y el caballero:n|cayeron:v|al suelo:a', 'caían:v|a el suelo:a'],
    ['Sancho přiběhl, jak nejrychleji mohl.', 'Sancho:n|llegó:v|lo más rápido que pudo:a', 'llega:v|lo más rápido que puede:a'],
    ['Don Quijote řekl, že to byl trik kouzelníka.', 'Don Quijote:n|dijo:v|que había sido el truco de un mago:a', 'que ha sido el truco de un mago:a|dice:v']
  ]),
  esStory(6, 'sec-3', 'B1', 'Rytíř smutné postavy', [
    ['Jednoho dne uviděli na cestě velký oblak prachu.', 'Un día:a|vieron:v|una gran nube de polvo:n|en el camino:a', 'ven:v|un gran nube de polvo:n'],
    ['Don Quijote si myslel, že se blíží vojsko.', 'Don Quijote:n|creyó:v|que se acercaba un ejército:a', 'que se acercaban un ejército:a|cree:v'],
    ['Ve skutečnosti to bylo stádo ovcí.', 'En realidad:a|era:v|un rebaño de ovejas:n', 'estaba:v|una rebaño de ovejas:n'],
    ['Pastýři, kteří ovce hlídali, se rozzlobili.', 'Los pastores que cuidaban las ovejas:n|se enfadaron:v', 'Los pastores cual cuidaban las ovejas:n|se enfadan:v'],
    ['Házeli po něm kameny.', 'Le tiraron:v|piedras:n', 'Le tiran:v|piedra:n'],
    ['Don Quijote přišel o několik zubů.', 'Don Quijote:n|perdió:v|varios dientes:n', 'pierde:v|varias dientes:n'],
    ['Sancho řekl, že jeho pán má smutnou tvář.', 'Sancho:n|dijo:v|que su amo tenía una cara triste:a', 'que su amo tuvo una cara triste:a|dice:v'],
    ['Od té doby mu říkají Rytíř smutné postavy.', 'Desde entonces:a|lo llaman:v|el Caballero de la Triste Figura:n', 'lo llamamos:v|el Caballero de la Triste Cara:n'],
    ['„Odnes ten dopis Dulcinee!“', 'Lleva:v|esta carta:n|a Dulcinea:a', 'Lleve:v|este carta:n'],
    ['Sancho slíbil, že se brzy vrátí.', 'Sancho:n|prometió:v|que volvería pronto:a', 'que vuelva pronto:a|promete:v']
  ]),
  esStory(7, 'sec-4', 'B2', 'Guvernér Sancho', [
    ['Jeden vévoda pozval Dona Quijota a Sancha na svůj hrad.', 'Un duque:n|invitó:v|a Don Quijote y a Sancho:n|a su castillo:a', 'invita:v|en su castillo:a'],
    ['Vévoda chtěl, aby Sancho vládl ostrovu.', 'El duque:n|quería:v|que Sancho gobernara una isla:a', 'que Sancho gobierne una isla:a|quiere:v'],
    ['Ačkoli to byl jen žert, Sancho vládl moudře.', 'Aunque era solo una broma:a|Sancho:n|gobernó:v|con sabiduría:a', 'A pesar de era solo una broma:a|gobierna:v'],
    ['Soudil, jako by celý život nedělal nic jiného.', 'Juzgaba:v|como si no hubiera hecho otra cosa en su vida:a', 'como si no ha hecho otra cosa en su vida:a|Juzga:v'],
    ['Lidé se divili, že je tak chytrý.', 'La gente:n|se sorprendió:v|de que fuera tan listo:a', 'de que era tan listo:a|se sorprendieron:v'],
    ['Kdyby měl víc času, byl by dobrým guvernérem.', 'Si tuviera más tiempo:a|sería:v|un buen gobernador:n', 'Si tendría más tiempo:a|será:v'],
    ['Přesto po deseti dnech ostrov opustil.', 'Sin embargo:a|a los diez días:a|dejó:v|la isla:n', 'Sin embargo de:a|deja:v'],
    ['Řekl, že raději bude zase chudý a svobodný.', 'Dijo:v|que prefería volver a ser pobre y libre:a', 'que prefería volver a ser pobres y libres:a|Dice:v'],
    ['„Kéž bych byl zase se svým oslem!“', 'Ojalá:a|estuviera:v|otra vez con mi burro:a', 'Ojala:a|estaba:v'],
    ['Don Quijote byl na svého zbrojnoše hrdý.', 'Don Quijote:n|estaba:v|orgulloso de su escudero:a', 'era:v|orgullosa de su escudero:a']
  ]),
  esStory(8, 'sec-4', 'B2', 'Rytíř Bílého měsíce', [
    ['V Barceloně potkal Don Quijote neznámého rytíře.', 'En Barcelona:a|Don Quijote:n|se encontró con:v|un caballero desconocido:n', 'se encuentra con:v|una caballera desconocida:n'],
    ['Ten si říkal Rytíř Bílého měsíce.', 'Se hacía llamar:v|el Caballero de la Blanca Luna:n', 'Se hacía llamado:v|el Caballero de la Luna Blanco:n'],
    ['Vyzval ho na souboj.', 'Lo retó:v|a un duelo:n', 'Lo reta:v|a una duelo:n'],
    ['Kdyby Don Quijote prohrál, musel by se na rok vrátit domů.', 'Si Don Quijote perdiera:a|tendría que volver:v|a casa durante un año:a', 'Si Don Quijote perdería:a|tendrá que volver:v'],
    ['Don Quijote souhlasil, i když byl velmi unavený.', 'Don Quijote:n|aceptó:v|aunque estaba muy cansado:a', 'acepta:v|aunque era muy cansado:a'],
    ['Souboj netrval dlouho.', 'El duelo:n|no:a|duró:v|mucho:a', 'dura:v|muchos:a'],
    ['Rytíř Bílého měsíce ho srazil k zemi.', 'El Caballero de la Blanca Luna:n|lo derribó:v|al suelo:a', 'lo derriba:v|en el suelo:a'],
    ['Ve skutečnosti to byl jeho soused, bakalář Sansón Carrasco.', 'En realidad:a|era:v|su vecino, el bachiller Sansón Carrasco:n', 'estaba:v|su vecina, el bachiller Sansón Carrasco:n'],
    ['Chtěl, aby se Don Quijote vrátil domů a uzdravil se.', 'Quería:v|que Don Quijote volviera a casa y se curara:a', 'que Don Quijote vuelva a casa y se cure:a|Quiere:v'],
    ['Don Quijote dodržel slovo, jak to dělají opravdoví rytíři.', 'Don Quijote:n|cumplió:v|su palabra:n|como hacen los verdaderos caballeros:a', 'cumple:v|su palabras:n']
  ]),
  esStory(9, 'sec-5', 'C1', 'Návrat do La Manchy', [
    ['Cestou domů skoro nemluvil.', 'Al volver a casa:a|apenas:a|hablaba:v', 'Al volviendo a casa:a|hablando:v', I_INF],
    ['Nejvíc ho bolelo, že už nemůže být rytířem.', 'Lo que más le dolía:a|era:v|no poder seguir siendo caballero:a', 'Lo cual más le dolía:a|estaba:v', I_LO],
    ['Čím blíž byli vesnici, tím byl smutnější.', 'Cuanto más se acercaban al pueblo:a|más triste:a|estaba:v', 'Cuanto que se acercaban al pueblo:a|era:v', I_CUANTO],
    ['Sancho mu navrhl, aby se stali pastýři.', 'Sancho:n|le propuso:v|que se hicieran pastores:a', 'que se hacían pastores:a|le propone:v'],
    ['Doma ho přivítaly neteř a hospodyně.', 'En casa:a|lo recibieron:v|su sobrina y el ama:n', 'lo recibimos:v|su sobrino y la ama:n'],
    ['Jakmile vešel, ulehl do postele.', 'En cuanto entró:a|se acostó:v', 'En cuanto entre:a|se acostaba:v', I_CONJ],
    ['Dostal vysokou horečku.', 'Le dio:v|una fiebre muy alta:n', 'Le daba:v|un fiebre muy alto:n'],
    ['Lékař řekl, že ho víc než nemoc trápí smutek.', 'El médico:n|dijo:v|que le pesaba más la tristeza que la enfermedad:a', 'que le pesaban más la tristeza que la enfermedad:a|dice:v'],
    ['Přátelé ho prosili, aby neztrácel naději.', 'Sus amigos:n|le rogaban:v|que no perdiera la esperanza:a', 'que no pierda la esperanza:a|le ruegan:v'],
    ['On už ale věděl, co má udělat.', 'Pero él:n|ya sabía:v|lo que tenía que hacer:a', 'ya sabe:v|que tenía que hacer:a']
  ]),
  esStory(10, 'sec-5', 'C1', 'Alonso Quijano Dobrý', [
    ['Po dlouhém spánku se probudil s jasnou hlavou.', 'Tras un largo sueño:a|se despertó:v|con la mente clara:a', 'se despierta:v|con la mente claro:a'],
    ['Řekl, že už není Don Quijote, nýbrž Alonso Quijano.', 'Dijo:v|que ya no era Don Quijote, sino Alonso Quijano:a', 'que ya no era Don Quijote, pero Alonso Quijano:a|Dice:v'],
    ['Rytířské romány mu vzaly rozum.', 'Los libros de caballerías:n|le habían quitado:v|el juicio:n', 'le han quitando:v|la juicio:n'],
    ['Sepsal závěť a se všemi se rozloučil.', 'Hizo:v|testamento:n|y se despidió de todos:a', 'Hace:v|y se despide de todos:a'],
    ['Sancho plakal, jako by přišel o otce.', 'Sancho:n|lloraba:v|como si hubiera perdido a su padre:a', 'como si ha perdido a su padre:a|llora:v'],
    ['Prosil ho, aby spolu ještě jednou vyrazili.', 'Le rogó:v|que salieran juntos otra vez:a', 'que salen juntos otra vez:a|Le ruega:v'],
    ['Tak skončil příběh jednoho šlechetného blázna.', 'Así:a|terminó:v|la historia de un loco noble:n', 'termina:v|el historia de un loco noble:n'],
    ['První díl vyšel v roce 1605.', 'La primera parte:n|fue publicada:v|en 1605:a', 'fue publicado:v|por 1605:a', I_PASS],
    ['Dodnes je to nejslavnější kniha napsaná španělsky.', 'Hoy en día:a|es:v|el libro más famoso escrito en español:n', 'está:v|el libro más famosa escrita en español:n'],
    ['Nejdůležitější je nepřestat snít.', 'Lo importante:a|es:v|no dejar de soñar:a', 'El importante:a|está:v', I_LO]
  ])
];

// Pořadí na Cestě: v každé sekci nejdřív 10 úrovní, pak 2 díly příběhu
const LESSONS_DATA: LessonNode[] = ['sec-1', 'sec-2', 'sec-3', 'sec-4', 'sec-5'].reduce(
  (acc: LessonNode[], sec) =>
    acc.concat(
      [...ES_CORE_LEVELS, ...ES_A2_LEVELS, ...ES_B1_LEVELS, ...ES_B2_LEVELS, ...ES_C1_LEVELS].filter((l) => l.sectionId === sec),
      ES_STORIES.filter((l) => l.sectionId === sec)
    ),
  []
);

// ============================================================================
// NEKONEČNÉ ÚROVNĚ – generátor španělských vět (A1, A2)
// ============================================================================
type EsVerb = {
  es: string[]; cz: string[]; obj: [string, string][];
  pret?: string[]; part?: string; ger?: string; czPast?: string;
};
// tvary: yo, tú, él/ella, nosotros, vosotros, ellos/ellas
const sp = (s: string) => s.split(' ');
const ES_VERBS: EsVerb[] = [
  { es: sp('como comes come comemos coméis comen'), cz: sp('jím jíš jí jíme jíte jedí'),
    pret: sp('comí comiste comió comimos comisteis comieron'), part: 'comido', ger: 'comiendo', czPast: 'jedl',
    obj: [['pan', 'chléb'], ['fruta', 'ovoce'], ['pescado', 'rybu'], ['una manzana', 'jablko'], ['ensalada', 'salát']] },
  { es: sp('bebo bebes bebe bebemos bebéis beben'), cz: sp('piju piješ pije pijeme pijete pijí'),
    pret: sp('bebí bebiste bebió bebimos bebisteis bebieron'), part: 'bebido', ger: 'bebiendo', czPast: 'pil',
    obj: [['café', 'kávu'], ['té', 'čaj'], ['agua', 'vodu'], ['leche', 'mléko'], ['zumo', 'džus']] },
  { es: sp('leo lees lee leemos leéis leen'), cz: sp('čtu čteš čte čteme čtete čtou'),
    pret: sp('leí leíste leyó leímos leísteis leyeron'), part: 'leído', ger: 'leyendo', czPast: 'četl',
    obj: [['un libro', 'knihu'], ['el periódico', 'noviny'], ['una revista', 'časopis'], ['una carta', 'dopis']] },
  { es: sp('compro compras compra compramos compráis compran'), cz: sp('kupuju kupuješ kupuje kupujeme kupujete kupují'),
    pret: sp('compré compraste compró compramos comprasteis compraron'), part: 'comprado', ger: 'comprando', czPast: 'koupil',
    obj: [['pan', 'chléb'], ['fruta', 'ovoce'], ['flores', 'květiny'], ['ropa', 'oblečení'], ['un regalo', 'dárek']] },
  { es: sp('escribo escribes escribe escribimos escribís escriben'), cz: sp('píšu píšeš píše píšeme píšete píšou'),
    pret: sp('escribí escribiste escribió escribimos escribisteis escribieron'), part: 'escrito', ger: 'escribiendo', czPast: 'napsal',
    obj: [['una carta', 'dopis'], ['un correo', 'e-mail'], ['un mensaje', 'zprávu'], ['un libro', 'knihu']] },
  { es: sp('hablo hablas habla hablamos habláis hablan'), cz: sp('mluvím mluvíš mluví mluvíme mluvíte mluví'),
    pret: sp('hablé hablaste habló hablamos hablasteis hablaron'), part: 'hablado', ger: 'hablando', czPast: 'mluvil',
    obj: [['español', 'španělsky'], ['inglés', 'anglicky'], ['alemán', 'německy'], ['checo', 'česky']] },
  { es: sp('cocino cocinas cocina cocinamos cocináis cocinan'), cz: sp('vařím vaříš vaří vaříme vaříte vaří'),
    pret: sp('cociné cocinaste cocinó cocinamos cocinasteis cocinaron'), part: 'cocinado', ger: 'cocinando', czPast: 'uvařil',
    obj: [['la cena', 'večeři'], ['sopa', 'polévku'], ['pasta', 'těstoviny'], ['arroz', 'rýži']] },
  { es: sp('escucho escuchas escucha escuchamos escucháis escuchan'), cz: sp('poslouchám posloucháš poslouchá posloucháme posloucháte poslouchají'),
    pret: sp('escuché escuchaste escuchó escuchamos escuchasteis escucharon'), part: 'escuchado', ger: 'escuchando', czPast: 'poslouchal',
    obj: [['música', 'hudbu'], ['la radio', 'rádio'], ['un podcast', 'podcast']] },
  { es: sp('tengo tienes tiene tenemos tenéis tienen'), cz: sp('mám máš má máme máte mají'),
    obj: [['un perro', 'psa'], ['un coche', 'auto'], ['tiempo', 'čas'], ['una casa', 'dům']] },
  { es: sp('busco buscas busca buscamos buscáis buscan'), cz: sp('hledám hledáš hledá hledáme hledáte hledají'),
    pret: sp('busqué buscaste buscó buscamos buscasteis buscaron'), part: 'buscado', ger: 'buscando', czPast: 'hledal',
    obj: [['trabajo', 'práci'], ['un piso', 'byt'], ['las llaves', 'klíče']] },
  { es: sp('aprendo aprendes aprende aprendemos aprendéis aprenden'), cz: 'učím se,učíš se,učí se,učíme se,učíte se,učí se'.split(','),
    ger: 'aprendiendo',
    obj: [['español', 'španělsky'], ['inglés', 'anglicky'], ['alemán', 'německy']] },
  { es: sp('necesito necesitas necesita necesitamos necesitáis necesitan'), cz: sp('potřebuju potřebuješ potřebuje potřebujeme potřebujete potřebují'),
    obj: [['ayuda', 'pomoc'], ['dinero', 'peníze'], ['un taxi', 'taxi'], ['tiempo', 'čas']] }
];
/** Podmět: zájmeno se ve španělštině vynechává (es = ''), podstatné jméno ne. g = rod pro český minulý čas */
type EsSubj = { es: string; cz: string; p: number; g: 'x' | 'm' | 'f' | 'pl' };
const ES_SUBJ: EsSubj[] = [
  { es: '', cz: '', p: 0, g: 'x' },
  { es: '', cz: '', p: 1, g: 'x' },
  { es: '', cz: '', p: 3, g: 'pl' },
  { es: 'Mi hermana', cz: 'moje sestra', p: 2, g: 'f' },
  { es: 'Mi padre', cz: 'můj táta', p: 2, g: 'm' },
  { es: 'Ana', cz: 'Ana', p: 2, g: 'f' },
  { es: 'Mis amigos', cz: 'moji přátelé', p: 5, g: 'pl' },
  { es: 'Mis padres', cz: 'moji rodiče', p: 5, g: 'pl' }
];
/** Chyták: tvar jiné osoby, který by v této větě byl chybou */
const ES_WRONG_P = [2, 2, 5, 5, 3, 2];
const ES_HABER = sp('he has ha hemos habéis han');
const ES_ESTAR = sp('estoy estás está estamos estáis están');
const CZ_AUX_ES = ['jsem', 'jsi', '', 'jsme', 'jste', ''];
const czEnd = (s: string, end: string) => cap(s.replace(/\s+/g, ' ').trim()) + end;
const czNeg = (v: string) => 'ne' + v;
/** Česká věta: u podmětu-jména jde zvratné „se“ před sloveso (Moje sestra se učí…) */
const czSent = (subj: string, verb: string, rest: string, end: string) =>
  subj && verb.endsWith(' se') ? czEnd(`${subj} se ${verb.slice(0, -3)} ${rest}`, end) : czEnd(`${subj} ${verb} ${rest}`, end);
/** Český minulý čas: „jsem jedl(a)“, „moje sestra jedla“, „jsme jedli“ */
const czPastEs = (stem: string, s: EsSubj) => {
  const part = s.g === 'x' ? `${stem}(a)` : s.g === 'f' ? `${stem}a` : s.g === 'pl' ? `${stem}i` : stem;
  return s.es ? `${s.cz} ${part}` : `${CZ_AUX_ES[s.p]} ${part}`.trim();
};
const ES_TIME_PRET: [string, string][] = [['Ayer', 'včera'], ['La semana pasada', 'minulý týden'], ['Anoche', 'včera večer'], ['El sábado', 'v sobotu']];
const ES_TIME_PERF: [string, string][] = [['Hoy', 'dnes'], ['Esta semana', 'tento týden'], ['Esta mañana', 'dnes ráno']];

const PATTERN_INFO: Record<string, EsInfo> = { svo: I_SVO, neg: I_NEG, q: I_YESNO, pret: I_PRET, perf: I_PERF, cont: I_GER };
const GEN_PATTERNS: Record<CefrLevel, string[]> = {
  A1: ['svo', 'neg', 'q', 'svo', 'neg'],
  A2: ['pret', 'perf', 'cont', 'pret', 'perf'],
  B1: ['pret', 'perf', 'cont', 'neg', 'q'],
  B2: ['pret', 'perf', 'cont', 'neg', 'q'],
  C1: ['pret', 'perf', 'cont', 'neg', 'q']
};

function generateSentenceSpecs(cefr: CefrLevel, seedKey: string, count = 10, seen: Set<string> = new Set(), only?: string[]): GenSpec[] {
  const rnd = genRng(genSeed(`es-${seedKey}`));
  const pick = <T,>(a: T[]): T => a[Math.floor(rnd() * a.length)];
  const known = Object.values(GEN_PATTERNS).flat();
  const onlyOk = (only || []).filter((p) => known.includes(p));
  if (only && only.length && !onlyOk.length) return [];
  const patterns = onlyOk.length ? onlyOk : GEN_PATTERNS[cefr] || GEN_PATTERNS.A1;
  const out: GenSpec[] = [];
  let guard = 0;
  while (out.length < count && guard++ < 400) {
    const pat = patterns[out.length % patterns.length];
    const pool = pat === 'pret' || pat === 'perf' ? ES_VERBS.filter((x) => x.pret && x.part && x.czPast) : pat === 'cont' ? ES_VERBS.filter((x) => x.ger) : ES_VERBS;
    const v = pick(pool);
    const [oEs, oCz] = pick(v.obj);
    const other = pick(ES_VERBS.filter((x) => x !== v));
    const oDis = pick(other.obj)[0];
    // otázky jen s „ty“ a „my“ (bez podmětu) – přirozené a jednoznačné
    const s = pick(pat === 'q' ? ES_SUBJ.filter((x) => x.p === 1 || x.p === 3) : ES_SUBJ);
    const wp = ES_WRONG_P[s.p];
    const form = v.es[s.p];
    const wrong = v.es[wp];
    const czV = v.cz[s.p];
    // podmět uprostřed věty (za časovým údajem) s malým písmenem: Ayer mi hermana…
    const subj = s.es ? `${s.es.startsWith('Mi') ? 'm' + s.es.slice(1) : s.es}:n|` : '';
    let tiles: string;
    let dis: string;
    let cz: string;
    if (pat === 'pret' && v.pret && v.czPast) {
      const t = pick(ES_TIME_PRET);
      const pret = v.pret[s.p];
      // chyták: přítomný čas (když se neliší, tak minulý tvar jiné osoby)
      const d1 = form !== pret ? form : v.pret[wp];
      tiles = `${t[0]}:a|${subj}${pret}:v|${oEs}:n`;
      dis = `${d1}:v|${v.pret[wp] !== d1 ? v.pret[wp] : wrong}:v`;
      cz = czEnd(`${t[1]} ${czPastEs(v.czPast, s)} ${oCz}`, '.');
    } else if (pat === 'perf' && v.part && v.czPast && v.pret) {
      const t = pick(ES_TIME_PERF);
      tiles = `${t[0]}:a|${subj}${ES_HABER[s.p]} ${v.part}:v|${oEs}:n`;
      // ne pretérito: „Hoy comí pan“ je také správný překlad (u „my“ je přítomný tvar stejný: buscamos)
      dis = `${ES_HABER[wp]} ${v.part}:v|${form !== v.pret[s.p] ? form : `${ES_HABER[s.p]} ${v.ger}`}:v`;
      cz = czEnd(`${t[1]} ${czPastEs(v.czPast, s)} ${oCz}`, '.');
    } else if (pat === 'cont' && v.ger) {
      tiles = s.es ? `${s.es}:n|${ES_ESTAR[s.p]}:v|${v.ger}:v|${oEs}:n` : `${cap(ES_ESTAR[s.p])}:v|${v.ger}:v|${oEs}:n`;
      // ne přítomný čas téže osoby: „Como pan“ (bez estoy) by šlo také
      dis = `${s.es ? ES_ESTAR[wp] : cap(ES_ESTAR[wp])}:v|${wrong}:v`;
      const refl = czV.endsWith(' se');
      const base = refl ? czV.slice(0, -3) : czV;
      cz = czEnd(refl ? (s.cz ? `${s.cz} se právě ${base} ${oCz}` : `právě se ${base} ${oCz}`) : `${s.cz} právě ${czV} ${oCz}`, '.');
    } else if (pat === 'neg') {
      // v záporu u mít / potřebovat bez členu: „no tienen coche“
      const oNeg = ['tengo', 'necesito'].includes(v.es[0]) ? oEs.replace(/^una? /, '') : oEs;
      tiles = s.es ? `${s.es}:n|no:a|${form}:v|${oNeg}:n` : `No:a|${form}:v|${oNeg}:n`;
      dis = `${wrong}:v|nada:a`;
      cz = czSent(s.cz, czNeg(czV), oCz, '.');
    } else if (pat === 'q') {
      tiles = `${cap(form)}:v|${oEs}:n`;
      dis = `${cap(wrong)}:v|${oDis}:n`;
      cz = czSent('', czV, oCz, '?');
    } else {
      tiles = s.es ? `${s.es}:n|${form}:v|${oEs}:n` : `${cap(form)}:v|${oEs}:n`;
      dis = `${s.es ? wrong : cap(wrong)}:v|${oDis}:n`;
      cz = czSent(s.cz, czV, oCz, '.');
    }
    const key = tiles;
    if (seen.has(key) || oDis === oEs) continue;
    seen.add(key);
    out.push(esSpec(cz, tiles, dis, PATTERN_INFO[pat]));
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
// SLOVNÍ ZÁSOBA (slovo|česky|druh|kategorie) – A1 až C1, nejvýš 500 na obtížnost
// Podstatná jména se členem: el = mužský rod, la = ženský rod.
// ============================================================================
const VOCAB_DATA: Record<CefrLevel, string> = {
  A1: `
yo|já|n|Zájmena
tú|ty|n|Zájmena
él|on|n|Zájmena
ella|ona|n|Zájmena
nosotros|my|n|Zájmena
vosotros|vy (víc lidí, ve Španělsku)|n|Zájmena
ellos|oni|n|Zájmena
ellas|ony|n|Zájmena
usted|vy (vykání jedné osobě)|n|Zájmena
ustedes|vy (vykání víc lidem)|n|Zájmena
me|mě, mi|n|Zájmena
te|tě, ti|n|Zájmena
le|mu, jí|n|Zájmena
nos|nás, nám|n|Zájmena
se|se, si|n|Zájmena
mi|můj, moje|a|Zájmena
tu|tvůj, tvoje|a|Zájmena
su|jeho, její, jejich|a|Zájmena
nuestro|náš|a|Zájmena
este|tento|a|Zájmena
ese|ten (u tebe)|a|Zájmena
esto|tohle|n|Zájmena
eso|to|n|Zájmena
el|ten (člen, mužský rod)|a|Obecné
la|ta (člen, ženský rod)|a|Obecné
los|ti (člen, množné číslo)|a|Obecné
un|jeden, nějaký (mužský rod)|a|Obecné
una|jedna, nějaká (ženský rod)|a|Obecné
ser|být (kdo, jaký, odkud)|v|Slovesa
estar|být (kde, jak se má)|v|Slovesa
tener|mít|v|Slovesa
hay|je, jsou (někde něco)|v|Slovesa
ir|jít, jet|v|Slovesa
hacer|dělat|v|Slovesa
poder|moci|v|Slovesa
querer|chtít, mít rád|v|Slovesa
saber|vědět, umět|v|Slovesa
decir|říct|v|Slovesa
ver|vidět|v|Slovesa
dar|dát|v|Slovesa
venir|přijít|v|Slovesa
llegar|přijet, dorazit|v|Slovesa
pasar|projít, stát se, trávit|v|Slovesa
deber|muset, mít povinnost|v|Slovesa
poner|položit, dát|v|Slovesa
quedar|domluvit se, sejít se; zbývat|v|Slovesa
creer|věřit, myslet si|v|Slovesa
hablar|mluvit|v|Slovesa
llevar|nést, nosit|v|Slovesa
dejar|nechat|v|Slovesa
encontrar|najít|v|Slovesa
llamar|volat, zavolat|v|Slovesa
llamarse|jmenovat se|v|Slovesa
pensar|myslet|v|Slovesa
salir|odejít, vyjít|v|Slovesa
volver|vrátit se|v|Slovesa
tomar|vzít, dát si (jídlo, pití)|v|Slovesa
conocer|znát (někoho), poznat|v|Slovesa
vivir|bydlet, žít|v|Slovesa
trabajar|pracovat|v|Slovesa
estudiar|studovat, učit se|v|Slovesa
comer|jíst|v|Slovesa
beber|pít|v|Slovesa
leer|číst|v|Slovesa
escribir|psát|v|Slovesa
escuchar|poslouchat|v|Slovesa
mirar|dívat se|v|Slovesa
comprar|kupovat|v|Slovesa
vender|prodávat|v|Slovesa
pagar|platit|v|Slovesa
abrir|otevřít|v|Slovesa
cerrar|zavřít|v|Slovesa
empezar|začít|v|Slovesa
terminar|skončit, dokončit|v|Slovesa
entender|rozumět|v|Slovesa
aprender|učit se|v|Slovesa
enseñar|učit (někoho), ukázat|v|Slovesa
necesitar|potřebovat|v|Slovesa
buscar|hledat|v|Slovesa
esperar|čekat, doufat|v|Slovesa
gustar|líbit se, chutnat|v|Slovesa
jugar|hrát (si)|v|Slovesa
cocinar|vařit|v|Slovesa
preparar|připravit|v|Slovesa
viajar|cestovat|v|Slovesa
dormir|spát|v|Slovesa
levantarse|vstát|v|Slovesa
lavar|mýt, prát|v|Slovesa
limpiar|uklízet, čistit|v|Slovesa
ayudar|pomáhat|v|Slovesa
preguntar|ptát se|v|Slovesa
contestar|odpovědět|v|Slovesa
usar|používat|v|Slovesa
cambiar|změnit, vyměnit|v|Slovesa
correr|běhat|v|Slovesa
caminar|chodit (pěšky)|v|Slovesa
nadar|plavat|v|Slovesa
bailar|tancovat|v|Slovesa
cantar|zpívat|v|Slovesa
conducir|řídit (auto)|v|Slovesa
subir|jít nahoru, nastoupit|v|Slovesa
bajar|jít dolů, vystoupit|v|Slovesa
entrar|vejít|v|Slovesa
descansar|odpočívat|v|Slovesa
recordar|pamatovat si|v|Slovesa
olvidar|zapomenout|v|Slovesa
perder|ztratit, prohrát|v|Slovesa
ganar|vyhrát, vydělat|v|Slovesa
costar|stát (o ceně)|v|Slovesa
preferir|dávat přednost|v|Slovesa
repetir|opakovat|v|Slovesa
traer|přinést|v|Slovesa
visitar|navštívit|v|Slovesa
invitar|pozvat|v|Slovesa
doler|bolet|v|Slovesa
llover|pršet|v|Slovesa
amar|milovat|v|Slovesa
la familia|rodina|n|Rodina
el padre|otec, táta|n|Rodina
la madre|matka, máma|n|Rodina
los padres|rodiče|n|Rodina
el hijo|syn|n|Rodina
la hija|dcera|n|Rodina
los hijos|děti (synové a dcery)|n|Rodina
el hermano|bratr|n|Rodina
la hermana|sestra|n|Rodina
el abuelo|dědeček|n|Rodina
la abuela|babička|n|Rodina
el marido|manžel|n|Rodina
la mujer|žena, manželka|n|Rodina
el hombre|muž, člověk|n|Lidé
el niño|dítě, chlapec|n|Lidé
la niña|holčička|n|Lidé
el amigo|přítel, kamarád|n|Lidé
la amiga|kamarádka|n|Lidé
el novio|přítel (partner)|n|Lidé
la novia|přítelkyně (partnerka)|n|Lidé
el tío|strýc|n|Rodina
la tía|teta|n|Rodina
el vecino|soused|n|Lidé
la gente|lidé|n|Lidé
la persona|osoba, člověk|n|Lidé
el señor|pán|n|Lidé
la señora|paní|n|Lidé
el chico|kluk|n|Lidé
la chica|holka|n|Lidé
la cabeza|hlava|n|Tělo
el ojo|oko|n|Tělo
la boca|ústa|n|Tělo
la nariz|nos|n|Tělo
la mano|ruka (dlaň)|n|Tělo
el pie|noha (chodidlo)|n|Tělo
la pierna|noha|n|Tělo
el pelo|vlasy|n|Tělo
la comida|jídlo, oběd|n|Jídlo a pití
el desayuno|snídaně|n|Jídlo a pití
la cena|večeře|n|Jídlo a pití
el pan|chléb|n|Jídlo a pití
el agua|voda (ženský rod, ale „el agua“)|n|Jídlo a pití
la leche|mléko|n|Jídlo a pití
el café|káva, kavárna|n|Jídlo a pití
el té|čaj|n|Jídlo a pití
el zumo|džus|n|Jídlo a pití
el vino|víno|n|Jídlo a pití
la cerveza|pivo|n|Jídlo a pití
la carne|maso|n|Jídlo a pití
el pollo|kuře|n|Jídlo a pití
el pescado|ryba (jídlo)|n|Jídlo a pití
el huevo|vejce|n|Jídlo a pití
el queso|sýr|n|Jídlo a pití
el jamón|šunka|n|Jídlo a pití
el arroz|rýže|n|Jídlo a pití
la pasta|těstoviny|n|Jídlo a pití
la sopa|polévka|n|Jídlo a pití
la ensalada|salát|n|Jídlo a pití
la fruta|ovoce|n|Jídlo a pití
la manzana|jablko|n|Jídlo a pití
la naranja|pomeranč|n|Jídlo a pití
el plátano|banán|n|Jídlo a pití
la verdura|zelenina|n|Jídlo a pití
el tomate|rajče|n|Jídlo a pití
la patata|brambora|n|Jídlo a pití
el azúcar|cukr|n|Jídlo a pití
la sal|sůl|n|Jídlo a pití
el chocolate|čokoláda|n|Jídlo a pití
el helado|zmrzlina|n|Jídlo a pití
la tarta|dort|n|Jídlo a pití
el plato|talíř, chod|n|Jídlo a pití
el vaso|sklenice|n|Jídlo a pití
la taza|hrnek, šálek|n|Jídlo a pití
la botella|láhev|n|Jídlo a pití
la cuenta|účet|n|Jídlo a pití
el hambre|hlad (ženský rod, ale „el hambre“)|n|Jídlo a pití
la sed|žízeň|n|Jídlo a pití
la casa|dům, domov|n|Dům
el piso|byt, patro|n|Dům
la habitación|pokoj|n|Dům
la cocina|kuchyně|n|Dům
el baño|koupelna, záchod|n|Dům
la puerta|dveře|n|Dům
la ventana|okno|n|Dům
la mesa|stůl|n|Dům
la silla|židle|n|Dům
la cama|postel|n|Dům
la llave|klíč|n|Dům
la nevera|lednice|n|Dům
el jardín|zahrada|n|Dům
la ducha|sprcha|n|Dům
la televisión|televize|n|Dům
el ordenador|počítač|n|Dům
el teléfono|telefon|n|Dům
el móvil|mobil|n|Dům
la ciudad|město|n|Město
el pueblo|vesnice, městečko|n|Město
la calle|ulice|n|Město
la plaza|náměstí|n|Město
el parque|park|n|Město
la tienda|obchod|n|Město
el supermercado|supermarket|n|Město
el mercado|trh|n|Město
el restaurante|restaurace|n|Město
el bar|bar|n|Město
la cafetería|kavárna|n|Město
el banco|banka, lavička|n|Město
el hotel|hotel|n|Město
el hospital|nemocnice|n|Město
la farmacia|lékárna|n|Město
la escuela|škola|n|Škola a práce
la universidad|univerzita|n|Škola a práce
el museo|muzeum|n|Město
el cine|kino|n|Město
la estación|nádraží|n|Cestování
el aeropuerto|letiště|n|Cestování
la playa|pláž|n|Cestování
correos|pošta (úřad)|n|Město
el centro|centrum|n|Město
la fuente|fontána, zdroj|n|Město
el coche|auto|n|Cestování
el autobús|autobus|n|Cestování
el tren|vlak|n|Cestování
el avión|letadlo|n|Cestování
el metro|metro|n|Cestování
la bicicleta|kolo|n|Cestování
el taxi|taxi|n|Cestování
el billete|jízdenka, bankovka|n|Cestování
el viaje|cesta, výlet|n|Cestování
las vacaciones|prázdniny, dovolená|n|Cestování
la maleta|kufr|n|Cestování
el mapa|mapa (mužský rod!)|n|Cestování
el tiempo|čas, počasí|n|Čas
la hora|hodina|n|Čas
el minuto|minuta|n|Čas
el día|den (mužský rod!)|n|Čas
la semana|týden|n|Čas
el mes|měsíc|n|Čas
el año|rok|n|Čas
la mañana|ráno, dopoledne|n|Čas
la tarde|odpoledne, podvečer|n|Čas
la noche|noc, večer|n|Čas
el fin de semana|víkend|n|Čas
el cumpleaños|narozeniny|n|Čas
hoy|dnes|a|Čas
mañana|zítra|a|Čas
ayer|včera|a|Čas
ahora|teď|a|Čas
luego|potom|a|Čas
pronto|brzy|a|Čas
tarde|pozdě|a|Čas
temprano|brzy, časně|a|Čas
siempre|vždycky|a|Čas
nunca|nikdy|a|Čas
a veces|někdy|a|Čas
todavía|ještě, pořád|a|Čas
ya|už|a|Čas
el lunes|pondělí|n|Čas
el martes|úterý|n|Čas
el miércoles|středa|n|Čas
el jueves|čtvrtek|n|Čas
el viernes|pátek|n|Čas
el sábado|sobota|n|Čas
el domingo|neděle|n|Čas
enero|leden|n|Čas
febrero|únor|n|Čas
marzo|březen|n|Čas
abril|duben|n|Čas
mayo|květen|n|Čas
junio|červen|n|Čas
julio|červenec|n|Čas
agosto|srpen|n|Čas
septiembre|září|n|Čas
octubre|říjen|n|Čas
noviembre|listopad|n|Čas
diciembre|prosinec|n|Čas
la primavera|jaro|n|Čas
el verano|léto|n|Čas
el otoño|podzim|n|Čas
el invierno|zima (roční období)|n|Čas
uno|jedna|a|Čísla
dos|dva|a|Čísla
tres|tři|a|Čísla
cuatro|čtyři|a|Čísla
cinco|pět|a|Čísla
seis|šest|a|Čísla
siete|sedm|a|Čísla
ocho|osm|a|Čísla
nueve|devět|a|Čísla
diez|deset|a|Čísla
once|jedenáct|a|Čísla
doce|dvanáct|a|Čísla
quince|patnáct|a|Čísla
veinte|dvacet|a|Čísla
treinta|třicet|a|Čísla
cincuenta|padesát|a|Čísla
cien|sto|a|Čísla
mil|tisíc|a|Čísla
primero|první|a|Čísla
segundo|druhý|a|Čísla
rojo|červený|a|Barvy
azul|modrý|a|Barvy
verde|zelený|a|Barvy
amarillo|žlutý|a|Barvy
negro|černý|a|Barvy
blanco|bílý|a|Barvy
gris|šedý|a|Barvy
marrón|hnědý|a|Barvy
rosa|růžový|a|Barvy
la ropa|oblečení|n|Oblečení
la camisa|košile|n|Oblečení
la camiseta|tričko|n|Oblečení
los pantalones|kalhoty|n|Oblečení
el vestido|šaty|n|Oblečení
los zapatos|boty|n|Oblečení
el abrigo|kabát|n|Oblečení
la chaqueta|bunda, sako|n|Oblečení
el jersey|svetr|n|Oblečení
la bolsa|taška, sáček|n|Oblečení
el trabajo|práce|n|Škola a práce
la oficina|kancelář|n|Škola a práce
el profesor|učitel|n|Škola a práce
la profesora|učitelka|n|Škola a práce
el estudiante|student|n|Škola a práce
la clase|třída, vyučovací hodina|n|Škola a práce
el libro|kniha|n|Škola a práce
el bolígrafo|propiska|n|Škola a práce
la pregunta|otázka|n|Škola a práce
la respuesta|odpověď|n|Škola a práce
la palabra|slovo|n|Škola a práce
el idioma|jazyk (řeč, mužský rod!)|n|Škola a práce
el examen|zkouška|n|Škola a práce
el médico|lékař|n|Škola a práce
el dinero|peníze|n|Obecné
el precio|cena|n|Obecné
el euro|euro|n|Obecné
el nombre|jméno|n|Obecné
la dirección|adresa, směr|n|Obecné
el número|číslo|n|Obecné
la fiesta|večírek, svátek|n|Obecné
el regalo|dárek|n|Obecné
la música|hudba|n|Volný čas
la película|film|n|Volný čas
el deporte|sport|n|Volný čas
el fútbol|fotbal|n|Volný čas
la foto|fotka (ženský rod!)|n|Volný čas
la carta|dopis|n|Obecné
el correo|pošta, e-mail|n|Obecné
el mensaje|zpráva|n|Obecné
el periódico|noviny|n|Obecné
la revista|časopis|n|Obecné
la cosa|věc|n|Obecné
el problema|problém (mužský rod!)|n|Obecné
la vida|život|n|Obecné
el mundo|svět|n|Obecné
el país|země (stát)|n|Obecné
el sol|slunce|n|Příroda a počasí
la lluvia|déšť|n|Příroda a počasí
la nieve|sníh|n|Příroda a počasí
el mar|moře|n|Příroda a počasí
el río|řeka|n|Příroda a počasí
la montaña|hora|n|Příroda a počasí
el árbol|strom|n|Příroda a počasí
la flor|květina|n|Příroda a počasí
el calor|horko|n|Příroda a počasí
el frío|zima (chlad)|n|Příroda a počasí
el perro|pes|n|Zvířata
el gato|kočka|n|Zvířata
el animal|zvíře|n|Zvířata
España|Španělsko|n|Země a jazyky
Chequia|Česko|n|Země a jazyky
el español|španělština, Španěl|n|Země a jazyky
el checo|čeština, Čech|n|Země a jazyky
el inglés|angličtina, Angličan|n|Země a jazyky
el alemán|němčina, Němec|n|Země a jazyky
grande|velký|a|Přídavná jména
pequeño|malý|a|Přídavná jména
bueno|dobrý|a|Přídavná jména
malo|špatný|a|Přídavná jména
nuevo|nový|a|Přídavná jména
viejo|starý|a|Přídavná jména
joven|mladý|a|Přídavná jména
alto|vysoký|a|Přídavná jména
bajo|nízký, malý (postavou)|a|Přídavná jména
largo|dlouhý|a|Přídavná jména
corto|krátký|a|Přídavná jména
bonito|hezký|a|Přídavná jména
feo|ošklivý|a|Přídavná jména
guapo|hezký (o lidech)|a|Přídavná jména
caro|drahý|a|Přídavná jména
barato|levný|a|Přídavná jména
caliente|horký|a|Přídavná jména
frío|studený|a|Přídavná jména
fácil|snadný|a|Přídavná jména
difícil|těžký (obtížný)|a|Přídavná jména
importante|důležitý|a|Přídavná jména
interesante|zajímavý|a|Přídavná jména
aburrido|nudný, znuděný|a|Přídavná jména
contento|spokojený|a|Přídavná jména
feliz|šťastný|a|Přídavná jména
triste|smutný|a|Přídavná jména
cansado|unavený|a|Přídavná jména
enfermo|nemocný|a|Přídavná jména
simpático|milý, sympatický|a|Přídavná jména
rápido|rychlý|a|Přídavná jména
lento|pomalý|a|Přídavná jména
lleno|plný|a|Přídavná jména
vacío|prázdný|a|Přídavná jména
abierto|otevřený|a|Přídavná jména
cerrado|zavřený|a|Přídavná jména
limpio|čistý|a|Přídavná jména
sucio|špinavý|a|Přídavná jména
libre|volný|a|Přídavná jména
ocupado|obsazený, zaneprázdněný|a|Přídavná jména
fresco|čerstvý, chladný|a|Přídavná jména
moderno|moderní|a|Přídavná jména
mejor|lepší, nejlepší|a|Přídavná jména
peor|horší|a|Přídavná jména
mucho|hodně, mnoho|a|Přídavná jména
poco|málo|a|Přídavná jména
todo|všechno, celý|a|Přídavná jména
otro|jiný, další|a|Přídavná jména
mismo|stejný|a|Přídavná jména
cada|každý|a|Přídavná jména
delicioso|výborný (o jídle)|a|Přídavná jména
favorito|oblíbený|a|Přídavná jména
próximo|příští|a|Přídavná jména
último|poslední|a|Přídavná jména
muy|velmi|a|Příslovce
bien|dobře|a|Příslovce
mal|špatně|a|Příslovce
más|víc|a|Příslovce
menos|méně|a|Příslovce
también|také|a|Příslovce
tampoco|také ne|a|Příslovce
aquí|tady|a|Příslovce
allí|tam|a|Příslovce
cerca|blízko|a|Příslovce
lejos|daleko|a|Příslovce
sí|ano|a|Příslovce
no|ne|a|Příslovce
nada|nic|a|Příslovce
solo|jen|a|Příslovce
casi|skoro|a|Příslovce
por favor|prosím|a|Fráze
gracias|děkuji|a|Fráze
de nada|není zač|a|Fráze
hola|ahoj|a|Fráze
adiós|nashledanou|a|Fráze
buenos días|dobrý den (dopoledne)|a|Fráze
buenas noches|dobrý večer, dobrou noc|a|Fráze
perdón|promiňte|a|Fráze
lo siento|je mi líto|a|Fráze
a|do, k, na|a|Předložky a spojky
de|z, od|a|Předložky a spojky
en|v, na|a|Předložky a spojky
con|s|a|Předložky a spojky
sin|bez|a|Předložky a spojky
para|pro, aby|a|Předložky a spojky
por|kvůli, přes, za|a|Předložky a spojky
sobre|na, o|a|Předložky a spojky
al lado de|vedle|a|Předložky a spojky
y|a|a|Předložky a spojky
o|nebo|a|Předložky a spojky
pero|ale|a|Předložky a spojky
porque|protože|a|Předložky a spojky
si|jestli, když|a|Předložky a spojky
cuando|když|a|Předložky a spojky
que|že, který|a|Předložky a spojky
como|jako|a|Předložky a spojky
qué|co, jaký|a|Otázky
quién|kdo|a|Otázky
dónde|kde|a|Otázky
cuándo|kdy|a|Otázky
cómo|jak|a|Otázky
cuánto|kolik|a|Otázky
por qué|proč|a|Otázky
cuál|který|a|Otázky
`,
  A2: `
el bebé|miminko|n|Rodina
el primo|bratranec|n|Rodina
la prima|sestřenice|n|Rodina
el brazo|paže|n|Tělo
el diente|zub|n|Tělo
el corazón|srdce|n|Tělo
la espalda|záda|n|Tělo
la fresa|jahoda|n|Jídlo a pití
la cebolla|cibule|n|Jídlo a pití
el aceite|olej|n|Jídlo a pití
la mantequilla|máslo|n|Jídlo a pití
el bocadillo|bageta (obložená)|n|Jídlo a pití
el cuchillo|nůž|n|Jídlo a pití
el tenedor|vidlička|n|Jídlo a pití
la cuchara|lžíce|n|Jídlo a pití
el salón|obývací pokoj|n|Dům
el dormitorio|ložnice|n|Dům
el sofá|pohovka|n|Dům
la lámpara|lampa|n|Dům
el espejo|zrcadlo|n|Dům
la iglesia|kostel|n|Město
el teatro|divadlo|n|Město
la biblioteca|knihovna|n|Město
el barrio|čtvrť|n|Město
el pasaporte|pas|n|Cestování
el turista|turista|n|Cestování
la falda|sukně|n|Oblečení
el sombrero|klobouk|n|Oblečení
el bolso|kabelka|n|Oblečení
el cuaderno|sešit|n|Škola a práce
el lápiz|tužka|n|Škola a práce
el apellido|příjmení|n|Obecné
el juego|hra|n|Volný čas
la idea|nápad|n|Obecné
el viento|vítr|n|Příroda a počasí
el cielo|nebe|n|Příroda a počasí
el pájaro|pták|n|Zvířata
el caballo|kůň|n|Zvířata
quizás|možná|a|Příslovce
bastante|dost|a|Příslovce
demasiado|příliš|a|Příslovce
despacio|pomalu|a|Příslovce
juntos|spolu|a|Příslovce
desde|od|a|Předložky a spojky
hasta|až do|a|Předložky a spojky
entre|mezi|a|Předložky a spojky
delante de|před|a|Předložky a spojky
detrás de|za|a|Předložky a spojky
adónde|kam|a|Otázky
os|vás, vám (víc lidí)|n|Zájmena
les|jim|n|Zájmena
lo|ho, to|n|Zájmena
algo|něco|n|Zájmena
alguien|někdo|n|Zájmena
nadie|nikdo|n|Zájmena
el mío|můj (samostatně)|n|Zájmena
el tuyo|tvůj (samostatně)|n|Zájmena
aquel|tamten|a|Zájmena
vuestro|váš (víc lidí)|a|Zájmena
cualquier|jakýkoli|a|Zájmena
ducharse|osprchovat se|v|Slovesa
vestirse|obléknout se|v|Slovesa
acostarse|jít spát, lehnout si|v|Slovesa
afeitarse|holit se|v|Slovesa
lavarse|umýt se|v|Slovesa
despertarse|probudit se|v|Slovesa
sentarse|sednout si|v|Slovesa
aburrirse|nudit se|v|Slovesa
divertirse|bavit se|v|Slovesa
quedarse|zůstat|v|Slovesa
irse|odejít, odjet|v|Slovesa
casarse|vzít se, oženit se|v|Slovesa
enamorarse|zamilovat se|v|Slovesa
preocuparse|dělat si starosti|v|Slovesa
equivocarse|splést se|v|Slovesa
sentirse|cítit se|v|Slovesa
desayunar|snídat|v|Slovesa
almorzar|obědvat|v|Slovesa
cenar|večeřet|v|Slovesa
fumar|kouřit|v|Slovesa
probar|ochutnat, vyzkoušet|v|Slovesa
pedir|objednat si, požádat|v|Slovesa
servir|podávat, sloužit|v|Slovesa
reservar|rezervovat|v|Slovesa
alquilar|pronajmout|v|Slovesa
cobrar|vybírat (peníze), dostávat plat|v|Slovesa
ahorrar|šetřit|v|Slovesa
gastar|utrácet|v|Slovesa
devolver|vrátit (něco)|v|Slovesa
prestar|půjčit (někomu)|v|Slovesa
mostrar|ukázat|v|Slovesa
explicar|vysvětlit|v|Slovesa
contar|vyprávět, počítat|v|Slovesa
mandar|poslat|v|Slovesa
enviar|odeslat|v|Slovesa
recibir|dostat, přijmout|v|Slovesa
ocurrir|stát se|v|Slovesa
suceder|stát se, následovat|v|Slovesa
cumplir|splnit, dovršit (věk)|v|Slovesa
celebrar|slavit|v|Slovesa
regalar|darovat|v|Slovesa
sonar|zvonit, znít|v|Slovesa
sonreír|usmívat se|v|Slovesa
reír|smát se|v|Slovesa
llorar|plakat|v|Slovesa
gritar|křičet|v|Slovesa
oír|slyšet|v|Slovesa
oler|vonět, čichat|v|Slovesa
tocar|dotknout se, hrát (na nástroj)|v|Slovesa
pintar|malovat|v|Slovesa
dibujar|kreslit|v|Slovesa
montar|jezdit (na kole, koni), sestavit|v|Slovesa
pasear|procházet se|v|Slovesa
andar|chodit|v|Slovesa
saltar|skákat|v|Slovesa
caer|padat|v|Slovesa
caerse|upadnout|v|Slovesa
romper|rozbít|v|Slovesa
arreglar|opravit|v|Slovesa
funcionar|fungovat|v|Slovesa
encender|zapnout, zapálit|v|Slovesa
apagar|vypnout, zhasnout|v|Slovesa
cargar|nabít, naložit|v|Slovesa
descargar|stáhnout (soubor)|v|Slovesa
guardar|uložit, schovat|v|Slovesa
borrar|smazat|v|Slovesa
elegir|vybrat si|v|Slovesa
decidir|rozhodnout|v|Slovesa
intentar|zkusit|v|Slovesa
conseguir|získat, dokázat|v|Slovesa
lograr|dosáhnout|v|Slovesa
acabar|skončit, dokončit|v|Slovesa
continuar|pokračovat|v|Slovesa
seguir|pokračovat, sledovat|v|Slovesa
parar|zastavit|v|Slovesa
cruzar|přejít (ulici)|v|Slovesa
girar|odbočit, otočit|v|Slovesa
aparcar|zaparkovat|v|Slovesa
reparar|opravit|v|Slovesa
mover|pohnout|v|Slovesa
mudarse|přestěhovat se|v|Slovesa
sacar|vytáhnout, vybrat (peníze)|v|Slovesa
meter|vložit, strčit|v|Slovesa
coger|vzít, chytit|v|Slovesa
tirar|hodit, vyhodit|v|Slovesa
recoger|vyzvednout, sebrat|v|Slovesa
ordenar|uklidit, seřadit|v|Slovesa
planchar|žehlit|v|Slovesa
fregar|umýt (nádobí)|v|Slovesa
cuidar|starat se|v|Slovesa
crecer|růst|v|Slovesa
nacer|narodit se|v|Slovesa
morir|zemřít|v|Slovesa
cambiarse|převléknout se|v|Slovesa
quejarse|stěžovat si|v|Slovesa
mentir|lhát|v|Slovesa
permitir|dovolit|v|Slovesa
prohibir|zakázat|v|Slovesa
hacer falta|být potřeba|v|Slovesa
compartir|sdílet, dělit se|v|Slovesa
participar|účastnit se|v|Slovesa
practicar|cvičit, procvičovat|v|Slovesa
entrenar|trénovat|v|Slovesa
ganarse la vida|vydělávat si na živobytí|v|Slovesa
la salud|zdraví|n|Zdraví
el dolor|bolest|n|Zdraví
la fiebre|horečka|n|Zdraví
la gripe|chřipka|n|Zdraví
el resfriado|nachlazení|n|Zdraví
la tos|kašel|n|Zdraví
la pastilla|prášek, tableta|n|Zdraví
la medicina|lék, medicína|n|Zdraví
la receta|recept (lékařský i kuchařský)|n|Zdraví
el dentista|zubař|n|Zdraví
la enfermera|zdravotní sestra|n|Zdraví
la cita|schůzka, termín|n|Zdraví
la ambulancia|sanitka|n|Zdraví
el accidente|nehoda|n|Zdraví
la herida|zranění|n|Zdraví
el cuello|krk|n|Tělo
la garganta|hrdlo|n|Tělo
el hombro|rameno|n|Tělo
el dedo|prst|n|Tělo
la rodilla|koleno|n|Tělo
la oreja|ucho|n|Tělo
la cara|obličej|n|Tělo
la piel|kůže|n|Tělo
el cuerpo|tělo|n|Tělo
la sangre|krev|n|Tělo
el viajero|cestovatel|n|Cestování
el vuelo|let|n|Cestování
la reserva|rezervace|n|Cestování
la habitación doble|dvoulůžkový pokoj|n|Cestování
la recepción|recepce|n|Cestování
el equipaje|zavazadla|n|Cestování
la mochila|batoh|n|Cestování
la frontera|hranice|n|Cestování
la aduana|celnice|n|Cestování
el andén|nástupiště|n|Cestování
la salida|odjezd, východ|n|Cestování
la llegada|příjezd|n|Cestování
el horario|jízdní řád, rozvrh|n|Cestování
el retraso|zpoždění|n|Cestování
la parada|zastávka|n|Cestování
la carretera|silnice|n|Cestování
la autopista|dálnice|n|Cestování
el puerto|přístav|n|Cestování
el barco|loď|n|Cestování
la gasolinera|benzínka|n|Cestování
el semáforo|semafor|n|Cestování
la esquina|roh|n|Město
el puente|most|n|Město
el edificio|budova|n|Město
el ayuntamiento|radnice|n|Město
la catedral|katedrála|n|Město
el castillo|hrad|n|Město
la torre|věž|n|Město
el monumento|památka|n|Město
la oficina de turismo|turistické informace|n|Město
el centro comercial|obchodní centrum|n|Město
la panadería|pekárna|n|Město
la carnicería|řeznictví|n|Město
la peluquería|kadeřnictví|n|Město
la librería|knihkupectví|n|Město
la comisaría|policejní stanice|n|Město
la policía|policie|n|Město
el polideportivo|sportovní hala|n|Město
la piscina|bazén|n|Město
el estadio|stadion|n|Město
el zoo|zoo|n|Město
el campo|venkov, hřiště, pole|n|Příroda a počasí
el bosque|les|n|Příroda a počasí
el lago|jezero|n|Příroda a počasí
la isla|ostrov|n|Příroda a počasí
la costa|pobřeží|n|Příroda a počasí
la arena|písek|n|Příroda a počasí
la ola|vlna|n|Příroda a počasí
la nube|mrak|n|Příroda a počasí
la tormenta|bouřka|n|Příroda a počasí
la niebla|mlha|n|Příroda a počasí
el grado|stupeň|n|Příroda a počasí
la temperatura|teplota|n|Příroda a počasí
el clima|podnebí|n|Příroda a počasí
la estrella|hvězda|n|Příroda a počasí
la luna|měsíc (na obloze)|n|Příroda a počasí
la planta|rostlina, patro|n|Příroda a počasí
la hoja|list|n|Příroda a počasí
la piedra|kámen|n|Příroda a počasí
el pez|ryba (živá)|n|Zvířata
la vaca|kráva|n|Zvířata
el cerdo|prase|n|Zvířata
la gallina|slepice|n|Zvířata
el ratón|myš|n|Zvířata
el conejo|králík|n|Zvířata
la oveja|ovce|n|Zvířata
el oso|medvěd|n|Zvířata
el insecto|hmyz|n|Zvířata
la mascota|domácí mazlíček|n|Zvířata
la carrera|závod, studium (obor)|n|Škola a práce
el curso|kurz, ročník|n|Škola a práce
la asignatura|vyučovací předmět|n|Škola a práce
la nota|známka, poznámka|n|Škola a práce
los deberes|domácí úkoly|n|Škola a práce
el ejercicio|cvičení|n|Škola a práce
el error|chyba|n|Škola a práce
el diccionario|slovník|n|Škola a práce
la mochila escolar|školní batoh|n|Škola a práce
el horario de trabajo|pracovní doba|n|Škola a práce
la empresa|firma|n|Škola a práce
el jefe|šéf|n|Škola a práce
el compañero|kolega, spolužák|n|Škola a práce
el sueldo|plat|n|Škola a práce
la reunión|porada, schůzka|n|Škola a práce
el proyecto|projekt|n|Škola a práce
la entrevista|pohovor, rozhovor|n|Škola a práce
el currículum|životopis|n|Škola a práce
el puesto|pracovní místo|n|Škola a práce
el cliente|zákazník|n|Škola a práce
el camarero|číšník|n|Profese
el cocinero|kuchař|n|Profese
el abogado|právník|n|Profese
el ingeniero|inženýr|n|Profese
el policía|policista|n|Profese
el bombero|hasič|n|Profese
el conductor|řidič|n|Profese
el vendedor|prodavač|n|Profese
el periodista|novinář|n|Profese
el escritor|spisovatel|n|Profese
el artista|umělec|n|Profese
el músico|hudebník|n|Profese
el actor|herec|n|Profese
el cantante|zpěvák|n|Profese
el agricultor|zemědělec|n|Profese
el funcionario|úředník|n|Profese
el jubilado|důchodce|n|Profese
el desempleo|nezaměstnanost|n|Profese
la cuchilla|žiletka|n|Dům
el armario|skříň|n|Dům
la estantería|police, regál|n|Dům
la alfombra|koberec|n|Dům
la cortina|záclona|n|Dům
la pared|zeď|n|Dům
el suelo|podlaha, zem|n|Dům
el techo|strop, střecha|n|Dům
la escalera|schodiště, žebřík|n|Dům
el ascensor|výtah|n|Dům
la terraza|terasa|n|Dům
el balcón|balkon|n|Dům
el garaje|garáž|n|Dům
la calefacción|topení|n|Dům
el aire acondicionado|klimatizace|n|Dům
la luz|světlo, elektřina|n|Dům
el enchufe|zásuvka|n|Dům
la lavadora|pračka|n|Dům
el lavavajillas|myčka|n|Dům
el microondas|mikrovlnka|n|Dům
el horno|trouba|n|Dům
la sartén|pánev|n|Dům
la olla|hrnec|n|Dům
la basura|odpadky|n|Dům
el alquiler|nájem|n|Dům
el vecindario|sousedství|n|Dům
la almohada|polštář|n|Dům
la sábana|prostěradlo|n|Dům
la toalla|ručník|n|Dům
el jabón|mýdlo|n|Dům
el champú|šampon|n|Dům
el cepillo de dientes|zubní kartáček|n|Dům
la camiseta interior|tílko|n|Oblečení
los vaqueros|džíny|n|Oblečení
el traje|oblek|n|Oblečení
la corbata|kravata|n|Oblečení
los calcetines|ponožky|n|Oblečení
las botas|holínky, kozačky|n|Oblečení
las zapatillas|tenisky, papuče|n|Oblečení
la gorra|kšiltovka|n|Oblečení
la bufanda|šála|n|Oblečení
los guantes|rukavice|n|Oblečení
el cinturón|pásek|n|Oblečení
las gafas|brýle|n|Oblečení
el reloj|hodinky, hodiny|n|Oblečení
el anillo|prsten|n|Oblečení
el bañador|plavky|n|Oblečení
la talla|velikost (oblečení)|n|Oblečení
el probador|kabinka (na zkoušení)|n|Oblečení
la oferta|nabídka, sleva|n|Nakupování
el descuento|sleva|n|Nakupování
las rebajas|výprodej|n|Nakupování
la tarjeta|karta|n|Nakupování
el efectivo|hotovost|n|Nakupování
el cambio|drobné, změna|n|Nakupování
el recibo|účtenka|n|Nakupování
la caja|pokladna, krabice|n|Nakupování
el kilo|kilo|n|Nakupování
el paquete|balík, balení|n|Nakupování
la lata|plechovka|n|Nakupování
el bote|sklenice (zavařovací)|n|Nakupování
la cesta|košík|n|Nakupování
el carrito|nákupní vozík|n|Nakupování
la docena|tucet|n|Nakupování
el ajo|česnek|n|Jídlo a pití
la zanahoria|mrkev|n|Jídlo a pití
la lechuga|hlávkový salát|n|Jídlo a pití
el pepino|okurka|n|Jídlo a pití
el pimiento|paprika|n|Jídlo a pití
las judías|fazole|n|Jídlo a pití
el limón|citron|n|Jídlo a pití
la uva|hrozen|n|Jídlo a pití
la pera|hruška|n|Jídlo a pití
el melón|meloun (cukrový)|n|Jídlo a pití
la sandía|meloun (vodní)|n|Jídlo a pití
la cereza|třešně|n|Jídlo a pití
el melocotón|broskev|n|Jídlo a pití
la carne de cerdo|vepřové maso|n|Jídlo a pití
la ternera|telecí, hovězí|n|Jídlo a pití
el chorizo|chorizo (klobása)|n|Jídlo a pití
las gambas|krevety|n|Jídlo a pití
el marisco|plody moře|n|Jídlo a pití
la tortilla|omeleta (španělská s bramborami)|n|Jídlo a pití
la paella|paella|n|Jídlo a pití
el pastel|zákusek, koláč|n|Jídlo a pití
la galleta|sušenka|n|Jídlo a pití
el yogur|jogurt|n|Jídlo a pití
la nata|smetana|n|Jídlo a pití
la mermelada|marmeláda|n|Jídlo a pití
la miel|med|n|Jídlo a pití
la pimienta|pepř|n|Jídlo a pití
el vinagre|ocet|n|Jídlo a pití
la harina|mouka|n|Jídlo a pití
el refresco|limonáda|n|Jídlo a pití
el agua con gas|perlivá voda|n|Jídlo a pití
el hielo|led|n|Jídlo a pití
la copa|sklenka (na víno)|n|Jídlo a pití
el menú del día|polední menu|n|Jídlo a pití
el primer plato|předkrm, první chod|n|Jídlo a pití
el postre|dezert|n|Jídlo a pití
la propina|spropitné|n|Jídlo a pití
la ración|porce|n|Jídlo a pití
las tapas|tapas (malé jednohubky)|n|Jídlo a pití
el sabor|chuť|n|Jídlo a pití
el ocio|volný čas|n|Volný čas
la afición|koníček|n|Volný čas
el concierto|koncert|n|Volný čas
la exposición|výstava|n|Volný čas
la entrada|vstupenka, vchod|n|Volný čas
la canción|píseň|n|Volný čas
la guitarra|kytara|n|Volný čas
el piano|klavír|n|Volný čas
la novela|román|n|Volný čas
el cuento|pohádka, povídka|n|Volný čas
el partido|zápas|n|Volný čas
el equipo|tým, vybavení|n|Volný čas
el baloncesto|basketbal|n|Volný čas
el tenis|tenis|n|Volný čas
el gimnasio|posilovna|n|Volný čas
la excursión|výlet|n|Volný čas
el paseo|procházka|n|Volný čas
la foto de grupo|skupinová fotka|n|Volný čas
el videojuego|videohra|n|Volný čas
la serie|seriál|n|Volný čas
la red social|sociální síť|n|Technika
internet|internet|n|Technika
la contraseña|heslo|n|Technika
la aplicación|aplikace|n|Technika
la pantalla|obrazovka|n|Technika
el portátil|notebook|n|Technika
la cámara|fotoaparát, kamera|n|Technika
el cargador|nabíječka|n|Technika
la batería|baterie|n|Technika
el correo electrónico|e-mail|n|Technika
la página web|webová stránka|n|Technika
el archivo|soubor|n|Technika
la llamada|hovor|n|Technika
el sentimiento|pocit|n|Pocity
la alegría|radost|n|Pocity
el miedo|strach|n|Pocity
la vergüenza|stud|n|Pocity
la suerte|štěstí (náhoda)|n|Pocity
el amor|láska|n|Pocity
la amistad|přátelství|n|Pocity
la boda|svatba|n|Události
el nacimiento|narození|n|Události
la Navidad|Vánoce|n|Události
la Semana Santa|Velikonoce|n|Události
el Año Nuevo|Nový rok|n|Události
la invitación|pozvánka|n|Události
la sorpresa|překvapení|n|Události
la historia|historie, příběh|n|Obecné
la verdad|pravda|n|Obecné
la mentira|lež|n|Obecné
la razón|důvod, rozum|n|Obecné
la opinión|názor|n|Obecné
el consejo|rada|n|Obecné
la ayuda|pomoc|n|Obecné
la forma|tvar, způsob|n|Obecné
el tamaño|velikost|n|Obecné
el color|barva|n|Obecné
la parte|část|n|Obecné
el lado|strana|n|Obecné
el sitio|místo|n|Obecné
el lugar|místo|n|Obecné
el final|konec|n|Obecné
el principio|začátek|n|Obecné
la mitad|polovina|n|Obecné
el resto|zbytek|n|Obecné
la vez|krát, jednou|n|Obecné
el momento|okamžik|n|Obecné
la época|období, doba|n|Čas
el siglo|století|n|Čas
la fecha|datum|n|Čas
un cuarto (de hora)|čtvrt (hodiny)|n|Čas
la media hora|půlhodina|n|Čas
el mediodía|poledne|n|Čas
la medianoche|půlnoc|n|Čas
anoche|včera večer|a|Čas
anteayer|předevčírem|a|Čas
pasado mañana|pozítří|a|Čas
el año pasado|loni|a|Čas
el año que viene|příští rok|a|Čas
la semana pasada|minulý týden|a|Čas
antes|dříve, předtím|a|Čas
después|potom, později|a|Čas
mientras|zatímco|a|Čas
enseguida|hned|a|Čas
de repente|najednou|a|Čas
a menudo|často|a|Čas
normalmente|obvykle|a|Čas
todos los días|každý den|a|Čas
de niño|jako dítě, když jsem byl malý|a|Čas
trece|třináct|a|Čísla
catorce|čtrnáct|a|Čísla
dieciséis|šestnáct|a|Čísla
dieciocho|osmnáct|a|Čísla
cuarenta|čtyřicet|a|Čísla
sesenta|šedesát|a|Čísla
setenta|sedmdesát|a|Čísla
ochenta|osmdesát|a|Čísla
noventa|devadesát|a|Čísla
doscientos|dvě stě|a|Čísla
quinientos|pět set|a|Čísla
`,
  B1: `
un millón|milion|a|Čísla
tercero|třetí|a|Čísla
último piso|nejvyšší patro|a|Čísla
la primera vez|poprvé|a|Čísla
mayor|starší, větší|a|Přídavná jména
menor|mladší, menší|a|Přídavná jména
gordo|tlustý|a|Přídavná jména
delgado|štíhlý|a|Přídavná jména
fuerte|silný|a|Přídavná jména
débil|slabý|a|Přídavná jména
rico|bohatý, chutný|a|Přídavná jména
pobre|chudý|a|Přídavná jména
tímido|stydlivý|a|Přídavná jména
alegre|veselý|a|Přídavná jména
serio|vážný|a|Přídavná jména
tranquilo|klidný|a|Přídavná jména
nervioso|nervózní|a|Přídavná jména
preocupado|ustaraný|a|Přídavná jména
enfadado|naštvaný|a|Přídavná jména
sorprendido|překvapený|a|Přídavná jména
amable|laskavý, vlídný|a|Přídavná jména
educado|zdvořilý|a|Přídavná jména
divertido|zábavný|a|Přídavná jména
inteligente|inteligentní|a|Přídavná jména
trabajador|pracovitý|a|Přídavná jména
perezoso|líný|a|Přídavná jména
famoso|slavný|a|Přídavná jména
increíble|neuvěřitelný, úžasný|a|Přídavná jména
precioso|nádherný|a|Přídavná jména
horrible|hrozný|a|Přídavná jména
tranquila (zona)|klidná (oblast)|a|Přídavná jména
ruidoso|hlučný|a|Přídavná jména
peligroso|nebezpečný|a|Přídavná jména
seguro|bezpečný, jistý|a|Přídavná jména
cómodo|pohodlný|a|Přídavná jména
incómodo|nepohodlný|a|Přídavná jména
útil|užitečný|a|Přídavná jména
gratis|zdarma|a|Přídavná jména
público|veřejný|a|Přídavná jména
privado|soukromý|a|Přídavná jména
propio|vlastní|a|Přídavná jména
diferente|odlišný|a|Přídavná jména
igual|stejný|a|Přídavná jména
parecido|podobný|a|Přídavná jména
raro|zvláštní, vzácný|a|Přídavná jména
normal|normální|a|Přídavná jména
típico|typický|a|Přídavná jména
extranjero|zahraniční, cizinec|a|Přídavná jména
antiguo|starobylý, bývalý|a|Přídavná jména
moderno|moderní|a|Přídavná jména
ancho|široký|a|Přídavná jména
estrecho|úzký|a|Přídavná jména
pesado|těžký (váhou), otravný|a|Přídavná jména
ligero|lehký|a|Přídavná jména
duro|tvrdý|a|Přídavná jména
blando|měkký|a|Přídavná jména
dulce|sladký|a|Přídavná jména
salado|slaný|a|Přídavná jména
picante|pálivý|a|Přídavná jména
amargo|hořký|a|Přídavná jména
crudo|syrový|a|Přídavná jména
maduro|zralý|a|Přídavná jména
seco|suchý|a|Přídavná jména
mojado|mokrý|a|Přídavná jména
oscuro|tmavý|a|Přídavná jména
claro (color)|světlý|a|Přídavná jména
nublado|zatažený|a|Přídavná jména
soleado|slunečný|a|Přídavná jména
lluvioso|deštivý|a|Přídavná jména
bastante bien|docela dobře|a|Příslovce
quizá|možná|a|Příslovce
seguramente|určitě, nejspíš|a|Příslovce
de verdad|opravdu|a|Příslovce
sobre todo|hlavně|a|Příslovce
además|navíc|a|Příslovce
incluso|dokonce|a|Příslovce
solamente|pouze|a|Příslovce
apenas|sotva|a|Příslovce
ya no|už ne|a|Příslovce
todavía no|ještě ne|a|Příslovce
otra vez|znovu|a|Příslovce
en serio|vážně|a|Příslovce
por suerte|naštěstí|a|Příslovce
por desgracia|bohužel|a|Příslovce
dentro|uvnitř|a|Příslovce
fuera|venku|a|Příslovce
arriba|nahoře|a|Příslovce
abajo|dole|a|Příslovce
enfrente|naproti|a|Příslovce
alrededor|kolem|a|Příslovce
a la derecha|vpravo|a|Příslovce
a la izquierda|vlevo|a|Příslovce
todo recto|rovně|a|Příslovce
en algún sitio|někde|a|Příslovce
en ningún sitio|nikde|a|Příslovce
debajo de|pod|a|Předložky a spojky
encima de|nad, na|a|Předložky a spojky
contra|proti|a|Předložky a spojky
hacia|směrem k|a|Předložky a spojky
durante|během|a|Předložky a spojky
según|podle|a|Předložky a spojky
excepto|kromě|a|Předložky a spojky
cerca de|blízko (čeho)|a|Předložky a spojky
lejos de|daleko od|a|Předložky a spojky
antes de|před (časově)|a|Předložky a spojky
después de|po (časově)|a|Předložky a spojky
aunque|i když|a|Předložky a spojky
sino|nýbrž, ale|a|Předložky a spojky
ni|ani|a|Předložky a spojky
entonces|tak, tedy, potom|a|Předložky a spojky
por eso|proto|a|Předložky a spojky
así que|takže|a|Předložky a spojky
pues|no, tak|a|Předložky a spojky
más que|víc než|a|Srovnání
menos que|méně než|a|Srovnání
tan … como|stejně … jako|a|Srovnání
tanto como|tolik jako|a|Srovnání
el mejor|nejlepší|a|Srovnání
el peor|nejhorší|a|Srovnání
¿qué tal?|jak se máš?|a|Fráze
de acuerdo|souhlasím, dobře|a|Fráze
vale|dobře, OK|a|Fráze
¡qué bien!|to je skvělé!|a|Fráze
¡qué pena!|to je škoda!|a|Fráze
¡enhorabuena!|gratuluji!|a|Fráze
¡feliz cumpleaños!|všechno nejlepší k narozeninám!|a|Fráze
¡buen viaje!|šťastnou cestu!|a|Fráze
¡que aproveche!|dobrou chuť!|a|Fráze
¡salud!|na zdraví!|a|Fráze
con permiso|s dovolením|a|Fráze
no importa|to nevadí|a|Fráze
me da igual|je mi to jedno|a|Fráze
tener razón|mít pravdu|a|Fráze
tener prisa|spěchat|a|Fráze
tener miedo|bát se|a|Fráze
tener frío|být zima (komu)|a|Fráze
tener calor|být horko (komu)|a|Fráze
tener sueño|být ospalý|a|Fráze
tener que|muset|a|Fráze
hay que|je třeba|a|Fráze
hace calor|je horko|a|Fráze
hace frío|je zima|a|Fráze
hace sol|svítí slunce|a|Fráze
hace viento|fouká vítr|a|Fráze
hace buen tiempo|je hezky|a|Fráze
hace mal tiempo|je ošklivo|a|Fráze
está nublado|je zataženo|a|Fráze
ir de compras|jít nakupovat|a|Fráze
ir de vacaciones|jet na dovolenou|a|Fráze
dar un paseo|jít na procházku|a|Fráze
hacer la compra|nakoupit (potraviny)|a|Fráze
hacer deporte|sportovat|a|Fráze
hacer una foto|vyfotit|a|Fráze
echar de menos|stýskat se|a|Fráze
darse cuenta|uvědomit si|a|Fráze
Francia|Francie|n|Země a jazyky
Alemania|Německo|n|Země a jazyky
Italia|Itálie|n|Země a jazyky
Inglaterra|Anglie|n|Země a jazyky
Portugal|Portugalsko|n|Země a jazyky
Europa|Evropa|n|Země a jazyky
América|Amerika|n|Země a jazyky
México|Mexiko|n|Země a jazyky
Argentina|Argentina|n|Země a jazyky
el francés|francouzština, Francouz|n|Země a jazyky
el italiano|italština, Ital|n|Země a jazyky
el portugués|portugalština, Portugalec|n|Země a jazyky
la lengua materna|mateřský jazyk|n|Země a jazyky
el extranjero|cizina, cizinec|n|Země a jazyky
el norte|sever|n|Země a jazyky
el sur|jih|n|Země a jazyky
el este|východ|n|Země a jazyky
el oeste|západ|n|Země a jazyky
la capital|hlavní město|n|Země a jazyky
la región|oblast|n|Země a jazyky
la provincia|provincie|n|Země a jazyky
el habitante|obyvatel|n|Země a jazyky
la boca de metro|vstup do metra|n|Město
la línea|linka, čára|n|Cestování
el billete de ida y vuelta|zpáteční jízdenka|n|Cestování
el abono|permanentka, předplatné|n|Cestování
el carné de conducir|řidičský průkaz|n|Cestování
el DNI|občanský průkaz (ve Španělsku)|n|Cestování
la tarjeta de embarque|palubní vstupenka|n|Cestování
el destino|cíl, osud|n|Cestování
el camping|kemp|n|Cestování
el albergue|hostel|n|Cestování
la tienda de campaña|stan|n|Cestování
el recuerdo|suvenýr, vzpomínka|n|Cestování
la postal|pohlednice|n|Cestování
el sello|známka (poštovní)|n|Cestování
el sobre|obálka|n|Obecné
el buzón|poštovní schránka|n|Obecné
la caja de ahorros|spořitelna|n|Obecné
el cajero automático|bankomat|n|Obecné
la cuenta bancaria|bankovní účet|n|Obecné
el préstamo|půjčka|n|Obecné
el impuesto|daň|n|Obecné
la ley|zákon|n|Obecné
el gobierno|vláda|n|Obecné
el voto|hlas (ve volbách)|n|Obecné
la noticia|zpráva (novinka)|n|Obecné
el anuncio|reklama, inzerát|n|Obecné
el tráfico|doprava, provoz|n|Obecné
el ruido|hluk|n|Obecné
el humo|kouř|n|Obecné
el fuego|oheň|n|Obecné
el peligro|nebezpečí|n|Obecné
la ayuda médica|lékařská pomoc|n|Zdraví
la crema|krém|n|Zdraví
la vacuna|očkování|n|Zdraví
el seguro|pojištění|n|Zdraví
el cansancio|únava|n|Zdraví
la dieta|strava, dieta|n|Zdraví
el peso|váha|n|Zdraví
la altura|výška|n|Zdraví
aconsejar|radit|v|Slovesa
advertir|varovat, upozornit|v|Slovesa
alegrarse|mít radost|v|Slovesa
apetecer|mít chuť (me apetece)|v|Slovesa
aprobar|schválit, udělat zkoušku|v|Slovesa
suspender|neudělat zkoušku, přerušit|v|Slovesa
asistir|zúčastnit se (a)|v|Slovesa
atender|obsloužit, věnovat se|v|Slovesa
aumentar|zvýšit|v|Slovesa
disminuir|snížit|v|Slovesa
avisar|dát vědět, varovat|v|Slovesa
cancelar|zrušit|v|Slovesa
comprobar|ověřit|v|Slovesa
confiar|důvěřovat|v|Slovesa
construir|stavět|v|Slovesa
convencer|přesvědčit|v|Slovesa
convertirse|stát se (čím)|v|Slovesa
crear|vytvořit|v|Slovesa
cumplir años|mít narozeniny|v|Slovesa
dedicarse|věnovat se (profesně)|v|Slovesa
depender|záviset|v|Slovesa
desarrollar|rozvíjet|v|Slovesa
desaparecer|zmizet|v|Slovesa
describir|popsat|v|Slovesa
descubrir|objevit|v|Slovesa
desear|přát si|v|Slovesa
despedirse|rozloučit se|v|Slovesa
detener|zastavit, zatknout|v|Slovesa
discutir|hádat se, diskutovat|v|Slovesa
disfrutar|užívat si|v|Slovesa
dudar|pochybovat|v|Slovesa
echar|hodit, vyhodit, nalít|v|Slovesa
elegir carrera|vybrat si obor|v|Slovesa
emocionarse|dojmout se|v|Slovesa
encantar|moc se líbit (me encanta)|v|Slovesa
enfadarse|naštvat se|v|Slovesa
engordar|přibrat|v|Slovesa
adelgazar|zhubnout|v|Slovesa
entregar|odevzdat, doručit|v|Slovesa
escoger|vybrat|v|Slovesa
evitar|vyhnout se|v|Slovesa
existir|existovat|v|Slovesa
fallar|selhat|v|Slovesa
fijarse|všimnout si|v|Slovesa
firmar|podepsat|v|Slovesa
formar|vytvořit, vzdělat|v|Slovesa
importar|záležet, dovážet|v|Slovesa
imaginar|představit si|v|Slovesa
incluir|zahrnout|v|Slovesa
indicar|ukázat, naznačit|v|Slovesa
informar|informovat|v|Slovesa
insistir|trvat na něčem|v|Slovesa
interesar|zajímat|v|Slovesa
jubilarse|odejít do důchodu|v|Slovesa
lamentar|litovat|v|Slovesa
mantener|udržovat|v|Slovesa
marcharse|odejít|v|Slovesa
mejorar|zlepšit|v|Slovesa
molestar|obtěžovat, vadit|v|Slovesa
negar|popřít|v|Slovesa
notar|zaznamenat, všimnout si|v|Slovesa
obligar|nutit|v|Slovesa
obtener|získat|v|Slovesa
ofrecer|nabídnout|v|Slovesa
opinar|mít názor|v|Slovesa
organizar|organizovat|v|Slovesa
parecerse|podobat se|v|Slovesa
pertenecer|patřit|v|Slovesa
prometer|slíbit|v|Slovesa
proponer|navrhnout|v|Slovesa
proteger|chránit|v|Slovesa
publicar|zveřejnit|v|Slovesa
quitar|vzít pryč, sundat|v|Slovesa
realizar|uskutečnit|v|Slovesa
reconocer|poznat, uznat|v|Slovesa
reducir|snížit|v|Slovesa
relajarse|uvolnit se|v|Slovesa
resolver|vyřešit|v|Slovesa
respetar|respektovat|v|Slovesa
respirar|dýchat|v|Slovesa
reunirse|sejít se|v|Slovesa
rogar|prosit|v|Slovesa
salvar|zachránit|v|Slovesa
sufrir|trpět|v|Slovesa
sugerir|navrhnout|v|Slovesa
superar|překonat|v|Slovesa
tardar|trvat (dlouho), zdržet se|v|Slovesa
temer|obávat se|v|Slovesa
tratar|zacházet, snažit se (de)|v|Slovesa
valer|stát (za), mít hodnotu|v|Slovesa
votar|volit, hlasovat|v|Slovesa
soler|mívat ve zvyku|v|Slovesa
acabar de|právě (něco udělat)|v|Slovesa
dejar de|přestat|v|Slovesa
volver a|znovu (něco udělat)|v|Slovesa
llevar a cabo|uskutečnit|v|Slovesa
la sociedad|společnost|n|Společnost
la política|politika|n|Společnost
el político|politik|n|Společnost
la elección|volba, výběr|n|Společnost
el presidente|prezident|n|Společnost
el ciudadano|občan|n|Společnost
el derecho|právo|n|Společnost
la libertad|svoboda|n|Společnost
la guerra|válka|n|Společnost
la paz|mír|n|Společnost
la crisis|krize|n|Společnost
la economía|ekonomika|n|Společnost
el paro|nezaměstnanost|n|Společnost
la pobreza|chudoba|n|Společnost
la riqueza|bohatství|n|Společnost
la cultura|kultura|n|Společnost
la tradición|tradice|n|Společnost
la costumbre|zvyk|n|Společnost
la religión|náboženství|n|Společnost
la educación|vzdělání, výchova|n|Společnost
el medio ambiente|životní prostředí|n|Příroda a počasí
la contaminación|znečištění|n|Příroda a počasí
el reciclaje|recyklace|n|Příroda a počasí
la energía|energie|n|Příroda a počasí
el cambio climático|změna klimatu|n|Příroda a počasí
la naturaleza|příroda|n|Příroda a počasí
el paisaje|krajina|n|Příroda a počasí
el desierto|poušť|n|Příroda a počasí
la selva|džungle|n|Příroda a počasí
el volcán|sopka|n|Příroda a počasí
el terremoto|zemětřesení|n|Příroda a počasí
la inundación|povodeň|n|Příroda a počasí
la sequía|sucho|n|Příroda a počasí
el medio de transporte|dopravní prostředek|n|Cestování
la experiencia|zkušenost|n|Obecné
la oportunidad|příležitost|n|Obecné
la situación|situace|n|Obecné
la solución|řešení|n|Obecné
la causa|příčina|n|Obecné
la consecuencia|následek|n|Obecné
el resultado|výsledek|n|Obecné
el objetivo|cíl|n|Obecné
el sueño|sen, spánek|n|Obecné
el deseo|přání|n|Obecné
la esperanza|naděje|n|Obecné
la duda|pochybnost|n|Obecné
la necesidad|potřeba|n|Obecné
la ventaja|výhoda|n|Obecné
la desventaja|nevýhoda|n|Obecné
el éxito|úspěch|n|Obecné
el fracaso|neúspěch|n|Obecné
la diferencia|rozdíl|n|Obecné
la relación|vztah|n|Obecné
la pareja|pár, partner|n|Obecné
el carácter|povaha|n|Obecné
la personalidad|osobnost|n|Obecné
la confianza|důvěra|n|Obecné
el respeto|respekt|n|Obecné
la paciencia|trpělivost|n|Obecné
la culpa|vina|n|Obecné
el recuerdo de infancia|vzpomínka z dětství|n|Obecné
la infancia|dětství|n|Obecné
la juventud|mládí|n|Obecné
la vejez|stáří|n|Obecné
el adolescente|dospívající|n|Lidé
el adulto|dospělý|n|Lidé
el anciano|stařec, senior|n|Lidé
el desconocido|cizí člověk|n|Lidé
el ser humano|lidská bytost|n|Lidé
la población|obyvatelstvo|n|Společnost
el tema|téma (mužský rod!)|n|Obecné
el sistema|systém (mužský rod!)|n|Obecné
el programa|program (mužský rod!)|n|Obecné
el idioma extranjero|cizí jazyk|n|Škola a práce
el título|titul, diplom|n|Škola a práce
la beca|stipendium|n|Škola a práce
el máster|magisterský studijní program|n|Škola a práce
la investigación|výzkum, vyšetřování|n|Škola a práce
el conocimiento|znalost|n|Škola a práce
la habilidad|dovednost|n|Škola a práce
el contrato|smlouva|n|Škola a práce
el horario flexible|pružná pracovní doba|n|Škola a práce
las prácticas|praxe, stáž|n|Škola a práce
el empleado|zaměstnanec|n|Škola a práce
el empresario|podnikatel|n|Škola a práce
la carrera profesional|kariéra|n|Škola a práce
el aumento de sueldo|zvýšení platu|n|Škola a práce
la huelga|stávka|n|Škola a práce
el medio de comunicación|médium|n|Média
la prensa|tisk|n|Média
la televisión pública|veřejnoprávní televize|n|Média
la noticia falsa|falešná zpráva|n|Média
el artículo|článek|n|Média
el titular|titulek|n|Média
la publicidad|reklama|n|Média
la entrevista de trabajo|pracovní pohovor|n|Média
el usuario|uživatel|n|Technika
la pantalla táctil|dotyková obrazovka|n|Technika
el mensaje de voz|hlasová zpráva|n|Technika
la conexión|připojení|n|Technika
la red|síť|n|Technika
el ordenador portátil|notebook|n|Technika
el programa informático|počítačový program|n|Technika
la tecnología|technologie|n|Technika
la inteligencia artificial|umělá inteligence|n|Technika
la clínica|klinika|n|Zdraví
el síntoma|příznak|n|Zdraví
la enfermedad|nemoc|n|Zdraví
el tratamiento|léčba|n|Zdraví
la operación|operace|n|Zdraví
la alergia|alergie|n|Zdraví
el estrés|stres|n|Zdraví
la depresión|deprese|n|Zdraví
la ansiedad|úzkost|n|Zdraví
el embarazo|těhotenství|n|Zdraví
el ingrediente|přísada|n|Jídlo a pití
la receta de cocina|recept na vaření|n|Jídlo a pití
el aceite de oliva|olivový olej|n|Jídlo a pití
el vegetariano|vegetarián|n|Jídlo a pití
la comida rápida|rychlé občerstvení|n|Jídlo a pití
la alimentación|stravování|n|Jídlo a pití
el turismo|cestovní ruch|n|Cestování
el alojamiento|ubytování|n|Cestování
el crucero|plavba (výletní)|n|Cestování
la agencia de viajes|cestovní kancelář|n|Cestování
el guía|průvodce (osoba)|n|Cestování
la guía|průvodce (kniha)|n|Cestování
el folleto|brožura|n|Cestování
la queja|stížnost|n|Obecné
la reclamación|reklamace|n|Obecné
la garantía|záruka|n|Obecné
la factura|faktura|n|Obecné
el plazo|lhůta, splátka|n|Obecné
el requisito|požadavek|n|Obecné
el permiso|povolení, dovolená|n|Obecné
la multa|pokuta|n|Obecné
el juicio|soud, úsudek|n|Obecné
el delito|trestný čin|n|Obecné
el ladrón|zloděj|n|Obecné
la víctima|oběť|n|Obecné
el testigo|svědek|n|Obecné
la vivienda|bydlení, byt|n|Dům
el inquilino|nájemník|n|Dům
el propietario|majitel|n|Dům
la mudanza|stěhování|n|Dům
la reforma|rekonstrukce, reforma|n|Dům
el barrio residencial|obytná čtvrť|n|Dům
las afueras|předměstí (las afueras)|n|Město
el centro histórico|historické centrum|n|Město
el transporte público|veřejná doprava|n|Město
el atasco|zácpa (dopravní)|n|Město
la zona peatonal|pěší zóna|n|Město
el carril bici|cyklostezka|n|Město
el paso de cebra|přechod pro chodce|n|Město
actual|současný|a|Přídavná jména
anterior|předchozí|a|Přídavná jména
siguiente|následující|a|Přídavná jména
principal|hlavní|a|Přídavná jména
general|obecný|a|Přídavná jména
especial|zvláštní, speciální|a|Přídavná jména
social|společenský|a|Přídavná jména
político|politický|a|Přídavná jména
económico|ekonomický, levný|a|Přídavná jména
cultural|kulturní|a|Přídavná jména
natural|přirozený|a|Přídavná jména
real|skutečný, královský|a|Přídavná jména
falso|falešný|a|Přídavná jména
verdadero|pravdivý, skutečný|a|Přídavná jména
justo|spravedlivý, přesný|a|Přídavná jména
injusto|nespravedlivý|a|Přídavná jména
responsable|zodpovědný|a|Přídavná jména
generoso|štědrý|a|Přídavná jména
egoísta|sobecký|a|Přídavná jména
sincero|upřímný|a|Přídavná jména
orgulloso|hrdý|a|Přídavná jména
celoso|žárlivý|a|Přídavná jména
optimista|optimistický|a|Přídavná jména
pesimista|pesimistický|a|Přídavná jména
emocionante|vzrušující|a|Přídavná jména
agradable|příjemný|a|Přídavná jména
desagradable|nepříjemný|a|Přídavná jména
complicado|složitý|a|Přídavná jména
sencillo|jednoduchý|a|Přídavná jména
grave|vážný (stav)|a|Přídavná jména
suficiente|dostatečný|a|Přídavná jména
probable|pravděpodobný|a|Přídavná jména
imposible|nemožný|a|Přídavná jména
obligatorio|povinný|a|Přídavná jména
`,
  B2: `
abandonar|opustit, vzdát|v|Slovesa
abarcar|zahrnovat|v|Slovesa
aburrir|nudit|v|Slovesa
acercarse|přiblížit se|v|Slovesa
acompañar|doprovodit|v|Slovesa
acordarse|vzpomenout si|v|Slovesa
acostumbrarse|zvyknout si|v|Slovesa
actuar|jednat, hrát (roli)|v|Slovesa
adaptarse|přizpůsobit se|v|Slovesa
admitir|připustit, přijmout|v|Slovesa
adquirir|získat, pořídit|v|Slovesa
afectar|ovlivnit, postihnout|v|Slovesa
agradecer|poděkovat|v|Slovesa
agotar|vyčerpat|v|Slovesa
alcanzar|dosáhnout, dohnat|v|Slovesa
amenazar|vyhrožovat|v|Slovesa
analizar|analyzovat|v|Slovesa
añadir|přidat|v|Slovesa
aparecer|objevit se|v|Slovesa
aplicar|použít, aplikovat|v|Slovesa
apoyar|podpořit|v|Slovesa
aprovechar|využít|v|Slovesa
arriesgar|riskovat|v|Slovesa
atreverse|odvážit se|v|Slovesa
avanzar|postupovat|v|Slovesa
burlarse|vysmívat se|v|Slovesa
calcular|spočítat|v|Slovesa
callarse|zmlknout|v|Slovesa
castigar|potrestat|v|Slovesa
colaborar|spolupracovat|v|Slovesa
comentar|komentovat|v|Slovesa
comparar|srovnat|v|Slovesa
competir|soutěžit|v|Slovesa
comportarse|chovat se|v|Slovesa
comprometerse|zavázat se|v|Slovesa
comunicar|sdělit|v|Slovesa
concentrarse|soustředit se|v|Slovesa
confesar|přiznat|v|Slovesa
confundir|zaměnit, splést|v|Slovesa
conservar|uchovat|v|Slovesa
considerar|považovat, zvážit|v|Slovesa
consistir|spočívat|v|Slovesa
consumir|spotřebovat|v|Slovesa
contribuir|přispět|v|Slovesa
controlar|kontrolovat|v|Slovesa
convivir|žít spolu|v|Slovesa
criticar|kritizovat|v|Slovesa
cuestionar|zpochybnit|v|Slovesa
culpar|obviňovat|v|Slovesa
defender|bránit|v|Slovesa
demostrar|dokázat, ukázat|v|Slovesa
denunciar|oznámit (na policii), odsoudit|v|Slovesa
desconfiar|nedůvěřovat|v|Slovesa
destacar|vyniknout, zdůraznit|v|Slovesa
destruir|zničit|v|Slovesa
detectar|zjistit|v|Slovesa
dirigir|řídit, vést|v|Slovesa
disculparse|omluvit se|v|Slovesa
diseñar|navrhnout|v|Slovesa
distinguir|rozlišit|v|Slovesa
divorciarse|rozvést se|v|Slovesa
educar|vychovávat|v|Slovesa
elaborar|vypracovat|v|Slovesa
eliminar|odstranit|v|Slovesa
empeorar|zhoršit|v|Slovesa
encargarse|postarat se|v|Slovesa
enfrentarse|čelit|v|Slovesa
engañar|podvést|v|Slovesa
enterarse|dozvědět se|v|Slovesa
entretener|bavit, zdržet|v|Slovesa
equivaler|odpovídat, rovnat se|v|Slovesa
establecer|založit, stanovit|v|Slovesa
estropear|pokazit|v|Slovesa
exigir|vyžadovat|v|Slovesa
expresar|vyjádřit|v|Slovesa
facilitar|usnadnit|v|Slovesa
fomentar|podporovat|v|Slovesa
garantizar|zaručit|v|Slovesa
gestionar|spravovat, vyřídit|v|Slovesa
huir|utéct|v|Slovesa
impedir|zabránit|v|Slovesa
implicar|znamenat, zahrnovat|v|Slovesa
imponer|vnutit, uložit|v|Slovesa
influir|ovlivnit|v|Slovesa
inscribirse|zapsat se|v|Slovesa
intercambiar|vyměnit si|v|Slovesa
invertir|investovat|v|Slovesa
justificar|ospravedlnit|v|Slovesa
lanzar|hodit, uvést na trh|v|Slovesa
liberar|osvobodit|v|Slovesa
limitar|omezit|v|Slovesa
manifestar|projevit, demonstrovat|v|Slovesa
mencionar|zmínit|v|Slovesa
merecer|zasloužit si|v|Slovesa
negociar|vyjednávat|v|Slovesa
ocultar|skrýt|v|Slovesa
ocuparse|zabývat se|v|Slovesa
oponerse|stavět se proti|v|Slovesa
padecer|trpět (nemocí)|v|Slovesa
predecir|předpovědět|v|Slovesa
prevenir|předejít|v|Slovesa
producir|vyrábět|v|Slovesa
provocar|vyvolat, provokovat|v|Slovesa
quejarse de|stěžovat si na|v|Slovesa
rechazar|odmítnout|v|Slovesa
reclamar|reklamovat, požadovat|v|Slovesa
recomendar|doporučit|v|Slovesa
reflexionar|zamyslet se|v|Slovesa
regañar|vynadat|v|Slovesa
renunciar|vzdát se|v|Slovesa
resultar|ukázat se (jako)|v|Slovesa
retrasar|odložit, zdržet|v|Slovesa
reunir|shromáždit|v|Slovesa
sobrevivir|přežít|v|Slovesa
solicitar|požádat (o)|v|Slovesa
sorprender|překvapit|v|Slovesa
sospechar|podezírat|v|Slovesa
sustituir|nahradit|v|Slovesa
tolerar|tolerovat|v|Slovesa
transmitir|přenášet, předat|v|Slovesa
utilizar|používat|v|Slovesa
vencer|zvítězit, vypršet|v|Slovesa
la actitud|postoj|n|Obecné
el acuerdo|dohoda|n|Obecné
la amenaza|hrozba|n|Obecné
el ambiente|prostředí, atmosféra|n|Obecné
el análisis|analýza|n|Obecné
el aspecto|vzhled, hledisko|n|Obecné
la autoridad|úřad, autorita|n|Obecné
el beneficio|zisk, prospěch|n|Obecné
la calidad|kvalita|n|Obecné
la cantidad|množství|n|Obecné
la capacidad|schopnost, kapacita|n|Obecné
el cargo|funkce, pozice|n|Obecné
el compromiso|závazek, kompromis|n|Obecné
la conciencia|svědomí, vědomí|n|Obecné
la condición|podmínka|n|Obecné
el conflicto|konflikt|n|Obecné
el consumo|spotřeba|n|Obecné
el contenido|obsah|n|Obecné
el contexto|kontext|n|Obecné
la creencia|víra, přesvědčení|n|Obecné
el criterio|kritérium, úsudek|n|Obecné
la crítica|kritika|n|Obecné
el debate|debata|n|Obecné
el deber|povinnost|n|Obecné
la decisión|rozhodnutí|n|Obecné
el desarrollo|rozvoj|n|Obecné
el desafío|výzva|n|Obecné
la desigualdad|nerovnost|n|Obecné
el destino turístico|turistická destinace|n|Obecné
la dificultad|obtíž|n|Obecné
la discusión|hádka, diskuze|n|Obecné
el efecto|účinek|n|Obecné
el esfuerzo|úsilí|n|Obecné
la etapa|etapa|n|Obecné
la exigencia|požadavek|n|Obecné
el fenómeno|jev|n|Obecné
la finalidad|účel|n|Obecné
el fondo|dno, pozadí, fond|n|Obecné
la fuerza|síla|n|Obecné
el funcionamiento|fungování|n|Obecné
la herramienta|nástroj|n|Obecné
la hipótesis|hypotéza|n|Obecné
la igualdad|rovnost|n|Obecné
el impacto|dopad|n|Obecné
la influencia|vliv|n|Obecné
el intento|pokus|n|Obecné
el interés|zájem, úrok|n|Obecné
el límite|hranice, mez|n|Obecné
el logro|úspěch, výdobytek|n|Obecné
la medida|opatření, rozměr|n|Obecné
el medio|prostředek, střed|n|Obecné
el método|metoda|n|Obecné
el modo|způsob|n|Obecné
el motivo|důvod|n|Obecné
la mayoría|většina|n|Obecné
la minoría|menšina|n|Obecné
el nivel|úroveň|n|Obecné
la norma|pravidlo, norma|n|Obecné
la obligación|povinnost|n|Obecné
la ocasión|příležitost|n|Obecné
el origen|původ|n|Obecné
el papel|papír, role|n|Obecné
el periodo|období|n|Obecné
el planteamiento|přístup, pojetí|n|Obecné
la postura|postoj|n|Obecné
la prioridad|priorita|n|Obecné
el proceso|proces|n|Obecné
la propuesta|návrh|n|Obecné
el propósito|záměr|n|Obecné
la queja formal|formální stížnost|n|Obecné
el rasgo|rys|n|Obecné
la realidad|skutečnost|n|Obecné
el recurso|zdroj, prostředek|n|Obecné
la reflexión|úvaha|n|Obecné
el reto|výzva|n|Obecné
el riesgo|riziko|n|Obecné
el sector|odvětví|n|Obecné
la seguridad|bezpečnost, jistota|n|Obecné
el sentido|smysl|n|Obecné
la tendencia|trend|n|Obecné
la teoría|teorie|n|Obecné
el valor|hodnota, odvaha|n|Obecné
la ventaja competitiva|konkurenční výhoda|n|Obecné
el vínculo|pouto, vazba|n|Obecné
la ciencia|věda|n|Věda a technika
el científico|vědec|n|Věda a technika
el experimento|pokus|n|Věda a technika
el descubrimiento|objev|n|Věda a technika
el invento|vynález|n|Věda a technika
el dato|údaj|n|Věda a technika
la encuesta|průzkum, anketa|n|Věda a technika
el porcentaje|procento|n|Věda a technika
la estadística|statistika|n|Věda a technika
el avance|pokrok|n|Věda a technika
el dispositivo|zařízení|n|Věda a technika
la privacidad|soukromí|n|Věda a technika
la seguridad informática|kybernetická bezpečnost|n|Věda a technika
el algoritmo|algoritmus|n|Věda a technika
la empresa privada|soukromá firma|n|Ekonomika
el mercado laboral|trh práce|n|Ekonomika
la competencia|konkurence, kompetence|n|Ekonomika
la inversión|investice|n|Ekonomika
el presupuesto|rozpočet|n|Ekonomika
los ingresos|příjmy|n|Ekonomika
los gastos|výdaje|n|Ekonomika
la deuda|dluh|n|Ekonomika
la hipoteca|hypotéka|n|Ekonomika
el precio de la vivienda|cena bydlení|n|Ekonomika
la inflación|inflace|n|Ekonomika
el comercio|obchod|n|Ekonomika
la exportación|vývoz|n|Ekonomika
el consumidor|spotřebitel|n|Ekonomika
la marca|značka|n|Ekonomika
el producto|výrobek|n|Ekonomika
el servicio|služba|n|Ekonomika
la fábrica|továrna|n|Ekonomika
la industria|průmysl|n|Ekonomika
el beneficio económico|ekonomický zisk|n|Ekonomika
el gobierno central|ústřední vláda|n|Společnost
el partido político|politická strana|n|Společnost
el Parlamento|parlament|n|Společnost
el ministro|ministr|n|Společnost
la ley de educación|školský zákon|n|Společnost
la manifestación|demonstrace|n|Společnost
la protesta|protest|n|Společnost
la democracia|demokracie|n|Společnost
la dictadura|diktatura|n|Společnost
la corrupción|korupce|n|Společnost
la inmigración|přistěhovalectví|n|Společnost
el racismo|rasismus|n|Společnost
la discriminación|diskriminace|n|Společnost
los derechos humanos|lidská práva|n|Společnost
la solidaridad|solidarita|n|Společnost
la ONG|nezisková organizace|n|Společnost
el voluntario|dobrovolník|n|Společnost
la justicia|spravedlnost, justice|n|Společnost
el juez|soudce|n|Společnost
la cárcel|vězení|n|Společnost
la arquitectura|architektura|n|Kultura
la escultura|socha, sochařství|n|Kultura
la pintura|malba, barva|n|Kultura
el cuadro|obraz|n|Kultura
el escenario|jeviště|n|Kultura
el público|publikum|n|Kultura
el estreno|premiéra|n|Kultura
la obra|dílo, hra|n|Kultura
el personaje|postava|n|Kultura
el argumento|děj, argument|n|Kultura
el autor|autor|n|Kultura
la poesía|poezie|n|Kultura
el poema|báseň|n|Kultura
la crónica|kronika, reportáž|n|Kultura
el documental|dokument (film)|n|Kultura
la emisora|rozhlasová stanice|n|Kultura
el oyente|posluchač|n|Kultura
el espectador|divák|n|Kultura
el lector|čtenář|n|Kultura
el patrimonio|dědictví|n|Kultura
la cita médica|lékařská prohlídka|n|Zdraví
el análisis de sangre|krevní test|n|Zdraví
la baja|nemocenská|n|Zdraví
la lesión|zranění|n|Zdraví
el hueso|kost|n|Zdraví
el músculo|sval|n|Zdraví
el cerebro|mozek|n|Zdraví
el pulmón|plíce|n|Zdraví
el sistema inmunitario|imunitní systém|n|Zdraví
la salud mental|duševní zdraví|n|Zdraví
el bienestar|pohoda, blahobyt|n|Zdraví
el hábito|zvyk|n|Zdraví
el sueño reparador|kvalitní spánek|n|Zdraví
la sanidad|zdravotnictví|n|Zdraví
el paciente|pacient|n|Zdraví
el cirujano|chirurg|n|Zdraví
la urgencia|pohotovost, naléhavost|n|Zdraví
la recuperación|zotavení|n|Zdraví
el agotamiento|vyčerpání|n|Zdraví
la emoción|emoce, dojetí|n|Pocity
la tristeza|smutek|n|Pocity
la rabia|vztek|n|Pocity
la envidia|závist|n|Pocity
los celos|žárlivost|n|Pocity
el orgullo|hrdost|n|Pocity
la decepción|zklamání|n|Pocity
la nostalgia|nostalgie|n|Pocity
la soledad|samota|n|Pocity
la timidez|plachost|n|Pocity
la ilusión|nadšení, iluze|n|Pocity
el entusiasmo|nadšení|n|Pocity
el agradecimiento|vděčnost|n|Pocity
la compasión|soucit|n|Pocity
el humor|humor, nálada|n|Pocity
el ánimo|nálada, odvaha|n|Pocity
el apoyo|podpora|n|Pocity
la preocupación|starost|n|Pocity
la sensación|pocit|n|Pocity
el miedo escénico|tréma|n|Pocity
acogedor|útulný|a|Přídavná jména
agotador|vyčerpávající|a|Přídavná jména
ambicioso|ctižádostivý|a|Přídavná jména
amplio|prostorný, široký|a|Přídavná jména
apasionante|vzrušující|a|Přídavná jména
apropiado|vhodný|a|Přídavná jména
asombroso|úžasný|a|Přídavná jména
atrevido|odvážný, troufalý|a|Přídavná jména
breve|krátký, stručný|a|Přídavná jména
capaz|schopný|a|Přídavná jména
cariñoso|něžný|a|Přídavná jména
cercano|blízký|a|Přídavná jména
comprensivo|chápavý|a|Přídavná jména
constante|stálý|a|Přídavná jména
creativo|kreativní|a|Přídavná jména
creíble|věrohodný|a|Přídavná jména
cualificado|kvalifikovaný|a|Přídavná jména
culto|vzdělaný|a|Přídavná jména
decidido|rozhodný|a|Přídavná jména
desconocido|neznámý|a|Přídavná jména
digno|důstojný|a|Přídavná jména
discreto|diskrétní|a|Přídavná jména
eficaz|účinný|a|Přídavná jména
eficiente|efektivní|a|Přídavná jména
emocional|emoční|a|Přídavná jména
escaso|nedostatečný, vzácný|a|Přídavná jména
esencial|nezbytný|a|Přídavná jména
evidente|zřejmý|a|Přídavná jména
exigente|náročný|a|Přídavná jména
exitoso|úspěšný|a|Přídavná jména
fiable|spolehlivý|a|Přídavná jména
flexible|pružný|a|Přídavná jména
frecuente|častý|a|Přídavná jména
global|globální|a|Přídavná jména
grosero|hrubý, sprostý|a|Přídavná jména
habitual|obvyklý|a|Přídavná jména
honrado|čestný|a|Přídavná jména
humilde|skromný|a|Přídavná jména
ilegal|nelegální|a|Přídavná jména
imprescindible|nepostradatelný|a|Přídavná jména
independiente|nezávislý|a|Přídavná jména
inesperado|nečekaný|a|Přídavná jména
inevitable|nevyhnutelný|a|Přídavná jména
inmediato|okamžitý|a|Přídavná jména
intenso|intenzivní|a|Přídavná jména
leal|věrný|a|Přídavná jména
legal|legální|a|Přídavná jména
lógico|logický|a|Přídavná jména
maleducado|nevychovaný|a|Přídavná jména
mediano|střední|a|Přídavná jména
mentiroso|prolhaný|a|Přídavná jména
negativo|negativní|a|Přídavná jména
obvio|zřejmý|a|Přídavná jména
original|originální|a|Přídavná jména
pasajero|přechodný|a|Přídavná jména
positivo|pozitivní|a|Přídavná jména
práctico|praktický|a|Přídavná jména
previo|předchozí|a|Přídavná jména
profundo|hluboký|a|Přídavná jména
prudente|opatrný, rozvážný|a|Přídavná jména
puntual|dochvilný|a|Přídavná jména
razonable|rozumný|a|Přídavná jména
reciente|nedávný|a|Přídavná jména
relajado|uvolněný|a|Přídavná jména
rentable|výnosný|a|Přídavná jména
sano|zdravý|a|Přídavná jména
sensible|citlivý|a|Přídavná jména
sorprendente|překvapivý|a|Přídavná jména
sostenible|udržitelný|a|Přídavná jména
temporal|dočasný|a|Přídavná jména
terrible|hrozný|a|Přídavná jména
tolerante|tolerantní|a|Přídavná jména
valiente|statečný|a|Přídavná jména
valioso|cenný|a|Přídavná jména
variado|rozmanitý|a|Přídavná jména
vago|líný, vágní|a|Přídavná jména
a menos que|pokud ne, ledaže|a|Předložky a spojky
a no ser que|ledaže|a|Předložky a spojky
con tal de que|pokud, za předpokladu že|a|Předložky a spojky
siempre que|pokaždé když, pokud|a|Předložky a spojky
como si|jako by|a|Předložky a spojky
por lo tanto|proto, tudíž|a|Předložky a spojky
en cambio|naopak|a|Předložky a spojky
no obstante|nicméně|a|Předložky a spojky
es decir|to znamená|a|Předložky a spojky
o sea|čili|a|Předložky a spojky
en realidad|ve skutečnosti|a|Příslovce
a la vez|zároveň|a|Příslovce
a propósito|mimochodem, schválně|a|Příslovce
de pronto|najednou|a|Příslovce
de nuevo|znovu|a|Příslovce
en absoluto|vůbec (ne)|a|Příslovce
por lo general|obvykle|a|Příslovce
tal vez|možná|a|Příslovce
a lo mejor|možná|a|Příslovce
sin duda|bezpochyby|a|Příslovce
a corto plazo|krátkodobě|a|Příslovce
a largo plazo|dlouhodobě|a|Příslovce
hoy en día|v dnešní době|a|Příslovce
a diario|denně|a|Příslovce
de vez en cuando|občas|a|Příslovce
cuanto antes|co nejdříve|a|Příslovce
a punto de|chystat se (estar a punto de)|a|Fráze
dar igual|být jedno|a|Fráze
dar pena|být líto|a|Fráze
dar miedo|nahánět strach|a|Fráze
darse prisa|pospíšit si|a|Fráze
hacer caso|poslechnout, dbát|a|Fráze
hacer falta|být potřeba|a|Fráze
llevarse bien|dobře spolu vycházet|a|Fráze
llevarse mal|nevycházet spolu|a|Fráze
merecer la pena|stát za to|a|Fráze
ponerse de acuerdo|dohodnout se|a|Fráze
tener en cuenta|brát v úvahu|a|Fráze
tener ganas de|mít chuť (na)|a|Fráze
tomar una decisión|rozhodnout se|a|Fráze
cambiar de opinión|změnit názor|a|Fráze
echar una mano|pomoct|a|Fráze
estar harto|mít dost|a|Fráze
estar de moda|být v módě|a|Fráze
en mi opinión|podle mého názoru|a|Fráze
por un lado|na jedné straně|a|Fráze
por otro lado|na druhé straně|a|Fráze
el horario laboral|pracovní doba|n|Škola a práce
la jornada|pracovní den, směna|n|Škola a práce
la plantilla|zaměstnanci (firmy)|n|Škola a práce
el ascenso|povýšení|n|Škola a práce
el despido|propuštění|n|Škola a práce
la dimisión|rezignace|n|Škola a práce
el autónomo|osoba samostatně výdělečně činná|n|Škola a práce
la formación|vzdělávání, školení|n|Škola a práce
la experiencia laboral|pracovní zkušenosti|n|Škola a práce
el teletrabajo|práce z domova|n|Škola a práce
la conciliación|sladění (práce a rodiny)|n|Škola a práce
el sindicato|odbory|n|Škola a práce
el puesto de trabajo|pracovní místo|n|Škola a práce
la entrevista personal|osobní pohovor|n|Škola a práce
la carta de presentación|motivační dopis|n|Škola a práce
el plazo de entrega|termín odevzdání|n|Škola a práce
la tarea|úkol|n|Škola a práce
el informe|zpráva (dokument)|n|Škola a práce
la presentación|prezentace|n|Škola a práce
el éxito profesional|profesní úspěch|n|Škola a práce
el hogar|domov, domácnost|n|Dům
las tareas domésticas|domácí práce|n|Dům
el electrodoméstico|domácí spotřebič|n|Dům
la comunidad de vecinos|společenství vlastníků|n|Dům
la fianza|kauce|n|Dům
el contrato de alquiler|nájemní smlouva|n|Dům
la factura de la luz|účet za elektřinu|n|Dům
el ahorro|úspora|n|Ekonomika
la tarjeta de crédito|kreditní karta|n|Ekonomika
la transferencia|převod (peněz)|n|Ekonomika
el recibo de la luz|vyúčtování elektřiny|n|Ekonomika
la pensión|důchod, penzion|n|Ekonomika
el seguro médico|zdravotní pojištění|n|Ekonomika
la tasa|poplatek, míra|n|Ekonomika
el desempleado|nezaměstnaný|n|Ekonomika
la oferta de empleo|nabídka práce|n|Ekonomika
el cambio de moneda|směna peněz|n|Ekonomika
el comprador|kupující|n|Ekonomika
el vendedor ambulante|pouliční prodavač|n|Ekonomika
la tienda online|e-shop|n|Ekonomika
el envío|zásilka, doprava|n|Ekonomika
la devolución|vrácení (zboží)|n|Ekonomika
el reembolso|vrácení peněz|n|Ekonomika
la estafa|podvod|n|Ekonomika
el aparcamiento|parkoviště|n|Město
la acera|chodník|n|Město
la rotonda|kruhový objezd|n|Město
el cruce|křižovatka|n|Město
las obras|stavební práce|n|Město
la señal|značka, signál|n|Město
el peatón|chodec|n|Město
el ciclista|cyklista|n|Město
la velocidad|rychlost|n|Město
el carnet|průkaz|n|Město
el vuelo directo|přímý let|n|Cestování
la escala|mezipřistání|n|Cestování
el billete de avión|letenka|n|Cestování
el destino final|cílová destinace|n|Cestování
`,
  C1: `
acaparar|hromadit, uchvátit|v|Slovesa
acarrear|způsobit, přinést s sebou|v|Slovesa
acatar|dodržovat (pravidla)|v|Slovesa
acontecer|udát se|v|Slovesa
acudir|dostavit se, obrátit se (na)|v|Slovesa
agilizar|urychlit|v|Slovesa
agobiar|zahlcovat, stresovat|v|Slovesa
agravar|zhoršit|v|Slovesa
ahondar|prohloubit, zabývat se do hloubky|v|Slovesa
aludir|narážet (na)|v|Slovesa
anhelar|toužit|v|Slovesa
aportar|přispět, přinést|v|Slovesa
apostar|vsadit (se)|v|Slovesa
arraigar|zakořenit|v|Slovesa
asumir|převzít, přijmout|v|Slovesa
atenuar|zmírnit|v|Slovesa
atribuir|připisovat|v|Slovesa
avalar|podložit, ručit|v|Slovesa
cerciorarse|ujistit se|v|Slovesa
cometer|spáchat (chybu, čin)|v|Slovesa
compaginar|skloubit|v|Slovesa
concebir|pojmout, počít|v|Slovesa
conllevar|nést s sebou|v|Slovesa
constatar|konstatovat|v|Slovesa
contrarrestar|vyvážit, čelit|v|Slovesa
corroborar|potvrdit|v|Slovesa
cuestionarse|klást si otázku|v|Slovesa
debatir|debatovat|v|Slovesa
deducir|vyvodit|v|Slovesa
delegar|delegovat|v|Slovesa
derrochar|plýtvat|v|Slovesa
desempeñar|vykonávat (funkci)|v|Slovesa
desencadenar|spustit, vyvolat|v|Slovesa
desglosar|rozepsat, rozčlenit|v|Slovesa
desmentir|vyvrátit|v|Slovesa
despertar interés|vzbudit zájem|v|Slovesa
difundir|šířit|v|Slovesa
disuadir|odradit|v|Slovesa
divagar|odbíhat od tématu|v|Slovesa
emprender|podniknout, začít|v|Slovesa
encarar|čelit|v|Slovesa
enfatizar|zdůraznit|v|Slovesa
entorpecer|ztížit, brzdit|v|Slovesa
erradicar|vymýtit|v|Slovesa
esbozar|nastínit|v|Slovesa
escatimar|šetřit (čím), skrblit|v|Slovesa
evaluar|hodnotit|v|Slovesa
evidenciar|prokázat|v|Slovesa
fomentar el diálogo|podporovat dialog|v|Slovesa
fracasar|selhat|v|Slovesa
hacer hincapié|klást důraz|v|Slovesa
incentivar|motivovat, podněcovat|v|Slovesa
incidir|mít dopad|v|Slovesa
inferir|vyvodit|v|Slovesa
inmiscuirse|vměšovat se|v|Slovesa
lidiar|potýkat se|v|Slovesa
matizar|upřesnit, odstínit|v|Slovesa
mitigar|zmírnit|v|Slovesa
obstaculizar|bránit, ztěžovat|v|Slovesa
otorgar|udělit|v|Slovesa
paliar|zmírnit|v|Slovesa
perdurar|přetrvat|v|Slovesa
plantear|nastolit, předložit|v|Slovesa
plasmar|zachytit, vyjádřit|v|Slovesa
postergar|odložit|v|Slovesa
potenciar|posílit|v|Slovesa
prescindir|obejít se (bez)|v|Slovesa
primar|převažovat|v|Slovesa
propiciar|umožnit, podpořit|v|Slovesa
recabar|získat, shromáždit (informace)|v|Slovesa
recalcar|zdůraznit|v|Slovesa
recaer|připadnout, recidivovat|v|Slovesa
reivindicar|domáhat se|v|Slovesa
remontarse|sahat (do minulosti)|v|Slovesa
repercutir|mít dopad|v|Slovesa
replantearse|přehodnotit|v|Slovesa
resaltar|vyzdvihnout|v|Slovesa
restringir|omezit|v|Slovesa
sobrellevar|snášet|v|Slovesa
solventar|vyřešit, uhradit|v|Slovesa
subrayar|podtrhnout, zdůraznit|v|Slovesa
suponer|předpokládat, znamenat|v|Slovesa
suscitar|vyvolat|v|Slovesa
sustentar|podpírat, živit|v|Slovesa
tergiversar|překroutit|v|Slovesa
trascender|přesahovat, proniknout na veřejnost|v|Slovesa
vaticinar|předpovídat|v|Slovesa
velar|bdít, dbát|v|Slovesa
vislumbrar|zahlédnout, tušit|v|Slovesa
vulnerar|porušit|v|Slovesa
la abundancia|hojnost|n|Abstraktní pojmy
el acervo|souhrn, dědictví|n|Abstraktní pojmy
el afán|snaha, touha|n|Abstraktní pojmy
el ámbito|oblast, sféra|n|Abstraktní pojmy
la ambigüedad|nejednoznačnost|n|Abstraktní pojmy
el auge|rozmach|n|Abstraktní pojmy
el balance|bilance|n|Abstraktní pojmy
la brecha|propast, mezera|n|Abstraktní pojmy
el bulo|hoax, fáma|n|Abstraktní pojmy
la carencia|nedostatek|n|Abstraktní pojmy
el colectivo|skupina (lidí)|n|Abstraktní pojmy
la coherencia|soudržnost, důslednost|n|Abstraktní pojmy
la cohesión|soudržnost|n|Abstraktní pojmy
el consenso|shoda|n|Abstraktní pojmy
la contradicción|rozpor|n|Abstraktní pojmy
la convivencia|soužití|n|Abstraktní pojmy
la cotidianidad|všednost|n|Abstraktní pojmy
el declive|úpadek|n|Abstraktní pojmy
el desafío global|globální výzva|n|Abstraktní pojmy
el desequilibrio|nerovnováha|n|Abstraktní pojmy
el desempeño|výkon|n|Abstraktní pojmy
el desenlace|rozuzlení|n|Abstraktní pojmy
la disyuntiva|dilema|n|Abstraktní pojmy
la divulgación|popularizace, šíření|n|Abstraktní pojmy
el dilema|dilema (mužský rod!)|n|Abstraktní pojmy
la eficacia|účinnost|n|Abstraktní pojmy
el enfoque|přístup, zaměření|n|Abstraktní pojmy
el entorno|okolí, prostředí|n|Abstraktní pojmy
el equilibrio|rovnováha|n|Abstraktní pojmy
la escasez|nedostatek|n|Abstraktní pojmy
la estrategia|strategie|n|Abstraktní pojmy
la ética|etika|n|Abstraktní pojmy
la evolución|vývoj|n|Abstraktní pojmy
el exceso|nadbytek|n|Abstraktní pojmy
la expectativa|očekávání|n|Abstraktní pojmy
la falacia|klam|n|Abstraktní pojmy
el fomento|podpora|n|Abstraktní pojmy
el fundamento|základ|n|Abstraktní pojmy
la gestión|správa, vyřízení|n|Abstraktní pojmy
el hallazgo|nález, objev|n|Abstraktní pojmy
la hipocresía|pokrytectví|n|Abstraktní pojmy
la huella|stopa|n|Abstraktní pojmy
la identidad|identita|n|Abstraktní pojmy
la incertidumbre|nejistota|n|Abstraktní pojmy
el indicio|náznak, stopa|n|Abstraktní pojmy
la índole|povaha, druh|n|Abstraktní pojmy
la iniciativa|iniciativa|n|Abstraktní pojmy
la integridad|integrita|n|Abstraktní pojmy
el malentendido|nedorozumění|n|Abstraktní pojmy
el matiz|odstín, nuance|n|Abstraktní pojmy
el mecanismo|mechanismus|n|Abstraktní pojmy
la mentalidad|mentalita|n|Abstraktní pojmy
la meta|cíl|n|Abstraktní pojmy
el móvil del crimen|motiv činu|n|Abstraktní pojmy
el auge económico|hospodářský rozmach|n|Abstraktní pojmy
la paradoja|paradox|n|Abstraktní pojmy
el patrón|vzor, šéf|n|Abstraktní pojmy
la perspectiva|perspektiva|n|Abstraktní pojmy
el planteamiento del problema|formulace problému|n|Abstraktní pojmy
el prejuicio|předsudek|n|Abstraktní pojmy
la premisa|premisa|n|Abstraktní pojmy
el pretexto|záminka|n|Abstraktní pojmy
el principio ético|etický princip|n|Abstraktní pojmy
el rendimiento|výkon, výnos|n|Abstraktní pojmy
la repercusión|dopad|n|Abstraktní pojmy
el requisito previo|předpoklad|n|Abstraktní pojmy
la sostenibilidad|udržitelnost|n|Abstraktní pojmy
el sesgo|zkreslení, předpojatost|n|Abstraktní pojmy
el trasfondo|pozadí|n|Abstraktní pojmy
el umbral|práh|n|Abstraktní pojmy
la vertiente|stránka, aspekt|n|Abstraktní pojmy
la vigencia|platnost|n|Abstraktní pojmy
la voluntad|vůle|n|Abstraktní pojmy
el afecto|náklonnost|n|Pocity
el agobio|stres, tíseň|n|Pocity
la angustia|úzkost|n|Pocity
el arrepentimiento|lítost|n|Pocity
el asombro|úžas|n|Pocity
la añoranza|stesk|n|Pocity
la complicidad|souznění, spoluvina|n|Pocity
el desánimo|sklíčenost|n|Pocity
el desconcierto|zmatení|n|Pocity
el desprecio|pohrdání|n|Pocity
el enfado|zlost|n|Pocity
la frustración|frustrace|n|Pocity
la gratitud|vděčnost|n|Pocity
el rencor|zášť|n|Pocity
el resentimiento|zatrpklost|n|Pocity
la serenidad|klid|n|Pocity
la ternura|něha|n|Pocity
el vértigo|závrať|n|Pocity
la valentía|statečnost|n|Pocity
la sensatez|rozumnost|n|Pocity
el alegato|obhajoba, pledoyer|n|Právo a politika
el decreto|vyhláška|n|Právo a politika
la demanda|žaloba, poptávka|n|Právo a politika
el demandado|žalovaný|n|Právo a politika
el fiscal|státní zástupce|n|Právo a politika
el abogado defensor|obhájce|n|Právo a politika
la sentencia|rozsudek|n|Právo a politika
el recurso de apelación|odvolání|n|Právo a politika
la legislación|legislativa|n|Právo a politika
la normativa|předpisy|n|Právo a politika
la Constitución|ústava|n|Právo a politika
el escaño|poslanecké křeslo|n|Právo a politika
la legislatura|volební období|n|Právo a politika
la oposición|opozice|n|Právo a politika
el comicio|volby (los comicios)|n|Právo a politika
el sufragio|hlasování, volební právo|n|Právo a politika
el referéndum|referendum|n|Právo a politika
la soberanía|suverenita|n|Právo a politika
el tratado|smlouva (mezinárodní)|n|Právo a politika
la diplomacia|diplomacie|n|Právo a politika
el embajador|velvyslanec|n|Právo a politika
la propaganda|propaganda|n|Právo a politika
la censura|cenzura|n|Právo a politika
la transparencia|transparentnost|n|Právo a politika
el soborno|úplatek|n|Právo a politika
el fraude|podvod|n|Právo a politika
la recaudación|výběr (daní)|n|Ekonomika
el déficit|schodek|n|Ekonomika
el PIB|HDP|n|Ekonomika
la recesión|recese|n|Ekonomika
el crecimiento|růst|n|Ekonomika
la subvención|dotace|n|Ekonomika
el accionista|akcionář|n|Ekonomika
la bolsa de valores|burza|n|Ekonomika
la quiebra|bankrot|n|Ekonomika
la competitividad|konkurenceschopnost|n|Ekonomika
la productividad|produktivita|n|Ekonomika
la rentabilidad|ziskovost|n|Ekonomika
la deslocalización|přesun výroby do zahraničí|n|Ekonomika
la globalización|globalizace|n|Ekonomika
la precariedad|nejistota (pracovní)|n|Ekonomika
el emprendimiento|podnikání|n|Ekonomika
el emprendedor|podnikatel (začínající)|n|Ekonomika
el patrocinador|sponzor|n|Ekonomika
el balance anual|roční bilance|n|Ekonomika
la facturación|obrat|n|Ekonomika
la biodiversidad|biodiverzita|n|Příroda a věda
el ecosistema|ekosystém|n|Příroda a věda
la especie|druh (biologický)|n|Příroda a věda
la extinción|vyhynutí|n|Příroda a věda
la deforestación|odlesňování|n|Příroda a věda
las emisiones|emise|n|Příroda a věda
el efecto invernadero|skleníkový efekt|n|Příroda a věda
la energía renovable|obnovitelná energie|n|Příroda a věda
el residuo|odpad|n|Příroda a věda
el vertedero|skládka|n|Příroda a věda
la escasez de agua|nedostatek vody|n|Příroda a věda
la catástrofe|katastrofa|n|Příroda a věda
el incendio forestal|lesní požár|n|Příroda a věda
la genética|genetika|n|Příroda a věda
el genoma|genom|n|Příroda a věda
la vacunación|očkování|n|Příroda a věda
el virus|virus|n|Příroda a věda
la bacteria|bakterie|n|Příroda a věda
la investigación científica|vědecký výzkum|n|Příroda a věda
la hipótesis de trabajo|pracovní hypotéza|n|Příroda a věda
el ensayo|esej, zkouška|n|Kultura a jazyk
la crítica literaria|literární kritika|n|Kultura a jazyk
el relato|vyprávění, povídka|n|Kultura a jazyk
la metáfora|metafora|n|Kultura a jazyk
la ironía|ironie|n|Kultura a jazyk
el tópico|klišé|n|Kultura a jazyk
el refrán|přísloví|n|Kultura a jazyk
el modismo|ustálené spojení|n|Kultura a jazyk
el registro|jazyková rovina, registr|n|Kultura a jazyk
el matiz semántico|významový odstín|n|Kultura a jazyk
la vanguardia|avantgarda|n|Kultura a jazyk
la obra maestra|mistrovské dílo|n|Kultura a jazyk
el legado|odkaz (dědictví)|n|Kultura a jazyk
la trayectoria|kariéra, dráha|n|Kultura a jazyk
el galardón|ocenění|n|Kultura a jazyk
la crónica social|společenská rubrika|n|Kultura a jazyk
el guion|scénář|n|Kultura a jazyk
el rodaje|natáčení|n|Kultura a jazyk
la puesta en escena|inscenace|n|Kultura a jazyk
la tirada|náklad (knihy)|n|Kultura a jazyk
abrumador|drtivý, zdrcující|a|Přídavná jména
acérrimo|zarytý|a|Přídavná jména
afín|příbuzný, podobný|a|Přídavná jména
ajeno|cizí|a|Přídavná jména
alarmante|alarmující|a|Přídavná jména
ambiguo|dvojznačný|a|Přídavná jména
arduo|namáhavý|a|Přídavná jména
banal|banální|a|Přídavná jména
contundente|přesvědčivý, rázný|a|Přídavná jména
coherente|soudržný, logický|a|Přídavná jména
complejo|komplexní|a|Přídavná jména
controvertido|kontroverzní|a|Přídavná jména
crucial|zásadní|a|Přídavná jména
cuantioso|značný|a|Přídavná jména
deficiente|nedostatečný|a|Přídavná jména
desmesurado|nepřiměřený|a|Přídavná jména
destacado|význačný|a|Přídavná jména
difuso|nejasný|a|Přídavná jména
drástico|drastický|a|Přídavná jména
efímero|pomíjivý|a|Přídavná jména
elocuente|výmluvný|a|Přídavná jména
empático|empatický|a|Přídavná jména
enrevesado|spletitý|a|Přídavná jména
escéptico|skeptický|a|Přídavná jména
exhaustivo|vyčerpávající, důkladný|a|Přídavná jména
explícito|výslovný|a|Přídavná jména
factible|proveditelný|a|Přídavná jména
fehaciente|průkazný|a|Přídavná jména
flagrante|zjevný, do očí bijící|a|Přídavná jména
fructífero|plodný|a|Přídavná jména
fugaz|prchavý|a|Přídavná jména
idóneo|vhodný|a|Přídavná jména
imparcial|nestranný|a|Přídavná jména
implícito|nevyslovený|a|Přídavná jména
incipiente|počínající|a|Přídavná jména
indispensable|nezbytný|a|Přídavná jména
ineludible|nevyhnutelný|a|Přídavná jména
inherente|vlastní, neoddělitelný|a|Přídavná jména
inminente|bezprostřední|a|Přídavná jména
insólito|neobvyklý|a|Přídavná jména
íntegro|bezúhonný, celý|a|Přídavná jména
intrínseco|vnitřní, podstatný|a|Přídavná jména
lúcido|jasný (o mysli)|a|Přídavná jména
meticuloso|pečlivý|a|Přídavná jména
minucioso|důkladný|a|Přídavná jména
nefasto|neblahý|a|Přídavná jména
notorio|zjevný, notoricky známý|a|Přídavná jména
novedoso|nový, inovativní|a|Přídavná jména
obsoleto|zastaralý|a|Přídavná jména
ostensible|zřetelný|a|Přídavná jména
pertinente|relevantní|a|Přídavná jména
polémico|sporný|a|Přídavná jména
precario|nejistý, chatrný|a|Přídavná jména
primordial|zásadní|a|Přídavná jména
prolífico|plodný (autor)|a|Přídavná jména
propenso|náchylný|a|Přídavná jména
reacio|neochotný|a|Přídavná jména
recurrente|opakující se|a|Přídavná jména
relevante|podstatný|a|Přídavná jména
riguroso|přísný, důsledný|a|Přídavná jména
sesgado|zaujatý|a|Přídavná jména
somero|povrchní, stručný|a|Přídavná jména
sostenido|trvalý|a|Přídavná jména
subjetivo|subjektivní|a|Přídavná jména
objetivo|objektivní|a|Přídavná jména
sutil|jemný, rafinovaný|a|Přídavná jména
tajante|rázný|a|Přídavná jména
tenaz|houževnatý|a|Přídavná jména
trascendental|zásadní|a|Přídavná jména
vigente|platný|a|Přídavná jména
vulnerable|zranitelný|a|Přídavná jména
a grandes rasgos|v hrubých rysech|a|Spojovací výrazy
a raíz de|v důsledku|a|Spojovací výrazy
a tenor de|podle, v souladu s|a|Spojovací výrazy
ahora bien|avšak|a|Spojovací výrazy
al fin y al cabo|koneckonců|a|Spojovací výrazy
así pues|tedy|a|Spojovací výrazy
cabe destacar|je třeba zdůraznit|a|Spojovací výrazy
con respecto a|pokud jde o|a|Spojovací výrazy
dado que|vzhledem k tomu, že|a|Spojovací výrazy
de ahí que|proto (+ subjunktiv)|a|Spojovací výrazy
debido a|kvůli|a|Spojovací výrazy
en aras de|v zájmu|a|Spojovací výrazy
en definitiva|zkrátka|a|Spojovací výrazy
en lo que respecta a|co se týče|a|Spojovací výrazy
en primer lugar|za prvé|a|Spojovací výrazy
en resumen|stručně řečeno|a|Spojovací výrazy
en suma|stručně, celkem|a|Spojovací výrazy
en virtud de|na základě|a|Spojovací výrazy
habida cuenta de|vzhledem k|a|Spojovací výrazy
no cabe duda de que|není pochyb, že|a|Spojovací výrazy
por consiguiente|v důsledku toho|a|Spojovací výrazy
por ende|tudíž|a|Spojovací výrazy
pese a|navzdory|a|Spojovací výrazy
si bien|i když|a|Spojovací výrazy
siempre y cuando|pokud (+ subjunktiv)|a|Spojovací výrazy
sin lugar a dudas|bezpochyby|a|Spojovací výrazy
aun así|přesto|a|Spojovací výrazy
al contrario|naopak|a|Spojovací výrazy
en cuanto a|pokud jde o|a|Spojovací výrazy
a fin de que|aby|a|Spojovací výrazy
de modo que|takže|a|Spojovací výrazy
salvo que|ledaže|a|Spojovací výrazy
nada más|hned jak (+ infinitiv)|a|Spojovací výrazy
estar en las nubes|být duchem nepřítomný|a|Idiomy
tomar el pelo|dělat si legraci (z někoho)|a|Idiomy
costar un ojo de la cara|stát majlant|a|Idiomy
ser pan comido|být hračka|a|Idiomy
no tener pelos en la lengua|nebrat si servítky|a|Idiomy
ser harina de otro costal|být jiná kapitola|a|Idiomy
haber gato encerrado|něco nehrát|a|Idiomy
estar hasta las narices|mít plné zuby|a|Idiomy
matar dos pájaros de un tiro|zabít dvě mouchy jednou ranou|a|Idiomy
consultar con la almohada|vyspat se na to|a|Idiomy
meter la pata|šlápnout vedle|a|Idiomy
echar una bronca|vynadat|a|Idiomy
dar en el clavo|trefit hřebíček na hlavičku|a|Idiomy
estar como pez en el agua|cítit se jako ryba ve vodě|a|Idiomy
no dar pie con bola|nic se nedařit|a|Idiomy
ponerse las pilas|vzchopit se, zabrat|a|Idiomy
tirar la toalla|hodit flintu do žita|a|Idiomy
ir al grano|jít k věci|a|Idiomy
hablar por los codos|mluvit bez ustání|a|Idiomy
quedarse de piedra|zůstat jako opařený|a|Idiomy
estar en el quinto pino|být na konci světa|a|Idiomy
ser uña y carne|být nerozluční|a|Idiomy
tener mala leche|mít špatnou náladu, být zlomyslný|a|Idiomy
dormirse en los laureles|usnout na vavřínech|a|Idiomy
llover a cántaros|lít jako z konve|a|Idiomy
salir por la puerta grande|odejít se ctí|a|Idiomy
no ver la hora|nemoct se dočkat|a|Idiomy
ponerse rojo|zčervenat|a|Idiomy
hacerse el sueco|dělat, že nerozumím|a|Idiomy
estar al tanto|být v obraze|a|Idiomy
a ciencia cierta|s jistotou|a|Idiomy
a duras penas|stěží|a|Idiomy
a regañadientes|neochotně|a|Idiomy
de buenas a primeras|z ničeho nic|a|Idiomy
por los pelos|o vlásek|a|Idiomy
sobre la marcha|za pochodu|a|Idiomy
acceder|získat přístup, svolit|v|Slovesa
afrontar|čelit|v|Slovesa
alegar|uvádět (jako důvod)|v|Slovesa
amortizar|splatit, odepsat|v|Slovesa
aplazar|odložit|v|Slovesa
asesorar|radit (odborně)|v|Slovesa
cesar|ustat, odvolat|v|Slovesa
comprobar datos|ověřit údaje|v|Slovesa
consolidar|upevnit|v|Slovesa
desplazarse|přemístit se|v|Slovesa
ejercer|vykonávat|v|Slovesa
encauzar|usměrnit|v|Slovesa
fortalecer|posílit|v|Slovesa
ingresar|nastoupit, vložit (peníze)|v|Slovesa
involucrarse|zapojit se|v|Slovesa
predominar|převládat|v|Slovesa
prevalecer|převládnout|v|Slovesa
redactar|sepsat|v|Slovesa
rentabilizar|zhodnotit|v|Slovesa
salvaguardar|ochránit|v|Slovesa
sintetizar|shrnout|v|Slovesa
sobrepasar|překročit|v|Slovesa
someter|podrobit|v|Slovesa
suprimir|zrušit, potlačit|v|Slovesa
la acusación|obvinění|n|Právo a politika
la amnistía|amnestie|n|Právo a politika
el arbitraje|rozhodčí řízení|n|Právo a politika
la cláusula|klauzule|n|Právo a politika
el delito fiscal|daňový trestný čin|n|Právo a politika
el indulto|milost|n|Právo a politika
la jurisprudencia|judikatura|n|Právo a politika
la querella|žaloba (trestní)|n|Právo a politika
el sumario|vyšetřovací spis|n|Právo a politika
el veredicto|verdikt|n|Právo a politika
la cumbre|summit, vrchol|n|Právo a politika
el portavoz|mluvčí|n|Právo a politika
la coalición|koalice|n|Právo a politika
el mandato|mandát|n|Právo a politika
la investidura|jmenování (do funkce)|n|Právo a politika
el escrutinio|sčítání hlasů|n|Právo a politika
la abstención|zdržení se hlasování|n|Právo a politika
la urna|volební urna|n|Právo a politika
el sondeo|průzkum (veřejného mínění)|n|Právo a politika
la polémica|spor, polemika|n|Právo a politika
la aceptación|přijetí|n|Abstraktní pojmy
la adversidad|nepřízeň|n|Abstraktní pojmy
la afluencia|příliv (lidí)|n|Abstraktní pojmy
el alcance|dosah|n|Abstraktní pojmy
el altibajo|výkyv (los altibajos)|n|Abstraktní pojmy
la apariencia|zdání, vzhled|n|Abstraktní pojmy
el atractivo|přitažlivost|n|Abstraktní pojmy
la autenticidad|pravost|n|Abstraktní pojmy
el bienestar social|sociální blahobyt|n|Abstraktní pojmy
la capacidad de análisis|analytické schopnosti|n|Abstraktní pojmy
el cometido|úkol, poslání|n|Abstraktní pojmy
la conjetura|domněnka|n|Abstraktní pojmy
la constancia|vytrvalost|n|Abstraktní pojmy
el contratiempo|nepříjemnost, komplikace|n|Abstraktní pojmy
el criterio objetivo|objektivní kritérium|n|Abstraktní pojmy
la deriva|směřování, unášení|n|Abstraktní pojmy
el desajuste|nesoulad|n|Abstraktní pojmy
el desencanto|rozčarování|n|Abstraktní pojmy
la destreza|zručnost|n|Abstraktní pojmy
la dicotomía|dichotomie|n|Abstraktní pojmy
el discernimiento|úsudek, rozlišování|n|Abstraktní pojmy
la discrepancia|nesouhlas, rozpor|n|Abstraktní pojmy
el ensañamiento|krutost|n|Abstraktní pojmy
el escrúpulo|skrupule|n|Abstraktní pojmy
la exclusión|vyloučení|n|Abstraktní pojmy
la falta de rigor|nedůslednost|n|Abstraktní pojmy
la franqueza|upřímnost|n|Abstraktní pojmy
el ímpetu|verva, elán|n|Abstraktní pojmy
la imprudencia|neopatrnost|n|Abstraktní pojmy
la inercia|setrvačnost|n|Abstraktní pojmy
la inquietud|neklid, zájem|n|Abstraktní pojmy
la integración|začlenění|n|Abstraktní pojmy
la lacra|metla, neduh|n|Abstraktní pojmy
el menoscabo|újma|n|Abstraktní pojmy
la mesura|uměřenost|n|Abstraktní pojmy
el ocaso|úpadek, západ|n|Abstraktní pojmy
el pronóstico|předpověď, prognóza|n|Abstraktní pojmy
la reticencia|zdrženlivost|n|Abstraktní pojmy
el sosiego|klid|n|Abstraktní pojmy
la sugerencia|návrh, podnět|n|Abstraktní pojmy
la tesitura|situace, rozpoložení|n|Abstraktní pojmy
el trámite|úřední postup|n|Abstraktní pojmy
el vaivén|kolísání|n|Abstraktní pojmy
el vacío legal|právní mezera|n|Abstraktní pojmy
la vivencia|prožitek|n|Abstraktní pojmy
apremiante|naléhavý|a|Přídavná jména
benévolo|shovívavý|a|Přídavná jména
`
};

const CURATED_CORE_WORDS: Omit<VocabWord, 'id' | 'rank'>[] = [];

// Ukázkové věty ke slovíčkům (slovo|věta|překlad)
const VOCAB_EXAMPLES_RAW = `
yo|Yo soy Pedro.|Já jsem Pedro.
tú|¿Y tú?|A ty?
él|Él es mi hermano.|On je můj bratr.
ella|Ella trabaja en Madrid.|Ona pracuje v Madridu.
nosotros|Nosotros vivimos aquí.|My tady bydlíme.
vosotros|¿Vosotros sois de Praga?|Vy jste z Prahy?
ellos|Ellos son mis amigos.|Oni jsou moji přátelé.
usted|¿Cómo está usted?|Jak se máte?
mi|Mi casa es pequeña.|Můj dům je malý.
tu|¿Dónde está tu coche?|Kde je tvoje auto?
su|Su hija se llama Lucía.|Jeho dcera se jmenuje Lucía.
nuestro|Nuestro piso está en el centro.|Náš byt je v centru.
este|Este libro es muy bueno.|Tahle kniha je moc dobrá.
ese|¿Quién es ese hombre?|Kdo je ten muž?
esto|¿Qué es esto?|Co je tohle?
ser|Soy de Chequia.|Jsem z Česka.
estar|Estoy en casa.|Jsem doma.
tener|Tengo dos hermanos.|Mám dva bratry.
hay|En el parque hay una fuente.|V parku je fontána.
ir|Voy al trabajo en autobús.|Jezdím do práce autobusem.
hacer|¿Qué haces mañana?|Co děláš zítra?
poder|¿Puedo abrir la ventana?|Můžu otevřít okno?
querer|Quiero un café, por favor.|Chci kávu, prosím.
saber|No sé dónde está.|Nevím, kde to je.
decir|¿Qué dices?|Co říkáš?
ver|Veo a mis amigos los sábados.|Vídám se s přáteli v sobotu.
dar|Te doy mi número.|Dám ti své číslo.
venir|¿Vienes a la fiesta?|Přijdeš na večírek?
llegar|El tren llega a las diez.|Vlak přijede v deset.
deber|Debes descansar.|Musíš odpočívat.
poner|Pongo las llaves en la mesa.|Dám klíče na stůl.
quedar|Quedamos a las seis.|Sejdeme se v šest.
creer|Creo que tienes razón.|Myslím, že máš pravdu.
hablar|Hablo un poco de español.|Mluvím trochu španělsky.
llevar|Llevo una chaqueta azul.|Mám na sobě modrou bundu.
encontrar|No encuentro mis gafas.|Nemůžu najít brýle.
llamar|Te llamo esta noche.|Zavolám ti dnes večer.
llamarse|Me llamo Marek.|Jmenuji se Marek.
pensar|¿Qué piensas?|Co si myslíš?
salir|Salgo de casa a las ocho.|Odcházím z domu v osm.
volver|Vuelvo a casa tarde.|Vracím se domů pozdě.
tomar|¿Qué tomas?|Co si dáš?
conocer|Conozco a tu hermana.|Znám tvou sestru.
vivir|Vivo en Brno.|Bydlím v Brně.
trabajar|Trabajo en una oficina.|Pracuju v kanceláři.
estudiar|Estudio español.|Učím se španělsky.
comer|Comemos a las dos.|Obědváme ve dvě.
beber|Bebo mucha agua.|Piju hodně vody.
leer|Leo el periódico.|Čtu noviny.
escribir|Escribo un mensaje.|Píšu zprávu.
escuchar|Escucho música en el coche.|V autě poslouchám hudbu.
mirar|Mira, allí está el museo.|Podívej, tam je muzeum.
comprar|Compro pan en el mercado.|Kupuju chléb na trhu.
vender|Venden fruta fresca.|Prodávají čerstvé ovoce.
pagar|¿Puedo pagar con tarjeta?|Můžu platit kartou?
abrir|La tienda abre a las nueve.|Obchod otevírá v devět.
cerrar|Cierra la puerta, por favor.|Zavři dveře, prosím.
empezar|La clase empieza ahora.|Hodina začíná teď.
terminar|Termino el trabajo a las cinco.|Končím v práci v pět.
entender|No entiendo esta palabra.|Nerozumím tomuhle slovu.
aprender|Aprendo palabras nuevas.|Učím se nová slova.
enseñar|Mi madre enseña inglés.|Moje máma učí angličtinu.
necesitar|Necesito ayuda.|Potřebuju pomoc.
buscar|Busco un piso barato.|Hledám levný byt.
esperar|Te espero en la estación.|Počkám na tebe na nádraží.
gustar|Me gusta el café.|Mám rád kávu.
jugar|Los niños juegan en el parque.|Děti si hrají v parku.
cocinar|Mi padre cocina muy bien.|Můj táta vaří moc dobře.
viajar|Me gusta viajar.|Rád cestuju.
dormir|Duermo ocho horas.|Spím osm hodin.
levantarse|Me levanto a las siete.|Vstávám v sedm.
ayudar|¿Me ayudas?|Pomůžeš mi?
preguntar|Pregunta al profesor.|Zeptej se učitele.
correr|Corro en el parque.|Běhám v parku.
nadar|Sé nadar.|Umím plavat.
bailar|Bailamos toda la noche.|Tancujeme celou noc.
conducir|No sé conducir.|Neumím řídit.
costar|¿Cuánto cuesta?|Kolik to stojí?
doler|Me duele la cabeza.|Bolí mě hlava.
llover|Hoy llueve mucho.|Dnes hodně prší.
la familia|Mi familia es grande.|Moje rodina je velká.
el padre|Mi padre es médico.|Můj táta je lékař.
la madre|Mi madre se llama Eva.|Moje máma se jmenuje Eva.
los padres|Mis padres viven en Praga.|Moji rodiče bydlí v Praze.
el hijo|Su hijo tiene cinco años.|Jejich synovi je pět let.
la hija|Mi hija estudia en Madrid.|Moje dcera studuje v Madridu.
el hermano|Mi hermano es muy alto.|Můj bratr je velmi vysoký.
la hermana|Tengo una hermana.|Mám sestru.
el abuelo|Mi abuelo tiene ochenta años.|Mému dědovi je osmdesát let.
la abuela|Mi abuela cocina muy bien.|Moje babička vaří moc dobře.
el amigo|Es mi mejor amigo.|Je to můj nejlepší kamarád.
la gente|Aquí hay mucha gente.|Je tu hodně lidí.
la cabeza|Me duele la cabeza.|Bolí mě hlava.
la mano|Dame la mano.|Podej mi ruku.
la comida|La comida está lista.|Jídlo je hotové.
el desayuno|El desayuno es a las ocho.|Snídaně je v osm.
la cena|¿Qué hay para cenar?|Co je k večeři?
el pan|Compro pan fresco.|Kupuju čerstvý chléb.
el agua|Un vaso de agua, por favor.|Sklenici vody, prosím.
la leche|No bebo leche.|Nepiju mléko.
el café|Tomo café con leche.|Piju kávu s mlékem.
el té|¿Quieres un té?|Chceš čaj?
la cerveza|Una cerveza, por favor.|Jedno pivo, prosím.
la carne|No como carne.|Nejím maso.
el pescado|El pescado está muy rico.|Ta ryba je moc dobrá.
el huevo|Como dos huevos.|Jím dvě vejce.
el queso|Me gusta el queso.|Mám rád sýr.
la fruta|Como fruta todos los días.|Jím ovoce každý den.
la manzana|Esta manzana es muy dulce.|Tohle jablko je moc sladké.
la verdura|Compramos verdura en el mercado.|Kupujeme zeleninu na trhu.
la cuenta|La cuenta, por favor.|Účet, prosím.
el hambre|Tengo mucha hambre.|Mám velký hlad.
la sed|Tengo sed.|Mám žízeň.
la casa|Estoy en casa.|Jsem doma.
el piso|Vivo en un piso pequeño.|Bydlím v malém bytě.
la habitación|Mi habitación es pequeña.|Můj pokoj je malý.
la cocina|La cocina es muy moderna.|Kuchyně je velmi moderní.
el baño|¿Dónde está el baño?|Kde je záchod?
la puerta|Abre la puerta.|Otevři dveře.
la ventana|Cierra la ventana.|Zavři okno.
la mesa|Las llaves están en la mesa.|Klíče jsou na stole.
la cama|Me voy a la cama.|Jdu do postele.
la llave|No encuentro la llave.|Nemůžu najít klíč.
el móvil|¿Tienes el móvil?|Máš mobil?
la ciudad|Madrid es una ciudad grande.|Madrid je velké město.
la calle|Vivo en esta calle.|Bydlím v téhle ulici.
la tienda|La tienda está cerrada.|Obchod je zavřený.
el mercado|El mercado abre los sábados.|Trh je otevřený v sobotu.
el restaurante|Conozco un buen restaurante.|Znám dobrou restauraci.
el banco|El banco está al lado de correos.|Banka je vedle pošty.
la farmacia|¿Hay una farmacia por aquí?|Je tu někde lékárna?
la escuela|Los niños están en la escuela.|Děti jsou ve škole.
el cine|Vamos al cine.|Jdeme do kina.
la estación|¿Dónde está la estación?|Kde je nádraží?
la playa|Vamos a la playa en verano.|V létě jezdíme k moři.
el coche|Mi coche es rojo.|Moje auto je červené.
el autobús|Voy en autobús.|Jedu autobusem.
el tren|El tren llega tarde.|Vlak má zpoždění.
el billete|Un billete para Toledo, por favor.|Jednu jízdenku do Toleda, prosím.
las vacaciones|Estoy de vacaciones.|Jsem na dovolené.
la maleta|Mi maleta es azul.|Můj kufr je modrý.
el tiempo|No tengo tiempo.|Nemám čas.
la hora|¿Qué hora es?|Kolik je hodin?
el día|Hace un día bonito.|Je hezký den.
la semana|Trabajo cinco días a la semana.|Pracuju pět dní v týdnu.
el año|Tengo treinta años.|Je mi třicet let.
la mañana|Me ducho por la mañana.|Sprchuju se ráno.
la noche|Buenas noches.|Dobrou noc.
el fin de semana|¿Qué haces el fin de semana?|Co děláš o víkendu?
hoy|Hoy es lunes.|Dnes je pondělí.
mañana|Hasta mañana.|Do zítřka.
ayer|Ayer fui al cine.|Včera jsem byl v kině.
ahora|Ahora no puedo.|Teď nemůžu.
siempre|Siempre tomo café.|Vždycky piju kávu.
nunca|Nunca como carne.|Nikdy nejím maso.
el lunes|El lunes trabajo.|V pondělí pracuju.
el sábado|El sábado vamos a la playa.|V sobotu jedeme na pláž.
el verano|En verano hace calor.|V létě je horko.
el invierno|En invierno hace frío.|V zimě je zima.
rojo|Quiero una camiseta roja.|Chci červené tričko.
azul|El cielo es azul.|Nebe je modré.
verde|Llevo un jersey verde.|Mám na sobě zelený svetr.
negro|Busco unos zapatos negros.|Hledám černé boty.
blanco|Compra una camisa blanca.|Kupuje bílou košili.
la ropa|Compro ropa nueva.|Kupuju nové oblečení.
los zapatos|Estos zapatos son caros.|Tyhle boty jsou drahé.
el trabajo|Estoy en el trabajo.|Jsem v práci.
el profesor|El profesor es muy simpático.|Učitel je moc milý.
la clase|La clase empieza a las nueve.|Hodina začíná v devět.
el libro|El libro es interesante.|Ta kniha je zajímavá.
la pregunta|Tengo una pregunta.|Mám otázku.
la palabra|¿Qué significa esta palabra?|Co znamená tohle slovo?
el idioma|Hablo tres idiomas.|Mluvím třemi jazyky.
el médico|Voy al médico.|Jdu k lékaři.
el dinero|No tengo dinero.|Nemám peníze.
el nombre|¿Cuál es tu nombre?|Jaké je tvoje jméno?
la fiesta|La fiesta es el sábado.|Večírek je v sobotu.
el regalo|Es un regalo para ti.|To je dárek pro tebe.
la música|Me gusta la música española.|Mám rád španělskou hudbu.
la película|La película empieza a las ocho.|Film začíná v osm.
el problema|No hay problema.|To není problém.
el sol|Hace sol.|Svítí slunce.
el mar|El mar está frío.|Moře je studené.
el perro|Tenemos un perro.|Máme psa.
el gato|El gato duerme en el sofá.|Kočka spí na pohovce.
España|Vivo en España.|Bydlím ve Španělsku.
el español|Hablo español.|Mluvím španělsky.
grande|La casa es muy grande.|Ten dům je velmi velký.
pequeño|Tengo un coche pequeño.|Mám malé auto.
bueno|Es un buen libro.|Je to dobrá kniha.
nuevo|Necesito un móvil nuevo.|Potřebuju nový mobil.
viejo|Mi coche es muy viejo.|Moje auto je hodně staré.
caro|Este hotel es caro.|Tenhle hotel je drahý.
barato|La fruta es barata.|Ovoce je levné.
caliente|La sopa está caliente.|Polévka je horká.
frío|El café está frío.|Káva je studená.
fácil|El español es fácil.|Španělština je snadná.
difícil|Es una pregunta difícil.|To je těžká otázka.
cansado|Estoy muy cansado.|Jsem hodně unavený.
contento|Estoy contento.|Jsem spokojený.
abierto|El banco está abierto.|Banka je otevřená.
cerrado|El museo está cerrado.|Muzeum je zavřené.
muy|Es muy bonito.|Je to moc hezké.
bien|Estoy bien, gracias.|Mám se dobře, díky.
también|Yo también.|Já taky.
aquí|Vivo aquí.|Bydlím tady.
por favor|Un café, por favor.|Kávu, prosím.
gracias|Muchas gracias.|Moc děkuji.
hola|Hola, ¿qué tal?|Ahoj, jak se máš?
con|Café con leche.|Káva s mlékem.
sin|Café sin azúcar.|Káva bez cukru.
para|Es para ti.|Je to pro tebe.
porque|No voy porque estoy cansado.|Nejdu, protože jsem unavený.
qué|¿Qué quieres?|Co chceš?
dónde|¿Dónde vives?|Kde bydlíš?
cuándo|¿Cuándo llegas?|Kdy přijedeš?
cómo|¿Cómo te llamas?|Jak se jmenuješ?
cuánto|¿Cuánto cuesta?|Kolik to stojí?
por qué|¿Por qué estudias español?|Proč se učíš španělsky?
ducharse|Me ducho por la mañana.|Sprchuju se ráno.
vestirse|Me visto rápido.|Oblékám se rychle.
acostarse|Me acuesto a las once.|Chodím spát v jedenáct.
despertarse|Me despierto muy temprano.|Budím se velmi brzy.
sentarse|Siéntate aquí.|Sedni si sem.
aburrirse|Me aburro en clase.|Ve škole se nudím.
divertirse|Nos divertimos mucho.|Moc jsme se bavili.
quedarse|Me quedo en casa.|Zůstanu doma.
irse|Me voy ya.|Už jdu.
casarse|Se casaron en junio.|Vzali se v červnu.
preocuparse|No te preocupes.|Neboj se.
equivocarse|Me he equivocado.|Spletl jsem se.
desayunar|Desayuno a las ocho.|Snídám v osm.
cenar|Cenamos a las nueve.|Večeříme v devět.
pedir|Voy a pedir una paella.|Objednám si paellu.
probar|¿Quieres probar?|Chceš ochutnat?
reservar|He reservado una mesa.|Zarezervoval jsem stůl.
alquilar|Alquilamos un coche.|Půjčili jsme si auto.
ahorrar|Quiero ahorrar dinero.|Chci šetřit peníze.
gastar|Gasto mucho en ropa.|Utrácím hodně za oblečení.
devolver|Te devuelvo el libro mañana.|Vrátím ti knihu zítra.
prestar|¿Me prestas tu bolígrafo?|Půjčíš mi propisku?
explicar|¿Me lo puedes explicar?|Můžeš mi to vysvětlit?
contar|Cuéntame qué pasó.|Vyprávěj mi, co se stalo.
enviar|Te envío las fotos.|Posílám ti fotky.
recibir|He recibido tu mensaje.|Dostal jsem tvoji zprávu.
celebrar|Celebramos mi cumpleaños.|Slavíme moje narozeniny.
oír|No te oigo bien.|Špatně tě slyším.
tocar|Toca la guitarra muy bien.|Hraje moc dobře na kytaru.
pasear|Paseamos por el parque.|Procházíme se parkem.
romper|He roto un vaso.|Rozbil jsem sklenici.
arreglar|Hay que arreglar la puerta.|Je třeba opravit dveře.
funcionar|El ordenador no funciona.|Počítač nefunguje.
encender|Enciende la luz, por favor.|Rozsviť, prosím.
apagar|Apaga el móvil.|Vypni mobil.
elegir|No sé qué elegir.|Nevím, co si vybrat.
decidir|Todavía no he decidido.|Ještě jsem se nerozhodl.
intentar|Voy a intentarlo.|Zkusím to.
conseguir|Al final lo conseguí.|Nakonec se mi to povedlo.
seguir|Sigue todo recto.|Pokračuj rovně.
cruzar|Cruza la calle con cuidado.|Přecházej ulici opatrně.
mudarse|Nos mudamos el mes que viene.|Příští měsíc se stěhujeme.
sacar|Voy a sacar dinero.|Jdu vybrat peníze.
coger|Cojo el autobús a las ocho.|Jezdím autobusem v osm.
cuidar|Cuido a mi abuela.|Starám se o babičku.
nacer|Nací en Brno.|Narodil jsem se v Brně.
la salud|La salud es lo más importante.|Zdraví je nejdůležitější.
el dolor|Tengo dolor de garganta.|Bolí mě v krku.
la fiebre|El niño tiene fiebre.|Dítě má horečku.
la gripe|Tengo gripe.|Mám chřipku.
la pastilla|Toma una pastilla.|Vezmi si prášek.
la receta|El médico me dio una receta.|Lékař mi dal recept.
la cita|Tengo cita con el dentista.|Mám objednáno k zubaři.
el accidente|Hubo un accidente en la autopista.|Na dálnici byla nehoda.
el vuelo|El vuelo sale a las seis.|Let odlétá v šest.
el equipaje|Mi equipaje no ha llegado.|Moje zavazadla nedorazila.
la mochila|Llevo una mochila pequeña.|Mám malý batoh.
la salida|¿Dónde está la salida?|Kde je východ?
el retraso|El tren tiene retraso.|Vlak má zpoždění.
la parada|Bájate en la próxima parada.|Vystup na příští zastávce.
la esquina|El banco está en la esquina.|Banka je na rohu.
el puente|Cruzamos el puente.|Přešli jsme most.
el edificio|Vivo en un edificio antiguo.|Bydlím ve starém domě.
el castillo|El castillo es del siglo XII.|Hrad je z 12. století.
la piscina|Vamos a la piscina.|Jdeme na koupaliště.
el bosque|Paseamos por el bosque.|Procházíme se lesem.
la isla|Mallorca es una isla.|Mallorca je ostrov.
la nube|Hoy hay muchas nubes.|Dnes je hodně mraků.
la tormenta|Anoche hubo una tormenta.|Včera večer byla bouřka.
la temperatura|La temperatura es de veinte grados.|Teplota je dvacet stupňů.
la carrera|Estudio la carrera de Derecho.|Studuju práva.
la nota|Saqué buena nota.|Dostal jsem dobrou známku.
los deberes|Tengo muchos deberes.|Mám hodně úkolů.
el error|Es un error común.|To je běžná chyba.
la empresa|Trabajo en una empresa pequeña.|Pracuju v malé firmě.
el jefe|Mi jefe es muy simpático.|Můj šéf je moc milý.
el compañero|Es mi compañero de trabajo.|Je to můj kolega.
el sueldo|El sueldo es bajo.|Plat je nízký.
la reunión|Tengo una reunión a las diez.|V deset mám poradu.
el cliente|El cliente siempre tiene razón.|Zákazník má vždycky pravdu.
el camarero|El camarero nos trae la cuenta.|Číšník nám nese účet.
el armario|La ropa está en el armario.|Oblečení je ve skříni.
la pared|Hay un cuadro en la pared.|Na zdi visí obraz.
el ascensor|El ascensor no funciona.|Výtah nefunguje.
la lavadora|Pon la lavadora.|Pusť pračku.
la basura|Saca la basura, por favor.|Vynes odpadky, prosím.
el alquiler|El alquiler es muy caro.|Nájem je hodně drahý.
la toalla|¿Me das una toalla?|Dáš mi ručník?
los vaqueros|Llevo unos vaqueros azules.|Mám na sobě modré džíny.
los calcetines|Necesito calcetines nuevos.|Potřebuju nové ponožky.
las gafas|No veo sin gafas.|Bez brýlí nevidím.
la talla|¿Qué talla tiene?|Jakou máte velikost?
las rebajas|En enero hay rebajas.|V lednu jsou výprodeje.
el efectivo|¿Paga en efectivo o con tarjeta?|Platíte hotově, nebo kartou?
el cambio|Quédese con el cambio.|Drobné si nechte.
el postre|¿Qué hay de postre?|Co je jako dezert?
la propina|Dejamos una propina.|Nechali jsme spropitné.
el concierto|El concierto fue increíble.|Koncert byl úžasný.
la entrada|Ya tengo las entradas.|Už mám vstupenky.
el partido|Vemos el partido en el bar.|Díváme se na zápas v baru.
el gimnasio|Voy al gimnasio tres veces a la semana.|Chodím do posilovny třikrát týdně.
la contraseña|He olvidado la contraseña.|Zapomněl jsem heslo.
la pantalla|La pantalla está rota.|Displej je rozbitý.
el miedo|Tengo miedo a los perros.|Bojím se psů.
la suerte|¡Buena suerte!|Hodně štěstí!
la boda|La boda es en mayo.|Svatba je v květnu.
la verdad|Dime la verdad.|Řekni mi pravdu.
el consejo|Te doy un consejo.|Dám ti radu.
la vez|Es la primera vez que vengo.|Jsem tu poprvé.
anoche|Anoche dormí mal.|Včera v noci jsem špatně spal.
antes|Antes vivía en Praga.|Dřív jsem bydlel v Praze.
después|Después de comer, descanso.|Po obědě odpočívám.
a menudo|Voy a menudo al cine.|Chodím často do kina.
mayor|Mi hermano mayor vive en Madrid.|Můj starší bratr bydlí v Madridu.
menor|Mi hermana menor tiene diez años.|Moje mladší sestře je deset let.
amable|Eres muy amable.|Jsi moc laskavý.
divertido|La película es muy divertida.|Ten film je moc zábavný.
cómodo|Este sofá es muy cómodo.|Tahle pohovka je moc pohodlná.
dulce|El pastel está muy dulce.|Ten zákusek je hodně sladký.
picante|¿Está picante?|Je to pálivé?
además|Además, es barato.|Navíc je to levné.
dentro|Los niños están dentro.|Děti jsou uvnitř.
fuera|Hace frío fuera.|Venku je zima.
a la derecha|El baño está a la derecha.|Záchod je vpravo.
aunque|Aunque llueve, salgo.|I když prší, jdu ven.
vale|—¿Quedamos a las seis? —Vale.|„Sejdeme se v šest?“ „Dobře.“
tener prisa|Lo siento, tengo prisa.|Promiň, spěchám.
hace calor|En agosto hace mucho calor.|V srpnu je velké horko.
echar de menos|Te echo de menos.|Stýská se mi po tobě.
`;

// Tvary nepravidelných sloves (slovo|tvary|poznámka)
const VOCAB_FORMS_RAW = `
ser|soy · eres · es · somos · sois · son|kdo, jaký, odkud (trvalé vlastnosti)
estar|estoy · estás · está · estamos · estáis · están|kde, jak se má (stav)
tener|tengo · tienes · tiene · tenemos · tenéis · tienen|tener hambre = mít hlad
ir|voy · vas · va · vamos · vais · van|voy a + infinitiv = budu (plán)
hacer|hago · haces · hace · hacemos · hacéis · hacen|hace calor = je horko
poder|puedo · puedes · puede · podemos · podéis · pueden|o → ue
querer|quiero · quieres · quiere · queremos · queréis · quieren|e → ie
saber|sé · sabes · sabe · sabemos · sabéis · saben|sé nadar = umím plavat
decir|digo · dices · dice · decimos · decís · dicen|
ver|veo · ves · ve · vemos · veis · ven|
venir|vengo · vienes · viene · venimos · venís · vienen|
salir|salgo · sales · sale · salimos · salís · salen|
poner|pongo · pones · pone · ponemos · ponéis · ponen|
conocer|conozco · conoces · conoce · conocemos · conocéis · conocen|
volver|vuelvo · vuelves · vuelve · volvemos · volvéis · vuelven|o → ue
dormir|duermo · duermes · duerme · dormimos · dormís · duermen|o → ue
empezar|empiezo · empiezas · empieza · empezamos · empezáis · empiezan|e → ie
jugar|juego · juegas · juega · jugamos · jugáis · juegan|u → ue
gustar|me gusta (jedna věc) · me gustan (víc věcí)|komu se líbí: me, te, le, nos, os, les
el agua|el agua fría · las aguas|ženský rod, ale v jednotném čísle „el“
el día|los días|končí na -a, ale je mužského rodu
el mapa|los mapas|končí na -a, ale je mužského rodu
el problema|los problemas|končí na -a, ale je mužského rodu
la mano|las manos|končí na -o, ale je ženského rodu
la foto|las fotos|zkratka z „la fotografía“
`;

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
  // Seznam slov podle obtížnosti (max. 500 na obtížnost, žádné slovo se neopakuje).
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
    title: '1. Sloveso nese osobu – podmět často chybí',
    badge: 'Základní vzorec (A1)',
    description: 'Jako v češtině: z koncovky slovesa poznáš, kdo něco dělá. Bebo = piju, bebes = piješ, bebemos = pijeme. Zájmeno (yo, tú) přidáš jen pro důraz. Podstatné jméno jako podmět (Mi hermana) ale zůstává.',
    blocks: [
      { pos: 'noun' as PartOfSpeech, slot: '1. Podmět (Kdo?)', word: 'Mi hermana' },
      { pos: 'verb' as PartOfSpeech, slot: '2. Sloveso (Co dělá?)', word: 'compra' },
      { pos: 'noun' as PartOfSpeech, slot: '3. Předmět (Co?)', word: 'una camisa' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '4. Jaký?', word: 'blanca.' }
    ],
    cz: 'Moje sestra kupuje bílou košili.'
  },
  {
    id: 'pat-adj',
    title: '2. Přídavné jméno stojí za podstatným',
    badge: 'Častá chyba (A1)',
    description: 'Česky „červené tričko“, španělsky „una camiseta roja“. Přídavné jméno se přizpůsobí rodu a číslu: un coche rojo, una casa roja, dos coches rojos.',
    blocks: [
      { pos: 'verb' as PartOfSpeech, slot: '1. Sloveso', word: 'Quiero' },
      { pos: 'noun' as PartOfSpeech, slot: '2. Co?', word: 'una camiseta' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '3. Jaký?', word: 'roja.' }
    ],
    cz: 'Chci červené tričko.'
  },
  {
    id: 'pat-neg',
    title: '3. Zápor: no před slovesem',
    badge: 'Zápor (A1)',
    description: 'Stačí dát „no“ těsně před sloveso: No como carne. Dvojí zápor jako v češtině je správně: No tengo nada = Nemám nic.',
    blocks: [
      { pos: 'noun' as PartOfSpeech, slot: '1. Podmět', word: 'Mi padre' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '2. no', word: 'no' },
      { pos: 'verb' as PartOfSpeech, slot: '3. Sloveso', word: 'habla' },
      { pos: 'noun' as PartOfSpeech, slot: '4. Co?', word: 'inglés.' }
    ],
    cz: 'Můj táta nemluví anglicky.'
  },
  {
    id: 'pat-gusta',
    title: '4. Me gusta = líbí se mi',
    badge: 'Jinak než česky (A1)',
    description: 'Španělsky neříkáš „já mám rád“, ale „mně se líbí“. Na začátek dej komu (me, te, le, nos), pak gusta pro jednu věc nebo gustan pro víc věcí.',
    blocks: [
      { pos: 'noun' as PartOfSpeech, slot: '1. Komu?', word: 'Me' },
      { pos: 'verb' as PartOfSpeech, slot: '2. gusta / gustan', word: 'gustan' },
      { pos: 'noun' as PartOfSpeech, slot: '3. Co?', word: 'los perros.' }
    ],
    cz: 'Mám rád psy.'
  },
  {
    id: 'pat-ser-estar',
    title: '5. Dvě slovesa „být“: ser a estar',
    badge: 'Ser × estar (A1)',
    description: 'Ser = kdo nebo co něco je, odkud je, jaké to je trvale (Soy de Chequia, Es profesora). Estar = kde něco je a jak se kdo právě má (Estoy en casa, Estoy cansado).',
    blocks: [
      { pos: 'noun' as PartOfSpeech, slot: '1. Kdo?', word: 'Mi hermana' },
      { pos: 'verb' as PartOfSpeech, slot: '2. estar', word: 'está' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '3. Jak se má?', word: 'enferma.' }
    ],
    cz: 'Moje sestra je nemocná.'
  }
];

// ============================================================================
// ÚVODY K LEKCÍM
// ============================================================================
type IntroChunk = { text: string; pos: PartOfSpeech; slot: string };

const LESSON_HOW_IT_WORKS: string[] = [
  'Úroveň má 10 vět. U každé vidíš český překlad a pod ním banku slov – barevné kartičky s kousky španělské věty.',
  'Klikáním na kartičky skládáš větu ve správném pořadí. Kliknutím na kartičku v sestavené větě ji vrátíš zpět do banky.',
  'Barvy ti napoví roli slova: 🔵 modrá = jména a zájmena (kdo, co, komu), 🔴 červená = slovesa, 🟡 žlutá = přídavná jména, předložky, příslovce a zápor no.',
  'V bance jsou vždy dvě kartičky navíc (chytáky). Do věty nepatří – bývá to jiná osoba slovesa (bebo / bebe), jiný rod (rojo / roja) nebo slovo bez čárky (donde × dónde).',
  'Máš 5 srdíček. Každá chyba stojí jedno a věta se uloží do Chybovníku, kde si ji můžeš procvičit znovu. V Klidném režimu jsou srdíčka neomezená.',
  'Věty č. 3, 6 a 9 jsou poslechové: větu neuvidíš česky, ale uslyšíš ji španělsky (čte ji syntéza řeči tvého prohlížeče, evropská španělština) a skládáš, co slyšíš. Po správném složení se ukáže český překlad. Když teď nemůžeš poslouchat, poslech můžeš vypnout.',
  'Tlačítko „💡 Zobrazit nápovědu (Větný vzorec)“ ukáže, co patří na které místo. „Ukázka chyby slovosledu“ předvede nejčastější chybu.',
  'Po správné odpovědi uslyšíš celou větu. Za dokončenou úroveň dostaneš XP – sčítají se s XP z ostatních jazyků.'
];

const SCHOOL_TOPICS: SchoolTopic[] = [];
const SECTION_INTROS: Record<
  CefrLevel,
  { title: string; paragraphs: string[]; example: { cz: string; chunks: IntroChunk[] }; tips: string[] }
> = {
  A1: {
    title: 'Sloveso nese osobu, přídavné jméno jde za',
    paragraphs: [
      'Španělština je pro Čechy příjemná: stejně jako v češtině poznáš z koncovky slovesa, kdo něco dělá. „Bebo té“ = „Piju čaj“ – zájmeno yo (já) není potřeba.',
      'Podstatná jména mají rod: el (mužský) a la (ženský). Většinou platí, že na -o končí mužský rod (el libro) a na -a ženský (la casa). Výjimky (el día, la mano) najdeš v Trezoru.',
      'Přídavné jméno stojí za podstatným jménem a přizpůsobí se mu: una camisa blanca, unos zapatos negros. To je nejčastější chyba Čechů.',
      'Španělsky máš dvě slovesa „být“: ser (kdo a jaký kdo je, odkud je) a estar (kde je a jak se má). Naučíš se je v 1. a 2. úrovni.',
      'Zápor tvoří „no“ před slovesem a otázka se pozná hlavně podle intonace. Tázací slova (qué, dónde, cómo) mají vždy čárku.'
    ],
    example: {
      cz: 'Moje sestra kupuje bílou košili.',
      chunks: [
        { text: 'Mi hermana', pos: 'noun', slot: '1. Podmět' },
        { text: 'compra', pos: 'verb', slot: '2. Sloveso' },
        { text: 'una camisa', pos: 'noun', slot: '3. Co?' },
        { text: 'blanca', pos: 'adj_prep', slot: '4. Jaká?' }
      ]
    },
    tips: [
      'Nejdřív najdi červenou kartičku se slovesem a podívej se na koncovku: -o = já, -s = ty, -mos = my, -n = oni.',
      'Přídavné jméno dej za podstatné jméno a zkontroluj rod: roja (ženský), rojo (mužský).',
      'Pozor na čárky: dónde (kde?) × donde (kde – ve větě), qué (co?) × que (že).'
    ]
  },
  A2: {
    title: 'Časy: včera, dnes, dřív a zítra',
    paragraphs: [
      'Pořadí slov znáš z A1. Na A2 se učíš časy – a ty ve španělštině nese hlavně koncovka slovesa.',
      'Ukončený děj v minulosti (včera, minulý týden, v roce 2020): trabajé, comimos, fue. Nepravidelná slovesa (fui, tuve, hice, dije) se musíš naučit zpaměti.',
      'Dnešek, tento týden a životní zkušenost: he + příčestí (he comido, has visto, nunca he estado). Tak se mluví ve Španělsku.',
      'Opakování a popis v minulosti (jak to bývalo): vivía, jugábamos, tenía diez años. Česky často „-val“: hrával jsem.',
      'Právě teď: estoy + -ando / -iendo (estoy comiendo). Budoucnost: hablaré, comerás, tendré – nebo plán voy a + infinitiv z A1.'
    ],
    example: {
      cz: 'Včera jsem pracoval do sedmi.',
      chunks: [
        { text: 'Ayer', pos: 'adj_prep', slot: '1. Kdy?' },
        { text: 'trabajé', pos: 'verb', slot: '2. Sloveso (minulý čas)' },
        { text: 'hasta las siete', pos: 'adj_prep', slot: '3. Do kdy?' }
      ]
    },
    tips: [
      'Podívej se na časový údaj: ayer → trabajé, hoy → he trabajado, de niño → trabajaba, mañana → trabajaré.',
      'Chytáky bývají vymyšlené tvary (escribido, hacerás, venieron) nebo špatná čárka (dió, vió).',
      'Zvratná slovesa mají zájmeno před slovesem: me levanto, te duchas, nos vestimos.'
    ]
  },
  B1: {
    title: 'Subjunktiv, rozkazy a vyprávění',
    paragraphs: [
      'Na B1 přichází subjunktiv. Je to tvar slovesa, který se používá, když něco chceš, radíš nebo plánuješ: Quiero que vengas (chci, abys přišel).',
      'Tvoří se „obrácenou“ koncovkou: -ar slovesa mají -e (hable, llegue), -er a -ir slovesa mají -a (coma, viva). Nepravidelné: tenga, venga, haga, sea, vaya, esté.',
      'Po „až“ v budoucnosti je taky subjunktiv: cuando llegues (až přijdeš), en cuanto lo sepa (jakmile to budu vědět). Ale cuando llego = když (obvykle) přijdu.',
      'Dál přijdou rozkazy (abre × no abras), dvě zájmena za sebou (te lo doy, se lo digo), vyprávění v minulosti (mientras dormía, sonó el teléfono), vztažné věty a nepřímá řeč.'
    ],
    example: {
      cz: 'Chci, abys přišel.',
      chunks: [
        { text: 'Quiero que', pos: 'verb', slot: '1. Přání' },
        { text: 'vengas', pos: 'verb', slot: '2. Subjunktiv' }
      ]
    },
    tips: [
      'Jakmile vidíš que po přání nebo pocitu, sáhni po subjunktivu.',
      'Rozkaz se zájmenem: zájmeno na konec a často čárka – dime, siéntate, dámelo.',
      'V nepřímé řeči v minulosti se čas posouvá: está → estaba, vendrá → vendría.'
    ]
  },
  B2: {
    title: 'Podmínky, pochybnosti a jemné rozdíly',
    paragraphs: [
      'Na B2 mluvíš o nereálných situacích: Si tuviera tiempo, viajaría (kdybych měl čas, cestoval bych). V části se „si“ je minulý subjunktiv (tuviera), v hlavní větě podmiňovací způsob (viajaría).',
      'O minulosti, která se už nedá změnit: Si lo hubiera sabido, habría venido (kdybych to býval věděl, byl bych přišel).',
      'Pochybnosti a pocity chtějí subjunktiv: No creo que tenga razón, Me alegra que hayas venido.',
      'Dál: vazby jako acabar de (právě), dejar de (přestat), volver a (znovu); budoucí čas jako dohad (estará enfermo = asi je nemocný); aunque a ojalá.'
    ],
    example: {
      cz: 'Kdybych měl čas, četl bych víc.',
      chunks: [
        { text: 'Si tuviera tiempo', pos: 'adj_prep', slot: '1. Kdyby…' },
        { text: 'leería', pos: 'verb', slot: '2. Co by?' },
        { text: 'más', pos: 'adj_prep', slot: '3. Zbytek' }
      ]
    },
    tips: [
      'Nikdy „si tendría“ ani „si habría“ – za si je vždy subjunktiv.',
      'Minulý subjunktiv: od 3. osoby množného čísla minulého času (tuvieron → tuviera, fueron → fuera).',
      'Chytáky na B2 jsou často skoro správné tvary: hacido, decería, sabría místo supiera.'
    ]
  },
  C1: {
    title: 'Styl, důraz a idiomy',
    paragraphs: [
      'Na C1 už všechny časy znáš. Učíš se je kombinovat a používat pro styl: Si hubiera estudiado medicina, ahora sería médico (smíšená podmínka).',
      'Důraz: Lo importante es…, Lo que necesito es…, Fue él quien… Srovnání: cuanto más…, más…',
      'Zkrácené věty zní spisovně: al salir (při odchodu), de haberlo sabido (kdybych byl věděl), siendo así (když je to tak).',
      'Na konci přijdou formální dopisy (le ruego que, quisiera), trpný rod (fue escrita por), nechtěné nehody (se me olvidó) a ustálená spojení (tomar el pelo, costar un ojo de la cara).'
    ],
    example: {
      cz: 'Důležité je, abys byl šťastný.',
      chunks: [
        { text: 'Lo importante', pos: 'noun', slot: '1. Důraz' },
        { text: 'es', pos: 'verb', slot: '2. Sloveso' },
        { text: 'que seas feliz', pos: 'adj_prep', slot: '3. Co?' }
      ]
    },
    tips: [
      'Lo + přídavné jméno, ne el: lo mejor, lo peor, lo curioso.',
      'Formální „vy“ = usted, tedy 3. osoba: le ruego, su respuesta.',
      'Idiomy se nepřekládají doslova: česky dvě mouchy, španělsky dos pájaros.'
    ]
  }
};

const STORY_INTRO_NOTE: Record<string, string> = {};

const LEVEL_INTROS: Record<string, string[]> = {
  esq1: ['Začíná příběh Dona Quijota – nejslavnější španělské knihy (Miguel de Cervantes, 1605). Po kapitolách ho dočteš až do konce.', 'Všechno je v přítomném čase: vive, tiene, lee. Hlava „está llena“ (stav), pán „es viejo“ (vlastnost).'],
  esq2: ['Z pana Alonsa se stává rytíř Don Quijote. Má koně Rocinanta a vysněnou dámu Dulcineu.', 'Va a buscar = půjde hledat (ir a + infinitiv).'],
  esq3: ['První výprava: Don Quijote dorazí k hostinci, který považuje za hrad.', 'Minulý čas: událost (llegó, pidió) × popis (era, estaba).'],
  esq4: ['Rytíř potřebuje zbrojnoše. Přichází Sancho Panza na svém oslovi.', 'Popis v minulosti souminulým časem (vivía, era), děj minulým časem (volvió, prometió).'],
  esq5: ['Nejslavnější scéna knihy: souboj s větrnými mlýny.', 'Nepřímá řeč (dijo que eran…), záporný rozkaz (no luches) a subjunktiv (quiero que me esperes).'],
  esq6: ['Stádo ovcí místo vojska a nové jméno: Rytíř smutné postavy.', 'Vztažná věta s que (los pastores que cuidaban…) a rozkaz (lleva esta carta).'],
  esq7: ['Sancho se stane guvernérem – i když jen ze žertu.', 'Minulý subjunktiv: quería que gobernara, como si no hubiera hecho, si tuviera.'],
  esq8: ['V Barceloně vyzve Dona Quijota na souboj tajemný Rytíř Bílého měsíce.', 'Nereálná podmínka (si perdiera, tendría que…) a přání v minulosti (quería que volviera).'],
  esq9: ['Poražený rytíř se vrací domů.', 'Lo que más le dolía…, cuanto más… más…, en cuanto entró, al volver a casa.'],
  esq10: ['Konec příběhu: Don Quijote se znovu stává Alonsem Quijanem.', 'Sino (nýbrž) po záporu, trpný rod (fue publicada) a lo importante.'],
  es1: ['Sloveso ser = být (kdo jsi, odkud jsi, jaký jsi): soy, eres, es, somos, sois, son.', 'U povolání se člen nedává: Es profesora (ne „es una profesora“).'],
  es2: ['Sloveso estar = být (kde jsi a jak se máš): estoy, estás, está, estamos, estáis, están.', 'Estoy cansado = jsem (teď) unavený. Soy de Madrid = jsem (trvale) z Madridu.'],
  es3: ['Pravidelná slovesa mění koncovku podle osoby: bebo, bebes, bebe, bebemos, bebéis, beben.', 'Přídavné jméno jde za podstatné jméno: té caliente, pan fresco.'],
  es4: ['Rodina a bydlení. Mi = můj / moje, tu = tvůj, su = jeho / její, nuestro = náš.', 'Tener = mít je nepravidelné: tengo, tienes, tiene, tenemos, tenéis, tienen.'],
  es5: ['Barvy a ceny. Přídavné jméno má stejný rod a číslo jako podstatné jméno: una camiseta roja, unos zapatos negros.', 'Cuesta = stojí (jedna věc), cuestan = stojí (víc věcí).'],
  es6: ['Zápor: „no“ těsně před sloveso. No como carne = Nejím maso.', 'Nunca (nikdy) může stát místo „no“ před slovesem: Nunca bebo leche.'],
  es7: ['Otázky. Tázací slovo (qué, dónde, cuándo, cómo, cuánto) jde na začátek a má vždy čárku.', 'Otázka bez tázacího slova se pozná podle intonace: ¿Hablas español?'],
  es8: ['Hay = někde něco je / jsou. Má jen jeden tvar: hay un parque, hay dos parques.', 'Konkrétní věc (ta banka, nádraží) používá está: ¿Dónde está la estación?'],
  es9: ['Me gusta = líbí se mi / mám rád. Gusta pro jednu věc, gustan pro víc věcí.', 'Komu: me (mně), te (tobě), le (jemu / jí), nos (nám), les (jim).'],
  es10: ['Plány: voy a + infinitiv = budu (něco dělat). Poder = moci, saber = umět.', 'Za touto úrovní pokračují nekonečné úrovně A1 s generovanými větami.'],
  es11: ['Začíná sekce A2. Zvratná slovesa: me levanto, te duchas, se llama, nos vestimos.', 'U částí těla se místo „můj“ dává člen: Me lavo las manos (ne „mis manos“).'],
  es12: ['Co se děje právě teď: estar + -ando (-ar slovesa) / -iendo (-er, -ir slovesa).', 'Nepravidelné: leer → leyendo, dormir → durmiendo, ver → viendo.'],
  es13: ['Minulý čas pro ukončený děj: -ar → -é, -aste, -ó, -amos, -asteis, -aron; -er/-ir → -í, -iste, -ió, -imos, -isteis, -ieron.', 'Čárka mění význam: compró = koupil(a), compro = kupuju.'],
  es14: ['Nepravidelné minulé tvary: ir i ser → fui, fuiste, fue; tener → tuve; hacer → hice; estar → estuve; decir → dije; venir → vine; poder → pude.', 'Dio, vio, fue se píšou bez čárky.'],
  es15: ['He comido = jedl jsem (dnes, tento týden, už, nikdy). Haber: he, has, ha, hemos, habéis, han.', 'Nepravidelná příčestí: hecho, dicho, visto, escrito, abierto, puesto, vuelto.'],
  es16: ['Souminulý čas = jak to bývalo: -ar → -aba (jugaba), -er/-ir → -ía (vivía, tenía).', 'Jen tři nepravidelná slovesa: ser (era), ir (iba), ver (veía).'],
  es17: ['Srovnání: más … que (víc než), menos … que (méně než), tan … como (stejně jako).', 'Bueno → mejor, malo → peor, starší (o lidech) → mayor.'],
  es18: ['Budoucí čas: k infinitivu přidáš -é, -ás, -á, -emos, -éis, -án (hablaré, comerás).', 'Nepravidelné: tendré, haré, diré, podré, saldré, vendré.'],
  es19: ['Musím = tengo que + infinitiv. Hay que = je třeba (obecně, pro všechny). Debería = měl bych.', 'No tienes que pagar = nemusíš platit.'],
  es20: ['Hodiny: es la una, ale son las dos, son las tres… V kolik? = a las ocho.', 'Pozor: česky „půl šesté“ = las cinco y media. Za touto úrovní pokračují nekonečné úrovně A2.'],
  es21: ['Začíná sekce B1: subjunktiv. Po quiero que, espero que, necesito que a es importante que jde subjunktiv: vengas, estés, hablemos.', 'Řekni mu, ať… = Dile que + subjunktiv.'],
  es22: ['Až / jakmile / dokud v budoucnosti: cuando llegues, en cuanto lo sepa, hasta que vengas.', 'Aby = para que + subjunktiv: para que puedas entrar.'],
  es23: ['„Bych“ = podmiňovací způsob: hablaría, comería, viviría. Nepravidelné: podría, tendría, haría, diría, sabría, querría.', 'Me gustaría = rád bych. Yo que tú = na tvém místě.'],
  es24: ['Rozkaz pro ty: abre, come, escribe. Nepravidelné: ven, haz, di, ten, pon, sal, ve, sé.', 'Zápor: no + subjunktiv – no abras, no digas, no tengas miedo.'],
  es25: ['Dvě zájmena: nejdřív komu (me, te, nos), pak co (lo, la, los, las): te lo doy.', 'Le / les + lo / la → se lo / se la: se lo dije (řekl jsem mu / jí / jim to).'],
  es26: ['Vyprávění: pozadí v souminulém čase (dormía, estaba leyendo, hacía buen tiempo), událost v minulém čase (sonó, llegó).', 'Mientras = zatímco (pozadí), de repente = najednou (událost).'],
  es27: ['Který = que. Kde = donde. To, co = lo que.', 'S předložkou: con la que, en la que, al que. Quien jen pro lidi a většinou po čárce nebo předložce.'],
  es28: ['Neosobní věty: se habla español, se vende piso, se alquilan habitaciones.', 'Sloveso se shoduje s věcí: se vende un piso, se venden pisos.'],
  es29: ['Předminulý čas: había, habías, había, habíamos, habíais, habían + příčestí.', 'Používá se pro děj, který byl ještě před jiným minulým dějem: el tren ya había salido.'],
  es30: ['Nepřímá řeč: dice que + stejný čas. Dijo que + posun: está → estaba, vendrá → vendría.', 'Otázka bez tázacího slova = si: me preguntó si hablaba español. Za touto úrovní pokračují nekonečné úrovně B1.'],
  es31: ['Začíná sekce B2. Pocity a pochybnosti + subjunktiv: no creo que, me alegra que, es una pena que, tengo miedo de que.', 'Ale creo que + oznamovací způsob: creo que tiene razón × no creo que tenga razón.'],
  es32: ['Minulý subjunktiv (-ra): quería que vinieras, me dijo que esperara.', 'Tvoří se z 3. osoby množného čísla minulého času: vinieron → viniera, tuvieron → tuviera.'],
  es33: ['Nereálná podmínka: si + minulý subjunktiv, hlavní věta -ía.', 'Si tuviera tiempo, leería más. Nikdy „si tendría“.'],
  es34: ['O minulosti: si + hubiera + příčestí, hlavní věta habría + příčestí.', 'Si lo hubiera sabido, habría venido = kdybych to býval věděl, byl bych přišel.'],
  es35: ['Acabar de = právě, dejar de = přestat, volver a = znovu, empezar a = začít.', 'Llevar + doba + -ando = dělat něco už nějakou dobu: llevo dos años estudiando.'],
  es36: ['Budoucí čas jako dohad: estará enfermo = asi je nemocný, serán las diez = bude asi deset.', 'Habrá + příčestí = asi (už) se stalo nebo do té doby bude hotovo.'],
  es37: ['Aunque + oznamovací způsob = přestože (fakt). Aunque + subjunktiv = i kdyby.', 'A pesar de + podstatné jméno, sin embargo = přesto. Pase lo que pase = ať se stane cokoli.'],
  es38: ['Ser = vlastnost, estar = stav. Některá přídavná jména tím mění význam: listo, aburrido, rico, abierto.', 'Trpný rod: fue construida (byla postavena) – příčestí se shoduje s podmětem.'],
  es39: ['Nepřímá řeč v minulosti: llamará → dijo que llamaría, ha estado → dijo que había estado.', 'Prosba nebo rozkaz → que + minulý subjunktiv: me pidió que lo ayudara.'],
  es40: ['Ojalá = kéž, snad: ojalá ganemos (přítomnost / budoucnost), ojalá tuviera (nereálné), ojalá lo hubiera sabido (minulost).', 'Como si = jako by – vždy s minulým subjunktivem. Za touto úrovní pokračují nekonečné úrovně B2.'],
  es41: ['Začíná sekce C1: smíšené podmínky. Minulá příčina a dnešní následek: si hubiera estudiado, ahora sería…', 'Nebo trvalý stav a minulý následek: si supiera inglés, habría conseguido el puesto.'],
  es42: ['Důraz: lo importante es…, lo que necesito es…, fue él quien…', 'Lo + přídavné jméno + que = jak moc: no sabes lo difícil que es.'],
  es43: ['Cuanto más…, más… = čím víc…, tím víc. Cuanto antes, mejor = čím dřív, tím líp.', 'Tan + přídavné jméno / příslovce + que, tanto + podstatné jméno + que. No solo…, sino también…'],
  es44: ['En cuanto (jakmile), siempre que (pokud), a no ser que / salvo que (ledaže), con tal de que (pokud) + subjunktiv.', 'Siempre que + oznamovací způsob = pokaždé, když.'],
  es45: ['Formální styl: usted (3. osoba), quisiera, le ruego que, sería tan amable de, podría.', 'V dopisech: quedo a la espera de su respuesta, disculpe las molestias.'],
  es46: ['Trpný rod: ser + příčestí (shoda v rodě a čísle) + por: la novela fue escrita por Cervantes.', 'V běžné řeči se víc používá se: se construyó el puente.'],
  es47: ['Nechtěná nehoda: se + komu + sloveso podle věci: se me olvidaron las llaves, se me rompió el vaso.', 'Pořadí je vždy se me / se te / se le, nikdy „me se“.'],
  es48: ['Zkrácené věty: al + infinitiv (při), de + haber + příčestí (kdyby býval), nada más + infinitiv (hned jak).', 'Gerundium a příčestí: siendo así, terminada la reunión, dada la situación.'],
  es49: ['Ustálená spojení: estar en las nubes, tomar el pelo, costar un ojo de la cara, ser pan comido.', 'Často se liší od češtiny: dos pájaros de un tiro = dvě mouchy jednou ranou.'],
  es50: ['Spojovací výrazy pro psaný text: en primer lugar, por lo tanto, además, al contrario, en resumen, aun así.', 'Pozor na „de que“: creo que, está claro que (bez de). Za touto úrovní pokračují nekonečné úrovně C1.']
};
