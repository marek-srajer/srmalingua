// ============================================================================
// KURZ: NĚMČINA (de) – veškerý jazykový obsah kurzu
// Tento soubor se při spuštění vloží za jádro aplikace (app/*.tsx) do
// stejného rozsahu, takže může používat jeho typy a pomocné funkce.
// Každý kurz musí definovat stejná jména: SECTIONS_DATA, LESSONS_DATA, VOCAB_DATA,
// CURATED_CORE_WORDS, buildFull2000Vocabulary, GRAMMAR_PATTERNS, PATTERN_INFO,
// generátor (buildGeneratedLesson, GEN_LESSON_RE, genLevelsDone, curatedOnly…),
// SECTION_INTROS, LEVEL_INTROS, STORY_INTRO_NOTE, LESSON_HOW_IT_WORKS.
// ============================================================================
const COURSE_TEXT = {
  v2Badge: 'PRAVIDLO V2 PORUŠENO',
  demoError:
    'Chyba ve slovosledu: Časované sloveso musí být na 2. místě! V němčině nesmí před časovaným slovesem stát dva větné členy.',
  extraWord: 'Slovosled (V2) máš správně, ale ve větě ti přebývá slovo navíc, které tam nepatří.',
  correct: 'Výborně! Naprosto správný německý slovosled.',
  vaultLegend: 'Členy podstatných jmen jsou barevně odlišeny podle rodu.',
  patternsSubtitle:
    'Žádné složité tabulky. Každá německá věta funguje jako stavebnice se stálým 2. místem pro červené časované sloveso.'
};

// ============================================================================
// SECTIONS & GRAMMAR GUIDEBOOKS (A1 - B2)
// ============================================================================
const SECTIONS_DATA: Section[] = [
  {
    id: 'sec-1',
    order: 1,
    level: 'A1',
    title: 'Sekce 1 (A1): Základní stavba věty (Pravidlo V2)',
    subtitle: 'Časované sloveso stojí v oznamovací větě vždy na 2. místě',
    color: 'emerald',
    guidebook: {
      title: 'Průvodce skladbou (A1): Zlaté pravidlo 2. místa (V2)',
      ruleSummary:
        'V němčině má časované sloveso v oznamovací větě pevně rezervované 2. místo. V češtině zájmena často vynecháváme („Piju teplou kávu“), ale v němčině musí podmět (Ich) stát na 1. místě a sloveso (trinke) hned za ním.',
      formulaBlocks: [
        { label: '1. Podmět (Kdo?)', example: 'Ich / Die Frau', pos: 'noun' },
        { label: '2. Sloveso (Co dělá?)', example: 'trinke / kauft', pos: 'verb' },
        { label: '3. Zbytek věty (Co?)', example: 'warmen Kaffee', pos: 'adj_prep' }
      ],
      tips: [
        'Modré kartičky (podstatná jména a zájmena) v základní větě obsazují 1. místo jako podmět.',
        'Červená kartička (určité sloveso) musí být vždy jako druhá v pořadí!',
        'Žluté kartičky (přídavná jména, předložky, příslovce) rozvíjejí zbytek věty.'
      ],
      examples: [
        {
          cz: 'Piju (já) teplou kávu.',
          de: [
            { text: 'Ich', pos: 'noun' },
            { text: 'trinke', pos: 'verb' },
            { text: 'warmen', pos: 'adj_prep' },
            { text: 'Kaffee', pos: 'noun' }
          ]
        },
        {
          cz: 'Žena kupuje čerstvý chléb.',
          de: [
            { text: 'Die Frau', pos: 'noun' },
            { text: 'kauft', pos: 'verb' },
            { text: 'frisches', pos: 'adj_prep' },
            { text: 'Brot', pos: 'noun' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-2',
    order: 2,
    level: 'A2',
    title: 'Sekce 2 (A2): Čas a místo na začátku věty (Inverze)',
    subtitle: 'Začne-li věta časem nebo místem, podmět se přesune za sloveso',
    color: 'blue',
    guidebook: {
      title: 'Průvodce skladbou (A2): Inverze slovosledu',
      ruleSummary:
        'Pokud dáš na 1. místo určení času nebo místa (např. Dnes – Heute, Ráno – Morgens), na 2. místě MUSÍ zůstat časované sloveso. Podmět (my, ona) se proto posune hned na 3. místo za sloveso.',
      formulaBlocks: [
        { label: '1. Čas / Místo (Kdy/Kde?)', example: 'Heute / Morgens', pos: 'adj_prep' },
        { label: '2. Sloveso (Co dělá?)', example: 'fahren / trinkt', pos: 'verb' },
        { label: '3. Podmět (Kdo?)', example: 'wir / sie', pos: 'noun' }
      ],
      tips: [
        'Častá chyba: „Heute wir fahren …“ je špatně, protože sloveso by skončilo až na 3. místě.',
        'Správný vzorec: [1. Čas/Místo] + [2. Sloveso] + [3. Podmět] + [4. Zbytek věty].'
      ],
      examples: [
        {
          cz: 'Dnes jedeme (my) rychlým vlakem.',
          de: [
            { text: 'Heute', pos: 'adj_prep' },
            { text: 'fahren', pos: 'verb' },
            { text: 'wir', pos: 'noun' },
            { text: 'mit dem schnellen', pos: 'adj_prep' },
            { text: 'Zug', pos: 'noun' }
          ]
        },
        {
          cz: 'Ráno pije (ona) černý čaj.',
          de: [
            { text: 'Morgens', pos: 'adj_prep' },
            { text: 'trinkt', pos: 'verb' },
            { text: 'sie', pos: 'noun' },
            { text: 'schwarzen', pos: 'adj_prep' },
            { text: 'Tee', pos: 'noun' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-3',
    order: 3,
    level: 'B1',
    title: 'Sekce 3 (B1): Větný rámec a modální slovesa',
    subtitle: 'Modální sloveso na 2. místě a infinitiv na samotném konci věty',
    color: 'amber',
    guidebook: {
      title: 'Průvodce skladbou (B1): Německý větný rámec',
      ruleSummary:
        'Když je ve větě modální sloveso (müssen, können, wollen), stojí vyčasované na 2. místě a druhé (významové) sloveso v infinitivu uzavírá celkový rámec až na úplném konci věty.',
      formulaBlocks: [
        { label: '1. Podmět (Kdo?)', example: 'Ich / Wir', pos: 'noun' },
        { label: '2. Modální sloveso', example: 'muss / wollen', pos: 'verb' },
        { label: '3. Zbytek věty', example: 'heute Deutsch', pos: 'adj_prep' },
        { label: 'Konec: Infinitiv', example: 'lernen', pos: 'verb' }
      ],
      tips: [
        'Představ si obě červená slovesa jako závorky, které drží zbytek věty uvnitř.',
        'Druhé sloveso na konci věty zůstává v neurčitém tvaru (infinitivu na -en).'
      ],
      examples: [
        {
          cz: 'Dnes si musím (já) koupit jízdenku.',
          de: [
            { text: 'Ich', pos: 'noun' },
            { text: 'muss', pos: 'verb' },
            { text: 'heute', pos: 'adj_prep' },
            { text: 'eine Fahrkarte', pos: 'noun' },
            { text: 'kaufen', pos: 'verb' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-4',
    order: 4,
    level: 'B2',
    title: 'Sekce 4 (B2): Souvětí, příčiny a pokročilá konverzace',
    subtitle: 'Vyjadřování důvodů, podmínek a plynulá argumentace',
    color: 'purple',
    guidebook: {
      title: 'Průvodce skladbou (B2): Pokročilá stavba vět',
      ruleSummary:
        'Na úrovni B2 kombinuješ příslovečná určení na 1. místě s modálními slovesy a předložkovými vazbami. Časované sloveso přesto vždy neochvějně drží 2. pozici.',
      formulaBlocks: [
        { label: '1. Určení / Podmět', example: 'Trotzdem / Morgen', pos: 'adj_prep' },
        { label: '2. Určité sloveso', example: 'können / besprechen', pos: 'verb' },
        { label: '3. Podmět', example: 'wir / Sie', pos: 'noun' },
        { label: '4. Předmět a infinitiv', example: 'den Vertrag unterschreiben', pos: 'verb' }
      ],
      tips: [
        'Vždy si nejdřív najdi časované sloveso a dej ho na 2. pozici.',
        'Pokud věta začíná příslovcem (např. Morgen, Trotzdem), podmět musí jít ihned za sloveso.'
      ],
      examples: [
        {
          cz: 'Zítra můžeme (my) podepsat novou smlouvu.',
          de: [
            { text: 'Morgen', pos: 'adj_prep' },
            { text: 'können', pos: 'verb' },
            { text: 'wir', pos: 'noun' },
            { text: 'den neuen Vertrag', pos: 'noun' },
            { text: 'unterschreiben', pos: 'verb' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-5',
    order: 5,
    level: 'C1',
    title: 'Sekce 5 (C1): Odborný styl, domněnky a složité souvětí',
    subtitle: 'Minulý podmiňovací způsob, trpný rod se způsobovým slovesem, je … desto a domněnky',
    color: 'rose',
    guidebook: {
      title: 'Průvodce skladbou (C1): Jak se staví pokročilé věty',
      ruleSummary:
        'I na úrovni C1 platí stejné základy: časované sloveso na 2. místě, ostatní slovesné tvary na konci. Na konci se ale často sejdou dva nebo tři tvary (hätte machen sollen, muss eingereicht werden, dürfte verpasst haben).',
      formulaBlocks: [
        { label: '1. Úvod / Podmět', example: 'Ohne deine Hilfe / Der Antrag', pos: 'adj_prep' },
        { label: '2. Časované sloveso', example: 'hätten / muss / dürfte', pos: 'verb' },
        { label: '3. Střed věty', example: 'wir es nicht / bis Freitag', pos: 'noun' },
        { label: '4. Slovesný konec', example: 'geschafft / eingereicht werden', pos: 'verb' }
      ],
      tips: [
        'Najdi časované sloveso (hätte, muss, dürfte, wurde) – jde na 2. místo.',
        'Všechny ostatní slovesné tvary patří na konec, v pořadí příčestí → infinitiv: eingereicht werden, verpasst haben, anfangen sollen.'
      ],
      examples: [
        {
          cz: 'Žádost musí být podána do pátku.',
          de: [
            { text: 'Der Antrag', pos: 'noun' },
            { text: 'muss', pos: 'verb' },
            { text: 'bis Freitag', pos: 'adj_prep' },
            { text: 'eingereicht werden', pos: 'verb' }
          ]
        }
      ]
    }
  }
];

// ============================================================================
// GENERÁTOR VĚT (nekonečné úrovně) – pravidlová tvorba německé věty + český překlad
// ============================================================================
type GG = 'm' | 'f' | 'n';
type CG = 'm' | 'ma' | 'f' | 'n';
type CzSubjG = 'x' | 'm' | 'f' | 'n' | 'pl';
type Tile = { text: string; pos: PartOfSpeech };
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

const G_ART: Record<'def' | 'ein' | 'kein' | 'mein', Record<'nom' | 'acc' | 'dat', [string, string, string]>> = {
  def: { nom: ['der', 'die', 'das'], acc: ['den', 'die', 'das'], dat: ['dem', 'der', 'dem'] },
  ein: { nom: ['ein', 'eine', 'ein'], acc: ['einen', 'eine', 'ein'], dat: ['einem', 'einer', 'einem'] },
  kein: { nom: ['kein', 'keine', 'kein'], acc: ['keinen', 'keine', 'kein'], dat: ['keinem', 'keiner', 'keinem'] },
  mein: { nom: ['mein', 'meine', 'mein'], acc: ['meinen', 'meine', 'mein'], dat: ['meinem', 'meiner', 'meinem'] }
};
const gIdx = (g: GG) => (g === 'm' ? 0 : g === 'f' ? 1 : 2);
const G_ADJ_END: Record<'weak' | 'mixed' | 'strong', Record<'nom' | 'acc' | 'dat', [string, string, string]>> = {
  weak: { nom: ['e', 'e', 'e'], acc: ['en', 'e', 'e'], dat: ['en', 'en', 'en'] },
  mixed: { nom: ['er', 'e', 'es'], acc: ['en', 'e', 'es'], dat: ['en', 'en', 'en'] },
  strong: { nom: ['er', 'e', 'es'], acc: ['en', 'e', 'es'], dat: ['em', 'er', 'em'] }
};

// Přídavná jména: německý kmen + český tvrdý kmen (nový → nov)
const GEN_ADJ: Record<string, [string, string]> = {
  neu: ['neu', 'nov'], alt: ['alt', 'star'], gross: ['groß', 'velk'], klein: ['klein', 'mal'],
  teuer: ['teur', 'drah'], billig: ['billig', 'levn'], interessant: ['interessant', 'zajímav'],
  lang: ['lang', 'dlouh'], kurz: ['kurz', 'krátk'], wichtig: ['wichtig', 'důležit'],
  warm: ['warm', 'tepl'], heiss: ['heiß', 'hork'], kalt: ['kalt', 'studen'], gruen: ['grün', 'zelen'],
  frisch: ['frisch', 'čerstv'], suess: ['süß', 'sladk'], rot: ['rot', 'červen'], schwarz: ['schwarz', 'čern'],
  schoen: ['schön', 'krásn'], schnell: ['schnell', 'rychl']
};
const czAdj = (stem: string, g: CG, cas: 'nom' | 'acc') => {
  if (g === 'f') return stem + (cas === 'nom' ? 'á' : 'ou');
  if (g === 'n') return stem + 'é';
  if (g === 'ma' && cas === 'acc') return stem + 'ého';
  return stem + 'ý';
};
const czTen = (g: CG) => (g === 'f' ? 'tu' : g === 'n' ? 'to' : g === 'ma' ? 'toho' : 'ten');

// Věci: [de, rod, nepočitatelné?, cz 1. pád, cz 4. pád, cz rod, třídy, přídavná jména]
type GenThing = { de: string; g: GG; mass: boolean; cz: string; czAcc: string; cg: CG; cls: string[]; adj: string[] };
const GEN_THINGS: GenThing[] = (
  [
    ['Tisch', 'm', 0, 'stůl', 'stůl', 'm', 'buy sell need', 'neu alt gross klein teuer billig'],
    ['Stuhl', 'm', 0, 'židle', 'židli', 'f', 'buy sell need', 'neu alt klein billig'],
    ['Lampe', 'f', 0, 'lampa', 'lampu', 'f', 'buy sell need', 'neu alt klein schoen'],
    ['Buch', 'n', 0, 'kniha', 'knihu', 'f', 'buy read take give show sell gift', 'neu alt interessant teuer'],
    ['Zeitschrift', 'f', 0, 'časopis', 'časopis', 'm', 'buy read take', 'neu interessant'],
    ['Brief', 'm', 0, 'dopis', 'dopis', 'm', 'read write open give', 'lang kurz wichtig'],
    ['E-Mail', 'f', 0, 'e-mail', 'e-mail', 'm', 'read write', 'lang kurz wichtig'],
    ['Nachricht', 'f', 0, 'zpráva', 'zprávu', 'f', 'read write', 'kurz wichtig'],
    ['Fenster', 'n', 0, 'okno', 'okno', 'n', 'open', 'gross klein'],
    ['Flasche', 'f', 0, 'láhev', 'láhev', 'f', 'open buy', 'gross klein'],
    ['Kaffee', 'm', 1, 'káva', 'kávu', 'f', 'drink buy cook order bring pass', 'warm heiss'],
    ['Tee', 'm', 1, 'čaj', 'čaj', 'm', 'drink buy cook order bring pass', 'warm heiss gruen'],
    ['Wasser', 'n', 1, 'voda', 'vodu', 'f', 'drink buy order bring', 'kalt warm'],
    ['Milch', 'f', 1, 'mléko', 'mléko', 'n', 'drink buy', 'kalt warm frisch'],
    ['Saft', 'm', 1, 'džus', 'džus', 'm', 'drink buy order', 'kalt suess'],
    ['Brot', 'n', 1, 'chléb', 'chléb', 'm', 'buy eat', 'frisch alt'],
    ['Apfel', 'm', 0, 'jablko', 'jablko', 'n', 'buy eat take give', 'rot gruen gross'],
    ['Kuchen', 'm', 0, 'koláč', 'koláč', 'm', 'buy eat order bring give pass gift', 'suess frisch gross'],
    ['Suppe', 'f', 0, 'polévka', 'polévku', 'f', 'cook eat order pass', 'warm heiss'],
    ['Pizza', 'f', 0, 'pizza', 'pizzu', 'f', 'eat order buy pass', 'gross warm'],
    ['Salat', 'm', 0, 'salát', 'salát', 'm', 'eat order buy pass', 'frisch gross'],
    ['Tasche', 'f', 0, 'taška', 'tašku', 'f', 'buy take sell need search give open gift', 'neu alt gross klein schwarz rot'],
    ['Schlüssel', 'm', 0, 'klíč', 'klíč', 'm', 'take search need give', 'neu alt'],
    ['Handy', 'n', 0, 'mobil', 'mobil', 'm', 'buy sell search need show', 'neu alt teuer billig'],
    ['Auto', 'n', 0, 'auto', 'auto', 'n', 'buy sell see need show', 'neu alt rot teuer schnell'],
    ['Fahrrad', 'n', 0, 'kolo', 'kolo', 'n', 'buy sell search see', 'neu alt'],
    ['Blume', 'f', 0, 'květina', 'květinu', 'f', 'buy give bring gift', 'rot schoen'],
    ['Geschenk', 'n', 0, 'dárek', 'dárek', 'm', 'buy give search', 'schoen klein gross'],
    ['Computer', 'm', 0, 'počítač', 'počítač', 'm', 'buy sell search need show', 'neu alt teuer'],
    ['Jacke', 'f', 0, 'bunda', 'bundu', 'f', 'buy search take', 'neu warm schwarz'],
    ['Wohnung', 'f', 0, 'byt', 'byt', 'm', 'search sell see show', 'gross klein neu schoen'],
    ['Haus', 'n', 0, 'dům', 'dům', 'm', 'buy sell see show', 'gross alt neu schoen'],
    ['Lied', 'n', 0, 'píseň', 'píseň', 'f', 'hear write', 'neu schoen'],
    ['Musik', 'f', 1, 'hudba', 'hudbu', 'f', 'hear', 'neu']
  ] as [string, GG, number, string, string, CG, string, string][]
).map(([de, g, mass, cz, czAcc, cg, cls, adj]) => ({ de, g, mass: mass === 1, cz, czAcc, cg, cls: cls.split(' '), adj: adj.split(' ') }));
// české tvary dlouhé ženské: píseň/láhev mají 4. pád stejný, přídavné jméno se ale skloňuje (novou píseň) – czAdj to řeší podle rodu

// Osoby: [de, rod, přivlastňovací "mein"?, cz 1. p., 4. p., 3. p., cz rod]
type GenPerson = { de: string; g: GG; mein: boolean; cz: string; czAcc: string; czDat: string; cg: CzSubjG };
const GEN_PEOPLE: GenPerson[] = (
  [
    ['Mann', 'm', 0, 'muž', 'muže', 'muži', 'm'],
    ['Frau', 'f', 0, 'žena', 'ženu', 'ženě', 'f'],
    ['Kind', 'n', 0, 'dítě', 'dítě', 'dítěti', 'n'],
    ['Lehrer', 'm', 0, 'učitel', 'učitele', 'učiteli', 'm'],
    ['Lehrerin', 'f', 0, 'učitelka', 'učitelku', 'učitelce', 'f'],
    ['Freund', 'm', 0, 'kamarád', 'kamaráda', 'kamarádovi', 'm'],
    ['Freundin', 'f', 0, 'kamarádka', 'kamarádku', 'kamarádce', 'f'],
    ['Bruder', 'm', 1, 'můj bratr', 'mého bratra', 'mému bratrovi', 'm'],
    ['Schwester', 'f', 1, 'moje sestra', 'mou sestru', 'mé sestře', 'f'],
    ['Oma', 'f', 0, 'babička', 'babičku', 'babičce', 'f'],
    ['Opa', 'm', 0, 'děda', 'dědu', 'dědovi', 'm'],
    ['Arzt', 'm', 0, 'lékař', 'lékaře', 'lékaři', 'm'],
    ['Ärztin', 'f', 0, 'lékařka', 'lékařku', 'lékařce', 'f'],
    ['Chef', 'm', 0, 'šéf', 'šéfa', 'šéfovi', 'm']
  ] as [string, GG, number, string, string, string, CzSubjG][]
).map(([de, g, mein, cz, czAcc, czDat, cg]) => ({ de, g, mein: mein === 1, cz, czAcc, czDat, cg }));
const personNP = (p: GenPerson, cas: 'nom' | 'acc' | 'dat') =>
  `${G_ART[p.mein ? 'mein' : 'def'][cas][gIdx(p.g)]} ${p.de}`;

// Zájmena jako podmět: osoba 0..5
const GEN_PRON: { de: string; p: number; hint: string; cg: CzSubjG }[] = [
  { de: 'ich', p: 0, hint: '(já)', cg: 'x' },
  { de: 'du', p: 1, hint: '(ty)', cg: 'x' },
  { de: 'er', p: 2, hint: '(on)', cg: 'm' },
  { de: 'sie', p: 2, hint: '(ona)', cg: 'f' },
  { de: 'wir', p: 3, hint: '(my)', cg: 'pl' },
  { de: 'ihr', p: 4, hint: '(vy)', cg: 'pl' },
  { de: 'sie', p: 5, hint: '(oni)', cg: 'pl' }
];

// Slovesa: [inf, 6 tvarů, příčestí, cz 6 tvarů, cz infinitiv (dokonavý), cz minulý tvar (m), třída, lze s modálním?]
type GenVerb = { inf: string; f: string[]; part: string; cz: string[]; czInf: string; czPast: string; cls: string; modal: boolean };
const GEN_VERBS: GenVerb[] = (
  [
    ['kaufen', 'kaufe kaufst kauft kaufen kauft kaufen', 'gekauft', 'kupuji kupuješ kupuje kupujeme kupujete kupují', 'koupit', 'koupil', 'buy', 1],
    ['trinken', 'trinke trinkst trinkt trinken trinkt trinken', 'getrunken', 'piji piješ pije pijeme pijete pijí', 'vypít', 'vypil', 'drink', 1],
    ['essen', 'esse isst isst essen esst essen', 'gegessen', 'jím jíš jí jíme jíte jedí', 'sníst', 'snědl', 'eat', 1],
    ['suchen', 'suche suchst sucht suchen sucht suchen', 'gesucht', 'hledám hledáš hledá hledáme hledáte hledají', 'hledat', 'hledal', 'search', 1],
    ['lesen', 'lese liest liest lesen lest lesen', 'gelesen', 'čtu čteš čte čteme čtete čtou', 'přečíst', 'přečetl', 'read', 1],
    ['schreiben', 'schreibe schreibst schreibt schreiben schreibt schreiben', 'geschrieben', 'píšu píšeš píše píšeme píšete píšou', 'napsat', 'napsal', 'write', 1],
    ['sehen', 'sehe siehst sieht sehen seht sehen', 'gesehen', 'vidím vidíš vidí vidíme vidíte vidí', 'vidět', 'viděl', 'see', 0],
    ['öffnen', 'öffne öffnest öffnet öffnen öffnet öffnen', 'geöffnet', 'otevírám otevíráš otevírá otevíráme otevíráte otevírají', 'otevřít', 'otevřel', 'open', 1],
    ['kochen', 'koche kochst kocht kochen kocht kochen', 'gekocht', 'vařím vaříš vaří vaříme vaříte vaří', 'uvařit', 'uvařil', 'cook', 1],
    ['bestellen', 'bestelle bestellst bestellt bestellen bestellt bestellen', 'bestellt', 'objednávám objednáváš objednává objednáváme objednáváte objednávají', 'objednat', 'objednal', 'order', 1],
    ['verkaufen', 'verkaufe verkaufst verkauft verkaufen verkauft verkaufen', 'verkauft', 'prodávám prodáváš prodává prodáváme prodáváte prodávají', 'prodat', 'prodal', 'sell', 1],
    ['nehmen', 'nehme nimmst nimmt nehmen nehmt nehmen', 'genommen', 'beru bereš bere bereme berete berou', 'vzít', 'vzal', 'take', 1],
    ['hören', 'höre hörst hört hören hört hören', 'gehört', 'poslouchám posloucháš poslouchá posloucháme posloucháte poslouchají', 'poslouchat', 'poslouchal', 'hear', 1],
    ['brauchen', 'brauche brauchst braucht brauchen braucht brauchen', 'gebraucht', 'potřebuji potřebuješ potřebuje potřebujeme potřebujete potřebují', 'potřebovat', 'potřeboval', 'need', 0],
    ['besuchen', 'besuche besuchst besucht besuchen besucht besuchen', 'besucht', 'navštěvuji navštěvuješ navštěvuje navštěvujeme navštěvujete navštěvují', 'navštívit', 'navštívil', 'visit', 1]
  ] as [string, string, string, string, string, string, string, number][]
).map(([inf, f, part, cz, czInf, czPast, cls, modal]) => ({ inf, f: f.split(' '), part, cz: cz.split(' '), czInf, czPast, cls, modal: modal === 1 }));
// Slovesa se 3. pádem (komu?) + 4. pádem (co?)
const GEN_DAT_VERBS: GenVerb[] = (
  [
    ['geben', 'gebe gibst gibt geben gebt geben', 'gegeben', 'dávám dáváš dává dáváme dáváte dávají', 'dát', 'dal', 'give'],
    ['schenken', 'schenke schenkst schenkt schenken schenkt schenken', 'geschenkt', 'daruji daruješ daruje darujeme darujete darují', 'darovat', 'daroval', 'gift'],
    ['zeigen', 'zeige zeigst zeigt zeigen zeigt zeigen', 'gezeigt', 'ukazuji ukazuješ ukazuje ukazujeme ukazujete ukazují', 'ukázat', 'ukázal', 'show'],
    ['bringen', 'bringe bringst bringt bringen bringt bringen', 'gebracht', 'přináším přinášíš přináší přinášíme přinášíte přinášejí', 'přinést', 'přinesl', 'bring'],
    ['reichen', 'reiche reichst reicht reichen reicht reichen', 'gereicht', 'podávám podáváš podává podáváme podáváte podávají', 'podat', 'podal', 'pass']
  ] as [string, string, string, string, string, string, string][]
).map(([inf, f, part, cz, czInf, czPast, cls]) => ({ inf, f: f.split(' '), part, cz: cz.split(' '), czInf, czPast, cls, modal: true }));

const GEN_MODALS = [
  { de: 'muss musst muss müssen müsst müssen'.split(' '), cz: 'musím musíš musí musíme musíte musí'.split(' ') },
  { de: 'will willst will wollen wollt wollen'.split(' '), cz: 'chci chceš chce chceme chcete chtějí'.split(' ') },
  { de: 'kann kannst kann können könnt können'.split(' '), cz: 'mohu můžeš může můžeme můžete mohou'.split(' ') }
];
const G_HABEN = 'habe hast hat haben habt haben'.split(' ');
const G_HAETTE = 'hätte hättest hätte hätten hättet hätten'.split(' ');
const G_WUERDE = 'würde würdest würde würden würdet würden'.split(' ');
const CZ_JSEM = ['jsem', 'jsi', '', 'jsme', 'jste', ''];
const CZ_BYCH = ['bych', 'bys', 'by', 'bychom', 'byste', 'by'];
const CZ_KDYBY = ['kdybych', 'kdybys', 'kdyby', 'kdybychom', 'kdybyste', 'kdyby'];
const CZ_MAM = 'mám máš má máme máte mají'.split(' ');
const TIME_PRES: [string, string][] = [['Heute', 'dnes'], ['Jetzt', 'teď'], ['Am Abend', 'večer'], ['Am Wochenende', 'o víkendu'], ['Oft', 'často']];
const TIME_FUT: [string, string][] = [['Morgen', 'zítra'], ['Heute', 'dnes'], ['Am Wochenende', 'o víkendu'], ['Am Montag', 'v pondělí']];
const TIME_PAST: [string, string][] = [['Gestern', 'včera'], ['Letzte Woche', 'minulý týden'], ['Am Sonntag', 'v neděli'], ['Am Morgen', 'ráno']];
const W_WORDS: [string, string][] = [['Wann', 'kdy'], ['Warum', 'proč'], ['Wo', 'kde'], ['Wie oft', 'jak často']];
const SAY_VERBS = [
  { de: 'glaube glaubst glaubt glauben glaubt glauben'.split(' '), cz: 'myslím myslíš myslí myslíme myslíte myslí'.split(' ') },
  { de: 'weiß weißt weiß wissen wisst wissen'.split(' '), cz: 'vím víš ví víme víte vědí'.split(' ') },
  { de: 'sage sagst sagt sagen sagt sagen'.split(' '), cz: 'říkám říkáš říká říkáme říkáte říkají'.split(' ') },
  { de: 'hoffe hoffst hofft hoffen hofft hoffen'.split(' '), cz: 'doufám doufáš doufá doufáme doufáte doufají'.split(' ') }
];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const czPastForm = (stem: string, g: CzSubjG) =>
  g === 'x' ? `${stem}(a)` : g === 'f' ? stem + 'a' : g === 'n' ? stem + 'o' : g === 'pl' ? stem + 'i' : stem;
const czRad = (g: CzSubjG) => (g === 'x' ? 'rád(a)' : g === 'f' ? 'ráda' : g === 'n' ? 'rádo' : g === 'pl' ? 'rádi' : 'rád');

type GenSubj = { de: string; deLower: string; p: number; cz: string; hint: string; cg: CzSubjG; pron: string; key: string };

function makeGen(rand: () => number) {
  const pick = <T,>(arr: T[]): T => arr[Math.floor(rand() * arr.length)];
  const subject = (allowPron = true): GenSubj => {
    if (allowPron && rand() < 0.55) {
      const pr = pick(GEN_PRON);
      return { de: cap(pr.de), deLower: pr.de, p: pr.p, cz: '', hint: pr.hint, cg: pr.cg, pron: pr.de, key: pr.de + pr.p };
    }
    const pe = pick(GEN_PEOPLE);
    const np = personNP(pe, 'nom');
    return { de: cap(np), deLower: np, p: 2, cz: pe.cz, hint: '', cg: pe.cg, pron: pe.g === 'm' ? 'er' : pe.g === 'f' ? 'sie' : 'es', key: pe.de };
  };
  // předmět ve 4. pádě – vrací kartičky, český tvar a alternativy chybných tvarů (pro chytáky)
  const objectNP = (t: GenThing, det: 'def' | 'indef' | 'kein', withAdj: boolean, cas: 'acc' | 'nom' = 'acc') => {
    const adjKey = withAdj ? pick(t.adj) : null;
    const gi = gIdx(t.g);
    const artSet = det === 'def' ? 'def' : det === 'kein' ? 'kein' : t.mass ? null : 'ein';
    const art = artSet ? G_ART[artSet][cas][gi] : '';
    const declType = det === 'def' ? 'weak' : artSet ? 'mixed' : 'strong';
    const tiles: Tile[] = [];
    const wrong: Tile[] = [];
    let czWord = cas === 'acc' ? t.czAcc : t.cz;
    let czPre = '';
    if (adjKey) {
      const [deStem, czStem] = GEN_ADJ[adjKey];
      const end = G_ADJ_END[declType][cas][gi];
      if (art) tiles.push({ text: art, pos: 'noun' });
      tiles.push({ text: deStem + end, pos: 'adj_prep' });
      tiles.push({ text: t.de, pos: 'noun' });
      ['e', 'en', 'es', 'er'].filter((e) => e !== end).forEach((e) => wrong.push({ text: deStem + e, pos: 'adj_prep' }));
      czPre = czAdj(czStem, t.cg, cas) + ' ';
    } else {
      tiles.push({ text: art ? `${art} ${t.de}` : t.de, pos: 'noun' });
    }
    if (art) {
      const others = artSet ? Array.from(new Set(Object.values(G_ART[artSet]).flat())).filter((a) => a !== art) : [];
      others.forEach((a) => wrong.push(adjKey ? { text: a, pos: 'noun' } : { text: `${a} ${t.de}`, pos: 'noun' }));
    }
    if (det === 'kein') czPre = czAdj('žádn', t.cg, cas) + ' ' + czPre;
    return { tiles, wrong, cz: czPre + czWord, czBare: czWord };
  };
  return { pick, subject, objectNP };
}

// Pomocné: z českých částí složí větu s velkým písmenem a tečkou / otazníkem
const czJoin = (parts: string[], end: string) => cap(parts.filter(Boolean).join(' ').replace(/\s+,/g, ',')) + end;

const PATTERN_INFO: Record<string, { label: string; rule: string; formula: FormulaSlot[] }> = {
  svo: {
    label: '[1. Podmět] + [2. Sloveso] + [3. Předmět (Co?)]',
    rule: 'Pravidlo V2: časované sloveso stojí v oznamovací větě na 2. místě, předmět (4. pád) jde za něj.',
    formula: [
      { slot: '1. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' },
      { slot: '2. Sloveso', guidingQuestion: 'Co dělá?', pos: 'verb' },
      { slot: '3. Předmět', guidingQuestion: 'Co? (4. pád)', pos: 'any' }
    ]
  },
  inv: {
    label: '[1. Čas] + [2. Sloveso] + [3. Podmět] + [4. Předmět]',
    rule: 'Inverze: když věta začíná časem, sloveso zůstává na 2. místě a podmět jde až za něj.',
    formula: [
      { slot: '1. Čas', guidingQuestion: 'Kdy?', pos: 'adj_prep' },
      { slot: '2. Sloveso', guidingQuestion: 'Co dělá?', pos: 'verb' },
      { slot: '3. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' },
      { slot: '4. Předmět', guidingQuestion: 'Co?', pos: 'any' }
    ]
  },
  yn: {
    label: '[1. Sloveso] + [2. Podmět] + [3. Předmět] ?',
    rule: 'Otázka bez tázacího slova: časované sloveso jde na 1. místo, podmět hned za ně.',
    formula: [
      { slot: '1. Sloveso', guidingQuestion: 'Co dělá?', pos: 'verb' },
      { slot: '2. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' },
      { slot: '3. Předmět', guidingQuestion: 'Co?', pos: 'any' }
    ]
  },
  neg: {
    label: '[1. Podmět] + [2. Sloveso] + [3. kein- + Předmět] / [… + nicht]',
    rule: 'Zápor: „kein“ stojí místo členu neurčitého (žádný), „nicht“ u určitého předmětu jde na konec věty.',
    formula: [
      { slot: '1. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' },
      { slot: '2. Sloveso', guidingQuestion: 'Co (ne)dělá?', pos: 'verb' },
      { slot: '3. Předmět + zápor', guidingQuestion: 'Co? (kein / nicht)', pos: 'any' }
    ]
  },
  modal: {
    label: '[1. Podmět/Čas] + [2. Modální sloveso] + [3. Střed] + [4. Infinitiv]',
    rule: 'Větný rámec: modální sloveso je na 2. místě, druhé sloveso v infinitivu až na konci věty.',
    formula: [
      { slot: '1. Podmět / Čas', guidingQuestion: 'Kdo / Kdy?', pos: 'any' },
      { slot: '2. Modální sloveso', guidingQuestion: 'Musí / chce / může?', pos: 'verb' },
      { slot: '3. Střed věty', guidingQuestion: 'Kdo a co?', pos: 'any' },
      { slot: '4. Infinitiv', guidingQuestion: 'Co udělat?', pos: 'verb' }
    ]
  },
  perf: {
    label: '[1. Podmět/Čas] + [2. haben] + [3. Střed] + [4. Příčestí (ge-…-t/en)]',
    rule: 'Perfektum: tvar „haben“ stojí na 2. místě, příčestí minulé (gekauft, gelesen…) až na konci věty.',
    formula: [
      { slot: '1. Podmět / Čas', guidingQuestion: 'Kdo / Kdy?', pos: 'any' },
      { slot: '2. haben', guidingQuestion: 'Pomocné sloveso', pos: 'verb' },
      { slot: '3. Střed věty', guidingQuestion: 'Kdo a co?', pos: 'any' },
      { slot: '4. Příčestí', guidingQuestion: 'Co udělal?', pos: 'verb' }
    ]
  },
  wq: {
    label: '[1. Tázací slovo] + [2. Sloveso] + [3. Podmět] + [4. Předmět] ?',
    rule: 'Otázka s tázacím slovem (Wann, Wo, Warum…): tázací slovo na 1. místě, sloveso na 2. místě.',
    formula: [
      { slot: '1. Tázací slovo', guidingQuestion: 'Kdy / Kde / Proč?', pos: 'adj_prep' },
      { slot: '2. Sloveso', guidingQuestion: 'Co dělá?', pos: 'verb' },
      { slot: '3. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' },
      { slot: '4. Předmět', guidingQuestion: 'Co?', pos: 'any' }
    ]
  },
  dass: {
    label: '[Hlavní věta,] + [dass] + [Podmět] + [Předmět] + [Sloveso na konci]',
    rule: 'Vedlejší věta s „dass“ (že): časované sloveso jde až na úplný konec vedlejší věty.',
    formula: [
      { slot: '1. Hlavní věta', guidingQuestion: 'Kdo si co myslí?', pos: 'any' },
      { slot: '2. Spojka dass', guidingQuestion: 'že', pos: 'adj_prep' },
      { slot: '3. Podmět + předmět', guidingQuestion: 'Kdo a co?', pos: 'any' },
      { slot: '4. Sloveso na konci', guidingQuestion: 'Co dělá?', pos: 'verb' }
    ]
  },
  weil: {
    label: '[Hlavní věta,] + [weil] + [Podmět] + [Střed] + [Sloveso na konci]',
    rule: 'Vedlejší věta s „weil“ (protože): časované sloveso stojí na konci, zájmeno předmětu (ihn/sie/es) hned za podmětem.',
    formula: [
      { slot: '1. Hlavní věta', guidingQuestion: 'Kdo co dělá?', pos: 'any' },
      { slot: '2. Spojka weil', guidingQuestion: 'protože', pos: 'adj_prep' },
      { slot: '3. Podmět + střed', guidingQuestion: 'Kdo a co?', pos: 'any' },
      { slot: '4. Sloveso na konci', guidingQuestion: 'Co dělá?', pos: 'verb' }
    ]
  },
  dat: {
    label: '[1. Podmět] + [2. Sloveso] + [3. Komu? (3. pád)] + [4. Co? (4. pád)]',
    rule: 'Dva předměty: nejdřív osoba ve 3. pádě (dem / der / meinem…), potom věc ve 4. pádě.',
    formula: [
      { slot: '1. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' },
      { slot: '2. Sloveso', guidingQuestion: 'Co dělá?', pos: 'verb' },
      { slot: '3. Komu?', guidingQuestion: '3. pád', pos: 'noun' },
      { slot: '4. Co?', guidingQuestion: '4. pád', pos: 'any' }
    ]
  },
  passiv: {
    label: '[1. Věc (podmět)] + [2. wird / muss] + [3. Čas] + [4. Příčestí (+ werden)]',
    rule: 'Trpný rod: „werden“ (wird) nebo modální sloveso na 2. místě, příčestí (a „werden“) na konci.',
    formula: [
      { slot: '1. Podmět (věc)', guidingQuestion: 'Co?', pos: 'noun' },
      { slot: '2. wird / muss', guidingQuestion: 'Určité sloveso', pos: 'verb' },
      { slot: '3. Čas', guidingQuestion: 'Kdy?', pos: 'adj_prep' },
      { slot: '4. Příčestí (+ werden)', guidingQuestion: 'Co se s tím děje?', pos: 'verb' }
    ]
  },
  konj: {
    label: '[(Wenn … hätte,)] + [würde] + [Podmět] + [Předmět] + [Infinitiv]',
    rule: 'Podmiňovací způsob: „würde“ + infinitiv na konci. Po vedlejší větě s „wenn“ stojí „würde“ hned na začátku hlavní věty.',
    formula: [
      { slot: '1. Podmínka / Podmět', guidingQuestion: 'Kdyby… / Kdo?', pos: 'any' },
      { slot: '2. würde', guidingQuestion: 'by', pos: 'verb' },
      { slot: '3. Střed věty', guidingQuestion: 'Kdo a co?', pos: 'any' },
      { slot: '4. Infinitiv', guidingQuestion: 'Co udělat?', pos: 'verb' }
    ]
  }
};

const GEN_PATTERNS: Record<CefrLevel, string[]> = {
  A1: ['svo', 'svo', 'svo', 'inv', 'inv', 'yn', 'yn', 'neg', 'neg', 'svo'],
  A2: ['modal', 'modal', 'perf', 'perf', 'perf', 'wq', 'wq', 'inv', 'neg', 'modal'],
  B1: ['dass', 'dass', 'weil', 'weil', 'dat', 'dat', 'dat', 'perf', 'modal', 'weil'],
  B2: ['passiv', 'passiv', 'passiv', 'konj', 'konj', 'konj', 'dass', 'weil', 'dat', 'passiv'],
  C1: ['konj', 'passiv', 'konj', 'dass', 'passiv', 'weil', 'konj', 'dat', 'passiv', 'dass']
};

function generateSentenceSpecs(cefr: CefrLevel, seedKey: string, count = 10, seen: Set<string> = new Set(), only?: string[]): GenSpec[] {
  const known = Object.values(GEN_PATTERNS).flat();
  const onlyOk = (only || []).filter((p) => known.includes(p));
  if (only && only.length && !onlyOk.length) return [];
  const patterns = onlyOk.length ? onlyOk : GEN_PATTERNS[cefr];
  const rand = genRng(genSeed(seedKey));
  const { pick, subject, objectNP } = makeGen(rand);
  const out: GenSpec[] = [];
  const thingFor = (cls: string) => GEN_THINGS.filter((t) => t.cls.includes(cls));
  const verbWithObj = (modalOnly = false) => {
    const vs = GEN_VERBS.filter((v) => v.cls !== 'visit' && (!modalOnly || v.modal));
    const v = pick(vs);
    return { v, t: pick(thingFor(v.cls)) };
  };
  // část věty se slovesem + předmětem (osoba nebo věc)
  const objFor = (v: GenVerb, t: GenThing, subjKey: string, det?: 'def' | 'indef' | 'kein') => {
    if (v.cls === 'visit') {
      const pe = pick(GEN_PEOPLE.filter((p) => p.de !== subjKey));
      return { tiles: [{ text: personNP(pe, 'acc'), pos: 'noun' as PartOfSpeech }], wrong: [{ text: personNP(pe, 'dat'), pos: 'noun' as PartOfSpeech }, { text: personNP(pe, 'nom'), pos: 'noun' as PartOfSpeech }], cz: pe.czAcc };
    }
    return objectNP(t, det || (rand() < 0.5 ? 'def' : 'indef'), rand() < 0.6);
  };
  const anyVerb = (modalOnly = false) => {
    if (rand() < 0.12) {
      const v = GEN_VERBS.find((x) => x.cls === 'visit')!;
      return { v, t: GEN_THINGS[0] };
    }
    return verbWithObj(modalOnly);
  };
  const otherForms = (forms: string[], correct: string) => forms.filter((f) => f !== correct);

  let guard = 0;
  while (out.length < count && guard++ < 2000) {
    const pat = patterns[out.length % patterns.length];
    let de: Tile[] = [];
    let wrong: Tile[] = [];
    let cz = '';
    let verbIndex = 1;
    let note: RawSentenceSpec['articleNote'];
    const s = subject();
    const hint = (verb: string) => (s.hint ? `${verb} ${s.hint}` : verb);
    const czSubj = s.cz;
    if (pat === 'yn' && s.p === 0) continue; // „Suche ich den Schlüssel?“ – otázka sám na sebe je nepřirozená

    if (pat === 'svo' || pat === 'inv' || pat === 'yn' || pat === 'wq') {
      const { v, t } = anyVerb();
      const o = objFor(v, t, s.key);
      const vf = v.f[s.p];
      wrong = [...otherForms(v.f, vf).map((x) => ({ text: x, pos: 'verb' as PartOfSpeech })), ...o.wrong];
      if (pat === 'svo') {
        de = [{ text: s.de, pos: 'noun' }, { text: vf, pos: 'verb' }, ...o.tiles];
        cz = czJoin([czSubj, hint(v.cz[s.p]), o.cz], '.');
      } else if (pat === 'inv') {
        const [td, tc] = pick(TIME_PRES);
        de = [{ text: td, pos: 'adj_prep' }, { text: vf, pos: 'verb' }, { text: s.deLower, pos: 'noun' }, ...o.tiles];
        cz = czJoin([tc, czSubj, hint(v.cz[s.p]), o.cz], '.');
        wrong.push({ text: s.de === s.deLower ? cap(s.deLower) : s.de, pos: 'noun' });
      } else if (pat === 'yn') {
        de = [{ text: cap(vf), pos: 'verb' }, { text: s.deLower, pos: 'noun' }, ...o.tiles];
        cz = czJoin([hint(v.cz[s.p]), czSubj, o.cz], '?');
        verbIndex = 0;
      } else {
        const [wd, wc] = pick(W_WORDS);
        de = [{ text: wd, pos: 'adj_prep' }, { text: vf, pos: 'verb' }, { text: s.deLower, pos: 'noun' }, ...o.tiles];
        cz = czJoin([wc, czSubj, hint(v.cz[s.p]), o.cz], '?');
        wrong.push(...W_WORDS.filter((w) => w[0] !== wd).map((w) => ({ text: w[0], pos: 'adj_prep' as PartOfSpeech })));
      }
    } else if (pat === 'neg') {
      const { v, t } = verbWithObj();
      const vf = v.f[s.p];
      const czNeg = 'ne' + v.cz[s.p];
      if (rand() < 0.5) {
        const o = objectNP(t, 'kein', rand() < 0.5);
        de = [{ text: s.de, pos: 'noun' }, { text: vf, pos: 'verb' }, ...o.tiles];
        cz = czJoin([czSubj, hint(czNeg), o.cz], '.');
        wrong = [{ text: 'nicht', pos: 'adj_prep' }, ...o.wrong];
      } else {
        const o = objectNP(t, 'def', false);
        de = [{ text: s.de, pos: 'noun' }, { text: vf, pos: 'verb' }, ...o.tiles, { text: 'nicht', pos: 'adj_prep' }];
        cz = czJoin([czSubj, hint(czNeg), czTen(t.cg), o.czBare], '.');
        wrong = [{ text: G_ART.kein.acc[gIdx(t.g)], pos: 'noun' }, ...o.wrong];
      }
    } else if (pat === 'modal') {
      const { v, t } = anyVerb(true);
      const o = objFor(v, t, s.key);
      const m = pick(GEN_MODALS);
      const mf = m.de[s.p];
      wrong = [...otherForms(m.de, mf).map((x) => ({ text: x, pos: 'verb' as PartOfSpeech })), { text: v.f[s.p] === v.inf ? v.part : v.f[s.p], pos: 'verb' }, ...o.wrong];
      if (rand() < 0.5) {
        de = [{ text: s.de, pos: 'noun' }, { text: mf, pos: 'verb' }, ...o.tiles, { text: v.inf, pos: 'verb' }];
        cz = czJoin([czSubj, hint(m.cz[s.p]), v.czInf, o.cz], '.');
      } else {
        const [td, tc] = pick(TIME_FUT);
        de = [{ text: td, pos: 'adj_prep' }, { text: mf, pos: 'verb' }, { text: s.deLower, pos: 'noun' }, ...o.tiles, { text: v.inf, pos: 'verb' }];
        cz = czJoin([tc, hint(m.cz[s.p]), czSubj, v.czInf, o.cz], '.');
      }
    } else if (pat === 'perf') {
      const { v, t } = anyVerb();
      const o = objFor(v, t, s.key);
      const hf = G_HABEN[s.p];
      const past = czPastForm(v.czPast, s.cg);
      const aux = CZ_JSEM[s.p];
      wrong = [...otherForms(G_HABEN, hf).map((x) => ({ text: x, pos: 'verb' as PartOfSpeech })), { text: v.inf, pos: 'verb' }, ...o.wrong];
      if (rand() < 0.5) {
        de = [{ text: s.de, pos: 'noun' }, { text: hf, pos: 'verb' }, ...o.tiles, { text: v.part, pos: 'verb' }];
        cz = czJoin([czSubj, past, aux, s.hint, o.cz], '.');
      } else {
        const [td, tc] = pick(TIME_PAST);
        de = [{ text: td, pos: 'adj_prep' }, { text: hf, pos: 'verb' }, { text: s.deLower, pos: 'noun' }, ...o.tiles, { text: v.part, pos: 'verb' }];
        cz = czJoin([tc, aux, czSubj, past, s.hint, o.cz], '.');
      }
    } else if (pat === 'dass') {
      const main = subject();
      const sv = pick(SAY_VERBS);
      let s2 = subject();
      let tries = 0;
      while (s2.key === main.key && tries++ < 5) s2 = subject();
      const modal = (cefr === 'B2' || cefr === 'C1') ? pick(GEN_MODALS) : null;
      const { v, t } = anyVerb(Boolean(modal));
      const o = objFor(v, t, s2.key);
      const mainCz = main.hint ? `${sv.cz[main.p]} ${main.hint},` : `${sv.cz[main.p]},`;
      const sub = s2.hint ? s2.hint : '';
      if (modal) {
        const mf = modal.de[s2.p];
        de = [{ text: main.de, pos: 'noun' }, { text: sv.de[main.p] + ',', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: s2.deLower, pos: 'noun' }, ...o.tiles, { text: v.inf, pos: 'verb' }, { text: mf, pos: 'verb' }];
        cz = czJoin([main.cz, mainCz, 'že', s2.cz, modal.cz[s2.p], sub, v.czInf, o.cz], '.');
        wrong = [...otherForms(modal.de, mf).map((x) => ({ text: x, pos: 'verb' as PartOfSpeech })), { text: 'weil', pos: 'adj_prep' }, ...o.wrong];
      } else {
        const vf = v.f[s2.p];
        de = [{ text: main.de, pos: 'noun' }, { text: sv.de[main.p] + ',', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: s2.deLower, pos: 'noun' }, ...o.tiles, { text: vf, pos: 'verb' }];
        cz = czJoin([main.cz, mainCz, 'že', s2.cz, v.cz[s2.p], sub, o.cz], '.');
        wrong = [...otherForms(v.f, vf).map((x) => ({ text: x, pos: 'verb' as PartOfSpeech })), { text: 'weil', pos: 'adj_prep' }, ...o.wrong];
      }
    } else if (pat === 'weil') {
      const reasonVerbs = GEN_VERBS.filter((v) => ['buy', 'drink', 'eat', 'search', 'take', 'read', 'hear', 'order'].includes(v.cls));
      const v = pick(reasonVerbs);
      const t = pick(thingFor(v.cls));
      const o = objectNP(t, rand() < 0.5 ? 'def' : 'indef', rand() < 0.5);
      const vf = v.f[s.p];
      const drinkish = t.cls.includes('drink');
      const foodish = t.cls.includes('eat');
      const opts: string[] = [];
      if (['buy', 'search', 'take'].includes(v.cls) && !drinkish && !foodish) opts.push('need');
      if (['drink', 'order'].includes(v.cls) && drinkish) opts.push('thirst');
      if (['eat', 'order'].includes(v.cls) && foodish) opts.push('hunger');
      if (['hear', 'eat', 'drink'].includes(v.cls) || (v.cls === 'read' && ['Buch', 'Zeitschrift'].includes(t.de))) opts.push('like');
      if (!opts.length) opts.push('need');
      const r = pick(opts);
      const subjPron = s.pron === 'ich' || s.pron === 'du' || s.pron === 'wir' || s.pron === 'ihr' ? s.pron : s.pron;
      const objPron = ['ihn', 'sie', 'es'][gIdx(t.g)];
      const czObjPron = t.cg === 'f' ? 'ji' : 'ho';
      let tail: Tile[] = [];
      let czTail = '';
      if (r === 'need') {
        tail = [{ text: objPron, pos: 'noun' }, { text: GEN_VERBS.find((x) => x.inf === 'brauchen')!.f[s.p], pos: 'verb' }];
        czTail = `${czObjPron} ${GEN_VERBS.find((x) => x.inf === 'brauchen')!.cz[s.p]}`;
      } else if (r === 'like') {
        const mag = 'mag magst mag mögen mögt mögen'.split(' ')[s.p];
        tail = [{ text: objPron, pos: 'noun' }, { text: mag, pos: 'verb' }];
        czTail = `${czObjPron} ${CZ_MAM[s.p]} ${czRad(s.cg)}`;
      } else {
        tail = [{ text: r === 'thirst' ? 'Durst' : 'Hunger', pos: 'noun' }, { text: G_HABEN[s.p], pos: 'verb' }];
        czTail = `${CZ_MAM[s.p]} ${r === 'thirst' ? 'žízeň' : 'hlad'}`;
      }
      const last = o.tiles[o.tiles.length - 1];
      const mainTiles = [...o.tiles.slice(0, -1), { ...last, text: last.text + ',' }];
      de = [{ text: s.de, pos: 'noun' }, { text: vf, pos: 'verb' }, ...mainTiles, { text: 'weil', pos: 'adj_prep' }, { text: subjPron, pos: 'noun' }, ...tail];
      cz = czJoin([czSubj, hint(v.cz[s.p]), o.cz + ',', 'protože', czTail], '.');
      const wrongPron = ['ihn', 'sie', 'es', 'ihm'].filter((x) => x !== objPron).map((x) => ({ text: x, pos: 'noun' as PartOfSpeech }));
      wrong = [{ text: 'dass', pos: 'adj_prep' }, ...wrongPron, ...otherForms(v.f, vf).map((x) => ({ text: x, pos: 'verb' as PartOfSpeech }))];
      if (r === 'need' || r === 'like') wrong = wrongPron.concat(wrong.filter((w) => !wrongPron.includes(w)));
    } else if (pat === 'dat') {
      const v = pick(GEN_DAT_VERBS);
      const t = pick(thingFor(v.cls));
      const pe = pick(GEN_PEOPLE.filter((p) => p.de !== s.key));
      const o = objectNP(t, rand() < 0.5 ? 'def' : 'indef', rand() < 0.5);
      const vf = v.f[s.p];
      const datNP = personNP(pe, 'dat');
      wrong = [{ text: personNP(pe, 'acc'), pos: 'noun' }, { text: personNP(pe, 'nom'), pos: 'noun' }, ...otherForms(v.f, vf).map((x) => ({ text: x, pos: 'verb' as PartOfSpeech })), ...o.wrong];
      if (rand() < 0.5) wrong = [wrong[0], ...o.wrong, ...wrong.slice(1)];
      if (cefr === 'B2' || cefr === 'C1' || rand() < 0.3) {
        const hf = G_HABEN[s.p];
        de = [{ text: s.de, pos: 'noun' }, { text: hf, pos: 'verb' }, { text: datNP, pos: 'noun' }, ...o.tiles, { text: v.part, pos: 'verb' }];
        cz = czJoin([czSubj, czPastForm(v.czPast, s.cg), CZ_JSEM[s.p], s.hint, pe.czDat, o.cz], '.');
      } else {
        de = [{ text: s.de, pos: 'noun' }, { text: vf, pos: 'verb' }, { text: datNP, pos: 'noun' }, ...o.tiles];
        cz = czJoin([czSubj, hint(v.cz[s.p]), pe.czDat, o.cz], '.');
      }
    } else if (pat === 'passiv') {
      const vs = GEN_VERBS.filter((v) => ['buy', 'sell', 'order', 'cook', 'open', 'read', 'write', 'search'].includes(v.cls));
      const v = pick(vs);
      const t = pick(thingFor(v.cls));
      const withAdj = rand() < 0.5;
      const adjKey = withAdj ? pick(t.adj) : null;
      const gi = gIdx(t.g);
      const subjDe = `${cap(G_ART.def.nom[gi])} ${adjKey ? GEN_ADJ[adjKey][0] + 'e ' : ''}${t.de}`;
      const subjCz = `${adjKey ? czAdj(GEN_ADJ[adjKey][1], t.cg, 'nom') + ' ' : ''}${t.cz}`;
      const [td, tc] = pick(TIME_PRES.filter((x) => x[0] !== 'Oft'));
      if (rand() < 0.5) {
        de = [{ text: subjDe, pos: 'noun' }, { text: 'wird', pos: 'verb' }, { text: td.charAt(0).toLowerCase() + td.slice(1), pos: 'adj_prep' }, { text: v.part, pos: 'verb' }];
        cz = czJoin([subjCz, 'se', tc, v.cz[2]], '.');
        wrong = [{ text: 'werden', pos: 'verb' }, { text: 'hat', pos: 'verb' }, { text: v.inf, pos: 'verb' }];
      } else {
        de = [{ text: subjDe, pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: td.charAt(0).toLowerCase() + td.slice(1), pos: 'adj_prep' }, { text: v.part, pos: 'verb' }, { text: 'werden', pos: 'verb' }];
        cz = czJoin([subjCz, 'se', 'musí', tc, v.czInf], '.');
        wrong = [{ text: 'wird', pos: 'verb' }, { text: 'worden', pos: 'verb' }, { text: v.inf, pos: 'verb' }];
      }
    } else if (pat === 'konj') {
      const { v, t } = anyVerb(true);
      const o = objFor(v, t, s.key);
      const past = czPastForm(v.czPast, s.cg);
      if (rand() < 0.5) {
        const wf = G_WUERDE[s.p];
        de = [{ text: s.de, pos: 'noun' }, { text: wf, pos: 'verb' }, ...o.tiles, { text: v.inf, pos: 'verb' }];
        cz = czJoin(s.cz ? [s.cz, CZ_BYCH[s.p], past, o.cz] : [past, CZ_BYCH[s.p], s.hint, o.cz], '.');
        wrong = [...otherForms(G_WUERDE, wf).map((x) => ({ text: x, pos: 'verb' as PartOfSpeech })), { text: v.part, pos: 'verb' }, ...o.wrong];
      } else {
        const money = v.cls === 'buy';
        const hf = G_HAETTE[s.p];
        const wf = G_WUERDE[s.p];
        const czMel = czPastForm('měl', s.cg);
        de = [{ text: 'Wenn', pos: 'adj_prep' }, { text: s.deLower, pos: 'noun' }, { text: money ? 'Geld' : 'Zeit', pos: 'noun' }, { text: hf + ',', pos: 'verb' }, { text: wf, pos: 'verb' }, { text: s.pron, pos: 'noun' }, ...o.tiles, { text: v.inf, pos: 'verb' }];
        verbIndex = 4;
        cz = czJoin([CZ_KDYBY[s.p], s.cz, s.hint, czMel, money ? 'peníze,' : 'čas,', past, CZ_BYCH[s.p], o.cz], '.');
        wrong = ([{ text: 'hätte', pos: 'verb' }, { text: 'hat', pos: 'verb' }, ...otherForms(G_WUERDE, wf).map((x) => ({ text: x, pos: 'verb' }))] as Tile[]).concat(o.wrong).filter((w) => w.text !== hf);
      }
    }

    const correct = new Set(de.map((d) => d.text));
    const wrongUniq: Tile[] = [];
    wrong.forEach((w) => {
      if (!correct.has(w.text) && !wrongUniq.some((x) => x.text === w.text)) wrongUniq.push(w);
    });
    // 2 chytáky: první z nejbližších (sloveso / člen), druhý náhodně ze zbytku
    const distractors = wrongUniq.length <= 2 ? wrongUniq : [wrongUniq[0], wrongUniq[1 + Math.floor(rand() * (wrongUniq.length - 1))]];
    const key = de.map((d) => d.text).join(' ');
    if (seen.has(key) || seen.has(cz)) continue;
    seen.add(key);
    seen.add(cz);
    const info = PATTERN_INFO[pat];
    out.push({ cz, de, distractors, articleNote: note, formula: info.formula, formulaLabel: info.label, rule: info.rule, verbIndex });
  }
  return out;
}

// Nekonečné úrovně: věty se generují postupně pro celou sekci, takže se v ní neopakují
const GEN_SECTION_CACHE: Record<string, { seen: Set<string>; levels: GenSpec[][] }> = {};
function getGeneratedLevelSpecs(sectionId: string, cefr: CefrLevel, n: number): GenSpec[] {
  const c = GEN_SECTION_CACHE[sectionId] || (GEN_SECTION_CACHE[sectionId] = { seen: new Set(), levels: [] });
  while (c.levels.length < n) {
    const idx = c.levels.length + 1;
    c.levels.push(generateSentenceSpecs(cefr, `${sectionId}-${idx}`, 10, c.seen));
  }
  return c.levels[n - 1];
}

// ============================================================================
// NEKONEČNÉ ÚROVNĚ – sestavení lekce z generátoru vět
// ============================================================================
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

const B1X_INFO_PERF = { label: '[1. Podmět/Čas] + [2. haben / sein] + [3. Střed] + [4. Příčestí na konci]', rule: 'Perfektum: tvar „haben“ nebo „sein“ stojí na 2. místě, příčestí minulé (gekauft, gefahren…) až na konci věty.', formula: [{ slot: '1. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' as PartOfSpeech }, { slot: '2. haben / sein', guidingQuestion: 'Pomocné sloveso', pos: 'verb' as PartOfSpeech }, { slot: '3. Střed věty', guidingQuestion: 'Kdy, kde, co?', pos: 'any' as const }, { slot: '4. Příčestí', guidingQuestion: 'Co udělal?', pos: 'verb' as PartOfSpeech }] };
const B1X_INFO_PL = { label: '[1. Podmět v množném č.] + [2. Modální sloveso (plurál)] + [3. Střed] + [4. Infinitiv]', rule: 'Množné číslo: k podmětu v plurálu patří tvar slovesa v plurálu (müssen, können…). Infinitiv zůstává na konci.', formula: [{ slot: '1. Podmět (plurál)', guidingQuestion: 'Kdo?', pos: 'noun' as PartOfSpeech }, { slot: '2. Modální sloveso', guidingQuestion: 'Musí / mohou / chtějí?', pos: 'verb' as PartOfSpeech }, { slot: '3. Střed věty', guidingQuestion: 'Co / kde?', pos: 'any' as const }, { slot: '4. Infinitiv', guidingQuestion: 'Co udělat?', pos: 'verb' as PartOfSpeech }] };

const A2X_INFO_PERF = { label: '[1. Kdy?] + [2. haben / sein] + [3. Podmět] + [4. Co / kam?] + [5. Příčestí]', rule: 'Perfektum s inverzí: čas na začátku, haben/sein na 2. místě, podmět za ním a příčestí (gegessen, gefahren) na konci.', formula: [{ slot: '1. Kdy?', guidingQuestion: 'Kdy?', pos: 'adj_prep' as PartOfSpeech }, { slot: '2. haben / sein', guidingQuestion: 'Pomocné sloveso', pos: 'verb' as PartOfSpeech }, { slot: '3. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' as PartOfSpeech }, { slot: '4. Co / kam?', guidingQuestion: 'Co, kam?', pos: 'any' as const }, { slot: '5. Příčestí', guidingQuestion: 'Co udělal?', pos: 'verb' as PartOfSpeech }] };
const B2X_INFO_PASSIV = { label: '[1. Kdy / kde?] + [2. werden] + [3. Co?] + [4. Příčestí]', rule: 'Trpný rod: tvar werden (wird / werden) na 2. místě, příčestí minulé na konci. Kdo děj dělá, není důležité.', formula: [{ slot: '1. Kdy / kde?', guidingQuestion: 'Kdy, kde?', pos: 'adj_prep' as PartOfSpeech }, { slot: '2. werden', guidingQuestion: 'wird / werden', pos: 'verb' as PartOfSpeech }, { slot: '3. Co se děje?', guidingQuestion: 'Co?', pos: 'any' as const }, { slot: '4. Příčestí', guidingQuestion: 'Co se s tím dělá?', pos: 'verb' as PartOfSpeech }] };
const B2X_INFO_KONJ = { label: '[1. Úvod] + [2. würde / könnte / sollte / hätte / wäre] + [3. Podmět] + [4. Střed] + [5. Infinitiv / příčestí]', rule: 'Podmiňovací způsob (Konjunktiv II): würde, könnte, sollte, hätte nebo wäre na 2. místě, podmět za ním, infinitiv (nebo příčestí) na konci.', formula: [{ slot: '1. Úvod', guidingQuestion: 'Za jakých okolností?', pos: 'adj_prep' as PartOfSpeech }, { slot: '2. Konjunktiv II', guidingQuestion: 'würde / könnte / …', pos: 'verb' as PartOfSpeech }, { slot: '3. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' as PartOfSpeech }, { slot: '4. Střed věty', guidingQuestion: 'Co?', pos: 'any' as const }, { slot: '5. Konec', guidingQuestion: 'Co udělat?', pos: 'verb' as PartOfSpeech }] };
const B2X_INFO_REL = { label: '[Hlavní věta,] + [der / die / das …] + [střed] + [sloveso na konci]', rule: 'Vztažná věta: vztažné zájmeno (der, die, das, den, dem…) má rod podle podstatného jména a pád podle své role ve vedlejší větě. Časované sloveso jde na konec.', formula: [{ slot: '1. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' as PartOfSpeech }, { slot: '2. Sloveso', guidingQuestion: 'Co dělá?', pos: 'verb' as PartOfSpeech }, { slot: '3. Podstatné jméno,', guidingQuestion: 'Koho, co?', pos: 'noun' as PartOfSpeech }, { slot: '4. Vztažné zájmeno', guidingQuestion: 'který / která / které', pos: 'any' as const }, { slot: '5. Střed', guidingQuestion: 'Co, kde?', pos: 'any' as const }, { slot: '6. Sloveso na konci', guidingQuestion: 'Co dělá?', pos: 'verb' as PartOfSpeech }] };
const B2X_INFO_UM = { label: '[Hlavní věta,] + [um] + [doplnění] + [zu + infinitiv]', rule: 'um … zu (abych / aby): účel. Za um nestojí podmět, na konci je zu + infinitiv (u odlučitelných sloves uprostřed: hereinzulassen).', formula: [{ slot: '1. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' as PartOfSpeech }, { slot: '2. Sloveso', guidingQuestion: 'Co dělá?', pos: 'verb' as PartOfSpeech }, { slot: '3. Střed,', guidingQuestion: 'Co?', pos: 'any' as const }, { slot: '4. um', guidingQuestion: 'aby', pos: 'any' as const }, { slot: '5. Doplnění', guidingQuestion: 'Co?', pos: 'any' as const }, { slot: '6. zu + infinitiv', guidingQuestion: 'Co udělat?', pos: 'verb' as PartOfSpeech }] };
const B2X_INFO_OBWOHL = { label: '[Hlavní věta,] + [obwohl] + [podmět] + [střed] + [sloveso na konci]', rule: 'obwohl (přestože) uvozuje vedlejší větu – časované sloveso jde na konec. Pozor: trotzdem (přesto) je příslovce a sloveso jde hned za ně.', formula: [{ slot: '1. Hlavní věta', guidingQuestion: 'Kdo?', pos: 'noun' as PartOfSpeech }, { slot: '2. Sloveso', guidingQuestion: 'Co dělá?', pos: 'verb' as PartOfSpeech }, { slot: '3. Zbytek,', guidingQuestion: 'Co?', pos: 'any' as const }, { slot: '4. obwohl', guidingQuestion: 'přestože', pos: 'any' as const }, { slot: '5. Podmět + střed', guidingQuestion: 'Kdo, co?', pos: 'any' as const }, { slot: '6. Sloveso na konci', guidingQuestion: 'Co?', pos: 'verb' as PartOfSpeech }] };

const C1X_INFO_KONJV = { label: '[1. Úvod / Podmět] + [2. hätte / wäre] + [3. Podmět] + [4. Střed] + [5. Příčestí (nebo infinitiv + modální sloveso)]', rule: 'Minulý podmiňovací způsob: hätte nebo wäre stojí na 2. místě, příčestí minulé na konci (hätte gemacht, wäre geblieben). Se způsobovým slovesem jsou na konci dva infinitivy: hätte machen sollen.', formula: [{ slot: '1. Úvod / Podmět', guidingQuestion: 'Za jakých okolností? / Kdo?', pos: 'any' as const }, { slot: '2. hätte / wäre', guidingQuestion: 'by (minulost)', pos: 'verb' as PartOfSpeech }, { slot: '3. Podmět / Střed', guidingQuestion: 'Kdo, co?', pos: 'any' as const }, { slot: '4. Konec', guidingQuestion: 'Co by se bylo stalo?', pos: 'verb' as PartOfSpeech }] };
const C1X_INFO_MPASSIV = { label: '[1. Podmět (věc)] + [2. muss / kann / sollte] + [3. Střed] + [4. Příčestí + werden]', rule: 'Trpný rod se způsobovým slovesem: způsobové sloveso na 2. místě, na konci příčestí minulé a infinitiv werden (muss eingereicht werden).', formula: [{ slot: '1. Co?', guidingQuestion: 'Co se má stát?', pos: 'any' as const }, { slot: '2. Způsobové sloveso', guidingQuestion: 'muss / kann / sollte', pos: 'verb' as PartOfSpeech }, { slot: '3. Střed', guidingQuestion: 'Kdy, jak, kým?', pos: 'any' as const }, { slot: '4. Příčestí + werden', guidingQuestion: 'Co se s tím má dělat?', pos: 'verb' as PartOfSpeech }] };
const C1X_INFO_JE = { label: '[Je + 2. stupeň] + [podmět] + [sloveso na konci,] + [desto + 2. stupeň] + [sloveso] + [podmět]', rule: 'je … desto (čím … tím): v první části (s je) jde časované sloveso na konec, za desto + 2. stupeň následuje hned sloveso a až pak podmět.', formula: [{ slot: '1. Je + 2. stupeň', guidingQuestion: 'Čím …?', pos: 'adj_prep' as PartOfSpeech }, { slot: '2. Podmět', guidingQuestion: 'Kdo?', pos: 'noun' as PartOfSpeech }, { slot: '3. Sloveso na konci,', guidingQuestion: 'Co dělá?', pos: 'verb' as PartOfSpeech }, { slot: '4. desto + 2. stupeň', guidingQuestion: 'tím …', pos: 'adj_prep' as PartOfSpeech }, { slot: '5. Sloveso', guidingQuestion: 'Co se děje?', pos: 'verb' as PartOfSpeech }, { slot: '6. Podmět', guidingQuestion: 'Kdo / co?', pos: 'noun' as PartOfSpeech }] };
const C1X_INFO_NOMINAL = { label: '[1. Předložka + 2. pád] + [2. wurde / wurden] + [3. Podmět] + [4. Příčestí]', rule: 'Odborný a úřední styl: na začátku předložka s 2. pádem (aufgrund, anhand, infolge, ungeachtet, seitens, zwecks, mangels). Následuje trpný rod v minulém čase: wurde / wurden na 2. místě, příčestí na konci.', formula: [{ slot: '1. Předložka + 2. pád', guidingQuestion: 'Proč, na základě čeho?', pos: 'adj_prep' as PartOfSpeech }, { slot: '2. wurde / wurden', guidingQuestion: 'Pomocné sloveso', pos: 'verb' as PartOfSpeech }, { slot: '3. Podmět', guidingQuestion: 'Co?', pos: 'noun' as PartOfSpeech }, { slot: '4. Příčestí', guidingQuestion: 'Co se s tím stalo?', pos: 'verb' as PartOfSpeech }] };
const C1X_INFO_VERMUT = { label: '[1. Podmět / Úvod] + [2. dürfte / müsste / könnte / wird] + [3. Střed] + [4. Příčestí + haben / sein]', rule: 'Domněnka o minulosti: dürfte (nejspíš), müsste (mělo by), könnte (možná) nebo muss (určitě) na 2. místě, na konci příčestí a haben nebo sein. S wird (+ wohl) vyjadřuješ domněnku o přítomnosti nebo budoucnosti.', formula: [{ slot: '1. Podmět / Úvod', guidingQuestion: 'Kdo, co?', pos: 'any' as const }, { slot: '2. Sloveso domněnky', guidingQuestion: 'dürfte / müsste / könnte', pos: 'verb' as PartOfSpeech }, { slot: '3. Střed', guidingQuestion: 'Co, kde?', pos: 'any' as const }, { slot: '4. Konec', guidingQuestion: 'Co se asi stalo?', pos: 'verb' as PartOfSpeech }] };

const LESSONS_DATA: LessonNode[] = [
  // ==========================================================================
  // SEKCE 1 (A1) – 5 ÚROVNÍ × 10 VĚT
  // ==========================================================================
  {
    id: 'l1',
    sectionId: 'sec-1',
    level: 'A1',
    title: '1. První věty a kavárna',
    subtitle: 'Podmět + Sloveso + Předmět (V2 základ)',
    xpReward: 20,
    wordsCount: 20,
    vocabRankRange: [1, 50],
    exercises: buildExercisesForLevel('l1', 'A1', [
      {
        cz: 'Piju (já) teplou kávu.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'trinke', pos: 'verb' }, { text: 'warmen', pos: 'adj_prep' }, { text: 'Kaffee', pos: 'noun' }],
        distractors: [{ text: 'kaltes', pos: 'adj_prep' }, { text: 'spiele', pos: 'verb' }],
        articleNote: { article: 'der', noun: 'der Kaffee', cz: 'káva (mužský rod)' }
      },
      {
        cz: 'Žena kupuje čerstvý chléb.',
        de: [{ text: 'Die Frau', pos: 'noun' }, { text: 'kauft', pos: 'verb' }, { text: 'frisches', pos: 'adj_prep' }, { text: 'Brot', pos: 'noun' }],
        distractors: [{ text: 'Der Mann', pos: 'noun' }, { text: 'trinkt', pos: 'verb' }],
        articleNote: { article: 'das', noun: 'das Brot', cz: 'chléb (střední rod)' }
      },
      {
        cz: 'Mluvíme (my) velmi dobře německy.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'sprechen', pos: 'verb' }, { text: 'sehr gut', pos: 'adj_prep' }, { text: 'Deutsch', pos: 'noun' }],
        distractors: [{ text: 'lernen', pos: 'verb' }, { text: 'schnell', pos: 'adj_prep' }]
      },
      {
        cz: 'Muž pije studenou vodu.',
        de: [{ text: 'Der Mann', pos: 'noun' }, { text: 'trinkt', pos: 'verb' }, { text: 'kaltes', pos: 'adj_prep' }, { text: 'Wasser', pos: 'noun' }],
        distractors: [{ text: 'warme', pos: 'adj_prep' }, { text: 'kauft', pos: 'verb' }],
        articleNote: { article: 'das', noun: 'das Wasser', cz: 'voda (střední rod)' }
      },
      {
        cz: 'Učím se (já) nová slovíčka.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'lerne', pos: 'verb' }, { text: 'neue', pos: 'adj_prep' }, { text: 'Wörter', pos: 'noun' }],
        distractors: [{ text: 'alte', pos: 'adj_prep' }, { text: 'schreibe', pos: 'verb' }]
      },
      {
        cz: 'Piješ (ty) zelený čaj.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'trinkst', pos: 'verb' }, { text: 'grünen', pos: 'adj_prep' }, { text: 'Tee', pos: 'noun' }],
        distractors: [{ text: 'Kaffee', pos: 'noun' }, { text: 'kochst', pos: 'verb' }],
        articleNote: { article: 'der', noun: 'der Tee', cz: 'čaj (mužský rod)' }
      },
      {
        cz: 'Dítě jí sladké jablko.',
        de: [{ text: 'Das Kind', pos: 'noun' }, { text: 'isst', pos: 'verb' }, { text: 'einen süßen', pos: 'adj_prep' }, { text: 'Apfel', pos: 'noun' }],
        distractors: [{ text: 'trinkt', pos: 'verb' }, { text: 'Suppe', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Kind', cz: 'dítě (střední rod)' }
      },
      {
        cz: 'Objednáváme (my) teplou polévku.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'bestellen', pos: 'verb' }, { text: 'eine warme', pos: 'adj_prep' }, { text: 'Suppe', pos: 'noun' }],
        distractors: [{ text: 'bezahlen', pos: 'verb' }, { text: 'kalten', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Suppe', cz: 'polévka (ženský rod)' }
      },
      {
        cz: 'Platí (ona) celý účet.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'bezahlt', pos: 'verb' }, { text: 'die ganze', pos: 'adj_prep' }, { text: 'Rechnung', pos: 'noun' }],
        distractors: [{ text: 'sucht', pos: 'verb' }, { text: 'kleine', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Rechnung', cz: 'účet (ženský rod)' }
      },
      {
        cz: 'Číšník nese čerstvou kávu.',
        de: [{ text: 'Der Kellner', pos: 'noun' }, { text: 'bringt', pos: 'verb' }, { text: 'frischen', pos: 'adj_prep' }, { text: 'Kaffee', pos: 'noun' }],
        distractors: [{ text: 'nimmt', pos: 'verb' }, { text: 'Milch', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Kellner', cz: 'číšník (mužský rod)' }
      }
    ])
  },
  {
    id: 'l2',
    sectionId: 'sec-1',
    level: 'A1',
    title: '2. Rodina a bydlení',
    subtitle: 'Každodenní život, domov a blízcí',
    xpReward: 25,
    wordsCount: 20,
    vocabRankRange: [51, 100],
    exercises: buildExercisesForLevel('l2', 'A1', [
      {
        cz: 'Můj bratr pracuje ve velkém městě.',
        de: [{ text: 'Mein Bruder', pos: 'noun' }, { text: 'arbeitet', pos: 'verb' }, { text: 'in einer großen', pos: 'adj_prep' }, { text: 'Stadt', pos: 'noun' }],
        distractors: [{ text: 'wohnt', pos: 'verb' }, { text: 'kleinen', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Stadt', cz: 'město (ženský rod)' }
      },
      {
        cz: 'Hledá (on) nový byt.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'sucht', pos: 'verb' }, { text: 'eine neue', pos: 'adj_prep' }, { text: 'Wohnung', pos: 'noun' }],
        distractors: [{ text: 'Haus', pos: 'noun' }, { text: 'braucht', pos: 'verb' }],
        articleNote: { article: 'die', noun: 'die Wohnung', cz: 'byt (ženský rod)' }
      },
      {
        cz: 'Moje sestra studuje ve Vídni.',
        de: [{ text: 'Meine Schwester', pos: 'noun' }, { text: 'studiert', pos: 'verb' }, { text: 'in', pos: 'adj_prep' }, { text: 'Wien', pos: 'noun' }],
        distractors: [{ text: 'arbeitet', pos: 'verb' }, { text: 'Berlin', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Schwester', cz: 'sestra (ženský rod)' }
      },
      {
        cz: 'Bydlíme (my) v klidné ulici.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'wohnen', pos: 'verb' }, { text: 'in einer ruhigen', pos: 'adj_prep' }, { text: 'Straße', pos: 'noun' }],
        distractors: [{ text: 'lauten', pos: 'adj_prep' }, { text: 'gehen', pos: 'verb' }],
        articleNote: { article: 'die', noun: 'die Straße', cz: 'ulice (ženský rod)' }
      },
      {
        cz: 'Dům má velkou zahradu.',
        de: [{ text: 'Das Haus', pos: 'noun' }, { text: 'hat', pos: 'verb' }, { text: 'einen großen', pos: 'adj_prep' }, { text: 'Garten', pos: 'noun' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'Balkon', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Haus', cz: 'dům (střední rod)' }
      },
      {
        cz: 'Rodiče kupují nové auto.',
        de: [{ text: 'Die Eltern', pos: 'noun' }, { text: 'kaufen', pos: 'verb' }, { text: 'ein neues', pos: 'adj_prep' }, { text: 'Auto', pos: 'noun' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'Fahrrad', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Auto', cz: 'auto (střední rod)' }
      },
      {
        cz: 'Matka vaří chutnou večeři.',
        de: [{ text: 'Die Mutter', pos: 'noun' }, { text: 'kocht', pos: 'verb' }, { text: 'ein leckeres', pos: 'adj_prep' }, { text: 'Abendessen', pos: 'noun' }],
        distractors: [{ text: 'fragt', pos: 'verb' }, { text: 'Frühstück', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Mutter', cz: 'matka (ženský rod)' }
      },
      {
        cz: 'Otec čte aktuální noviny.',
        de: [{ text: 'Der Vater', pos: 'noun' }, { text: 'liest', pos: 'verb' }, { text: 'die aktuelle', pos: 'adj_prep' }, { text: 'Zeitung', pos: 'noun' }],
        distractors: [{ text: 'schreibt', pos: 'verb' }, { text: 'Buch', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Vater', cz: 'otec (mužský rod)' }
      },
      {
        cz: 'Pokoj má dvě velká okna.',
        de: [{ text: 'Das Zimmer', pos: 'noun' }, { text: 'hat', pos: 'verb' }, { text: 'zwei große', pos: 'adj_prep' }, { text: 'Fenster', pos: 'noun' }],
        distractors: [{ text: 'Türen', pos: 'noun' }, { text: 'öffnet', pos: 'verb' }],
        articleNote: { article: 'das', noun: 'das Zimmer', cz: 'pokoj (střední rod)' }
      },
      {
        cz: 'Otevírám (já) přední dveře.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'öffne', pos: 'verb' }, { text: 'die vordere', pos: 'adj_prep' }, { text: 'Tür', pos: 'noun' }],
        distractors: [{ text: 'schließe', pos: 'verb' }, { text: 'Fenster', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Tür', cz: 'dveře (ženský rod)' }
      }
    ])
  },
  {
    id: 'l3',
    sectionId: 'sec-1',
    level: 'A1',
    title: '3. Nákupy a obchod',
    subtitle: 'Potraviny, ceny a placení v obchodě',
    xpReward: 25,
    wordsCount: 20,
    vocabRankRange: [101, 150],
    exercises: buildExercisesForLevel('l3', 'A1', [
      {
        cz: 'Kupujeme (my) čerstvé ovoce.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'kaufen', pos: 'verb' }, { text: 'frisches', pos: 'adj_prep' }, { text: 'Obst', pos: 'noun' }],
        distractors: [{ text: 'Gemüse', pos: 'noun' }, { text: 'essen', pos: 'verb' }],
        articleNote: { article: 'das', noun: 'das Obst', cz: 'ovoce (střední rod)' }
      },
      {
        cz: 'Ta bunda stojí padesát eur.',
        de: [{ text: 'Die Jacke', pos: 'noun' }, { text: 'kostet', pos: 'verb' }, { text: 'fünfzig', pos: 'adj_prep' }, { text: 'Euro', pos: 'noun' }],
        distractors: [{ text: 'bezahlt', pos: 'verb' }, { text: 'zwanzig', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Jacke', cz: 'bunda (ženský rod)' }
      },
      {
        cz: 'Potřebuji (já) novou tašku.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'brauche', pos: 'verb' }, { text: 'eine neue', pos: 'adj_prep' }, { text: 'Tasche', pos: 'noun' }],
        distractors: [{ text: 'suche', pos: 'verb' }, { text: 'alte', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Tasche', cz: 'taška (ženský rod)' }
      },
      {
        cz: 'Supermarket otevírá velmi brzy.',
        de: [{ text: 'Der Supermarkt', pos: 'noun' }, { text: 'öffnet', pos: 'verb' }, { text: 'sehr', pos: 'adj_prep' }, { text: 'früh', pos: 'adj_prep' }],
        distractors: [{ text: 'schließt', pos: 'verb' }, { text: 'spät', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Supermarkt', cz: 'supermarket (mužský rod)' }
      },
      {
        cz: 'Prodavačka pomáhá starému pánovi.',
        de: [{ text: 'Die Verkäuferin', pos: 'noun' }, { text: 'hilft', pos: 'verb' }, { text: 'dem alten', pos: 'adj_prep' }, { text: 'Herrn', pos: 'noun' }],
        distractors: [{ text: 'fragt', pos: 'verb' }, { text: 'jungen', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Verkäuferin', cz: 'prodavačka (ženský rod)' }
      },
      {
        cz: 'Platíš (ty) dnes kartou.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'bezahlst', pos: 'verb' }, { text: 'heute', pos: 'adj_prep' }, { text: 'mit der Karte', pos: 'adj_prep' }],
        distractors: [{ text: 'kaufst', pos: 'verb' }, { text: 'Bargeld', pos: 'noun' }]
      },
      {
        cz: 'Zákazník hledá levné mléko.',
        de: [{ text: 'Der Kunde', pos: 'noun' }, { text: 'sucht', pos: 'verb' }, { text: 'günstige', pos: 'adj_prep' }, { text: 'Milch', pos: 'noun' }],
        distractors: [{ text: 'trinkt', pos: 'verb' }, { text: 'teure', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Milch', cz: 'mléko (ženský rod)' }
      },
      {
        cz: 'Beru si (já) tento bílý sýr.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'nehme', pos: 'verb' }, { text: 'diesen weißen', pos: 'adj_prep' }, { text: 'Käse', pos: 'noun' }],
        distractors: [{ text: 'gebe', pos: 'verb' }, { text: 'Brot', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Käse', cz: 'sýr (mužský rod)' }
      },
      {
        cz: 'Obchod má dnes slevu.',
        de: [{ text: 'Das Geschäft', pos: 'noun' }, { text: 'hat', pos: 'verb' }, { text: 'heute', pos: 'adj_prep' }, { text: 'einen Rabatt', pos: 'noun' }],
        distractors: [{ text: 'macht', pos: 'verb' }, { text: 'Preis', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Geschäft', cz: 'obchod (střední rod)' }
      },
      {
        cz: 'Cena je opravdu velmi nízká.',
        de: [{ text: 'Der Preis', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'wirklich sehr', pos: 'adj_prep' }, { text: 'niedrig', pos: 'adj_prep' }],
        distractors: [{ text: 'hoch', pos: 'adj_prep' }, { text: 'kostet', pos: 'verb' }],
        articleNote: { article: 'der', noun: 'der Preis', cz: 'cena (mužský rod)' }
      }
    ])
  },
  {
    id: 'l4',
    sectionId: 'sec-1',
    level: 'A1',
    title: '4. Práce, škola a studium',
    subtitle: 'Kancelář, učení a komunikace',
    xpReward: 25,
    wordsCount: 20,
    vocabRankRange: [151, 200],
    exercises: buildExercisesForLevel('l4', 'A1', [
      {
        cz: 'Kolega píše důležitý e-mail.',
        de: [{ text: 'Der Kollege', pos: 'noun' }, { text: 'schreibt', pos: 'verb' }, { text: 'eine wichtige', pos: 'adj_prep' }, { text: 'E-Mail', pos: 'noun' }],
        distractors: [{ text: 'liest', pos: 'verb' }, { text: 'kurze', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Kollege', cz: 'kolega (mužský rod)' }
      },
      {
        cz: 'Učitel vysvětluje novou gramatiku.',
        de: [{ text: 'Der Lehrer', pos: 'noun' }, { text: 'erklärt', pos: 'verb' }, { text: 'die neue', pos: 'adj_prep' }, { text: 'Grammatik', pos: 'noun' }],
        distractors: [{ text: 'fragt', pos: 'verb' }, { text: 'Aufgabe', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Lehrer', cz: 'učitel (mužský rod)' }
      },
      {
        cz: 'Rozumím (já) každé německé větě.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'verstehe', pos: 'verb' }, { text: 'jeden deutschen', pos: 'adj_prep' }, { text: 'Satz', pos: 'noun' }],
        distractors: [{ text: 'spreche', pos: 'verb' }, { text: 'Wort', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Satz', cz: 'věta (mužský rod)' }
      },
      {
        cz: 'Studentka čte zajímavou knihu.',
        de: [{ text: 'Die Studentin', pos: 'noun' }, { text: 'liest', pos: 'verb' }, { text: 'ein interessantes', pos: 'adj_prep' }, { text: 'Buch', pos: 'noun' }],
        distractors: [{ text: 'kauft', pos: 'verb' }, { text: 'Heft', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Buch', cz: 'kniha (střední rod)' }
      },
      {
        cz: 'Máme (my) dnes krátkou poradu.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'haben', pos: 'verb' }, { text: 'heute', pos: 'adj_prep' }, { text: 'eine kurze Besprechung', pos: 'noun' }],
        distractors: [{ text: 'machen', pos: 'verb' }, { text: 'Pause', pos: 'noun' }]
      },
      {
        cz: 'Šéf hledá zkušeného pracovníka.',
        de: [{ text: 'Der Chef', pos: 'noun' }, { text: 'sucht', pos: 'verb' }, { text: 'einen erfahrenen', pos: 'adj_prep' }, { text: 'Mitarbeiter', pos: 'noun' }],
        distractors: [{ text: 'findet', pos: 'verb' }, { text: 'Kunden', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Chef', cz: 'šéf (mužský rod)' }
      },
      {
        cz: 'Odpovídáš (ty) na těžkou otázku.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'antwortest', pos: 'verb' }, { text: 'auf eine schwierige', pos: 'adj_prep' }, { text: 'Frage', pos: 'noun' }],
        distractors: [{ text: 'fragst', pos: 'verb' }, { text: 'leichte', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Frage', cz: 'otázka (ženský rod)' }
      },
      {
        cz: 'Kancelář je moderní a světlá.',
        de: [{ text: 'Das Büro', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'modern und', pos: 'adj_prep' }, { text: 'hell', pos: 'adj_prep' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'dunkel', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Büro', cz: 'kancelář (střední rod)' }
      },
      {
        cz: 'Firma vyrábí rychlé počítače.',
        de: [{ text: 'Die Firma', pos: 'noun' }, { text: 'produziert', pos: 'verb' }, { text: 'schnelle', pos: 'adj_prep' }, { text: 'Computer', pos: 'noun' }],
        distractors: [{ text: 'verkauft', pos: 'verb' }, { text: 'Autos', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Firma', cz: 'firma (ženský rod)' }
      },
      {
        cz: 'Zkouška začíná přesně v devět.',
        de: [{ text: 'Die Prüfung', pos: 'noun' }, { text: 'beginnt', pos: 'verb' }, { text: 'pünktlich', pos: 'adj_prep' }, { text: 'um neun Uhr', pos: 'adj_prep' }],
        distractors: [{ text: 'endet', pos: 'verb' }, { text: 'später', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Prüfung', cz: 'zkouška (ženský rod)' }
      }
    ])
  },
  {
    id: 'l5',
    sectionId: 'sec-1',
    level: 'A1',
    title: '5. Volný čas, koníčky a počasí',
    subtitle: 'Sport, hudba, přátelé a příroda',
    xpReward: 30,
    wordsCount: 20,
    vocabRankRange: [201, 250],
    exercises: buildExercisesForLevel('l5', 'A1', [
      {
        cz: 'Můj kamarád hraje výborně fotbal.',
        de: [{ text: 'Mein Freund', pos: 'noun' }, { text: 'spielt', pos: 'verb' }, { text: 'sehr gut', pos: 'adj_prep' }, { text: 'Fußball', pos: 'noun' }],
        distractors: [{ text: 'lernt', pos: 'verb' }, { text: 'Tennis', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Freund', cz: 'kamarád (mužský rod)' }
      },
      {
        cz: 'Poslouchám (já) klidnou hudbu.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'höre', pos: 'verb' }, { text: 'ruhige', pos: 'adj_prep' }, { text: 'Musik', pos: 'noun' }],
        distractors: [{ text: 'sehe', pos: 'verb' }, { text: 'laute', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Musik', cz: 'hudba (ženský rod)' }
      },
      {
        cz: 'Slunce svítí celý den.',
        de: [{ text: 'Die Sonne', pos: 'noun' }, { text: 'scheint', pos: 'verb' }, { text: 'den ganzen', pos: 'adj_prep' }, { text: 'Tag', pos: 'noun' }],
        distractors: [{ text: 'regnet', pos: 'verb' }, { text: 'Nacht', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Sonne', cz: 'slunce (ženský rod)' }
      },
      {
        cz: 'Navštěvujeme (my) naše dobré přátele.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'besuchen', pos: 'verb' }, { text: 'unsere guten', pos: 'adj_prep' }, { text: 'Freunde', pos: 'noun' }],
        distractors: [{ text: 'suchen', pos: 'verb' }, { text: 'Nachbarn', pos: 'noun' }]
      },
      {
        cz: 'Počasí je dnes opravdu krásné.',
        de: [{ text: 'Das Wetter', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'heute wirklich', pos: 'adj_prep' }, { text: 'schön', pos: 'adj_prep' }],
        distractors: [{ text: 'bleibt', pos: 'verb' }, { text: 'schlecht', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Wetter', cz: 'počasí (střední rod)' }
      },
      {
        cz: 'Běhá (ona) každé ráno v parku.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'läuft', pos: 'verb' }, { text: 'jeden Morgen', pos: 'adj_prep' }, { text: 'im Park', pos: 'noun' }],
        distractors: [{ text: 'schläft', pos: 'verb' }, { text: 'im Wald', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Park', cz: 'park (mužský rod)' }
      },
      {
        cz: 'Fotografuješ (ty) vysoké hory.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'fotografierst', pos: 'verb' }, { text: 'die hohen', pos: 'adj_prep' }, { text: 'Berge', pos: 'noun' }],
        distractors: [{ text: 'malst', pos: 'verb' }, { text: 'Seen', pos: 'noun' }]
      },
      {
        cz: 'Sledujeme (my) napínavý film.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'sehen', pos: 'verb' }, { text: 'einen spannenden', pos: 'adj_prep' }, { text: 'Film', pos: 'noun' }],
        distractors: [{ text: 'hören', pos: 'verb' }, { text: 'langweiligen', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Film', cz: 'film (mužský rod)' }
      },
      {
        cz: 'Pes běží přes zelenou louku.',
        de: [{ text: 'Der Hund', pos: 'noun' }, { text: 'rennt', pos: 'verb' }, { text: 'über die grüne', pos: 'adj_prep' }, { text: 'Wiese', pos: 'noun' }],
        distractors: [{ text: 'sitzt', pos: 'verb' }, { text: 'Straße', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Hund', cz: 'pes (mužský rod)' }
      },
      {
        cz: 'Plánuji (já) svou příští letní dovolenou.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'plane', pos: 'verb' }, { text: 'meinen nächsten', pos: 'adj_prep' }, { text: 'Sommerurlaub', pos: 'noun' }],
        distractors: [{ text: 'buche', pos: 'verb' }, { text: 'Ausflug', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Urlaub', cz: 'dovolená (mužský rod)' }
      }
    ])
  },
  // ==========================================================================
  // A1 – PŘÍBĚH: ČERVENÁ KARKULKA (5 ÚROVNÍ × 10 VĚT)
  // ==========================================================================
  {
    id: 'p1-1',
    sectionId: 'sec-1',
    level: 'A1',
    title: '6. 📖 Košík pro babičku',
    subtitle: 'Příběh: Červená Karkulka (1/5) • volně podle bratří Grimmů',
    xpReward: 30,
    wordsCount: 20,
    vocabRankRange: [251, 300],
    exercises: buildExercisesForLevel('p1-1', 'A1', [
      {
        cz: 'Dívka nosí červenou čepici.',
        de: [{ text: 'Das Mädchen', pos: 'noun' }, { text: 'trägt', pos: 'verb' }, { text: 'eine rote Mütze', pos: 'noun' }],
        distractors: [{ text: 'trinkt', pos: 'verb' }, { text: 'eine blaue Mütze', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Mütze', cz: 'čepice (ženský rod)' }
      },
      {
        cz: 'Všichni té dívce říkají Karkulka.',
        de: [{ text: 'Alle', pos: 'noun' }, { text: 'nennen', pos: 'verb' }, { text: 'das Mädchen', pos: 'noun' }, { text: 'Rotkäppchen', pos: 'noun' }],
        distractors: [{ text: 'kennen', pos: 'verb' }, { text: 'der Junge', pos: 'noun' }]
      },
      {
        cz: 'Babička bydlí v lese.',
        de: [{ text: 'Die Großmutter', pos: 'noun' }, { text: 'wohnt', pos: 'verb' }, { text: 'im Wald', pos: 'adj_prep' }],
        distractors: [{ text: 'arbeitet', pos: 'verb' }, { text: 'in der Stadt', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Großmutter', cz: 'babička (ženský rod)' }
      },
      {
        cz: 'Babička je nemocná.',
        de: [{ text: 'Die Großmutter', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'krank', pos: 'adj_prep' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'gesund', pos: 'adj_prep' }]
      },
      {
        cz: 'Maminka peče koláč.',
        de: [{ text: 'Die Mutter', pos: 'noun' }, { text: 'backt', pos: 'verb' }, { text: 'einen Kuchen', pos: 'noun' }],
        distractors: [{ text: 'kauft', pos: 'verb' }, { text: 'ein Brot', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Kuchen', cz: 'koláč (mužský rod)' }
      },
      {
        cz: 'Karkulka nese koláč k babičce.',
        de: [{ text: 'Rotkäppchen', pos: 'noun' }, { text: 'bringt', pos: 'verb' }, { text: 'den Kuchen', pos: 'noun' }, { text: 'zur Großmutter', pos: 'adj_prep' }],
        distractors: [{ text: 'isst', pos: 'verb' }, { text: 'zur Schule', pos: 'adj_prep' }]
      },
      {
        cz: 'Maminka varuje svou dceru.',
        de: [{ text: 'Die Mutter', pos: 'noun' }, { text: 'warnt', pos: 'verb' }, { text: 'ihre Tochter', pos: 'noun' }],
        distractors: [{ text: 'lobt', pos: 'verb' }, { text: 'ihren Sohn', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Tochter', cz: 'dcera (ženský rod)' }
      },
      {
        cz: 'Cesta je dlouhá.',
        de: [{ text: 'Der Weg', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'lang', pos: 'adj_prep' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'kurz', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Weg', cz: 'cesta (mužský rod)' }
      },
      {
        cz: 'Karkulka si vezme košík.',
        de: [{ text: 'Rotkäppchen', pos: 'noun' }, { text: 'nimmt', pos: 'verb' }, { text: 'einen Korb', pos: 'noun' }],
        distractors: [{ text: 'gibt', pos: 'verb' }, { text: 'einen Ball', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Korb', cz: 'košík (mužský rod)' }
      },
      {
        cz: 'Dívka jde vesele do lesa.',
        de: [{ text: 'Das Mädchen', pos: 'noun' }, { text: 'geht', pos: 'verb' }, { text: 'fröhlich', pos: 'adj_prep' }, { text: 'in den Wald', pos: 'adj_prep' }],
        distractors: [{ text: 'fährt', pos: 'verb' }, { text: 'traurig', pos: 'adj_prep' }]
      }
    ])
  },
  {
    id: 'p1-2',
    sectionId: 'sec-1',
    level: 'A1',
    title: '7. 📖 Vlk v lese',
    subtitle: 'Příběh: Červená Karkulka (2/5) • volně podle bratří Grimmů',
    xpReward: 30,
    wordsCount: 20,
    vocabRankRange: [301, 350],
    exercises: buildExercisesForLevel('p1-2', 'A1', [
      {
        cz: 'Za stromem čeká vlk.',
        de: [{ text: 'Ein Wolf', pos: 'noun' }, { text: 'wartet', pos: 'verb' }, { text: 'hinter einem Baum', pos: 'adj_prep' }],
        distractors: [{ text: 'schläft', pos: 'verb' }, { text: 'im Haus', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Wolf', cz: 'vlk (mužský rod)' }
      },
      {
        cz: 'Vlk má velký hlad.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'hat', pos: 'verb' }, { text: 'großen Hunger', pos: 'noun' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'keinen Durst', pos: 'noun' }]
      },
      {
        cz: 'Vlk se dívky přátelsky zeptá.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'fragt', pos: 'verb' }, { text: 'das Mädchen', pos: 'noun' }, { text: 'freundlich', pos: 'adj_prep' }],
        distractors: [{ text: 'sucht', pos: 'verb' }, { text: 'böse', pos: 'adj_prep' }]
      },
      {
        cz: 'Karkulka nemá strach.',
        de: [{ text: 'Rotkäppchen', pos: 'noun' }, { text: 'hat', pos: 'verb' }, { text: 'keine Angst', pos: 'noun' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'großen Hunger', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Angst', cz: 'strach (ženský rod)' }
      },
      {
        cz: 'Vypráví o babičce.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'erzählt', pos: 'verb' }, { text: 'von der Großmutter', pos: 'adj_prep' }],
        distractors: [{ text: 'schreibt', pos: 'verb' }, { text: 'vom Großvater', pos: 'adj_prep' }]
      },
      {
        cz: 'Vlk ten dům zná.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'kennt', pos: 'verb' }, { text: 'das Haus', pos: 'noun' }],
        distractors: [{ text: 'kauft', pos: 'verb' }, { text: 'den Garten', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Haus', cz: 'dům (střední rod)' }
      },
      {
        cz: 'Vlk jí ukáže krásné květiny.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'zeigt', pos: 'verb' }, { text: 'ihr', pos: 'noun' }, { text: 'schöne Blumen', pos: 'noun' }],
        distractors: [{ text: 'schenkt', pos: 'verb' }, { text: 'alte Bäume', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Blume', cz: 'květina (ženský rod)' }
      },
      {
        cz: 'Karkulka trhá barevné květiny.',
        de: [{ text: 'Rotkäppchen', pos: 'noun' }, { text: 'pflückt', pos: 'verb' }, { text: 'bunte Blumen', pos: 'noun' }],
        distractors: [{ text: 'malt', pos: 'verb' }, { text: 'grüne Äpfel', pos: 'noun' }]
      },
      {
        cz: 'Dívka zapomene na čas.',
        de: [{ text: 'Das Mädchen', pos: 'noun' }, { text: 'vergisst', pos: 'verb' }, { text: 'die Zeit', pos: 'noun' }],
        distractors: [{ text: 'kennt', pos: 'verb' }, { text: 'den Weg', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Zeit', cz: 'čas (ženský rod)' }
      },
      {
        cz: 'Vlk běží rychle k babičce.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'läuft', pos: 'verb' }, { text: 'schnell', pos: 'adj_prep' }, { text: 'zur Großmutter', pos: 'adj_prep' }],
        distractors: [{ text: 'geht', pos: 'verb' }, { text: 'langsam', pos: 'adj_prep' }]
      }
    ])
  },
  {
    id: 'p1-3',
    sectionId: 'sec-1',
    level: 'A1',
    title: '8. 📖 U babičky',
    subtitle: 'Příběh: Červená Karkulka (3/5) • volně podle bratří Grimmů',
    xpReward: 30,
    wordsCount: 20,
    vocabRankRange: [351, 400],
    exercises: buildExercisesForLevel('p1-3', 'A1', [
      {
        cz: 'Vlk zaklepe na dveře.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'klopft', pos: 'verb' }, { text: 'an die Tür', pos: 'adj_prep' }],
        distractors: [{ text: 'öffnet', pos: 'verb' }, { text: 'an das Fenster', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Tür', cz: 'dveře (ženský rod)' }
      },
      {
        cz: 'Babička leží v posteli.',
        de: [{ text: 'Die Großmutter', pos: 'noun' }, { text: 'liegt', pos: 'verb' }, { text: 'im Bett', pos: 'adj_prep' }],
        distractors: [{ text: 'sitzt', pos: 'verb' }, { text: 'im Garten', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Bett', cz: 'postel (střední rod)' }
      },
      {
        cz: 'Vlk sežere babičku.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'frisst', pos: 'verb' }, { text: 'die Großmutter', pos: 'noun' }],
        distractors: [{ text: 'besucht', pos: 'verb' }, { text: 'den Jäger', pos: 'noun' }]
      },
      {
        cz: 'Vlk má na sobě babiččin čepec.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'trägt', pos: 'verb' }, { text: 'die Mütze der Großmutter', pos: 'noun' }],
        distractors: [{ text: 'kauft', pos: 'verb' }, { text: 'den Mantel', pos: 'noun' }]
      },
      {
        cz: 'Lehne si do postele.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'legt sich', pos: 'verb' }, { text: 'ins Bett', pos: 'adj_prep' }],
        distractors: [{ text: 'setzt sich', pos: 'verb' }, { text: 'auf den Stuhl', pos: 'adj_prep' }]
      },
      {
        cz: 'Karkulka přijde k domu.',
        de: [{ text: 'Rotkäppchen', pos: 'noun' }, { text: 'kommt', pos: 'verb' }, { text: 'zum Haus', pos: 'adj_prep' }],
        distractors: [{ text: 'fährt', pos: 'verb' }, { text: 'zur Schule', pos: 'adj_prep' }]
      },
      {
        cz: 'Dveře jsou otevřené.',
        de: [{ text: 'Die Tür', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'offen', pos: 'adj_prep' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'geschlossen', pos: 'adj_prep' }]
      },
      {
        cz: 'Pokoj je tmavý.',
        de: [{ text: 'Das Zimmer', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'dunkel', pos: 'adj_prep' }],
        distractors: [{ text: 'wird', pos: 'verb' }, { text: 'hell', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Zimmer', cz: 'pokoj (střední rod)' }
      },
      {
        cz: 'Babička má velmi velké uši.',
        de: [{ text: 'Die Großmutter', pos: 'noun' }, { text: 'hat', pos: 'verb' }, { text: 'sehr große Ohren', pos: 'noun' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'kleine Augen', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Ohr', cz: 'ucho (střední rod)' }
      },
      {
        cz: 'Karkulka se moc diví.',
        de: [{ text: 'Rotkäppchen', pos: 'noun' }, { text: 'wundert sich', pos: 'verb' }, { text: 'sehr', pos: 'adj_prep' }],
        distractors: [{ text: 'freut sich', pos: 'verb' }, { text: 'nie', pos: 'adj_prep' }]
      }
    ])
  },
  {
    id: 'p1-4',
    sectionId: 'sec-1',
    level: 'A1',
    title: '9. 📖 Velké oči, velká ústa',
    subtitle: 'Příběh: Červená Karkulka (4/5) • volně podle bratří Grimmů',
    xpReward: 30,
    wordsCount: 20,
    vocabRankRange: [401, 450],
    exercises: buildExercisesForLevel('p1-4', 'A1', [
      {
        cz: 'Dívka se ptá na velké oči.',
        de: [{ text: 'Das Mädchen', pos: 'noun' }, { text: 'fragt', pos: 'verb' }, { text: 'nach den großen Augen', pos: 'adj_prep' }],
        distractors: [{ text: 'sucht', pos: 'verb' }, { text: 'nach den Blumen', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Auge', cz: 'oko (střední rod)' }
      },
      {
        cz: 'Vlk odpovídá tichým hlasem.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'antwortet', pos: 'verb' }, { text: 'mit leiser Stimme', pos: 'adj_prep' }],
        distractors: [{ text: 'schreit', pos: 'verb' }, { text: 'mit lauter Musik', pos: 'adj_prep' }]
      },
      {
        cz: 'Karkulka vidí velké ruce.',
        de: [{ text: 'Rotkäppchen', pos: 'noun' }, { text: 'sieht', pos: 'verb' }, { text: 'die großen Hände', pos: 'noun' }],
        distractors: [{ text: 'hört', pos: 'verb' }, { text: 'die kleinen Füße', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Hand', cz: 'ruka (ženský rod)' }
      },
      {
        cz: 'Vlk má velká ústa.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'hat', pos: 'verb' }, { text: 'einen großen Mund', pos: 'noun' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'eine kleine Nase', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Mund', cz: 'ústa (mužský rod)' }
      },
      {
        cz: 'Vlk vyskočí z postele.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'springt', pos: 'verb' }, { text: 'aus dem Bett', pos: 'adj_prep' }],
        distractors: [{ text: 'fällt', pos: 'verb' }, { text: 'aus dem Fenster', pos: 'adj_prep' }]
      },
      {
        cz: 'Sežere i Karkulku.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'frisst', pos: 'verb' }, { text: 'auch Rotkäppchen', pos: 'noun' }],
        distractors: [{ text: 'ruft', pos: 'verb' }, { text: 'den Jäger', pos: 'noun' }]
      },
      {
        cz: 'Vlk je teď velmi sytý.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'jetzt', pos: 'adj_prep' }, { text: 'sehr satt', pos: 'adj_prep' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'hungrig', pos: 'adj_prep' }]
      },
      {
        cz: 'Spí v babiččině posteli.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'schläft', pos: 'verb' }, { text: 'im Bett der Großmutter', pos: 'adj_prep' }],
        distractors: [{ text: 'isst', pos: 'verb' }, { text: 'im Garten', pos: 'adj_prep' }]
      },
      {
        cz: 'Vlk chrápe velmi hlasitě.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'schnarcht', pos: 'verb' }, { text: 'sehr laut', pos: 'adj_prep' }],
        distractors: [{ text: 'singt', pos: 'verb' }, { text: 'leise', pos: 'adj_prep' }]
      },
      {
        cz: 'Myslivec uslyší to hlasité chrápání.',
        de: [{ text: 'Ein Jäger', pos: 'noun' }, { text: 'hört', pos: 'verb' }, { text: 'das laute Schnarchen', pos: 'noun' }],
        distractors: [{ text: 'sieht', pos: 'verb' }, { text: 'die leise Musik', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Jäger', cz: 'myslivec (mužský rod)' }
      }
    ])
  },
  {
    id: 'p1-5',
    sectionId: 'sec-1',
    level: 'A1',
    title: '10. 📖 Myslivec zachraňuje',
    subtitle: 'Příběh: Červená Karkulka (5/5) • volně podle bratří Grimmů',
    xpReward: 30,
    wordsCount: 20,
    vocabRankRange: [451, 500],
    exercises: buildExercisesForLevel('p1-5', 'A1', [
      {
        cz: 'Myslivec jde do domu.',
        de: [{ text: 'Der Jäger', pos: 'noun' }, { text: 'geht', pos: 'verb' }, { text: 'ins Haus', pos: 'adj_prep' }],
        distractors: [{ text: 'fährt', pos: 'verb' }, { text: 'in die Stadt', pos: 'adj_prep' }]
      },
      {
        cz: 'Najde vlka v posteli.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'findet', pos: 'verb' }, { text: 'den Wolf', pos: 'noun' }, { text: 'im Bett', pos: 'adj_prep' }],
        distractors: [{ text: 'sucht', pos: 'verb' }, { text: 'im Garten', pos: 'adj_prep' }]
      },
      {
        cz: 'Myslivec vezme nůžky.',
        de: [{ text: 'Der Jäger', pos: 'noun' }, { text: 'nimmt', pos: 'verb' }, { text: 'eine Schere', pos: 'noun' }],
        distractors: [{ text: 'kauft', pos: 'verb' }, { text: 'ein Messer', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Schere', cz: 'nůžky (ženský rod)' }
      },
      {
        cz: 'Rozstřihne vlkovi břicho.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'öffnet', pos: 'verb' }, { text: 'den Bauch des Wolfes', pos: 'noun' }],
        distractors: [{ text: 'schließt', pos: 'verb' }, { text: 'die Tür des Hauses', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Bauch', cz: 'břicho (mužský rod)' }
      },
      {
        cz: 'Karkulka vyskočí ven.',
        de: [{ text: 'Rotkäppchen', pos: 'noun' }, { text: 'springt', pos: 'verb' }, { text: 'heraus', pos: 'adj_prep' }],
        distractors: [{ text: 'fällt', pos: 'verb' }, { text: 'hinein', pos: 'adj_prep' }]
      },
      {
        cz: 'Babička taky ještě žije.',
        de: [{ text: 'Die Großmutter', pos: 'noun' }, { text: 'lebt', pos: 'verb' }, { text: 'auch noch', pos: 'adj_prep' }],
        distractors: [{ text: 'schläft', pos: 'verb' }, { text: 'nicht mehr', pos: 'adj_prep' }]
      },
      {
        cz: 'Karkulka přinese velké kameny.',
        de: [{ text: 'Rotkäppchen', pos: 'noun' }, { text: 'holt', pos: 'verb' }, { text: 'große Steine', pos: 'noun' }],
        distractors: [{ text: 'wirft', pos: 'verb' }, { text: 'kleine Blumen', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Stein', cz: 'kámen (mužský rod)' }
      },
      {
        cz: 'Kameny jsou velmi těžké.',
        de: [{ text: 'Die Steine', pos: 'noun' }, { text: 'sind', pos: 'verb' }, { text: 'sehr schwer', pos: 'adj_prep' }],
        distractors: [{ text: 'haben', pos: 'verb' }, { text: 'ganz leicht', pos: 'adj_prep' }]
      },
      {
        cz: 'Vlk se už nikdy nevrátí.',
        de: [{ text: 'Der Wolf', pos: 'noun' }, { text: 'kommt', pos: 'verb' }, { text: 'nie wieder', pos: 'adj_prep' }],
        distractors: [{ text: 'geht', pos: 'verb' }, { text: 'morgen', pos: 'adj_prep' }]
      },
      {
        cz: 'Všichni tři spolu snědí koláč.',
        de: [{ text: 'Alle drei', pos: 'noun' }, { text: 'essen', pos: 'verb' }, { text: 'den Kuchen', pos: 'noun' }, { text: 'zusammen', pos: 'adj_prep' }],
        distractors: [{ text: 'backen', pos: 'verb' }, { text: 'allein', pos: 'adj_prep' }]
      }
    ])
  },

  // ==========================================================================
  // SEKCE 2 (A2) – 5 ÚROVNÍ × 10 VĚT (INVERZE SLOVOSLEDU)
  // ==========================================================================
  {
    id: 'l6',
    sectionId: 'sec-2',
    level: 'A2',
    title: '1. Inverze po příslovci času',
    subtitle: 'Dnes, zítra a ráno na 1. místě věty',
    xpReward: 30,
    wordsCount: 25,
    vocabRankRange: [501, 545],
    exercises: buildExercisesForLevel('l6', 'A2', [
      {
        cz: 'Dnes jedeme (my) rychlým vlakem.',
        de: [{ text: 'Heute', pos: 'adj_prep' }, { text: 'fahren', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'mit dem schnellen Zug', pos: 'noun' }],
        distractors: [{ text: 'gehen', pos: 'verb' }, { text: 'Auto', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Zug', cz: 'vlak (mužský rod)' }
      },
      {
        cz: 'Ráno pije (ona) černý čaj.',
        de: [{ text: 'Morgens', pos: 'adj_prep' }, { text: 'trinkt', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'schwarzen Tee', pos: 'noun' }],
        distractors: [{ text: 'Kaffee', pos: 'noun' }, { text: 'kocht', pos: 'verb' }],
        articleNote: { article: 'der', noun: 'der Tee', cz: 'čaj (mužský rod)' }
      },
      {
        cz: 'Zítra navštívím (já) své rodiče.',
        de: [{ text: 'Morgen', pos: 'adj_prep' }, { text: 'besuche', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'meine Eltern', pos: 'noun' }],
        distractors: [{ text: 'rufe', pos: 'verb' }, { text: 'Freunde', pos: 'noun' }]
      },
      {
        cz: 'Večer čte (on) napínavou knihu.',
        de: [{ text: 'Abends', pos: 'adj_prep' }, { text: 'liest', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'ein spannendes Buch', pos: 'noun' }],
        distractors: [{ text: 'schreibt', pos: 'verb' }, { text: 'Zeitung', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Buch', cz: 'kniha (střední rod)' }
      },
      {
        cz: 'Teď hledáme (my) volný stůl.',
        de: [{ text: 'Jetzt', pos: 'adj_prep' }, { text: 'suchen', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'einen freien Tisch', pos: 'noun' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'Stuhl', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Tisch', cz: 'stůl (mužský rod)' }
      },
      {
        cz: 'O víkendu vaří (on) pro celou rodinu.',
        de: [{ text: 'Am Wochenende', pos: 'adj_prep' }, { text: 'kocht', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'für die ganze Familie', pos: 'noun' }],
        distractors: [{ text: 'arbeitet', pos: 'verb' }, { text: 'Firma', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Familie', cz: 'rodina (ženský rod)' }
      },
      {
        cz: 'V pondělí začíná (ona) novou práci.',
        de: [{ text: 'Am Montag', pos: 'adj_prep' }, { text: 'beginnt', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'eine neue Arbeit', pos: 'noun' }],
        distractors: [{ text: 'beendet', pos: 'verb' }, { text: 'Schule', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Arbeit', cz: 'práce (ženský rod)' }
      },
      {
        cz: 'Později zavolám (já) panu doktorovi.',
        de: [{ text: 'Später', pos: 'adj_prep' }, { text: 'telefoniere', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'mit dem Arzt', pos: 'noun' }],
        distractors: [{ text: 'esse', pos: 'verb' }, { text: 'Lehrer', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Arzt', cz: 'lékař (mužský rod)' }
      },
      {
        cz: 'V létě cestují (oni) k teplému moři.',
        de: [{ text: 'Im Sommer', pos: 'adj_prep' }, { text: 'reisen', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'ans warme Meer', pos: 'noun' }],
        distractors: [{ text: 'bleiben', pos: 'verb' }, { text: 'Gebirge', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Meer', cz: 'moře (střední rod)' }
      },
      {
        cz: 'Každý den trénuješ (ty) německá slovíčka.',
        de: [{ text: 'Jeden Tag', pos: 'adj_prep' }, { text: 'übst', pos: 'verb' }, { text: 'du', pos: 'noun' }, { text: 'deutsche Vokabeln', pos: 'noun' }],
        distractors: [{ text: 'vergisst', pos: 'verb' }, { text: 'englische', pos: 'adj_prep' }]
      }
    ])
  },
  {
    id: 'l7',
    sectionId: 'sec-2',
    level: 'A2',
    title: '2. Cestování a nádraží',
    subtitle: 'Vlaky, letiště, jízdenky a spoje',
    xpReward: 30,
    wordsCount: 25,
    vocabRankRange: [546, 590],
    exercises: buildExercisesForLevel('l7', 'A2', [
      {
        cz: 'Na nádraží kupujeme (my) zpáteční jízdenku.',
        de: [{ text: 'Am Bahnhof', pos: 'adj_prep' }, { text: 'kaufen', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'eine Rückfahrkarte', pos: 'noun' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'Zeitung', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Bahnhof', cz: 'nádraží (mužský rod)' }
      },
      {
        cz: 'Za deset minut odjíždí náš vlak do Mnichova.',
        de: [{ text: 'In zehn Minuten', pos: 'adj_prep' }, { text: 'fährt', pos: 'verb' }, { text: 'unser Zug', pos: 'noun' }, { text: 'nach München', pos: 'adj_prep' }],
        distractors: [{ text: 'fliegt', pos: 'verb' }, { text: 'Bus', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Zug', cz: 'vlak (mužský rod)' }
      },
      {
        cz: 'Na letišti ukazuje (on) cestovní pas.',
        de: [{ text: 'Am Flughafen', pos: 'adj_prep' }, { text: 'zeigt', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'seinen Reisepass', pos: 'noun' }],
        distractors: [{ text: 'sucht', pos: 'verb' }, { text: 'Koffer', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Flughafen', cz: 'letiště (mužský rod)' }
      },
      {
        cz: 'V autobuse sedím (já) přímo u okna.',
        de: [{ text: 'Im Bus', pos: 'adj_prep' }, { text: 'sitze', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'direkt am Fenster', pos: 'adj_prep' }],
        distractors: [{ text: 'stehe', pos: 'verb' }, { text: 'an der Tür', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Fenster', cz: 'okno (střední rod)' }
      },
      {
        cz: 'Zítra letíme (my) do Frankfurtu.',
        de: [{ text: 'Morgen', pos: 'adj_prep' }, { text: 'fliegen', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'nach Frankfurt', pos: 'adj_prep' }],
        distractors: [{ text: 'laufen', pos: 'verb' }, { text: 'aus Prag', pos: 'adj_prep' }]
      },
      {
        cz: 'U přepážky platí (ona) hotově.',
        de: [{ text: 'Am Schalter', pos: 'adj_prep' }, { text: 'bezahlt', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'mit Bargeld', pos: 'noun' }],
        distractors: [{ text: 'fragt', pos: 'verb' }, { text: 'Rechnung', pos: 'noun' }]
      },
      {
        cz: 'Na nástupišti čekají (oni) na rychlík.',
        de: [{ text: 'Auf dem Bahnsteig', pos: 'adj_prep' }, { text: 'warten', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'auf den Schnellzug', pos: 'noun' }],
        distractors: [{ text: 'gehen', pos: 'verb' }, { text: 'Flugzeug', pos: 'noun' }]
      },
      {
        cz: 'V hotelu rezervuješ (ty) dvoulůžkový pokoj.',
        de: [{ text: 'Im Hotel', pos: 'adj_prep' }, { text: 'reservierst', pos: 'verb' }, { text: 'du', pos: 'noun' }, { text: 'ein Doppelzimmer', pos: 'noun' }],
        distractors: [{ text: 'bezahlst', pos: 'verb' }, { text: 'Küche', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Hotel', cz: 'hotel (střední rod)' }
      },
      {
        cz: 'Po příjezdu bereme (my) těžké kufry.',
        de: [{ text: 'Nach der Ankunft', pos: 'adj_prep' }, { text: 'nehmen', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'die schweren Koffer', pos: 'noun' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'Taschen', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Koffer', cz: 'kufr (mužský rod)' }
      },
      {
        cz: 'V centru hledá (on) informační kancelář.',
        de: [{ text: 'Im Zentrum', pos: 'adj_prep' }, { text: 'sucht', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'die Touristeninformation', pos: 'noun' }],
        distractors: [{ text: 'findet', pos: 'verb' }, { text: 'Apotheke', pos: 'noun' }]
      }
    ])
  },
  {
    id: 'l8',
    sectionId: 'sec-2',
    level: 'A2',
    title: '3. Město, kultura a orientace',
    subtitle: 'Určení místa na začátku věty',
    xpReward: 30,
    wordsCount: 25,
    vocabRankRange: [591, 636],
    exercises: buildExercisesForLevel('l8', 'A2', [
      {
        cz: 'V Berlíně navštívíme (my) známé muzeum.',
        de: [{ text: 'In Berlin', pos: 'adj_prep' }, { text: 'besuchen', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'ein bekanntes Museum', pos: 'noun' }],
        distractors: [{ text: 'sehen', pos: 'verb' }, { text: 'Theater', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Museum', cz: 'muzeum (střední rod)' }
      },
      {
        cz: 'Na náměstí stojí už staletí historická radnice.',
        de: [{ text: 'Auf dem Platz', pos: 'adj_prep' }, { text: 'steht', pos: 'verb' }, { text: 'das historische Rathaus', pos: 'noun' }, { text: 'seit Jahrhunderten', pos: 'adj_prep' }],
        distractors: [{ text: 'wohnt', pos: 'verb' }, { text: 'Kirche', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Platz', cz: 'náměstí (mužský rod)' }
      },
      {
        cz: 'V restauraci ochutnává (ona) místní speciality.',
        de: [{ text: 'Im Restaurant', pos: 'adj_prep' }, { text: 'probiert', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'regionale Spezialitäten', pos: 'noun' }],
        distractors: [{ text: 'kocht', pos: 'verb' }, { text: 'Getränke', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Restaurant', cz: 'restaurace (střední rod)' }
      },
      {
        cz: 'Vedle banky najdeš (ty) velkou lékárnu.',
        de: [{ text: 'Neben der Bank', pos: 'adj_prep' }, { text: 'findest', pos: 'verb' }, { text: 'du', pos: 'noun' }, { text: 'eine große Apotheke', pos: 'noun' }],
        distractors: [{ text: 'suchst', pos: 'verb' }, { text: 'Schule', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Bank', cz: 'banka (ženský rod)' }
      },
      {
        cz: 'V divadle sedí (oni) v první řadě.',
        de: [{ text: 'Im Theater', pos: 'adj_prep' }, { text: 'sitzen', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'in der ersten Reihe', pos: 'adj_prep' }],
        distractors: [{ text: 'spielen', pos: 'verb' }, { text: 'hinten', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Theater', cz: 'divadlo (střední rod)' }
      },
      {
        cz: 'Na mostě fotografuji (já) starý hrad.',
        de: [{ text: 'Auf der Brücke', pos: 'adj_prep' }, { text: 'fotografiere', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'die alte Burg', pos: 'noun' }],
        distractors: [{ text: 'besuche', pos: 'verb' }, { text: 'Fluss', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Brücke', cz: 'most (ženský rod)' }
      },
      {
        cz: 'V knihovně půjčuje (on) důležité odborné knihy.',
        de: [{ text: 'In der Bibliothek', pos: 'adj_prep' }, { text: 'leiht', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'wichtige Fachbücher', pos: 'noun' }],
        distractors: [{ text: 'verkauft', pos: 'verb' }, { text: 'Hefte', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Bibliothek', cz: 'knihovna (ženský rod)' }
      },
      {
        cz: 'Před nádražím zastavuje každých deset minut městský autobus.',
        de: [{ text: 'Vor dem Bahnhof', pos: 'adj_prep' }, { text: 'hält', pos: 'verb' }, { text: 'der Stadtbus', pos: 'noun' }, { text: 'alle zehn Minuten', pos: 'adj_prep' }],
        distractors: [{ text: 'wartet', pos: 'verb' }, { text: 'Straßenbahn', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Bus', cz: 'autobus (mužský rod)' }
      },
      {
        cz: 'V galerii obdivujeme (my) moderní obrazy.',
        de: [{ text: 'In der Galerie', pos: 'adj_prep' }, { text: 'bewundern', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'moderne Gemälde', pos: 'noun' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'Fotos', pos: 'noun' }]
      },
      {
        cz: 'Za kostelem začíná klidná pěší zóna s mnoha kavárnami.',
        de: [{ text: 'Hinter der Kirche', pos: 'adj_prep' }, { text: 'beginnt', pos: 'verb' }, { text: 'die ruhige Fußgängerzone', pos: 'noun' }, { text: 'mit vielen Cafés', pos: 'adj_prep' }],
        distractors: [{ text: 'endet', pos: 'verb' }, { text: 'Autobahn', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Kirche', cz: 'kostel (ženský rod)' }
      }
    ])
  },
  {
    id: 'l9',
    sectionId: 'sec-2',
    level: 'A2',
    title: '4. Zdraví, lékař a lékárna',
    subtitle: 'Časová a místní inverze v běžných situacích',
    xpReward: 30,
    wordsCount: 25,
    vocabRankRange: [637, 681],
    exercises: buildExercisesForLevel('l9', 'A2', [
      {
        cz: 'Dnes ráno zůstávám (já) v teplé posteli.',
        de: [{ text: 'Heute Morgen', pos: 'adj_prep' }, { text: 'bleibe', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'im warmen Bett', pos: 'noun' }],
        distractors: [{ text: 'gehe', pos: 'verb' }, { text: 'Büro', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Bett', cz: 'postel (střední rod)' }
      },
      {
        cz: 'V ordinaci vyšetřuje lékař nemocného pacienta.',
        de: [{ text: 'In der Praxis', pos: 'adj_prep' }, { text: 'untersucht', pos: 'verb' }, { text: 'der Arzt', pos: 'noun' }, { text: 'den kranken Patienten', pos: 'noun' }],
        distractors: [{ text: 'fragt', pos: 'verb' }, { text: 'Apotheker', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Arzt', cz: 'lékař (mužský rod)' }
      },
      {
        cz: 'V lékárně vyzvedává (ona) důležité léky.',
        de: [{ text: 'In der Apotheke', pos: 'adj_prep' }, { text: 'holt', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'wichtige Medikamente', pos: 'noun' }],
        distractors: [{ text: 'sucht', pos: 'verb' }, { text: 'Rezepte', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Apotheke', cz: 'lékárna (ženský rod)' }
      },
      {
        cz: 'Po jídle bere (on) jednu tabletu.',
        de: [{ text: 'Nach dem Essen', pos: 'adj_prep' }, { text: 'nimmt', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'eine Tablette', pos: 'noun' }],
        distractors: [{ text: 'trinkt', pos: 'verb' }, { text: 'Tropfen', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Tablette', cz: 'tableta (ženský rod)' }
      },
      {
        cz: 'Při horečce piješ (ty) horký bylinkový čaj.',
        de: [{ text: 'Bei Fieber', pos: 'adj_prep' }, { text: 'trinkst', pos: 'verb' }, { text: 'du', pos: 'noun' }, { text: 'heißen Kräutertee', pos: 'noun' }],
        distractors: [{ text: 'isst', pos: 'verb' }, { text: 'Kaffee', pos: 'noun' }]
      },
      {
        cz: 'V nemocnici pracuje (ona) jako zdravotní sestra.',
        de: [{ text: 'Im Krankenhaus', pos: 'adj_prep' }, { text: 'arbeitet', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'als Krankenschwester', pos: 'noun' }],
        distractors: [{ text: 'wohnt', pos: 'verb' }, { text: 'Lehrerin', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Krankenhaus', cz: 'nemocnice (střední rod)' }
      },
      {
        cz: 'Každý večer chodíme (my) na dlouhou procházku.',
        de: [{ text: 'Jeden Abend', pos: 'adj_prep' }, { text: 'machen', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'einen langen Spaziergang', pos: 'noun' }],
        distractors: [{ text: 'laufen', pos: 'verb' }, { text: 'Pause', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Spaziergang', cz: 'procházka (mužský rod)' }
      },
      {
        cz: 'Před kontrolou podepisuje (on) formulář.',
        de: [{ text: 'Vor der Kontrolle', pos: 'adj_prep' }, { text: 'unterschreibt', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'das Formular', pos: 'noun' }],
        distractors: [{ text: 'liest', pos: 'verb' }, { text: 'Buch', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Formular', cz: 'formulář (střední rod)' }
      },
      {
        cz: 'V zimě nosíme (my) teplé oblečení.',
        de: [{ text: 'Im Winter', pos: 'adj_prep' }, { text: 'tragen', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'warme Kleidung', pos: 'noun' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'leichte', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Kleidung', cz: 'oblečení (ženský rod)' }
      },
      {
        cz: 'Po tréninku odpočívám (já) doma.',
        de: [{ text: 'Nach dem Training', pos: 'adj_prep' }, { text: 'entspanne', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'zu Hause', pos: 'adj_prep' }],
        distractors: [{ text: 'arbeite', pos: 'verb' }, { text: 'im Büro', pos: 'adj_prep' }]
      }
    ])
  },
  {
    id: 'l10',
    sectionId: 'sec-2',
    level: 'A2',
    title: '5. Komunikace, telefon a pozvánky',
    subtitle: 'Domlouvání schůzek s inverzí',
    xpReward: 35,
    wordsCount: 25,
    vocabRankRange: [682, 727],
    exercises: buildExercisesForLevel('l10', 'A2', [
      {
        cz: 'Odpoledne posílám (já) krátkou zprávu.',
        de: [{ text: 'Am Nachmittag', pos: 'adj_prep' }, { text: 'sende', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'eine kurze Nachricht', pos: 'noun' }],
        distractors: [{ text: 'lese', pos: 'verb' }, { text: 'Brief', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Nachricht', cz: 'zpráva (ženský rod)' }
      },
      {
        cz: 'V pátek slavíme (my) její narozeniny.',
        de: [{ text: 'Am Freitag', pos: 'adj_prep' }, { text: 'feiern', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'ihren Geburtstag', pos: 'noun' }],
        distractors: [{ text: 'planen', pos: 'verb' }, { text: 'Hochzeit', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Geburtstag', cz: 'narozeniny (mužský rod)' }
      },
      {
        cz: 'Po práci čeká (on) v malé kavárně.',
        de: [{ text: 'Nach der Arbeit', pos: 'adj_prep' }, { text: 'wartet', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'im kleinen Café', pos: 'noun' }],
        distractors: [{ text: 'arbeitet', pos: 'verb' }, { text: 'Kino', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Café', cz: 'kavárna (střední rod)' }
      },
      {
        cz: 'Na oslavu přinese (ona) čokoládový dort.',
        de: [{ text: 'Zur Party', pos: 'adj_prep' }, { text: 'bringt', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'eine Schokoladentorte', pos: 'noun' }],
        distractors: [{ text: 'backt', pos: 'verb' }, { text: 'Salat', pos: 'noun' }]
      },
      {
        cz: 'V sobotu pořádají (oni) zahradní grilování.',
        de: [{ text: 'Am Samstag', pos: 'adj_prep' }, { text: 'organisieren', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'ein Grillfest', pos: 'noun' }],
        distractors: [{ text: 'besuchen', pos: 'verb' }, { text: 'Konzert', pos: 'noun' }]
      },
      {
        cz: 'Během rozhovoru děláš (ty) důležité poznámky.',
        de: [{ text: 'Beim Gespräch', pos: 'adj_prep' }, { text: 'machst', pos: 'verb' }, { text: 'du', pos: 'noun' }, { text: 'wichtige Notizen', pos: 'noun' }],
        distractors: [{ text: 'liest', pos: 'verb' }, { text: 'Fehler', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Gespräch', cz: 'rozhovor (střední rod)' }
      },
      {
        cz: 'V neděli odpočívá celá rodina na zahradě.',
        de: [{ text: 'Am Sonntag', pos: 'adj_prep' }, { text: 'ruht', pos: 'verb' }, { text: 'die ganze Familie', pos: 'noun' }, { text: 'im Garten', pos: 'adj_prep' }],
        distractors: [{ text: 'arbeitet', pos: 'verb' }, { text: 'in der Schule', pos: 'adj_prep' }]
      },
      {
        cz: 'Hned ráno odpovídá (on) na všechny nové dopisy.',
        de: [{ text: 'Gleich morgens', pos: 'adj_prep' }, { text: 'beantwortet', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'alle neuen Briefe', pos: 'noun' }],
        distractors: [{ text: 'schreibt', pos: 'verb' }, { text: 'Fragen', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Brief', cz: 'dopis (mužský rod)' }
      },
      {
        cz: 'U vchodu vítáme (my) všechny naše hosty.',
        de: [{ text: 'Am Eingang', pos: 'adj_prep' }, { text: 'begrüßen', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'alle unsere Gäste', pos: 'noun' }],
        distractors: [{ text: 'suchen', pos: 'verb' }, { text: 'Kollegen', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Eingang', cz: 'vchod (mužský rod)' }
      },
      {
        cz: 'Na konci schůzky děkuje (ona) za rychlou pomoc.',
        de: [{ text: 'Am Ende', pos: 'adj_prep' }, { text: 'dankt', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'für die schnelle Hilfe', pos: 'noun' }],
        distractors: [{ text: 'fragt', pos: 'verb' }, { text: 'Arbeit', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Hilfe', cz: 'pomoc (ženský rod)' }
      }
    ])
  },
  // ==========================================================================
  // A2 – ROZŠÍŘENÍ: PERFEKTUM (1 ÚROVEŇ)
  // ==========================================================================
  {
    id: 'a2x-1',
    sectionId: 'sec-2',
    level: 'A2',
    title: '6. Minulý čas: perfektum',
    subtitle: 'Co jsi dělal včera? haben / sein + příčestí',
    xpReward: 35,
    wordsCount: 25,
    vocabRankRange: [728, 772],
    exercises: buildExercisesForLevel('a2x-1', 'A2', [
      {
        cz: 'Včera jsem (já) jedl pizzu.',
        de: [{ text: 'Gestern', pos: 'adj_prep' }, { text: 'habe', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'eine Pizza', pos: 'noun' }, { text: 'gegessen', pos: 'verb' }],
        distractors: [{ text: 'bin', pos: 'verb' }, { text: 'geesst', pos: 'verb' }],
        formula: A2X_INFO_PERF.formula,
        formulaLabel: A2X_INFO_PERF.label,
        rule: A2X_INFO_PERF.rule,
        articleNote: { article: 'die', noun: 'die Pizza', cz: 'pizza (ženský rod)' }
      },
      {
        cz: 'O víkendu jsme (my) jeli k moři.',
        de: [{ text: 'Am Wochenende', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'ans Meer', pos: 'adj_prep' }, { text: 'gefahren', pos: 'verb' }],
        distractors: [{ text: 'haben', pos: 'verb' }, { text: 'gefahrt', pos: 'verb' }],
        formula: A2X_INFO_PERF.formula,
        formulaLabel: A2X_INFO_PERF.label,
        rule: A2X_INFO_PERF.rule,
        articleNote: { article: 'das', noun: 'das Meer', cz: 'moře (střední rod)' }
      },
      {
        cz: 'Dnes ráno jsem (já) pil čaj.',
        de: [{ text: 'Heute Morgen', pos: 'adj_prep' }, { text: 'habe', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'Tee', pos: 'noun' }, { text: 'getrunken', pos: 'verb' }],
        distractors: [{ text: 'bin', pos: 'verb' }, { text: 'getrinkt', pos: 'verb' }],
        formula: A2X_INFO_PERF.formula,
        formulaLabel: A2X_INFO_PERF.label,
        rule: A2X_INFO_PERF.rule,
        articleNote: { article: 'der', noun: 'der Tee', cz: 'čaj (mužský rod)' }
      },
      {
        cz: 'Minulý týden jsme (my) navštívili babičku.',
        de: [{ text: 'Letzte Woche', pos: 'adj_prep' }, { text: 'haben', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'die Oma', pos: 'noun' }, { text: 'besucht', pos: 'verb' }],
        distractors: [{ text: 'sind', pos: 'verb' }, { text: 'gebesucht', pos: 'verb' }],
        formula: A2X_INFO_PERF.formula,
        formulaLabel: A2X_INFO_PERF.label,
        rule: A2X_INFO_PERF.rule
      },
      {
        cz: 'V sobotu jsem (já) hrál fotbal.',
        de: [{ text: 'Am Samstag', pos: 'adj_prep' }, { text: 'habe', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'Fußball', pos: 'noun' }, { text: 'gespielt', pos: 'verb' }],
        distractors: [{ text: 'bin', pos: 'verb' }, { text: 'gespielen', pos: 'verb' }],
        formula: A2X_INFO_PERF.formula,
        formulaLabel: A2X_INFO_PERF.label,
        rule: A2X_INFO_PERF.rule
      },
      {
        cz: 'Včera večer přišla (ona) pozdě domů.',
        de: [{ text: 'Gestern Abend', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'spät nach Hause', pos: 'adj_prep' }, { text: 'gekommen', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'gekommt', pos: 'verb' }],
        formula: A2X_INFO_PERF.formula,
        formulaLabel: A2X_INFO_PERF.label,
        rule: A2X_INFO_PERF.rule
      },
      {
        cz: 'V létě jsme (my) byli v Rakousku.',
        de: [{ text: 'Im Sommer', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'in Österreich', pos: 'adj_prep' }, { text: 'gewesen', pos: 'verb' }],
        distractors: [{ text: 'haben', pos: 'verb' }, { text: 'geseint', pos: 'verb' }],
        formula: A2X_INFO_PERF.formula,
        formulaLabel: A2X_INFO_PERF.label,
        rule: A2X_INFO_PERF.rule
      },
      {
        cz: 'Dnes jsem (já) koupil nové boty.',
        de: [{ text: 'Heute', pos: 'adj_prep' }, { text: 'habe', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'neue Schuhe', pos: 'noun' }, { text: 'gekauft', pos: 'verb' }],
        distractors: [{ text: 'bin', pos: 'verb' }, { text: 'gekaufen', pos: 'verb' }],
        formula: A2X_INFO_PERF.formula,
        formulaLabel: A2X_INFO_PERF.label,
        rule: A2X_INFO_PERF.rule,
        articleNote: { article: 'der', noun: 'der Schuh', cz: 'bota (mužský rod)' }
      },
      {
        cz: 'V pondělí jsem (já) psal test.',
        de: [{ text: 'Am Montag', pos: 'adj_prep' }, { text: 'habe', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'einen Test', pos: 'noun' }, { text: 'geschrieben', pos: 'verb' }],
        distractors: [{ text: 'bin', pos: 'verb' }, { text: 'geschreibt', pos: 'verb' }],
        formula: A2X_INFO_PERF.formula,
        formulaLabel: A2X_INFO_PERF.label,
        rule: A2X_INFO_PERF.rule,
        articleNote: { article: 'der', noun: 'der Test', cz: 'test (mužský rod)' }
      },
      {
        cz: 'Po obědě jsme (my) šli do parku.',
        de: [{ text: 'Nach dem Mittagessen', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'in den Park', pos: 'adj_prep' }, { text: 'gegangen', pos: 'verb' }],
        distractors: [{ text: 'haben', pos: 'verb' }, { text: 'gegeht', pos: 'verb' }],
        formula: A2X_INFO_PERF.formula,
        formulaLabel: A2X_INFO_PERF.label,
        rule: A2X_INFO_PERF.rule,
        articleNote: { article: 'der', noun: 'der Park', cz: 'park (mužský rod)' }
      }
    ])
  },

  // ==========================================================================
  // SEKCE 3 (B1) – 5 ÚROVNÍ × 10 VĚT (VĚTNÝ RÁMEC A MODÁLNÍ SLOVESA)
  // ==========================================================================
  // ==========================================================================
  // SEKCE 2 (A2) – PŘÍBĚH: BRÉMŠTÍ MUZIKANTI (5 ÚROVNÍ × 10 VĚT)
  // ==========================================================================
  {
    id: 'p2-1',
    sectionId: 'sec-2',
    level: 'A2',
    title: '7. 📖 Osel odchází ze statku',
    subtitle: 'Příběh: Brémští muzikanti (1/5) • volně podle bratří Grimmů',
    xpReward: 30,
    wordsCount: 25,
    vocabRankRange: [773, 818],
    exercises: buildExercisesForLevel('p2-1', 'A2', [
      {
        cz: 'Na jednom statku žije už mnoho let starý osel.',
        de: [{ text: 'Auf einem Bauernhof', pos: 'adj_prep' }, { text: 'lebt', pos: 'verb' }, { text: 'ein alter Esel', pos: 'noun' }, { text: 'seit vielen Jahren', pos: 'adj_prep' }],
        distractors: [{ text: 'arbeitet', pos: 'verb' }, { text: 'ein junger', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Esel', cz: 'osel (mužský rod)' }
      },
      {
        cz: 'Každý den nosí osel těžké pytle do mlýna.',
        de: [{ text: 'Jeden Tag', pos: 'adj_prep' }, { text: 'trägt', pos: 'verb' }, { text: 'der Esel', pos: 'noun' }, { text: 'schwere Säcke zur Mühle', pos: 'noun' }],
        distractors: [{ text: 'trinkt', pos: 'verb' }, { text: 'leichte', pos: 'adj_prep' }]
      },
      {
        cz: 'Teď je osel starý a unavený.',
        de: [{ text: 'Jetzt', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }, { text: 'der Esel', pos: 'noun' }, { text: 'alt und müde', pos: 'adj_prep' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'jung', pos: 'adj_prep' }]
      },
      {
        cz: 'Jednoho dne má sedlák zlý plán.',
        de: [{ text: 'Eines Tages', pos: 'adj_prep' }, { text: 'hat', pos: 'verb' }, { text: 'der Bauer', pos: 'noun' }, { text: 'einen bösen Plan', pos: 'noun' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'guten', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Bauer', cz: 'sedlák (mužský rod)' }
      },
      {
        cz: 'V noci osel opouští statek.',
        de: [{ text: 'In der Nacht', pos: 'adj_prep' }, { text: 'verlässt', pos: 'verb' }, { text: 'der Esel', pos: 'noun' }, { text: 'den Bauernhof', pos: 'noun' }],
        distractors: [{ text: 'besucht', pos: 'verb' }, { text: 'das Haus', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Bauernhof', cz: 'statek (mužský rod)' }
      },
      {
        cz: 'Na silnici myslí osel na město Brémy.',
        de: [{ text: 'Auf der Straße', pos: 'adj_prep' }, { text: 'denkt', pos: 'verb' }, { text: 'der Esel', pos: 'noun' }, { text: 'an die Stadt Bremen', pos: 'noun' }],
        distractors: [{ text: 'fährt', pos: 'verb' }, { text: 'das Dorf', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Straße', cz: 'silnice (ženský rod)' }
      },
      {
        cz: 'V Brémách je městská kapela.',
        de: [{ text: 'In Bremen', pos: 'adj_prep' }, { text: 'gibt', pos: 'verb' }, { text: 'es', pos: 'noun' }, { text: 'eine Stadtmusik', pos: 'noun' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'einen Bahnhof', pos: 'noun' }]
      },
      {
        cz: 'Tam se chce osel stát muzikantem.',
        de: [{ text: 'Dort', pos: 'adj_prep' }, { text: 'will', pos: 'verb' }, { text: 'der Esel', pos: 'noun' }, { text: 'Musiker werden', pos: 'noun' }],
        distractors: [{ text: 'muss', pos: 'verb' }, { text: 'Bauer', pos: 'noun' }]
      },
      {
        cz: 'Po hodině vidí osel u silnice psa.',
        de: [{ text: 'Nach einer Stunde', pos: 'adj_prep' }, { text: 'sieht', pos: 'verb' }, { text: 'der Esel', pos: 'noun' }, { text: 'einen Hund am Straßenrand', pos: 'noun' }],
        distractors: [{ text: 'hört', pos: 'verb' }, { text: 'eine Katze', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Hund', cz: 'pes (mužský rod)' }
      },
      {
        cz: 'Dnes začíná pro osla nový život.',
        de: [{ text: 'Heute', pos: 'adj_prep' }, { text: 'beginnt', pos: 'verb' }, { text: 'ein neues Leben', pos: 'noun' }, { text: 'für den Esel', pos: 'noun' }],
        distractors: [{ text: 'endet', pos: 'verb' }, { text: 'altes', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Leben', cz: 'život (střední rod)' }
      }
    ])
  },
  {
    id: 'p2-2',
    sectionId: 'sec-2',
    level: 'A2',
    title: '8. 📖 Pes a kočka',
    subtitle: 'Příběh: Brémští muzikanti (2/5) • inverze po čase a místě',
    xpReward: 30,
    wordsCount: 25,
    vocabRankRange: [819, 863],
    exercises: buildExercisesForLevel('p2-2', 'A2', [
      {
        cz: 'U silnice leží starý pes, celý unavený.',
        de: [{ text: 'Am Straßenrand', pos: 'adj_prep' }, { text: 'liegt', pos: 'verb' }, { text: 'ein alter Hund', pos: 'noun' }, { text: 'ganz müde', pos: 'adj_prep' }],
        distractors: [{ text: 'steht', pos: 'verb' }, { text: 'fröhlich', pos: 'adj_prep' }]
      },
      {
        cz: 'Už několik dní nemá pes co jíst.',
        de: [{ text: 'Seit Tagen', pos: 'adj_prep' }, { text: 'hat', pos: 'verb' }, { text: 'der Hund', pos: 'noun' }, { text: 'nichts zu essen', pos: 'noun' }],
        distractors: [{ text: 'isst', pos: 'verb' }, { text: 'viel', pos: 'adj_prep' }]
      },
      {
        cz: 'Po krátkém rozhovoru má osel dobrý nápad.',
        de: [{ text: 'Nach einem kurzen Gespräch', pos: 'adj_prep' }, { text: 'hat', pos: 'verb' }, { text: 'der Esel', pos: 'noun' }, { text: 'eine gute Idee', pos: 'noun' }],
        distractors: [{ text: 'macht', pos: 'verb' }, { text: 'schlechte', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Idee', cz: 'nápad (ženský rod)' }
      },
      {
        cz: 'V Brémách může pes hrát na buben.',
        de: [{ text: 'In Bremen', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'der Hund', pos: 'noun' }, { text: 'die Trommel spielen', pos: 'noun' }],
        distractors: [{ text: 'will', pos: 'verb' }, { text: 'die Gitarre', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Trommel', cz: 'buben (ženský rod)' }
      },
      {
        cz: 'Potom jdou obě zvířata spolu dál.',
        de: [{ text: 'Danach', pos: 'adj_prep' }, { text: 'gehen', pos: 'verb' }, { text: 'die zwei Tiere', pos: 'noun' }, { text: 'zusammen weiter', pos: 'adj_prep' }],
        distractors: [{ text: 'fahren', pos: 'verb' }, { text: 'allein', pos: 'adj_prep' }]
      },
      {
        cz: 'Brzy sedí na cestě smutná kočka.',
        de: [{ text: 'Bald', pos: 'adj_prep' }, { text: 'sitzt', pos: 'verb' }, { text: 'eine traurige Katze', pos: 'noun' }, { text: 'auf dem Weg', pos: 'noun' }],
        distractors: [{ text: 'läuft', pos: 'verb' }, { text: 'fröhliche', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Katze', cz: 'kočka (ženský rod)' }
      },
      {
        cz: 'V domě už kočka nechytá myši.',
        de: [{ text: 'Im Haus', pos: 'adj_prep' }, { text: 'fängt', pos: 'verb' }, { text: 'die Katze', pos: 'noun' }, { text: 'keine Mäuse mehr', pos: 'noun' }],
        distractors: [{ text: 'frisst', pos: 'verb' }, { text: 'Fische', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Maus', cz: 'myš (ženský rod)' }
      },
      {
        cz: 'Od včerejška už kočka nemá domov.',
        de: [{ text: 'Seit gestern', pos: 'adj_prep' }, { text: 'hat', pos: 'verb' }, { text: 'die Katze', pos: 'noun' }, { text: 'kein Zuhause mehr', pos: 'noun' }],
        distractors: [{ text: 'sucht', pos: 'verb' }, { text: 'ein Bett', pos: 'noun' }]
      },
      {
        cz: 'Večer zpívá kočka moc hezky.',
        de: [{ text: 'Am Abend', pos: 'adj_prep' }, { text: 'singt', pos: 'verb' }, { text: 'die Katze', pos: 'noun' }, { text: 'sehr schön', pos: 'adj_prep' }],
        distractors: [{ text: 'schläft', pos: 'verb' }, { text: 'laut', pos: 'adj_prep' }]
      },
      {
        cz: 'Ode dneška cestuje kočka s oslem a psem.',
        de: [{ text: 'Von heute an', pos: 'adj_prep' }, { text: 'reist', pos: 'verb' }, { text: 'die Katze', pos: 'noun' }, { text: 'mit dem Esel und dem Hund', pos: 'noun' }],
        distractors: [{ text: 'bleibt', pos: 'verb' }, { text: 'mit dem Bauern', pos: 'noun' }]
      }
    ])
  },
  {
    id: 'p2-3',
    sectionId: 'sec-2',
    level: 'A2',
    title: '9. 📖 Kohout na vratech',
    subtitle: 'Příběh: Brémští muzikanti (3/5) • inverze po čase a místě',
    xpReward: 30,
    wordsCount: 25,
    vocabRankRange: [864, 909],
    exercises: buildExercisesForLevel('p2-3', 'A2', [
      {
        cz: 'Na jednom dvoře stojí na vratech kohout.',
        de: [{ text: 'Auf einem Hof', pos: 'adj_prep' }, { text: 'steht', pos: 'verb' }, { text: 'ein Hahn', pos: 'noun' }, { text: 'auf dem Tor', pos: 'noun' }],
        distractors: [{ text: 'liegt', pos: 'verb' }, { text: 'im Bett', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Hahn', cz: 'kohout (mužský rod)' }
      },
      {
        cz: 'Tam kokrhá kohout velmi hlasitě.',
        de: [{ text: 'Dort', pos: 'adj_prep' }, { text: 'kräht', pos: 'verb' }, { text: 'der Hahn', pos: 'noun' }, { text: 'sehr laut', pos: 'adj_prep' }],
        distractors: [{ text: 'schläft', pos: 'verb' }, { text: 'leise', pos: 'adj_prep' }]
      },
      {
        cz: 'V neděli přijde na oběd hodně hostů.',
        de: [{ text: 'Am Sonntag', pos: 'adj_prep' }, { text: 'kommen', pos: 'verb' }, { text: 'viele Gäste', pos: 'noun' }, { text: 'zum Essen', pos: 'noun' }],
        distractors: [{ text: 'gehen', pos: 'verb' }, { text: 'wenige', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Gast', cz: 'host (mužský rod)' }
      },
      {
        cz: 'Zítra uvaří kuchařka z kohouta polévku.',
        de: [{ text: 'Morgen', pos: 'adj_prep' }, { text: 'kocht', pos: 'verb' }, { text: 'die Köchin', pos: 'noun' }, { text: 'eine Suppe aus dem Hahn', pos: 'noun' }],
        distractors: [{ text: 'isst', pos: 'verb' }, { text: 'einen Kuchen', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Suppe', cz: 'polévka (ženský rod)' }
      },
      {
        cz: 'Dnes večer má kohout velký strach.',
        de: [{ text: 'Heute Abend', pos: 'adj_prep' }, { text: 'hat', pos: 'verb' }, { text: 'der Hahn', pos: 'noun' }, { text: 'große Angst', pos: 'noun' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'keinen Hunger', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Angst', cz: 'strach (ženský rod)' }
      },
      {
        cz: 'U vrat vypráví osel o městě Brémy.',
        de: [{ text: 'Am Tor', pos: 'adj_prep' }, { text: 'erzählt', pos: 'verb' }, { text: 'der Esel', pos: 'noun' }, { text: 'von der Stadt Bremen', pos: 'noun' }],
        distractors: [{ text: 'schweigt', pos: 'verb' }, { text: 'vom Dorf', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Tor', cz: 'vrata (střední rod)' }
      },
      {
        cz: 'V Brémách potřebuje kapela dobrý hlas.',
        de: [{ text: 'In Bremen', pos: 'adj_prep' }, { text: 'braucht', pos: 'verb' }, { text: 'die Stadtmusik', pos: 'noun' }, { text: 'eine gute Stimme', pos: 'noun' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'ein Klavier', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Stimme', cz: 'hlas (ženský rod)' }
      },
      {
        cz: 'Kohout hned slétne z vrat dolů.',
        de: [{ text: 'Sofort', pos: 'adj_prep' }, { text: 'fliegt', pos: 'verb' }, { text: 'der Hahn', pos: 'noun' }, { text: 'vom Tor herunter', pos: 'adj_prep' }],
        distractors: [{ text: 'springt', pos: 'verb' }, { text: 'auf das Dach', pos: 'noun' }]
      },
      {
        cz: 'Teď jsou zvířata čtyři.',
        de: [{ text: 'Jetzt', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }, { text: 'die Tiere', pos: 'noun' }, { text: 'zu viert', pos: 'adj_prep' }],
        distractors: [{ text: 'haben', pos: 'verb' }, { text: 'zu dritt', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Tier', cz: 'zvíře (střední rod)' }
      },
      {
        cz: 'Odpoledne putují čtyři přátelé lesem.',
        de: [{ text: 'Am Nachmittag', pos: 'adj_prep' }, { text: 'wandern', pos: 'verb' }, { text: 'die vier Freunde', pos: 'noun' }, { text: 'durch den Wald', pos: 'noun' }],
        distractors: [{ text: 'schwimmen', pos: 'verb' }, { text: 'durch den Fluss', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Wald', cz: 'les (mužský rod)' }
      }
    ])
  },
  {
    id: 'p2-4',
    sectionId: 'sec-2',
    level: 'A2',
    title: '10. 📖 Světlo v lese',
    subtitle: 'Příběh: Brémští muzikanti (4/5) • inverze po čase a místě',
    xpReward: 30,
    wordsCount: 25,
    vocabRankRange: [910, 954],
    exercises: buildExercisesForLevel('p2-4', 'A2', [
      {
        cz: 'V lese se rychle stmívá.',
        de: [{ text: 'Im Wald', pos: 'adj_prep' }, { text: 'wird', pos: 'verb' }, { text: 'es', pos: 'noun' }, { text: 'schnell dunkel', pos: 'adj_prep' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'langsam hell', pos: 'adj_prep' }]
      },
      {
        cz: 'Pod velkým stromem spí osel a pes.',
        de: [{ text: 'Unter einem großen Baum', pos: 'adj_prep' }, { text: 'schlafen', pos: 'verb' }, { text: 'der Esel und der Hund', pos: 'noun' }, { text: 'zusammen', pos: 'adj_prep' }],
        distractors: [{ text: 'essen', pos: 'verb' }, { text: 'allein', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Baum', cz: 'strom (mužský rod)' }
      },
      {
        cz: 'Nahoře na stromě sedí kočka na větvi.',
        de: [{ text: 'Oben im Baum', pos: 'adj_prep' }, { text: 'sitzt', pos: 'verb' }, { text: 'die Katze', pos: 'noun' }, { text: 'auf einem Ast', pos: 'noun' }],
        distractors: [{ text: 'liegt', pos: 'verb' }, { text: 'auf dem Boden', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Ast', cz: 'větev (mužský rod)' }
      },
      {
        cz: 'Úplně nahoře vidí kohout malé světlo.',
        de: [{ text: 'Ganz oben', pos: 'adj_prep' }, { text: 'sieht', pos: 'verb' }, { text: 'der Hahn', pos: 'noun' }, { text: 'ein kleines Licht', pos: 'noun' }],
        distractors: [{ text: 'hört', pos: 'verb' }, { text: 'großes', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Licht', cz: 'světlo (střední rod)' }
      },
      {
        cz: 'V dálce stojí uprostřed lesa dům.',
        de: [{ text: 'In der Ferne', pos: 'adj_prep' }, { text: 'steht', pos: 'verb' }, { text: 'ein Haus', pos: 'noun' }, { text: 'mitten im Wald', pos: 'adj_prep' }],
        distractors: [{ text: 'fährt', pos: 'verb' }, { text: 'ein Auto', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Haus', cz: 'dům (střední rod)' }
      },
      {
        cz: 'U okna se osel dívá dovnitř domu.',
        de: [{ text: 'Am Fenster', pos: 'adj_prep' }, { text: 'schaut', pos: 'verb' }, { text: 'der Esel', pos: 'noun' }, { text: 'ins Haus hinein', pos: 'adj_prep' }],
        distractors: [{ text: 'wartet', pos: 'verb' }, { text: 'aus dem Haus', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Fenster', cz: 'okno (střední rod)' }
      },
      {
        cz: 'V domě sedí u velkého stolu čtyři loupežníci.',
        de: [{ text: 'Im Haus', pos: 'adj_prep' }, { text: 'sitzen', pos: 'verb' }, { text: 'vier Räuber', pos: 'noun' }, { text: 'an einem großen Tisch', pos: 'noun' }],
        distractors: [{ text: 'stehen', pos: 'verb' }, { text: 'vier Bauern', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Räuber', cz: 'loupežník (mužský rod)' }
      },
      {
        cz: 'Na stole je spousta dobrého jídla pro všechny.',
        de: [{ text: 'Auf dem Tisch', pos: 'adj_prep' }, { text: 'steht', pos: 'verb' }, { text: 'viel gutes Essen', pos: 'noun' }, { text: 'für alle', pos: 'adj_prep' }],
        distractors: [{ text: 'liegt', pos: 'verb' }, { text: 'wenig', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Essen', cz: 'jídlo (střední rod)' }
      },
      {
        cz: 'Teď mají zvířata velký hlad.',
        de: [{ text: 'Jetzt', pos: 'adj_prep' }, { text: 'haben', pos: 'verb' }, { text: 'die Tiere', pos: 'noun' }, { text: 'großen Hunger', pos: 'noun' }],
        distractors: [{ text: 'sind', pos: 'verb' }, { text: 'Durst', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Hunger', cz: 'hlad (mužský rod)' }
      },
      {
        cz: 'Před oknem vymyslí přátelé plán.',
        de: [{ text: 'Vor dem Fenster', pos: 'adj_prep' }, { text: 'machen', pos: 'verb' }, { text: 'die Freunde', pos: 'noun' }, { text: 'einen Plan', pos: 'noun' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'ein Bild', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Plan', cz: 'plán (mužský rod)' }
      }
    ])
  },
  {
    id: 'p2-5',
    sectionId: 'sec-2',
    level: 'A2',
    title: '11. 📖 Koncert pro loupežníky',
    subtitle: 'Příběh: Brémští muzikanti (5/5) • inverze po čase a místě',
    xpReward: 35,
    wordsCount: 25,
    vocabRankRange: [955, 1000],
    exercises: buildExercisesForLevel('p2-5', 'A2', [
      {
        cz: 'Nejdřív se osel postaví k oknu.',
        de: [{ text: 'Zuerst', pos: 'adj_prep' }, { text: 'stellt sich', pos: 'verb' }, { text: 'der Esel', pos: 'noun' }, { text: 'ans Fenster', pos: 'adj_prep' }],
        distractors: [{ text: 'setzt sich', pos: 'verb' }, { text: 'ins Bett', pos: 'adj_prep' }]
      },
      {
        cz: 'Potom skočí pes na osla.',
        de: [{ text: 'Danach', pos: 'adj_prep' }, { text: 'springt', pos: 'verb' }, { text: 'der Hund', pos: 'noun' }, { text: 'auf den Esel', pos: 'noun' }],
        distractors: [{ text: 'schläft', pos: 'verb' }, { text: 'unter den Tisch', pos: 'noun' }]
      },
      {
        cz: 'Pak vyleze kočka na psa.',
        de: [{ text: 'Dann', pos: 'adj_prep' }, { text: 'klettert', pos: 'verb' }, { text: 'die Katze', pos: 'noun' }, { text: 'auf den Hund', pos: 'noun' }],
        distractors: [{ text: 'fällt', pos: 'verb' }, { text: 'vom Baum', pos: 'noun' }]
      },
      {
        cz: 'Nakonec vyletí kohout kočce na hlavu.',
        de: [{ text: 'Zum Schluss', pos: 'adj_prep' }, { text: 'fliegt', pos: 'verb' }, { text: 'der Hahn', pos: 'noun' }, { text: 'auf den Kopf der Katze', pos: 'noun' }],
        distractors: [{ text: 'läuft', pos: 'verb' }, { text: 'in den Wald', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Kopf', cz: 'hlava (mužský rod)' }
      },
      {
        cz: 'Na znamení spustí zvířata svou hudbu.',
        de: [{ text: 'Auf ein Zeichen', pos: 'adj_prep' }, { text: 'beginnen', pos: 'verb' }, { text: 'die Tiere', pos: 'noun' }, { text: 'ihre Musik', pos: 'noun' }],
        distractors: [{ text: 'beenden', pos: 'verb' }, { text: 'ihr Essen', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Musik', cz: 'hudba (ženský rod)' }
      },
      {
        cz: 'S velkým rámusem propadnou zvířata oknem do pokoje.',
        de: [{ text: 'Mit großem Krach', pos: 'adj_prep' }, { text: 'fallen', pos: 'verb' }, { text: 'die Tiere', pos: 'noun' }, { text: 'durch das Fenster ins Zimmer', pos: 'noun' }],
        distractors: [{ text: 'gehen', pos: 'verb' }, { text: 'durch die Tür', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Zimmer', cz: 'pokoj (střední rod)' }
      },
      {
        cz: 'Loupežníci hned plní strachu utečou do lesa.',
        de: [{ text: 'Sofort', pos: 'adj_prep' }, { text: 'rennen', pos: 'verb' }, { text: 'die Räuber', pos: 'noun' }, { text: 'voller Angst in den Wald', pos: 'adj_prep' }],
        distractors: [{ text: 'tanzen', pos: 'verb' }, { text: 'voller Freude', pos: 'adj_prep' }]
      },
      {
        cz: 'V noci se jeden loupežník potichu vrátí.',
        de: [{ text: 'In der Nacht', pos: 'adj_prep' }, { text: 'kommt', pos: 'verb' }, { text: 'ein Räuber', pos: 'noun' }, { text: 'leise zurück', pos: 'adj_prep' }],
        distractors: [{ text: 'geht', pos: 'verb' }, { text: 'laut', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Nacht', cz: 'noc (ženský rod)' }
      },
      {
        cz: 'Ve tmě mu kočka poškrábe obličej.',
        de: [{ text: 'Im Dunkeln', pos: 'adj_prep' }, { text: 'kratzt', pos: 'verb' }, { text: 'die Katze', pos: 'noun' }, { text: 'sein Gesicht', pos: 'noun' }],
        distractors: [{ text: 'küsst', pos: 'verb' }, { text: 'seine Hand', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Gesicht', cz: 'obličej (střední rod)' }
      },
      {
        cz: 'Od té noci bydlí zvířata šťastně v domě.',
        de: [{ text: 'Seit dieser Nacht', pos: 'adj_prep' }, { text: 'wohnen', pos: 'verb' }, { text: 'die Tiere', pos: 'noun' }, { text: 'glücklich im Haus', pos: 'adj_prep' }],
        distractors: [{ text: 'arbeiten', pos: 'verb' }, { text: 'traurig', pos: 'adj_prep' }]
      }
    ])
  },

  // ==========================================================================
  // SEKCE 3 (B1) – 5 ÚROVNÍ × 10 VĚT (VĚTNÝ RÁMEC A MODÁLNÍ SLOVESA)
  // ==========================================================================
  {
    id: 'l11',
    sectionId: 'sec-3',
    level: 'B1',
    title: '1. Modální slovesa v praxi',
    subtitle: 'Muset, moci a chtít s infinitivem na konci',
    xpReward: 35,
    wordsCount: 25,
    vocabRankRange: [1001, 1033],
    exercises: buildExercisesForLevel('l11', 'B1', [
      {
        cz: 'Dnes si musím (já) koupit jízdenku.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'heute eine Fahrkarte', pos: 'noun' }, { text: 'kaufen', pos: 'verb' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'morgen', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Fahrkarte', cz: 'jízdenka (ženský rod)' }
      },
      {
        cz: 'Můžeš (ty) mi prosím rychle pomoct.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'kannst', pos: 'verb' }, { text: 'mir bitte schnell', pos: 'adj_prep' }, { text: 'helfen', pos: 'verb' }],
        distractors: [{ text: 'fragen', pos: 'verb' }, { text: 'langsam', pos: 'adj_prep' }]
      },
      {
        cz: 'Chceme (my) mluvit plynule německy.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'wollen', pos: 'verb' }, { text: 'fließend Deutsch', pos: 'noun' }, { text: 'sprechen', pos: 'verb' }],
        distractors: [{ text: 'schreiben', pos: 'verb' }, { text: 'schlecht', pos: 'adj_prep' }]
      },
      {
        cz: 'Musí (on) dnes pracovat mnohem déle.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'heute viel länger', pos: 'adj_prep' }, { text: 'arbeiten', pos: 'verb' }],
        distractors: [{ text: 'schlafen', pos: 'verb' }, { text: 'kürzer', pos: 'adj_prep' }]
      },
      {
        cz: 'Můžeme (my) rezervovat větší stůl.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'können', pos: 'verb' }, { text: 'einen größeren Tisch', pos: 'noun' }, { text: 'reservieren', pos: 'verb' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'kleineren', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Tisch', cz: 'stůl (mužský rod)' }
      },
      {
        cz: 'Chce (ona) studovat v příštím roce v Berlíně.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'nächstes Jahr in Berlin', pos: 'adj_prep' }, { text: 'studieren', pos: 'verb' }],
        distractors: [{ text: 'reisen', pos: 'verb' }, { text: 'gestern', pos: 'adj_prep' }]
      },
      {
        cz: 'Nemusíš (ty) na mě dlouho čekat.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'musst', pos: 'verb' }, { text: 'nicht lange auf mich', pos: 'adj_prep' }, { text: 'warten', pos: 'verb' }],
        distractors: [{ text: 'rufen', pos: 'verb' }, { text: 'immer', pos: 'adj_prep' }]
      },
      {
        cz: 'Děti smějí odpoledne hrát na zahradě.',
        de: [{ text: 'Die Kinder', pos: 'noun' }, { text: 'dürfen', pos: 'verb' }, { text: 'am Nachmittag im Garten', pos: 'adj_prep' }, { text: 'spielen', pos: 'verb' }],
        distractors: [{ text: 'arbeiten', pos: 'verb' }, { text: 'im Büro', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Garten', cz: 'zahrada (mužský rod)' }
      },
      {
        cz: 'Měl bych (já) dnes zavolat svému bratrovi.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'sollte', pos: 'verb' }, { text: 'meinen Bruder heute', pos: 'noun' }, { text: 'anrufen', pos: 'verb' }],
        distractors: [{ text: 'besuchen', pos: 'verb' }, { text: 'Schwester', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Bruder', cz: 'bratr (mužský rod)' }
      },
      {
        cz: 'Hosté si chtějí objednat dezert.',
        de: [{ text: 'Die Gäste', pos: 'noun' }, { text: 'möchten', pos: 'verb' }, { text: 'einen Nachtisch', pos: 'noun' }, { text: 'bestellen', pos: 'verb' }],
        distractors: [{ text: 'kochen', pos: 'verb' }, { text: 'Rechnung', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Nachtisch', cz: 'dezert (mužský rod)' }
      }
    ])
  },
  {
    id: 'l12',
    sectionId: 'sec-3',
    level: 'B1',
    title: '2. Práce, kariéra a pohovor',
    subtitle: 'Profesní komunikace s větným rámcem',
    xpReward: 35,
    wordsCount: 25,
    vocabRankRange: [1034, 1066],
    exercises: buildExercisesForLevel('l12', 'B1', [
      {
        cz: 'Musím (já) připravit důležitou prezentaci.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'eine wichtige Präsentation', pos: 'noun' }, { text: 'vorbereiten', pos: 'verb' }],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'kurze', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Präsentation', cz: 'prezentace (ženský rod)' }
      },
      {
        cz: 'Uchazeč může okamžitě nastoupit do firmy.',
        de: [{ text: 'Der Bewerber', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'sofort in der Firma', pos: 'adj_prep' }, { text: 'anfangen', pos: 'verb' }],
        distractors: [{ text: 'aufhören', pos: 'verb' }, { text: 'Schule', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Bewerber', cz: 'uchazeč (mužský rod)' }
      },
      {
        cz: 'Chceme (my) tento projekt úspěšně dokončit.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'wollen', pos: 'verb' }, { text: 'dieses Projekt erfolgreich', pos: 'noun' }, { text: 'abschließen', pos: 'verb' }],
        distractors: [{ text: 'abbrechen', pos: 'verb' }, { text: 'langsam', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Projekt', cz: 'projekt (střední rod)' }
      },
      {
        cz: 'Manažer musí schválit nový rozpočet.',
        de: [{ text: 'Der Manager', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'das neue Budget', pos: 'noun' }, { text: 'genehmigen', pos: 'verb' }],
        distractors: [{ text: 'suchen', pos: 'verb' }, { text: 'alte', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Budget', cz: 'rozpočet (střední rod)' }
      },
      {
        cz: 'Můžete (Vy) nám poslat svůj životopis.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'können', pos: 'verb' }, { text: 'uns Ihren Lebenslauf', pos: 'noun' }, { text: 'schicken', pos: 'verb' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'Vertrag', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Lebenslauf', cz: 'životopis (mužský rod)' }
      },
      {
        cz: 'Kolegyně chce zítra pracovat z domova.',
        de: [{ text: 'Die Kollegin', pos: 'noun' }, { text: 'möchte', pos: 'verb' }, { text: 'morgen im Homeoffice', pos: 'adj_prep' }, { text: 'arbeiten', pos: 'verb' }],
        distractors: [{ text: 'reisen', pos: 'verb' }, { text: 'Urlaub', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Kollegin', cz: 'kolegyně (ženský rod)' }
      },
      {
        cz: 'Musíme (my) odpovědět všem našim klientům.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'müssen', pos: 'verb' }, { text: 'allen unseren Kunden', pos: 'noun' }, { text: 'antworten', pos: 'verb' }],
        distractors: [{ text: 'danken', pos: 'verb' }, { text: 'Nachbarn', pos: 'noun' }]
      },
      {
        cz: 'V této práci můžeš (ty) získat cenné zkušenosti.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'kannst', pos: 'verb' }, { text: 'hier wertvolle Erfahrungen', pos: 'noun' }, { text: 'sammeln', pos: 'verb' }],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'Probleme', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Erfahrung', cz: 'zkušenost (ženský rod)' }
      },
      {
        cz: 'Oddělení musí snížit celkové náklady.',
        de: [{ text: 'Die Abteilung', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'die gesamten Kosten', pos: 'noun' }, { text: 'senken', pos: 'verb' }],
        distractors: [{ text: 'erhöhen', pos: 'verb' }, { text: 'Preise', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Abteilung', cz: 'oddělení (ženský rod)' }
      },
      {
        cz: 'Chci (já) vést mezinárodní tým.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'ein internationales Team', pos: 'noun' }, { text: 'leiten', pos: 'verb' }],
        distractors: [{ text: 'suchen', pos: 'verb' }, { text: 'kleines', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Team', cz: 'tým (střední rod)' }
      }
    ])
  },
  {
    id: 'l13',
    sectionId: 'sec-3',
    level: 'B1',
    title: '3. Bydlení, stěhování a služby',
    subtitle: 'Zařizování domova a řemeslníci',
    xpReward: 40,
    wordsCount: 25,
    vocabRankRange: [1067, 1100],
    exercises: buildExercisesForLevel('l13', 'B1', [
      {
        cz: 'Musíme (my) zrekonstruovat celý obývací pokoj.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'müssen', pos: 'verb' }, { text: 'das ganze Wohnzimmer', pos: 'noun' }, { text: 'renovieren', pos: 'verb' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'Küche', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Wohnzimmer', cz: 'obývací pokoj (střední rod)' }
      },
      {
        cz: 'Nájemník musí platit nájem včas.',
        de: [{ text: 'Der Mieter', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'die Miete pünktlich', pos: 'noun' }, { text: 'bezahlen', pos: 'verb' }],
        distractors: [{ text: 'suchen', pos: 'verb' }, { text: 'Rechnung', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Miete', cz: 'nájem (ženský rod)' }
      },
      {
        cz: 'Chci (já) koupit novou pračku.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'möchte', pos: 'verb' }, { text: 'eine neue Waschmaschine', pos: 'noun' }, { text: 'kaufen', pos: 'verb' }],
        distractors: [{ text: 'reparieren', pos: 'verb' }, { text: 'Lampe', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Waschmaschine', cz: 'pračka (ženský rod)' }
      },
      {
        cz: 'Technik může opravit topení už zítra.',
        de: [{ text: 'Der Techniker', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'die Heizung schon morgen', pos: 'noun' }, { text: 'reparieren', pos: 'verb' }],
        distractors: [{ text: 'bestellen', pos: 'verb' }, { text: 'Fenster', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Heizung', cz: 'topení (ženský rod)' }
      },
      {
        cz: 'Můžeme (my) přestěhovat nábytek o víkendu.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'können', pos: 'verb' }, { text: 'die Möbel am Wochenende', pos: 'noun' }, { text: 'transportieren', pos: 'verb' }],
        distractors: [{ text: 'malen', pos: 'verb' }, { text: 'Bücher', pos: 'noun' }]
      },
      {
        cz: 'Pronajímatel chce dnes podepsat nájemní smlouvu.',
        de: [{ text: 'Der Vermieter', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'den Mietvertrag heute', pos: 'noun' }, { text: 'unterschreiben', pos: 'verb' }],
        distractors: [{ text: 'lesen', pos: 'verb' }, { text: 'Brief', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Mietvertrag', cz: 'nájemní smlouva (mužský rod)' }
      },
      {
        cz: 'Musíš (ty) večer zamknout sklepní dveře.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'musst', pos: 'verb' }, { text: 'die Kellertür abends', pos: 'noun' }, { text: 'abschließen', pos: 'verb' }],
        distractors: [{ text: 'öffnen', pos: 'verb' }, { text: 'Garten', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Tür', cz: 'dveře (ženský rod)' }
      },
      {
        cz: 'Sousedé chtějí zasadit na zahradě strom.',
        de: [{ text: 'Die Nachbarn', pos: 'noun' }, { text: 'wollen', pos: 'verb' }, { text: 'im Garten einen Baum', pos: 'noun' }, { text: 'pflanzen', pos: 'verb' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'Blumen', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Baum', cz: 'strom (mužský rod)' }
      },
      {
        cz: 'Nemohu (já) najít klíč od bytu.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'meinen Wohnungsschlüssel nicht', pos: 'noun' }, { text: 'finden', pos: 'verb' }],
        distractors: [{ text: 'suchen', pos: 'verb' }, { text: 'Tasche', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Schlüssel', cz: 'klíč (mužský rod)' }
      },
      {
        cz: 'Musíte (vy) hned nahlásit novou adresu.',
        de: [{ text: 'Ihr', pos: 'noun' }, { text: 'müsst', pos: 'verb' }, { text: 'die neue Adresse sofort', pos: 'noun' }, { text: 'melden', pos: 'verb' }],
        distractors: [{ text: 'schreiben', pos: 'verb' }, { text: 'Nummer', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Adresse', cz: 'adresa (ženský rod)' }
      }
    ])
  },
  {
    id: 'l14',
    sectionId: 'sec-3',
    level: 'B1',
    title: '4. Média, internet a technologie',
    subtitle: 'Digitální svět s modálními slovesy',
    xpReward: 40,
    wordsCount: 25,
    vocabRankRange: [1101, 1133],
    exercises: buildExercisesForLevel('l14', 'B1', [
      {
        cz: 'Musím (já) si změnit své bezpečné heslo.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'mein sicheres Passwort', pos: 'noun' }, { text: 'ändern', pos: 'verb' }],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'Konto', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Passwort', cz: 'heslo (střední rod)' }
      },
      {
        cz: 'Uživatel může přímo nahrát snímek obrazovky.',
        de: [{ text: 'Der Benutzer', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'ein Bildschirmfoto direkt', pos: 'noun' }, { text: 'hochladen', pos: 'verb' }],
        distractors: [{ text: 'löschen', pos: 'verb' }, { text: 'Musik', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Benutzer', cz: 'uživatel (mužský rod)' }
      },
      {
        cz: 'Chceme (my) vyzkoušet novou jazykovou aplikaci.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'wollen', pos: 'verb' }, { text: 'die neue Sprachapp', pos: 'noun' }, { text: 'testen', pos: 'verb' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'Zeitung', pos: 'noun' }]
      },
      {
        cz: 'Můžeš (ty) mi přeposlat ten důležitý soubor.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'kannst', pos: 'verb' }, { text: 'mir die wichtige Datei', pos: 'noun' }, { text: 'weiterleiten', pos: 'verb' }],
        distractors: [{ text: 'drucken', pos: 'verb' }, { text: 'Brief', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Datei', cz: 'soubor (ženský rod)' }
      },
      {
        cz: 'Programátor musí opravit nahlášenou chybu.',
        de: [{ text: 'Der Entwickler', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'den gemeldeten Fehler', pos: 'noun' }, { text: 'beheben', pos: 'verb' }],
        distractors: [{ text: 'suchen', pos: 'verb' }, { text: 'Computer', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Fehler', cz: 'chyba (mužský rod)' }
      },
      {
        cz: 'Studenti mohou využívat slovník zdarma.',
        de: [{ text: 'Die Studenten', pos: 'noun' }, { text: 'können', pos: 'verb' }, { text: 'das Wörterbuch kostenlos', pos: 'noun' }, { text: 'nutzen', pos: 'verb' }],
        distractors: [{ text: 'bezahlen', pos: 'verb' }, { text: 'Heft', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Wörterbuch', cz: 'slovník (střední rod)' }
      },
      {
        cz: 'Musíš (ty) pravidelně ukládat důležitá data.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'musst', pos: 'verb' }, { text: 'wichtige Daten regelmäßig', pos: 'noun' }, { text: 'speichern', pos: 'verb' }],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'Fotos', pos: 'noun' }]
      },
      {
        cz: 'Chce (ona) pracovat jako moderní webová designérka.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'möchte', pos: 'verb' }, { text: 'als moderne Webdesignerin', pos: 'noun' }, { text: 'arbeiten', pos: 'verb' }],
        distractors: [{ text: 'lernen', pos: 'verb' }, { text: 'Ärztin', pos: 'noun' }]
      },
      {
        cz: 'Nemůžeme (my) otevřít poškozený dokument.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'können', pos: 'verb' }, { text: 'das beschädigte Dokument nicht', pos: 'noun' }, { text: 'öffnen', pos: 'verb' }],
        distractors: [{ text: 'schließen', pos: 'verb' }, { text: 'Fenster', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Dokument', cz: 'dokument (střední rod)' }
      },
      {
        cz: 'Musím (já) dnes večer nabít telefon.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'mein Handy heute Abend', pos: 'noun' }, { text: 'aufladen', pos: 'verb' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'Auto', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Handy', cz: 'mobilní telefon (střední rod)' }
      }
    ])
  },
  {
    id: 'l15',
    sectionId: 'sec-3',
    level: 'B1',
    title: '5. Plány, přání a vzdělávání',
    subtitle: 'Osobní rozvoj a budoucí cíle',
    xpReward: 45,
    wordsCount: 25,
    vocabRankRange: [1134, 1166],
    exercises: buildExercisesForLevel('l15', 'B1', [
      {
        cz: 'Chci (já) na podzim složit jazykovou zkoušku.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'im Herbst die Sprachprüfung', pos: 'noun' }, { text: 'bestehen', pos: 'verb' }],
        distractors: [{ text: 'beginnen', pos: 'verb' }, { text: 'Schule', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Sprachprüfung', cz: 'jazyková zkouška (ženský rod)' }
      },
      {
        cz: 'Můžeme (my) navštěvovat nový večerní kurz.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'können', pos: 'verb' }, { text: 'einen neuen Abendkurs', pos: 'noun' }, { text: 'besuchen', pos: 'verb' }],
        distractors: [{ text: 'erklären', pos: 'verb' }, { text: 'Urlaub', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Kurs', cz: 'kurz (mužský rod)' }
      },
      {
        cz: 'Musíš (ty) každý den procvičovat nové věty.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'musst', pos: 'verb' }, { text: 'jeden Tag neue Sätze', pos: 'noun' }, { text: 'üben', pos: 'verb' }],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'Zahlen', pos: 'noun' }]
      },
      {
        cz: 'Moje dcera chce studovat medicínu v Německu.',
        de: [{ text: 'Meine Tochter', pos: 'noun' }, { text: 'möchte', pos: 'verb' }, { text: 'in Deutschland Medizin', pos: 'noun' }, { text: 'studieren', pos: 'verb' }],
        distractors: [{ text: 'arbeiten', pos: 'verb' }, { text: 'Musik', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Tochter', cz: 'dcera (ženský rod)' }
      },
      {
        cz: 'Může (on) snadno přeložit tento odborný článek.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'diesen Fachartikel leicht', pos: 'noun' }, { text: 'übersetzen', pos: 'verb' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'Roman', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Artikel', cz: 'článek (mužský rod)' }
      },
      {
        cz: 'Musíme (my) si brzy vybrat správné téma.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'müssen', pos: 'verb' }, { text: 'bald das richtige Thema', pos: 'noun' }, { text: 'auswählen', pos: 'verb' }],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'Problem', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Thema', cz: 'téma (střední rod)' }
      },
      {
        cz: 'Účastníci smějí kdykoli klást otevřené otázky.',
        de: [{ text: 'Die Teilnehmer', pos: 'noun' }, { text: 'dürfen', pos: 'verb' }, { text: 'jederzeit offene Fragen', pos: 'noun' }, { text: 'stellen', pos: 'verb' }],
        distractors: [{ text: 'beantworten', pos: 'verb' }, { text: 'Bücher', pos: 'noun' }]
      },
      {
        cz: 'Chceš (ty) získat mezinárodní certifikát.',
        de: [{ text: 'Du', pos: 'noun' }, { text: 'willst', pos: 'verb' }, { text: 'ein internationales Zertifikat', pos: 'noun' }, { text: 'erhalten', pos: 'verb' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'Ticket', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Zertifikat', cz: 'certifikát (střední rod)' }
      },
      {
        cz: 'Učitelka nám může doporučit dobrou literaturu.',
        de: [{ text: 'Die Lehrerin', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'uns gute Literatur', pos: 'noun' }, { text: 'empfehlen', pos: 'verb' }],
        distractors: [{ text: 'verbieten', pos: 'verb' }, { text: 'Musik', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Lehrerin', cz: 'učitelka (ženský rod)' }
      },
      {
        cz: 'Musím (já) si zopakovat nejdůležitější pravidla.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'die wichtigsten Regeln', pos: 'noun' }, { text: 'wiederholen', pos: 'verb' }],
        distractors: [{ text: 'schließen', pos: 'verb' }, { text: 'Wörter', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Regel', cz: 'pravidlo (ženský rod)' }
      }
    ])
  },
  // ==========================================================================
  // B1 – ROZŠÍŘENÍ: VEDLEJŠÍ VĚTY, PERFEKTUM, 3. PÁD, MNOŽNÉ ČÍSLO (5 ÚROVNÍ)
  // ==========================================================================
  {
    id: 'b1x-1',
    sectionId: 'sec-3',
    level: 'B1',
    title: '6. Protože: vedlejší věta s weil',
    subtitle: 'Sloveso na konec vedlejší věty',
    xpReward: 45,
    wordsCount: 25,
    vocabRankRange: [1167, 1200],
    exercises: buildExercisesForLevel('b1x-1', 'B1', [
      {
        cz: 'Zůstávám (já) dnes doma, protože jsem nemocný.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'bleibe', pos: 'verb' }, { text: 'heute zu Hause,', pos: 'adj_prep' }, { text: 'weil', pos: 'adj_prep' }, { text: 'ich', pos: 'noun' }, { text: 'krank', pos: 'adj_prep' }, { text: 'bin', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        formula: PATTERN_INFO.weil.formula,
        formulaLabel: PATTERN_INFO.weil.label,
        rule: PATTERN_INFO.weil.rule
      },
      {
        cz: 'Učí se (ona) německy, protože chce pracovat ve Vídni.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'lernt', pos: 'verb' }, { text: 'Deutsch,', pos: 'noun' }, { text: 'weil', pos: 'adj_prep' }, { text: 'sie', pos: 'noun' }, { text: 'in Wien', pos: 'adj_prep' }, { text: 'arbeiten', pos: 'verb' }, { text: 'will', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'wollen', pos: 'verb' }],
        formula: PATTERN_INFO.weil.formula,
        formulaLabel: PATTERN_INFO.weil.label,
        rule: PATTERN_INFO.weil.rule
      },
      {
        cz: 'Jdeme (my) pěšky, protože autobus nejede.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'gehen', pos: 'verb' }, { text: 'zu Fuß,', pos: 'adj_prep' }, { text: 'weil', pos: 'adj_prep' }, { text: 'der Bus', pos: 'noun' }, { text: 'nicht', pos: 'adj_prep' }, { text: 'fährt', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'fahren', pos: 'verb' }],
        formula: PATTERN_INFO.weil.formula,
        formulaLabel: PATTERN_INFO.weil.label,
        rule: PATTERN_INFO.weil.rule,
        articleNote: { article: 'der', noun: 'der Bus', cz: 'autobus (mužský rod)' }
      },
      {
        cz: 'Pije (on) kávu, protože je unavený.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'trinkt', pos: 'verb' }, { text: 'einen Kaffee,', pos: 'noun' }, { text: 'weil', pos: 'adj_prep' }, { text: 'er', pos: 'noun' }, { text: 'müde', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }],
        formula: PATTERN_INFO.weil.formula,
        formulaLabel: PATTERN_INFO.weil.label,
        rule: PATTERN_INFO.weil.rule
      },
      {
        cz: 'Kupuji (já) nový mobil, protože ten starý je rozbitý.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'kaufe', pos: 'verb' }, { text: 'ein neues Handy,', pos: 'noun' }, { text: 'weil', pos: 'adj_prep' }, { text: 'das alte', pos: 'noun' }, { text: 'kaputt', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'hat', pos: 'verb' }],
        formula: PATTERN_INFO.weil.formula,
        formulaLabel: PATTERN_INFO.weil.label,
        rule: PATTERN_INFO.weil.rule,
        articleNote: { article: 'das', noun: 'das Handy', cz: 'mobil (střední rod)' }
      },
      {
        cz: 'Těšíme se (my), protože babička brzy přijede.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'freuen uns,', pos: 'verb' }, { text: 'weil', pos: 'adj_prep' }, { text: 'die Oma', pos: 'noun' }, { text: 'bald', pos: 'adj_prep' }, { text: 'kommt', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'kommen', pos: 'verb' }],
        formula: PATTERN_INFO.weil.formula,
        formulaLabel: PATTERN_INFO.weil.label,
        rule: PATTERN_INFO.weil.rule
      },
      {
        cz: 'Dnes nemůžu (já) přijít, protože musím pracovat.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'heute nicht', pos: 'adj_prep' }, { text: 'kommen,', pos: 'verb' }, { text: 'weil', pos: 'adj_prep' }, { text: 'ich', pos: 'noun' }, { text: 'arbeiten', pos: 'verb' }, { text: 'muss', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'müssen', pos: 'verb' }],
        formula: PATTERN_INFO.weil.formula,
        formulaLabel: PATTERN_INFO.weil.label,
        rule: PATTERN_INFO.weil.rule
      },
      {
        cz: 'Otevírá (ona) okno, protože je v pokoji horko.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'öffnet', pos: 'verb' }, { text: 'das Fenster,', pos: 'noun' }, { text: 'weil', pos: 'adj_prep' }, { text: 'es im Zimmer', pos: 'noun' }, { text: 'heiß', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }],
        formula: PATTERN_INFO.weil.formula,
        formulaLabel: PATTERN_INFO.weil.label,
        rule: PATTERN_INFO.weil.rule,
        articleNote: { article: 'das', noun: 'das Fenster', cz: 'okno (střední rod)' }
      },
      {
        cz: 'Zítra jedeme (my) k moři, protože máme dovolenou.',
        de: [{ text: 'Morgen', pos: 'adj_prep' }, { text: 'fahren', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'ans Meer,', pos: 'adj_prep' }, { text: 'weil', pos: 'adj_prep' }, { text: 'wir', pos: 'noun' }, { text: 'Urlaub', pos: 'noun' }, { text: 'haben', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'hat', pos: 'verb' }],
        formula: PATTERN_INFO.weil.formula,
        formulaLabel: PATTERN_INFO.weil.label,
        rule: PATTERN_INFO.weil.rule,
        articleNote: { article: 'der', noun: 'der Urlaub', cz: 'dovolená (mužský rod)' }
      },
      {
        cz: 'Učím se (já) každý den slovíčka, protože chci složit zkoušku.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'lerne', pos: 'verb' }, { text: 'jeden Tag Vokabeln,', pos: 'noun' }, { text: 'weil', pos: 'adj_prep' }, { text: 'ich', pos: 'noun' }, { text: 'die Prüfung bestehen', pos: 'noun' }, { text: 'will', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'wollen', pos: 'verb' }],
        formula: PATTERN_INFO.weil.formula,
        formulaLabel: PATTERN_INFO.weil.label,
        rule: PATTERN_INFO.weil.rule,
        articleNote: { article: 'die', noun: 'die Prüfung', cz: 'zkouška (ženský rod)' }
      }
    ])
  },
  {
    id: 'b1x-2',
    sectionId: 'sec-3',
    level: 'B1',
    title: '7. Že: vedlejší věta s dass',
    subtitle: 'Myslím, že… / Vím, že…',
    xpReward: 45,
    wordsCount: 25,
    vocabRankRange: [1201, 1233],
    exercises: buildExercisesForLevel('b1x-2', 'B1', [
      {
        cz: 'Myslím (já), že ten film je dobrý.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'denke,', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: 'der Film', pos: 'noun' }, { text: 'gut', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        distractors: [{ text: 'weil', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }],
        formula: PATTERN_INFO.dass.formula,
        formulaLabel: PATTERN_INFO.dass.label,
        rule: PATTERN_INFO.dass.rule,
        articleNote: { article: 'der', noun: 'der Film', cz: 'film (mužský rod)' }
      },
      {
        cz: 'Ví (on), že zítra bude pršet.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'weiß,', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: 'es morgen', pos: 'noun' }, { text: 'regnet', pos: 'verb' }],
        distractors: [{ text: 'ob', pos: 'adj_prep' }, { text: 'regnen', pos: 'verb' }],
        formula: PATTERN_INFO.dass.formula,
        formulaLabel: PATTERN_INFO.dass.label,
        rule: PATTERN_INFO.dass.rule
      },
      {
        cz: 'Doufáme (my), že nám brzy napíšeš.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'hoffen,', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: 'du uns', pos: 'noun' }, { text: 'bald', pos: 'adj_prep' }, { text: 'schreibst', pos: 'verb' }],
        distractors: [{ text: 'weil', pos: 'adj_prep' }, { text: 'schreibt', pos: 'verb' }],
        formula: PATTERN_INFO.dass.formula,
        formulaLabel: PATTERN_INFO.dass.label,
        rule: PATTERN_INFO.dass.rule
      },
      {
        cz: 'Říká (ona), že nemá čas.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'sagt,', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: 'sie', pos: 'noun' }, { text: 'keine Zeit', pos: 'noun' }, { text: 'hat', pos: 'verb' }],
        distractors: [{ text: 'weil', pos: 'adj_prep' }, { text: 'haben', pos: 'verb' }],
        formula: PATTERN_INFO.dass.formula,
        formulaLabel: PATTERN_INFO.dass.label,
        rule: PATTERN_INFO.dass.rule,
        articleNote: { article: 'die', noun: 'die Zeit', cz: 'čas (ženský rod)' }
      },
      {
        cz: 'Je důležité, že se učíš každý den.',
        de: [{ text: 'Es', pos: 'noun' }, { text: 'ist wichtig,', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: 'du', pos: 'noun' }, { text: 'jeden Tag', pos: 'adj_prep' }, { text: 'lernst', pos: 'verb' }],
        distractors: [{ text: 'weil', pos: 'adj_prep' }, { text: 'lernt', pos: 'verb' }],
        formula: PATTERN_INFO.dass.formula,
        formulaLabel: PATTERN_INFO.dass.label,
        rule: PATTERN_INFO.dass.rule
      },
      {
        cz: 'Věřím (já), že to zvládneš.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'glaube,', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: 'du', pos: 'noun' }, { text: 'es', pos: 'noun' }, { text: 'schaffst', pos: 'verb' }],
        distractors: [{ text: 'weil', pos: 'adj_prep' }, { text: 'schaffen', pos: 'verb' }],
        formula: PATTERN_INFO.dass.formula,
        formulaLabel: PATTERN_INFO.dass.label,
        rule: PATTERN_INFO.dass.rule
      },
      {
        cz: 'Učitel vysvětluje, že sloveso stojí na konci.',
        de: [{ text: 'Der Lehrer', pos: 'noun' }, { text: 'erklärt,', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: 'das Verb', pos: 'noun' }, { text: 'am Ende', pos: 'adj_prep' }, { text: 'steht', pos: 'verb' }],
        distractors: [{ text: 'weil', pos: 'adj_prep' }, { text: 'stehen', pos: 'verb' }],
        formula: PATTERN_INFO.dass.formula,
        formulaLabel: PATTERN_INFO.dass.label,
        rule: PATTERN_INFO.dass.rule,
        articleNote: { article: 'das', noun: 'das Verb', cz: 'sloveso (střední rod)' }
      },
      {
        cz: 'Jsem (já) rád, že jsi tady.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'bin froh,', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: 'du', pos: 'noun' }, { text: 'hier', pos: 'adj_prep' }, { text: 'bist', pos: 'verb' }],
        distractors: [{ text: 'weil', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        formula: PATTERN_INFO.dass.formula,
        formulaLabel: PATTERN_INFO.dass.label,
        rule: PATTERN_INFO.dass.rule
      },
      {
        cz: 'Vím (já), že vlak má zpoždění.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'weiß,', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: 'der Zug', pos: 'noun' }, { text: 'Verspätung', pos: 'noun' }, { text: 'hat', pos: 'verb' }],
        distractors: [{ text: 'ob', pos: 'adj_prep' }, { text: 'haben', pos: 'verb' }],
        formula: PATTERN_INFO.dass.formula,
        formulaLabel: PATTERN_INFO.dass.label,
        rule: PATTERN_INFO.dass.rule,
        articleNote: { article: 'die', noun: 'die Verspätung', cz: 'zpoždění (ženský rod)' }
      },
      {
        cz: 'Šéf doufá, že projekt skončí včas.',
        de: [{ text: 'Der Chef', pos: 'noun' }, { text: 'hofft,', pos: 'verb' }, { text: 'dass', pos: 'adj_prep' }, { text: 'das Projekt', pos: 'noun' }, { text: 'pünktlich', pos: 'adj_prep' }, { text: 'endet', pos: 'verb' }],
        distractors: [{ text: 'weil', pos: 'adj_prep' }, { text: 'enden', pos: 'verb' }],
        formula: PATTERN_INFO.dass.formula,
        formulaLabel: PATTERN_INFO.dass.label,
        rule: PATTERN_INFO.dass.rule,
        articleNote: { article: 'das', noun: 'das Projekt', cz: 'projekt (střední rod)' }
      }
    ])
  },
  {
    id: 'b1x-3',
    sectionId: 'sec-3',
    level: 'B1',
    title: '8. Minulý čas: perfektum',
    subtitle: 'haben / sein na 2. místě, příčestí na konci',
    xpReward: 45,
    wordsCount: 25,
    vocabRankRange: [1234, 1266],
    exercises: buildExercisesForLevel('b1x-3', 'B1', [
      {
        cz: 'Včera jsem (já) koupil nový počítač.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'habe', pos: 'verb' }, { text: 'gestern einen neuen Computer', pos: 'noun' }, { text: 'gekauft', pos: 'verb' }],
        distractors: [{ text: 'bin', pos: 'verb' }, { text: 'kaufen', pos: 'verb' }],
        formula: B1X_INFO_PERF.formula,
        formulaLabel: B1X_INFO_PERF.label,
        rule: B1X_INFO_PERF.rule,
        articleNote: { article: 'der', noun: 'der Computer', cz: 'počítač (mužský rod)' }
      },
      {
        cz: 'Jeli jsme (my) vlakem do Prahy.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'sind', pos: 'verb' }, { text: 'mit dem Zug nach Prag', pos: 'adj_prep' }, { text: 'gefahren', pos: 'verb' }],
        distractors: [{ text: 'haben', pos: 'verb' }, { text: 'fahren', pos: 'verb' }],
        formula: B1X_INFO_PERF.formula,
        formulaLabel: B1X_INFO_PERF.label,
        rule: B1X_INFO_PERF.rule
      },
      {
        cz: 'Přečetla (ona) celou knihu.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'hat', pos: 'verb' }, { text: 'das ganze Buch', pos: 'noun' }, { text: 'gelesen', pos: 'verb' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'gelest', pos: 'verb' }],
        formula: B1X_INFO_PERF.formula,
        formulaLabel: B1X_INFO_PERF.label,
        rule: B1X_INFO_PERF.rule,
        articleNote: { article: 'das', noun: 'das Buch', cz: 'kniha (střední rod)' }
      },
      {
        cz: 'Kolega už ten e-mail napsal.',
        de: [{ text: 'Der Kollege', pos: 'noun' }, { text: 'hat', pos: 'verb' }, { text: 'die E-Mail schon', pos: 'noun' }, { text: 'geschrieben', pos: 'verb' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'geschreibt', pos: 'verb' }],
        formula: B1X_INFO_PERF.formula,
        formulaLabel: B1X_INFO_PERF.label,
        rule: B1X_INFO_PERF.rule
      },
      {
        cz: 'Dnes ráno jsem (já) vstal velmi brzy.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'bin', pos: 'verb' }, { text: 'heute Morgen sehr früh', pos: 'adj_prep' }, { text: 'aufgestanden', pos: 'verb' }],
        distractors: [{ text: 'habe', pos: 'verb' }, { text: 'aufgesteht', pos: 'verb' }],
        formula: B1X_INFO_PERF.formula,
        formulaLabel: B1X_INFO_PERF.label,
        rule: B1X_INFO_PERF.rule
      },
      {
        cz: 'Děti si celé odpoledne hrály na zahradě.',
        de: [{ text: 'Die Kinder', pos: 'noun' }, { text: 'haben', pos: 'verb' }, { text: 'den ganzen Nachmittag im Garten', pos: 'adj_prep' }, { text: 'gespielt', pos: 'verb' }],
        distractors: [{ text: 'sind', pos: 'verb' }, { text: 'spielen', pos: 'verb' }],
        formula: B1X_INFO_PERF.formula,
        formulaLabel: B1X_INFO_PERF.label,
        rule: B1X_INFO_PERF.rule,
        articleNote: { article: 'der', noun: 'der Garten', cz: 'zahrada (mužský rod)' }
      },
      {
        cz: 'Ve městě jsem (já) potkal starého kamaráda.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'habe', pos: 'verb' }, { text: 'in der Stadt einen alten Freund', pos: 'noun' }, { text: 'getroffen', pos: 'verb' }],
        distractors: [{ text: 'bin', pos: 'verb' }, { text: 'getrefft', pos: 'verb' }],
        formula: B1X_INFO_PERF.formula,
        formulaLabel: B1X_INFO_PERF.label,
        rule: B1X_INFO_PERF.rule
      },
      {
        cz: 'Babička přišla na návštěvu.',
        de: [{ text: 'Die Oma', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'zu Besuch', pos: 'adj_prep' }, { text: 'gekommen', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'gekommt', pos: 'verb' }],
        formula: B1X_INFO_PERF.formula,
        formulaLabel: B1X_INFO_PERF.label,
        rule: B1X_INFO_PERF.rule,
        articleNote: { article: 'der', noun: 'der Besuch', cz: 'návštěva (mužský rod)' }
      },
      {
        cz: 'Uvařili jsme (my) polévku.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'haben', pos: 'verb' }, { text: 'eine Suppe', pos: 'noun' }, { text: 'gekocht', pos: 'verb' }],
        distractors: [{ text: 'sind', pos: 'verb' }, { text: 'gekochen', pos: 'verb' }],
        formula: B1X_INFO_PERF.formula,
        formulaLabel: B1X_INFO_PERF.label,
        rule: B1X_INFO_PERF.rule,
        articleNote: { article: 'die', noun: 'die Suppe', cz: 'polévka (ženský rod)' }
      },
      {
        cz: 'Zůstal (on) dva dny v hotelu.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'zwei Tage im Hotel', pos: 'adj_prep' }, { text: 'geblieben', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'gebleibt', pos: 'verb' }],
        formula: B1X_INFO_PERF.formula,
        formulaLabel: B1X_INFO_PERF.label,
        rule: B1X_INFO_PERF.rule,
        articleNote: { article: 'das', noun: 'das Hotel', cz: 'hotel (střední rod)' }
      }
    ])
  },
  {
    id: 'b1x-4',
    sectionId: 'sec-3',
    level: 'B1',
    title: '9. Komu? 3. pád',
    subtitle: 'Nejdřív komu (3. pád), potom co (4. pád)',
    xpReward: 45,
    wordsCount: 25,
    vocabRankRange: [1267, 1300],
    exercises: buildExercisesForLevel('b1x-4', 'B1', [
      {
        cz: 'Dávám (já) dítěti jablko.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'gebe', pos: 'verb' }, { text: 'dem Kind', pos: 'noun' }, { text: 'einen Apfel', pos: 'noun' }],
        distractors: [{ text: 'das Kind', pos: 'noun' }, { text: 'gibt', pos: 'verb' }],
        formula: PATTERN_INFO.dat.formula,
        formulaLabel: PATTERN_INFO.dat.label,
        rule: PATTERN_INFO.dat.rule,
        articleNote: { article: 'der', noun: 'der Apfel', cz: 'jablko (mužský rod)' }
      },
      {
        cz: 'Ukazuje (on) turistům cestu.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'zeigt', pos: 'verb' }, { text: 'den Touristen', pos: 'noun' }, { text: 'den Weg', pos: 'noun' }],
        distractors: [{ text: 'die Touristen', pos: 'noun' }, { text: 'zeigen', pos: 'verb' }],
        formula: PATTERN_INFO.dat.formula,
        formulaLabel: PATTERN_INFO.dat.label,
        rule: PATTERN_INFO.dat.rule
      },
      {
        cz: 'Píšeme (my) babičce dopis.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'schreiben', pos: 'verb' }, { text: 'der Oma', pos: 'noun' }, { text: 'einen Brief', pos: 'noun' }],
        distractors: [{ text: 'die Oma', pos: 'noun' }, { text: 'schreibt', pos: 'verb' }],
        formula: PATTERN_INFO.dat.formula,
        formulaLabel: PATTERN_INFO.dat.label,
        rule: PATTERN_INFO.dat.rule,
        articleNote: { article: 'der', noun: 'der Brief', cz: 'dopis (mužský rod)' }
      },
      {
        cz: 'Kupuje (ona) svému synovi kolo.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'kauft', pos: 'verb' }, { text: 'ihrem Sohn', pos: 'noun' }, { text: 'ein Fahrrad', pos: 'noun' }],
        distractors: [{ text: 'ihren Sohn', pos: 'noun' }, { text: 'kaufen', pos: 'verb' }],
        formula: PATTERN_INFO.dat.formula,
        formulaLabel: PATTERN_INFO.dat.label,
        rule: PATTERN_INFO.dat.rule,
        articleNote: { article: 'das', noun: 'das Fahrrad', cz: 'kolo (střední rod)' }
      },
      {
        cz: 'Nosím (já) kolegyni kávu.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'bringe', pos: 'verb' }, { text: 'der Kollegin', pos: 'noun' }, { text: 'einen Kaffee', pos: 'noun' }],
        distractors: [{ text: 'die Kollegin', pos: 'noun' }, { text: 'bringt', pos: 'verb' }],
        formula: PATTERN_INFO.dat.formula,
        formulaLabel: PATTERN_INFO.dat.label,
        rule: PATTERN_INFO.dat.rule
      },
      {
        cz: 'Číšník podává hostovi jídelní lístek.',
        de: [{ text: 'Der Kellner', pos: 'noun' }, { text: 'gibt', pos: 'verb' }, { text: 'dem Gast', pos: 'noun' }, { text: 'die Speisekarte', pos: 'noun' }],
        distractors: [{ text: 'den Gast', pos: 'noun' }, { text: 'geben', pos: 'verb' }],
        formula: PATTERN_INFO.dat.formula,
        formulaLabel: PATTERN_INFO.dat.label,
        rule: PATTERN_INFO.dat.rule,
        articleNote: { article: 'die', noun: 'die Speisekarte', cz: 'jídelní lístek (ženský rod)' }
      },
      {
        cz: 'Půjčuji (já) kamarádovi své auto.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'leihe', pos: 'verb' }, { text: 'meinem Freund', pos: 'noun' }, { text: 'mein Auto', pos: 'noun' }],
        distractors: [{ text: 'meinen Freund', pos: 'noun' }, { text: 'leiht', pos: 'verb' }],
        formula: PATTERN_INFO.dat.formula,
        formulaLabel: PATTERN_INFO.dat.label,
        rule: PATTERN_INFO.dat.rule
      },
      {
        cz: 'Lékař dává pacientce lék.',
        de: [{ text: 'Der Arzt', pos: 'noun' }, { text: 'gibt', pos: 'verb' }, { text: 'der Patientin', pos: 'noun' }, { text: 'ein Medikament', pos: 'noun' }],
        distractors: [{ text: 'die Patientin', pos: 'noun' }, { text: 'gebt', pos: 'verb' }],
        formula: PATTERN_INFO.dat.formula,
        formulaLabel: PATTERN_INFO.dat.label,
        rule: PATTERN_INFO.dat.rule,
        articleNote: { article: 'das', noun: 'das Medikament', cz: 'lék (střední rod)' }
      },
      {
        cz: 'Vyprávíme (my) dětem pohádku.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'erzählen', pos: 'verb' }, { text: 'den Kindern', pos: 'noun' }, { text: 'ein Märchen', pos: 'noun' }],
        distractors: [{ text: 'die Kinder', pos: 'noun' }, { text: 'erzählt', pos: 'verb' }],
        formula: PATTERN_INFO.dat.formula,
        formulaLabel: PATTERN_INFO.dat.label,
        rule: PATTERN_INFO.dat.rule,
        articleNote: { article: 'das', noun: 'das Märchen', cz: 'pohádka (střední rod)' }
      },
      {
        cz: 'Učitel vysvětluje žákům pravidlo.',
        de: [{ text: 'Der Lehrer', pos: 'noun' }, { text: 'erklärt', pos: 'verb' }, { text: 'den Schülern', pos: 'noun' }, { text: 'die Regel', pos: 'noun' }],
        distractors: [{ text: 'die Schüler', pos: 'noun' }, { text: 'erklären', pos: 'verb' }],
        formula: PATTERN_INFO.dat.formula,
        formulaLabel: PATTERN_INFO.dat.label,
        rule: PATTERN_INFO.dat.rule,
        articleNote: { article: 'die', noun: 'die Regel', cz: 'pravidlo (ženský rod)' }
      }
    ])
  },
  {
    id: 'b1x-5',
    sectionId: 'sec-3',
    level: 'B1',
    title: '10. Množné číslo',
    subtitle: 'Plurál podstatných jmen a sloves',
    xpReward: 45,
    wordsCount: 25,
    vocabRankRange: [1301, 1333],
    exercises: buildExercisesForLevel('b1x-5', 'B1', [
      {
        cz: 'Děti musí udělat domácí úkoly.',
        de: [{ text: 'Die Kinder', pos: 'noun' }, { text: 'müssen', pos: 'verb' }, { text: 'ihre Hausaufgaben', pos: 'noun' }, { text: 'machen', pos: 'verb' }],
        distractors: [{ text: 'Die Kinds', pos: 'noun' }, { text: 'muss', pos: 'verb' }],
        formula: B1X_INFO_PL.formula,
        formulaLabel: B1X_INFO_PL.label,
        rule: B1X_INFO_PL.rule,
        articleNote: { article: 'das', noun: 'das Kind → die Kinder', cz: 'dítě → děti' }
      },
      {
        cz: 'Studenti si mohou v knihovně půjčit knihy.',
        de: [{ text: 'Die Studenten', pos: 'noun' }, { text: 'können', pos: 'verb' }, { text: 'in der Bibliothek Bücher', pos: 'noun' }, { text: 'ausleihen', pos: 'verb' }],
        distractors: [{ text: 'in der Bibliothek Buchs', pos: 'noun' }, { text: 'kann', pos: 'verb' }],
        formula: B1X_INFO_PL.formula,
        formulaLabel: B1X_INFO_PL.label,
        rule: B1X_INFO_PL.rule,
        articleNote: { article: 'das', noun: 'das Buch → die Bücher', cz: 'kniha → knihy' }
      },
      {
        cz: 'Ženy si chtějí koupit nové šaty.',
        de: [{ text: 'Die Frauen', pos: 'noun' }, { text: 'wollen', pos: 'verb' }, { text: 'neue Kleider', pos: 'noun' }, { text: 'kaufen', pos: 'verb' }],
        distractors: [{ text: 'neue Kleids', pos: 'noun' }, { text: 'will', pos: 'verb' }],
        formula: B1X_INFO_PL.formula,
        formulaLabel: B1X_INFO_PL.label,
        rule: B1X_INFO_PL.rule,
        articleNote: { article: 'das', noun: 'das Kleid → die Kleider', cz: 'šaty → šaty (víc kusů)' }
      },
      {
        cz: 'Musíme (my) umýt všechna okna.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'müssen', pos: 'verb' }, { text: 'alle Fenster', pos: 'noun' }, { text: 'putzen', pos: 'verb' }],
        distractors: [{ text: 'alle Fensters', pos: 'noun' }, { text: 'muss', pos: 'verb' }],
        formula: B1X_INFO_PL.formula,
        formulaLabel: B1X_INFO_PL.label,
        rule: B1X_INFO_PL.rule,
        articleNote: { article: 'das', noun: 'das Fenster → die Fenster', cz: 'okno → okna (stejný tvar)' }
      },
      {
        cz: 'Děti si chtějí hrát se psy.',
        de: [{ text: 'Die Kinder', pos: 'noun' }, { text: 'wollen', pos: 'verb' }, { text: 'mit den Hunden', pos: 'adj_prep' }, { text: 'spielen', pos: 'verb' }],
        distractors: [{ text: 'mit den Hunds', pos: 'adj_prep' }, { text: 'will', pos: 'verb' }],
        formula: B1X_INFO_PL.formula,
        formulaLabel: B1X_INFO_PL.label,
        rule: B1X_INFO_PL.rule,
        articleNote: { article: 'der', noun: 'der Hund → die Hunde', cz: 'pes → psi' }
      },
      {
        cz: 'Učitelky smějí dnes odejít dřív.',
        de: [{ text: 'Die Lehrerinnen', pos: 'noun' }, { text: 'dürfen', pos: 'verb' }, { text: 'heute früher', pos: 'adj_prep' }, { text: 'gehen', pos: 'verb' }],
        distractors: [{ text: 'Die Lehrerins', pos: 'noun' }, { text: 'darf', pos: 'verb' }],
        formula: B1X_INFO_PL.formula,
        formulaLabel: B1X_INFO_PL.label,
        rule: B1X_INFO_PL.rule,
        articleNote: { article: 'die', noun: 'die Lehrerin → die Lehrerinnen', cz: 'učitelka → učitelky' }
      },
      {
        cz: 'Turisté by chtěli navštívit muzea.',
        de: [{ text: 'Die Touristen', pos: 'noun' }, { text: 'möchten', pos: 'verb' }, { text: 'die Museen', pos: 'noun' }, { text: 'besuchen', pos: 'verb' }],
        distractors: [{ text: 'die Museums', pos: 'noun' }, { text: 'möchte', pos: 'verb' }],
        formula: B1X_INFO_PL.formula,
        formulaLabel: B1X_INFO_PL.label,
        rule: B1X_INFO_PL.rule,
        articleNote: { article: 'das', noun: 'das Museum → die Museen', cz: 'muzeum → muzea' }
      },
      {
        cz: 'Lékaři musí vyšetřit všechny pacienty.',
        de: [{ text: 'Die Ärzte', pos: 'noun' }, { text: 'müssen', pos: 'verb' }, { text: 'alle Patienten', pos: 'noun' }, { text: 'untersuchen', pos: 'verb' }],
        distractors: [{ text: 'Die Arzte', pos: 'noun' }, { text: 'muss', pos: 'verb' }],
        formula: B1X_INFO_PL.formula,
        formulaLabel: B1X_INFO_PL.label,
        rule: B1X_INFO_PL.rule,
        articleNote: { article: 'der', noun: 'der Arzt → die Ärzte', cz: 'lékař → lékaři' }
      },
      {
        cz: 'Moji rodiče chtějí prodat dva domy.',
        de: [{ text: 'Meine Eltern', pos: 'noun' }, { text: 'wollen', pos: 'verb' }, { text: 'zwei Häuser', pos: 'noun' }, { text: 'verkaufen', pos: 'verb' }],
        distractors: [{ text: 'zwei Hause', pos: 'noun' }, { text: 'will', pos: 'verb' }],
        formula: B1X_INFO_PL.formula,
        formulaLabel: B1X_INFO_PL.label,
        rule: B1X_INFO_PL.rule,
        articleNote: { article: 'das', noun: 'das Haus → die Häuser', cz: 'dům → domy' }
      },
      {
        cz: 'Sousedé mohou parkovat svá auta v garáži.',
        de: [{ text: 'Die Nachbarn', pos: 'noun' }, { text: 'können', pos: 'verb' }, { text: 'ihre Autos in der Garage', pos: 'noun' }, { text: 'parken', pos: 'verb' }],
        distractors: [{ text: 'ihre Auten in der Garage', pos: 'noun' }, { text: 'kann', pos: 'verb' }],
        formula: B1X_INFO_PL.formula,
        formulaLabel: B1X_INFO_PL.label,
        rule: B1X_INFO_PL.rule,
        articleNote: { article: 'das', noun: 'das Auto → die Autos', cz: 'auto → auta' }
      }
    ])
  },
  // ==========================================================================
  // B1 – PŘÍBĚH: KANNITVERSTAN (5 ÚROVNÍ × 10 VĚT)
  // ==========================================================================
  {
    id: 'p3-1',
    sectionId: 'sec-3',
    level: 'B1',
    title: '11. 📖 Cesta do Amsterdamu',
    subtitle: 'Příběh: Kannitverstan (1/5) • volně podle J. P. Hebela',
    xpReward: 45,
    wordsCount: 25,
    vocabRankRange: [1334, 1366],
    exercises: buildExercisesForLevel('p3-1', 'B1', [
      {
        cz: 'Mladý řemeslník chce vidět svět.',
        de: [{ text: 'Ein junger Handwerker', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'die Welt', pos: 'noun' }, { text: 'sehen', pos: 'verb' }],
        distractors: [{ text: 'hören', pos: 'verb' }, { text: 'das Dorf', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Handwerker', cz: 'řemeslník (mužský rod)' }
      },
      {
        cz: 'Rád by jel do Amsterdamu.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'möchte', pos: 'verb' }, { text: 'nach Amsterdam', pos: 'adj_prep' }, { text: 'fahren', pos: 'verb' }],
        distractors: [{ text: 'fliegen', pos: 'verb' }, { text: 'nach Berlin', pos: 'adj_prep' }]
      },
      {
        cz: 'Neumí mluvit holandsky.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'kein Niederländisch', pos: 'noun' }, { text: 'sprechen', pos: 'verb' }],
        distractors: [{ text: 'lesen', pos: 'verb' }, { text: 'kein Englisch', pos: 'noun' }]
      },
      {
        cz: 'Řemeslník musí jít dlouho pěšky.',
        de: [{ text: 'Der Handwerker', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'lange zu Fuß', pos: 'adj_prep' }, { text: 'gehen', pos: 'verb' }],
        distractors: [{ text: 'fahren', pos: 'verb' }, { text: 'kurz mit dem Zug', pos: 'adj_prep' }]
      },
      {
        cz: 'Chce objevit velké město.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'die große Stadt', pos: 'noun' }, { text: 'entdecken', pos: 'verb' }],
        distractors: [{ text: 'verlassen', pos: 'verb' }, { text: 'das kleine Dorf', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Stadt', cz: 'město (ženský rod)' }
      },
      {
        cz: 'Chce vidět ty spousty lodí.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'möchte', pos: 'verb' }, { text: 'die vielen Schiffe', pos: 'noun' }, { text: 'sehen', pos: 'verb' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'die alten Häuser', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Schiff', cz: 'loď (střední rod)' }
      },
      {
        cz: 'Muž si musí najít práci.',
        de: [{ text: 'Der Mann', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'eine Arbeit', pos: 'noun' }, { text: 'finden', pos: 'verb' }],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'eine Wohnung', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Arbeit', cz: 'práce (ženský rod)' }
      },
      {
        cz: 'Rád by si vydělal trochu peněz.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'möchte', pos: 'verb' }, { text: 'etwas Geld', pos: 'noun' }, { text: 'verdienen', pos: 'verb' }],
        distractors: [{ text: 'ausgeben', pos: 'verb' }, { text: 'viel Zeit', pos: 'noun' }]
      },
      {
        cz: 'Lidé mu nerozumějí.',
        de: [{ text: 'Die Leute', pos: 'noun' }, { text: 'können', pos: 'verb' }, { text: 'ihn nicht', pos: 'noun' }, { text: 'verstehen', pos: 'verb' }],
        distractors: [{ text: 'sehen', pos: 'verb' }, { text: 'uns nicht', pos: 'noun' }]
      },
      {
        cz: 'Musí se každý den hodně učit.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'jeden Tag viel', pos: 'adj_prep' }, { text: 'lernen', pos: 'verb' }],
        distractors: [{ text: 'schlafen', pos: 'verb' }, { text: 'jede Woche wenig', pos: 'adj_prep' }]
      }
    ])
  },
  {
    id: 'p3-2',
    sectionId: 'sec-3',
    level: 'B1',
    title: '12. 📖 Velký dům',
    subtitle: 'Příběh: Kannitverstan (2/5) • volně podle J. P. Hebela',
    xpReward: 45,
    wordsCount: 25,
    vocabRankRange: [1367, 1400],
    exercises: buildExercisesForLevel('p3-2', 'B1', [
      {
        cz: 'Uvidí nádherný dům.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'ein prächtiges Haus', pos: 'noun' }, { text: 'sehen', pos: 'verb' }],
        distractors: [{ text: 'bauen', pos: 'verb' }, { text: 'ein kleines Auto', pos: 'noun' }]
      },
      {
        cz: 'Chce poznat majitele.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'den Besitzer', pos: 'noun' }, { text: 'kennenlernen', pos: 'verb' }],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'den Nachbarn', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Besitzer', cz: 'majitel (mužský rod)' }
      },
      {
        cz: 'Musí se zeptat jednoho muže.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'einen Mann', pos: 'noun' }, { text: 'fragen', pos: 'verb' }],
        distractors: [{ text: 'rufen', pos: 'verb' }, { text: 'eine Frau', pos: 'noun' }]
      },
      {
        cz: 'Muž té otázce nerozumí.',
        de: [{ text: 'Der Mann', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'die Frage nicht', pos: 'noun' }, { text: 'verstehen', pos: 'verb' }],
        distractors: [{ text: 'beantworten', pos: 'verb' }, { text: 'die Antwort nicht', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Frage', cz: 'otázka (ženský rod)' }
      },
      {
        cz: 'Umí říct jen „Kannitverstan“.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'nur „Kannitverstan“', pos: 'noun' }, { text: 'sagen', pos: 'verb' }],
        distractors: [{ text: 'schreiben', pos: 'verb' }, { text: 'nur „Guten Tag“', pos: 'noun' }]
      },
      {
        cz: 'Řemeslník musí o tom jménu přemýšlet.',
        de: [{ text: 'Der Handwerker', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'über den Namen', pos: 'adj_prep' }, { text: 'nachdenken', pos: 'verb' }],
        distractors: [{ text: 'lachen', pos: 'verb' }, { text: 'über das Haus', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Name', cz: 'jméno (mužský rod)' }
      },
      {
        cz: 'Pan Kannitverstan musí být velmi bohatý.',
        de: [{ text: 'Herr Kannitverstan', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'sehr reich', pos: 'adj_prep' }, { text: 'sein', pos: 'verb' }],
        distractors: [{ text: 'werden', pos: 'verb' }, { text: 'sehr arm', pos: 'adj_prep' }]
      },
      {
        cz: 'Řemeslník si takový dům nikdy nemůže koupit.',
        de: [{ text: 'Der Handwerker', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'so ein Haus nie', pos: 'noun' }, { text: 'kaufen', pos: 'verb' }],
        distractors: [{ text: 'mieten', pos: 'verb' }, { text: 'so ein Schiff oft', pos: 'noun' }]
      },
      {
        cz: 'Musí myslet na svůj malý pokoj.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'an sein kleines Zimmer', pos: 'adj_prep' }, { text: 'denken', pos: 'verb' }],
        distractors: [{ text: 'gehen', pos: 'verb' }, { text: 'an seine große Küche', pos: 'adj_prep' }]
      },
      {
        cz: 'Už nechce být chudý.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'nicht mehr arm', pos: 'adj_prep' }, { text: 'sein', pos: 'verb' }],
        distractors: [{ text: 'haben', pos: 'verb' }, { text: 'nicht mehr reich', pos: 'adj_prep' }]
      }
    ])
  },
  {
    id: 'p3-3',
    sectionId: 'sec-3',
    level: 'B1',
    title: '13. 📖 Loď v přístavu',
    subtitle: 'Příběh: Kannitverstan (3/5) • volně podle J. P. Hebela',
    xpReward: 45,
    wordsCount: 25,
    vocabRankRange: [1401, 1433],
    exercises: buildExercisesForLevel('p3-3', 'B1', [
      {
        cz: 'Chce jít do přístavu.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'zum Hafen', pos: 'adj_prep' }, { text: 'gehen', pos: 'verb' }],
        distractors: [{ text: 'schwimmen', pos: 'verb' }, { text: 'zum Bahnhof', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der Hafen', cz: 'přístav (mužský rod)' }
      },
      {
        cz: 'Dělníci musí vyložit velkou loď.',
        de: [{ text: 'Die Arbeiter', pos: 'noun' }, { text: 'müssen', pos: 'verb' }, { text: 'ein großes Schiff', pos: 'noun' }, { text: 'entladen', pos: 'verb' }],
        distractors: [{ text: 'bauen', pos: 'verb' }, { text: 'ein kleines Boot', pos: 'noun' }]
      },
      {
        cz: 'Vidí bedny s kávou.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'Kisten mit Kaffee', pos: 'noun' }, { text: 'sehen', pos: 'verb' }],
        distractors: [{ text: 'trinken', pos: 'verb' }, { text: 'Flaschen mit Wein', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Kiste', cz: 'bedna (ženský rod)' }
      },
      {
        cz: 'Chce najít majitele lodi.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'den Besitzer des Schiffes', pos: 'noun' }, { text: 'finden', pos: 'verb' }],
        distractors: [{ text: 'fragen', pos: 'verb' }, { text: 'den Kapitän des Hafens', pos: 'noun' }]
      },
      {
        cz: 'Jeden dělník mu nemůže odpovědět.',
        de: [{ text: 'Ein Arbeiter', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'ihm keine Antwort', pos: 'noun' }, { text: 'geben', pos: 'verb' }],
        distractors: [{ text: 'nehmen', pos: 'verb' }, { text: 'ihm keine Frage', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Antwort', cz: 'odpověď (ženský rod)' }
      },
      {
        cz: 'Zase řekne jen „Kannitverstan“.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'wieder „Kannitverstan“', pos: 'noun' }, { text: 'sagen', pos: 'verb' }],
        distractors: [{ text: 'singen', pos: 'verb' }, { text: 'wieder „Hallo“', pos: 'noun' }]
      },
      {
        cz: 'Řemeslník tomu stěží věří.',
        de: [{ text: 'Der Handwerker', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'es kaum', pos: 'noun' }, { text: 'glauben', pos: 'verb' }],
        distractors: [{ text: 'sehen', pos: 'verb' }, { text: 'es oft', pos: 'noun' }]
      },
      {
        cz: 'Pan Kannitverstan musí vlastnit i tuhle loď.',
        de: [{ text: 'Herr Kannitverstan', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'auch dieses Schiff', pos: 'noun' }, { text: 'besitzen', pos: 'verb' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'auch dieses Haus', pos: 'noun' }]
      },
      {
        cz: 'Takový muž může každý den slavit.',
        de: [{ text: 'So ein Mann', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'jeden Tag ein Fest', pos: 'noun' }, { text: 'feiern', pos: 'verb' }],
        distractors: [{ text: 'arbeiten', pos: 'verb' }, { text: 'jede Nacht ein Buch', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Fest', cz: 'oslava (střední rod)' }
      },
      {
        cz: 'Chudý řemeslník chce raději jít domů.',
        de: [{ text: 'Der arme Handwerker', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'lieber nach Hause', pos: 'adj_prep' }, { text: 'gehen', pos: 'verb' }],
        distractors: [{ text: 'bleiben', pos: 'verb' }, { text: 'lieber im Hafen', pos: 'adj_prep' }]
      }
    ])
  },
  {
    id: 'p3-4',
    sectionId: 'sec-3',
    level: 'B1',
    title: '14. 📖 Pohřeb',
    subtitle: 'Příběh: Kannitverstan (4/5) • volně podle J. P. Hebela',
    xpReward: 45,
    wordsCount: 25,
    vocabRankRange: [1434, 1466],
    exercises: buildExercisesForLevel('p3-4', 'B1', [
      {
        cz: 'Musí jít kolem kostela.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'an einer Kirche', pos: 'adj_prep' }, { text: 'vorbeigehen', pos: 'verb' }],
        distractors: [{ text: 'wohnen', pos: 'verb' }, { text: 'in einer Schule', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Kirche', cz: 'kostel (ženský rod)' }
      },
      {
        cz: 'Mnoho lidí chce doprovodit zesnulého.',
        de: [{ text: 'Viele Menschen', pos: 'noun' }, { text: 'wollen', pos: 'verb' }, { text: 'einen Toten', pos: 'noun' }, { text: 'begleiten', pos: 'verb' }],
        distractors: [{ text: 'besuchen', pos: 'verb' }, { text: 'einen Freund', pos: 'noun' }]
      },
      {
        cz: 'Musí jít pomalu a tiše.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'müssen', pos: 'verb' }, { text: 'langsam und leise', pos: 'adj_prep' }, { text: 'gehen', pos: 'verb' }],
        distractors: [{ text: 'rennen', pos: 'verb' }, { text: 'schnell und laut', pos: 'adj_prep' }]
      },
      {
        cz: 'Řemeslník by rád zjistil jméno mrtvého.',
        de: [{ text: 'Der Handwerker', pos: 'noun' }, { text: 'möchte', pos: 'verb' }, { text: 'den Namen des Toten', pos: 'noun' }, { text: 'erfahren', pos: 'verb' }],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'das Haus des Mannes', pos: 'noun' }]
      },
      {
        cz: 'Chce se zeptat smutného muže.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'einen traurigen Mann', pos: 'noun' }, { text: 'fragen', pos: 'verb' }],
        distractors: [{ text: 'trösten', pos: 'verb' }, { text: 'eine fröhliche Frau', pos: 'noun' }]
      },
      {
        cz: 'Muž zase umí říct jen „Kannitverstan“.',
        de: [{ text: 'Der Mann', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'wieder nur „Kannitverstan“', pos: 'noun' }, { text: 'sagen', pos: 'verb' }],
        distractors: [{ text: 'lesen', pos: 'verb' }, { text: 'wieder nur „Danke“', pos: 'noun' }]
      },
      {
        cz: 'Řemeslník musí teď nahlas vzdychnout.',
        de: [{ text: 'Der Handwerker', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'jetzt laut', pos: 'adj_prep' }, { text: 'seufzen', pos: 'verb' }],
        distractors: [{ text: 'lachen', pos: 'verb' }, { text: 'jetzt leise', pos: 'adj_prep' }]
      },
      {
        cz: 'Ani bohatý Kannitverstan si nemůže své peníze vzít s sebou.',
        de: [{ text: 'Auch der reiche Kannitverstan', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'sein Geld nicht', pos: 'noun' }, { text: 'mitnehmen', pos: 'verb' }],
        distractors: [{ text: 'ausgeben', pos: 'verb' }, { text: 'sein Haus nicht', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Geld', cz: 'peníze (střední rod)' }
      },
      {
        cz: 'Teď musí ležet v malém hrobě.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'jetzt in einem kleinen Grab', pos: 'adj_prep' }, { text: 'liegen', pos: 'verb' }],
        distractors: [{ text: 'wohnen', pos: 'verb' }, { text: 'jetzt in einem großen Haus', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Grab', cz: 'hrob (střední rod)' }
      },
      {
        cz: 'Řemeslník už nechce být smutný.',
        de: [{ text: 'Der Handwerker', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'nicht mehr traurig', pos: 'adj_prep' }, { text: 'sein', pos: 'verb' }],
        distractors: [{ text: 'werden', pos: 'verb' }, { text: 'nicht mehr froh', pos: 'adj_prep' }]
      }
    ])
  },
  {
    id: 'p3-5',
    sectionId: 'sec-3',
    level: 'B1',
    title: '15. 📖 Ponaučení',
    subtitle: 'Příběh: Kannitverstan (5/5) • volně podle J. P. Hebela',
    xpReward: 45,
    wordsCount: 25,
    vocabRankRange: [1467, 1500],
    exercises: buildExercisesForLevel('p3-5', 'B1', [
      {
        cz: 'Smí být se svým životem spokojený.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'darf', pos: 'verb' }, { text: 'mit seinem Leben zufrieden', pos: 'adj_prep' }, { text: 'sein', pos: 'verb' }],
        distractors: [{ text: 'haben', pos: 'verb' }, { text: 'mit seiner Arbeit böse', pos: 'adj_prep' }]
      },
      {
        cz: 'I chudý člověk může žít šťastně.',
        de: [{ text: 'Ein armer Mann', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'auch glücklich', pos: 'adj_prep' }, { text: 'leben', pos: 'verb' }],
        distractors: [{ text: 'sterben', pos: 'verb' }, { text: 'auch traurig', pos: 'adj_prep' }]
      },
      {
        cz: 'Chce si užít svůj malý chléb.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'will', pos: 'verb' }, { text: 'sein kleines Brot', pos: 'noun' }, { text: 'genießen', pos: 'verb' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'seinen großen Kuchen', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Brot', cz: 'chléb (střední rod)' }
      },
      {
        cz: 'Rád by večer vesele zpíval.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'möchte', pos: 'verb' }, { text: 'am Abend fröhlich', pos: 'adj_prep' }, { text: 'singen', pos: 'verb' }],
        distractors: [{ text: 'weinen', pos: 'verb' }, { text: 'am Morgen traurig', pos: 'adj_prep' }]
      },
      {
        cz: 'Musí často myslet na Kannitverstana.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'oft an Kannitverstan', pos: 'adj_prep' }, { text: 'denken', pos: 'verb' }],
        distractors: [{ text: 'schreiben', pos: 'verb' }, { text: 'nie an seine Mutter', pos: 'adj_prep' }]
      },
      {
        cz: 'Člověk nemůže mít všechno.',
        de: [{ text: 'Man', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'nicht alles', pos: 'noun' }, { text: 'haben', pos: 'verb' }],
        distractors: [{ text: 'wissen', pos: 'verb' }, { text: 'immer nichts', pos: 'noun' }]
      },
      {
        cz: 'Řemeslník by se měl jazyk naučit lépe.',
        de: [{ text: 'Der Handwerker', pos: 'noun' }, { text: 'sollte', pos: 'verb' }, { text: 'eine Sprache besser', pos: 'noun' }, { text: 'lernen', pos: 'verb' }],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'ein Lied schneller', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Sprache', cz: 'jazyk (ženský rod)' }
      },
      {
        cz: 'Svou chybu nikdy nepochopí.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'seinen Fehler nie', pos: 'noun' }, { text: 'verstehen', pos: 'verb' }],
        distractors: [{ text: 'machen', pos: 'verb' }, { text: 'seine Arbeit oft', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Fehler', cz: 'chyba (mužský rod)' }
      },
      {
        cz: 'Tomu příběhu se smíme zasmát.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'dürfen', pos: 'verb' }, { text: 'über die Geschichte', pos: 'adj_prep' }, { text: 'lachen', pos: 'verb' }],
        distractors: [{ text: 'weinen', pos: 'verb' }, { text: 'über das Wetter', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Geschichte', cz: 'příběh (ženský rod)' }
      },
      {
        cz: 'Cizí jazyk bychom se měli naučit dobře.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'sollten', pos: 'verb' }, { text: 'eine Fremdsprache gut', pos: 'noun' }, { text: 'lernen', pos: 'verb' }],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'ein Kochbuch schnell', pos: 'noun' }]
      }
    ])
  },

  // ==========================================================================
  // SEKCE 4 (B2) – 5 ÚROVNÍ × 10 VĚT (POKROČILÁ STAVBA: INVERZE + RÁMEC)
  // ==========================================================================
  {
    id: 'l16',
    sectionId: 'sec-4',
    level: 'B2',
    title: '1. Obchodní jednání a smlouvy',
    subtitle: 'Inverze spojená s modálním rámcem',
    xpReward: 50,
    wordsCount: 30,
    vocabRankRange: [1501, 1533],
    exercises: buildExercisesForLevel('l16', 'B2', [
      {
        cz: 'Zítra můžeme (my) podepsat novou smlouvu.',
        de: [
          { text: 'Morgen', pos: 'adj_prep' },
          { text: 'können', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'den neuen Vertrag', pos: 'noun' },
          { text: 'unterschreiben', pos: 'verb' }
        ],
        distractors: [{ text: 'kündigen', pos: 'verb' }, { text: 'Rechnung', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Vertrag', cz: 'smlouva (mužský rod)' }
      },
      {
        cz: 'Před schůzkou musí (on) zkontrolovat všechny dokumenty.',
        de: [
          { text: 'Vor dem Treffen', pos: 'adj_prep' },
          { text: 'muss', pos: 'verb' },
          { text: 'er', pos: 'noun' },
          { text: 'alle Unterlagen', pos: 'noun' },
          { text: 'überprüfen', pos: 'verb' }
        ],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'Briefe', pos: 'noun' }]
      },
      {
        cz: 'Příští týden chceme (my) představit novou strategii.',
        de: [
          { text: 'Nächste Woche', pos: 'adj_prep' },
          { text: 'wollen', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'die neue Strategie', pos: 'noun' },
          { text: 'vorstellen', pos: 'verb' }
        ],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'Pause', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Strategie', cz: 'strategie (ženský rod)' }
      },
      {
        cz: 'V tomto případě musíme (my) dodržet stanovený termín.',
        de: [
          { text: 'In diesem Fall', pos: 'adj_prep' },
          { text: 'müssen', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'den festen Termin', pos: 'noun' },
          { text: 'einhalten', pos: 'verb' }
        ],
        distractors: [{ text: 'absagen', pos: 'verb' }, { text: 'Urlaub', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Termin', cz: 'termín (mužský rod)' }
      },
      {
        cz: 'Během jednání může (ona) navrhnout lepší podmínky.',
        de: [
          { text: 'Bei der Verhandlung', pos: 'adj_prep' },
          { text: 'kann', pos: 'verb' },
          { text: 'sie', pos: 'noun' },
          { text: 'bessere Bedingungen', pos: 'noun' },
          { text: 'vorschlagen', pos: 'verb' }
        ],
        distractors: [{ text: 'ablehnen', pos: 'verb' }, { text: 'Fehler', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Verhandlung', cz: 'jednání (ženský rod)' }
      },
      {
        cz: 'Dnes odpoledne musím (já) potvrdit velkou objednávku.',
        de: [
          { text: 'Heute Nachmittag', pos: 'adj_prep' },
          { text: 'muss', pos: 'verb' },
          { text: 'ich', pos: 'noun' },
          { text: 'die große Bestellung', pos: 'noun' },
          { text: 'bestätigen', pos: 'verb' }
        ],
        distractors: [{ text: 'suchen', pos: 'verb' }, { text: 'Frage', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Bestellung', cz: 'objednávka (ženský rod)' }
      },
      {
        cz: 'Po konzultaci mohou partneři schválit návrh.',
        de: [
          { text: 'Nach der Beratung', pos: 'adj_prep' },
          { text: 'können', pos: 'verb' },
          { text: 'die Partner', pos: 'noun' },
          { text: 'den Vorschlag', pos: 'noun' },
          { text: 'akzeptieren', pos: 'verb' }
        ],
        distractors: [{ text: 'verbieten', pos: 'verb' }, { text: 'Bericht', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Vorschlag', cz: 'návrh (mužský rod)' }
      },
      {
        cz: 'V naší pobočce chceme (my) rozšířit zákaznickou podporu.',
        de: [
          { text: 'In unserer Filiale', pos: 'adj_prep' },
          { text: 'wollen', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'den Kundenservice', pos: 'noun' },
          { text: 'erweitern', pos: 'verb' }
        ],
        distractors: [{ text: 'schließen', pos: 'verb' }, { text: 'Handel', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Filiale', cz: 'pobočka (ženský rod)' }
      },
      {
        cz: 'Do pátku musíš (ty) odevzdat finanční zprávu.',
        de: [
          { text: 'Bis Freitag', pos: 'adj_prep' },
          { text: 'musst', pos: 'verb' },
          { text: 'du', pos: 'noun' },
          { text: 'den Finanzbericht', pos: 'noun' },
          { text: 'abgeben', pos: 'verb' }
        ],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'Roman', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Bericht', cz: 'zpráva/výkaz (mužský rod)' }
      },
      {
        cz: 'Na konferenci může ředitel získat nové investory.',
        de: [
          { text: 'Auf der Konferenz', pos: 'adj_prep' },
          { text: 'kann', pos: 'verb' },
          { text: 'der Direktor', pos: 'noun' },
          { text: 'neue Investoren', pos: 'noun' },
          { text: 'gewinnen', pos: 'verb' }
        ],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'Schüler', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Konferenz', cz: 'konference (ženský rod)' }
      }
    ])
  },
  {
    id: 'l17',
    sectionId: 'sec-4',
    level: 'B2',
    title: '2. Argumentace, příčiny a důsledky',
    subtitle: 'Trotzdem, deshalb a pokročilá logika vět',
    xpReward: 50,
    wordsCount: 30,
    vocabRankRange: [1534, 1566],
    exercises: buildExercisesForLevel('l17', 'B2', [
      {
        cz: 'Přesto musíme (my) najít společné řešení.',
        de: [
          { text: 'Trotzdem', pos: 'adj_prep' },
          { text: 'müssen', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'eine gemeinsame Lösung', pos: 'noun' },
          { text: 'finden', pos: 'verb' }
        ],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'Problem', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Lösung', cz: 'řešení (ženský rod)' }
      },
      {
        cz: 'Proto chce (on) převzít plnou odpovědnost.',
        de: [
          { text: 'Deshalb', pos: 'adj_prep' },
          { text: 'will', pos: 'verb' },
          { text: 'er', pos: 'noun' },
          { text: 'die volle Verantwortung', pos: 'noun' },
          { text: 'übernehmen', pos: 'verb' }
        ],
        distractors: [{ text: 'ablehnen', pos: 'verb' }, { text: 'Meinung', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Verantwortung', cz: 'odpovědnost (ženský rod)' }
      },
      {
        cz: 'Kromě toho můžeme (my) předložit jasné důkazy.',
        de: [
          { text: 'Außerdem', pos: 'adj_prep' },
          { text: 'können', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'klare Beweise', pos: 'noun' },
          { text: 'vorlegen', pos: 'verb' }
        ],
        distractors: [{ text: 'verstecken', pos: 'verb' }, { text: 'Fragen', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Beweis', cz: 'důkaz (mužský rod)' }
      },
      {
        cz: 'Z tohoto důvodu musí komise návrh zamítnout.',
        de: [
          { text: 'Aus diesem Grund', pos: 'adj_prep' },
          { text: 'muss', pos: 'verb' },
          { text: 'die Kommission', pos: 'noun' },
          { text: 'den Antrag', pos: 'noun' },
          { text: 'ablehnen', pos: 'verb' }
        ],
        distractors: [{ text: 'feiern', pos: 'verb' }, { text: 'Urlaub', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Antrag', cz: 'žádost/návrh (mužský rod)' }
      },
      {
        cz: 'V diskusi dokáže (ona) přesvědčit každého oponenta.',
        de: [
          { text: 'In der Diskussion', pos: 'adj_prep' },
          { text: 'kann', pos: 'verb' },
          { text: 'sie', pos: 'noun' },
          { text: 'jeden Gegner', pos: 'noun' },
          { text: 'überzeugen', pos: 'verb' }
        ],
        distractors: [{ text: 'fragen', pos: 'verb' }, { text: 'Freund', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Diskussion', cz: 'diskuse (ženský rod)' }
      },
      {
        cz: 'Na druhé straně musíme (my) zvážit možná rizika.',
        de: [
          { text: 'Andererseits', pos: 'adj_prep' },
          { text: 'müssen', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'mögliche Risiken', pos: 'noun' },
          { text: 'berücksichtigen', pos: 'verb' }
        ],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'Chancen', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Risiko', cz: 'riziko (střední rod)' }
      },
      {
        cz: 'Přesto může tento krok přinést velkou výhodu.',
        de: [
          { text: 'Dennoch', pos: 'adj_prep' },
          { text: 'kann', pos: 'verb' },
          { text: 'dieser Schritt', pos: 'noun' },
          { text: 'einen großen Vorteil', pos: 'noun' },
          { text: 'bringen', pos: 'verb' }
        ],
        distractors: [{ text: 'nehmen', pos: 'verb' }, { text: 'Nachteil', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Vorteil', cz: 'výhoda (mužský rod)' }
      },
      {
        cz: 'Bezpochyby musím (já) toto rozhodnutí respektovat.',
        de: [
          { text: 'Zweifellos', pos: 'adj_prep' },
          { text: 'muss', pos: 'verb' },
          { text: 'ich', pos: 'noun' },
          { text: 'diese Entscheidung', pos: 'noun' },
          { text: 'respektieren', pos: 'verb' }
        ],
        distractors: [{ text: 'ändern', pos: 'verb' }, { text: 'Aufgabe', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Entscheidung', cz: 'rozhodnutí (ženský rod)' }
      },
      {
        cz: 'Současně chceme (my) porovnat oba názory.',
        de: [
          { text: 'Gleichzeitig', pos: 'adj_prep' },
          { text: 'wollen', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'beide Meinungen', pos: 'noun' },
          { text: 'vergleichen', pos: 'verb' }
        ],
        distractors: [{ text: 'verbieten', pos: 'verb' }, { text: 'Wörter', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Meinung', cz: 'názor (ženský rod)' }
      },
      {
        cz: 'Nakonec se musí každý účastník sám rozhodnout.',
        de: [
          { text: 'Schließlich', pos: 'adj_prep' },
          { text: 'muss', pos: 'verb' },
          { text: 'jeder Teilnehmer', pos: 'noun' },
          { text: 'selbst die Wahl', pos: 'noun' },
          { text: 'treffen', pos: 'verb' }
        ],
        distractors: [{ text: 'suchen', pos: 'verb' }, { text: 'Reise', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Wahl', cz: 'volba (ženský rod)' }
      }
    ])
  },
  {
    id: 'l18',
    sectionId: 'sec-4',
    level: 'B2',
    title: '3. Věda, výzkum a inovace',
    subtitle: 'Odborné vyjadřování a akademická němčina',
    xpReward: 55,
    wordsCount: 30,
    vocabRankRange: [1567, 1600],
    exercises: buildExercisesForLevel('l18', 'B2', [
      {
        cz: 'V laboratoři musejí vědci ověřit každou hypotézu.',
        de: [
          { text: 'Im Labor', pos: 'adj_prep' },
          { text: 'müssen', pos: 'verb' },
          { text: 'die Forscher', pos: 'noun' },
          { text: 'jede Hypothese', pos: 'noun' },
          { text: 'prüfen', pos: 'verb' }
        ],
        distractors: [{ text: 'glauben', pos: 'verb' }, { text: 'Zeitung', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Labor', cz: 'laboratoř (střední rod)' }
      },
      {
        cz: 'Díky této metodě můžeme (my) měřit výsledky.',
        de: [
          { text: 'Mit dieser Methode', pos: 'adj_prep' },
          { text: 'können', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'die Ergebnisse', pos: 'noun' },
          { text: 'messen', pos: 'verb' }
        ],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'Preise', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Ergebnis', cz: 'výsledek (střední rod)' }
      },
      {
        cz: 'Na univerzitě chce profesor zahájit nový výzkum.',
        de: [
          { text: 'An der Universität', pos: 'adj_prep' },
          { text: 'will', pos: 'verb' },
          { text: 'der Professor', pos: 'noun' },
          { text: 'die neue Forschung', pos: 'noun' },
          { text: 'starten', pos: 'verb' }
        ],
        distractors: [{ text: 'beenden', pos: 'verb' }, { text: 'Pause', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Forschung', cz: 'výzkum (ženský rod)' }
      },
      {
        cz: 'Podle studie může moderní technika urychlit analýzu.',
        de: [
          { text: 'Laut der Studie', pos: 'adj_prep' },
          { text: 'kann', pos: 'verb' },
          { text: 'moderne Technik', pos: 'noun' },
          { text: 'die Analyse', pos: 'noun' },
          { text: 'beschleunigen', pos: 'verb' }
        ],
        distractors: [{ text: 'verhindern', pos: 'verb' }, { text: 'Musik', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Studie', cz: 'studie (ženský rod)' }
      },
      {
        cz: 'V budoucnu budeme muset (my) chránit přírodní zdroje.',
        de: [
          { text: 'In Zukunft', pos: 'adj_prep' },
          { text: 'müssen', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'natürliche Ressourcen', pos: 'noun' },
          { text: 'schützen', pos: 'verb' }
        ],
        distractors: [{ text: 'verbrauchen', pos: 'verb' }, { text: 'Autos', pos: 'noun' }]
      },
      {
        cz: 'Během experimentu musí asistent zaznamenat všechna data.',
        de: [
          { text: 'Beim Experiment', pos: 'adj_prep' },
          { text: 'muss', pos: 'verb' },
          { text: 'der Assistent', pos: 'noun' },
          { text: 'alle Messdaten', pos: 'noun' },
          { text: 'dokumentieren', pos: 'verb' }
        ],
        distractors: [{ text: 'löschen', pos: 'verb' }, { text: 'Briefe', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Experiment', cz: 'experiment (střední rod)' }
      },
      {
        cz: 'V odborném časopise chtějí autoři publikovat článek.',
        de: [
          { text: 'In der Fachzeitschrift', pos: 'adj_prep' },
          { text: 'wollen', pos: 'verb' },
          { text: 'die Autoren', pos: 'noun' },
          { text: 'ihren Beitrag', pos: 'noun' },
          { text: 'veröffentlichen', pos: 'verb' }
        ],
        distractors: [{ text: 'verstecken', pos: 'verb' }, { text: 'Roman', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Beitrag', cz: 'příspěvek/článek (mužský rod)' }
      },
      {
        cz: 'Pomocí solární energie mohou moderní města snížit škodlivé emise.',
        de: [
          { text: 'Durch Solarenergie', pos: 'adj_prep' },
          { text: 'können', pos: 'verb' },
          { text: 'moderne Städte', pos: 'noun' },
          { text: 'schädliche Emissionen', pos: 'noun' },
          { text: 'reduzieren', pos: 'verb' }
        ],
        distractors: [{ text: 'erhöhen', pos: 'verb' }, { text: 'Steuern', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Energie', cz: 'energie (ženský rod)' }
      },
      {
        cz: 'Před publikací musí redakce zkontrolovat všechny zdroje.',
        de: [
          { text: 'Vor dem Druck', pos: 'adj_prep' },
          { text: 'muss', pos: 'verb' },
          { text: 'die Redaktion', pos: 'noun' },
          { text: 'sämtliche Quellen', pos: 'noun' },
          { text: 'kontrollieren', pos: 'verb' }
        ],
        distractors: [{ text: 'ignorieren', pos: 'verb' }, { text: 'Bilder', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Quelle', cz: 'zdroj (ženský rod)' }
      },
      {
        cz: 'Na kongresu můžeme (my) navázat novou spolupráci.',
        de: [
          { text: 'Beim Kongress', pos: 'adj_prep' },
          { text: 'können', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'neue Kooperationen', pos: 'noun' },
          { text: 'aufbauen', pos: 'verb' }
        ],
        distractors: [{ text: 'beenden', pos: 'verb' }, { text: 'Urlaub', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Kongress', cz: 'kongres (mužský rod)' }
      }
    ])
  },
  {
    id: 'l19',
    sectionId: 'sec-4',
    level: 'B2',
    title: '4. Společnost, právo a ekonomika',
    subtitle: 'Veřejná debata, pravidla a instituce',
    xpReward: 55,
    wordsCount: 30,
    vocabRankRange: [1601, 1633],
    exercises: buildExercisesForLevel('l19', 'B2', [
      {
        cz: 'Podle zákona musí každý občan dodržovat tato pravidla.',
        de: [
          { text: 'Laut Gesetz', pos: 'adj_prep' },
          { text: 'muss', pos: 'verb' },
          { text: 'jeder Bürger', pos: 'noun' },
          { text: 'diese Vorschriften', pos: 'noun' },
          { text: 'beachten', pos: 'verb' }
        ],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'Wünsche', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Gesetz', cz: 'zákon (střední rod)' }
      },
      {
        cz: 'V demokracii mohou voliči vyjádřit svůj názor.',
        de: [
          { text: 'In der Demokratie', pos: 'adj_prep' },
          { text: 'können', pos: 'verb' },
          { text: 'die Wähler', pos: 'noun' },
          { text: 'ihre Meinung', pos: 'noun' },
          { text: 'äußern', pos: 'verb' }
        ],
        distractors: [{ text: 'verbieten', pos: 'verb' }, { text: 'Rechnung', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Demokratie', cz: 'demokracie (ženský rod)' }
      },
      {
        cz: 'Kvůli inflaci musí mnoho domácností šetřit peníze.',
        de: [
          { text: 'Wegen der Inflation', pos: 'adj_prep' },
          { text: 'müssen', pos: 'verb' },
          { text: 'viele Haushalte', pos: 'noun' },
          { text: 'ihr Geld', pos: 'noun' },
          { text: 'sparen', pos: 'verb' }
        ],
        distractors: [{ text: 'ausgeben', pos: 'verb' }, { text: 'Zeit', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Geld', cz: 'peníze (střední rod)' }
      },
      {
        cz: 'V příštím roce chce vláda podpořit mladé rodiny.',
        de: [
          { text: 'Im nächsten Jahr', pos: 'adj_prep' },
          { text: 'will', pos: 'verb' },
          { text: 'die Regierung', pos: 'noun' },
          { text: 'junge Familien', pos: 'noun' },
          { text: 'unterstützen', pos: 'verb' }
        ],
        distractors: [{ text: 'ignorieren', pos: 'verb' }, { text: 'Touristen', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Regierung', cz: 'vláda (ženský rod)' }
      },
      {
        cz: 'Před soudem musí svědek mluvit naprostou pravdu.',
        de: [
          { text: 'Vor Gericht', pos: 'adj_prep' },
          { text: 'muss', pos: 'verb' },
          { text: 'der Zeuge', pos: 'noun' },
          { text: 'die reine Wahrheit', pos: 'noun' },
          { text: 'sagen', pos: 'verb' }
        ],
        distractors: [{ text: 'schweigen', pos: 'verb' }, { text: 'Geschichte', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Wahrheit', cz: 'pravda (ženský rod)' }
      },
      {
        cz: 'Na trhu mohou evropské firmy obchodovat se svým zbožím.',
        de: [
          { text: 'Auf dem Markt', pos: 'adj_prep' },
          { text: 'können', pos: 'verb' },
          { text: 'europäische Firmen', pos: 'noun' },
          { text: 'mit ihren Waren', pos: 'noun' },
          { text: 'handeln', pos: 'verb' }
        ],
        distractors: [{ text: 'schließen', pos: 'verb' }, { text: 'Urlaub', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Markt', cz: 'trh (mužský rod)' }
      },
      {
        cz: 'Při registraci musí uživatel potvrdit obchodní podmínky.',
        de: [
          { text: 'Bei der Registrierung', pos: 'adj_prep' },
          { text: 'muss', pos: 'verb' },
          { text: 'der Nutzer', pos: 'noun' },
          { text: 'die Bedingungen', pos: 'noun' },
          { text: 'bestätigen', pos: 'verb' }
        ],
        distractors: [{ text: 'löschen', pos: 'verb' }, { text: 'Nachricht', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Registrierung', cz: 'registrace (ženský rod)' }
      },
      {
        cz: 'Podle GDPR může každý občan požádat o výmaz dat.',
        de: [
          { text: 'Nach der DSGVO', pos: 'adj_prep' },
          { text: 'kann', pos: 'verb' },
          { text: 'jede Person', pos: 'noun' },
          { text: 'die Datenlöschung', pos: 'noun' },
          { text: 'verlangen', pos: 'verb' }
        ],
        distractors: [{ text: 'verbieten', pos: 'verb' }, { text: 'Rechnung', pos: 'noun' }]
      },
      {
        cz: 'V celé zemi chtějí odbory prosadit vyšší mzdy.',
        de: [
          { text: 'Im ganzen Land', pos: 'adj_prep' },
          { text: 'wollen', pos: 'verb' },
          { text: 'die Gewerkschaften', pos: 'noun' },
          { text: 'höhere Löhne', pos: 'noun' },
          { text: 'durchsetzen', pos: 'verb' }
        ],
        distractors: [{ text: 'senken', pos: 'verb' }, { text: 'Preise', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Land', cz: 'země (střední rod)' }
      },
      {
        cz: 'Bez souhlasu nesmí provozovatel předávat osobní údaje.',
        de: [
          { text: 'Ohne Zustimmung', pos: 'adj_prep' },
          { text: 'darf', pos: 'verb' },
          { text: 'der Betreiber', pos: 'noun' },
          { text: 'persönliche Daten nicht', pos: 'noun' },
          { text: 'weitergeben', pos: 'verb' }
        ],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'Bücher', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Zustimmung', cz: 'souhlas (ženský rod)' }
      }
    ])
  },
  {
    id: 'l20',
    sectionId: 'sec-4',
    level: 'B2',
    title: '5. Mistrovské souvětí a plynulá němčina',
    subtitle: 'Závěrečná výzva úrovně B2',
    xpReward: 60,
    wordsCount: 30,
    vocabRankRange: [1634, 1666],
    exercises: buildExercisesForLevel('l20', 'B2', [
      {
        cz: 'Díky každodennímu tréninku dokážu (já) plynule tvořit německé věty.',
        de: [
          { text: 'Durch tägliches Training', pos: 'adj_prep' },
          { text: 'kann', pos: 'verb' },
          { text: 'ich', pos: 'noun' },
          { text: 'deutsche Sätze fließend', pos: 'noun' },
          { text: 'bilden', pos: 'verb' }
        ],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'langsam', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Training', cz: 'trénink (střední rod)' }
      },
      {
        cz: 'V mezinárodní firmě můžeš (ty) uplatnit své jazykové znalosti.',
        de: [
          { text: 'Im internationalen Konzern', pos: 'adj_prep' },
          { text: 'kannst', pos: 'verb' },
          { text: 'du', pos: 'noun' },
          { text: 'deine Sprachkenntnisse', pos: 'noun' },
          { text: 'anwenden', pos: 'verb' }
        ],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'Urlaub', pos: 'noun' }]
      },
      {
        cz: 'Navzdory překážkám chceme (my) dosáhnout našeho společného cíle.',
        de: [
          { text: 'Trotz aller Hindernisse', pos: 'adj_prep' },
          { text: 'wollen', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'unser gemeinsames Ziel', pos: 'noun' },
          { text: 'erreichen', pos: 'verb' }
        ],
        distractors: [{ text: 'aufgeben', pos: 'verb' }, { text: 'Anfang', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Ziel', cz: 'cíl (střední rod)' }
      },
      {
        cz: 'Na vysoké úrovni musí mluvčí rozlišovat jemné významy.',
        de: [
          { text: 'Auf hohem Niveau', pos: 'adj_prep' },
          { text: 'muss', pos: 'verb' },
          { text: 'der Sprecher', pos: 'noun' },
          { text: 'feine Bedeutungen', pos: 'noun' },
          { text: 'unterscheiden', pos: 'verb' }
        ],
        distractors: [{ text: 'ignorieren', pos: 'verb' }, { text: 'Zahlen', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Niveau', cz: 'úroveň (střední rod)' }
      },
      {
        cz: 'Během pobytu si může (ona) výrazně zlepšit výslovnost.',
        de: [
          { text: 'Während des Aufenthalts', pos: 'adj_prep' },
          { text: 'kann', pos: 'verb' },
          { text: 'sie', pos: 'noun' },
          { text: 'ihre Aussprache deutlich', pos: 'noun' },
          { text: 'verbessern', pos: 'verb' }
        ],
        distractors: [{ text: 'verschlechtern', pos: 'verb' }, { text: 'Rechnung', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Aussprache', cz: 'výslovnost (ženský rod)' }
      },
      {
        cz: 'V odborné debatě musíme (my) vždy věcně argumentovat.',
        de: [
          { text: 'In der Fachdebatte', pos: 'adj_prep' },
          { text: 'müssen', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'immer sachlich', pos: 'adj_prep' },
          { text: 'argumentieren', pos: 'verb' }
        ],
        distractors: [{ text: 'schweigen', pos: 'verb' }, { text: 'laut', pos: 'adj_prep' }]
      },
      {
        cz: 'Po zkoušce může (on) získat lepší pozici.',
        de: [
          { text: 'Nach der Prüfung', pos: 'adj_prep' },
          { text: 'kann', pos: 'verb' },
          { text: 'er', pos: 'noun' },
          { text: 'eine bessere Position', pos: 'noun' },
          { text: 'bekommen', pos: 'verb' }
        ],
        distractors: [{ text: 'suchen', pos: 'verb' }, { text: 'Wohnung', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Position', cz: 'pozice (ženský rod)' }
      },
      {
        cz: 'S vizuálními vzorci dokáže každý student zvládnout německý slovosled.',
        de: [
          { text: 'Mit visuellen Mustern', pos: 'adj_prep' },
          { text: 'kann', pos: 'verb' },
          { text: 'jeder Student', pos: 'noun' },
          { text: 'den deutschen Satzbau', pos: 'noun' },
          { text: 'meistern', pos: 'verb' }
        ],
        distractors: [{ text: 'fürchten', pos: 'verb' }, { text: 'Roman', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Satzbau', cz: 'stavba věty (mužský rod)' }
      },
      {
        cz: 'V každé situaci chceme (my) komunikovat zdvořile a přesně.',
        de: [
          { text: 'In jeder Situation', pos: 'adj_prep' },
          { text: 'wollen', pos: 'verb' },
          { text: 'wir', pos: 'noun' },
          { text: 'höflich und präzise', pos: 'adj_prep' },
          { text: 'kommunizieren', pos: 'verb' }
        ],
        distractors: [{ text: 'warten', pos: 'verb' }, { text: 'spät', pos: 'adj_prep' }],
        articleNote: { article: 'die', noun: 'die Situation', cz: 'situace (ženský rod)' }
      },
      {
        cz: 'Nyní můžete (Vy) ovládat celou slovní zásobu.',
        de: [
          { text: 'Jetzt', pos: 'adj_prep' },
          { text: 'können', pos: 'verb' },
          { text: 'Sie', pos: 'noun' },
          { text: 'den gesamten Wortschatz', pos: 'noun' },
          { text: 'beherrschen', pos: 'verb' }
        ],
        distractors: [{ text: 'beginnen', pos: 'verb' }, { text: 'Anfang', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Wortschatz', cz: 'slovní zásoba (mužský rod)' }
      }
    ])
  },
  // ==========================================================================
  // B2 – ROZŠÍŘENÍ: PASIVUM, KONJUNKTIV II, VZTAŽNÉ VĚTY, UM…ZU, OBWOHL (5 ÚROVNÍ)
  // ==========================================================================
  {
    id: 'b2x-1',
    sectionId: 'sec-4',
    level: 'B2',
    title: '6. Trpný rod: werden + příčestí',
    subtitle: 'Co se děje, ne kdo to dělá',
    xpReward: 60,
    wordsCount: 30,
    vocabRankRange: [1667, 1700],
    exercises: buildExercisesForLevel('b2x-1', 'B2', [
      {
        cz: 'Dnes se schvaluje nový zákon.',
        de: [{ text: 'Heute', pos: 'adj_prep' }, { text: 'wird', pos: 'verb' }, { text: 'das neue Gesetz', pos: 'noun' }, { text: 'beschlossen', pos: 'verb' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'beschließt', pos: 'verb' }],
        formula: B2X_INFO_PASSIV.formula,
        formulaLabel: B2X_INFO_PASSIV.label,
        rule: B2X_INFO_PASSIV.rule,
        articleNote: { article: 'das', noun: 'das Gesetz', cz: 'zákon (střední rod)' }
      },
      {
        cz: 'Momentálně se opravuje most.',
        de: [{ text: 'Im Moment', pos: 'adj_prep' }, { text: 'wird', pos: 'verb' }, { text: 'die Brücke', pos: 'noun' }, { text: 'repariert', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'reparieren', pos: 'verb' }],
        formula: B2X_INFO_PASSIV.formula,
        formulaLabel: B2X_INFO_PASSIV.label,
        rule: B2X_INFO_PASSIV.rule,
        articleNote: { article: 'die', noun: 'die Brücke', cz: 'most (ženský rod)' }
      },
      {
        cz: 'Každý rok se vysadí tisíce stromů.',
        de: [{ text: 'Jedes Jahr', pos: 'adj_prep' }, { text: 'werden', pos: 'verb' }, { text: 'tausende Bäume', pos: 'noun' }, { text: 'gepflanzt', pos: 'verb' }],
        distractors: [{ text: 'wird', pos: 'verb' }, { text: 'gepflanzen', pos: 'verb' }],
        formula: B2X_INFO_PASSIV.formula,
        formulaLabel: B2X_INFO_PASSIV.label,
        rule: B2X_INFO_PASSIV.rule
      },
      {
        cz: 'V této továrně se vyrábějí auta.',
        de: [{ text: 'In dieser Fabrik', pos: 'adj_prep' }, { text: 'werden', pos: 'verb' }, { text: 'Autos', pos: 'noun' }, { text: 'produziert', pos: 'verb' }],
        distractors: [{ text: 'wird', pos: 'verb' }, { text: 'produzieren', pos: 'verb' }],
        formula: B2X_INFO_PASSIV.formula,
        formulaLabel: B2X_INFO_PASSIV.label,
        rule: B2X_INFO_PASSIV.rule,
        articleNote: { article: 'die', noun: 'die Fabrik', cz: 'továrna (ženský rod)' }
      },
      {
        cz: 'Po jídle se uklidí stůl.',
        de: [{ text: 'Nach dem Essen', pos: 'adj_prep' }, { text: 'wird', pos: 'verb' }, { text: 'der Tisch', pos: 'noun' }, { text: 'abgeräumt', pos: 'verb' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'abräumen', pos: 'verb' }],
        formula: B2X_INFO_PASSIV.formula,
        formulaLabel: B2X_INFO_PASSIV.label,
        rule: B2X_INFO_PASSIV.rule,
        articleNote: { article: 'der', noun: 'der Tisch', cz: 'stůl (mužský rod)' }
      },
      {
        cz: 'U nás se hodně mluví německy.',
        de: [{ text: 'Bei uns', pos: 'adj_prep' }, { text: 'wird', pos: 'verb' }, { text: 'viel Deutsch', pos: 'noun' }, { text: 'gesprochen', pos: 'verb' }],
        distractors: [{ text: 'werden', pos: 'verb' }, { text: 'gesprecht', pos: 'verb' }],
        formula: B2X_INFO_PASSIV.formula,
        formulaLabel: B2X_INFO_PASSIV.label,
        rule: B2X_INFO_PASSIV.rule
      },
      {
        cz: 'V pátek bude zveřejněn výsledek.',
        de: [{ text: 'Am Freitag', pos: 'adj_prep' }, { text: 'wird', pos: 'verb' }, { text: 'das Ergebnis', pos: 'noun' }, { text: 'veröffentlicht', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'veröffentlichen', pos: 'verb' }],
        formula: B2X_INFO_PASSIV.formula,
        formulaLabel: B2X_INFO_PASSIV.label,
        rule: B2X_INFO_PASSIV.rule,
        articleNote: { article: 'das', noun: 'das Ergebnis', cz: 'výsledek (střední rod)' }
      },
      {
        cz: 'O tomto tématu se diskutuje už léta.',
        de: [{ text: 'Seit Jahren', pos: 'adj_prep' }, { text: 'wird', pos: 'verb' }, { text: 'über dieses Thema', pos: 'adj_prep' }, { text: 'diskutiert', pos: 'verb' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'diskutieren', pos: 'verb' }],
        formula: B2X_INFO_PASSIV.formula,
        formulaLabel: B2X_INFO_PASSIV.label,
        rule: B2X_INFO_PASSIV.rule,
        articleNote: { article: 'das', noun: 'das Thema', cz: 'téma (střední rod)' }
      },
      {
        cz: 'Zítra se nainstaluje nový software.',
        de: [{ text: 'Morgen', pos: 'adj_prep' }, { text: 'wird', pos: 'verb' }, { text: 'die neue Software', pos: 'noun' }, { text: 'installiert', pos: 'verb' }],
        distractors: [{ text: 'werden', pos: 'verb' }, { text: 'installieren', pos: 'verb' }],
        formula: B2X_INFO_PASSIV.formula,
        formulaLabel: B2X_INFO_PASSIV.label,
        rule: B2X_INFO_PASSIV.rule,
        articleNote: { article: 'die', noun: 'die Software', cz: 'software (ženský rod)' }
      },
      {
        cz: 'V Německu se třídí odpad.',
        de: [{ text: 'In Deutschland', pos: 'adj_prep' }, { text: 'wird', pos: 'verb' }, { text: 'der Müll', pos: 'noun' }, { text: 'getrennt', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'trennen', pos: 'verb' }],
        formula: B2X_INFO_PASSIV.formula,
        formulaLabel: B2X_INFO_PASSIV.label,
        rule: B2X_INFO_PASSIV.rule,
        articleNote: { article: 'der', noun: 'der Müll', cz: 'odpad (mužský rod)' }
      }
    ])
  },
  {
    id: 'b2x-2',
    sectionId: 'sec-4',
    level: 'B2',
    title: '7. Kdyby…: podmiňovací způsob',
    subtitle: 'würde, könnte, sollte, hätte, wäre',
    xpReward: 60,
    wordsCount: 30,
    vocabRankRange: [1701, 1733],
    exercises: buildExercisesForLevel('b2x-2', 'B2', [
      {
        cz: 'Na tvém místě bych (já) ten byt nekupoval.',
        de: [{ text: 'An deiner Stelle', pos: 'adj_prep' }, { text: 'würde', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'die Wohnung nicht', pos: 'noun' }, { text: 'kaufen', pos: 'verb' }],
        distractors: [{ text: 'werde', pos: 'verb' }, { text: 'gekauft', pos: 'verb' }],
        formula: B2X_INFO_KONJ.formula,
        formulaLabel: B2X_INFO_KONJ.label,
        rule: B2X_INFO_KONJ.rule,
        articleNote: { article: 'die', noun: 'die Wohnung', cz: 'byt (ženský rod)' }
      },
      {
        cz: 'S více časem bychom (my) mohli cestovat častěji.',
        de: [{ text: 'Mit mehr Zeit', pos: 'adj_prep' }, { text: 'könnten', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'öfter', pos: 'adj_prep' }, { text: 'reisen', pos: 'verb' }],
        distractors: [{ text: 'können', pos: 'verb' }, { text: 'reist', pos: 'verb' }],
        formula: B2X_INFO_KONJ.formula,
        formulaLabel: B2X_INFO_KONJ.label,
        rule: B2X_INFO_KONJ.rule
      },
      {
        cz: 'V takovém případě bys (ty) měl zavolat lékaře.',
        de: [{ text: 'In so einem Fall', pos: 'adj_prep' }, { text: 'solltest', pos: 'verb' }, { text: 'du', pos: 'noun' }, { text: 'einen Arzt', pos: 'noun' }, { text: 'anrufen', pos: 'verb' }],
        distractors: [{ text: 'sollst', pos: 'verb' }, { text: 'rufst', pos: 'verb' }],
        formula: B2X_INFO_KONJ.formula,
        formulaLabel: B2X_INFO_KONJ.label,
        rule: B2X_INFO_KONJ.rule
      },
      {
        cz: 'Zítra bych (já) si rád promluvil se šéfem.',
        de: [{ text: 'Morgen', pos: 'adj_prep' }, { text: 'würde', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'gern mit dem Chef', pos: 'adj_prep' }, { text: 'sprechen', pos: 'verb' }],
        distractors: [{ text: 'werde', pos: 'verb' }, { text: 'spreche', pos: 'verb' }],
        formula: B2X_INFO_KONJ.formula,
        formulaLabel: B2X_INFO_KONJ.label,
        rule: B2X_INFO_KONJ.rule
      },
      {
        cz: 'Bez tvé pomoci bych (já) to nezvládl.',
        de: [{ text: 'Ohne deine Hilfe', pos: 'adj_prep' }, { text: 'hätte', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'es nicht', pos: 'noun' }, { text: 'geschafft', pos: 'verb' }],
        distractors: [{ text: 'habe', pos: 'verb' }, { text: 'schaffen', pos: 'verb' }],
        formula: B2X_INFO_KONJ.formula,
        formulaLabel: B2X_INFO_KONJ.label,
        rule: B2X_INFO_KONJ.rule,
        articleNote: { article: 'die', noun: 'die Hilfe', cz: 'pomoc (ženský rod)' }
      },
      {
        cz: 'Za lepšího počasí bychom (my) jeli na výlet.',
        de: [{ text: 'Bei besserem Wetter', pos: 'adj_prep' }, { text: 'würden', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'einen Ausflug', pos: 'noun' }, { text: 'machen', pos: 'verb' }],
        distractors: [{ text: 'werden', pos: 'verb' }, { text: 'gemacht', pos: 'verb' }],
        formula: B2X_INFO_KONJ.formula,
        formulaLabel: B2X_INFO_KONJ.label,
        rule: B2X_INFO_KONJ.rule,
        articleNote: { article: 'der', noun: 'der Ausflug', cz: 'výlet (mužský rod)' }
      },
      {
        cz: 'V ideálním případě by projekt měl skončit v březnu.',
        de: [{ text: 'Idealerweise', pos: 'adj_prep' }, { text: 'sollte', pos: 'verb' }, { text: 'das Projekt', pos: 'noun' }, { text: 'im März', pos: 'adj_prep' }, { text: 'enden', pos: 'verb' }],
        distractors: [{ text: 'soll', pos: 'verb' }, { text: 'endet', pos: 'verb' }],
        formula: B2X_INFO_KONJ.formula,
        formulaLabel: B2X_INFO_KONJ.label,
        rule: B2X_INFO_KONJ.rule
      },
      {
        cz: 'S tímto rozpočtem bychom (my) si mohli dovolit nové auto.',
        de: [{ text: 'Mit diesem Budget', pos: 'adj_prep' }, { text: 'könnten', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'uns ein neues Auto', pos: 'noun' }, { text: 'leisten', pos: 'verb' }],
        distractors: [{ text: 'können', pos: 'verb' }, { text: 'leisteten', pos: 'verb' }],
        formula: B2X_INFO_KONJ.formula,
        formulaLabel: B2X_INFO_KONJ.label,
        rule: B2X_INFO_KONJ.rule,
        articleNote: { article: 'das', noun: 'das Budget', cz: 'rozpočet (střední rod)' }
      },
      {
        cz: 'Na vašem místě bych (já) ten návrh přijal.',
        de: [{ text: 'An Ihrer Stelle', pos: 'adj_prep' }, { text: 'würde', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'den Vorschlag', pos: 'noun' }, { text: 'annehmen', pos: 'verb' }],
        distractors: [{ text: 'werde', pos: 'verb' }, { text: 'annahm', pos: 'verb' }],
        formula: B2X_INFO_KONJ.formula,
        formulaLabel: B2X_INFO_KONJ.label,
        rule: B2X_INFO_KONJ.rule,
        articleNote: { article: 'der', noun: 'der Vorschlag', cz: 'návrh (mužský rod)' }
      },
      {
        cz: 'Normálně by tu vlak už byl.',
        de: [{ text: 'Normalerweise', pos: 'adj_prep' }, { text: 'wäre', pos: 'verb' }, { text: 'der Zug', pos: 'noun' }, { text: 'schon', pos: 'adj_prep' }, { text: 'hier', pos: 'adj_prep' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'wären', pos: 'verb' }],
        formula: B2X_INFO_KONJ.formula,
        formulaLabel: B2X_INFO_KONJ.label,
        rule: B2X_INFO_KONJ.rule
      }
    ])
  },
  {
    id: 'b2x-3',
    sectionId: 'sec-4',
    level: 'B2',
    title: '8. Který, která, které: vztažné věty',
    subtitle: 'der / die / das a sloveso na konci',
    xpReward: 60,
    wordsCount: 30,
    vocabRankRange: [1734, 1766],
    exercises: buildExercisesForLevel('b2x-3', 'B2', [
      {
        cz: 'To je ten muž, který bydlí vedle.',
        de: [{ text: 'Das', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'der Mann,', pos: 'noun' }, { text: 'der', pos: 'noun' }, { text: 'nebenan', pos: 'adj_prep' }, { text: 'wohnt', pos: 'verb' }],
        distractors: [{ text: 'den', pos: 'noun' }, { text: 'wohnen', pos: 'verb' }],
        formula: B2X_INFO_REL.formula,
        formulaLabel: B2X_INFO_REL.label,
        rule: B2X_INFO_REL.rule
      },
      {
        cz: 'Znám (já) ženu, která pracuje v nemocnici.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'kenne', pos: 'verb' }, { text: 'die Frau,', pos: 'noun' }, { text: 'die', pos: 'noun' }, { text: 'im Krankenhaus', pos: 'adj_prep' }, { text: 'arbeitet', pos: 'verb' }],
        distractors: [{ text: 'der', pos: 'noun' }, { text: 'arbeiten', pos: 'verb' }],
        formula: B2X_INFO_REL.formula,
        formulaLabel: B2X_INFO_REL.label,
        rule: B2X_INFO_REL.rule,
        articleNote: { article: 'das', noun: 'das Krankenhaus', cz: 'nemocnice (střední rod)' }
      },
      {
        cz: 'Kupujeme (my) dům, který má velkou zahradu.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'kaufen', pos: 'verb' }, { text: 'das Haus,', pos: 'noun' }, { text: 'das', pos: 'noun' }, { text: 'einen großen Garten', pos: 'noun' }, { text: 'hat', pos: 'verb' }],
        distractors: [{ text: 'der', pos: 'noun' }, { text: 'haben', pos: 'verb' }],
        formula: B2X_INFO_REL.formula,
        formulaLabel: B2X_INFO_REL.label,
        rule: B2X_INFO_REL.rule
      },
      {
        cz: 'To je kniha, kterou (já) čtu.',
        de: [{ text: 'Das', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'das Buch,', pos: 'noun' }, { text: 'das', pos: 'noun' }, { text: 'ich', pos: 'noun' }, { text: 'lese', pos: 'verb' }],
        distractors: [{ text: 'die', pos: 'noun' }, { text: 'liest', pos: 'verb' }],
        formula: B2X_INFO_REL.formula,
        formulaLabel: B2X_INFO_REL.label,
        rule: B2X_INFO_REL.rule
      },
      {
        cz: 'Hledám (já) klíč, který jsem včera ztratil.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'suche', pos: 'verb' }, { text: 'den Schlüssel,', pos: 'noun' }, { text: 'den', pos: 'noun' }, { text: 'ich gestern', pos: 'noun' }, { text: 'verloren habe', pos: 'verb' }],
        distractors: [{ text: 'der', pos: 'noun' }, { text: 'verloren hat', pos: 'verb' }],
        formula: B2X_INFO_REL.formula,
        formulaLabel: B2X_INFO_REL.label,
        rule: B2X_INFO_REL.rule,
        articleNote: { article: 'der', noun: 'der Schlüssel', cz: 'klíč (mužský rod)' }
      },
      {
        cz: 'To je kolegyně, které jsem (já) pomohl.',
        de: [{ text: 'Das', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'die Kollegin,', pos: 'noun' }, { text: 'der', pos: 'noun' }, { text: 'ich', pos: 'noun' }, { text: 'geholfen habe', pos: 'verb' }],
        distractors: [{ text: 'die', pos: 'noun' }, { text: 'geholfen hat', pos: 'verb' }],
        formula: B2X_INFO_REL.formula,
        formulaLabel: B2X_INFO_REL.label,
        rule: B2X_INFO_REL.rule
      },
      {
        cz: 'Firma hledá lidi, kteří mluví německy.',
        de: [{ text: 'Die Firma', pos: 'noun' }, { text: 'sucht', pos: 'verb' }, { text: 'Leute,', pos: 'noun' }, { text: 'die', pos: 'noun' }, { text: 'Deutsch', pos: 'noun' }, { text: 'sprechen', pos: 'verb' }],
        distractors: [{ text: 'der', pos: 'noun' }, { text: 'spricht', pos: 'verb' }],
        formula: B2X_INFO_REL.formula,
        formulaLabel: B2X_INFO_REL.label,
        rule: B2X_INFO_REL.rule
      },
      {
        cz: 'Bydlíme (my) ve městě, které je velmi staré.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'wohnen', pos: 'verb' }, { text: 'in einer Stadt,', pos: 'adj_prep' }, { text: 'die', pos: 'noun' }, { text: 'sehr alt', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        distractors: [{ text: 'das', pos: 'noun' }, { text: 'sind', pos: 'verb' }],
        formula: B2X_INFO_REL.formula,
        formulaLabel: B2X_INFO_REL.label,
        rule: B2X_INFO_REL.rule
      },
      {
        cz: 'Neznám (já) ten film, o kterém (ty) mluvíš.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'kenne', pos: 'verb' }, { text: 'den Film nicht,', pos: 'noun' }, { text: 'über den', pos: 'adj_prep' }, { text: 'du', pos: 'noun' }, { text: 'sprichst', pos: 'verb' }],
        distractors: [{ text: 'über dem', pos: 'adj_prep' }, { text: 'sprecht', pos: 'verb' }],
        formula: B2X_INFO_REL.formula,
        formulaLabel: B2X_INFO_REL.label,
        rule: B2X_INFO_REL.rule
      },
      {
        cz: 'Děkuji (já) ti za dárek, který jsi mi poslal.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'danke', pos: 'verb' }, { text: 'dir für das Geschenk,', pos: 'noun' }, { text: 'das', pos: 'noun' }, { text: 'du mir', pos: 'noun' }, { text: 'geschickt hast', pos: 'verb' }],
        distractors: [{ text: 'den', pos: 'noun' }, { text: 'geschickt hat', pos: 'verb' }],
        formula: B2X_INFO_REL.formula,
        formulaLabel: B2X_INFO_REL.label,
        rule: B2X_INFO_REL.rule
      }
    ])
  },
  {
    id: 'b2x-4',
    sectionId: 'sec-4',
    level: 'B2',
    title: '9. Abych…: um … zu',
    subtitle: 'Účel: proč to dělám',
    xpReward: 60,
    wordsCount: 30,
    vocabRankRange: [1767, 1800],
    exercises: buildExercisesForLevel('b2x-4', 'B2', [
      {
        cz: 'Učím se (já) německy, abych pracoval ve Vídni.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'lerne', pos: 'verb' }, { text: 'Deutsch,', pos: 'noun' }, { text: 'um', pos: 'adj_prep' }, { text: 'in Wien', pos: 'adj_prep' }, { text: 'zu arbeiten', pos: 'verb' }],
        distractors: [{ text: 'damit', pos: 'adj_prep' }, { text: 'arbeiten', pos: 'verb' }],
        formula: B2X_INFO_UM.formula,
        formulaLabel: B2X_INFO_UM.label,
        rule: B2X_INFO_UM.rule
      },
      {
        cz: 'Šetříme (my) peníze, abychom si koupili dům.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'sparen', pos: 'verb' }, { text: 'Geld,', pos: 'noun' }, { text: 'um', pos: 'adj_prep' }, { text: 'ein Haus', pos: 'noun' }, { text: 'zu kaufen', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'kaufen', pos: 'verb' }],
        formula: B2X_INFO_UM.formula,
        formulaLabel: B2X_INFO_UM.label,
        rule: B2X_INFO_UM.rule
      },
      {
        cz: 'Vstává (ona) brzy, aby stihla vlak.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'steht', pos: 'verb' }, { text: 'früh auf,', pos: 'adj_prep' }, { text: 'um', pos: 'adj_prep' }, { text: 'den Zug', pos: 'noun' }, { text: 'zu erreichen', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'erreicht', pos: 'verb' }],
        formula: B2X_INFO_UM.formula,
        formulaLabel: B2X_INFO_UM.label,
        rule: B2X_INFO_UM.rule
      },
      {
        cz: 'Jde (on) do supermarketu, aby koupil chleba.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'geht', pos: 'verb' }, { text: 'in den Supermarkt,', pos: 'adj_prep' }, { text: 'um', pos: 'adj_prep' }, { text: 'Brot', pos: 'noun' }, { text: 'zu kaufen', pos: 'verb' }],
        distractors: [{ text: 'damit', pos: 'adj_prep' }, { text: 'gekauft', pos: 'verb' }],
        formula: B2X_INFO_UM.formula,
        formulaLabel: B2X_INFO_UM.label,
        rule: B2X_INFO_UM.rule,
        articleNote: { article: 'der', noun: 'der Supermarkt', cz: 'supermarket (mužský rod)' }
      },
      {
        cz: 'Používám (já) aplikaci, abych se naučil slovíčka.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'benutze', pos: 'verb' }, { text: 'eine App,', pos: 'noun' }, { text: 'um', pos: 'adj_prep' }, { text: 'Vokabeln', pos: 'noun' }, { text: 'zu lernen', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'lernen', pos: 'verb' }],
        formula: B2X_INFO_UM.formula,
        formulaLabel: B2X_INFO_UM.label,
        rule: B2X_INFO_UM.rule,
        articleNote: { article: 'die', noun: 'die App', cz: 'aplikace (ženský rod)' }
      },
      {
        cz: 'Firma investuje, aby snížila náklady.',
        de: [{ text: 'Die Firma', pos: 'noun' }, { text: 'investiert,', pos: 'verb' }, { text: 'um', pos: 'adj_prep' }, { text: 'die Kosten', pos: 'noun' }, { text: 'zu senken', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'senkt', pos: 'verb' }],
        formula: B2X_INFO_UM.formula,
        formulaLabel: B2X_INFO_UM.label,
        rule: B2X_INFO_UM.rule
      },
      {
        cz: 'Běhá (on) každý den, aby zůstal fit.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'läuft', pos: 'verb' }, { text: 'jeden Tag,', pos: 'adj_prep' }, { text: 'um', pos: 'adj_prep' }, { text: 'fit', pos: 'adj_prep' }, { text: 'zu bleiben', pos: 'verb' }],
        distractors: [{ text: 'damit', pos: 'adj_prep' }, { text: 'bleibt', pos: 'verb' }],
        formula: B2X_INFO_UM.formula,
        formulaLabel: B2X_INFO_UM.label,
        rule: B2X_INFO_UM.rule
      },
      {
        cz: 'Volám (já) ti, abych se zeptal na termín.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'rufe', pos: 'verb' }, { text: 'dich an,', pos: 'noun' }, { text: 'um', pos: 'adj_prep' }, { text: 'nach dem Termin', pos: 'adj_prep' }, { text: 'zu fragen', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'fragen', pos: 'verb' }],
        formula: B2X_INFO_UM.formula,
        formulaLabel: B2X_INFO_UM.label,
        rule: B2X_INFO_UM.rule,
        articleNote: { article: 'der', noun: 'der Termin', cz: 'termín (mužský rod)' }
      },
      {
        cz: 'Studenti čtou noviny, aby si zlepšili němčinu.',
        de: [{ text: 'Die Studenten', pos: 'noun' }, { text: 'lesen', pos: 'verb' }, { text: 'Zeitung,', pos: 'noun' }, { text: 'um', pos: 'adj_prep' }, { text: 'ihr Deutsch', pos: 'noun' }, { text: 'zu verbessern', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'verbessern', pos: 'verb' }],
        formula: B2X_INFO_UM.formula,
        formulaLabel: B2X_INFO_UM.label,
        rule: B2X_INFO_UM.rule,
        articleNote: { article: 'die', noun: 'die Zeitung', cz: 'noviny (ženský rod)' }
      },
      {
        cz: 'Otevírá (on) okno, aby pustil dovnitř čerstvý vzduch.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'öffnet', pos: 'verb' }, { text: 'das Fenster,', pos: 'noun' }, { text: 'um', pos: 'adj_prep' }, { text: 'frische Luft', pos: 'noun' }, { text: 'hereinzulassen', pos: 'verb' }],
        distractors: [{ text: 'dass', pos: 'adj_prep' }, { text: 'zu hereinlassen', pos: 'verb' }],
        formula: B2X_INFO_UM.formula,
        formulaLabel: B2X_INFO_UM.label,
        rule: B2X_INFO_UM.rule,
        articleNote: { article: 'die', noun: 'die Luft', cz: 'vzduch (ženský rod)' }
      }
    ])
  },
  {
    id: 'b2x-5',
    sectionId: 'sec-4',
    level: 'B2',
    title: '10. Přestože: obwohl',
    subtitle: 'Protiklad a sloveso na konci',
    xpReward: 60,
    wordsCount: 30,
    vocabRankRange: [1801, 1833],
    exercises: buildExercisesForLevel('b2x-5', 'B2', [
      {
        cz: 'Jde (on) se projít, přestože prší.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'geht', pos: 'verb' }, { text: 'spazieren,', pos: 'verb' }, { text: 'obwohl', pos: 'adj_prep' }, { text: 'es', pos: 'noun' }, { text: 'regnet', pos: 'verb' }],
        distractors: [{ text: 'trotzdem', pos: 'adj_prep' }, { text: 'regnen', pos: 'verb' }],
        formula: B2X_INFO_OBWOHL.formula,
        formulaLabel: B2X_INFO_OBWOHL.label,
        rule: B2X_INFO_OBWOHL.rule
      },
      {
        cz: 'Pracuje (ona) dál, přestože je unavená.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'arbeitet', pos: 'verb' }, { text: 'weiter,', pos: 'adj_prep' }, { text: 'obwohl', pos: 'adj_prep' }, { text: 'sie', pos: 'noun' }, { text: 'müde', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        distractors: [{ text: 'trotzdem', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }],
        formula: B2X_INFO_OBWOHL.formula,
        formulaLabel: B2X_INFO_OBWOHL.label,
        rule: B2X_INFO_OBWOHL.rule
      },
      {
        cz: 'Kupuje (on) to auto, přestože je velmi drahé.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'kauft', pos: 'verb' }, { text: 'das Auto,', pos: 'noun' }, { text: 'obwohl', pos: 'adj_prep' }, { text: 'es', pos: 'noun' }, { text: 'sehr teuer', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        distractors: [{ text: 'trotzdem', pos: 'adj_prep' }, { text: 'hat', pos: 'verb' }],
        formula: B2X_INFO_OBWOHL.formula,
        formulaLabel: B2X_INFO_OBWOHL.label,
        rule: B2X_INFO_OBWOHL.rule
      },
      {
        cz: 'Učíme se (my), přestože je víkend.',
        de: [{ text: 'Wir', pos: 'noun' }, { text: 'lernen,', pos: 'verb' }, { text: 'obwohl', pos: 'adj_prep' }, { text: 'es Wochenende', pos: 'noun' }, { text: 'ist', pos: 'verb' }],
        distractors: [{ text: 'trotzdem', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }],
        formula: B2X_INFO_OBWOHL.formula,
        formulaLabel: B2X_INFO_OBWOHL.label,
        rule: B2X_INFO_OBWOHL.rule,
        articleNote: { article: 'das', noun: 'das Wochenende', cz: 'víkend (střední rod)' }
      },
      {
        cz: 'Nepřichází (on), přestože to slíbil.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'kommt', pos: 'verb' }, { text: 'nicht,', pos: 'adj_prep' }, { text: 'obwohl', pos: 'adj_prep' }, { text: 'er', pos: 'noun' }, { text: 'es versprochen', pos: 'noun' }, { text: 'hat', pos: 'verb' }],
        distractors: [{ text: 'trotzdem', pos: 'adj_prep' }, { text: 'habe', pos: 'verb' }],
        formula: B2X_INFO_OBWOHL.formula,
        formulaLabel: B2X_INFO_OBWOHL.label,
        rule: B2X_INFO_OBWOHL.rule
      },
      {
        cz: 'Dítě nespí, přestože už je pozdě.',
        de: [{ text: 'Das Kind', pos: 'noun' }, { text: 'schläft', pos: 'verb' }, { text: 'nicht,', pos: 'adj_prep' }, { text: 'obwohl', pos: 'adj_prep' }, { text: 'es', pos: 'noun' }, { text: 'schon spät', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        distractors: [{ text: 'trotzdem', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }],
        formula: B2X_INFO_OBWOHL.formula,
        formulaLabel: B2X_INFO_OBWOHL.label,
        rule: B2X_INFO_OBWOHL.rule
      },
      {
        cz: 'Projekt je úspěšný, přestože měl jen malý rozpočet.',
        de: [{ text: 'Das Projekt', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'erfolgreich,', pos: 'adj_prep' }, { text: 'obwohl', pos: 'adj_prep' }, { text: 'es', pos: 'noun' }, { text: 'nur ein kleines Budget', pos: 'noun' }, { text: 'hatte', pos: 'verb' }],
        distractors: [{ text: 'trotzdem', pos: 'adj_prep' }, { text: 'hätte', pos: 'verb' }],
        formula: B2X_INFO_OBWOHL.formula,
        formulaLabel: B2X_INFO_OBWOHL.label,
        rule: B2X_INFO_OBWOHL.rule
      },
      {
        cz: 'Mluví (ona) plynně německy, přestože nikdy nebyla v Německu.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'spricht', pos: 'verb' }, { text: 'fließend Deutsch,', pos: 'noun' }, { text: 'obwohl', pos: 'adj_prep' }, { text: 'sie', pos: 'noun' }, { text: 'nie in Deutschland', pos: 'adj_prep' }, { text: 'war', pos: 'verb' }],
        distractors: [{ text: 'trotzdem', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        formula: B2X_INFO_OBWOHL.formula,
        formulaLabel: B2X_INFO_OBWOHL.label,
        rule: B2X_INFO_OBWOHL.rule
      },
      {
        cz: 'Jezdím (já) do práce na kole, přestože je zima.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'fahre', pos: 'verb' }, { text: 'mit dem Rad zur Arbeit,', pos: 'adj_prep' }, { text: 'obwohl', pos: 'adj_prep' }, { text: 'es', pos: 'noun' }, { text: 'kalt', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        distractors: [{ text: 'trotzdem', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }],
        formula: B2X_INFO_OBWOHL.formula,
        formulaLabel: B2X_INFO_OBWOHL.label,
        rule: B2X_INFO_OBWOHL.rule
      },
      {
        cz: 'Nájem je vysoký, přestože je byt malý.',
        de: [{ text: 'Die Miete', pos: 'noun' }, { text: 'ist', pos: 'verb' }, { text: 'hoch,', pos: 'adj_prep' }, { text: 'obwohl', pos: 'adj_prep' }, { text: 'die Wohnung', pos: 'noun' }, { text: 'klein', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }],
        distractors: [{ text: 'trotzdem', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }],
        formula: B2X_INFO_OBWOHL.formula,
        formulaLabel: B2X_INFO_OBWOHL.label,
        rule: B2X_INFO_OBWOHL.rule,
        articleNote: { article: 'die', noun: 'die Miete', cz: 'nájem (ženský rod)' }
      }
    ])
  },
  // ==========================================================================
  // B2 – PŘÍBĚH: MALÝ MUCK (5 ÚROVNÍ × 10 VĚT)
  // ==========================================================================
  {
    id: 'p4-1',
    sectionId: 'sec-4',
    level: 'B2',
    title: '11. 📖 Malý Muck odchází',
    subtitle: 'Příběh: Malý Muck (1/5) • volně podle Wilhelma Hauffa',
    xpReward: 60,
    wordsCount: 30,
    vocabRankRange: [1834, 1866],
    exercises: buildExercisesForLevel('p4-1', 'B2', [
      {
        cz: 'Už jako dítě musí Muck snášet hodně posměchu.',
        de: [{ text: 'Schon als Kind', pos: 'adj_prep' }, { text: 'muss', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'viel Spott', pos: 'noun' }, { text: 'ertragen', pos: 'verb' }],
        distractors: [{ text: 'erzählen', pos: 'verb' }, { text: 'viel Lob', pos: 'noun' }]
      },
      {
        cz: 'Kvůli jeho výšce si s ním děti nechtějí hrát.',
        de: [{ text: 'Wegen seiner Größe', pos: 'adj_prep' }, { text: 'wollen', pos: 'verb' }, { text: 'die Kinder', pos: 'noun' }, { text: 'nicht mit ihm', pos: 'adj_prep' }, { text: 'spielen', pos: 'verb' }],
        distractors: [{ text: 'lernen', pos: 'verb' }, { text: 'gern mit ihm', pos: 'adj_prep' }]
      },
      {
        cz: 'Po otcově smrti musí Muck opustit svůj dům.',
        de: [{ text: 'Nach dem Tod des Vaters', pos: 'adj_prep' }, { text: 'muss', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'sein Haus', pos: 'noun' }, { text: 'verlassen', pos: 'verb' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'seinen Garten', pos: 'noun' }]
      },
      {
        cz: 'Proto chce hledat své štěstí.',
        de: [{ text: 'Deshalb', pos: 'adj_prep' }, { text: 'will', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'sein Glück', pos: 'noun' }, { text: 'suchen', pos: 'verb' }],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'sein Geld', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Glück', cz: 'štěstí (střední rod)' }
      },
      {
        cz: 'Cestou skoro nemůže nic jíst.',
        de: [{ text: 'Unterwegs', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'kaum etwas', pos: 'noun' }, { text: 'essen', pos: 'verb' }],
        distractors: [{ text: 'kochen', pos: 'verb' }, { text: 'sehr viel', pos: 'noun' }]
      },
      {
        cz: 'V cizím městě smí Muck bydlet u staré paní.',
        de: [{ text: 'In einer fremden Stadt', pos: 'adj_prep' }, { text: 'darf', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'bei einer alten Frau', pos: 'adj_prep' }, { text: 'wohnen', pos: 'verb' }],
        distractors: [{ text: 'arbeiten', pos: 'verb' }, { text: 'bei einem jungen Mann', pos: 'adj_prep' }]
      },
      {
        cz: 'Tam se musí starat o její kočky.',
        de: [{ text: 'Dort', pos: 'adj_prep' }, { text: 'muss', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'ihre Katzen', pos: 'noun' }, { text: 'versorgen', pos: 'verb' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'ihre Hunde', pos: 'noun' }]
      },
      {
        cz: 'Každý den má vařit jídlo.',
        de: [{ text: 'Jeden Tag', pos: 'adj_prep' }, { text: 'soll', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'das Essen', pos: 'noun' }, { text: 'kochen', pos: 'verb' }],
        distractors: [{ text: 'essen', pos: 'verb' }, { text: 'den Tisch', pos: 'noun' }]
      },
      {
        cz: 'Přesto nemůže ušetřit žádné peníze.',
        de: [{ text: 'Trotzdem', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'kein Geld', pos: 'noun' }, { text: 'sparen', pos: 'verb' }],
        distractors: [{ text: 'ausgeben', pos: 'verb' }, { text: 'viel Gold', pos: 'noun' }]
      },
      {
        cz: 'Jednoho dne chce Muck vstoupit do zakázaného pokoje.',
        de: [{ text: 'Eines Tages', pos: 'adj_prep' }, { text: 'will', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'ein verbotenes Zimmer', pos: 'noun' }, { text: 'betreten', pos: 'verb' }],
        distractors: [{ text: 'putzen', pos: 'verb' }, { text: 'eine offene Küche', pos: 'noun' }]
      }
    ])
  },
  {
    id: 'p4-2',
    sectionId: 'sec-4',
    level: 'B2',
    title: '12. 📖 Kouzelné pantofle',
    subtitle: 'Příběh: Malý Muck (2/5) • volně podle Wilhelma Hauffa',
    xpReward: 60,
    wordsCount: 30,
    vocabRankRange: [1867, 1900],
    exercises: buildExercisesForLevel('p4-2', 'B2', [
      {
        cz: 'V tom pokoji najde Muck staré pantofle.',
        de: [{ text: 'In dem Zimmer', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'alte Pantoffeln', pos: 'noun' }, { text: 'finden', pos: 'verb' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'neue Schuhe', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Pantoffel', cz: 'pantofel (mužský rod)' }
      },
      {
        cz: 'Kromě toho si chce vzít malou hůlku.',
        de: [{ text: 'Außerdem', pos: 'adj_prep' }, { text: 'will', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'einen kleinen Stock', pos: 'noun' }, { text: 'mitnehmen', pos: 'verb' }],
        distractors: [{ text: 'wegwerfen', pos: 'verb' }, { text: 'einen großen Hut', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Stock', cz: 'hůl (mužský rod)' }
      },
      {
        cz: 'S pantoflemi umí běhat velmi rychle.',
        de: [{ text: 'Mit den Pantoffeln', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'sehr schnell', pos: 'adj_prep' }, { text: 'laufen', pos: 'verb' }],
        distractors: [{ text: 'schlafen', pos: 'verb' }, { text: 'sehr langsam', pos: 'adj_prep' }]
      },
      {
        cz: 'Díky hůlce umí najít ukryté zlato.',
        de: [{ text: 'Mit dem Stock', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'verstecktes Gold', pos: 'noun' }, { text: 'finden', pos: 'verb' }],
        distractors: [{ text: 'verstecken', pos: 'verb' }, { text: 'altes Brot', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Gold', cz: 'zlato (střední rod)' }
      },
      {
        cz: 'Ještě v noci musí Muck opustit dům.',
        de: [{ text: 'Noch in der Nacht', pos: 'adj_prep' }, { text: 'muss', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'das Haus', pos: 'noun' }, { text: 'verlassen', pos: 'verb' }],
        distractors: [{ text: 'putzen', pos: 'verb' }, { text: 'den Garten', pos: 'noun' }]
      },
      {
        cz: 'Brzy by chtěl pracovat u krále.',
        de: [{ text: 'Bald', pos: 'adj_prep' }, { text: 'möchte', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'beim König', pos: 'adj_prep' }, { text: 'arbeiten', pos: 'verb' }],
        distractors: [{ text: 'schlafen', pos: 'verb' }, { text: 'beim Bauern', pos: 'adj_prep' }],
        articleNote: { article: 'der', noun: 'der König', cz: 'král (mužský rod)' }
      },
      {
        cz: 'U dvora smí sloužit jako běžec.',
        de: [{ text: 'Am Hof', pos: 'adj_prep' }, { text: 'darf', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'als Läufer', pos: 'adj_prep' }, { text: 'dienen', pos: 'verb' }],
        distractors: [{ text: 'kochen', pos: 'verb' }, { text: 'als Koch', pos: 'adj_prep' }]
      },
      {
        cz: 'V závodě dokáže porazit všechny ostatní.',
        de: [{ text: 'Bei einem Wettlauf', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'alle anderen', pos: 'noun' }, { text: 'besiegen', pos: 'verb' }],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'nur einen', pos: 'noun' }]
      },
      {
        cz: 'Potom chce král malého Mucka odměnit.',
        de: [{ text: 'Danach', pos: 'adj_prep' }, { text: 'will', pos: 'verb' }, { text: 'der König', pos: 'noun' }, { text: 'den kleinen Muck', pos: 'noun' }, { text: 'belohnen', pos: 'verb' }],
        distractors: [{ text: 'bestrafen', pos: 'verb' }, { text: 'den großen Diener', pos: 'noun' }]
      },
      {
        cz: 'Sluhové ho bohužel nechtějí přijmout.',
        de: [{ text: 'Leider', pos: 'adj_prep' }, { text: 'wollen', pos: 'verb' }, { text: 'die Diener', pos: 'noun' }, { text: 'ihn nicht', pos: 'noun' }, { text: 'akzeptieren', pos: 'verb' }],
        distractors: [{ text: 'kennen', pos: 'verb' }, { text: 'uns nicht', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Diener', cz: 'sluha (mužský rod)' }
      }
    ])
  },
  {
    id: 'p4-3',
    sectionId: 'sec-4',
    level: 'B2',
    title: '13. 📖 Závist u dvora',
    subtitle: 'Příběh: Malý Muck (3/5) • volně podle Wilhelma Hauffa',
    xpReward: 60,
    wordsCount: 30,
    vocabRankRange: [1901, 1933],
    exercises: buildExercisesForLevel('p4-3', 'B2', [
      {
        cz: 'Ze závisti chtějí sluhové Muckovi uškodit.',
        de: [{ text: 'Aus Neid', pos: 'adj_prep' }, { text: 'wollen', pos: 'verb' }, { text: 'die Diener', pos: 'noun' }, { text: 'Muck', pos: 'noun' }, { text: 'schaden', pos: 'verb' }],
        distractors: [{ text: 'helfen', pos: 'verb' }, { text: 'dem König', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Neid', cz: 'závist (mužský rod)' }
      },
      {
        cz: 'Díky hůlce objeví Muck poklad.',
        de: [{ text: 'Mit seinem Stock', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'einen Schatz', pos: 'noun' }, { text: 'entdecken', pos: 'verb' }],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'einen Freund', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Schatz', cz: 'poklad (mužský rod)' }
      },
      {
        cz: 'Velkoryse chce to zlato rozdat.',
        de: [{ text: 'Großzügig', pos: 'adj_prep' }, { text: 'möchte', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'das Gold', pos: 'noun' }, { text: 'verschenken', pos: 'verb' }],
        distractors: [{ text: 'verstecken', pos: 'verb' }, { text: 'das Brot', pos: 'noun' }]
      },
      {
        cz: 'Sluhové chtějí hned varovat krále.',
        de: [{ text: 'Sofort', pos: 'adj_prep' }, { text: 'wollen', pos: 'verb' }, { text: 'die Diener', pos: 'noun' }, { text: 'den König', pos: 'noun' }, { text: 'warnen', pos: 'verb' }],
        distractors: [{ text: 'besuchen', pos: 'verb' }, { text: 'die Königin', pos: 'noun' }]
      },
      {
        cz: 'Podle nich musel Muck to zlato ukrást.',
        de: [{ text: 'Ihrer Meinung nach', pos: 'adj_prep' }, { text: 'muss', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'das Gold', pos: 'noun' }, { text: 'gestohlen haben', pos: 'verb' }],
        distractors: [{ text: 'gefunden haben', pos: 'verb' }, { text: 'das Brot', pos: 'noun' }]
      },
      {
        cz: 'Druhý den dá král Mucka zatknout.',
        de: [{ text: 'Am nächsten Tag', pos: 'adj_prep' }, { text: 'lässt', pos: 'verb' }, { text: 'der König', pos: 'noun' }, { text: 'Muck', pos: 'noun' }, { text: 'verhaften', pos: 'verb' }],
        distractors: [{ text: 'belohnen', pos: 'verb' }, { text: 'den Koch', pos: 'noun' }]
      },
      {
        cz: 'Ve vězení musí Muck prozradit své tajemství.',
        de: [{ text: 'Im Gefängnis', pos: 'adj_prep' }, { text: 'muss', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'sein Geheimnis', pos: 'noun' }, { text: 'verraten', pos: 'verb' }],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'seinen Namen', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Geheimnis', cz: 'tajemství (střední rod)' }
      },
      {
        cz: 'Potom smí opustit palác.',
        de: [{ text: 'Danach', pos: 'adj_prep' }, { text: 'darf', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'den Palast', pos: 'noun' }, { text: 'verlassen', pos: 'verb' }],
        distractors: [{ text: 'kaufen', pos: 'verb' }, { text: 'die Stadt', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Palast', cz: 'palác (mužský rod)' }
      },
      {
        cz: 'Bez pantoflí a hůlky musí opustit město.',
        de: [{ text: 'Ohne Pantoffeln und Stock', pos: 'adj_prep' }, { text: 'muss', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'die Stadt', pos: 'noun' }, { text: 'verlassen', pos: 'verb' }],
        distractors: [{ text: 'besuchen', pos: 'verb' }, { text: 'das Dorf', pos: 'noun' }]
      },
      {
        cz: 'Smutný Muck chce zase žít úplně sám.',
        de: [{ text: 'Traurig', pos: 'adj_prep' }, { text: 'will', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'wieder ganz allein', pos: 'adj_prep' }, { text: 'leben', pos: 'verb' }],
        distractors: [{ text: 'arbeiten', pos: 'verb' }, { text: 'wieder mit Freunden', pos: 'adj_prep' }]
      }
    ])
  },
  {
    id: 'p4-4',
    sectionId: 'sec-4',
    level: 'B2',
    title: '14. 📖 Kouzelné fíky',
    subtitle: 'Příběh: Malý Muck (4/5) • volně podle Wilhelma Hauffa',
    xpReward: 60,
    wordsCount: 30,
    vocabRankRange: [1934, 1966],
    exercises: buildExercisesForLevel('p4-4', 'B2', [
      {
        cz: 'V jednom lese objeví Muck dva fíkovníky.',
        de: [{ text: 'In einem Wald', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'zwei Feigenbäume', pos: 'noun' }, { text: 'entdecken', pos: 'verb' }],
        distractors: [{ text: 'pflanzen', pos: 'verb' }, { text: 'drei Apfelbäume', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Baum', cz: 'strom (mužský rod)' }
      },
      {
        cz: 'Hladový chce sníst pár fíků.',
        de: [{ text: 'Hungrig', pos: 'adj_prep' }, { text: 'will', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'ein paar Feigen', pos: 'noun' }, { text: 'essen', pos: 'verb' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'ein paar Äpfel', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Feige', cz: 'fík (ženský rod)' }
      },
      {
        cz: 'Najednou ucítí dlouhé oslí uši.',
        de: [{ text: 'Plötzlich', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'lange Eselsohren', pos: 'noun' }, { text: 'fühlen', pos: 'verb' }],
        distractors: [{ text: 'hören', pos: 'verb' }, { text: 'kurze Haare', pos: 'noun' }]
      },
      {
        cz: 'Naštěstí můžou fíky z druhého stromu uši zase zmenšit.',
        de: [{ text: 'Zum Glück', pos: 'adj_prep' }, { text: 'können', pos: 'verb' }, { text: 'die Feigen vom zweiten Baum', pos: 'noun' }, { text: 'die Ohren wieder', pos: 'noun' }, { text: 'verkleinern', pos: 'verb' }],
        distractors: [{ text: 'vergrößern', pos: 'verb' }, { text: 'die Nase', pos: 'noun' }]
      },
      {
        cz: 'Teď by chtěl Muck krále potrestat.',
        de: [{ text: 'Jetzt', pos: 'adj_prep' }, { text: 'möchte', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'den König', pos: 'noun' }, { text: 'bestrafen', pos: 'verb' }],
        distractors: [{ text: 'belohnen', pos: 'verb' }, { text: 'den Bauern', pos: 'noun' }]
      },
      {
        cz: 'Převlečený chce prodávat fíky.',
        de: [{ text: 'Verkleidet', pos: 'adj_prep' }, { text: 'will', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'die Feigen', pos: 'noun' }, { text: 'verkaufen', pos: 'verb' }],
        distractors: [{ text: 'essen', pos: 'verb' }, { text: 'die Äpfel', pos: 'noun' }]
      },
      {
        cz: 'U dvora chtějí všichni koupit ty krásné plody.',
        de: [{ text: 'Am Hof', pos: 'adj_prep' }, { text: 'wollen', pos: 'verb' }, { text: 'alle', pos: 'noun' }, { text: 'die schönen Früchte', pos: 'noun' }, { text: 'kaufen', pos: 'verb' }],
        distractors: [{ text: 'wegwerfen', pos: 'verb' }, { text: 'die alten Kleider', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Frucht', cz: 'plod (ženský rod)' }
      },
      {
        cz: 'Druhý den ráno se musí král probudit s oslíma ušima.',
        de: [{ text: 'Am nächsten Morgen', pos: 'adj_prep' }, { text: 'muss', pos: 'verb' }, { text: 'der König', pos: 'noun' }, { text: 'mit Eselsohren', pos: 'adj_prep' }, { text: 'aufwachen', pos: 'verb' }],
        distractors: [{ text: 'einschlafen', pos: 'verb' }, { text: 'mit einer Krone', pos: 'adj_prep' }]
      },
      {
        cz: 'Bohužel nemůže králi pomoct žádný lékař.',
        de: [{ text: 'Leider', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'kein Arzt', pos: 'noun' }, { text: 'dem König', pos: 'noun' }, { text: 'helfen', pos: 'verb' }],
        distractors: [{ text: 'schaden', pos: 'verb' }, { text: 'der Königin', pos: 'noun' }],
        articleNote: { article: 'der', noun: 'der Arzt', cz: 'lékař (mužský rod)' }
      },
      {
        cz: 'Konečně smí Muck přijít jako lékař.',
        de: [{ text: 'Endlich', pos: 'adj_prep' }, { text: 'darf', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'als Arzt', pos: 'adj_prep' }, { text: 'erscheinen', pos: 'verb' }],
        distractors: [{ text: 'verschwinden', pos: 'verb' }, { text: 'als König', pos: 'adj_prep' }]
      }
    ])
  },
  {
    id: 'p4-5',
    sectionId: 'sec-4',
    level: 'B2',
    title: '15. 📖 Pomsta a návrat',
    subtitle: 'Příběh: Malý Muck (5/5) • volně podle Wilhelma Hauffa',
    xpReward: 60,
    wordsCount: 30,
    vocabRankRange: [1967, 2000],
    exercises: buildExercisesForLevel('p4-5', 'B2', [
      {
        cz: 'V pokladnici si Muck smí vybrat dárek.',
        de: [{ text: 'In der Schatzkammer', pos: 'adj_prep' }, { text: 'darf', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'ein Geschenk', pos: 'noun' }, { text: 'auswählen', pos: 'verb' }],
        distractors: [{ text: 'verstecken', pos: 'verb' }, { text: 'einen Brief', pos: 'noun' }],
        articleNote: { article: 'das', noun: 'das Geschenk', cz: 'dárek (střední rod)' }
      },
      {
        cz: 'Hned si chce obout své pantofle.',
        de: [{ text: 'Sofort', pos: 'adj_prep' }, { text: 'will', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'seine Pantoffeln', pos: 'noun' }, { text: 'anziehen', pos: 'verb' }],
        distractors: [{ text: 'ausziehen', pos: 'verb' }, { text: 'seine Jacke', pos: 'noun' }]
      },
      {
        cz: 'Potom si musí vzít hůlku.',
        de: [{ text: 'Danach', pos: 'adj_prep' }, { text: 'muss', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'den Stock', pos: 'noun' }, { text: 'holen', pos: 'verb' }],
        distractors: [{ text: 'verlieren', pos: 'verb' }, { text: 'den Hut', pos: 'noun' }]
      },
      {
        cz: 'Rychle dokáže utéct oknem.',
        de: [{ text: 'Schnell', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'durch das Fenster', pos: 'adj_prep' }, { text: 'fliehen', pos: 'verb' }],
        distractors: [{ text: 'schauen', pos: 'verb' }, { text: 'durch die Tür', pos: 'adj_prep' }],
        articleNote: { article: 'das', noun: 'das Fenster', cz: 'okno (střední rod)' }
      },
      {
        cz: 'Za trest si musí král nechat oslí uši.',
        de: [{ text: 'Zur Strafe', pos: 'adj_prep' }, { text: 'muss', pos: 'verb' }, { text: 'der König', pos: 'noun' }, { text: 'die Eselsohren', pos: 'noun' }, { text: 'behalten', pos: 'verb' }],
        distractors: [{ text: 'verkaufen', pos: 'verb' }, { text: 'die Krone', pos: 'noun' }],
        articleNote: { article: 'die', noun: 'die Strafe', cz: 'trest (ženský rod)' }
      },
      {
        cz: 'Od té doby smí Muck žít v klidu.',
        de: [{ text: 'Von nun an', pos: 'adj_prep' }, { text: 'darf', pos: 'verb' }, { text: 'Muck', pos: 'noun' }, { text: 'in Ruhe', pos: 'adj_prep' }, { text: 'leben', pos: 'verb' }],
        distractors: [{ text: 'arbeiten', pos: 'verb' }, { text: 'in Angst', pos: 'adj_prep' }]
      },
      {
        cz: 'V rodném městě si může koupit malý dům.',
        de: [{ text: 'In seiner Heimatstadt', pos: 'adj_prep' }, { text: 'kann', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'ein kleines Haus', pos: 'noun' }, { text: 'kaufen', pos: 'verb' }],
        distractors: [{ text: 'bauen', pos: 'verb' }, { text: 'ein großes Schiff', pos: 'noun' }]
      },
      {
        cz: 'Dnes už se mu děti nechtějí smát.',
        de: [{ text: 'Heute', pos: 'adj_prep' }, { text: 'wollen', pos: 'verb' }, { text: 'die Kinder', pos: 'noun' }, { text: 'nicht mehr über ihn', pos: 'adj_prep' }, { text: 'lachen', pos: 'verb' }],
        distractors: [{ text: 'weinen', pos: 'verb' }, { text: 'immer mit ihm', pos: 'adj_prep' }]
      },
      {
        cz: 'Místo toho chtějí slyšet jeho příběh.',
        de: [{ text: 'Stattdessen', pos: 'adj_prep' }, { text: 'möchten', pos: 'verb' }, { text: 'sie', pos: 'noun' }, { text: 'seine Geschichte', pos: 'noun' }, { text: 'hören', pos: 'verb' }],
        distractors: [{ text: 'vergessen', pos: 'verb' }, { text: 'seinen Namen', pos: 'noun' }]
      },
      {
        cz: 'Proto by člověk nikdy neměl soudit druhé podle výšky.',
        de: [{ text: 'Deshalb', pos: 'adj_prep' }, { text: 'soll', pos: 'verb' }, { text: 'man', pos: 'noun' }, { text: 'niemanden nach seiner Größe', pos: 'noun' }, { text: 'beurteilen', pos: 'verb' }],
        distractors: [{ text: 'loben', pos: 'verb' }, { text: 'jeden nach seinem Geld', pos: 'noun' }]
      }
    ])
  },
  // ==========================================================================
  // SEKCE 5 (C1) – 5 ÚROVNÍ × 10 VĚT
  // ==========================================================================
  {
    id: 'c1-1',
    sectionId: 'sec-5',
    level: 'C1',
    title: '1. Co by bylo, kdyby: minulý podmiňovací způsob',
    subtitle: 'hätte / wäre + příčestí',
    xpReward: 70,
    wordsCount: 100,
    vocabRankRange: [2001, 2100],
    exercises: buildExercisesForLevel('c1-1', 'C1', [
      {
        cz: 'Měl(a) jsem začít dřív.',
        de: [{ text: 'Ich', pos: 'noun' }, { text: 'hätte', pos: 'verb' }, { text: 'früher', pos: 'adj_prep' }, { text: 'anfangen sollen', pos: 'verb' }],
        distractors: [{ text: 'habe', pos: 'verb' }, { text: 'anfangen gesollt', pos: 'verb' }],
        formula: C1X_INFO_KONJV.formula,
        formulaLabel: C1X_INFO_KONJV.label,
        rule: C1X_INFO_KONJV.rule
      },
      {
        cz: 'Bez tvé pomoci bychom to nezvládli.',
        de: [{ text: 'Ohne deine Hilfe', pos: 'adj_prep' }, { text: 'hätten', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'es nicht', pos: 'noun' }, { text: 'geschafft', pos: 'verb' }],
        distractors: [{ text: 'haben', pos: 'verb' }, { text: 'schaffen', pos: 'verb' }],
        formula: C1X_INFO_KONJV.formula,
        formulaLabel: C1X_INFO_KONJV.label,
        rule: C1X_INFO_KONJV.rule
      },
      {
        cz: 'Na tvém místě bych tu nabídku přijal(a).',
        de: [{ text: 'An deiner Stelle', pos: 'adj_prep' }, { text: 'hätte', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'das Angebot', pos: 'noun' }, { text: 'angenommen', pos: 'verb' }],
        distractors: [{ text: 'habe', pos: 'verb' }, { text: 'annehmen', pos: 'verb' }],
        formula: C1X_INFO_KONJV.formula,
        formulaLabel: C1X_INFO_KONJV.label,
        rule: C1X_INFO_KONJV.rule
      },
      {
        cz: 'Při lepším počasí bychom zůstali déle.',
        de: [{ text: 'Bei besserem Wetter', pos: 'adj_prep' }, { text: 'wären', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'länger', pos: 'adj_prep' }, { text: 'geblieben', pos: 'verb' }],
        distractors: [{ text: 'hätten', pos: 'verb' }, { text: 'bleiben', pos: 'verb' }],
        formula: C1X_INFO_KONJV.formula,
        formulaLabel: C1X_INFO_KONJV.label,
        rule: C1X_INFO_KONJV.rule
      },
      {
        cz: 'Tu chybu jsi mohl(a) snadno poznat.',
        de: [{ text: 'Den Fehler', pos: 'noun' }, { text: 'hättest', pos: 'verb' }, { text: 'du', pos: 'noun' }, { text: 'leicht', pos: 'adj_prep' }, { text: 'erkennen können', pos: 'verb' }],
        distractors: [{ text: 'hast', pos: 'verb' }, { text: 'erkannt gekonnt', pos: 'verb' }],
        formula: C1X_INFO_KONJV.formula,
        formulaLabel: C1X_INFO_KONJV.label,
        rule: C1X_INFO_KONJV.rule
      },
      {
        cz: 'Bez dotace by projekt ztroskotal.',
        de: [{ text: 'Ohne die Subvention', pos: 'adj_prep' }, { text: 'wäre', pos: 'verb' }, { text: 'das Projekt', pos: 'noun' }, { text: 'gescheitert', pos: 'verb' }],
        distractors: [{ text: 'hätte', pos: 'verb' }, { text: 'scheitern', pos: 'verb' }],
        formula: C1X_INFO_KONJV.formula,
        formulaLabel: C1X_INFO_KONJV.label,
        rule: C1X_INFO_KONJV.rule
      },
      {
        cz: 'Rádi bychom se to dozvěděli dřív.',
        de: [{ text: 'Gern', pos: 'adj_prep' }, { text: 'hätten', pos: 'verb' }, { text: 'wir', pos: 'noun' }, { text: 'das früher', pos: 'noun' }, { text: 'erfahren', pos: 'verb' }],
        distractors: [{ text: 'würden', pos: 'verb' }, { text: 'erfuhren', pos: 'verb' }],
        formula: C1X_INFO_KONJV.formula,
        formulaLabel: C1X_INFO_KONJV.label,
        rule: C1X_INFO_KONJV.rule
      },
      {
        cz: 'Pak by bylo celé jednání zbytečné.',
        de: [{ text: 'Dann', pos: 'adj_prep' }, { text: 'wäre', pos: 'verb' }, { text: 'die ganze Verhandlung', pos: 'noun' }, { text: 'überflüssig gewesen', pos: 'verb' }],
        distractors: [{ text: 'hätte', pos: 'verb' }, { text: 'überflüssig geworden', pos: 'verb' }],
        formula: C1X_INFO_KONJV.formula,
        formulaLabel: C1X_INFO_KONJV.label,
        rule: C1X_INFO_KONJV.rule
      },
      {
        cz: 'S trochou prozíravosti se ten problém dal předvídat.',
        de: [{ text: 'Mit etwas Weitsicht', pos: 'adj_prep' }, { text: 'hätte', pos: 'verb' }, { text: 'man', pos: 'noun' }, { text: 'das Problem', pos: 'noun' }, { text: 'vorhersehen können', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'vorhergesehen', pos: 'verb' }],
        formula: C1X_INFO_KONJV.formula,
        formulaLabel: C1X_INFO_KONJV.label,
        rule: C1X_INFO_KONJV.rule
      },
      {
        cz: 'V tom případě bych svou výpověď vzal(a) zpět.',
        de: [{ text: 'In diesem Fall', pos: 'adj_prep' }, { text: 'hätte', pos: 'verb' }, { text: 'ich', pos: 'noun' }, { text: 'meine Kündigung', pos: 'noun' }, { text: 'zurückgezogen', pos: 'verb' }],
        distractors: [{ text: 'habe', pos: 'verb' }, { text: 'zurückziehen', pos: 'verb' }],
        formula: C1X_INFO_KONJV.formula,
        formulaLabel: C1X_INFO_KONJV.label,
        rule: C1X_INFO_KONJV.rule
      }
    ])
  },
  {
    id: 'c1-2',
    sectionId: 'sec-5',
    level: 'C1',
    title: '2. Musí se to udělat: trpný rod se způsobovým slovesem',
    subtitle: 'muss / kann + příčestí + werden',
    xpReward: 70,
    wordsCount: 100,
    vocabRankRange: [2101, 2200],
    exercises: buildExercisesForLevel('c1-2', 'C1', [
      {
        cz: 'Žádost musí být podána do pátku.',
        de: [{ text: 'Der Antrag', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'bis Freitag', pos: 'adj_prep' }, { text: 'eingereicht werden', pos: 'verb' }],
        distractors: [{ text: 'wird', pos: 'verb' }, { text: 'einreichen', pos: 'verb' }],
        formula: C1X_INFO_MPASSIV.formula,
        formulaLabel: C1X_INFO_MPASSIV.label,
        rule: C1X_INFO_MPASSIV.rule
      },
      {
        cz: 'Smlouva musí být úředně ověřena.',
        de: [{ text: 'Der Vertrag', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'amtlich', pos: 'adj_prep' }, { text: 'beglaubigt werden', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'beglaubigen', pos: 'verb' }],
        formula: C1X_INFO_MPASSIV.formula,
        formulaLabel: C1X_INFO_MPASSIV.label,
        rule: C1X_INFO_MPASSIV.rule
      },
      {
        cz: 'Ta chyba se dá snadno odstranit.',
        de: [{ text: 'Der Fehler', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'leicht', pos: 'adj_prep' }, { text: 'behoben werden', pos: 'verb' }],
        distractors: [{ text: 'wird', pos: 'verb' }, { text: 'beheben', pos: 'verb' }],
        formula: C1X_INFO_MPASSIV.formula,
        formulaLabel: C1X_INFO_MPASSIV.label,
        rule: C1X_INFO_MPASSIV.rule
      },
      {
        cz: 'Údaje by měly být pečlivě vyhodnoceny.',
        de: [{ text: 'Die Daten', pos: 'noun' }, { text: 'sollten', pos: 'verb' }, { text: 'sorgfältig', pos: 'adj_prep' }, { text: 'ausgewertet werden', pos: 'verb' }],
        distractors: [{ text: 'werden', pos: 'verb' }, { text: 'auswerten', pos: 'verb' }],
        formula: C1X_INFO_MPASSIV.formula,
        formulaLabel: C1X_INFO_MPASSIV.label,
        rule: C1X_INFO_MPASSIV.rule
      },
      {
        cz: 'V budoucnu se musí brát větší ohled na životní prostředí.',
        de: [{ text: 'In Zukunft', pos: 'adj_prep' }, { text: 'muss', pos: 'verb' }, { text: 'mehr Rücksicht auf die Umwelt', pos: 'noun' }, { text: 'genommen werden', pos: 'verb' }],
        distractors: [{ text: 'wird', pos: 'verb' }, { text: 'nehmen', pos: 'verb' }],
        formula: C1X_INFO_MPASSIV.formula,
        formulaLabel: C1X_INFO_MPASSIV.label,
        rule: C1X_INFO_MPASSIV.rule
      },
      {
        cz: 'Ta opatření musí být okamžitě zahájena.',
        de: [{ text: 'Die Maßnahmen', pos: 'noun' }, { text: 'müssen', pos: 'verb' }, { text: 'sofort', pos: 'adj_prep' }, { text: 'eingeleitet werden', pos: 'verb' }],
        distractors: [{ text: 'muss', pos: 'verb' }, { text: 'einleiten', pos: 'verb' }],
        formula: C1X_INFO_MPASSIV.formula,
        formulaLabel: C1X_INFO_MPASSIV.label,
        rule: C1X_INFO_MPASSIV.rule
      },
      {
        cz: 'Bez souhlasu se data nesmějí předávat.',
        de: [{ text: 'Ohne Zustimmung', pos: 'adj_prep' }, { text: 'dürfen', pos: 'verb' }, { text: 'die Daten', pos: 'noun' }, { text: 'nicht', pos: 'adj_prep' }, { text: 'weitergegeben werden', pos: 'verb' }],
        distractors: [{ text: 'darf', pos: 'verb' }, { text: 'weitergeben', pos: 'verb' }],
        formula: C1X_INFO_MPASSIV.formula,
        formulaLabel: C1X_INFO_MPASSIV.label,
        rule: C1X_INFO_MPASSIV.rule
      },
      {
        cz: 'Toto rozhodnutí lze napadnout u soudu.',
        de: [{ text: 'Diese Entscheidung', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'vor Gericht', pos: 'adj_prep' }, { text: 'angefochten werden', pos: 'verb' }],
        distractors: [{ text: 'wird', pos: 'verb' }, { text: 'anfechten', pos: 'verb' }],
        formula: C1X_INFO_MPASSIV.formula,
        formulaLabel: C1X_INFO_MPASSIV.label,
        rule: C1X_INFO_MPASSIV.rule
      },
      {
        cz: 'Náklady musí převzít pojišťovna.',
        de: [{ text: 'Die Kosten', pos: 'noun' }, { text: 'müssen', pos: 'verb' }, { text: 'von der Versicherung', pos: 'adj_prep' }, { text: 'übernommen werden', pos: 'verb' }],
        distractors: [{ text: 'werden', pos: 'verb' }, { text: 'übernehmen', pos: 'verb' }],
        formula: C1X_INFO_MPASSIV.formula,
        formulaLabel: C1X_INFO_MPASSIV.label,
        rule: C1X_INFO_MPASSIV.rule
      },
      {
        cz: 'Zpoždění se snad ještě dá dohnat.',
        de: [{ text: 'Die Verspätung', pos: 'noun' }, { text: 'kann', pos: 'verb' }, { text: 'hoffentlich noch', pos: 'adj_prep' }, { text: 'aufgeholt werden', pos: 'verb' }],
        distractors: [{ text: 'wird', pos: 'verb' }, { text: 'aufholen', pos: 'verb' }],
        formula: C1X_INFO_MPASSIV.formula,
        formulaLabel: C1X_INFO_MPASSIV.label,
        rule: C1X_INFO_MPASSIV.rule
      }
    ])
  },
  {
    id: 'c1-3',
    sectionId: 'sec-5',
    level: 'C1',
    title: '3. Čím déle, tím lépe: je … desto',
    subtitle: 'dvě věty v jedné',
    xpReward: 70,
    wordsCount: 100,
    vocabRankRange: [2201, 2300],
    exercises: buildExercisesForLevel('c1-3', 'C1', [
      {
        cz: 'Čím déle čekáme, tím je to dražší.',
        de: [{ text: 'Je länger', pos: 'adj_prep' }, { text: 'wir', pos: 'noun' }, { text: 'warten,', pos: 'verb' }, { text: 'desto teurer', pos: 'adj_prep' }, { text: 'wird', pos: 'verb' }, { text: 'es', pos: 'noun' }],
        distractors: [{ text: 'werden', pos: 'verb' }, { text: 'je teurer', pos: 'adj_prep' }],
        formula: C1X_INFO_JE.formula,
        formulaLabel: C1X_INFO_JE.label,
        rule: C1X_INFO_JE.rule
      },
      {
        cz: 'Čím víc trénuješ, tím jsi jistější.',
        de: [{ text: 'Je mehr', pos: 'adj_prep' }, { text: 'du', pos: 'noun' }, { text: 'trainierst,', pos: 'verb' }, { text: 'desto sicherer', pos: 'adj_prep' }, { text: 'wirst', pos: 'verb' }, { text: 'du', pos: 'noun' }],
        distractors: [{ text: 'trainieren', pos: 'verb' }, { text: 'desto sicher', pos: 'adj_prep' }],
        formula: C1X_INFO_JE.formula,
        formulaLabel: C1X_INFO_JE.label,
        rule: C1X_INFO_JE.rule
      },
      {
        cz: 'Čím dřív začneme, tím dřív budeme hotovi.',
        de: [{ text: 'Je früher', pos: 'adj_prep' }, { text: 'wir', pos: 'noun' }, { text: 'anfangen,', pos: 'verb' }, { text: 'desto eher', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }, { text: 'wir fertig', pos: 'noun' }],
        distractors: [{ text: 'fangen an', pos: 'verb' }, { text: 'je eher', pos: 'adj_prep' }],
        formula: C1X_INFO_JE.formula,
        formulaLabel: C1X_INFO_JE.label,
        rule: C1X_INFO_JE.rule
      },
      {
        cz: 'Čím složitější je úkol, tím víc času potřebujeme.',
        de: [{ text: 'Je komplizierter', pos: 'adj_prep' }, { text: 'die Aufgabe', pos: 'noun' }, { text: 'ist,', pos: 'verb' }, { text: 'desto mehr Zeit', pos: 'adj_prep' }, { text: 'brauchen', pos: 'verb' }, { text: 'wir', pos: 'noun' }],
        distractors: [{ text: 'sind', pos: 'verb' }, { text: 'desto viel Zeit', pos: 'adj_prep' }],
        formula: C1X_INFO_JE.formula,
        formulaLabel: C1X_INFO_JE.label,
        rule: C1X_INFO_JE.rule
      },
      {
        cz: 'Čím víc o tom vím, tím méně tomu rozumím.',
        de: [{ text: 'Je mehr', pos: 'adj_prep' }, { text: 'ich', pos: 'noun' }, { text: 'darüber weiß,', pos: 'verb' }, { text: 'desto weniger', pos: 'adj_prep' }, { text: 'verstehe', pos: 'verb' }, { text: 'ich es', pos: 'noun' }],
        distractors: [{ text: 'wissen', pos: 'verb' }, { text: 'desto wenig', pos: 'adj_prep' }],
        formula: C1X_INFO_JE.formula,
        formulaLabel: C1X_INFO_JE.label,
        rule: C1X_INFO_JE.rule
      },
      {
        cz: 'Čím vyšší je poptávka, tím vyšší jsou ceny.',
        de: [{ text: 'Je höher', pos: 'adj_prep' }, { text: 'die Nachfrage', pos: 'noun' }, { text: 'ist,', pos: 'verb' }, { text: 'desto höher', pos: 'adj_prep' }, { text: 'sind', pos: 'verb' }, { text: 'die Preise', pos: 'noun' }],
        distractors: [{ text: 'wird', pos: 'verb' }, { text: 'desto hoch', pos: 'adj_prep' }],
        formula: C1X_INFO_JE.formula,
        formulaLabel: C1X_INFO_JE.label,
        rule: C1X_INFO_JE.rule
      },
      {
        cz: 'Čím pečlivěji plánuješ, tím méně překvapení zažiješ.',
        de: [{ text: 'Je sorgfältiger', pos: 'adj_prep' }, { text: 'du', pos: 'noun' }, { text: 'planst,', pos: 'verb' }, { text: 'desto weniger Überraschungen', pos: 'adj_prep' }, { text: 'erlebst', pos: 'verb' }, { text: 'du', pos: 'noun' }],
        distractors: [{ text: 'planen', pos: 'verb' }, { text: 'desto wenig Überraschungen', pos: 'adj_prep' }],
        formula: C1X_INFO_JE.formula,
        formulaLabel: C1X_INFO_JE.label,
        rule: C1X_INFO_JE.rule
      },
      {
        cz: 'Čím déle o tom přemýšlím, tím přesvědčivější mi to připadá.',
        de: [{ text: 'Je länger', pos: 'adj_prep' }, { text: 'ich', pos: 'noun' }, { text: 'darüber nachdenke,', pos: 'verb' }, { text: 'desto plausibler', pos: 'adj_prep' }, { text: 'erscheint', pos: 'verb' }, { text: 'es mir', pos: 'noun' }],
        distractors: [{ text: 'nachdenken', pos: 'verb' }, { text: 'desto plausibel', pos: 'adj_prep' }],
        formula: C1X_INFO_JE.formula,
        formulaLabel: C1X_INFO_JE.label,
        rule: C1X_INFO_JE.rule
      },
      {
        cz: 'Čím je člověk starší, tím je rozvážnější.',
        de: [{ text: 'Je älter', pos: 'adj_prep' }, { text: 'man', pos: 'noun' }, { text: 'wird,', pos: 'verb' }, { text: 'desto besonnener', pos: 'adj_prep' }, { text: 'ist', pos: 'verb' }, { text: 'man', pos: 'noun' }],
        distractors: [{ text: 'werden', pos: 'verb' }, { text: 'desto besonnen', pos: 'adj_prep' }],
        formula: C1X_INFO_JE.formula,
        formulaLabel: C1X_INFO_JE.label,
        rule: C1X_INFO_JE.rule
      },
      {
        cz: 'Čím otevřeněji spolu mluvíme, tím lépe spolupracujeme.',
        de: [{ text: 'Je offener', pos: 'adj_prep' }, { text: 'wir', pos: 'noun' }, { text: 'miteinander reden,', pos: 'verb' }, { text: 'desto besser', pos: 'adj_prep' }, { text: 'arbeiten', pos: 'verb' }, { text: 'wir zusammen', pos: 'noun' }],
        distractors: [{ text: 'reden wir', pos: 'verb' }, { text: 'desto gut', pos: 'adj_prep' }],
        formula: C1X_INFO_JE.formula,
        formulaLabel: C1X_INFO_JE.label,
        rule: C1X_INFO_JE.rule
      }
    ])
  },
  {
    id: 'c1-4',
    sectionId: 'sec-5',
    level: 'C1',
    title: '4. Úřední a odborný styl: předložky s 2. pádem',
    subtitle: 'Aufgrund … wurde …',
    xpReward: 70,
    wordsCount: 100,
    vocabRankRange: [2301, 2400],
    exercises: buildExercisesForLevel('c1-4', 'C1', [
      {
        cz: 'Kvůli vysoké poptávce byly zvýšeny ceny.',
        de: [{ text: 'Aufgrund der hohen Nachfrage', pos: 'adj_prep' }, { text: 'wurden', pos: 'verb' }, { text: 'die Preise', pos: 'noun' }, { text: 'erhöht', pos: 'verb' }],
        distractors: [{ text: 'wurde', pos: 'verb' }, { text: 'erhöhen', pos: 'verb' }],
        formula: C1X_INFO_NOMINAL.formula,
        formulaLabel: C1X_INFO_NOMINAL.label,
        rule: C1X_INFO_NOMINAL.rule
      },
      {
        cz: 'Pro nedostatek důkazů bylo řízení zastaveno.',
        de: [{ text: 'Mangels Beweisen', pos: 'adj_prep' }, { text: 'wurde', pos: 'verb' }, { text: 'das Verfahren', pos: 'noun' }, { text: 'eingestellt', pos: 'verb' }],
        distractors: [{ text: 'wurden', pos: 'verb' }, { text: 'einstellen', pos: 'verb' }],
        formula: C1X_INFO_NOMINAL.formula,
        formulaLabel: C1X_INFO_NOMINAL.label,
        rule: C1X_INFO_NOMINAL.rule
      },
      {
        cz: 'V průběhu jednání byl nalezen kompromis.',
        de: [{ text: 'Im Zuge der Verhandlungen', pos: 'adj_prep' }, { text: 'wurde', pos: 'verb' }, { text: 'ein Kompromiss', pos: 'noun' }, { text: 'gefunden', pos: 'verb' }],
        distractors: [{ text: 'wurden', pos: 'verb' }, { text: 'finden', pos: 'verb' }],
        formula: C1X_INFO_NOMINAL.formula,
        formulaLabel: C1X_INFO_NOMINAL.label,
        rule: C1X_INFO_NOMINAL.rule
      },
      {
        cz: 'Na základě studie byla pravidla zpřísněna.',
        de: [{ text: 'Anhand der Studie', pos: 'adj_prep' }, { text: 'wurden', pos: 'verb' }, { text: 'die Regeln', pos: 'noun' }, { text: 'verschärft', pos: 'verb' }],
        distractors: [{ text: 'wurde', pos: 'verb' }, { text: 'verschärfen', pos: 'verb' }],
        formula: C1X_INFO_NOMINAL.formula,
        formulaLabel: C1X_INFO_NOMINAL.label,
        rule: C1X_INFO_NOMINAL.rule
      },
      {
        cz: 'Bez ohledu na kritiku byl zákon schválen.',
        de: [{ text: 'Ungeachtet der Kritik', pos: 'adj_prep' }, { text: 'wurde', pos: 'verb' }, { text: 'das Gesetz', pos: 'noun' }, { text: 'verabschiedet', pos: 'verb' }],
        distractors: [{ text: 'wurden', pos: 'verb' }, { text: 'verabschieden', pos: 'verb' }],
        formula: C1X_INFO_NOMINAL.formula,
        formulaLabel: C1X_INFO_NOMINAL.label,
        rule: C1X_INFO_NOMINAL.rule
      },
      {
        cz: 'Ze strany vedení byl projekt podpořen.',
        de: [{ text: 'Seitens der Leitung', pos: 'adj_prep' }, { text: 'wurde', pos: 'verb' }, { text: 'das Projekt', pos: 'noun' }, { text: 'unterstützt', pos: 'verb' }],
        distractors: [{ text: 'wurden', pos: 'verb' }, { text: 'unterstützen', pos: 'verb' }],
        formula: C1X_INFO_NOMINAL.formula,
        formulaLabel: C1X_INFO_NOMINAL.label,
        rule: C1X_INFO_NOMINAL.rule
      },
      {
        cz: 'Za účelem úspor byly sloučeny dvě pobočky.',
        de: [{ text: 'Zwecks Kosteneinsparung', pos: 'adj_prep' }, { text: 'wurden', pos: 'verb' }, { text: 'zwei Niederlassungen', pos: 'noun' }, { text: 'zusammengelegt', pos: 'verb' }],
        distractors: [{ text: 'wurde', pos: 'verb' }, { text: 'zusammenlegen', pos: 'verb' }],
        formula: C1X_INFO_NOMINAL.formula,
        formulaLabel: C1X_INFO_NOMINAL.label,
        rule: C1X_INFO_NOMINAL.rule
      },
      {
        cz: 'Po dlouhé diskusi bylo rozhodnutí odloženo.',
        de: [{ text: 'Nach langer Diskussion', pos: 'adj_prep' }, { text: 'wurde', pos: 'verb' }, { text: 'die Entscheidung', pos: 'noun' }, { text: 'vertagt', pos: 'verb' }],
        distractors: [{ text: 'wurden', pos: 'verb' }, { text: 'vertagen', pos: 'verb' }],
        formula: C1X_INFO_NOMINAL.formula,
        formulaLabel: C1X_INFO_NOMINAL.label,
        rule: C1X_INFO_NOMINAL.rule
      },
      {
        cz: 'V důsledku povodně byly evakuovány celé vesnice.',
        de: [{ text: 'Infolge des Hochwassers', pos: 'adj_prep' }, { text: 'wurden', pos: 'verb' }, { text: 'ganze Dörfer', pos: 'noun' }, { text: 'evakuiert', pos: 'verb' }],
        distractors: [{ text: 'wurde', pos: 'verb' }, { text: 'evakuieren', pos: 'verb' }],
        formula: C1X_INFO_NOMINAL.formula,
        formulaLabel: C1X_INFO_NOMINAL.label,
        rule: C1X_INFO_NOMINAL.rule
      },
      {
        cz: 'Nedaleko města byl objeven starý hrob.',
        de: [{ text: 'Unweit der Stadt', pos: 'adj_prep' }, { text: 'wurde', pos: 'verb' }, { text: 'ein altes Grab', pos: 'noun' }, { text: 'entdeckt', pos: 'verb' }],
        distractors: [{ text: 'wurden', pos: 'verb' }, { text: 'entdecken', pos: 'verb' }],
        formula: C1X_INFO_NOMINAL.formula,
        formulaLabel: C1X_INFO_NOMINAL.label,
        rule: C1X_INFO_NOMINAL.rule
      }
    ])
  },
  {
    id: 'c1-5',
    sectionId: 'sec-5',
    level: 'C1',
    title: '5. Asi se to stalo: domněnka',
    subtitle: 'dürfte / müsste + haben / sein',
    xpReward: 70,
    wordsCount: 100,
    vocabRankRange: [2401, 2500],
    exercises: buildExercisesForLevel('c1-5', 'C1', [
      {
        cz: 'Nejspíš zmeškal vlak.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'dürfte', pos: 'verb' }, { text: 'den Zug', pos: 'noun' }, { text: 'verpasst haben', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'verpassen', pos: 'verb' }],
        formula: C1X_INFO_VERMUT.formula,
        formulaLabel: C1X_INFO_VERMUT.label,
        rule: C1X_INFO_VERMUT.rule
      },
      {
        cz: 'Ta zpráva už by měla mezitím dorazit.',
        de: [{ text: 'Die Nachricht', pos: 'noun' }, { text: 'müsste', pos: 'verb' }, { text: 'inzwischen', pos: 'adj_prep' }, { text: 'angekommen sein', pos: 'verb' }],
        distractors: [{ text: 'hätte', pos: 'verb' }, { text: 'ankommen', pos: 'verb' }],
        formula: C1X_INFO_VERMUT.formula,
        formulaLabel: C1X_INFO_VERMUT.label,
        rule: C1X_INFO_VERMUT.rule
      },
      {
        cz: 'Možná se prostě spletla.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'könnte', pos: 'verb' }, { text: 'sich einfach', pos: 'adj_prep' }, { text: 'geirrt haben', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'irren', pos: 'verb' }],
        formula: C1X_INFO_VERMUT.formula,
        formulaLabel: C1X_INFO_VERMUT.label,
        rule: C1X_INFO_VERMUT.rule
      },
      {
        cz: 'Chyba nejspíš vznikla při měření.',
        de: [{ text: 'Der Fehler', pos: 'noun' }, { text: 'dürfte', pos: 'verb' }, { text: 'bei der Messung', pos: 'adj_prep' }, { text: 'entstanden sein', pos: 'verb' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'entstehen', pos: 'verb' }],
        formula: C1X_INFO_VERMUT.formula,
        formulaLabel: C1X_INFO_VERMUT.label,
        rule: C1X_INFO_VERMUT.rule
      },
      {
        cz: 'Ten dopis se musel cestou ztratit.',
        de: [{ text: 'Der Brief', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'unterwegs', pos: 'adj_prep' }, { text: 'verloren gegangen sein', pos: 'verb' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'verloren gehen', pos: 'verb' }],
        formula: C1X_INFO_VERMUT.formula,
        formulaLabel: C1X_INFO_VERMUT.label,
        rule: C1X_INFO_VERMUT.rule
      },
      {
        cz: 'Nejspíš o tom nic nevěděli.',
        de: [{ text: 'Sie', pos: 'noun' }, { text: 'dürften', pos: 'verb' }, { text: 'davon nichts', pos: 'noun' }, { text: 'gewusst haben', pos: 'verb' }],
        distractors: [{ text: 'haben', pos: 'verb' }, { text: 'wissen', pos: 'verb' }],
        formula: C1X_INFO_VERMUT.formula,
        formulaLabel: C1X_INFO_VERMUT.label,
        rule: C1X_INFO_VERMUT.rule
      },
      {
        cz: 'Tým možná přehlédl lhůtu.',
        de: [{ text: 'Das Team', pos: 'noun' }, { text: 'könnte', pos: 'verb' }, { text: 'die Frist', pos: 'noun' }, { text: 'übersehen haben', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'übersehen werden', pos: 'verb' }],
        formula: C1X_INFO_VERMUT.formula,
        formulaLabel: C1X_INFO_VERMUT.label,
        rule: C1X_INFO_VERMUT.rule
      },
      {
        cz: 'Do té doby bude mít projekt dokončený.',
        de: [{ text: 'Bis dahin', pos: 'adj_prep' }, { text: 'wird', pos: 'verb' }, { text: 'er', pos: 'noun' }, { text: 'das Projekt', pos: 'noun' }, { text: 'abgeschlossen haben', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'abschließen', pos: 'verb' }],
        formula: C1X_INFO_VERMUT.formula,
        formulaLabel: C1X_INFO_VERMUT.label,
        rule: C1X_INFO_VERMUT.rule
      },
      {
        cz: 'Ten klíč musel někde vypadnout.',
        de: [{ text: 'Der Schlüssel', pos: 'noun' }, { text: 'muss', pos: 'verb' }, { text: 'irgendwo', pos: 'adj_prep' }, { text: 'herausgefallen sein', pos: 'verb' }],
        distractors: [{ text: 'hat', pos: 'verb' }, { text: 'herausfallen', pos: 'verb' }],
        formula: C1X_INFO_VERMUT.formula,
        formulaLabel: C1X_INFO_VERMUT.label,
        rule: C1X_INFO_VERMUT.rule
      },
      {
        cz: 'On už asi spí.',
        de: [{ text: 'Er', pos: 'noun' }, { text: 'wird', pos: 'verb' }, { text: 'wohl schon', pos: 'adj_prep' }, { text: 'schlafen', pos: 'verb' }],
        distractors: [{ text: 'ist', pos: 'verb' }, { text: 'geschlafen', pos: 'verb' }],
        formula: C1X_INFO_VERMUT.formula,
        formulaLabel: C1X_INFO_VERMUT.label,
        rule: C1X_INFO_VERMUT.rule
      }
    ])
  }
];

// ============================================================================
// FULL 2000 WORDS DATABASE ARCHITECTURE (A1 - B2)
// ============================================================================
const CURATED_CORE_WORDS: Omit<VocabWord, 'id' | 'rank'>[] = [
  // A1 Core
  { de: 'ich', cz: 'já', pos: 'noun', level: 'A1', category: 'Zájmena', exampleDe: 'Ich lerne jeden Tag Deutsch.', exampleCz: 'Učím se (já) každý den německy.' },
  { de: 'du', cz: 'ty', pos: 'noun', level: 'A1', category: 'Zájmena', exampleDe: 'Trinkst du gerne Kaffee?', exampleCz: 'Piješ (ty) rád kávu?' },
  { de: 'er / sie / es', cz: 'on / ona / ono', pos: 'noun', level: 'A1', category: 'Zájmena', exampleDe: 'Er sucht eine neue Wohnung.', exampleCz: 'Hledá (on) nový byt.' },
  { de: 'wir', cz: 'my', pos: 'noun', level: 'A1', category: 'Zájmena', exampleDe: 'Wir sprechen sehr gut Deutsch.', exampleCz: 'Mluvíme (my) velmi dobře německy.' },
  { de: 'sein (bin / ist)', cz: 'být (jsem / je)', pos: 'verb', level: 'A1', category: 'Základní slovesa', exampleDe: 'Das ist sehr wichtig.', exampleCz: 'To je velmi důležité.' },
  { de: 'haben (habe / hat)', cz: 'mít (mám / má)', pos: 'verb', level: 'A1', category: 'Základní slovesa', exampleDe: 'Ich habe heute Zeit.', exampleCz: 'Dnes mám (já) čas.' },
  { de: 'trinken', cz: 'pít', pos: 'verb', level: 'A1', category: 'Jídlo a pití', exampleDe: 'Ich trinke warmen Kaffee.', exampleCz: 'Piju (já) teplou kávu.' },
  { de: 'der Kaffee', cz: 'káva', pos: 'noun', level: 'A1', category: 'Jídlo a pití', exampleDe: 'Der Kaffee ist frisch und heiß.', exampleCz: 'Káva je čerstvá a horká.' },
  { de: 'der Tee', cz: 'čaj', pos: 'noun', level: 'A1', category: 'Jídlo a pití', exampleDe: 'Morgens trinkt sie schwarzen Tee.', exampleCz: 'Ráno pije (ona) černý čaj.' },
  { de: 'das Wasser', cz: 'voda', pos: 'noun', level: 'A1', category: 'Jídlo a pití', exampleDe: 'Ich trinke kaltes Wasser.', exampleCz: 'Piju (já) studenou vodu.' },
  { de: 'das Brot', cz: 'chléb', pos: 'noun', level: 'A1', category: 'Jídlo a pití', exampleDe: 'Die Frau kauft frisches Brot.', exampleCz: 'Žena kupuje čerstvý chléb.' },
  { de: 'die Frau', cz: 'žena, paní', pos: 'noun', level: 'A1', category: 'Lidé a rodina', exampleDe: 'Die Frau wohnt in Berlin.', exampleCz: 'Žena bydlí v Berlíně.' },
  { de: 'der Mann', cz: 'muž', pos: 'noun', level: 'A1', category: 'Lidé a rodina', exampleDe: 'Der Mann arbeitet viel.', exampleCz: 'Muž hodně pracuje.' },
  { de: 'der Bruder', cz: 'bratr', pos: 'noun', level: 'A1', category: 'Lidé a rodina', exampleDe: 'Mein Bruder arbeitet in einer großen Stadt.', exampleCz: 'Můj bratr pracuje ve velkém městě.' },
  { de: 'die Schwester', cz: 'sestra', pos: 'noun', level: 'A1', category: 'Lidé a rodina', exampleDe: 'Meine Schwester studiert in Wien.', exampleCz: 'Moje sestra studuje ve Vídni.' },
  { de: 'kaufen', cz: 'koupit, kupovat', pos: 'verb', level: 'A1', category: 'Každodenní život', exampleDe: 'Wir kaufen frisches Obst.', exampleCz: 'Kupujeme (my) čerstvé ovoce.' },
  { de: 'arbeiten', cz: 'pracovat', pos: 'verb', level: 'A1', category: 'Práce', exampleDe: 'Er arbeitet in München.', exampleCz: 'Pracuje (on) v Mnichově.' },
  { de: 'wohnen', cz: 'bydlet', pos: 'verb', level: 'A1', category: 'Bydlení', exampleDe: 'Wo wohnst du?', exampleCz: 'Kde bydlíš (ty)?' },
  { de: 'sprechen', cz: 'mluvit', pos: 'verb', level: 'A1', category: 'Komunikace', exampleDe: 'Wir sprechen Deutsch.', exampleCz: 'Mluvíme (my) německy.' },
  { de: 'lernen', cz: 'učit se', pos: 'verb', level: 'A1', category: 'Vzdělávání', exampleDe: 'Ich lerne neue Wörter.', exampleCz: 'Učím se (já) nová slovíčka.' },
  { de: 'suchen', cz: 'hledat', pos: 'verb', level: 'A1', category: 'Každodenní život', exampleDe: 'Er sucht eine neue Wohnung.', exampleCz: 'Hledá (on) nový byt.' },
  { de: 'die Wohnung', cz: 'byt', pos: 'noun', level: 'A1', category: 'Bydlení', exampleDe: 'Die Wohnung ist hell und groß.', exampleCz: 'Byt je světlý a velký.' },
  { de: 'das Haus', cz: 'dům', pos: 'noun', level: 'A1', category: 'Bydlení', exampleDe: 'Das Haus hat einen Garten.', exampleCz: 'Dům má zahradu.' },
  { de: 'die Stadt', cz: 'město', pos: 'noun', level: 'A1', category: 'Místa', exampleDe: 'Berlin ist eine große Stadt.', exampleCz: 'Berlín je velké město.' },
  { de: 'heute', cz: 'dnes', pos: 'adj_prep', level: 'A1', category: 'Čas a frekvence', exampleDe: 'Heute bleiben wir zu Hause.', exampleCz: 'Dnes zůstáváme (my) doma.' },
  { de: 'morgen', cz: 'zítra', pos: 'adj_prep', level: 'A1', category: 'Čas a frekvence', exampleDe: 'Morgen fahren wir nach Prag.', exampleCz: 'Zítra jedeme (my) do Prahy.' },
  { de: 'morgens', cz: 'ráno (pravidelně)', pos: 'adj_prep', level: 'A1', category: 'Čas a frekvence', exampleDe: 'Morgens trinke ich Kaffee.', exampleCz: 'Ráno piju (já) kávu.' },
  { de: 'warm', cz: 'teplý, teplo', pos: 'adj_prep', level: 'A1', category: 'Přídavná jména', exampleDe: 'Heute ist es draußen warm.', exampleCz: 'Dnes je venku teplo.' },
  { de: 'kalt', cz: 'studený, chladno', pos: 'adj_prep', level: 'A1', category: 'Přídavná jména', exampleDe: 'Das Wasser ist sehr kalt.', exampleCz: 'Voda je velmi studená.' },
  { de: 'frisch', cz: 'čerstvý', pos: 'adj_prep', level: 'A1', category: 'Přídavná jména', exampleDe: 'Ich mag frisches Brot.', exampleCz: 'Mám (já) rád čerstvý chléb.' },
  { de: 'neu', cz: 'nový', pos: 'adj_prep', level: 'A1', category: 'Přídavná jména', exampleDe: 'Das ist mein neues Auto.', exampleCz: 'To je moje nové auto.' },
  { de: 'groß', cz: 'velký', pos: 'adj_prep', level: 'A1', category: 'Přídavná jména', exampleDe: 'Wir wohnen in einer großen Stadt.', exampleCz: 'Bydlíme (my) ve velkém městě.' },
  { de: 'klein', cz: 'malý', pos: 'adj_prep', level: 'A1', category: 'Přídavná jména', exampleDe: 'Das Zimmer ist klein.', exampleCz: 'Pokoj je malý.' },
  { de: 'gut', cz: 'dobrý, dobře', pos: 'adj_prep', level: 'A1', category: 'Přídavná jména', exampleDe: 'Du sprichst gut Deutsch.', exampleCz: 'Mluvíš (ty) dobře německy.' },
  { de: 'schnell', cz: 'rychlý, rychle', pos: 'adj_prep', level: 'A1', category: 'Přídavná jména', exampleDe: 'Der Zug fährt sehr schnell.', exampleCz: 'Vlak jede velmi rychle.' },
  // A2 Core
  { de: 'fahren', cz: 'jet, jezdit', pos: 'verb', level: 'A2', category: 'Cestování', exampleDe: 'Heute fahren wir mit dem schnellen Zug.', exampleCz: 'Dnes jedeme (my) rychlým vlakem.' },
  { de: 'der Zug', cz: 'vlak', pos: 'noun', level: 'A2', category: 'Cestování', exampleDe: 'Der Zug kommt pünktlich an.', exampleCz: 'Vlak přijíždí včas.' },
  { de: 'der Bahnhof', cz: 'nádraží', pos: 'noun', level: 'A2', category: 'Cestování', exampleDe: 'Wo ist der Hauptbahnhof?', exampleCz: 'Kde je hlavní nádraží?' },
  { de: 'die Fahrkarte', cz: 'jízdenka', pos: 'noun', level: 'A2', category: 'Cestování', exampleDe: 'Ich muss eine Fahrkarte kaufen.', exampleCz: 'Musím (já) si koupit jízdenku.' },
  { de: 'besuchen', cz: 'navštívit', pos: 'verb', level: 'A2', category: 'Volný čas', exampleDe: 'In Berlin besuchen wir ein Museum.', exampleCz: 'V Berlíně navštívíme (my) muzeum.' },
  { de: 'das Museum', cz: 'muzeum', pos: 'noun', level: 'A2', category: 'Kultura', exampleDe: 'Das Museum ist am Montag geschlossen.', exampleCz: 'Muzeum je v pondělí zavřené.' },
  { de: 'bekannt', cz: 'známý', pos: 'adj_prep', level: 'A2', category: 'Přídavná jména', exampleDe: 'Das ist ein bekanntes Restaurant.', exampleCz: 'To je známá restaurace.' },
  { de: 'mit (Dativ)', cz: 's, pomocí (3. pád)', pos: 'adj_prep', level: 'A2', category: 'Předložky', exampleDe: 'Ich fahre mit dem Bus zur Arbeit.', exampleCz: 'Jezdím (já) autobusem do práce.' },
  { de: 'nach (Dativ)', cz: 'do (města/státu), po', pos: 'adj_prep', level: 'A2', category: 'Předložky', exampleDe: 'Wir reisen morgen nach Deutschland.', exampleCz: 'Zítra cestujeme (my) do Německa.' },
  { de: 'der Flughafen', cz: 'letiště', pos: 'noun', level: 'A2', category: 'Cestování', exampleDe: 'Wir fahren zum Flughafen.', exampleCz: 'Jedeme (my) na letiště.' },
  // B1 Core
  { de: 'müssen (muss)', cz: 'muset (musím)', pos: 'verb', level: 'B1', category: 'Modální slovesa', exampleDe: 'Ich muss heute länger arbeiten.', exampleCz: 'Dnes musím (já) pracovat déle.' },
  { de: 'wollen (will)', cz: 'chtít (chci)', pos: 'verb', level: 'B1', category: 'Modální slovesa', exampleDe: 'Wir wollen fließend Deutsch sprechen.', exampleCz: 'Chceme (my) mluvit plynule německy.' },
  { de: 'können (kann)', cz: 'moci, umět (mohu)', pos: 'verb', level: 'B1', category: 'Modální slovesa', exampleDe: 'Kannst du mir bitte helfen?', exampleCz: 'Můžeš (ty) mi prosím pomoct?' },
  { de: 'fließend', cz: 'plynule', pos: 'adj_prep', level: 'B1', category: 'Komunikace', exampleDe: 'Sie spricht fließend Deutsch.', exampleCz: 'Mluví (ona) plynule německy.' },
  { de: 'die Erfahrung', cz: 'zkušenost', pos: 'noun', level: 'B1', category: 'Práce a kariéra', exampleDe: 'Er hat viel Erfahrung in diesem Bereich.', exampleCz: 'V této oblasti má (on) mnoho zkušeností.' },
  { de: 'entscheiden', cz: 'rozhodnout', pos: 'verb', level: 'B1', category: 'Myšlení', exampleDe: 'Wir müssen uns bald entscheiden.', exampleCz: 'Musíme (my) se brzy rozhodnout.' },
  { de: 'vorbereiten', cz: 'připravit', pos: 'verb', level: 'B1', category: 'Práce a kariéra', exampleDe: 'Ich bereite die Präsentation vor.', exampleCz: 'Připravuji (já) prezentaci.' },
  // B2 Core
  { de: 'der Vertrag', cz: 'smlouva', pos: 'noun', level: 'B2', category: 'Obchod a právo', exampleDe: 'Morgen können wir den Vertrag unterschreiben.', exampleCz: 'Zítra můžeme (my) podepsat smlouvu.' },
  { de: 'unterschreiben', cz: 'podepsat', pos: 'verb', level: 'B2', category: 'Obchod a právo', exampleDe: 'Bitte unterschreiben Sie hier.', exampleCz: 'Prosím podepište se (Vy) zde.' },
  { de: 'die Lösung', cz: 'řešení', pos: 'noun', level: 'B2', category: 'Argumentace', exampleDe: 'Wir suchen eine gemeinsame Lösung.', exampleCz: 'Hledáme (my) společné řešení.' },
  { de: 'gemeinsam', cz: 'společný, společně', pos: 'adj_prep', level: 'B2', category: 'Přídavná jména', exampleDe: 'Das ist unser gemeinsames Ziel.', exampleCz: 'To je náš společný cíl.' },
  { de: 'trotzdem', cz: 'přesto, navzdory tomu', pos: 'adj_prep', level: 'B2', category: 'Spojovací výrazy', exampleDe: 'Trotzdem müssen wir weiterarbeiten.', exampleCz: 'Přesto musíme (my) pokračovat v práci.' },
  { de: 'die Verantwortung', cz: 'odpovědnost', pos: 'noun', level: 'B2', category: 'Práce a společnost', exampleDe: 'Er übernimmt die volle Verantwortung.', exampleCz: 'Přebírá (on) plnou odpovědnost.' },
  { de: 'überzeugen', cz: 'přesvědčit', pos: 'verb', level: 'B2', category: 'Argumentace', exampleDe: 'Das Argument hat mich überzeugt.', exampleCz: 'Tento argument mě přesvědčil.' },
  { de: 'die Voraussetzung', cz: 'předpoklad, podmínka', pos: 'noun', level: 'B2', category: 'Akademická němčina', exampleDe: 'Sprachkenntnisse sind eine wichtige Voraussetzung.', exampleCz: 'Jazykové znalosti jsou důležitým předpokladem.' }
];

// Deterministic generator to populate the full 2,000 German frequency words across A1-B2
// ============================================================================
// SKUTEČNÁ SLOVNÍ ZÁSOBA (A1–B2): řádek = německy|česky|druh (n/v/a)|kategorie
// ============================================================================
const VOCAB_DATA: Record<CefrLevel, string> = {
  A1: `
er|on|n|Zájmena
sie|ona, oni|n|Zájmena
es|ono, to|n|Zájmena
ihr|vy (více lidí)|n|Zájmena
Sie|Vy (vykání)|n|Zájmena
mein / meine|můj / moje|a|Zájmena
dein / deine|tvůj / tvoje|a|Zájmena
sein / seine|jeho|a|Zájmena
ihr / ihre|její / jejich|a|Zájmena
unser / unsere|náš / naše|a|Zájmena
euer / eure|váš / vaše (více lidí)|a|Zájmena
man|člověk, se (neosobně)|n|Zájmena
wer|kdo|a|Otázky
was|co|a|Otázky
wo|kde|a|Otázky
wohin|kam|a|Otázky
woher|odkud|a|Otázky
wann|kdy|a|Otázky
wie|jak|a|Otázky
warum|proč|a|Otázky
wie viel|kolik|a|Otázky
welcher / welche|který / která|a|Otázky
ja|ano|a|Komunikace
nein|ne|a|Komunikace
nicht|ne (zápor slovesa)|a|Komunikace
kein / keine|žádný / žádná|a|Komunikace
bitte|prosím|a|Komunikace
danke|děkuji|a|Komunikace
hallo|ahoj, dobrý den|a|Komunikace
tschüss|ahoj (na rozloučenou)|a|Komunikace
auf Wiedersehen|na shledanou|a|Komunikace
guten Morgen|dobré ráno|a|Komunikace
guten Tag|dobrý den|a|Komunikace
guten Abend|dobrý večer|a|Komunikace
gute Nacht|dobrou noc|a|Komunikace
Entschuldigung|promiňte|a|Komunikace
und|a|a|Spojky
oder|nebo|a|Spojky
aber|ale|a|Spojky
denn|protože (v hlavní větě)|a|Spojky
auch|také|a|Příslovce
sehr|velmi|a|Příslovce
viel|hodně, mnoho|a|Příslovce
wenig|málo|a|Příslovce
mehr|více|a|Příslovce
nur|jen, pouze|a|Příslovce
gern|rád|a|Příslovce
immer|vždy|a|Čas a frekvence
oft|často|a|Čas a frekvence
manchmal|někdy|a|Čas a frekvence
nie|nikdy|a|Čas a frekvence
jetzt|teď|a|Čas a frekvence
gleich|hned, za chvíli|a|Čas a frekvence
bald|brzy, zakrátko|a|Čas a frekvence
schon|už|a|Čas a frekvence
noch|ještě|a|Čas a frekvence
gestern|včera|a|Čas a frekvence
später|později|a|Čas a frekvence
früh|brzy (ráno)|a|Čas a frekvence
spät|pozdě|a|Čas a frekvence
abends|večer (pravidelně)|a|Čas a frekvence
mittags|v poledne|a|Čas a frekvence
hier|tady|a|Místa
dort|tam|a|Místa
da|tam, tu|a|Místa
links|vlevo|a|Místa
rechts|vpravo|a|Místa
geradeaus|rovně|a|Místa
oben|nahoře|a|Místa
unten|dole|a|Místa
in|v, do|a|Předložky
an|na, u|a|Předložky
auf|na|a|Předložky
aus|z|a|Předložky
bei|u, při|a|Předložky
mit|s, se|a|Předložky
nach|do, po|a|Předložky
von|od, z|a|Předložky
zu|k, ke|a|Předložky
für|pro|a|Předložky
ohne|bez|a|Předložky
um|v (čas), kolem|a|Předložky
vor|před|a|Předložky
nach Hause|domů|a|Místa
zu Hause|doma|a|Místa
eins|jedna|a|Čísla
zwei|dva|a|Čísla
drei|tři|a|Čísla
vier|čtyři|a|Čísla
fünf|pět|a|Čísla
sechs|šest|a|Čísla
sieben|sedm|a|Čísla
acht|osm|a|Čísla
neun|devět|a|Čísla
zehn|deset|a|Čísla
elf|jedenáct|a|Čísla
zwölf|dvanáct|a|Čísla
zwanzig|dvacet|a|Čísla
hundert|sto|a|Čísla
tausend|tisíc|a|Čísla
der Tag|den|n|Čas a kalendář
die Woche|týden|n|Čas a kalendář
der Monat|měsíc|n|Čas a kalendář
das Jahr|rok|n|Čas a kalendář
die Stunde|hodina|n|Čas a kalendář
die Minute|minuta|n|Čas a kalendář
die Uhr|hodiny, hodinky|n|Čas a kalendář
die Zeit|čas|n|Čas a kalendář
der Morgen|ráno|n|Čas a kalendář
der Vormittag|dopoledne|n|Čas a kalendář
der Mittag|poledne|n|Čas a kalendář
der Nachmittag|odpoledne|n|Čas a kalendář
der Abend|večer|n|Čas a kalendář
die Nacht|noc|n|Čas a kalendář
das Wochenende|víkend|n|Čas a kalendář
der Montag|pondělí|n|Čas a kalendář
der Dienstag|úterý|n|Čas a kalendář
der Mittwoch|středa|n|Čas a kalendář
der Donnerstag|čtvrtek|n|Čas a kalendář
der Freitag|pátek|n|Čas a kalendář
der Samstag|sobota|n|Čas a kalendář
der Sonntag|neděle|n|Čas a kalendář
der Januar|leden|n|Čas a kalendář
der Sommer|léto|n|Čas a kalendář
der Winter|zima|n|Čas a kalendář
der Frühling|jaro|n|Čas a kalendář
der Herbst|podzim|n|Čas a kalendář
der Geburtstag|narozeniny|n|Čas a kalendář
das Kind|dítě|n|Lidé a rodina
die Kinder|děti|n|Lidé a rodina
die Eltern|rodiče|n|Lidé a rodina
die Mutter|matka|n|Lidé a rodina
der Vater|otec|n|Lidé a rodina
der Sohn|syn|n|Lidé a rodina
die Tochter|dcera|n|Lidé a rodina
die Familie|rodina|n|Lidé a rodina
die Oma|babička|n|Lidé a rodina
der Opa|děda|n|Lidé a rodina
der Freund|přítel, kamarád|n|Lidé a rodina
die Freundin|přítelkyně, kamarádka|n|Lidé a rodina
der Mensch|člověk|n|Lidé a rodina
die Leute|lidé|n|Lidé a rodina
der Herr|pán|n|Lidé a rodina
das Baby|miminko|n|Lidé a rodina
der Junge|chlapec|n|Lidé a rodina
das Mädchen|dívka|n|Lidé a rodina
der Name|jméno|n|Osobní údaje
der Vorname|křestní jméno|n|Osobní údaje
die Adresse|adresa|n|Osobní údaje
die Telefonnummer|telefonní číslo|n|Osobní údaje
das Alter|věk|n|Osobní údaje
das Land|země, venkov|n|Osobní údaje
die Sprache|jazyk (řeč)|n|Osobní údaje
Deutsch|němčina, německy|n|Osobní údaje
Tschechisch|čeština, česky|n|Osobní údaje
Englisch|angličtina, anglicky|n|Osobní údaje
das Zimmer|pokoj|n|Bydlení
die Küche|kuchyně|n|Bydlení
das Bad|koupelna|n|Bydlení
das Schlafzimmer|ložnice|n|Bydlení
der Tisch|stůl|n|Bydlení
der Stuhl|židle|n|Bydlení
das Bett|postel|n|Bydlení
das Sofa|pohovka|n|Bydlení
der Schrank|skříň|n|Bydlení
die Tür|dveře|n|Bydlení
das Fenster|okno|n|Bydlení
die Lampe|lampa|n|Bydlení
der Schlüssel|klíč|n|Bydlení
der Garten|zahrada|n|Bydlení
der Balkon|balkon|n|Bydlení
die Straße|ulice|n|Místa
der Platz|náměstí, místo|n|Místa
das Dorf|vesnice|n|Místa
die Schule|škola|n|Místa
der Supermarkt|supermarket|n|Místa
das Geschäft|obchod|n|Místa
der Laden|krámek, obchod|n|Místa
die Bäckerei|pekárna|n|Místa
die Bank|banka, lavička|n|Místa
die Post|pošta|n|Místa
die Apotheke|lékárna|n|Místa
das Krankenhaus|nemocnice|n|Místa
der Arzt|lékař|n|Místa
das Restaurant|restaurace|n|Místa
das Café|kavárna|n|Místa
das Hotel|hotel|n|Místa
der Park|park|n|Místa
das Kino|kino|n|Místa
der Bahnhof|nádraží|n|Doprava
der Bus|autobus|n|Doprava
die Bahn|vlak, dráha|n|Doprava
die U-Bahn|metro|n|Doprava
die Straßenbahn|tramvaj|n|Doprava
das Auto|auto|n|Doprava
das Fahrrad|kolo|n|Doprava
das Taxi|taxi|n|Doprava
die Haltestelle|zastávka|n|Doprava
das Ticket|lístek, jízdenka|n|Doprava
die Milch|mléko|n|Jídlo a pití
der Saft|džus, šťáva|n|Jídlo a pití
das Bier|pivo|n|Jídlo a pití
der Wein|víno|n|Jídlo a pití
das Essen|jídlo|n|Jídlo a pití
das Frühstück|snídaně|n|Jídlo a pití
das Mittagessen|oběd|n|Jídlo a pití
das Abendessen|večeře|n|Jídlo a pití
der Apfel|jablko|n|Jídlo a pití
die Banane|banán|n|Jídlo a pití
das Obst|ovoce|n|Jídlo a pití
das Gemüse|zelenina|n|Jídlo a pití
die Kartoffel|brambora|n|Jídlo a pití
die Tomate|rajče|n|Jídlo a pití
der Salat|salát|n|Jídlo a pití
das Fleisch|maso|n|Jídlo a pití
der Fisch|ryba|n|Jídlo a pití
das Ei|vejce|n|Jídlo a pití
der Käse|sýr|n|Jídlo a pití
die Butter|máslo|n|Jídlo a pití
die Wurst|klobása, salám|n|Jídlo a pití
der Reis|rýže|n|Jídlo a pití
die Nudeln|těstoviny|n|Jídlo a pití
die Suppe|polévka|n|Jídlo a pití
der Kuchen|koláč, dort|n|Jídlo a pití
die Schokolade|čokoláda|n|Jídlo a pití
das Brötchen|rohlík, houska|n|Jídlo a pití
der Zucker|cukr|n|Jídlo a pití
das Salz|sůl|n|Jídlo a pití
die Pizza|pizza|n|Jídlo a pití
das Glas|sklenice|n|Jídlo a pití
die Tasse|hrnek, šálek|n|Jídlo a pití
die Flasche|láhev|n|Jídlo a pití
der Teller|talíř|n|Jídlo a pití
die Arbeit|práce|n|Práce
der Beruf|povolání|n|Práce
das Büro|kancelář|n|Práce
die Firma|firma|n|Práce
der Kollege|kolega|n|Práce
die Kollegin|kolegyně|n|Práce
der Chef|šéf|n|Práce
der Lehrer|učitel|n|Práce
die Lehrerin|učitelka|n|Práce
der Student|student|n|Vzdělávání
die Studentin|studentka|n|Vzdělávání
der Schüler|žák|n|Vzdělávání
der Kurs|kurz|n|Vzdělávání
die Klasse|třída|n|Vzdělávání
das Buch|kniha|n|Vzdělávání
das Heft|sešit|n|Vzdělávání
der Kuli|propiska|n|Vzdělávání
das Papier|papír|n|Vzdělávání
das Wort|slovo|n|Vzdělávání
der Satz|věta|n|Vzdělávání
die Frage|otázka|n|Vzdělávání
die Antwort|odpověď|n|Vzdělávání
die Hausaufgabe|domácí úkol|n|Vzdělávání
das Geld|peníze|n|Nakupování
der Euro|euro|n|Nakupování
der Preis|cena|n|Nakupování
die Kasse|pokladna|n|Nakupování
die Tasche|taška|n|Nakupování
die Kleidung|oblečení|n|Oblečení
die Hose|kalhoty|n|Oblečení
das Hemd|košile|n|Oblečení
das T-Shirt|tričko|n|Oblečení
das Kleid|šaty|n|Oblečení
die Jacke|bunda|n|Oblečení
der Mantel|kabát|n|Oblečení
der Schuh|bota|n|Oblečení
die Schuhe|boty|n|Oblečení
der Rock|sukně|n|Oblečení
die Mütze|čepice|n|Oblečení
das Handy|mobil|n|Technika
der Computer|počítač|n|Technika
das Telefon|telefon|n|Technika
die E-Mail|e-mail|n|Technika
das Internet|internet|n|Technika
der Fernseher|televize (přístroj)|n|Technika
das Foto|fotka|n|Technika
der Brief|dopis|n|Komunikace
die Nachricht|zpráva|n|Komunikace
die Zeitung|noviny|n|Komunikace
der Körper|tělo|n|Tělo a zdraví
der Kopf|hlava|n|Tělo a zdraví
das Auge|oko|n|Tělo a zdraví
das Ohr|ucho|n|Tělo a zdraví
die Nase|nos|n|Tělo a zdraví
der Mund|ústa|n|Tělo a zdraví
der Zahn|zub|n|Tělo a zdraví
die Hand|ruka (dlaň)|n|Tělo a zdraví
der Arm|paže|n|Tělo a zdraví
das Bein|noha|n|Tělo a zdraví
der Fuß|chodidlo, noha|n|Tělo a zdraví
der Bauch|břicho|n|Tělo a zdraví
der Rücken|záda|n|Tělo a zdraví
das Haar|vlas|n|Tělo a zdraví
die Haare|vlasy|n|Tělo a zdraví
das Fieber|horečka|n|Tělo a zdraví
die Tablette|tableta|n|Tělo a zdraví
das Wetter|počasí|n|Počasí a příroda
die Sonne|slunce|n|Počasí a příroda
der Regen|déšť|n|Počasí a příroda
der Schnee|sníh|n|Počasí a příroda
der Wind|vítr|n|Počasí a příroda
der Himmel|nebe|n|Počasí a příroda
der Baum|strom|n|Počasí a příroda
die Blume|květina|n|Počasí a příroda
der Hund|pes|n|Zvířata
die Katze|kočka|n|Zvířata
das Tier|zvíře|n|Zvířata
der Vogel|pták|n|Zvířata
das Pferd|kůň|n|Zvířata
die Farbe|barva|n|Barvy
rot|červený|a|Barvy
blau|modrý|a|Barvy
grün|zelený|a|Barvy
gelb|žlutý|a|Barvy
schwarz|černý|a|Barvy
weiß|bílý|a|Barvy
grau|šedý|a|Barvy
braun|hnědý|a|Barvy
alt|starý|a|Přídavná jména
jung|mladý|a|Přídavná jména
schön|krásný, hezký|a|Přídavná jména
hässlich|ošklivý|a|Přídavná jména
lang|dlouhý|a|Přídavná jména
kurz|krátký|a|Přídavná jména
billig|levný|a|Přídavná jména
teuer|drahý|a|Přídavná jména
schlecht|špatný|a|Přídavná jména
richtig|správný|a|Přídavná jména
falsch|chybný, špatně|a|Přídavná jména
heiß|horký|a|Přídavná jména
leicht|lehký, snadný|a|Přídavná jména
schwer|těžký|a|Přídavná jména
langsam|pomalý, pomalu|a|Přídavná jména
laut|hlasitý|a|Přídavná jména
leise|tichý, potichu|a|Přídavná jména
müde|unavený|a|Přídavná jména
krank|nemocný|a|Přídavná jména
gesund|zdravý|a|Přídavná jména
glücklich|šťastný|a|Přídavná jména
traurig|smutný|a|Přídavná jména
lecker|chutný|a|Přídavná jména
süß|sladký|a|Přídavná jména
voll|plný|a|Přídavná jména
leer|prázdný|a|Přídavná jména
offen|otevřený|a|Přídavná jména
geschlossen|zavřený|a|Přídavná jména
frei|volný|a|Přídavná jména
nett|milý|a|Přídavná jména
freundlich|přátelský|a|Přídavná jména
toll|skvělý|a|Přídavná jména
wichtig|důležitý|a|Přídavná jména
fertig|hotový|a|Přídavná jména
nah|blízký|a|Přídavná jména
weit|daleký|a|Přídavná jména
sein|být|v|Základní slovesa
werden|stát se|v|Základní slovesa
machen|dělat|v|Základní slovesa
gehen|jít|v|Pohyb
kommen|přijít, přijet|v|Pohyb
fahren|jet|v|Pohyb
laufen|běžet, chodit|v|Pohyb
fliegen|letět|v|Pohyb
essen|jíst|v|Jídlo a pití
kochen|vařit|v|Jídlo a pití
bestellen|objednat|v|Jídlo a pití
bezahlen|zaplatit|v|Nakupování
kosten|stát (o ceně)|v|Nakupování
nehmen|vzít|v|Každodenní život
geben|dát|v|Každodenní život
bringen|přinést|v|Každodenní život
brauchen|potřebovat|v|Každodenní život
finden|najít|v|Každodenní život
sehen|vidět|v|Vnímání
hören|slyšet|v|Vnímání
lesen|číst|v|Vzdělávání
schreiben|psát|v|Vzdělávání
fragen|zeptat se|v|Komunikace
antworten|odpovědět|v|Komunikace
sagen|říct|v|Komunikace
heißen|jmenovat se|v|Komunikace
verstehen|rozumět|v|Komunikace
wissen|vědět|v|Myšlení
kennen|znát|v|Myšlení
glauben|věřit, myslet si|v|Myšlení
denken|myslet|v|Myšlení
möchten|chtěl bych|v|Modální slovesa
mögen|mít rád|v|Modální slovesa
können|moci, umět|v|Modální slovesa
müssen|muset|v|Modální slovesa
wollen|chtít|v|Modální slovesa
dürfen|smět|v|Modální slovesa
sollen|mít (povinnost)|v|Modální slovesa
spielen|hrát|v|Volný čas
schlafen|spát|v|Každodenní život
aufstehen|vstávat|v|Každodenní život
duschen|sprchovat se|v|Každodenní život
helfen|pomoct|v|Každodenní život
öffnen|otevřít|v|Každodenní život
schließen|zavřít|v|Každodenní život
warten|čekat|v|Každodenní život
bleiben|zůstat|v|Každodenní život
liegen|ležet|v|Každodenní život
stehen|stát|v|Každodenní život
sitzen|sedět|v|Každodenní život
leben|žít|v|Každodenní život
lieben|milovat|v|Vztahy
besuchen|navštívit|v|Volný čas
zeigen|ukázat|v|Komunikace
anrufen|zavolat (telefonem)|v|Komunikace
studieren|studovat|v|Vzdělávání
üben|cvičit, procvičovat|v|Vzdělávání
wiederholen|opakovat|v|Vzdělávání
beginnen|začít|v|Čas a kalendář
anfangen|začít|v|Čas a kalendář
enden|skončit|v|Čas a kalendář
reisen|cestovat|v|Cestování
tanzen|tančit|v|Volný čas
singen|zpívat|v|Volný čas
schwimmen|plavat|v|Volný čas
malen|malovat|v|Volný čas
fotografieren|fotit|v|Volný čas
einkaufen|nakupovat|v|Nakupování
verkaufen|prodat|v|Nakupování
mieten|pronajmout si|v|Bydlení
putzen|uklízet, čistit|v|Bydlení
waschen|prát, mýt|v|Bydlení
tragen|nosit|v|Oblečení
anziehen|obléct si|v|Oblečení
mitkommen|jít s někým|v|Pohyb
fernsehen|dívat se na televizi|v|Volný čas
treffen|potkat|v|Vztahy
suchen|hledat|v|Každodenní život
zahlen|platit|v|Nakupování
holen|přinést, dojít pro|v|Každodenní život
legen|položit|v|Každodenní život
stellen|postavit, dát|v|Každodenní život
setzen|posadit|v|Každodenní život
fallen|padat|v|Pohyb
gewinnen|vyhrát|v|Volný čas
verlieren|ztratit, prohrát|v|Každodenní život
vergessen|zapomenout|v|Myšlení
erklären|vysvětlit|v|Komunikace
erzählen|vyprávět|v|Komunikace
die Musik|hudba|n|Volný čas
der Film|film|n|Volný čas
das Spiel|hra|n|Volný čas
der Sport|sport|n|Volný čas
der Fußball|fotbal|n|Volný čas
das Hobby|koníček|n|Volný čas
der Urlaub|dovolená|n|Cestování
die Reise|cesta, výlet|n|Cestování
der Koffer|kufr|n|Cestování
der Pass|pas|n|Cestování
das Meer|moře|n|Cestování
der See|jezero|n|Cestování
der Berg|hora|n|Cestování
der Fluss|řeka|n|Cestování
der Weg|cesta|n|Místa
die Ecke|roh|n|Místa
die Mitte|střed|n|Místa
der Termin|termín, schůzka|n|Čas a kalendář
das Ende|konec|n|Čas a kalendář
der Anfang|začátek|n|Čas a kalendář
die Hilfe|pomoc|n|Každodenní život
das Problem|problém|n|Každodenní život
die Idee|nápad|n|Každodenní život
das Ding|věc|n|Každodenní život
die Sache|věc, záležitost|n|Každodenní život
die Zahl|číslo|n|Čísla
die Nummer|číslo (pořadové)|n|Čísla
die Person|osoba|n|Lidé a rodina
der Nachbar|soused|n|Lidé a rodina
die Nachbarin|sousedka|n|Lidé a rodina
der Gast|host|n|Lidé a rodina
der Kellner|číšník|n|Práce
die Rechnung|účet (k zaplacení)|n|Nakupování
die Karte|karta, lístek|n|Nakupování
die Speisekarte|jídelní lístek|n|Jídlo a pití
der Hunger|hlad|n|Jídlo a pití
der Durst|žízeň|n|Jídlo a pití
das Wasser|voda|n|Jídlo a pití
die Orange|pomeranč|n|Jídlo a pití
die Zitrone|citron|n|Jídlo a pití
der Joghurt|jogurt|n|Jídlo a pití
das Eis|zmrzlina, led|n|Jídlo a pití
das Hähnchen|kuře|n|Jídlo a pití
die Zwiebel|cibule|n|Jídlo a pití
das Öl|olej|n|Jídlo a pití
der Pfeffer|pepř|n|Jídlo a pití
das Messer|nůž|n|Jídlo a pití
die Gabel|vidlička|n|Jídlo a pití
der Löffel|lžíce|n|Jídlo a pití
`,
  A2: `
der Flughafen|letiště|n|Cestování
das Flugzeug|letadlo|n|Cestování
der Zug|vlak|n|Cestování
die Fahrkarte|jízdenka|n|Cestování
der Fahrplan|jízdní řád|n|Cestování
das Gleis|kolej, nástupiště|n|Cestování
die Abfahrt|odjezd|n|Cestování
die Ankunft|příjezd|n|Cestování
die Verspätung|zpoždění|n|Cestování
das Gepäck|zavazadla|n|Cestování
die Grenze|hranice|n|Cestování
das Ausland|zahraničí|n|Cestování
der Ausflug|výlet|n|Cestování
die Unterkunft|ubytování|n|Cestování
die Rezeption|recepce|n|Cestování
die Übernachtung|přenocování|n|Cestování
der Stadtplan|mapa města|n|Cestování
die Sehenswürdigkeit|pamětihodnost|n|Cestování
die Kirche|kostel|n|Místa
das Rathaus|radnice|n|Místa
die Brücke|most|n|Místa
der Markt|trh|n|Místa
das Zentrum|centrum|n|Místa
die Polizei|policie|n|Místa
das Theater|divadlo|n|Kultura
das Konzert|koncert|n|Kultura
die Ausstellung|výstava|n|Kultura
die Bibliothek|knihovna|n|Kultura
das Schwimmbad|bazén|n|Volný čas
der Verein|spolek, klub|n|Volný čas
die Party|večírek|n|Volný čas
das Fest|slavnost, oslava|n|Volný čas
das Geschenk|dárek|n|Volný čas
die Einladung|pozvánka|n|Volný čas
die Freizeit|volný čas|n|Volný čas
der Spaziergang|procházka|n|Volný čas
die Gitarre|kytara|n|Volný čas
das Klavier|klavír|n|Volný čas
das Lied|píseň|n|Kultura
das Bild|obraz, obrázek|n|Kultura
die Geschichte|příběh, dějiny|n|Kultura
der Roman|román|n|Kultura
die Zeitschrift|časopis|n|Komunikace
das Programm|program|n|Komunikace
die Sendung|pořad|n|Komunikace
die Werbung|reklama|n|Komunikace
das Gespräch|rozhovor|n|Komunikace
die Meinung|názor|n|Komunikace
der Vorschlag|návrh|n|Komunikace
die Information|informace|n|Komunikace
die Bitte|prosba|n|Komunikace
der Dank|díky, poděkování|n|Komunikace
der Gruß|pozdrav|n|Komunikace
die Entschuldigung|omluva|n|Komunikace
der Ausweis|průkaz|n|Úřady
das Formular|formulář|n|Úřady
die Unterschrift|podpis|n|Úřady
das Amt|úřad|n|Úřady
die Praxis|ordinace|n|Tělo a zdraví
die Krankheit|nemoc|n|Tělo a zdraví
die Erkältung|nachlazení|n|Tělo a zdraví
der Husten|kašel|n|Tělo a zdraví
die Schmerzen|bolesti|n|Tělo a zdraví
das Medikament|lék|n|Tělo a zdraví
das Rezept|recept|n|Tělo a zdraví
der Unfall|nehoda|n|Tělo a zdraví
die Gesundheit|zdraví|n|Tělo a zdraví
der Zahnarzt|zubař|n|Tělo a zdraví
die Versicherung|pojištění|n|Úřady
der Arbeitsplatz|pracovní místo|n|Práce
die Stelle|místo (pracovní)|n|Práce
der Lohn|mzda|n|Práce
das Gehalt|plat|n|Práce
die Bewerbung|žádost o místo|n|Práce
das Praktikum|praxe, stáž|n|Práce
der Feierabend|konec pracovní doby|n|Práce
die Pause|přestávka|n|Práce
die Besprechung|porada|n|Práce
der Kunde|zákazník|n|Práce
die Kundin|zákaznice|n|Práce
der Mitarbeiter|zaměstnanec|n|Práce
die Aufgabe|úkol|n|Práce
der Plan|plán|n|Práce
das Ziel|cíl|n|Práce
der Erfolg|úspěch|n|Práce
die Prüfung|zkouška|n|Vzdělávání
die Note|známka|n|Vzdělávání
das Zeugnis|vysvědčení|n|Vzdělávání
die Universität|univerzita|n|Vzdělávání
das Studium|studium|n|Vzdělávání
das Fach|předmět, obor|n|Vzdělávání
der Fehler|chyba|n|Vzdělávání
die Übung|cvičení|n|Vzdělávání
das Beispiel|příklad|n|Vzdělávání
die Regel|pravidlo|n|Vzdělávání
die Erklärung|vysvětlení|n|Vzdělávání
das Wörterbuch|slovník|n|Vzdělávání
die Seite|strana|n|Vzdělávání
der Text|text|n|Vzdělávání
die Mietwohnung|nájemní byt|n|Bydlení
die Miete|nájem|n|Bydlení
der Vermieter|pronajímatel|n|Bydlení
der Stock|patro|n|Bydlení
der Aufzug|výtah|n|Bydlení
die Treppe|schody|n|Bydlení
der Keller|sklep|n|Bydlení
die Heizung|topení|n|Bydlení
die Möbel|nábytek|n|Bydlení
der Kühlschrank|lednice|n|Bydlení
die Waschmaschine|pračka|n|Bydlení
der Herd|sporák|n|Bydlení
der Teppich|koberec|n|Bydlení
das Regal|regál, police|n|Bydlení
der Spiegel|zrcadlo|n|Bydlení
die Wand|stěna|n|Bydlení
der Boden|podlaha|n|Bydlení
die Decke|strop, deka|n|Bydlení
der Müll|odpadky|n|Bydlení
der Umzug|stěhování|n|Bydlení
die Umgebung|okolí|n|Bydlení
der Stadtteil|čtvrť|n|Místa
die Größe|velikost|n|Nakupování
das Angebot|nabídka|n|Nakupování
der Rabatt|sleva|n|Nakupování
die Quittung|účtenka|n|Nakupování
das Kaufhaus|obchodní dům|n|Nakupování
die Kreditkarte|kreditní karta|n|Nakupování
das Konto|účet (bankovní)|n|Nakupování
der Automat|automat|n|Nakupování
das Stück|kus|n|Nakupování
das Kilo|kilo|n|Nakupování
der Liter|litr|n|Nakupování
die Packung|balení|n|Nakupování
die Dose|plechovka|n|Nakupování
der Ring|prsten|n|Oblečení
die Brille|brýle|n|Oblečení
der Pullover|svetr|n|Oblečení
der Anzug|oblek|n|Oblečení
der Hut|klobouk|n|Oblečení
der Schal|šála|n|Oblečení
der Handschuh|rukavice|n|Oblečení
die Socke|ponožka|n|Oblečení
der Regenschirm|deštník|n|Oblečení
die Temperatur|teplota|n|Počasí a příroda
das Gewitter|bouřka|n|Počasí a příroda
die Wolke|mrak|n|Počasí a příroda
der Nebel|mlha|n|Počasí a příroda
der Wald|les|n|Počasí a příroda
die Wiese|louka|n|Počasí a příroda
das Feld|pole|n|Počasí a příroda
die Natur|příroda|n|Počasí a příroda
die Umwelt|životní prostředí|n|Počasí a příroda
die Luft|vzduch|n|Počasí a příroda
die Erde|země, hlína|n|Počasí a příroda
der Stern|hvězda|n|Počasí a příroda
der Mond|měsíc (na nebi)|n|Počasí a příroda
die Insel|ostrov|n|Cestování
der Strand|pláž|n|Cestování
das Ufer|břeh|n|Cestování
die Kuh|kráva|n|Zvířata
das Schwein|prase|n|Zvířata
die Maus|myš|n|Zvířata
der Ehemann|manžel|n|Lidé a rodina
die Ehefrau|manželka|n|Lidé a rodina
die Großeltern|prarodiče|n|Lidé a rodina
die Großmutter|babička|n|Lidé a rodina
der Großvater|dědeček|n|Lidé a rodina
der Onkel|strýc|n|Lidé a rodina
die Tante|teta|n|Lidé a rodina
der Cousin|bratranec|n|Lidé a rodina
die Cousine|sestřenice|n|Lidé a rodina
die Geschwister|sourozenci|n|Lidé a rodina
der Enkel|vnuk|n|Lidé a rodina
die Hochzeit|svatba|n|Lidé a rodina
die Liebe|láska|n|Vztahy
das Paar|pár|n|Vztahy
der Partner|partner|n|Vztahy
die Partnerin|partnerka|n|Vztahy
der Bekannte|známý (člověk)|n|Vztahy
die Gruppe|skupina|n|Vztahy
die Gefühle|pocity|n|Vztahy
die Angst|strach|n|Vztahy
die Freude|radost|n|Vztahy
der Spaß|zábava, legrace|n|Vztahy
das Glück|štěstí|n|Vztahy
die Lust|chuť (něco dělat)|n|Vztahy
der Ärger|zlost, potíže|n|Vztahy
ankommen|přijet, dorazit|v|Cestování
abfahren|odjet|v|Cestování
umsteigen|přestoupit|v|Cestování
einsteigen|nastoupit|v|Cestování
aussteigen|vystoupit|v|Cestování
buchen|rezervovat (zájezd)|v|Cestování
reservieren|rezervovat|v|Cestování
packen|balit|v|Cestování
übernachten|přespat|v|Cestování
wandern|chodit na túry|v|Volný čas
Rad fahren|jezdit na kole|v|Volný čas
joggen|běhat (rekreačně)|v|Volný čas
feiern|slavit|v|Volný čas
einladen|pozvat|v|Volný čas
schenken|darovat|v|Volný čas
gratulieren|blahopřát|v|Volný čas
sich freuen|těšit se, mít radost|v|Vztahy
sich treffen|scházet se|v|Vztahy
heiraten|vzít se|v|Vztahy
kennenlernen|seznámit se|v|Vztahy
lachen|smát se|v|Vztahy
weinen|plakat|v|Vztahy
hoffen|doufat|v|Myšlení
meinen|mínit, myslet|v|Myšlení
vergleichen|srovnávat|v|Myšlení
wählen|vybrat, volit|v|Myšlení
entscheiden|rozhodnout|v|Myšlení
planen|plánovat|v|Myšlení
versuchen|zkusit|v|Myšlení
erinnern|připomenout|v|Myšlení
sich erinnern|vzpomínat si|v|Myšlení
vorstellen|představit|v|Komunikace
sich vorstellen|představit se|v|Komunikace
besprechen|probrat|v|Komunikace
diskutieren|diskutovat|v|Komunikace
empfehlen|doporučit|v|Komunikace
berichten|informovat, podat zprávu|v|Komunikace
beschreiben|popsat|v|Komunikace
buchstabieren|hláskovat|v|Komunikace
telefonieren|telefonovat|v|Komunikace
schicken|poslat|v|Komunikace
senden|odeslat|v|Komunikace
bekommen|dostat|v|Každodenní život
benutzen|používat|v|Každodenní život
brennen|hořet|v|Každodenní život
drucken|tisknout|v|Technika
herunterladen|stáhnout|v|Technika
speichern|uložit|v|Technika
ausmachen|vypnout|v|Technika
anmachen|zapnout|v|Technika
funktionieren|fungovat|v|Technika
kaputt|rozbitý|a|Technika
reparieren|opravit|v|Technika
ändern|změnit|v|Každodenní život
aufräumen|uklidit|v|Bydlení
umziehen|stěhovat se|v|Bydlení
einziehen|nastěhovat se|v|Bydlení
ausziehen|vystěhovat se, svléknout|v|Bydlení
sich umziehen|převléknout se|v|Oblečení
passen|hodit se, padnout|v|Oblečení
anprobieren|vyzkoušet (oblečení)|v|Oblečení
gefallen|líbit se|v|Vztahy
gehören|patřit|v|Každodenní život
schmecken|chutnat|v|Jídlo a pití
probieren|ochutnat, zkusit|v|Jídlo a pití
backen|péct|v|Jídlo a pití
braten|smažit, péct|v|Jídlo a pití
schneiden|krájet|v|Jídlo a pití
frühstücken|snídat|v|Jídlo a pití
abholen|vyzvednout|v|Každodenní život
mitbringen|přinést s sebou|v|Každodenní život
zurückkommen|vrátit se|v|Pohyb
zurückgeben|vrátit (věc)|v|Každodenní život
ausgeben|utratit|v|Nakupování
sparen|šetřit|v|Nakupování
leihen|půjčit|v|Nakupování
tauschen|vyměnit|v|Nakupování
bestehen|obstát, složit (zkoušku)|v|Vzdělávání
lernen|učit se|v|Vzdělávání
unterrichten|vyučovat|v|Vzdělávání
korrigieren|opravit (chybu)|v|Vzdělávání
übersetzen|přeložit|v|Vzdělávání
ausfüllen|vyplnit|v|Úřady
unterschreiben|podepsat|v|Úřady
anmelden|přihlásit|v|Úřady
abmelden|odhlásit|v|Úřady
verdienen|vydělávat|v|Práce
sich bewerben|ucházet se o místo|v|Práce
kündigen|dát výpověď|v|Práce
erledigen|vyřídit|v|Práce
organisieren|organizovat|v|Práce
kontrollieren|kontrolovat|v|Práce
schaffen|zvládnout|v|Práce
weh tun|bolet|v|Tělo a zdraví
sich fühlen|cítit se|v|Tělo a zdraví
husten|kašlat|v|Tělo a zdraví
sich ausruhen|odpočinout si|v|Tělo a zdraví
regnen|pršet|v|Počasí a příroda
schneien|sněžit|v|Počasí a příroda
scheinen|svítit|v|Počasí a příroda
blühen|kvést|v|Počasí a příroda
klettern|lézt|v|Volný čas
segeln|plachtit|v|Volný čas
beliebt|oblíbený|a|Přídavná jména
bekannt|známý|a|Přídavná jména
berühmt|slavný|a|Přídavná jména
interessant|zajímavý|a|Přídavná jména
langweilig|nudný|a|Přídavná jména
lustig|vtipný, veselý|a|Přídavná jména
ernst|vážný|a|Přídavná jména
ruhig|klidný|a|Přídavná jména
nervös|nervózní|a|Přídavná jména
zufrieden|spokojený|a|Přídavná jména
fleißig|pilný|a|Přídavná jména
faul|líný|a|Přídavná jména
höflich|zdvořilý|a|Přídavná jména
pünktlich|dochvilný|a|Přídavná jména
sauber|čistý|a|Přídavná jména
schmutzig|špinavý|a|Přídavná jména
hell|světlý|a|Přídavná jména
dunkel|tmavý|a|Přídavná jména
breit|široký|a|Přídavná jména
schmal|úzký|a|Přídavná jména
hoch|vysoký|a|Přídavná jména
tief|hluboký|a|Přídavná jména
dick|tlustý|a|Přídavná jména
dünn|tenký|a|Přídavná jména
stark|silný|a|Přídavná jména
schwach|slabý|a|Přídavná jména
weich|měkký|a|Přídavná jména
hart|tvrdý|a|Přídavná jména
nass|mokrý|a|Přídavná jména
trocken|suchý|a|Přídavná jména
sicher|jistý, bezpečný|a|Přídavná jména
gefährlich|nebezpečný|a|Přídavná jména
möglich|možný|a|Přídavná jména
unmöglich|nemožný|a|Přídavná jména
einfach|jednoduchý|a|Přídavná jména
schwierig|obtížný|a|Přídavná jména
praktisch|praktický|a|Přídavná jména
modern|moderní|a|Přídavná jména
bequem|pohodlný|a|Přídavná jména
günstig|výhodný|a|Přídavná jména
kostenlos|zdarma|a|Přídavná jména
pleite|na mizině|a|Přídavná jména
verheiratet|ženatý / vdaná|a|Přídavná jména
ledig|svobodný|a|Přídavná jména
geschieden|rozvedený|a|Přídavná jména
allein|sám|a|Přídavná jména
zusammen|spolu|a|Příslovce
wieder|znovu|a|Příslovce
genug|dost|a|Příslovce
ziemlich|docela|a|Příslovce
fast|skoro|a|Příslovce
etwa|asi, přibližně|a|Příslovce
genau|přesně|a|Příslovce
besonders|zvlášť, obzvlášť|a|Příslovce
leider|bohužel|a|Příslovce
vielleicht|možná|a|Příslovce
natürlich|samozřejmě|a|Příslovce
wirklich|opravdu|a|Příslovce
sofort|okamžitě|a|Čas a frekvence
selten|zřídka|a|Čas a frekvence
meistens|většinou|a|Čas a frekvence
zuerst|nejdřív|a|Čas a frekvence
dann|pak|a|Čas a frekvence
danach|potom|a|Čas a frekvence
zuletzt|naposledy, nakonec|a|Čas a frekvence
vorher|předtím|a|Čas a frekvence
nachher|potom, později|a|Čas a frekvence
damals|tehdy|a|Čas a frekvence
neulich|nedávno|a|Čas a frekvence
übermorgen|pozítří|a|Čas a frekvence
vorgestern|předevčírem|a|Čas a frekvence
irgendwo|někde|a|Místa
nirgends|nikde|a|Místa
draußen|venku|a|Místa
drinnen|uvnitř|a|Místa
vorne|vpředu|a|Místa
hinten|vzadu|a|Místa
neben|vedle|a|Předložky
hinter|za|a|Předložky
über|nad, přes|a|Předložky
unter|pod|a|Předložky
zwischen|mezi|a|Předložky
gegenüber|naproti|a|Předložky
durch|skrz|a|Předložky
gegen|proti|a|Předložky
bis|až, do|a|Předložky
seit|od (časově)|a|Předložky
ab|od|a|Předložky
weil|protože|a|Spojky
dass|že|a|Spojky
wenn|když, jestliže|a|Spojky
ob|zda|a|Spojky
als|když (v minulosti), než|a|Spojky
deshalb|proto|a|Spojky
trotzdem|přesto|a|Spojky
sondern|nýbrž, ale|a|Spojky
etwas|něco|a|Zájmena
nichts|nic|a|Zájmena
alles|všechno|a|Zájmena
jemand|někdo|a|Zájmena
niemand|nikdo|a|Zájmena
jeder / jede|každý / každá|a|Zájmena
dieser / diese|tento / tato|a|Zájmena
andere|jiný|a|Zájmena
einige|několik|a|Zájmena
viele|mnozí, hodně|a|Zájmena
beide|oba|a|Zájmena
das Gesicht|obličej|n|Tělo a zdraví
der Hals|krk|n|Tělo a zdraví
die Schulter|rameno|n|Tělo a zdraví
das Knie|koleno|n|Tělo a zdraví
der Finger|prst|n|Tělo a zdraví
das Herz|srdce|n|Tělo a zdraví
das Blut|krev|n|Tělo a zdraví
die Haut|kůže|n|Tělo a zdraví
der Termin|schůzka|n|Čas a kalendář
der Kalender|kalendář|n|Čas a kalendář
das Datum|datum|n|Čas a kalendář
der Feiertag|svátek|n|Čas a kalendář
Weihnachten|Vánoce|n|Čas a kalendář
Ostern|Velikonoce|n|Čas a kalendář
das Jahrhundert|století|n|Čas a kalendář
die Vergangenheit|minulost|n|Čas a kalendář
die Zukunft|budoucnost|n|Čas a kalendář
die Gegenwart|přítomnost|n|Čas a kalendář
der Moment|okamžik|n|Čas a kalendář
der Augenblick|okamžik|n|Čas a kalendář
das Getränk|nápoj|n|Jídlo a pití
das Mineralwasser|minerální voda|n|Jídlo a pití
die Limonade|limonáda|n|Jídlo a pití
das Gericht|pokrm, soud|n|Jídlo a pití
die Vorspeise|předkrm|n|Jídlo a pití
die Nachspeise|dezert|n|Jídlo a pití
das Rindfleisch|hovězí maso|n|Jídlo a pití
das Schweinefleisch|vepřové maso|n|Jídlo a pití
die Erdbeere|jahoda|n|Jídlo a pití
die Kirsche|třešeň|n|Jídlo a pití
die Birne|hruška|n|Jídlo a pití
die Gurke|okurka|n|Jídlo a pití
die Karotte|mrkev|n|Jídlo a pití
der Knoblauch|česnek|n|Jídlo a pití
die Sahne|smetana|n|Jídlo a pití
der Honig|med|n|Jídlo a pití
die Marmelade|marmeláda|n|Jídlo a pití
das Mehl|mouka|n|Jídlo a pití
der Senf|hořčice|n|Jídlo a pití
das Trinkgeld|spropitné|n|Jídlo a pití
die Kneipe|hospoda|n|Jídlo a pití
die Bar|bar|n|Jídlo a pití
die Bedienung|obsluha|n|Jídlo a pití
das Gewicht|váha|n|Tělo a zdraví
die Diät|dieta|n|Tělo a zdraví
der Schlaf|spánek|n|Tělo a zdraví
der Traum|sen|n|Tělo a zdraví
das Leben|život|n|Každodenní život
der Alltag|všední den|n|Každodenní život
die Gewohnheit|zvyk|n|Každodenní život
die Ordnung|pořádek|n|Každodenní život
die Nähe|blízkost|n|Místa
die Richtung|směr|n|Místa
die Kreuzung|křižovatka|n|Doprava
die Ampel|semafor|n|Doprava
der Parkplatz|parkoviště|n|Doprava
die Autobahn|dálnice|n|Doprava
der Verkehr|doprava, provoz|n|Doprava
der Stau|zácpa|n|Doprava
der Führerschein|řidičský průkaz|n|Doprava
die Tankstelle|čerpací stanice (benzinka)|n|Doprava
das Benzin|benzín|n|Doprava
die Fahrt|jízda|n|Doprava
der Fahrer|řidič|n|Doprava
das Schiff|loď|n|Doprava
das Boot|člun|n|Doprava
der Hafen|přístav|n|Doprava
die Landkarte|mapa|n|Cestování
der Tourist|turista|n|Cestování
die Kamera|fotoaparát|n|Technika
der Bildschirm|obrazovka|n|Technika
die Tastatur|klávesnice|n|Technika
das Passwort|heslo|n|Technika
die Webseite|webová stránka|n|Technika
die App|aplikace|n|Technika
das Netz|síť|n|Technika
der Drucker|tiskárna|n|Technika
das Radio|rádio|n|Technika
das Licht|světlo|n|Bydlení
der Strom|elektřina, proud|n|Bydlení
das Handtuch|ručník|n|Bydlení
die Seife|mýdlo|n|Bydlení
die Zahnbürste|zubní kartáček|n|Bydlení
das Kissen|polštář|n|Bydlení
der Topf|hrnec|n|Bydlení
die Pfanne|pánev|n|Bydlení
der Becher|kelímek, hrnek|n|Bydlení
das Paket|balík|n|Komunikace
die Briefmarke|poštovní známka|n|Komunikace
der Umschlag|obálka|n|Komunikace
die Postleitzahl|PSČ|n|Komunikace
die Sprechstunde|ordinační hodiny|n|Tělo a zdraví
der Notfall|nouzový případ|n|Tělo a zdraví
der Krankenwagen|sanitka|n|Tělo a zdraví
die Feuerwehr|hasiči|n|Úřady
das Feuer|oheň|n|Každodenní život
die Gefahr|nebezpečí|n|Každodenní život
der Dieb|zloděj|n|Každodenní život
die Ruhe|klid|n|Každodenní život
der Lärm|hluk|n|Každodenní život
der Briefkasten|poštovní schránka|n|Bydlení
die Steckdose|zásuvka (elektrická)|n|Bydlení
die Mülltonne|popelnice|n|Bydlení
die Klingel|zvonek|n|Bydlení
`,
  B1: `
die Erfahrung|zkušenost|n|Práce
die Ausbildung|vzdělání, vyučení|n|Práce
die Weiterbildung|další vzdělávání|n|Práce
der Lebenslauf|životopis|n|Práce
das Vorstellungsgespräch|pracovní pohovor|n|Práce
die Arbeitszeit|pracovní doba|n|Práce
die Überstunden|přesčasy|n|Práce
der Arbeitgeber|zaměstnavatel|n|Práce
der Arbeitnehmer|zaměstnanec|n|Práce
die Abteilung|oddělení|n|Práce
die Leitung|vedení|n|Práce
das Unternehmen|podnik|n|Práce
der Betrieb|provoz, závod|n|Práce
die Branche|obor, odvětví|n|Práce
die Kenntnisse|znalosti|n|Práce
die Fähigkeit|schopnost|n|Práce
die Verantwortung|zodpovědnost|n|Práce
die Arbeitslosigkeit|nezaměstnanost|n|Společnost
die Gesellschaft|společnost|n|Společnost
die Politik|politika|n|Společnost
die Regierung|vláda|n|Společnost
der Staat|stát|n|Společnost
das Gesetz|zákon|n|Společnost
die Wahl|volby, výběr|n|Společnost
die Bürger|občané|n|Společnost
die Steuer|daň|n|Společnost
die Wirtschaft|hospodářství|n|Společnost
die Industrie|průmysl|n|Společnost
der Handel|obchod (odvětví)|n|Společnost
die Kultur|kultura|n|Společnost
die Tradition|tradice|n|Společnost
die Religion|náboženství|n|Společnost
die Bevölkerung|obyvatelstvo|n|Společnost
die Generation|generace|n|Společnost
die Jugend|mládež|n|Společnost
die Rente|důchod|n|Společnost
die Umweltverschmutzung|znečištění prostředí|n|Životní prostředí
der Klimawandel|změna klimatu|n|Životní prostředí
die Energie|energie|n|Životní prostředí
der Abfall|odpad|n|Životní prostředí
das Recycling|recyklace|n|Životní prostředí
die Mülltrennung|třídění odpadu|n|Životní prostředí
die Ernährung|výživa|n|Zdraví
die Bewegung|pohyb|n|Zdraví
der Stress|stres|n|Zdraví
die Behandlung|léčba|n|Zdraví
die Untersuchung|vyšetření|n|Zdraví
die Verletzung|zranění|n|Zdraví
die Operation|operace|n|Zdraví
die Allergie|alergie|n|Zdraví
die Entwicklung|vývoj|n|Myšlení
der Grund|důvod|n|Myšlení
die Ursache|příčina|n|Myšlení
die Folge|následek|n|Myšlení
das Ergebnis|výsledek|n|Myšlení
die Möglichkeit|možnost|n|Myšlení
die Wahrheit|pravda|n|Myšlení
die Lüge|lež|n|Myšlení
der Zweifel|pochybnost|n|Myšlení
die Entscheidung|rozhodnutí|n|Myšlení
der Unterschied|rozdíl|n|Myšlení
der Vergleich|srovnání|n|Myšlení
der Vorteil|výhoda|n|Myšlení
der Nachteil|nevýhoda|n|Myšlení
die Bedeutung|význam|n|Myšlení
das Thema|téma|n|Komunikace
der Inhalt|obsah|n|Komunikace
der Artikel|článek|n|Komunikace
die Diskussion|diskuze|n|Komunikace
das Argument|argument|n|Komunikace
die Beschwerde|stížnost|n|Komunikace
die Auskunft|informace, podání zprávy|n|Komunikace
die Mitteilung|sdělení|n|Komunikace
die Anzeige|inzerát, oznámení|n|Komunikace
die Sprachkenntnisse|jazykové znalosti|n|Vzdělávání
die Aussprache|výslovnost|n|Vzdělávání
die Grammatik|gramatika|n|Vzdělávání
der Wortschatz|slovní zásoba|n|Vzdělávání
die Bildung|vzdělání|n|Vzdělávání
die Wissenschaft|věda|n|Vzdělávání
die Forschung|výzkum|n|Vzdělávání
das Wissen|vědění|n|Vzdělávání
die Vorbereitung|příprava|n|Vzdělávání
der Abschluss|absolvování, závěr|n|Vzdělávání
das Semester|semestr|n|Vzdělávání
die Vorlesung|přednáška|n|Vzdělávání
die Teilnahme|účast|n|Vzdělávání
der Teilnehmer|účastník|n|Vzdělávání
die Veranstaltung|akce, událost|n|Volný čas
die Eintrittskarte|vstupenka|n|Volný čas
der Eintritt|vstup, vstupné|n|Volný čas
die Vorstellung|představení|n|Volný čas
die Mannschaft|tým, mužstvo|n|Volný čas
das Training|trénink|n|Volný čas
der Wettbewerb|soutěž|n|Volný čas
die Erholung|odpočinek|n|Volný čas
die Landschaft|krajina|n|Cestování
die Gegend|oblast, okolí|n|Cestování
die Hauptstadt|hlavní město|n|Cestování
die Kontrolle|kontrola|n|Cestování
der Zoll|clo|n|Cestování
die Währung|měna|n|Cestování
der Aufenthalt|pobyt|n|Cestování
die Buchung|rezervace|n|Cestování
die Bestätigung|potvrzení|n|Cestování
die Erlaubnis|povolení|n|Úřady
die Genehmigung|schválení|n|Úřady
die Behörde|úřad|n|Úřady
der Antrag|žádost|n|Úřady
die Gebühr|poplatek|n|Úřady
der Vertrag|smlouva|n|Úřady
die Kündigung|výpověď|n|Úřady
die Frist|lhůta|n|Úřady
die Unterlagen|podklady|n|Úřady
der Nachweis|doklad|n|Úřady
die Bescheinigung|potvrzení|n|Úřady
die Wohnungssuche|hledání bytu|n|Bydlení
die Nebenkosten|vedlejší náklady|n|Bydlení
die Kaution|kauce|n|Bydlení
der Mieter|nájemník|n|Bydlení
das Erdgeschoss|přízemí|n|Bydlení
das Stockwerk|patro|n|Bydlení
die Ausstattung|vybavení|n|Bydlení
die Lage|poloha|n|Bydlení
das Gebäude|budova|n|Místa
die Fabrik|továrna|n|Místa
die Werkstatt|dílna|n|Místa
die Botschaft|velvyslanectví|n|Úřady
das Konsulat|konzulát|n|Úřady
das Einkommen|příjem|n|Peníze
die Ausgaben|výdaje|n|Peníze
die Kosten|náklady|n|Peníze
die Schulden|dluhy|n|Peníze
der Kredit|úvěr|n|Peníze
die Zinsen|úroky|n|Peníze
die Überweisung|převod|n|Peníze
das Bargeld|hotovost|n|Peníze
der Charakter|povaha|n|Vztahy
die Eigenschaft|vlastnost|n|Vztahy
das Verhalten|chování|n|Vztahy
die Beziehung|vztah|n|Vztahy
die Freundschaft|přátelství|n|Vztahy
das Vertrauen|důvěra|n|Vztahy
der Streit|hádka|n|Vztahy
die Geduld|trpělivost|n|Vztahy
der Respekt|respekt|n|Vztahy
die Sorge|starost|n|Vztahy
die Überraschung|překvapení|n|Vztahy
die Enttäuschung|zklamání|n|Vztahy
der Mut|odvaha|n|Vztahy
vorbereiten|připravit|v|Práce
sich vorbereiten|připravit se|v|Práce
erreichen|dosáhnout|v|Práce
entwickeln|vyvinout, rozvíjet|v|Práce
leiten|vést, řídit|v|Práce
führen|vést|v|Práce
verbessern|zlepšit|v|Práce
erhöhen|zvýšit|v|Práce
senken|snížit|v|Práce
teilnehmen|zúčastnit se|v|Práce
vereinbaren|dohodnout|v|Práce
verschieben|odložit, posunout|v|Práce
absagen|zrušit (schůzku)|v|Práce
zusagen|přislíbit|v|Práce
bestätigen|potvrdit|v|Práce
informieren|informovat|v|Komunikace
mitteilen|sdělit|v|Komunikace
sich beschweren|stěžovat si|v|Komunikace
sich entschuldigen|omluvit se|v|Komunikace
behaupten|tvrdit|v|Komunikace
begründen|zdůvodnit|v|Komunikace
überzeugen|přesvědčit|v|Komunikace
widersprechen|odporovat|v|Komunikace
zustimmen|souhlasit|v|Komunikace
ablehnen|odmítnout|v|Komunikace
akzeptieren|přijmout, akceptovat|v|Komunikace
kritisieren|kritizovat|v|Komunikace
loben|chválit|v|Komunikace
beantworten|odpovědět na|v|Komunikace
nachdenken|přemýšlet|v|Myšlení
überlegen|rozmyslet si|v|Myšlení
sich entscheiden|rozhodnout se|v|Myšlení
feststellen|zjistit|v|Myšlení
bemerken|všimnout si|v|Myšlení
beachten|dbát na|v|Myšlení
vermuten|domnívat se|v|Myšlení
erwarten|očekávat|v|Myšlení
befürchten|obávat se|v|Myšlení
sich interessieren|zajímat se|v|Myšlení
sich kümmern|starat se|v|Vztahy
sich verlieben|zamilovat se|v|Vztahy
sich trennen|rozejít se|v|Vztahy
sich streiten|hádat se|v|Vztahy
vertrauen|důvěřovat|v|Vztahy
vermissen|postrádat, stýskat se|v|Vztahy
unterstützen|podporovat|v|Vztahy
sich ärgern|zlobit se|v|Vztahy
sich gewöhnen|zvyknout si|v|Každodenní život
sich beeilen|pospíšit si|v|Každodenní život
sich verspäten|opozdit se|v|Každodenní život
sich setzen|posadit se|v|Každodenní život
sich waschen|umýt se|v|Každodenní život
sich anziehen|obléknout se|v|Každodenní život
sich langweilen|nudit se|v|Volný čas
sich erholen|zotavit se, odpočinout si|v|Zdraví
sich verletzen|zranit se|v|Zdraví
behandeln|léčit, jednat s|v|Zdraví
untersuchen|vyšetřit|v|Zdraví
abnehmen|zhubnout|v|Zdraví
zunehmen|přibrat|v|Zdraví
verhindern|zabránit|v|Společnost
schützen|chránit|v|Životní prostředí
trennen|třídit, oddělit|v|Životní prostředí
verbrauchen|spotřebovat|v|Životní prostředí
produzieren|vyrábět|v|Společnost
herstellen|vyrábět|v|Společnost
liefern|dodat|v|Společnost
umtauschen|vyměnit (zboží)|v|Nakupování
reklamieren|reklamovat|v|Nakupování
überweisen|převést (peníze)|v|Peníze
abheben|vybrat (peníze)|v|Peníze
leisten|dovolit si, vykonat|v|Peníze
beantragen|požádat o|v|Úřady
genehmigen|schválit|v|Úřady
verlängern|prodloužit|v|Úřady
erlauben|dovolit|v|Úřady
verbieten|zakázat|v|Úřady
zulassen|připustit|v|Úřady
benötigen|potřebovat|v|Úřady
besitzen|vlastnit|v|Každodenní život
enthalten|obsahovat|v|Každodenní život
entstehen|vzniknout|v|Myšlení
passieren|stát se|v|Každodenní život
geschehen|stát se, přihodit se|v|Každodenní život
vorkommen|vyskytovat se|v|Každodenní život
klingen|znít|v|Vnímání
riechen|vonět, čichat|v|Vnímání
fühlen|cítit|v|Vnímání
beobachten|pozorovat|v|Vnímání
sich bemühen|snažit se|v|Práce
gelingen|podařit se|v|Práce
scheitern|ztroskotat|v|Práce
aufhören|přestat|v|Čas a kalendář
fortsetzen|pokračovat|v|Čas a kalendář
dauern|trvat|v|Čas a kalendář
verbringen|strávit (čas)|v|Čas a kalendář
sich lohnen|vyplatit se|v|Peníze
ausreichend|dostatečný|a|Přídavná jména
notwendig|nutný|a|Přídavná jména
nötig|potřebný|a|Přídavná jména
selbstständig|samostatný|a|Přídavná jména
zuverlässig|spolehlivý|a|Přídavná jména
ehrlich|upřímný|a|Přídavná jména
geduldig|trpělivý|a|Přídavná jména
neugierig|zvědavý|a|Přídavná jména
eifersüchtig|žárlivý|a|Přídavná jména
stolz|hrdý|a|Přídavná jména
überrascht|překvapený|a|Přídavná jména
enttäuscht|zklamaný|a|Přídavná jména
begeistert|nadšený|a|Přídavná jména
verantwortlich|zodpovědný|a|Přídavná jména
erfolgreich|úspěšný|a|Přídavná jména
gemütlich|útulný|a|Přídavná jména
anstrengend|namáhavý|a|Přídavná jména
spannend|napínavý|a|Přídavná jména
wunderbar|nádherný|a|Přídavná jména
schrecklich|hrozný|a|Přídavná jména
fremd|cizí|a|Přídavná jména
öffentlich|veřejný|a|Přídavná jména
privat|soukromý|a|Přídavná jména
persönlich|osobní|a|Přídavná jména
international|mezinárodní|a|Přídavná jména
ausländisch|zahraniční|a|Přídavná jména
deutschsprachig|německy mluvící|a|Přídavná jména
gültig|platný|a|Přídavná jména
freiwillig|dobrovolný|a|Přídavná jména
regelmäßig|pravidelný|a|Přídavná jména
ständig|neustálý|a|Přídavná jména
aktuell|aktuální|a|Přídavná jména
ähnlich|podobný|a|Přídavná jména
verschieden|různý|a|Přídavná jména
gleichzeitig|současně|a|Příslovce
außerdem|kromě toho|a|Příslovce
ebenfalls|rovněž|a|Příslovce
eigentlich|vlastně|a|Příslovce
hoffentlich|doufejme|a|Příslovce
wahrscheinlich|pravděpodobně|a|Příslovce
bestimmt|určitě|a|Příslovce
sicherlich|jistě|a|Příslovce
plötzlich|náhle|a|Příslovce
endlich|konečně|a|Příslovce
inzwischen|mezitím|a|Příslovce
bisher|dosud|a|Příslovce
sonst|jinak|a|Příslovce
stattdessen|místo toho|a|Příslovce
trotz|navzdory|a|Předložky
wegen|kvůli|a|Předložky
während|během|a|Předložky
statt|místo|a|Předložky
innerhalb|uvnitř, během|a|Předložky
außerhalb|mimo|a|Předložky
entlang|podél|a|Předložky
obwohl|ačkoli|a|Spojky
damit|aby|a|Spojky
bevor|než, předtím než|a|Spojky
nachdem|poté co|a|Spojky
seitdem|od té doby co|a|Spojky
sobald|jakmile|a|Spojky
falls|pokud, v případě že|a|Spojky
solange|dokud, pokud|a|Spojky
sowohl ... als auch|jak ... tak i|a|Spojky
weder ... noch|ani ... ani|a|Spojky
entweder ... oder|buď ... nebo|a|Spojky
nicht nur ... sondern auch|nejen ... ale i|a|Spojky
je ... desto|čím ... tím|a|Spojky
der Bereich|oblast|n|Práce
das Projekt|projekt|n|Práce
die Sitzung|zasedání|n|Práce
das Protokoll|zápis|n|Práce
der Bericht|zpráva|n|Práce
die Präsentation|prezentace|n|Práce
die Konferenz|konference|n|Práce
der Auftrag|zakázka|n|Práce
die Lieferung|dodávka|n|Práce
die Qualität|kvalita|n|Práce
die Menge|množství|n|Práce
das Material|materiál|n|Práce
das Werkzeug|nástroj|n|Práce
die Maschine|stroj|n|Práce
das Gerät|přístroj|n|Technika
die Technik|technika|n|Technika
die Software|software|n|Technika
die Datei|soubor|n|Technika
der Anhang|příloha|n|Technika
die Anmeldung|přihlášení, registrace|n|Technika
der Zugang|přístup|n|Technika
die Verbindung|spojení|n|Technika
der Akku|baterie|n|Technika
das Ladegerät|nabíječka|n|Technika
die Medien|média|n|Komunikace
der Journalist|novinář|n|Komunikace
die Umfrage|anketa|n|Komunikace
die Statistik|statistika|n|Komunikace
die Ansicht|názor, pohled|n|Komunikace
der Standpunkt|stanovisko|n|Komunikace
der Eindruck|dojem|n|Myšlení
die Erinnerung|vzpomínka|n|Myšlení
das Gedächtnis|paměť|n|Myšlení
die Fantasie|fantazie|n|Myšlení
die Lösung|řešení|n|Myšlení
die Schwierigkeit|obtíž|n|Myšlení
das Risiko|riziko|n|Myšlení
die Chance|šance|n|Myšlení
der Zufall|náhoda|n|Myšlení
die Absicht|úmysl|n|Myšlení
der Wunsch|přání|n|Myšlení
die Hoffnung|naděje|n|Myšlení
die Kindheit|dětství|n|Lidé a rodina
die Erziehung|výchova|n|Lidé a rodina
der Kindergarten|školka|n|Lidé a rodina
die Schwangerschaft|těhotenství|n|Lidé a rodina
die Geburt|narození|n|Lidé a rodina
der Tod|smrt|n|Lidé a rodina
die Beerdigung|pohřeb|n|Lidé a rodina
der Verwandte|příbuzný|n|Lidé a rodina
die Nachbarschaft|sousedství|n|Lidé a rodina
der Ehepartner|manželský partner|n|Lidé a rodina
die Scheidung|rozvod|n|Lidé a rodina
das Haustier|domácí zvíře|n|Zvířata
die Ernte|sklizeň|n|Životní prostředí
die Pflanze|rostlina|n|Životní prostředí
das Klima|klima|n|Životní prostředí
die Hitze|horko|n|Počasí a příroda
die Kälte|zima, chlad|n|Počasí a příroda
der Sturm|bouře|n|Počasí a příroda
die Wettervorhersage|předpověď počasí|n|Počasí a příroda
die Jahreszeit|roční období|n|Počasí a příroda
der Grad|stupeň|n|Počasí a příroda
die Sorte|druh|n|Nakupování
die Marke|značka|n|Nakupování
die Garantie|záruka|n|Nakupování
die Reklamation|reklamace|n|Nakupování
der Umtausch|výměna (zboží)|n|Nakupování
die Bestellung|objednávka|n|Nakupování
die Lieferadresse|doručovací adresa|n|Nakupování
die Zahlung|platba|n|Peníze
der Betrag|částka|n|Peníze
die Summe|součet, suma|n|Peníze
das Vermögen|majetek|n|Peníze
der Gewinn|zisk, výhra|n|Peníze
der Verlust|ztráta|n|Peníze
die Mahlzeit|jídlo (chod), pokrm|n|Jídlo a pití
die Zutat|přísada|n|Jídlo a pití
der Geschmack|chuť|n|Jídlo a pití
das Gewürz|koření|n|Jídlo a pití
die Portion|porce|n|Jídlo a pití
vegetarisch|vegetariánský|a|Jídlo a pití
scharf|pálivý, ostrý|a|Jídlo a pití
sauer|kyselý|a|Jídlo a pití
bitter|hořký|a|Jídlo a pití
salzig|slaný|a|Jídlo a pití
roh|syrový|a|Jídlo a pití
gekocht|vařený|a|Jídlo a pití
satt|sytý|a|Jídlo a pití
hungrig|hladový|a|Jídlo a pití
durstig|žíznivý|a|Jídlo a pití
übrig|zbylý|a|Přídavná jména
fehlen|chybět|v|Každodenní život
reichen|stačit|v|Každodenní život
merken|všimnout si, zapamatovat si|v|Myšlení
lösen|vyřešit|v|Myšlení
messen|měřit|v|Práce
wiegen|vážit|v|Práce
zählen|počítat|v|Čísla
rechnen|počítat (matematicky)|v|Čísla
steigen|stoupat|v|Pohyb
sinken|klesat|v|Pohyb
springen|skákat|v|Pohyb
rennen|utíkat|v|Pohyb
ziehen|táhnout|v|Pohyb
drücken|tlačit, mačkat|v|Pohyb
werfen|hodit|v|Pohyb
fangen|chytit|v|Pohyb
heben|zvednout|v|Pohyb
schieben|strkat|v|Pohyb
drehen|otočit|v|Pohyb
folgen|následovat|v|Pohyb
begleiten|doprovodit|v|Pohyb
verlassen|opustit|v|Pohyb
betreten|vstoupit|v|Pohyb
sich bewegen|hýbat se|v|Zdraví
atmen|dýchat|v|Zdraví
schwitzen|potit se|v|Zdraví
frieren|mrznout|v|Zdraví
der Bürgermeister|starosta|n|Společnost
die Stadtverwaltung|městský úřad|n|Úřady
die Gemeinde|obec|n|Společnost
die Demokratie|demokracie|n|Společnost
die Partei|strana (politická)|n|Společnost
das Recht|právo|n|Společnost
die Pflicht|povinnost|n|Společnost
die Freiheit|svoboda|n|Společnost
der Frieden|mír|n|Společnost
der Krieg|válka|n|Společnost
die Armut|chudoba|n|Společnost
der Reichtum|bohatství|n|Společnost
die Integration|integrace|n|Společnost
der Ausländer|cizinec|n|Společnost
die Heimat|domov, vlast|n|Společnost
die Staatsangehörigkeit|státní příslušnost|n|Úřady
der Wohnsitz|bydliště|n|Úřady
die Aufenthaltserlaubnis|povolení k pobytu|n|Úřady
das Verkehrsmittel|dopravní prostředek|n|Doprava
der Fahrgast|cestující|n|Doprava
die Strafe|pokuta, trest|n|Doprava
die Geschwindigkeit|rychlost|n|Doprava
die Entfernung|vzdálenost|n|Doprava
die Strecke|trasa|n|Doprava
der Umweg|objížďka|n|Doprava
die Baustelle|staveniště|n|Doprava
der Sitzplatz|místo k sezení|n|Doprava
der Schalter|přepážka|n|Úřady
die Warteschlange|fronta|n|Úřady
die Öffnungszeiten|otevírací doba|n|Úřady
der Zeitraum|období|n|Čas a kalendář
die Dauer|doba trvání|n|Čas a kalendář
der Zeitpunkt|okamžik, doba|n|Čas a kalendář
die Fitness|kondice|n|Zdraví
der Patient|pacient|n|Zdraví
die Pflege|péče|n|Zdraví
das Pflaster|náplast|n|Zdraví
die Spritze|injekce|n|Zdraví
der Rat|rada|n|Komunikace
der Hinweis|upozornění, tip|n|Komunikace
die Warnung|varování|n|Komunikace
der Besuch|návštěva|n|Vztahy
die Gastfreundschaft|pohostinnost|n|Vztahy
das Gefühl|pocit|n|Vztahy
die Stimmung|nálada|n|Vztahy
die Laune|nálada|n|Vztahy
der Humor|humor|n|Vztahy
die Höflichkeit|zdvořilost|n|Vztahy
die Kritik|kritika|n|Komunikace
das Lob|pochvala|n|Komunikace
der Witz|vtip|n|Komunikace
das Märchen|pohádka|n|Kultura
die Kunst|umění|n|Kultura
der Künstler|umělec|n|Kultura
das Gedicht|báseň|n|Kultura
die Bühne|jeviště|n|Kultura
das Publikum|publikum|n|Kultura
der Schauspieler|herec|n|Kultura
die Oper|opera|n|Kultura
das Orchester|orchestr|n|Kultura
das Instrument|nástroj (hudební)|n|Kultura
das Abenteuer|dobrodružství|n|Volný čas
die Freizeitaktivität|volnočasová aktivita|n|Volný čas
die Vorsicht|opatrnost|n|Každodenní život
vergleichbar|srovnatelný|a|Přídavná jména
`,
  B2: `
die Voraussetzung|předpoklad|n|Argumentace
die Bedingung|podmínka|n|Argumentace
die Herausforderung|výzva|n|Argumentace
die Auswirkung|dopad|n|Argumentace
der Einfluss|vliv|n|Argumentace
die Maßnahme|opatření|n|Argumentace
der Ansatz|přístup (k řešení)|n|Argumentace
die Annahme|předpoklad, přijetí|n|Argumentace
die Behauptung|tvrzení|n|Argumentace
die Begründung|zdůvodnění|n|Argumentace
der Beweis|důkaz|n|Argumentace
die Schlussfolgerung|závěr|n|Argumentace
der Zusammenhang|souvislost|n|Argumentace
der Widerspruch|rozpor|n|Argumentace
die Einschätzung|odhad, posouzení|n|Argumentace
die Bewertung|hodnocení|n|Argumentace
die Stellungnahme|stanovisko|n|Argumentace
der Kompromiss|kompromis|n|Argumentace
die Übereinstimmung|shoda|n|Argumentace
die Ablehnung|odmítnutí|n|Argumentace
die Zustimmung|souhlas|n|Argumentace
der Einwand|námitka|n|Argumentace
die Ausnahme|výjimka|n|Argumentace
die Tatsache|skutečnost|n|Argumentace
der Aspekt|aspekt|n|Argumentace
der Gesichtspunkt|hledisko|n|Argumentace
die Perspektive|perspektiva|n|Argumentace
das Ausmaß|rozsah|n|Argumentace
die Tendenz|tendence|n|Argumentace
der Fortschritt|pokrok|n|Společnost
die Veränderung|změna|n|Společnost
der Wandel|proměna|n|Společnost
die Globalisierung|globalizace|n|Společnost
die Digitalisierung|digitalizace|n|Společnost
die Nachhaltigkeit|udržitelnost|n|Životní prostředí
der Verbraucher|spotřebitel|n|Společnost
die Gleichberechtigung|rovnoprávnost|n|Společnost
die Vielfalt|rozmanitost|n|Společnost
die Ungleichheit|nerovnost|n|Společnost
die Gerechtigkeit|spravedlnost|n|Společnost
die Sicherheit|bezpečnost|n|Společnost
die Verwaltung|správa|n|Úřady
die Vorschrift|předpis|n|Úřady
die Verordnung|nařízení|n|Úřady
der Beschluss|usnesení|n|Úřady
die Verhandlung|jednání|n|Obchod a právo
das Abkommen|dohoda|n|Obchod a právo
die Vereinbarung|ujednání|n|Obchod a právo
die Klausel|klauzule|n|Obchod a právo
der Anspruch|nárok|n|Obchod a právo
die Haftung|ručení|n|Obchod a právo
der Schaden|škoda|n|Obchod a právo
der Ersatz|náhrada|n|Obchod a právo
die Kündigungsfrist|výpovědní lhůta|n|Obchod a právo
der Rechtsanwalt|advokát|n|Obchod a právo
der Richter|soudce|n|Obchod a právo
das Urteil|rozsudek|n|Obchod a právo
die Klage|žaloba|n|Obchod a právo
der Datenschutz|ochrana osobních údajů|n|Obchod a právo
die Bilanz|bilance, rozvaha|n|Obchod a právo
der Umsatz|obrat|n|Obchod a právo
die Investition|investice|n|Obchod a právo
die Konkurrenz|konkurence|n|Obchod a právo
der Wettbewerbsvorteil|konkurenční výhoda|n|Obchod a právo
die Nachfrage|poptávka|n|Obchod a právo
der Lieferant|dodavatel|n|Obchod a právo
der Auftraggeber|zadavatel|n|Obchod a právo
die Strategie|strategie|n|Práce
die Führungskraft|vedoucí pracovník|n|Práce
das Personal|personál|n|Práce
die Belastung|zátěž|n|Práce
die Leistung|výkon|n|Práce
die Effizienz|efektivita|n|Práce
die Kompetenz|kompetence|n|Práce
die Zuständigkeit|příslušnost, kompetence|n|Práce
die Verantwortlichkeit|odpovědnost|n|Práce
die Beförderung|povýšení, přeprava|n|Práce
die Karriere|kariéra|n|Práce
die Fortbildung|školení|n|Práce
die Arbeitsbedingungen|pracovní podmínky|n|Práce
die Gewerkschaft|odbory|n|Práce
der Streik|stávka|n|Práce
die Selbstständigkeit|samostatnost, podnikání|n|Práce
die Existenz|existence|n|Společnost
die Forschungsergebnisse|výsledky výzkumu|n|Vzdělávání
die Studie|studie|n|Vzdělávání
die Theorie|teorie|n|Vzdělávání
die Methode|metoda|n|Vzdělávání
die Analyse|analýza|n|Vzdělávání
die Quelle|zdroj|n|Vzdělávání
das Zitat|citát|n|Vzdělávání
die Abschlussarbeit|závěrečná práce|n|Vzdělávání
der Abschnitt|oddíl|n|Vzdělávání
die Zusammenfassung|shrnutí|n|Vzdělávání
die Einleitung|úvod|n|Vzdělávání
der Schluss|závěr|n|Vzdělávání
der Begriff|pojem|n|Vzdělávání
die Definition|definice|n|Vzdělávání
die Fachsprache|odborný jazyk|n|Vzdělávání
das Bewusstsein|vědomí|n|Myšlení
die Wahrnehmung|vnímání|n|Myšlení
die Vorstellungskraft|představivost|n|Myšlení
die Überzeugung|přesvědčení|n|Myšlení
das Vorurteil|předsudek|n|Myšlení
die Erwartung|očekávání|n|Myšlení
die Befürchtung|obava|n|Myšlení
die Neigung|sklon|n|Myšlení
die Gewissheit|jistota|n|Myšlení
die Unsicherheit|nejistota|n|Myšlení
das Selbstbewusstsein|sebevědomí|n|Vztahy
die Anerkennung|uznání|n|Vztahy
die Rücksicht|ohleduplnost|n|Vztahy
die Toleranz|tolerance|n|Vztahy
die Solidarität|solidarita|n|Vztahy
die Zuneigung|náklonnost|n|Vztahy
die Eifersucht|žárlivost|n|Vztahy
die Einsamkeit|samota|n|Vztahy
die Auseinandersetzung|spor, konfrontace|n|Vztahy
das Missverständnis|nedorozumění|n|Vztahy
verhandeln|vyjednávat|v|Obchod a právo
abschließen|uzavřít|v|Obchod a právo
haften|ručit|v|Obchod a právo
erstatten|nahradit, proplatit|v|Obchod a právo
investieren|investovat|v|Obchod a právo
finanzieren|financovat|v|Obchod a právo
ermöglichen|umožnit|v|Argumentace
beeinflussen|ovlivnit|v|Argumentace
bewirken|způsobit|v|Argumentace
verursachen|zapříčinit|v|Argumentace
beitragen|přispět|v|Argumentace
bevorzugen|upřednostnit|v|Argumentace
betonen|zdůraznit|v|Argumentace
hervorheben|vyzdvihnout|v|Argumentace
erwähnen|zmínit|v|Argumentace
darstellen|znázornit|v|Argumentace
beurteilen|posoudit|v|Argumentace
bewerten|hodnotit|v|Argumentace
einschätzen|odhadnout|v|Argumentace
abwägen|zvážit|v|Argumentace
berücksichtigen|zohlednit|v|Argumentace
vernachlässigen|zanedbat|v|Argumentace
voraussetzen|předpokládat|v|Argumentace
bezweifeln|pochybovat|v|Argumentace
widerlegen|vyvrátit|v|Argumentace
nachweisen|prokázat|v|Argumentace
belegen|doložit|v|Argumentace
zusammenfassen|shrnout|v|Vzdělávání
analysieren|analyzovat|v|Vzdělávání
forschen|bádat|v|Vzdělávání
erforschen|prozkoumat|v|Vzdělávání
definieren|definovat|v|Vzdělávání
zitieren|citovat|v|Vzdělávání
anwenden|použít|v|Vzdělávání
umsetzen|realizovat|v|Práce
durchführen|provést|v|Práce
gewährleisten|zaručit|v|Práce
optimieren|optimalizovat|v|Práce
delegieren|delegovat|v|Práce
koordinieren|koordinovat|v|Práce
beauftragen|pověřit|v|Práce
befördern|povýšit, přepravovat|v|Práce
einstellen|zaměstnat, nastavit|v|Práce
entlassen|propustit|v|Práce
bewältigen|zvládnout|v|Práce
anpassen|přizpůsobit|v|Práce
sich anpassen|přizpůsobit se|v|Práce
sich durchsetzen|prosadit se|v|Práce
sich einsetzen|angažovat se|v|Společnost
sich engagieren|angažovat se|v|Společnost
fördern|podporovat|v|Společnost
verbreiten|šířit|v|Společnost
verringern|snížit|v|Společnost
vermeiden|vyhnout se|v|Společnost
bekämpfen|bojovat proti|v|Společnost
gefährden|ohrozit|v|Společnost
bedrohen|ohrožovat|v|Společnost
regeln|upravit, regulovat|v|Úřady
festlegen|stanovit|v|Úřady
vorschreiben|předepsat|v|Úřady
verpflichten|zavázat|v|Úřady
sich auswirken|mít dopad|v|Argumentace
sich ergeben|vyplynout|v|Argumentace
sich herausstellen|ukázat se|v|Argumentace
zurückführen|připsat (příčinu)|v|Argumentace
überwiegen|převažovat|v|Argumentace
übertreiben|přehánět|v|Komunikace
andeuten|naznačit|v|Komunikace
vorwerfen|vyčítat|v|Komunikace
verteidigen|bránit|v|Komunikace
überreden|přemluvit|v|Komunikace
ermutigen|povzbudit|v|Vztahy
respektieren|respektovat|v|Vztahy
schätzen|vážit si, odhadnout|v|Vztahy
bewundern|obdivovat|v|Vztahy
beneiden|závidět|v|Vztahy
verzeihen|odpustit|v|Vztahy
sich versöhnen|usmířit se|v|Vztahy
nachgeben|ustoupit|v|Vztahy
verzichten|vzdát se|v|Vztahy
sich verlassen|spolehnout se|v|Vztahy
zweifeln|pochybovat|v|Myšlení
begreifen|pochopit|v|Myšlení
wahrnehmen|vnímat|v|Myšlení
sich konzentrieren|soustředit se|v|Myšlení
sich auskennen|vyznat se|v|Myšlení
sich irren|mýlit se|v|Myšlení
gemeinsam|společný, společně|a|Přídavná jména
nachhaltig|udržitelný|a|Přídavná jména
umweltfreundlich|šetrný k životnímu prostředí|a|Přídavná jména
wirtschaftlich|hospodářský|a|Přídavná jména
gesellschaftlich|společenský|a|Přídavná jména
politisch|politický|a|Přídavná jména
rechtlich|právní|a|Přídavná jména
finanziell|finanční|a|Přídavná jména
beruflich|pracovní, profesní|a|Přídavná jména
zuständig|příslušný|a|Přídavná jména
offensichtlich|zjevný|a|Přídavná jména
eindeutig|jednoznačný|a|Přídavná jména
umstritten|sporný|a|Přídavná jména
fragwürdig|pochybný|a|Přídavná jména
wesentlich|podstatný|a|Přídavná jména
entscheidend|rozhodující|a|Přídavná jména
erheblich|značný|a|Přídavná jména
gering|nepatrný|a|Přídavná jména
zahlreich|četný|a|Přídavná jména
vorhanden|k dispozici, existující|a|Přídavná jména
vorläufig|prozatímní|a|Přídavná jména
endgültig|konečný|a|Přídavná jména
dauerhaft|trvalý|a|Přídavná jména
vorübergehend|dočasný|a|Přídavná jména
zeitgemäß|moderní, aktuální|a|Přídavná jména
veraltet|zastaralý|a|Přídavná jména
effizient|efektivní|a|Přídavná jména
flexibel|flexibilní|a|Přídavná jména
anspruchsvoll|náročný|a|Přídavná jména
überzeugend|přesvědčivý|a|Přídavná jména
sachlich|věcný|a|Přídavná jména
objektiv|objektivní|a|Přídavná jména
subjektiv|subjektivní|a|Přídavná jména
kritisch|kritický|a|Přídavná jména
tolerant|tolerantní|a|Přídavná jména
rücksichtsvoll|ohleduplný|a|Přídavná jména
selbstbewusst|sebevědomý|a|Přídavná jména
zurückhaltend|zdrženlivý|a|Přídavná jména
aufmerksam|pozorný|a|Přídavná jména
hilfsbereit|ochotný pomoci|a|Přídavná jména
gewissenhaft|svědomitý|a|Přídavná jména
ehrgeizig|ctižádostivý|a|Přídavná jména
kreativ|kreativní|a|Přídavná jména
vielseitig|všestranný|a|Přídavná jména
belastbar|odolný vůči zátěži|a|Přídavná jména
erschöpft|vyčerpaný|a|Přídavná jména
verzweifelt|zoufalý|a|Přídavná jména
erleichtert|ulevený|a|Přídavná jména
dankbar|vděčný|a|Přídavná jména
empfindlich|citlivý|a|Přídavná jména
bedeutend|významný|a|Přídavná jména
dementsprechend|tomu odpovídající|a|Příslovce
folglich|v důsledku toho|a|Příslovce
infolgedessen|následkem toho|a|Příslovce
dennoch|přesto|a|Příslovce
allerdings|ovšem|a|Příslovce
jedoch|však|a|Příslovce
zumindest|přinejmenším|a|Příslovce
überhaupt|vůbec|a|Příslovce
tatsächlich|skutečně|a|Příslovce
vermutlich|pravděpodobně|a|Příslovce
offenbar|zřejmě|a|Příslovce
keineswegs|v žádném případě|a|Příslovce
durchaus|naprosto|a|Příslovce
ohnehin|beztak|a|Příslovce
zunehmend|stále více|a|Příslovce
weitgehend|do značné míry|a|Příslovce
hingegen|naproti tomu|a|Příslovce
schließlich|nakonec, koneckonců|a|Příslovce
anschließend|následně|a|Příslovce
mittlerweile|mezitím, nyní už|a|Příslovce
künftig|v budoucnu|a|Příslovce
bislang|dosud|a|Příslovce
aufgrund|na základě|a|Předložky
angesichts|vzhledem k|a|Předložky
bezüglich|ohledně|a|Předložky
hinsichtlich|s ohledem na|a|Předložky
mithilfe|pomocí|a|Předložky
infolge|v důsledku|a|Předložky
zugunsten|ve prospěch|a|Předložky
anstatt|místo|a|Předložky
gemäß|podle|a|Předložky
laut|podle (zdroje)|a|Předložky
sofern|pokud|a|Spojky
indem|tím, že|a|Spojky
sodass|takže|a|Spojky
wohingegen|zatímco|a|Spojky
zumal|zvláště když|a|Spojky
die Ressource|zdroj (surovina)|n|Životní prostředí
der Rohstoff|surovina|n|Životní prostředí
die Emission|emise|n|Životní prostředí
der Treibhauseffekt|skleníkový efekt|n|Životní prostředí
die Erwärmung|oteplování|n|Životní prostředí
der Umweltschutz|ochrana životního prostředí|n|Životní prostředí
die Artenvielfalt|biodiverzita|n|Životní prostředí
die Dürre|sucho|n|Životní prostředí
die Überschwemmung|povodeň|n|Životní prostředí
die Katastrophe|katastrofa|n|Životní prostředí
die Verschwendung|plýtvání|n|Životní prostředí
der Verbrauch|spotřeba|n|Životní prostředí
die Solarenergie|solární energie|n|Životní prostředí
die Windkraft|větrná energie|n|Životní prostředí
das Kraftwerk|elektrárna|n|Životní prostředí
die Infrastruktur|infrastruktura|n|Společnost
der Wohlstand|blahobyt|n|Společnost
die Lebensqualität|kvalita života|n|Společnost
die Arbeitslosenquote|míra nezaměstnanosti|n|Společnost
die Inflation|inflace|n|Společnost
die Krise|krize|n|Společnost
der Aufschwung|vzestup|n|Společnost
das Wachstum|růst|n|Společnost
die Zuwanderung|přistěhovalectví|n|Společnost
die Auswanderung|vystěhovalectví|n|Společnost
die Minderheit|menšina|n|Společnost
die Mehrheit|většina|n|Společnost
die Abstimmung|hlasování|n|Společnost
das Parlament|parlament|n|Společnost
der Abgeordnete|poslanec|n|Společnost
die Verfassung|ústava|n|Společnost
die Behörden|úřady|n|Úřady
die Bürokratie|byrokracie|n|Úřady
das Ehrenamt|dobrovolnická funkce|n|Společnost
die Spende|dar|n|Společnost
die Hilfsorganisation|humanitární organizace|n|Společnost
die Öffentlichkeit|veřejnost|n|Společnost
die Pressefreiheit|svoboda tisku|n|Společnost
die Meinungsfreiheit|svoboda projevu|n|Společnost
die Zensur|cenzura|n|Společnost
die Berichterstattung|zpravodajství|n|Komunikace
die Schlagzeile|titulek|n|Komunikace
der Leitartikel|úvodník|n|Komunikace
die Glaubwürdigkeit|věrohodnost|n|Komunikace
die Falschmeldung|falešná zpráva|n|Komunikace
der Beitrag|příspěvek|n|Komunikace
die Reichweite|dosah|n|Komunikace
der Nutzer|uživatel|n|Technika
die Anwendung|aplikace, použití|n|Technika
die Künstliche Intelligenz|umělá inteligence|n|Technika
der Algorithmus|algoritmus|n|Technika
die Daten|data|n|Technika
die Sicherheitslücke|bezpečnostní mezera|n|Technika
die Verschlüsselung|šifrování|n|Technika
die Erfindung|vynález|n|Technika
die Innovation|inovace|n|Technika
die Automatisierung|automatizace|n|Technika
der Bildschirmarbeitsplatz|pracoviště u počítače|n|Technika
die Vorsorge|prevence|n|Zdraví
die Impfung|očkování|n|Zdraví
die Nebenwirkung|vedlejší účinek|n|Zdraví
die Beschwerden|potíže (zdravotní)|n|Zdraví
die Diagnose|diagnóza|n|Zdraví
die Therapie|terapie|n|Zdraví
die Genesung|uzdravení|n|Zdraví
die Krankenkasse|zdravotní pojišťovna|n|Zdraví
die Sucht|závislost|n|Zdraví
das Übergewicht|nadváha|n|Zdraví
der Schlafmangel|nedostatek spánku|n|Zdraví
die Erschöpfung|vyčerpání|n|Zdraví
das Wohlbefinden|pohoda|n|Zdraví
die Psyche|psychika|n|Zdraví
das Selbstwertgefühl|sebeúcta|n|Vztahy
die Persönlichkeit|osobnost|n|Vztahy
die Motivation|motivace|n|Myšlení
die Konzentration|soustředění|n|Myšlení
die Aufmerksamkeit|pozornost|n|Myšlení
die Kreativität|kreativita|n|Myšlení
die Neugier|zvědavost|n|Myšlení
die Vernunft|rozum|n|Myšlení
der Verstand|rozum, intelekt|n|Myšlení
das Gewissen|svědomí|n|Myšlení
die Moral|morálka|n|Myšlení
der Wert|hodnota|n|Myšlení
das Prinzip|princip|n|Myšlení
das Ideal|ideál|n|Myšlení
der Zweck|účel|n|Myšlení
die Absprache|domluva|n|Komunikace
die Rückmeldung|zpětná vazba|n|Komunikace
die Anfrage|dotaz, poptávka|n|Komunikace
die Mahnung|upomínka|n|Obchod a právo
der Vertragspartner|smluvní partner|n|Obchod a právo
die Gewährleistung|záruka (zákonná)|n|Obchod a právo
die Rechnungsstellung|fakturace|n|Obchod a právo
die Steuererklärung|daňové přiznání|n|Obchod a právo
das Finanzamt|finanční úřad|n|Úřady
die Rentenversicherung|důchodové pojištění|n|Úřady
das Arbeitsamt|úřad práce|n|Úřady
der Zuschuss|příspěvek (finanční)|n|Peníze
die Förderung|podpora (dotace)|n|Peníze
die Ersparnisse|úspory|n|Peníze
die Anlage|investice, příloha|n|Peníze
die Aktie|akcie|n|Peníze
die Börse|burza|n|Peníze
die Hypothek|hypotéka|n|Peníze
das Darlehen|půjčka|n|Peníze
die Ratenzahlung|splátky|n|Peníze
die Lebenshaltungskosten|životní náklady|n|Peníze
die Wohngemeinschaft|spolubydlení|n|Bydlení
das Eigentum|vlastnictví|n|Bydlení
die Eigentumswohnung|vlastní byt|n|Bydlení
die Renovierung|renovace|n|Bydlení
die Hausverwaltung|správa domu|n|Bydlení
der Mietvertrag|nájemní smlouva|n|Bydlení
die Kaltmiete|nájem bez energií|n|Bydlení
die Warmmiete|nájem s energiemi|n|Bydlení
der Pendler|dojíždějící|n|Doprava
der Nahverkehr|městská doprava|n|Doprava
die Verkehrswende|dopravní transformace|n|Doprava
das Elektroauto|elektromobil|n|Doprava
die Ladestation|nabíjecí stanice|n|Doprava
die Fernbeziehung|vztah na dálku|n|Vztahy
die Partnerschaft|partnerství|n|Vztahy
die Kindererziehung|výchova dětí|n|Lidé a rodina
die Elternzeit|rodičovská dovolená|n|Lidé a rodina
die Kinderbetreuung|péče o děti|n|Lidé a rodina
die Alleinerziehende|samoživitelka|n|Lidé a rodina
die Großfamilie|velká rodina|n|Lidé a rodina
der Ruhestand|penze, odpočinek|n|Lidé a rodina
die Lebenserwartung|očekávaná délka života|n|Společnost
die Pflegekraft|pečovatel|n|Zdraví
das Pflegeheim|domov pro seniory|n|Zdraví
die Weltanschauung|světonázor|n|Myšlení
das Kunstwerk|umělecké dílo|n|Kultura
die Aufführung|představení, provedení|n|Kultura
die Inszenierung|inscenace|n|Kultura
der Regisseur|režisér|n|Kultura
das Werk|dílo|n|Kultura
der Verlag|nakladatelství|n|Kultura
die Auflage|náklad (vydání)|n|Kultura
das Denkmal|památník|n|Kultura
das Erbe|dědictví|n|Kultura
die Epoche|epocha|n|Kultura
die Herkunft|původ|n|Společnost
der Brauch|zvyk, obyčej|n|Kultura
beabsichtigen|zamýšlet|v|Myšlení
bedauern|litovat|v|Vztahy
befürworten|podporovat (názor)|v|Argumentace
begrenzen|omezit|v|Společnost
behindern|bránit, překážet|v|Společnost
beibehalten|zachovat|v|Argumentace
bekanntgeben|oznámit|v|Komunikace
benachrichtigen|uvědomit, vyrozumět|v|Komunikace
beschleunigen|urychlit|v|Práce
beseitigen|odstranit|v|Práce
bestimmen|určit|v|Argumentace
beteiligen|podílet se|v|Práce
betreuen|pečovat, mít na starosti|v|Práce
bevollmächtigen|zplnomocnit|v|Obchod a právo
bewahren|uchovat|v|Kultura
bezeichnen|označit|v|Argumentace
darlegen|vyložit|v|Argumentace
einbeziehen|zahrnout|v|Argumentace
einführen|zavést|v|Společnost
eingehen|zabývat se, vstoupit|v|Argumentace
einhalten|dodržet|v|Obchod a právo
einreichen|podat (dokument)|v|Úřady
einschränken|omezit|v|Společnost
empfinden|pociťovat|v|Vztahy
entlasten|ulehčit|v|Práce
entsprechen|odpovídat|v|Argumentace
erfordern|vyžadovat|v|Práce
ergänzen|doplnit|v|Práce
erleben|zažít|v|Vztahy
ermitteln|zjistit, vyšetřovat|v|Obchod a právo
erneuern|obnovit|v|Práce
erschweren|ztížit|v|Práce
erweitern|rozšířit|v|Práce
erzielen|dosáhnout (výsledku)|v|Práce
gelten|platit|v|Obchod a právo
gestalten|utvářet|v|Práce
hinweisen|upozornit|v|Komunikace
klären|vyjasnit|v|Komunikace
mitwirken|spolupůsobit|v|Práce
nutzen|využít|v|Práce
prägen|formovat|v|Kultura
profitieren|profitovat|v|Peníze
sichern|zajistit|v|Práce
steigern|zvýšit|v|Práce
übernehmen|převzít|v|Práce
überprüfen|přezkoumat|v|Práce
überschreiten|překročit|v|Obchod a právo
unterscheiden|rozlišovat|v|Argumentace
unterstreichen|podtrhnout|v|Argumentace
verdeutlichen|objasnit|v|Argumentace
vereinfachen|zjednodušit|v|Práce
verfügen|disponovat|v|Práce
verwirklichen|uskutečnit|v|Práce
vorantreiben|posouvat vpřed|v|Práce
vorbeugen|předcházet|v|Zdraví
zögern|váhat|v|Myšlení
zurechtkommen|poradit si|v|Každodenní život
zusammenarbeiten|spolupracovat|v|Práce
nachvollziehbar|pochopitelný, srozumitelný|a|Argumentace
die Abwägung|zvážení, rozvaha|n|Argumentace
unumgänglich|nevyhnutelný|a|Přídavná jména
die Tragweite|dosah, závažnost|n|Argumentace
`,
  C1: `
das Anliegen|záležitost, prosba|n|Komunikace
die Andeutung|náznak|n|Komunikace
die Anspielung|narážka|n|Komunikace
die Äußerung|výrok, vyjádření|n|Komunikace
die Ausrede|výmluva|n|Komunikace
die Beanstandung|výtka, reklamace|n|Komunikace
die Bemerkung|poznámka|n|Komunikace
die Darstellung|znázornění, podání|n|Komunikace
die Ermahnung|napomenutí|n|Komunikace
die Floskel|fráze, klišé|n|Komunikace
das Gerücht|fáma, pověst|n|Komunikace
die Kernaussage|hlavní sdělení|n|Komunikace
die Rechtfertigung|ospravedlnění|n|Komunikace
die Redewendung|ustálené spojení, rčení|n|Komunikace
der Sachverhalt|stav věci, skutečnost|n|Komunikace
die Schilderung|líčení, popis|n|Komunikace
die Unterstellung|podsouvání, insinuace|n|Komunikace
der Vorwurf|výčitka|n|Komunikace
die Zusage|příslib, potvrzení|n|Komunikace
die Absage|odřeknutí, odmítnutí|n|Komunikace
das Zugeständnis|ústupek|n|Komunikace
die Abweichung|odchylka|n|Věda a analýza
die Annäherung|přiblížení, sblížení|n|Věda a analýza
die Auswertung|vyhodnocení|n|Věda a analýza
der Befund|nález, výsledek|n|Věda a analýza
die Beobachtung|pozorování|n|Věda a analýza
die Erkenntnis|poznatek|n|Věda a analýza
die Erhebung|průzkum; vyvýšenina|n|Věda a analýza
die Fragestellung|otázka (výzkumná)|n|Věda a analýza
die Gesetzmäßigkeit|zákonitost|n|Věda a analýza
die Größenordnung|řád, velikost|n|Věda a analýza
die Hypothese|hypotéza|n|Věda a analýza
die Messung|měření|n|Věda a analýza
das Modell|model|n|Věda a analýza
die Stichprobe|vzorek|n|Věda a analýza
der Versuch|pokus|n|Věda a analýza
die Wechselwirkung|vzájemné působení|n|Věda a analýza
die Wirksamkeit|účinnost|n|Věda a analýza
die Zuverlässigkeit|spolehlivost|n|Věda a analýza
der Zusammenschluss|spojení, sloučení|n|Ekonomika
die Übernahme|převzetí|n|Ekonomika
die Fusion|fúze|n|Ekonomika
die Rezession|recese|n|Ekonomika
die Kaufkraft|kupní síla|n|Ekonomika
der Marktanteil|podíl na trhu|n|Ekonomika
die Insolvenz|platební neschopnost, insolvence|n|Ekonomika
der Haushalt|rozpočet; domácnost|n|Ekonomika
die Subvention|dotace|n|Ekonomika
der Geschäftsführer|jednatel, ředitel|n|Ekonomika
die Niederlassung|pobočka|n|Ekonomika
der Standort|místo podnikání, lokalita|n|Ekonomika
die Lieferkette|dodavatelský řetězec|n|Ekonomika
der Engpass|nedostatek, úzké hrdlo|n|Ekonomika
die Vergütung|odměna, náhrada|n|Práce
die Abfindung|odstupné|n|Práce
die Arbeitsbelastung|pracovní zátěž|n|Práce
der Aufgabenbereich|oblast úkolů|n|Práce
die Dienstreise|služební cesta|n|Práce
die Probezeit|zkušební doba|n|Práce
die Vorgesetzte|nadřízená|n|Práce
der Vorgesetzte|nadřízený|n|Práce
die Zielvereinbarung|dohoda o cílech|n|Práce
die Unternehmenskultur|firemní kultura|n|Práce
das Arbeitsklima|pracovní prostředí, atmosféra|n|Práce
das Gutachten|posudek|n|Právo a úřady
der Gutachter|znalec|n|Právo a úřady
die Anordnung|nařízení, uspořádání|n|Právo a úřady
der Bescheid|rozhodnutí (úřední)|n|Právo a úřady
die Berufung|odvolání; povolání|n|Právo a úřady
die Bestimmung|ustanovení; určení|n|Právo a úřady
die Ermittlung|vyšetřování|n|Právo a úřady
die Gesetzgebung|zákonodárství|n|Právo a úřady
die Rechtsprechung|judikatura, soudnictví|n|Právo a úřady
die Vollmacht|plná moc|n|Právo a úřady
der Verstoß|porušení|n|Právo a úřady
die Ausschreibung|výběrové řízení, tendr|n|Právo a úřady
der Ausschuss|výbor|n|Politika
das Bündnis|spojenectví|n|Politika
der Gesetzentwurf|návrh zákona|n|Politika
die Koalition|koalice|n|Politika
die Opposition|opozice|n|Politika
der Rücktritt|odstoupení, rezignace|n|Politika
die Volksabstimmung|referendum|n|Politika
der Wahlkampf|volební kampaň|n|Politika
die Grundrechte|základní práva|n|Politika
das Gleichgewicht|rovnováha|n|Společnost
die Benachteiligung|znevýhodnění|n|Společnost
die Chancengleichheit|rovnost příležitostí|n|Společnost
der Zusammenhalt|soudržnost|n|Společnost
die Zivilgesellschaft|občanská společnost|n|Společnost
die Ausgrenzung|vyloučení, marginalizace|n|Společnost
die Teilhabe|podíl, účast|n|Společnost
die Vereinsamung|osamění|n|Společnost
die Spaltung|rozkol, rozdělení|n|Společnost
das Wertesystem|hodnotový systém|n|Společnost
der Wohlfahrtsstaat|sociální stát|n|Společnost
der Fachkräftemangel|nedostatek odborníků|n|Společnost
die Überalterung|stárnutí populace|n|Společnost
das Vorbild|vzor|n|Osobnost
die Gelassenheit|klid, vyrovnanost|n|Osobnost
die Hartnäckigkeit|houževnatost|n|Osobnost
die Bescheidenheit|skromnost|n|Osobnost
die Eitelkeit|ješitnost|n|Osobnost
die Gleichgültigkeit|lhostejnost|n|Osobnost
die Hingabe|oddanost|n|Osobnost
die Selbstdisziplin|sebekázeň|n|Osobnost
die Sorgfalt|pečlivost|n|Osobnost
die Verlässlichkeit|spolehlivost|n|Osobnost
die Weitsicht|prozíravost|n|Osobnost
die Zurückhaltung|zdrženlivost|n|Osobnost
die Einfühlung|vcítění, empatie|n|Osobnost
die Ausdauer|vytrvalost|n|Osobnost
die Willenskraft|síla vůle|n|Osobnost
der Ehrgeiz|ctižádost|n|Osobnost
die Abneigung|odpor, nechuť|n|Pocity
die Bestürzung|zděšení|n|Pocity
die Ehrfurcht|úcta|n|Pocity
die Empörung|pobouření|n|Pocity
die Genugtuung|zadostiučinění|n|Pocity
die Gewissensbisse|výčitky svědomí|n|Pocity
die Kränkung|urážka, ublížení|n|Pocity
die Ratlosigkeit|bezradnost|n|Pocity
die Reue|lítost|n|Pocity
die Sehnsucht|touha, stesk|n|Pocity
die Verbitterung|zahořklost|n|Pocity
die Verlegenheit|rozpaky|n|Pocity
die Verzweiflung|zoufalství|n|Pocity
die Zuversicht|důvěra (v budoucnost), optimismus|n|Pocity
die Wehmut|nostalgie, smutek|n|Pocity
die Schadenfreude|škodolibost|n|Pocity
die Dankbarkeit|vděčnost|n|Pocity
der Groll|zášť|n|Pocity
die Ehre|čest|n|Hodnoty
die Würde|důstojnost|n|Hodnoty
die Gesinnung|smýšlení|n|Hodnoty
die Tugend|ctnost|n|Hodnoty
das Laster|neřest|n|Hodnoty
die Aufrichtigkeit|upřímnost|n|Hodnoty
die Fairness|férovost|n|Hodnoty
die Barmherzigkeit|milosrdenství|n|Hodnoty
der Naturschutz|ochrana přírody|n|Životní prostředí
die Abholzung|kácení lesů|n|Životní prostředí
die Erderwärmung|globální oteplování|n|Životní prostředí
der Lebensraum|životní prostor, biotop|n|Životní prostředí
der Meeresspiegel|hladina moře|n|Životní prostředí
der Schadstoff|škodlivina|n|Životní prostředí
die Treibhausgase|skleníkové plyny|n|Životní prostředí
der Klimaschutz|ochrana klimatu|n|Životní prostředí
der Artenschutz|ochrana druhů|n|Životní prostředí
die Kreislaufwirtschaft|oběhové hospodářství|n|Životní prostředí
die Wasserknappheit|nedostatek vody|n|Životní prostředí
das Ökosystem|ekosystém|n|Životní prostředí
die Gentechnik|genetické inženýrství|n|Technika
die Raumfahrt|kosmonautika|n|Technika
die Schnittstelle|rozhraní|n|Technika
die Steuerung|řízení, ovládání|n|Technika
die Vernetzung|propojení|n|Technika
die Wartung|údržba|n|Technika
die Störung|porucha, vyrušení|n|Technika
der Prototyp|prototyp|n|Technika
die Fertigung|výroba|n|Technika
die Heilung|uzdravení, hojení|n|Zdraví
die Beeinträchtigung|omezení, poškození|n|Zdraví
die Belastbarkeit|odolnost, zatížitelnost|n|Zdraví
die Früherkennung|včasné rozpoznání|n|Zdraví
die Rehabilitation|rehabilitace|n|Zdraví
die Unverträglichkeit|nesnášenlivost|n|Zdraví
die Vorbeugung|prevence|n|Zdraví
der Eingriff|zákrok|n|Zdraví
die Ansteckung|nákaza|n|Zdraví
das Immunsystem|imunitní systém|n|Zdraví
die Lebensweise|životní styl|n|Zdraví
die Bildungseinrichtung|vzdělávací instituce|n|Vzdělání
die Begabung|nadání|n|Vzdělání
die Allgemeinbildung|všeobecné vzdělání|n|Vzdělání
die Doktorarbeit|disertační práce|n|Vzdělání
die Fachrichtung|obor|n|Vzdělání
die Gliederung|osnova, členění|n|Vzdělání
die Hausarbeit|seminární práce; domácí práce|n|Vzdělání
das Lehrbuch|učebnice|n|Vzdělání
der Lehrplan|učební osnova|n|Vzdělání
das Referat|referát|n|Vzdělání
die Seminararbeit|seminární práce|n|Vzdělání
die Wissbegierde|zvídavost|n|Vzdělání
das Gedankengut|myšlenkový odkaz|n|Kultura
die Gattung|žánr; druh|n|Kultura
die Handlung|děj; jednání|n|Kultura
der Höhepunkt|vrchol|n|Kultura
die Hauptfigur|hlavní postava|n|Kultura
das Kulturerbe|kulturní dědictví|n|Kultura
die Lesung|autorské čtení|n|Kultura
die Rezension|recenze|n|Kultura
die Uraufführung|premiéra|n|Kultura
die Vorlage|předloha|n|Kultura
der Zeitgeist|duch doby|n|Kultura
die Ausdrucksweise|způsob vyjadřování|n|Kultura
die Aufarbeitung|vyrovnání se (s minulostí)|n|Kultura
der Umbruch|převrat, zlom|n|Kultura
die Wende|obrat; zlom (pád režimu v NDR 1989)|n|Kultura
der Ablauf|průběh|n|Organizace
die Bestandsaufnahme|inventura, zhodnocení stavu|n|Organizace
die Durchführung|provedení|n|Organizace
der Eckpunkt|klíčový bod|n|Organizace
der Entwurf|návrh, koncept|n|Organizace
die Etappe|etapa|n|Organizace
die Federführung|vedení (projektu)|n|Organizace
die Fristverlängerung|prodloužení lhůty|n|Organizace
der Leitfaden|příručka, vodítko|n|Organizace
der Meilenstein|milník|n|Organizace
der Rahmen|rámec|n|Organizace
der Spielraum|prostor (pro manévrování)|n|Organizace
die Umsetzung|realizace|n|Organizace
die Vorgabe|zadání, požadavek|n|Organizace
der Zeitplan|harmonogram|n|Organizace
die Grundlage|základ|n|Argumentace
der Kerngedanke|hlavní myšlenka|n|Argumentace
der Trugschluss|mylný závěr|n|Argumentace
die Untermauerung|podložení|n|Argumentace
der Vorbehalt|výhrada|n|Argumentace
die Gegenüberstellung|srovnání, konfrontace|n|Argumentace
die Haltung|postoj|n|Argumentace
die Herangehensweise|přístup|n|Argumentace
die Sichtweise|pohled, hledisko|n|Argumentace
die Stichhaltigkeit|průkaznost|n|Argumentace
die Tragfähigkeit|únosnost, životaschopnost|n|Argumentace
die Voreingenommenheit|zaujatost|n|Argumentace
die Widersprüchlichkeit|rozpornost|n|Argumentace
die Zweideutigkeit|dvojznačnost|n|Argumentace
abwandeln|obměnit|v|Komunikace
anprangern|pranýřovat|v|Komunikace
beipflichten|souhlasit, přitakat|v|Komunikace
beschönigen|přikrášlovat|v|Komunikace
bekräftigen|potvrdit, zdůraznit|v|Komunikace
einräumen|připustit|v|Komunikace
entgegnen|odvětit|v|Komunikace
erläutern|vysvětlit, objasnit|v|Komunikace
ermahnen|napomenout|v|Komunikace
schildern|líčit, popsat|v|Komunikace
umschreiben|opsat, parafrázovat|v|Komunikace
unterstellen|podsouvat|v|Komunikace
veranschaulichen|znázornit|v|Komunikace
verharmlosen|zlehčovat|v|Komunikace
vorbringen|přednést (námitku)|v|Komunikace
zusichern|zaručit, přislíbit|v|Komunikace
anzweifeln|zpochybnit|v|Argumentace
entkräften|vyvrátit, oslabit|v|Argumentace
erörtern|projednat, rozebrat|v|Argumentace
gegenüberstellen|porovnat|v|Argumentace
hinterfragen|kriticky zkoumat|v|Argumentace
relativieren|relativizovat|v|Argumentace
untermauern|podložit|v|Argumentace
verallgemeinern|zobecňovat|v|Argumentace
abschätzen|odhadnout|v|Věda a analýza
ableiten|odvodit|v|Věda a analýza
auswerten|vyhodnotit|v|Věda a analýza
erfassen|zachytit, zaznamenat|v|Věda a analýza
ergründen|vyzkoumat|v|Věda a analýza
erheben|vybírat (data, poplatky); zvednout|v|Věda a analýza
quantifizieren|vyčíslit|v|Věda a analýza
verifizieren|ověřit|v|Věda a analýza
abwickeln|vyřídit, zpracovat|v|Organizace
anstreben|usilovat o|v|Organizace
ausarbeiten|vypracovat|v|Organizace
bündeln|spojit, soustředit|v|Organizace
einleiten|zahájit|v|Organizace
gliedern|členit|v|Organizace
priorisieren|stanovit priority|v|Organizace
veranlassen|zařídit, podnítit|v|Organizace
vorziehen|uspíšit; dát přednost|v|Organizace
zurückstellen|odložit|v|Organizace
beanstanden|reklamovat, vytknout|v|Ekonomika
erwirtschaften|vydělat (hospodařením)|v|Ekonomika
fusionieren|sloučit se|v|Ekonomika
sanieren|sanovat, zrenovovat|v|Ekonomika
abmahnen|písemně napomenout|v|Právo a úřady
anfechten|napadnout (rozhodnutí)|v|Právo a úřady
beglaubigen|ověřit (úředně)|v|Právo a úřady
erlassen|vydat (zákon); prominout|v|Právo a úřady
widerrufen|odvolat|v|Právo a úřady
anstiften|navést, podnítit|v|Společnost
ausgrenzen|vyčlenit, vyloučit|v|Společnost
benachteiligen|znevýhodnit|v|Společnost
eingliedern|začlenit|v|Společnost
mitgestalten|spoluutvářet|v|Společnost
spalten|rozdělit, rozštěpit|v|Společnost
sich auflehnen|vzepřít se|v|Společnost
sich bewähren|osvědčit se|v|Osobnost
sich zurückziehen|stáhnout se|v|Osobnost
sich überwinden|přemoci se|v|Osobnost
sich abfinden|smířit se|v|Pocity
sich empören|pohoršovat se|v|Pocity
sich sehnen|toužit|v|Pocity
bereuen|litovat|v|Pocity
kränken|urazit, ranit|v|Pocity
verdrängen|vytěsnit|v|Pocity
verkraften|vyrovnat se s, unést|v|Pocity
aufblühen|rozkvést|v|Pocity
ausfallen|vypadnout, odpadnout|v|Technika
beheben|odstranit (závadu)|v|Technika
steuern|řídit|v|Technika
vernetzen|propojit|v|Technika
abklingen|odeznít|v|Zdraví
anstecken|nakazit|v|Zdraví
lindern|zmírnit|v|Zdraví
erschöpfen|vyčerpat|v|Zdraví
abholzen|vykácet|v|Životní prostředí
ausstoßen|vypouštět|v|Životní prostředí
eindämmen|omezit, zadržet|v|Životní prostředí
schonen|šetřit|v|Životní prostředí
aufarbeiten|zpracovat, vyrovnat se|v|Kultura
inszenieren|inscenovat|v|Kultura
verkörpern|ztělesňovat|v|Kultura
würdigen|ocenit|v|Kultura
anregen|podnítit, inspirovat|v|Vzdělání
aneignen|osvojit si|v|Vzdělání
vertiefen|prohloubit|v|Vzdělání
nachholen|dohnat, doplnit|v|Vzdělání
ausharren|vydržet|v|Obecná slovesa
beherrschen|ovládat|v|Obecná slovesa
bewerkstelligen|zařídit, uskutečnit|v|Obecná slovesa
einbüßen|přijít o|v|Obecná slovesa
entbehren|postrádat|v|Obecná slovesa
heranziehen|přizvat, použít|v|Obecná slovesa
innehaben|zastávat (funkci)|v|Obecná slovesa
nachlassen|polevit, slábnout|v|Obecná slovesa
scheuen|štítit se, bát se|v|Obecná slovesa
überbrücken|překlenout|v|Obecná slovesa
unterlaufen|stát se (chyba); obejít|v|Obecná slovesa
verfehlen|minout|v|Obecná slovesa
vergewissern|ujistit se|v|Obecná slovesa
verkennen|podceňovat, nerozpoznat|v|Obecná slovesa
verschärfen|zostřit, zpřísnit|v|Obecná slovesa
verwerfen|zavrhnout|v|Obecná slovesa
zuspitzen|vyostřit|v|Obecná slovesa
zuvorkommen|předejít, předběhnout|v|Obecná slovesa
ausschöpfen|vyčerpat (možnosti)|v|Obecná slovesa
beibringen|naučit; doložit|v|Obecná slovesa
einhergehen|souviset, jít ruku v ruce|v|Obecná slovesa
erübrigen|ušetřit; (sich erübrigen) být zbytečný|v|Obecná slovesa
gewähren|poskytnout|v|Obecná slovesa
hervorrufen|vyvolat|v|Obecná slovesa
standhalten|odolat|v|Obecná slovesa
abwegig|scestný|a|Hodnocení
angebracht|vhodný, na místě|a|Hodnocení
ausgewogen|vyvážený|a|Hodnocení
bahnbrechend|průkopnický|a|Hodnocení
bedenklich|znepokojivý|a|Hodnocení
belanglos|bezvýznamný|a|Hodnocení
beachtlich|pozoruhodný|a|Hodnocení
dürftig|chabý, nuzný|a|Hodnocení
einschlägig|příslušný, odborný|a|Hodnocení
fundiert|podložený|a|Hodnocení
gravierend|závažný|a|Hodnocení
hinfällig|neplatný, zbytečný|a|Hodnocení
lückenhaft|neúplný|a|Hodnocení
maßgeblich|rozhodující|a|Hodnocení
naheliegend|nasnadě|a|Hodnocení
plausibel|přesvědčivý, věrohodný|a|Hodnocení
stichhaltig|průkazný|a|Hodnocení
tiefgreifend|hluboký, zásadní|a|Hodnocení
triftig|pádný|a|Hodnocení
unabdingbar|nezbytný|a|Hodnocení
unerlässlich|nezbytný|a|Hodnocení
unzulänglich|nedostačující|a|Hodnocení
vertretbar|obhajitelný|a|Hodnocení
vielversprechend|slibný|a|Hodnocení
weitreichend|dalekosáhlý|a|Hodnocení
zweckmäßig|účelný|a|Hodnocení
zweifelhaft|pochybný|a|Hodnocení
zutreffend|výstižný, správný|a|Hodnocení
aufgeschlossen|otevřený, vstřícný|a|Osobnost
beharrlich|vytrvalý|a|Osobnost
besonnen|rozvážný|a|Osobnost
einfühlsam|empatický|a|Osobnost
gelassen|klidný, vyrovnaný|a|Osobnost
gewandt|obratný|a|Osobnost
hartnäckig|houževnatý|a|Osobnost
redegewandt|výřečný|a|Osobnost
souverän|suverénní|a|Osobnost
taktvoll|taktní|a|Osobnost
unbeholfen|nešikovný|a|Osobnost
verbindlich|závazný; vstřícný|a|Osobnost
vorausschauend|prozíravý|a|Osobnost
weitsichtig|prozíravý; dalekozraký|a|Osobnost
zielstrebig|cílevědomý|a|Osobnost
zuvorkommend|ochotný, úslužný|a|Osobnost
bestürzt|zděšený|a|Pocity
empört|pobouřený|a|Pocity
gekränkt|uražený|a|Pocity
ratlos|bezradný|a|Pocity
verbittert|zahořklý|a|Pocity
verlegen|rozpačitý|a|Pocity
wehmütig|nostalgický|a|Pocity
zuversichtlich|optimistický|a|Pocity
angespannt|napjatý|a|Pocity
ehrenamtlich|dobrovolný, čestný|a|Práce
rechtskräftig|pravomocný|a|Právo a úřady
rechtswidrig|protiprávní|a|Právo a úřady
strafbar|trestný|a|Právo a úřady
unverbindlich|nezávazný|a|Právo a úřady
zulässig|přípustný|a|Právo a úřady
gemeinnützig|obecně prospěšný|a|Společnost
benachteiligt|znevýhodněný|a|Společnost
gleichberechtigt|rovnoprávný|a|Společnost
multikulturell|multikulturní|a|Společnost
klimaneutral|klimaticky neutrální|a|Životní prostředí
erneuerbar|obnovitelný|a|Životní prostředí
störanfällig|poruchový|a|Technika
benutzerfreundlich|uživatelsky přívětivý|a|Technika
zukunftsweisend|perspektivní|a|Technika
ansteckend|nakažlivý|a|Zdraví
chronisch|chronický|a|Zdraví
heilbar|vyléčitelný|a|Zdraví
zeitgenössisch|současný (umění)|a|Kultura
vielschichtig|mnohovrstevnatý|a|Kultura
anschaulich|názorný|a|Vzdělání
wissenschaftlich|vědecký|a|Vzdělání
lehrreich|poučný|a|Vzdělání
beiläufig|mimochodem; mimoděk|a|Spojovací výrazy
demnach|podle toho, tedy|a|Spojovací výrazy
diesbezüglich|v tomto ohledu|a|Spojovací výrazy
ebenso|stejně tak|a|Spojovací výrazy
fortan|od té doby, napříště|a|Spojovací výrazy
gleichwohl|nicméně|a|Spojovací výrazy
hierdurch|tímto, díky tomu|a|Spojovací výrazy
immerhin|alespoň, přece jen|a|Spojovací výrazy
insofern|potud, v tomto smyslu|a|Spojovací výrazy
mitunter|občas|a|Spojovací výrazy
nichtsdestotrotz|nicméně, přesto|a|Spojovací výrazy
schlichtweg|zkrátka, prostě|a|Spojovací výrazy
somit|tím pádem, tedy|a|Spojovací výrazy
umso|tím (více)|a|Spojovací výrazy
unterdessen|mezitím|a|Spojovací výrazy
vielmehr|spíše, naopak|a|Spojovací výrazy
zudem|navíc|a|Spojovací výrazy
zwangsläufig|nevyhnutelně|a|Spojovací výrazy
zweifellos|nepochybně|a|Spojovací výrazy
es sei denn|ledaže|a|Spojovací výrazy
geschweige denn|natož|a|Spojovací výrazy
anhand|na základě, pomocí (+ 2. pád)|a|Předložky
binnen|během, do (+ 3./2. pád)|a|Předložky
kraft|na základě (+ 2. pád)|a|Předložky
mangels|pro nedostatek (+ 2. pád)|a|Předložky
seitens|ze strany (+ 2. pád)|a|Předložky
ungeachtet|bez ohledu na (+ 2. pád)|a|Předložky
unweit|nedaleko (+ 2. pád)|a|Předložky
zwecks|za účelem (+ 2. pád)|a|Předložky
zufolge|podle (+ 3. pád, za podst. jm.)|a|Předložky
etwas in Kauf nehmen|smířit se s něčím (nevýhodou)|v|Ustálená spojení
zur Sprache bringen|nadhodit, zmínit|v|Ustálená spojení
in Frage stellen|zpochybnit|v|Ustálená spojení
zur Verfügung stellen|poskytnout|v|Ustálená spojení
in Betracht ziehen|vzít v úvahu|v|Ustálená spojení
Rücksicht nehmen|brát ohled|v|Ustálená spojení
zum Ausdruck bringen|vyjádřit|v|Ustálená spojení
Bescheid geben|dát vědět|v|Ustálená spojení
den Ausschlag geben|být rozhodující|v|Ustálená spojení
ins Gewicht fallen|mít váhu|v|Ustálená spojení
auf der Hand liegen|být nasnadě|v|Ustálená spojení
in Kraft treten|vstoupit v platnost|v|Ustálená spojení
zur Rechenschaft ziehen|pohnat k odpovědnosti|v|Ustálená spojení
Abstand nehmen|upustit od|v|Ustálená spojení
einen Beitrag leisten|přispět|v|Ustálená spojení
Maßnahmen ergreifen|přijmout opatření|v|Ustálená spojení
eine Rolle spielen|hrát roli|v|Ustálená spojení
Wert legen auf|klást důraz na|v|Ustálená spojení
im Vordergrund stehen|být v popředí|v|Ustálená spojení
unter Druck setzen|vyvíjet tlak|v|Ustálená spojení
die Weichen stellen|nastavit směr|v|Ustálená spojení
auf Augenhöhe|na stejné úrovni|a|Ustálená spojení
im Großen und Ganzen|celkově vzato|a|Ustálená spojení
nach wie vor|stále, nadále|a|Ustálená spojení
im Nachhinein|zpětně, dodatečně|a|Ustálená spojení
auf Anhieb|napoprvé, hned|a|Ustálená spojení
unter Umständen|za určitých okolností|a|Ustálená spojení
in erster Linie|především|a|Ustálená spojení
im Zuge|v rámci, v průběhu|a|Ustálená spojení
von Grund auf|od základu|a|Ustálená spojení
der Teufelskreis|bludný kruh|n|Ustálená spojení
die Zwickmühle|dilema, past|n|Ustálená spojení
der Knackpunkt|jádro problému|n|Ustálená spojení
der Stolperstein|kámen úrazu|n|Ustálená spojení
die Durststrecke|těžké období|n|Ustálená spojení
der Lichtblick|záblesk naděje|n|Ustálená spojení
der Wendepunkt|bod obratu|n|Ustálená spojení
die Kehrseite|odvrácená strana|n|Ustálená spojení
der Handlungsbedarf|potřeba jednat|n|Ustálená spojení
die Eigenverantwortung|vlastní odpovědnost|n|Společnost
die Zumutung|neúnosný požadavek, drzost|n|Komunikace
die Gegebenheit|daná skutečnost|n|Věda a analýza
die Begebenheit|událost, příhoda|n|Kultura
die Hinterlassenschaft|pozůstalost, odkaz|n|Kultura
der Werdegang|profesní dráha, vývoj|n|Práce
die Laufbahn|kariéra, dráha|n|Práce
die Anlaufstelle|kontaktní místo|n|Organizace
der Ansprechpartner|kontaktní osoba|n|Organizace
die Rücksprache|konzultace|n|Organizace
die Nachbesserung|dodatečná oprava|n|Organizace
die Rückerstattung|vrácení peněz|n|Ekonomika
die Anzahlung|záloha|n|Ekonomika
`
};

// Příkladové věty ke slovíčkům: zdroj je kurzy/priklady/de-*.txt, vkládá je tools/priklady.py.
// <PRIKLADY>
const VOCAB_EXAMPLES_RAW = `
er|Er wohnt in Prag.|Bydlí (on) v Praze.
sie|Sie arbeitet heute im Büro.|Pracuje (ona) dnes v kanceláři.
es|Es regnet schon wieder.|Zase prší.
ihr|Habt ihr heute Zeit?|Máte (vy) dnes čas?
mein / meine|Das ist meine Schwester.|To je moje sestra.
dein / deine|Wo ist dein Handy?|Kde je tvůj mobil?
sein / seine|Seine Frau kommt aus Wien.|Jeho žena je z Vídně.
ihr / ihre|Ihre Tochter ist fünf Jahre alt.|Její dcera má pět let.
unser / unsere|Unser Haus ist nicht groß.|Náš dům není velký.
euer / eure|Ist das euer Auto?|Je to vaše auto?
man|Hier darf man nicht rauchen.|Tady se nesmí kouřit.
wer|Wer ist das?|Kdo je to?
was|Was machst du am Wochenende?|Co děláš o víkendu?
wo|Wo wohnst du?|Kde bydlíš?
wohin|Wohin fährst du im Sommer?|Kam jedeš v létě?
woher|Woher kommen Sie?|Odkud jste?
wann|Wann beginnt der Kurs?|Kdy začíná kurz?
wie|Wie geht es dir?|Jak se máš?
warum|Warum lernst du Deutsch?|Proč se učíš německy?
wie viel|Wie viel kostet das?|Kolik to stojí?
welcher / welche|Welche Farbe magst du?|Kterou barvu máš rád?
ja|Ja, ich komme gern.|Ano, přijdu rád.
nein|Nein, danke, ich habe keinen Hunger.|Ne, děkuji, nemám hlad.
nicht|Ich trinke nicht gern Kaffee.|Nepiju rád kávu.
kein / keine|Ich habe keine Zeit.|Nemám čas.
bitte|Einen Kaffee, bitte.|Jednu kávu, prosím.
danke|Danke für deine Hilfe!|Děkuji za tvou pomoc!
hallo|Hallo, ich bin Anna.|Ahoj, já jsem Anna.
tschüss|Tschüss, bis morgen!|Ahoj, zítra se uvidíme!
auf Wiedersehen|Auf Wiedersehen, Frau Müller!|Na shledanou, paní Müllerová!
guten Morgen|Guten Morgen, wie hast du geschlafen?|Dobré ráno, jak ses vyspal?
guten Tag|Guten Tag, ich möchte ein Ticket.|Dobrý den, chtěl bych lístek.
guten Abend|Guten Abend, haben Sie einen Tisch frei?|Dobrý večer, máte volný stůl?
gute Nacht|Gute Nacht, schlaf gut!|Dobrou noc, dobře se vyspi!
Entschuldigung|Entschuldigung, wo ist der Bahnhof?|Promiňte, kde je nádraží?
und|Ich trinke Tee und esse ein Brötchen.|Piju čaj a jím housku.
oder|Möchtest du Kaffee oder Tee?|Chceš kávu, nebo čaj?
aber|Das Hotel ist schön, aber teuer.|Hotel je hezký, ale drahý.
denn|Ich bleibe zu Hause, denn ich bin krank.|Zůstanu doma, protože jsem nemocný.
auch|Ich komme auch mit.|Půjdu taky.
sehr|Das Essen ist sehr gut.|To jídlo je velmi dobré.
viel|Ich arbeite viel.|Hodně pracuji.
wenig|Ich habe heute wenig Zeit.|Dnes mám málo času.
mehr|Ich brauche mehr Geld.|Potřebuju víc peněz.
nur|Ich habe nur zehn Euro.|Mám jen deset eur.
gern|Ich spiele gern Fußball.|Rád hraji fotbal.
immer|Er kommt immer zu spät.|Vždycky přijde pozdě.
oft|Wir gehen oft ins Kino.|Často chodíme do kina.
manchmal|Manchmal koche ich am Abend.|Někdy večer vařím.
nie|Ich trinke nie Bier.|Nikdy nepiju pivo.
jetzt|Ich habe jetzt keine Zeit.|Teď nemám čas.
gleich|Ich komme gleich!|Hned přijdu!
bald|Der Bus kommt bald.|Autobus brzy přijede.
schon|Bist du schon fertig?|Už jsi hotový?
noch|Ich bin noch im Büro.|Jsem ještě v kanceláři.
gestern|Gestern war ich im Kino.|Včera jsem byl v kině.
später|Ich rufe dich später an.|Zavolám ti později.
früh|Ich stehe immer früh auf.|Vstávám vždycky brzy.
spät|Es ist schon spät.|Už je pozdě.
abends|Abends lese ich ein Buch.|Večer si čtu knihu.
mittags|Mittags esse ich in der Kantine.|V poledne jím v jídelně.
hier|Hier ist mein Zimmer.|Tady je můj pokoj.
dort|Dort ist die Haltestelle.|Tam je zastávka.
da|Ist Peter da?|Je tu Petr?
links|Die Bank ist links.|Banka je vlevo.
rechts|Gehen Sie dann rechts.|Pak jděte doprava.
geradeaus|Gehen Sie immer geradeaus.|Jděte pořád rovně.
oben|Das Bad ist oben.|Koupelna je nahoře.
unten|Die Küche ist unten.|Kuchyně je dole.
in|Ich wohne in Berlin.|Bydlím v Berlíně.
an|Das Bild hängt an der Wand.|Obraz visí na zdi.
auf|Das Buch liegt auf dem Tisch.|Kniha leží na stole.
aus|Ich komme aus Tschechien.|Jsem z Česka.
bei|Ich wohne bei meinen Eltern.|Bydlím u rodičů.
mit|Ich fahre mit dem Bus.|Jedu autobusem.
nach|Nach der Arbeit gehe ich einkaufen.|Po práci jdu nakupovat.
von|Das ist ein Geschenk von meiner Oma.|To je dárek od mé babičky.
zu|Ich gehe zum Arzt.|Jdu k lékaři.
für|Das Geschenk ist für dich.|Ten dárek je pro tebe.
ohne|Ich trinke Kaffee ohne Zucker.|Piju kávu bez cukru.
um|Der Film beginnt um acht Uhr.|Film začíná v osm hodin.
vor|Ich warte vor dem Kino.|Čekám před kinem.
nach Hause|Ich gehe jetzt nach Hause.|Teď jdu domů.
zu Hause|Am Sonntag bin ich zu Hause.|V neděli jsem doma.
eins|Ich habe nur eins.|Mám jen jedno.
zwei|Ich habe zwei Kinder.|Mám dvě děti.
drei|Wir bleiben drei Tage in Wien.|Zůstaneme tři dny ve Vídni.
vier|Unsere Familie hat vier Personen.|Naše rodina má čtyři členy.
fünf|Der Bus kommt in fünf Minuten.|Autobus přijede za pět minut.
sechs|Ich stehe um sechs Uhr auf.|Vstávám v šest hodin.
sieben|Die Woche hat sieben Tage.|Týden má sedm dní.
acht|Ich arbeite acht Stunden am Tag.|Pracuji osm hodin denně.
neun|Der Kurs beginnt um neun Uhr.|Kurz začíná v devět hodin.
zehn|Das kostet zehn Euro.|To stojí deset eur.
elf|Mein Sohn ist elf Jahre alt.|Mému synovi je jedenáct let.
zwölf|Das Jahr hat zwölf Monate.|Rok má dvanáct měsíců.
zwanzig|Ich bin zwanzig Jahre alt.|Je mi dvacet let.
hundert|Das Zimmer kostet hundert Euro.|Pokoj stojí sto eur.
tausend|Das Auto kostet tausend Euro.|Auto stojí tisíc eur.
der Tag|Ich lerne jeden Tag Deutsch.|Každý den se učím německy.
die Woche|Nächste Woche habe ich Urlaub.|Příští týden mám dovolenou.
der Monat|Ich bleibe einen Monat in Deutschland.|Zůstanu měsíc v Německu.
das Jahr|Ich lerne seit einem Jahr Deutsch.|Učím se německy už rok.
die Stunde|Der Kurs dauert eine Stunde.|Kurz trvá hodinu.
die Minute|Warte bitte eine Minute!|Počkej prosím minutu!
die Uhr|Wie viel Uhr ist es?|Kolik je hodin?
die Zeit|Hast du heute Zeit?|Máš dnes čas?
der Morgen|Am Morgen trinke ich Kaffee.|Ráno piju kávu.
der Vormittag|Am Vormittag arbeite ich.|Dopoledne pracuji.
der Mittag|Am Mittag esse ich eine Suppe.|V poledne jím polévku.
der Nachmittag|Am Nachmittag gehe ich in den Park.|Odpoledne jdu do parku.
der Abend|Am Abend sehe ich fern.|Večer se dívám na televizi.
die Nacht|In der Nacht schlafe ich.|V noci spím.
das Wochenende|Am Wochenende fahre ich zu meinen Eltern.|O víkendu jedu k rodičům.
der Montag|Am Montag arbeite ich im Büro.|V pondělí pracuji v kanceláři.
der Dienstag|Am Dienstag habe ich Deutschkurs.|V úterý mám kurz němčiny.
der Mittwoch|Am Mittwoch gehe ich schwimmen.|Ve středu chodím plavat.
der Donnerstag|Am Donnerstag kommt meine Oma.|Ve čtvrtek přijede babička.
der Freitag|Am Freitag gehen wir ins Kino.|V pátek jdeme do kina.
der Samstag|Am Samstag kaufe ich ein.|V sobotu nakupuji.
der Sonntag|Am Sonntag schlafe ich lange.|V neděli spím dlouho.
der Januar|Im Januar ist es sehr kalt.|V lednu je velká zima.
der Sommer|Im Sommer fahren wir ans Meer.|V létě jezdíme k moři.
der Winter|Im Winter fahre ich Ski.|V zimě lyžuji.
der Frühling|Im Frühling blühen die Blumen.|Na jaře kvetou květiny.
der Herbst|Im Herbst regnet es oft.|Na podzim často prší.
der Geburtstag|Heute ist mein Geburtstag.|Dnes mám narozeniny.
das Kind|Das Kind spielt im Garten.|Dítě si hraje na zahradě.
die Kinder|Die Kinder gehen in die Schule.|Děti chodí do školy.
die Eltern|Meine Eltern wohnen in Brünn.|Moji rodiče bydlí v Brně.
die Mutter|Meine Mutter kocht sehr gut.|Moje máma vaří moc dobře.
der Vater|Mein Vater arbeitet in einer Bank.|Můj táta pracuje v bance.
der Sohn|Mein Sohn spielt gern Fußball.|Můj syn rád hraje fotbal.
die Tochter|Meine Tochter lernt Englisch.|Moje dcera se učí anglicky.
die Familie|Meine Familie ist sehr groß.|Moje rodina je velmi velká.
die Oma|Am Sonntag besuchen wir die Oma.|V neděli navštívíme babičku.
der Opa|Mein Opa liest jeden Tag die Zeitung.|Můj děda každý den čte noviny.
der Freund|Mein Freund heißt Tomáš.|Můj kamarád se jmenuje Tomáš.
die Freundin|Ich gehe mit meiner Freundin ins Café.|Jdu s kamarádkou do kavárny.
der Mensch|Er ist ein netter Mensch.|Je to milý člověk.
die Leute|Viele Leute warten an der Haltestelle.|Na zastávce čeká hodně lidí.
der Herr|Herr Novák ist mein Lehrer.|Pan Novák je můj učitel.
das Baby|Das Baby schläft.|Miminko spí.
der Junge|Der Junge ist zehn Jahre alt.|Chlapci je deset let.
das Mädchen|Das Mädchen singt ein Lied.|Ta dívka zpívá písničku.
der Name|Wie ist Ihr Name?|Jak se jmenujete?
der Vorname|Mein Vorname ist Jana.|Moje křestní jméno je Jana.
die Adresse|Wie ist deine Adresse?|Jaká je tvoje adresa?
die Telefonnummer|Kannst du mir deine Telefonnummer geben?|Můžeš mi dát své telefonní číslo?
das Alter|Bitte schreiben Sie Ihr Alter hier.|Napište sem prosím svůj věk.
das Land|Ich wohne auf dem Land.|Bydlím na venkově.
die Sprache|Deutsch ist eine schöne Sprache.|Němčina je hezký jazyk.
Deutsch|Ich spreche ein bisschen Deutsch.|Mluvím trochu německy.
Tschechisch|Meine Muttersprache ist Tschechisch.|Mým rodným jazykem je čeština.
Englisch|Sprichst du Englisch?|Mluvíš anglicky?
das Zimmer|Mein Zimmer ist klein, aber gemütlich.|Můj pokoj je malý, ale útulný.
die Küche|Die Küche ist sehr modern.|Kuchyně je velmi moderní.
das Bad|Das Bad ist neben dem Schlafzimmer.|Koupelna je vedle ložnice.
das Schlafzimmer|Im Schlafzimmer steht ein großes Bett.|V ložnici je velká postel.
der Tisch|Das Essen steht auf dem Tisch.|Jídlo je na stole.
der Stuhl|Der Stuhl ist bequem.|Ta židle je pohodlná.
das Bett|Ich gehe um zehn Uhr ins Bett.|Chodím spát v deset hodin.
das Sofa|Wir sitzen auf dem Sofa.|Sedíme na pohovce.
der Schrank|Die Kleidung ist im Schrank.|Oblečení je ve skříni.
die Tür|Mach bitte die Tür zu.|Zavři prosím dveře.
das Fenster|Kannst du das Fenster öffnen?|Můžeš otevřít okno?
die Lampe|Die Lampe ist kaputt.|Lampa je rozbitá.
der Schlüssel|Ich finde meinen Schlüssel nicht.|Nemůžu najít klíč.
der Garten|Wir haben einen kleinen Garten.|Máme malou zahradu.
der Balkon|Ich trinke Kaffee auf dem Balkon.|Piju kávu na balkoně.
die Straße|Ich wohne in der Hauptstraße.|Bydlím v Hlavní ulici.
der Platz|Ist dieser Platz frei?|Je toto místo volné?
das Dorf|Meine Oma wohnt in einem Dorf.|Moje babička bydlí na vesnici.
die Schule|Die Schule beginnt um acht Uhr.|Škola začíná v osm hodin.
der Supermarkt|Ich kaufe im Supermarkt ein.|Nakupuji v supermarketu.
das Geschäft|Das Geschäft ist am Sonntag geschlossen.|Obchod je v neděli zavřený.
der Laden|Der Laden an der Ecke ist sehr klein.|Krámek na rohu je velmi malý.
die Bäckerei|In der Bäckerei kaufe ich Brötchen.|V pekárně kupuji housky.
die Bank|Ich muss zur Bank gehen.|Musím jít do banky.
die Post|Die Post ist neben dem Bahnhof.|Pošta je vedle nádraží.
die Apotheke|Ich hole Tabletten in der Apotheke.|Vyzvednu si tablety v lékárně.
das Krankenhaus|Das Krankenhaus ist nicht weit.|Nemocnice není daleko.
der Arzt|Ich habe heute einen Termin beim Arzt.|Dnes mám schůzku u lékaře.
das Restaurant|Wir essen heute im Restaurant.|Dnes jíme v restauraci.
das Café|Treffen wir uns im Café?|Sejdeme se v kavárně?
das Hotel|Das Hotel ist im Zentrum.|Hotel je v centru.
der Park|Ich laufe jeden Morgen im Park.|Každé ráno běhám v parku.
das Kino|Gehen wir heute ins Kino?|Půjdeme dnes do kina?
der Bahnhof|Der Zug fährt vom Bahnhof ab.|Vlak odjíždí z nádraží.
der Bus|Der Bus kommt um sieben Uhr.|Autobus přijede v sedm hodin.
die Bahn|Ich fahre mit der Bahn zur Arbeit.|Jezdím do práce vlakem.
die U-Bahn|Die U-Bahn ist sehr schnell.|Metro je velmi rychlé.
die Straßenbahn|Die Straßenbahn hält vor dem Haus.|Tramvaj staví před domem.
das Auto|Mein Auto ist rot.|Moje auto je červené.
das Fahrrad|Ich fahre mit dem Fahrrad zur Schule.|Jezdím do školy na kole.
das Taxi|Wir nehmen ein Taxi zum Flughafen.|Vezmeme si taxi na letiště.
die Haltestelle|Wo ist die nächste Haltestelle?|Kde je nejbližší zastávka?
das Ticket|Ich brauche ein Ticket nach Berlin.|Potřebuji lístek do Berlína.
die Milch|Ich trinke Kaffee mit Milch.|Piju kávu s mlékem.
der Saft|Ein Glas Saft, bitte.|Sklenici džusu, prosím.
das Bier|Er trinkt ein Bier.|Pije (on) pivo.
der Wein|Möchtest du ein Glas Wein?|Dáš si sklenku vína?
das Essen|Das Essen ist fertig.|Jídlo je hotové.
das Frühstück|Zum Frühstück esse ich Müsli.|K snídani jím müsli.
das Mittagessen|Was gibt es zum Mittagessen?|Co je k obědu?
das Abendessen|Das Abendessen ist um sieben Uhr.|Večeře je v sedm hodin.
der Apfel|Ich esse jeden Tag einen Apfel.|Každý den sním jedno jablko.
die Banane|Die Banane ist gelb.|Banán je žlutý.
das Obst|Obst ist gesund.|Ovoce je zdravé.
das Gemüse|Ich kaufe frisches Gemüse.|Kupuji čerstvou zeleninu.
die Kartoffel|Wir essen Fleisch mit Kartoffeln.|Jíme maso s bramborami.
die Tomate|Die Tomaten sind rot.|Rajčata jsou červená.
der Salat|Ich esse einen Salat.|Jím salát.
das Fleisch|Er isst kein Fleisch.|Nejí (on) maso.
der Fisch|Heute gibt es Fisch.|Dnes je ryba.
das Ei|Zum Frühstück esse ich ein Ei.|K snídani jím vejce.
der Käse|Ich esse gern Käse.|Rád jím sýr.
die Butter|Ich brauche Brot und Butter.|Potřebuji chleba a máslo.
die Wurst|Die Kinder essen gern Wurst.|Děti rády jedí klobásu.
der Reis|Wir kochen heute Reis.|Dnes vaříme rýži.
die Nudeln|Ich koche Nudeln mit Tomatensoße.|Vařím těstoviny s rajčatovou omáčkou.
die Suppe|Die Suppe ist sehr heiß.|Polévka je velmi horká.
der Kuchen|Meine Oma backt einen Kuchen.|Moje babička peče koláč.
die Schokolade|Kinder lieben Schokolade.|Děti milují čokoládu.
das Brötchen|Ich kaufe zwei Brötchen.|Kupuji dvě housky.
der Zucker|Ich trinke Tee ohne Zucker.|Piju čaj bez cukru.
das Salz|Die Suppe braucht noch Salz.|Polévka potřebuje ještě sůl.
die Pizza|Wir bestellen eine Pizza.|Objednáme si pizzu.
das Glas|Ein Glas Wasser, bitte.|Sklenici vody, prosím.
die Tasse|Ich trinke eine Tasse Tee.|Piju šálek čaje.
die Flasche|Die Flasche ist leer.|Láhev je prázdná.
der Teller|Der Teller steht auf dem Tisch.|Talíř je na stole.
die Arbeit|Die Arbeit macht mir Spaß.|Práce mě baví.
der Beruf|Was sind Sie von Beruf?|Jaké máte povolání?
das Büro|Ich arbeite in einem Büro.|Pracuji v kanceláři.
die Firma|Die Firma ist in Prag.|Firma je v Praze.
der Kollege|Mein Kollege hilft mir.|Můj kolega mi pomáhá.
die Kollegin|Meine Kollegin ist heute krank.|Moje kolegyně je dnes nemocná.
der Chef|Der Chef ist heute nicht da.|Šéf tu dnes není.
der Lehrer|Der Lehrer erklärt die Grammatik.|Učitel vysvětluje gramatiku.
die Lehrerin|Unsere Lehrerin ist sehr nett.|Naše učitelka je velmi milá.
der Student|Der Student wohnt in Leipzig.|Ten student bydlí v Lipsku.
die Studentin|Sie ist Studentin in Wien.|Je (ona) studentka ve Vídni.
der Schüler|Der Schüler macht seine Hausaufgaben.|Žák dělá domácí úkoly.
der Kurs|Der Kurs ist am Dienstag.|Kurz je v úterý.
die Klasse|In meiner Klasse sind zwanzig Schüler.|V mé třídě je dvacet žáků.
das Buch|Ich lese ein spannendes Buch.|Čtu napínavou knihu.
das Heft|Schreib das Wort ins Heft.|Napiš to slovo do sešitu.
der Kuli|Kannst du mir deinen Kuli geben?|Můžeš mi dát svou propisku?
das Papier|Ich brauche ein Blatt Papier.|Potřebuji list papíru.
das Wort|Ich verstehe dieses Wort nicht.|Nerozumím tomuto slovu.
der Satz|Lies bitte den Satz noch einmal.|Přečti prosím tu větu ještě jednou.
die Frage|Ich habe eine Frage.|Mám otázku.
die Antwort|Die Antwort ist richtig.|Ta odpověď je správná.
die Hausaufgabe|Ich mache meine Hausaufgabe am Abend.|Domácí úkol dělám večer.
das Geld|Ich habe kein Geld dabei.|Nemám u sebe peníze.
der Euro|Das Brötchen kostet einen Euro.|Houska stojí jedno euro.
der Preis|Der Preis ist gut.|Ta cena je dobrá.
die Kasse|Bitte bezahlen Sie an der Kasse.|Zaplaťte prosím u pokladny.
die Tasche|Meine Tasche ist sehr schwer.|Moje taška je velmi těžká.
die Kleidung|Ich kaufe neue Kleidung.|Kupuji si nové oblečení.
die Hose|Die Hose ist zu lang.|Ty kalhoty jsou moc dlouhé.
das Hemd|Er trägt ein weißes Hemd.|Má na sobě bílou košili.
das T-Shirt|Im Sommer trage ich ein T-Shirt.|V létě nosím tričko.
das Kleid|Das Kleid ist sehr schön.|Ty šaty jsou moc hezké.
die Jacke|Nimm eine Jacke mit, es ist kalt.|Vezmi si bundu, je zima.
der Mantel|Im Winter trage ich einen Mantel.|V zimě nosím kabát.
der Schuh|Ich finde meinen Schuh nicht.|Nemůžu najít svou botu.
die Schuhe|Die Schuhe sind neu.|Ty boty jsou nové.
der Rock|Sie trägt einen blauen Rock.|Má na sobě modrou sukni.
die Mütze|Das Kind trägt eine Mütze.|Dítě má na sobě čepici.
das Handy|Mein Handy ist kaputt.|Můj mobil je rozbitý.
der Computer|Ich arbeite am Computer.|Pracuji na počítači.
das Telefon|Das Telefon klingelt.|Zvoní telefon.
die E-Mail|Ich schreibe eine E-Mail an meinen Chef.|Píšu e-mail šéfovi.
das Internet|Ich suche die Adresse im Internet.|Hledám tu adresu na internetu.
der Fernseher|Der Fernseher ist im Wohnzimmer.|Televize je v obýváku.
das Foto|Das Foto ist sehr schön.|Ta fotka je moc hezká.
der Brief|Ich schreibe einen Brief an meine Oma.|Píšu dopis babičce.
die Nachricht|Ich habe eine Nachricht von dir bekommen.|Dostal jsem od tebe zprávu.
die Zeitung|Mein Vater liest die Zeitung.|Můj táta čte noviny.
der Körper|Sport ist gut für den Körper.|Sport je dobrý pro tělo.
der Kopf|Mein Kopf tut weh.|Bolí mě hlava.
das Auge|Sie hat blaue Augen.|Má modré oči.
das Ohr|Mein Ohr tut weh.|Bolí mě ucho.
die Nase|Das Baby hat eine kleine Nase.|Miminko má malý nos.
der Mund|Mach bitte den Mund auf.|Otevři prosím pusu.
der Zahn|Mein Zahn tut weh.|Bolí mě zub.
die Hand|Gib mir die Hand.|Podej mi ruku.
der Arm|Er hat den Arm gebrochen.|Zlomil si ruku.
das Bein|Mein Bein tut weh.|Bolí mě noha.
der Fuß|Ich gehe zu Fuß zur Arbeit.|Chodím do práce pěšky.
der Bauch|Ich habe Bauchschmerzen.|Bolí mě břicho.
der Rücken|Mein Rücken tut weh.|Bolí mě záda.
das Haar|Da ist ein Haar in der Suppe.|V polévce je vlas.
die Haare|Sie hat lange Haare.|Má dlouhé vlasy.
das Fieber|Das Kind hat Fieber.|Dítě má horečku.
die Tablette|Nimm eine Tablette nach dem Essen.|Vezmi si tabletu po jídle.
das Wetter|Wie ist das Wetter heute?|Jaké je dnes počasí?
die Sonne|Heute scheint die Sonne.|Dnes svítí slunce.
der Regen|Bei Regen bleibe ich zu Hause.|Když prší, zůstávám doma.
der Schnee|Im Winter liegt viel Schnee.|V zimě je hodně sněhu.
der Wind|Der Wind ist heute sehr stark.|Vítr je dnes velmi silný.
der Himmel|Der Himmel ist blau.|Nebe je modré.
der Baum|Im Garten steht ein großer Baum.|Na zahradě stojí velký strom.
die Blume|Ich schenke meiner Mutter eine Blume.|Dám mámě květinu.
der Hund|Unser Hund heißt Max.|Náš pes se jmenuje Max.
die Katze|Die Katze schläft auf dem Sofa.|Kočka spí na pohovce.
das Tier|Welches Tier magst du?|Jaké zvíře máš rád?
der Vogel|Der Vogel singt im Baum.|Pták zpívá na stromě.
das Pferd|Das Pferd ist sehr groß.|Ten kůň je velmi velký.
die Farbe|Rot ist meine Lieblingsfarbe.|Červená je moje oblíbená barva.
rot|Das Auto ist rot.|To auto je červené.
blau|Ich trage eine blaue Hose.|Mám na sobě modré kalhoty.
grün|Das Gras ist grün.|Tráva je zelená.
gelb|Die Zitrone ist gelb.|Citron je žlutý.
schwarz|Ich trinke den Kaffee schwarz.|Piju kávu černou.
weiß|Der Schnee ist weiß.|Sníh je bílý.
grau|Der Himmel ist heute grau.|Nebe je dnes šedé.
braun|Der Hund hat braune Augen.|Ten pes má hnědé oči.
alt|Mein Opa ist achtzig Jahre alt.|Mému dědovi je osmdesát let.
jung|Meine Lehrerin ist noch sehr jung.|Moje učitelka je ještě velmi mladá.
schön|Prag ist eine schöne Stadt.|Praha je krásné město.
hässlich|Das Haus ist alt und hässlich.|Ten dům je starý a ošklivý.
lang|Der Film ist sehr lang.|Ten film je velmi dlouhý.
kurz|Die Pause ist nur kurz.|Přestávka je jen krátká.
billig|Das T-Shirt ist sehr billig.|To tričko je velmi levné.
teuer|Das Hotel ist zu teuer.|Ten hotel je moc drahý.
schlecht|Das Wetter ist heute schlecht.|Počasí je dnes špatné.
richtig|Deine Antwort ist richtig.|Tvoje odpověď je správná.
falsch|Das ist leider falsch.|To je bohužel špatně.
heiß|Im Sommer ist es sehr heiß.|V létě je velké horko.
leicht|Die Aufgabe ist leicht.|Ten úkol je snadný.
schwer|Der Koffer ist sehr schwer.|Ten kufr je velmi těžký.
langsam|Sprechen Sie bitte langsam.|Mluvte prosím pomalu.
laut|Die Musik ist zu laut.|Ta hudba je moc hlasitá.
leise|Sprich bitte leise, das Baby schläft.|Mluv prosím potichu, miminko spí.
müde|Ich bin heute sehr müde.|Dnes jsem velmi unavený.
krank|Ich bin krank und bleibe im Bett.|Jsem nemocný a zůstávám v posteli.
gesund|Obst und Gemüse sind gesund.|Ovoce a zelenina jsou zdravé.
glücklich|Wir sind sehr glücklich.|Jsme velmi šťastní.
traurig|Warum bist du so traurig?|Proč jsi tak smutný?
lecker|Der Kuchen ist sehr lecker.|Ten koláč je moc dobrý.
süß|Die Schokolade ist sehr süß.|Ta čokoláda je velmi sladká.
voll|Der Bus ist heute sehr voll.|Autobus je dnes velmi plný.
leer|Der Kühlschrank ist leer.|Lednička je prázdná.
offen|Die Apotheke ist bis acht Uhr offen.|Lékárna má otevřeno do osmi.
geschlossen|Das Museum ist am Montag geschlossen.|Muzeum je v pondělí zavřené.
frei|Ist der Platz hier frei?|Je tu volno?
nett|Deine Schwester ist sehr nett.|Tvoje sestra je velmi milá.
freundlich|Die Verkäuferin ist sehr freundlich.|Prodavačka je velmi přátelská.
toll|Das Konzert war toll!|Koncert byl skvělý!
wichtig|Die Prüfung ist sehr wichtig.|Ta zkouška je velmi důležitá.
fertig|Ich bin mit der Arbeit fertig.|S prací jsem hotový.
nah|Der Supermarkt ist ganz nah.|Supermarket je úplně blízko.
weit|Ist es weit bis zum Bahnhof?|Je to daleko na nádraží?
sein|Ich bin müde.|Jsem unavený.
werden|Ich möchte Arzt werden.|Chci se stát lékařem.
machen|Was machst du heute?|Co dnes děláš?
gehen|Ich gehe jetzt nach Hause.|Teď jdu domů.
kommen|Kommst du heute Abend?|Přijdeš dnes večer?
fahren|Wir fahren morgen nach Wien.|Zítra jedeme do Vídně.
laufen|Ich laufe jeden Morgen im Park.|Každé ráno běhám v parku.
fliegen|Im Sommer fliegen wir nach Spanien.|V létě letíme do Španělska.
essen|Was isst du gern?|Co rád jíš?
kochen|Heute koche ich Suppe.|Dnes vařím polévku.
bestellen|Ich möchte eine Pizza bestellen.|Chtěl bych si objednat pizzu.
bezahlen|Kann ich mit Karte bezahlen?|Můžu zaplatit kartou?
kosten|Was kostet das Ticket?|Kolik stojí ta jízdenka?
nehmen|Ich nehme den Bus.|Pojedu autobusem.
geben|Gib mir bitte das Salz.|Podej mi prosím sůl.
bringen|Bringen Sie mir bitte die Rechnung.|Doneste mi prosím účet.
brauchen|Ich brauche Hilfe.|Potřebuji pomoc.
finden|Ich finde meine Brille nicht.|Nemůžu najít brýle.
sehen|Siehst du das Haus dort?|Vidíš tamten dům?
hören|Ich höre gern Musik.|Rád poslouchám hudbu.
lesen|Am Abend lese ich ein Buch.|Večer čtu knihu.
schreiben|Ich schreibe eine Nachricht.|Píšu zprávu.
fragen|Darf ich etwas fragen?|Můžu se na něco zeptat?
antworten|Bitte antworten Sie auf Deutsch.|Odpovězte prosím německy.
sagen|Was sagst du?|Co říkáš?
heißen|Ich heiße Petra.|Jmenuji se Petra.
verstehen|Ich verstehe dich nicht.|Nerozumím ti.
wissen|Ich weiß es nicht.|Nevím.
kennen|Kennst du meinen Bruder?|Znáš mého bratra?
glauben|Ich glaube, er kommt heute nicht.|Myslím, že dnes nepřijde.
denken|Ich denke oft an dich.|Často na tebe myslím.
möchten|Ich möchte einen Kaffee.|Dal bych si kávu.
mögen|Ich mag Katzen.|Mám rád kočky.
können|Kannst du schwimmen?|Umíš plavat?
müssen|Ich muss heute arbeiten.|Dnes musím pracovat.
wollen|Wir wollen ins Kino gehen.|Chceme jít do kina.
dürfen|Darf ich hier sitzen?|Smím si sem sednout?
sollen|Du sollst mehr Wasser trinken.|Máš pít víc vody.
spielen|Die Kinder spielen im Park.|Děti si hrají v parku.
schlafen|Das Baby schläft schon.|Miminko už spí.
aufstehen|Ich stehe um sechs Uhr auf.|Vstávám v šest hodin.
duschen|Ich dusche jeden Morgen.|Každé ráno se sprchuji.
helfen|Kannst du mir helfen?|Můžeš mi pomoct?
öffnen|Der Laden öffnet um neun Uhr.|Obchod otevírá v devět hodin.
schließen|Bitte schließen Sie die Tür.|Zavřete prosím dveře.
warten|Ich warte auf den Bus.|Čekám na autobus.
bleiben|Ich bleibe heute zu Hause.|Dnes zůstanu doma.
liegen|Das Handy liegt auf dem Tisch.|Mobil leží na stole.
stehen|Die Vase steht auf dem Tisch.|Váza stojí na stole.
sitzen|Wir sitzen im Garten.|Sedíme na zahradě.
leben|Meine Schwester lebt in Deutschland.|Moje sestra žije v Německu.
lieben|Ich liebe dich.|Miluji tě.
besuchen|Am Sonntag besuche ich meine Eltern.|V neděli navštívím rodiče.
zeigen|Kannst du mir den Weg zeigen?|Můžeš mi ukázat cestu?
anrufen|Ich rufe dich morgen an.|Zítra ti zavolám.
studieren|Mein Bruder studiert Medizin.|Můj bratr studuje medicínu.
üben|Ich übe jeden Tag Deutsch.|Každý den procvičuji němčinu.
wiederholen|Können Sie das bitte wiederholen?|Můžete to prosím zopakovat?
beginnen|Der Unterricht beginnt um acht Uhr.|Vyučování začíná v osm hodin.
anfangen|Wann fängt der Film an?|Kdy začíná film?
enden|Der Kurs endet im Juni.|Kurz končí v červnu.
reisen|Ich reise gern.|Rád cestuji.
tanzen|Tanzt du gern?|Tancuješ rád?
singen|Meine Tochter singt im Chor.|Moje dcera zpívá ve sboru.
schwimmen|Im Sommer schwimmen wir im See.|V létě plaveme v jezeře.
malen|Das Kind malt ein Bild.|Dítě maluje obrázek.
fotografieren|Im Urlaub fotografiere ich viel.|Na dovolené hodně fotím.
einkaufen|Am Samstag kaufe ich ein.|V sobotu nakupuji.
verkaufen|Wir verkaufen unser Auto.|Prodáváme naše auto.
mieten|Wir mieten eine Wohnung in Berlin.|Pronajímáme si byt v Berlíně.
putzen|Am Samstag putze ich die Wohnung.|V sobotu uklízím byt.
waschen|Ich wasche mir die Hände.|Myju si ruce.
tragen|Sie trägt heute ein rotes Kleid.|Má dnes na sobě červené šaty.
anziehen|Zieh dir eine Jacke an!|Obleč si bundu!
mitkommen|Kommst du mit ins Kino?|Půjdeš s námi do kina?
fernsehen|Am Abend sehe ich fern.|Večer se dívám na televizi.
treffen|Ich treffe meine Freunde im Café.|Potkávám se s přáteli v kavárně.
suchen|Ich suche eine Wohnung.|Hledám byt.
zahlen|Ich möchte bitte zahlen.|Chtěl bych zaplatit.
holen|Ich hole schnell Brot.|Skočím rychle pro chleba.
legen|Leg das Buch auf den Tisch.|Polož tu knihu na stůl.
stellen|Ich stelle die Flasche in den Kühlschrank.|Dám láhev do ledničky.
setzen|Setzen Sie sich bitte.|Posaďte se prosím.
fallen|Pass auf, du fällst!|Pozor, spadneš!
gewinnen|Unsere Mannschaft gewinnt das Spiel.|Náš tým vyhrává zápas.
verlieren|Ich habe meinen Schlüssel verloren.|Ztratil jsem klíč.
vergessen|Ich habe deinen Namen vergessen.|Zapomněl jsem tvoje jméno.
erklären|Kannst du mir das erklären?|Můžeš mi to vysvětlit?
erzählen|Erzähl mir von deinem Urlaub!|Vyprávěj mi o své dovolené!
die Musik|Ich höre gern laute Musik.|Rád poslouchám hlasitou hudbu.
der Film|Der Film war sehr gut.|Ten film byl moc dobrý.
das Spiel|Das Spiel beginnt um acht Uhr.|Zápas začíná v osm hodin.
der Sport|Ich mache jeden Tag Sport.|Každý den sportuji.
der Fußball|Am Samstag spielen wir Fußball.|V sobotu hrajeme fotbal.
das Hobby|Mein Hobby ist Lesen.|Můj koníček je čtení.
der Urlaub|Im August habe ich Urlaub.|V srpnu mám dovolenou.
die Reise|Die Reise nach Rom war wunderbar.|Cesta do Říma byla nádherná.
der Koffer|Mein Koffer ist schon fertig.|Kufr mám už sbalený.
der Pass|Vergiss deinen Pass nicht!|Nezapomeň pas!
das Meer|Wir fahren im Sommer ans Meer.|V létě jedeme k moři.
der See|Der See ist sehr tief.|To jezero je velmi hluboké.
der Berg|Wir wandern auf den Berg.|Jdeme na tu horu.
der Fluss|Durch Prag fließt ein Fluss.|Prahou protéká řeka.
der Weg|Ich kenne den Weg nicht.|Neznám cestu.
die Ecke|Die Bäckerei ist an der Ecke.|Pekárna je na rohu.
die Mitte|Der Tisch steht in der Mitte.|Stůl stojí uprostřed.
der Termin|Ich habe morgen einen Termin.|Zítra mám schůzku.
das Ende|Am Ende des Films war ich traurig.|Na konci filmu jsem byl smutný.
der Anfang|Am Anfang ist alles schwer.|Na začátku je všechno těžké.
die Hilfe|Vielen Dank für die Hilfe!|Moc děkuji za pomoc!
das Problem|Kein Problem!|Žádný problém!
die Idee|Das ist eine gute Idee.|To je dobrý nápad.
das Ding|Was ist das für ein Ding?|Co je to za věc?
die Sache|Das ist eine wichtige Sache.|To je důležitá věc.
die Zahl|Sieben ist meine Glückszahl.|Sedm je moje šťastné číslo.
die Nummer|Welche Nummer hat dein Zimmer?|Jaké číslo má tvůj pokoj?
die Person|Der Tisch ist für vier Personen.|Ten stůl je pro čtyři osoby.
der Nachbar|Unser Nachbar ist sehr freundlich.|Náš soused je velmi přátelský.
die Nachbarin|Meine Nachbarin hat eine Katze.|Moje sousedka má kočku.
der Gast|Heute Abend haben wir Gäste.|Dnes večer máme hosty.
der Kellner|Der Kellner bringt die Speisekarte.|Číšník nese jídelní lístek.
die Rechnung|Die Rechnung, bitte!|Účet, prosím!
die Karte|Kann ich mit Karte zahlen?|Můžu platit kartou?
die Speisekarte|Kann ich bitte die Speisekarte haben?|Můžu prosím jídelní lístek?
der Hunger|Ich habe großen Hunger.|Mám velký hlad.
der Durst|Hast du Durst?|Máš žízeň?
das Wasser|Ich trinke viel Wasser.|Piju hodně vody.
die Orange|Die Orange ist sehr süß.|Ten pomeranč je velmi sladký.
die Zitrone|Ich trinke Tee mit Zitrone.|Piju čaj s citronem.
der Joghurt|Zum Frühstück esse ich einen Joghurt.|K snídani jím jogurt.
das Eis|Im Sommer essen wir gern Eis.|V létě rádi jíme zmrzlinu.
das Hähnchen|Heute gibt es Hähnchen mit Reis.|Dnes je kuře s rýží.
die Zwiebel|Ich schneide eine Zwiebel.|Krájím cibuli.
das Öl|Ich brauche Öl für den Salat.|Potřebuji olej do salátu.
der Pfeffer|Bitte noch etwas Pfeffer.|Ještě trochu pepře, prosím.
das Messer|Das Messer ist sehr scharf.|Ten nůž je velmi ostrý.
die Gabel|Ich brauche eine Gabel.|Potřebuji vidličku.
der Löffel|Die Suppe isst man mit dem Löffel.|Polévka se jí lžící.
das Flugzeug|Das Flugzeug landet um zehn Uhr.|Letadlo přistává v deset hodin.
der Fahrplan|Laut Fahrplan fährt der Zug um acht.|Podle jízdního řádu jede vlak v osm.
das Gleis|Der Zug nach Wien fährt von Gleis drei.|Vlak do Vídně jede ze třetí koleje.
die Abfahrt|Die Abfahrt ist um 7:15 Uhr.|Odjezd je v 7:15.
die Ankunft|Die Ankunft in Berlin ist am Abend.|Příjezd do Berlína je večer.
die Verspätung|Der Zug hat zwanzig Minuten Verspätung.|Vlak má dvacet minut zpoždění.
das Gepäck|Wo kann ich mein Gepäck lassen?|Kde můžu nechat svá zavazadla?
die Grenze|Wir fahren über die Grenze nach Österreich.|Jedeme přes hranice do Rakouska.
das Ausland|Mein Bruder arbeitet im Ausland.|Můj bratr pracuje v zahraničí.
der Ausflug|Am Samstag machen wir einen Ausflug in die Berge.|V sobotu jedeme na výlet do hor.
die Unterkunft|Wir suchen eine günstige Unterkunft.|Hledáme levné ubytování.
die Rezeption|Den Schlüssel bekommen Sie an der Rezeption.|Klíč dostanete na recepci.
die Übernachtung|Eine Übernachtung kostet achtzig Euro.|Jedna noc stojí osmdesát eur.
der Stadtplan|Hast du einen Stadtplan von Dresden?|Máš mapu Drážďan?
die Sehenswürdigkeit|Die Karlsbrücke ist eine bekannte Sehenswürdigkeit.|Karlův most je známá pamětihodnost.
die Kirche|Die alte Kirche steht in der Mitte des Dorfes.|Starý kostel stojí uprostřed vesnice.
das Rathaus|Das Rathaus ist am Marktplatz.|Radnice je na náměstí.
die Brücke|Wir gehen über die Brücke.|Jdeme přes most.
der Markt|Am Samstag kaufe ich Gemüse auf dem Markt.|V sobotu kupuji zeleninu na trhu.
das Zentrum|Das Hotel liegt direkt im Zentrum.|Hotel leží přímo v centru.
die Polizei|Ruf sofort die Polizei!|Okamžitě zavolej policii!
das Theater|Heute Abend gehen wir ins Theater.|Dnes večer jdeme do divadla.
das Konzert|Das Konzert beginnt um acht Uhr.|Koncert začíná v osm hodin.
die Ausstellung|Die Ausstellung ist bis Sonntag geöffnet.|Výstava je otevřená do neděle.
die Bibliothek|Ich leihe Bücher in der Bibliothek aus.|Půjčuji si knihy v knihovně.
das Schwimmbad|Im Sommer gehen wir oft ins Schwimmbad.|V létě často chodíme na koupaliště.
der Verein|Mein Sohn spielt in einem Fußballverein.|Můj syn hraje ve fotbalovém klubu.
die Party|Kommst du am Freitag zu meiner Party?|Přijdeš v pátek na můj večírek?
das Fest|Im Sommer gibt es im Dorf ein großes Fest.|V létě je ve vesnici velká slavnost.
das Geschenk|Danke für das schöne Geschenk!|Děkuji za krásný dárek!
die Einladung|Vielen Dank für die Einladung!|Moc děkuji za pozvání!
die Freizeit|In meiner Freizeit lese ich gern.|Ve volném čase rád čtu.
der Spaziergang|Nach dem Essen machen wir einen Spaziergang.|Po jídle se jdeme projít.
die Gitarre|Mein Bruder spielt sehr gut Gitarre.|Můj bratr hraje velmi dobře na kytaru.
das Klavier|Meine Tochter lernt Klavier.|Moje dcera se učí hrát na klavír.
das Lied|Das Lied höre ich jeden Tag.|Tu písničku poslouchám každý den.
das Bild|Das Bild hängt im Wohnzimmer.|Obraz visí v obýváku.
die Geschichte|Die Oma erzählt eine lustige Geschichte.|Babička vypráví veselý příběh.
der Roman|Ich lese gerade einen spannenden Roman.|Zrovna čtu napínavý román.
die Zeitschrift|Im Wartezimmer liegen viele Zeitschriften.|V čekárně leží hodně časopisů.
das Programm|Was gibt es heute im Programm?|Co je dnes v programu?
die Sendung|Die Sendung beginnt um 20 Uhr.|Pořad začíná ve 20 hodin.
die Werbung|Im Fernsehen gibt es zu viel Werbung.|V televizi je moc reklamy.
das Gespräch|Das Gespräch mit dem Chef war gut.|Rozhovor se šéfem byl dobrý.
die Meinung|Was ist deine Meinung?|Jaký je tvůj názor?
der Vorschlag|Ich habe einen Vorschlag.|Mám návrh.
die Information|Weitere Informationen finden Sie im Internet.|Další informace najdete na internetu.
die Bitte|Ich habe eine Bitte an dich.|Mám k tobě prosbu.
der Dank|Vielen Dank für deine Hilfe!|Moc díky za tvou pomoc!
der Gruß|Viele Grüße aus Prag!|Mnoho pozdravů z Prahy!
die Entschuldigung|Ich möchte mich für die Verspätung entschuldigen.|Chtěl bych se omluvit za zpoždění.
der Ausweis|Bitte zeigen Sie Ihren Ausweis.|Ukažte prosím svůj průkaz.
das Formular|Füllen Sie bitte dieses Formular aus.|Vyplňte prosím tento formulář.
die Unterschrift|Hier fehlt noch Ihre Unterschrift.|Tady ještě chybí váš podpis.
das Amt|Ich muss morgen aufs Amt.|Zítra musím na úřad.
die Praxis|Die Praxis ist am Mittwoch geschlossen.|Ordinace je ve středu zavřená.
die Krankheit|Die Krankheit dauert meistens eine Woche.|Ta nemoc trvá většinou týden.
die Erkältung|Ich habe eine starke Erkältung.|Mám silné nachlazení.
der Husten|Gegen den Husten trinke ich Tee mit Honig.|Proti kašli piju čaj s medem.
die Schmerzen|Ich habe starke Schmerzen im Knie.|Mám silné bolesti v koleni.
das Medikament|Nehmen Sie das Medikament dreimal am Tag.|Berte ten lék třikrát denně.
das Rezept|Der Arzt gibt mir ein Rezept.|Lékař mi dává recept.
der Unfall|Auf der Autobahn gab es einen Unfall.|Na dálnici se stala nehoda.
die Gesundheit|Gesundheit ist das Wichtigste.|Zdraví je to nejdůležitější.
der Zahnarzt|Ich habe morgen einen Termin beim Zahnarzt.|Zítra mám objednávku u zubaře.
die Versicherung|Die Versicherung bezahlt die Reparatur.|Pojišťovna zaplatí opravu.
der Arbeitsplatz|Mein Arbeitsplatz ist sehr modern.|Moje pracoviště je velmi moderní.
die Stelle|Ich suche eine neue Stelle.|Hledám nové místo.
der Lohn|Der Lohn kommt am Ende des Monats.|Mzda přichází na konci měsíce.
das Gehalt|Mit dem neuen Gehalt bin ich zufrieden.|S novým platem jsem spokojený.
die Bewerbung|Ich schreibe eine Bewerbung.|Píšu žádost o místo.
das Praktikum|Im Sommer mache ich ein Praktikum in Wien.|V létě budu na stáži ve Vídni.
der Feierabend|Um fünf Uhr habe ich Feierabend.|V pět hodin mi končí pracovní doba.
die Pause|Wir machen eine kurze Pause.|Uděláme si krátkou přestávku.
die Besprechung|Die Besprechung dauert eine Stunde.|Porada trvá hodinu.
der Kunde|Der Kunde möchte mit dem Chef sprechen.|Zákazník chce mluvit se šéfem.
die Kundin|Die Kundin bezahlt mit Karte.|Zákaznice platí kartou.
der Mitarbeiter|Die Firma hat fünfzig Mitarbeiter.|Firma má padesát zaměstnanců.
die Aufgabe|Das ist eine schwierige Aufgabe.|To je těžký úkol.
der Plan|Was ist dein Plan für das Wochenende?|Jaký máš plán na víkend?
das Ziel|Mein Ziel ist es, gut Deutsch zu sprechen.|Mým cílem je mluvit dobře německy.
der Erfolg|Viel Erfolg bei der Prüfung!|Hodně úspěchů u zkoušky!
die Prüfung|Morgen habe ich eine Prüfung.|Zítra mám zkoušku.
die Note|Ich habe eine gute Note bekommen.|Dostal jsem dobrou známku.
das Zeugnis|Im Juni bekommen die Kinder ihr Zeugnis.|V červnu dostanou děti vysvědčení.
die Universität|Meine Schwester studiert an der Universität.|Moje sestra studuje na univerzitě.
das Studium|Das Studium dauert fünf Jahre.|Studium trvá pět let.
das Fach|Mathe ist mein Lieblingsfach.|Matematika je můj oblíbený předmět.
der Fehler|Im Text sind drei Fehler.|V textu jsou tři chyby.
die Übung|Diese Übung ist ganz einfach.|Tohle cvičení je úplně jednoduché.
das Beispiel|Können Sie ein Beispiel geben?|Můžete uvést příklad?
die Regel|Diese Regel ist wichtig.|Tohle pravidlo je důležité.
die Erklärung|Danke für die gute Erklärung.|Děkuji za dobré vysvětlení.
das Wörterbuch|Ich suche das Wort im Wörterbuch.|Hledám to slovo ve slovníku.
die Seite|Öffnet das Buch auf Seite zehn.|Otevřete knihu na straně deset.
der Text|Lies bitte den Text laut.|Přečti prosím text nahlas.
die Mietwohnung|Wir wohnen in einer Mietwohnung.|Bydlíme v nájemním bytě.
die Miete|Die Miete ist sehr hoch.|Nájem je velmi vysoký.
der Vermieter|Der Vermieter repariert die Heizung.|Pronajímatel opravuje topení.
der Stock|Wir wohnen im dritten Stock.|Bydlíme ve třetím patře.
der Aufzug|Der Aufzug ist leider kaputt.|Výtah je bohužel rozbitý.
die Treppe|Ich nehme die Treppe.|Půjdu po schodech.
der Keller|Die Fahrräder stehen im Keller.|Kola stojí ve sklepě.
die Heizung|Die Heizung funktioniert nicht.|Topení nefunguje.
die Möbel|Wir kaufen neue Möbel.|Kupujeme nový nábytek.
der Kühlschrank|Die Milch steht im Kühlschrank.|Mléko je v lednici.
die Waschmaschine|Die Waschmaschine ist im Bad.|Pračka je v koupelně.
der Herd|Der Topf steht auf dem Herd.|Hrnec stojí na sporáku.
der Teppich|Im Wohnzimmer liegt ein großer Teppich.|V obýváku leží velký koberec.
das Regal|Die Bücher stehen im Regal.|Knihy stojí v knihovně.
der Spiegel|Im Bad hängt ein großer Spiegel.|V koupelně visí velké zrcadlo.
die Wand|An der Wand hängt ein Bild.|Na stěně visí obraz.
der Boden|Die Katze schläft auf dem Boden.|Kočka spí na podlaze.
die Decke|Mir ist kalt, gib mir bitte die Decke.|Je mi zima, podej mi prosím deku.
der Müll|Kannst du bitte den Müll rausbringen?|Můžeš prosím vynést odpadky?
der Umzug|Der Umzug ist am Samstag.|Stěhování je v sobotu.
die Umgebung|Die Umgebung von Prag ist sehr schön.|Okolí Prahy je moc hezké.
der Stadtteil|In welchem Stadtteil wohnst du?|Ve které čtvrti bydlíš?
die Größe|Haben Sie die Schuhe auch in Größe 40?|Máte ty boty i ve velikosti 40?
das Angebot|Das Angebot gilt nur heute.|Nabídka platí jen dnes.
der Rabatt|Studenten bekommen zehn Prozent Rabatt.|Studenti dostanou desetiprocentní slevu.
die Quittung|Kann ich bitte eine Quittung haben?|Můžu prosím dostat účtenku?
das Kaufhaus|Im Kaufhaus gibt es alles.|V obchodním domě je všechno.
die Kreditkarte|Kann ich mit Kreditkarte bezahlen?|Můžu zaplatit kreditní kartou?
das Konto|Ich habe ein Konto bei dieser Bank.|Mám účet u této banky.
der Automat|Die Tickets kauft man am Automaten.|Jízdenky se kupují v automatu.
das Stück|Ich nehme ein Stück Kuchen.|Dám si kousek koláče.
das Kilo|Ein Kilo Äpfel kostet zwei Euro.|Kilo jablek stojí dvě eura.
der Liter|Ich kaufe einen Liter Milch.|Kupuji litr mléka.
die Packung|Eine Packung Kaffee, bitte.|Jedno balení kávy, prosím.
die Dose|Im Schrank steht eine Dose Tomaten.|Ve skříni je plechovka rajčat.
der Ring|Sie trägt einen goldenen Ring.|Nosí zlatý prsten.
die Brille|Ohne Brille kann ich nicht lesen.|Bez brýlí nemůžu číst.
der Pullover|Zieh einen warmen Pullover an!|Obleč si teplý svetr!
der Anzug|Zur Hochzeit trägt er einen Anzug.|Na svatbu si vezme oblek.
der Hut|Mein Opa trägt immer einen Hut.|Můj děda vždycky nosí klobouk.
der Schal|Im Winter trage ich einen Schal.|V zimě nosím šálu.
der Handschuh|Ich habe einen Handschuh verloren.|Ztratil jsem jednu rukavici.
die Socke|Wo ist meine zweite Socke?|Kde je moje druhá ponožka?
der Regenschirm|Vergiss den Regenschirm nicht!|Nezapomeň deštník!
die Temperatur|Die Temperatur liegt heute bei 25 Grad.|Teplota je dnes kolem 25 stupňů.
das Gewitter|Am Abend gibt es ein Gewitter.|Večer bude bouřka.
die Wolke|Am Himmel ist keine Wolke.|Na nebi není ani mráček.
der Nebel|Am Morgen ist oft Nebel.|Ráno bývá často mlha.
der Wald|Am Sonntag gehen wir im Wald spazieren.|V neděli se jdeme projít do lesa.
die Wiese|Die Kinder spielen auf der Wiese.|Děti si hrají na louce.
das Feld|Auf dem Feld wächst Weizen.|Na poli roste pšenice.
die Natur|Ich bin gern in der Natur.|Rád jsem v přírodě.
die Umwelt|Wir müssen die Umwelt schützen.|Musíme chránit životní prostředí.
die Luft|In den Bergen ist die Luft sehr frisch.|Na horách je vzduch velmi čerstvý.
die Erde|Die Erde ist rund.|Země je kulatá.
der Stern|Heute Nacht sieht man viele Sterne.|Dnes v noci je vidět hodně hvězd.
der Mond|Der Mond ist heute sehr hell.|Měsíc dnes velmi jasně svítí.
die Insel|Im Sommer fahren wir auf eine Insel.|V létě jedeme na ostrov.
der Strand|Wir liegen den ganzen Tag am Strand.|Celý den ležíme na pláži.
das Ufer|Wir sitzen am Ufer des Flusses.|Sedíme na břehu řeky.
die Kuh|Die Kuh gibt Milch.|Kráva dává mléko.
das Schwein|Auf dem Bauernhof gibt es viele Schweine.|Na statku je hodně prasat.
die Maus|Die Katze fängt eine Maus.|Kočka chytá myš.
der Ehemann|Ihr Ehemann arbeitet als Koch.|Její manžel pracuje jako kuchař.
die Ehefrau|Seine Ehefrau kommt aus Polen.|Jeho manželka je z Polska.
die Großeltern|Meine Großeltern wohnen auf dem Land.|Moji prarodiče bydlí na venkově.
die Großmutter|Meine Großmutter backt jeden Sonntag.|Moje babička peče každou neděli.
der Großvater|Mein Großvater war Lehrer.|Můj dědeček byl učitel.
der Onkel|Mein Onkel wohnt in Hamburg.|Můj strýc bydlí v Hamburku.
die Tante|Meine Tante hat drei Kinder.|Moje teta má tři děti.
der Cousin|Mein Cousin ist so alt wie ich.|Můj bratranec je stejně starý jako já.
die Cousine|Meine Cousine heiratet im Mai.|Moje sestřenice se v květnu vdává.
die Geschwister|Hast du Geschwister?|Máš sourozence?
der Enkel|Die Oma spielt mit ihrem Enkel.|Babička si hraje s vnukem.
die Hochzeit|Die Hochzeit war wunderschön.|Svatba byla nádherná.
die Liebe|Liebe ist das Wichtigste im Leben.|Láska je v životě to nejdůležitější.
das Paar|Sie sind seit zehn Jahren ein Paar.|Jsou spolu už deset let.
der Partner|Mein Partner kocht sehr gut.|Můj partner vaří moc dobře.
die Partnerin|Er wohnt mit seiner Partnerin in Linz.|Bydlí se svou partnerkou v Linci.
der Bekannte|Ein Bekannter hat mir geholfen.|Pomohl mi jeden známý.
die Gruppe|Wir lernen in einer kleinen Gruppe.|Učíme se v malé skupině.
die Gefühle|Er spricht nicht gern über seine Gefühle.|Nerad mluví o svých pocitech.
die Angst|Ich habe Angst vor Hunden.|Bojím se psů.
die Freude|Die Kinder springen vor Freude.|Děti skáčou radostí.
der Spaß|Deutsch lernen macht mir Spaß.|Učit se němčinu mě baví.
das Glück|Viel Glück!|Hodně štěstí!
die Lust|Hast du Lust auf ein Eis?|Máš chuť na zmrzlinu?
der Ärger|Ich habe Ärger mit meinem Chef.|Mám potíže se šéfem.
ankommen|Wann kommt der Zug in Berlin an?|Kdy přijede vlak do Berlína?
abfahren|Der Bus fährt in fünf Minuten ab.|Autobus odjíždí za pět minut.
umsteigen|In München müssen wir umsteigen.|V Mnichově musíme přestoupit.
einsteigen|Bitte schnell einsteigen!|Rychle nastupte, prosím!
aussteigen|Wir steigen an der nächsten Haltestelle aus.|Vystupujeme na příští zastávce.
buchen|Wir haben eine Reise nach Italien gebucht.|Zarezervovali jsme si zájezd do Itálie.
reservieren|Ich möchte einen Tisch für zwei Personen reservieren.|Chtěl bych si rezervovat stůl pro dva.
packen|Ich muss noch meinen Koffer packen.|Ještě si musím zabalit kufr.
übernachten|Wir übernachten in einem kleinen Hotel.|Přespíme v malém hotelu.
wandern|Im Urlaub wandern wir in den Alpen.|Na dovolené chodíme na túry v Alpách.
Rad fahren|Am Wochenende fahre ich gern Rad.|O víkendu rád jezdím na kole.
joggen|Ich jogge jeden Morgen im Park.|Každé ráno běhám v parku.
feiern|Wir feiern heute meinen Geburtstag.|Dnes slavíme moje narozeniny.
einladen|Ich lade dich zum Essen ein.|Zvu tě na jídlo.
schenken|Was schenkst du deiner Mutter?|Co dáš mámě?
gratulieren|Ich gratuliere dir zum Geburtstag!|Blahopřeji ti k narozeninám!
sich freuen|Ich freue mich auf den Urlaub.|Těším se na dovolenou.
sich treffen|Wir treffen uns um sechs vor dem Kino.|Sejdeme se v šest před kinem.
heiraten|Sie heiraten im Sommer.|V létě se berou.
kennenlernen|Ich möchte deine Familie kennenlernen.|Chtěl bych poznat tvou rodinu.
lachen|Wir haben den ganzen Abend gelacht.|Celý večer jsme se smáli.
weinen|Warum weinst du?|Proč pláčeš?
hoffen|Ich hoffe, du kommst bald wieder.|Doufám, že brzy zase přijedeš.
meinen|Was meinst du dazu?|Co si o tom myslíš?
vergleichen|Vergleichen Sie die Preise!|Porovnejte ceny!
wählen|Welches Kleid wählst du?|Které šaty si vybereš?
entscheiden|Ich kann mich nicht entscheiden.|Nemůžu se rozhodnout.
planen|Wir planen eine Reise nach Spanien.|Plánujeme cestu do Španělska.
versuchen|Ich versuche es noch einmal.|Zkusím to ještě jednou.
erinnern|Erinnere mich bitte an den Termin.|Připomeň mi prosím tu schůzku.
sich erinnern|Ich erinnere mich gut an diesen Tag.|Ten den si dobře pamatuji.
vorstellen|Darf ich dir meinen Freund vorstellen?|Můžu ti představit svého kamaráda?
sich vorstellen|Darf ich mich vorstellen? Ich heiße Karel.|Smím se představit? Jmenuji se Karel.
besprechen|Das besprechen wir morgen.|To probereme zítra.
diskutieren|Wir diskutieren über das neue Projekt.|Diskutujeme o novém projektu.
empfehlen|Was können Sie mir empfehlen?|Co mi můžete doporučit?
berichten|Die Zeitung berichtet über den Unfall.|Noviny informují o nehodě.
beschreiben|Beschreib mir bitte den Weg.|Popiš mi prosím cestu.
buchstabieren|Können Sie Ihren Namen buchstabieren?|Můžete mi hláskovat své jméno?
telefonieren|Er telefoniert gerade mit seiner Mutter.|Zrovna telefonuje s mámou.
schicken|Ich schicke dir die Fotos per E-Mail.|Pošlu ti fotky e-mailem.
senden|Bitte senden Sie uns Ihre Unterlagen.|Pošlete nám prosím své podklady.
bekommen|Ich habe einen Brief bekommen.|Dostal jsem dopis.
benutzen|Darf ich dein Handy benutzen?|Můžu použít tvůj mobil?
brennen|Im Wohnzimmer brennt noch Licht.|V obýváku se ještě svítí.
drucken|Kannst du das Ticket drucken?|Můžeš vytisknout tu vstupenku?
herunterladen|Du kannst die App kostenlos herunterladen.|Aplikaci si můžeš stáhnout zdarma.
speichern|Vergiss nicht, die Datei zu speichern!|Nezapomeň soubor uložit!
ausmachen|Mach bitte das Licht aus.|Zhasni prosím světlo.
anmachen|Kannst du den Fernseher anmachen?|Můžeš zapnout televizi?
funktionieren|Mein Computer funktioniert nicht.|Můj počítač nefunguje.
kaputt|Die Waschmaschine ist kaputt.|Pračka je rozbitá.
reparieren|Kannst du mein Fahrrad reparieren?|Můžeš mi opravit kolo?
ändern|Ich möchte meine Adresse ändern.|Chtěl bych změnit svou adresu.
aufräumen|Räum bitte dein Zimmer auf!|Ukliď si prosím pokoj!
umziehen|Wir ziehen nächsten Monat nach Brünn um.|Příští měsíc se stěhujeme do Brna.
einziehen|Die neuen Nachbarn ziehen morgen ein.|Noví sousedé se zítra nastěhují.
ausziehen|Zieh die Schuhe aus, bitte.|Zuj si prosím boty.
sich umziehen|Ich ziehe mich schnell um.|Rychle se převleču.
passen|Die Hose passt mir nicht.|Ty kalhoty mi nesedí.
anprobieren|Kann ich das Kleid anprobieren?|Můžu si ty šaty vyzkoušet?
gefallen|Die Stadt gefällt mir sehr.|To město se mi moc líbí.
gehören|Wem gehört dieser Schlüssel?|Komu patří tenhle klíč?
schmecken|Das Essen schmeckt sehr gut.|To jídlo moc chutná.
probieren|Probier mal diesen Käse!|Ochutnej tenhle sýr!
backen|Am Wochenende backe ich einen Kuchen.|O víkendu upeču koláč.
braten|Ich brate die Kartoffeln in der Pfanne.|Smažím brambory na pánvi.
schneiden|Schneid bitte das Brot.|Nakrájej prosím chleba.
frühstücken|Am Sonntag frühstücken wir zusammen.|V neděli snídáme spolu.
abholen|Ich hole dich um acht Uhr vom Bahnhof ab.|V osm tě vyzvednu na nádraží.
mitbringen|Soll ich etwas zu trinken mitbringen?|Mám přinést něco k pití?
zurückkommen|Wann kommst du aus dem Urlaub zurück?|Kdy se vrátíš z dovolené?
zurückgeben|Ich gebe dir das Buch morgen zurück.|Zítra ti tu knihu vrátím.
ausgeben|Ich gebe zu viel Geld für Kleidung aus.|Utrácím moc peněz za oblečení.
sparen|Wir sparen für ein neues Auto.|Šetříme na nové auto.
leihen|Kannst du mir dein Fahrrad leihen?|Můžeš mi půjčit své kolo?
tauschen|Wollen wir die Plätze tauschen?|Vyměníme si místa?
bestehen|Ich habe die Prüfung bestanden!|Udělal jsem zkoušku!
unterrichten|Sie unterrichtet Deutsch an einer Schule.|Učí němčinu na škole.
korrigieren|Die Lehrerin korrigiert die Hausaufgaben.|Učitelka opravuje domácí úkoly.
übersetzen|Kannst du mir diesen Satz übersetzen?|Můžeš mi přeložit tuhle větu?
ausfüllen|Bitte füllen Sie das Formular aus.|Vyplňte prosím formulář.
unterschreiben|Bitte unterschreiben Sie hier.|Podepište se prosím tady.
anmelden|Ich möchte mich für den Kurs anmelden.|Chtěl bych se přihlásit do kurzu.
abmelden|Vergiss nicht, dich abzumelden.|Nezapomeň se odhlásit.
verdienen|Wie viel verdienst du im Monat?|Kolik vyděláváš za měsíc?
sich bewerben|Ich bewerbe mich bei einer großen Firma.|Ucházím se o místo ve velké firmě.
kündigen|Er hat seine Stelle gekündigt.|Dal výpověď z práce.
erledigen|Ich muss heute noch viel erledigen.|Dnes musím ještě hodně věcí vyřídit.
organisieren|Wer organisiert die Party?|Kdo organizuje večírek?
kontrollieren|Der Schaffner kontrolliert die Fahrkarten.|Průvodčí kontroluje jízdenky.
schaffen|Das schaffst du!|To zvládneš!
weh tun|Mein Kopf tut weh.|Bolí mě hlava.
sich fühlen|Wie fühlst du dich heute?|Jak se dnes cítíš?
husten|Das Kind hustet die ganze Nacht.|Dítě kašle celou noc.
sich ausruhen|Nach der Arbeit ruhe ich mich aus.|Po práci si odpočinu.
regnen|Morgen soll es regnen.|Zítra má pršet.
schneien|Im Dezember hat es viel geschneit.|V prosinci hodně sněžilo.
scheinen|Heute scheint die Sonne.|Dnes svítí slunce.
blühen|Im Frühling blühen die Bäume.|Na jaře kvetou stromy.
klettern|Die Kinder klettern auf den Baum.|Děti lezou na strom.
segeln|Im Urlaub segeln wir auf dem See.|Na dovolené plachtíme na jezeře.
beliebt|Fußball ist in Deutschland sehr beliebt.|Fotbal je v Německu velmi oblíbený.
berühmt|Die Stadt ist für ihr Bier berühmt.|To město je slavné svým pivem.
interessant|Der Film war sehr interessant.|Ten film byl velmi zajímavý.
langweilig|Die Party war langweilig.|Ten večírek byl nudný.
lustig|Mein Onkel ist sehr lustig.|Můj strýc je velmi vtipný.
ernst|Das ist ein ernstes Problem.|To je vážný problém.
ruhig|Wir wohnen in einer ruhigen Straße.|Bydlíme v klidné ulici.
nervös|Vor der Prüfung bin ich immer nervös.|Před zkouškou jsem vždycky nervózní.
zufrieden|Bist du mit dem Hotel zufrieden?|Jsi s hotelem spokojený?
fleißig|Meine Schwester ist sehr fleißig.|Moje sestra je velmi pilná.
faul|Am Sonntag bin ich gern faul.|V neděli rád lenoším.
höflich|Der Kellner ist sehr höflich.|Ten číšník je velmi zdvořilý.
pünktlich|Der Zug ist heute pünktlich.|Vlak je dnes načas.
sauber|Das Zimmer ist sauber.|Pokoj je čistý.
schmutzig|Deine Schuhe sind schmutzig.|Máš špinavé boty.
hell|Die Wohnung ist hell und groß.|Byt je světlý a velký.
dunkel|Im Winter wird es früh dunkel.|V zimě se brzy stmívá.
breit|Die Straße ist sehr breit.|Ta ulice je velmi široká.
schmal|Der Weg ist schmal.|Ta cesta je úzká.
hoch|Der Berg ist sehr hoch.|Ta hora je velmi vysoká.
tief|Der See ist hier sehr tief.|Jezero je tady velmi hluboké.
dick|Das Buch ist sehr dick.|Ta kniha je velmi tlustá.
dünn|Die Wand ist zu dünn.|Ta stěna je moc tenká.
stark|Der Kaffee ist sehr stark.|Ta káva je velmi silná.
schwach|Nach der Krankheit bin ich noch schwach.|Po nemoci jsem ještě slabý.
weich|Das Bett ist schön weich.|Ta postel je pěkně měkká.
hart|Das Brot ist schon hart.|Ten chleba je už tvrdý.
nass|Meine Jacke ist ganz nass.|Moje bunda je úplně mokrá.
trocken|Die Wäsche ist schon trocken.|Prádlo je už suché.
sicher|Bist du sicher?|Jsi si jistý?
gefährlich|Diese Straße ist gefährlich.|Tahle silnice je nebezpečná.
möglich|Ist das möglich?|Je to možné?
unmöglich|Das ist leider unmöglich.|To je bohužel nemožné.
einfach|Die Aufgabe ist ganz einfach.|Ten úkol je úplně jednoduchý.
schwierig|Deutsche Grammatik ist manchmal schwierig.|Německá gramatika je někdy obtížná.
praktisch|Die Tasche ist sehr praktisch.|Ta taška je velmi praktická.
modern|Die Küche ist ganz modern.|Kuchyně je úplně moderní.
bequem|Die Schuhe sind sehr bequem.|Ty boty jsou velmi pohodlné.
günstig|Das Hotel ist günstig.|Ten hotel je levný.
kostenlos|Der Eintritt ist kostenlos.|Vstup je zdarma.
pleite|Am Ende des Monats bin ich immer pleite.|Na konci měsíce jsem vždycky na mizině.
verheiratet|Sind Sie verheiratet?|Jste ženatý?
ledig|Mein Bruder ist noch ledig.|Můj bratr je ještě svobodný.
geschieden|Meine Eltern sind geschieden.|Moji rodiče jsou rozvedení.
allein|Ich wohne allein.|Bydlím sám.
zusammen|Wir lernen zusammen Deutsch.|Učíme se spolu německy.
wieder|Du bist schon wieder zu spät!|Zase jdeš pozdě!
genug|Ich habe genug Zeit.|Mám dost času.
ziemlich|Es ist heute ziemlich kalt.|Dnes je docela zima.
fast|Ich bin fast fertig.|Jsem skoro hotový.
etwa|Die Fahrt dauert etwa zwei Stunden.|Cesta trvá asi dvě hodiny.
genau|Das ist genau richtig.|To je přesně tak.
besonders|Das Essen war besonders gut.|To jídlo bylo obzvlášť dobré.
leider|Ich habe leider keine Zeit.|Bohužel nemám čas.
vielleicht|Vielleicht komme ich später.|Možná přijdu později.
natürlich|Natürlich helfe ich dir.|Samozřejmě ti pomůžu.
wirklich|Das ist wirklich schön.|To je opravdu hezké.
sofort|Komm sofort nach Hause!|Okamžitě pojď domů!
selten|Ich gehe selten ins Theater.|Do divadla chodím zřídka.
meistens|Meistens fahre ich mit dem Bus.|Většinou jezdím autobusem.
zuerst|Zuerst lese ich den Text.|Nejdřív si přečtu text.
dann|Dann gehen wir nach Hause.|Pak půjdeme domů.
danach|Danach trinken wir einen Kaffee.|Potom si dáme kávu.
zuletzt|Zuletzt war ich vor einem Jahr in Wien.|Naposledy jsem byl ve Vídni před rokem.
vorher|Ruf mich vorher an.|Předtím mi zavolej.
nachher|Wir sehen uns nachher.|Uvidíme se potom.
damals|Damals war ich noch ein Kind.|Tehdy jsem byl ještě dítě.
neulich|Neulich habe ich deinen Bruder getroffen.|Nedávno jsem potkal tvého bratra.
übermorgen|Übermorgen fahren wir in den Urlaub.|Pozítří jedeme na dovolenou.
vorgestern|Vorgestern war ich krank.|Předevčírem jsem byl nemocný.
irgendwo|Mein Schlüssel muss irgendwo hier sein.|Můj klíč tu někde musí být.
nirgends|Ich finde meine Brille nirgends.|Nikde nemůžu najít brýle.
draußen|Die Kinder spielen draußen.|Děti si hrají venku.
drinnen|Bei Regen bleiben wir drinnen.|Když prší, zůstáváme uvnitř.
vorne|Ich sitze gern vorne.|Rád sedím vpředu.
hinten|Im Bus sind hinten noch Plätze frei.|V autobuse jsou vzadu ještě volná místa.
neben|Die Apotheke ist neben der Bank.|Lékárna je vedle banky.
hinter|Der Garten ist hinter dem Haus.|Zahrada je za domem.
über|Über dem Sofa hängt ein Bild.|Nad pohovkou visí obraz.
unter|Die Katze schläft unter dem Tisch.|Kočka spí pod stolem.
zwischen|Das Café liegt zwischen der Post und dem Kino.|Kavárna je mezi poštou a kinem.
gegenüber|Die Bäckerei ist gegenüber vom Bahnhof.|Pekárna je naproti nádraží.
durch|Wir gehen durch den Park.|Jdeme přes park.
gegen|Ich habe nichts gegen deinen Plan.|Nemám nic proti tvému plánu.
bis|Ich arbeite bis fünf Uhr.|Pracuji do pěti hodin.
seit|Ich wohne seit zwei Jahren in Berlin.|Bydlím v Berlíně už dva roky.
ab|Ab Montag habe ich Urlaub.|Od pondělí mám dovolenou.
weil|Ich bleibe zu Hause, weil ich krank bin.|Zůstanu doma, protože jsem nemocný.
dass|Ich weiß, dass du recht hast.|Vím, že máš pravdu.
wenn|Wenn es regnet, bleibe ich zu Hause.|Když prší, zůstávám doma.
ob|Weißt du, ob er heute kommt?|Víš, jestli dnes přijde?
als|Als ich ein Kind war, wohnte ich in Pilsen.|Když jsem byl dítě, bydlel jsem v Plzni.
deshalb|Ich bin müde, deshalb gehe ich ins Bett.|Jsem unavený, proto jdu spát.
trotzdem|Es regnet, trotzdem gehen wir spazieren.|Prší, přesto se jdeme projít.
sondern|Er kommt nicht heute, sondern morgen.|Nepřijde dnes, ale zítra.
etwas|Möchtest du etwas trinken?|Chceš se něčeho napít?
nichts|Ich habe heute nichts gegessen.|Dnes jsem nic nejedl.
alles|Alles ist in Ordnung.|Všechno je v pořádku.
jemand|Hat jemand meinen Schlüssel gesehen?|Viděl někdo můj klíč?
niemand|Niemand war zu Hause.|Nikdo nebyl doma.
jeder / jede|Jeder Schüler bekommt ein Buch.|Každý žák dostane knihu.
dieser / diese|Diese Jacke gefällt mir.|Tahle bunda se mi líbí.
andere|Haben Sie das auch in einer anderen Farbe?|Máte to i v jiné barvě?
einige|Ich habe einige Fragen.|Mám několik otázek.
viele|Viele Leute sprechen Englisch.|Hodně lidí mluví anglicky.
beide|Beide Kinder gehen schon in die Schule.|Obě děti už chodí do školy.
das Gesicht|Wasch dir das Gesicht!|Umyj si obličej!
der Hals|Mein Hals tut weh.|Bolí mě v krku.
die Schulter|Meine Schulter tut weh.|Bolí mě rameno.
das Knie|Ich bin hingefallen und habe mir das Knie verletzt.|Upadl jsem a poranil si koleno.
der Finger|Ich habe mir in den Finger geschnitten.|Řízl jsem se do prstu.
das Herz|Mein Herz schlägt sehr schnell.|Srdce mi bije velmi rychle.
das Blut|Der Arzt nimmt mir Blut ab.|Lékař mi bere krev.
die Haut|Im Sommer braucht die Haut Sonnencreme.|V létě potřebuje kůže opalovací krém.
der Kalender|Ich schreibe den Termin in den Kalender.|Zapíšu si termín do kalendáře.
das Datum|Welches Datum ist heute?|Kolikátého je dnes?
der Feiertag|Morgen ist ein Feiertag.|Zítra je svátek.
Weihnachten|Zu Weihnachten fahren wir zu meinen Eltern.|Na Vánoce jedeme k rodičům.
Ostern|An Ostern bemalen wir Eier.|Na Velikonoce malujeme vajíčka.
das Jahrhundert|Die Kirche ist aus dem 14. Jahrhundert.|Ten kostel je ze 14. století.
die Vergangenheit|Das ist Vergangenheit.|To je minulost.
die Zukunft|Was planst du für die Zukunft?|Co plánuješ do budoucna?
die Gegenwart|Wir leben in der Gegenwart.|Žijeme v přítomnosti.
der Moment|Einen Moment, bitte!|Moment, prosím!
der Augenblick|Warten Sie einen Augenblick.|Počkejte okamžik.
das Getränk|Welche Getränke haben Sie?|Jaké máte nápoje?
das Mineralwasser|Ein Mineralwasser, bitte.|Jednu minerálku, prosím.
die Limonade|Die Kinder trinken Limonade.|Děti pijí limonádu.
das Gericht|Das Gericht des Tages ist Gulasch.|Jídlo dne je guláš.
die Vorspeise|Als Vorspeise nehme ich eine Suppe.|Jako předkrm si dám polévku.
die Nachspeise|Zur Nachspeise gibt es Eis.|Jako dezert je zmrzlina.
das Rindfleisch|Die Suppe ist mit Rindfleisch.|Ta polévka je s hovězím masem.
das Schweinefleisch|Er isst kein Schweinefleisch.|Nejí vepřové maso.
die Erdbeere|Im Juni sind die Erdbeeren reif.|V červnu jsou jahody zralé.
die Kirsche|Im Garten steht ein Kirschbaum voller Kirschen.|Na zahradě je třešeň plná třešní.
die Birne|Ich esse lieber Birnen als Äpfel.|Radši jím hrušky než jablka.
die Gurke|Ich mache einen Salat aus Gurken.|Dělám okurkový salát.
die Karotte|Kaninchen lieben Karotten.|Králíci milují mrkev.
der Knoblauch|In die Soße kommt viel Knoblauch.|Do omáčky patří hodně česneku.
die Sahne|Möchtest du Kuchen mit Sahne?|Chceš koláč se šlehačkou?
der Honig|Ich esse Brot mit Honig.|Jím chleba s medem.
die Marmelade|Zum Frühstück esse ich Brot mit Marmelade.|K snídani jím chleba s marmeládou.
das Mehl|Für den Kuchen brauche ich Mehl und Zucker.|Na koláč potřebuji mouku a cukr.
der Senf|Ich esse die Wurst mit Senf.|Jím klobásu s hořčicí.
das Trinkgeld|Wir geben dem Kellner Trinkgeld.|Dáme číšníkovi spropitné.
die Kneipe|Nach der Arbeit gehen wir in die Kneipe.|Po práci jdeme do hospody.
die Bar|Wir treffen uns in der Bar.|Sejdeme se v baru.
die Bedienung|Die Bedienung ist sehr freundlich.|Obsluha je velmi přátelská.
das Gewicht|Das Gepäck darf nicht mehr als 20 Kilo Gewicht haben.|Zavazadlo nesmí vážit víc než 20 kilo.
die Diät|Ich mache gerade eine Diät.|Zrovna držím dietu.
der Schlaf|Kinder brauchen viel Schlaf.|Děti potřebují hodně spánku.
der Traum|Ich hatte einen schönen Traum.|Měl jsem krásný sen.
das Leben|Das Leben in der Stadt ist teuer.|Život ve městě je drahý.
der Alltag|Im Alltag spreche ich viel Deutsch.|V běžném životě mluvím hodně německy.
die Gewohnheit|Kaffee am Morgen ist meine Gewohnheit.|Ranní káva je můj zvyk.
die Ordnung|Alles in Ordnung?|Všechno v pořádku?
die Nähe|Gibt es hier in der Nähe eine Apotheke?|Je tady poblíž lékárna?
die Richtung|In welche Richtung fährt der Bus?|Kterým směrem jede autobus?
die Kreuzung|An der Kreuzung gehen Sie links.|Na křižovatce jděte doleva.
die Ampel|Die Ampel ist rot.|Na semaforu svítí červená.
der Parkplatz|Ich finde keinen Parkplatz.|Nemůžu najít místo k parkování.
die Autobahn|Auf der Autobahn ist viel Verkehr.|Na dálnici je hustý provoz.
der Verkehr|Am Morgen ist viel Verkehr.|Ráno je hustý provoz.
der Stau|Wir stehen seit einer Stunde im Stau.|Stojíme v zácpě už hodinu.
der Führerschein|Mein Sohn macht gerade den Führerschein.|Můj syn si zrovna dělá řidičák.
die Tankstelle|Wir müssen zur Tankstelle fahren.|Musíme zajet na benzinku.
das Benzin|Das Benzin ist wieder teurer geworden.|Benzín zase zdražil.
die Fahrt|Gute Fahrt!|Šťastnou cestu!
der Fahrer|Der Fahrer wartet vor dem Hotel.|Řidič čeká před hotelem.
das Schiff|Wir fahren mit dem Schiff über den See.|Jedeme lodí přes jezero.
das Boot|Wir mieten ein Boot.|Půjčíme si člun.
der Hafen|Im Hafen liegen viele Schiffe.|V přístavu kotví hodně lodí.
die Landkarte|Auf der Landkarte ist das Dorf nicht zu finden.|Na mapě ta vesnice není.
der Tourist|Im Sommer kommen viele Touristen nach Prag.|V létě přijíždí do Prahy hodně turistů.
die Kamera|Ich habe meine Kamera vergessen.|Zapomněl jsem fotoaparát.
der Bildschirm|Der Bildschirm ist zu klein.|Ta obrazovka je moc malá.
die Tastatur|Die Tastatur hat keine deutschen Buchstaben.|Ta klávesnice nemá německá písmena.
das Passwort|Ich habe mein Passwort vergessen.|Zapomněl jsem heslo.
die Webseite|Die Informationen stehen auf der Webseite.|Informace jsou na webových stránkách.
die App|Mit dieser App lerne ich Deutsch.|S touhle aplikací se učím německy.
das Netz|Hier habe ich kein Netz.|Tady nemám signál.
der Drucker|Der Drucker hat kein Papier mehr.|V tiskárně došel papír.
das Radio|Am Morgen höre ich Radio.|Ráno poslouchám rádio.
das Licht|Mach bitte das Licht an.|Rozsviť prosím.
der Strom|Heute haben wir keinen Strom.|Dnes nemáme elektřinu.
das Handtuch|Im Hotel gibt es frische Handtücher.|V hotelu jsou čisté ručníky.
die Seife|Wasch dir die Hände mit Seife.|Umyj si ruce mýdlem.
die Zahnbürste|Ich habe meine Zahnbürste vergessen.|Zapomněl jsem zubní kartáček.
das Kissen|Das Kissen ist sehr weich.|Ten polštář je velmi měkký.
der Topf|Die Suppe kocht im Topf.|Polévka se vaří v hrnci.
die Pfanne|Ich brauche eine große Pfanne.|Potřebuji velkou pánev.
der Becher|Ich trinke Kaffee aus einem Becher.|Piju kávu z hrnku.
das Paket|Ich hole ein Paket von der Post ab.|Vyzvedávám si balík na poště.
die Briefmarke|Ich brauche eine Briefmarke für diesen Brief.|Potřebuji na ten dopis známku.
der Umschlag|Steck den Brief in den Umschlag.|Dej dopis do obálky.
die Postleitzahl|Wie ist die Postleitzahl von Dresden?|Jaké PSČ mají Drážďany?
die Sprechstunde|Die Sprechstunde ist von neun bis zwölf.|Ordinační hodiny jsou od devíti do dvanácti.
der Notfall|Im Notfall rufen Sie 112 an.|V nouzi volejte 112.
der Krankenwagen|Ruf schnell einen Krankenwagen!|Rychle zavolej sanitku!
die Feuerwehr|Die Feuerwehr kommt in fünf Minuten.|Hasiči přijedou za pět minut.
das Feuer|Am Abend machen wir ein Feuer.|Večer rozděláme oheň.
die Gefahr|Achtung, Gefahr!|Pozor, nebezpečí!
der Dieb|Der Dieb hat mein Fahrrad gestohlen.|Zloděj mi ukradl kolo.
die Ruhe|Ich brauche jetzt Ruhe.|Teď potřebuji klid.
der Lärm|Der Lärm von der Straße stört mich.|Ruší mě hluk z ulice.
der Briefkasten|Im Briefkasten liegt ein Brief für dich.|Ve schránce je pro tebe dopis.
die Steckdose|Wo ist hier eine Steckdose?|Kde je tady zásuvka?
die Mülltonne|Die Mülltonne steht vor dem Haus.|Popelnice stojí před domem.
die Klingel|Die Klingel funktioniert nicht.|Zvonek nefunguje.
die Ausbildung|Nach der Schule hat sie eine Ausbildung als Krankenschwester gemacht.|Po škole se vyučila zdravotní sestrou.
die Weiterbildung|Die Firma bezahlt mir eine Weiterbildung.|Firma mi platí další vzdělávání.
der Lebenslauf|Schicken Sie uns bitte Ihren Lebenslauf.|Pošlete nám prosím svůj životopis.
das Vorstellungsgespräch|Morgen habe ich ein Vorstellungsgespräch bei einer Bank.|Zítra mám pracovní pohovor v bance.
die Arbeitszeit|Meine Arbeitszeit ist flexibel.|Moje pracovní doba je pružná.
die Überstunden|Diese Woche musste ich viele Überstunden machen.|Tento týden jsem musel dělat hodně přesčasů.
der Arbeitgeber|Mein Arbeitgeber zahlt mir das Ticket für die Bahn.|Můj zaměstnavatel mi platí jízdenku na vlak.
der Arbeitnehmer|Arbeitnehmer haben Anspruch auf Urlaub.|Zaměstnanci mají nárok na dovolenou.
die Abteilung|Sie arbeitet in der Abteilung für Marketing.|Pracuje v marketingovém oddělení.
die Leitung|Er hat die Leitung des Projekts übernommen.|Převzal vedení projektu.
das Unternehmen|Das Unternehmen hat über tausend Mitarbeiter.|Podnik má přes tisíc zaměstnanců.
der Betrieb|In unserem Betrieb wird in drei Schichten gearbeitet.|V našem závodě se pracuje na tři směny.
die Branche|In welcher Branche arbeiten Sie?|V jakém oboru pracujete?
die Kenntnisse|Gute Deutschkenntnisse sind für diese Stelle wichtig.|Dobrá znalost němčiny je pro tohle místo důležitá.
die Fähigkeit|Sie hat die Fähigkeit, gut zuzuhören.|Má schopnost dobře naslouchat.
die Verantwortung|Als Chef trägt er viel Verantwortung.|Jako šéf nese velkou zodpovědnost.
die Arbeitslosigkeit|Die Arbeitslosigkeit ist in dieser Region gesunken.|Nezaměstnanost v tomto regionu klesla.
die Gesellschaft|Die Gesellschaft verändert sich schnell.|Společnost se rychle mění.
die Politik|Ich interessiere mich nicht besonders für Politik.|O politiku se moc nezajímám.
die Regierung|Die Regierung plant neue Gesetze.|Vláda plánuje nové zákony.
der Staat|Der Staat unterstützt junge Familien.|Stát podporuje mladé rodiny.
das Gesetz|Das neue Gesetz gilt ab Januar.|Nový zákon platí od ledna.
die Wahl|Die nächste Wahl ist im Herbst.|Příští volby jsou na podzim.
die Bürger|Die Bürger können ihre Meinung im Internet sagen.|Občané mohou říct svůj názor na internetu.
die Steuer|Jeder muss Steuern zahlen.|Každý musí platit daně.
die Wirtschaft|Die Wirtschaft wächst wieder.|Hospodářství opět roste.
die Industrie|Die Autoindustrie ist in Deutschland sehr wichtig.|Automobilový průmysl je v Německu velmi důležitý.
der Handel|Der Handel mit Tschechien ist stark gewachsen.|Obchod s Českem silně vzrostl.
die Kultur|Ich möchte die deutsche Kultur besser kennenlernen.|Chci lépe poznat německou kulturu.
die Tradition|Der Weihnachtsmarkt ist eine alte Tradition.|Vánoční trh je stará tradice.
die Religion|In der Schule lernen die Kinder auch etwas über Religion.|Ve škole se děti učí i něco o náboženství.
die Bevölkerung|Die Bevölkerung der Stadt wird immer älter.|Obyvatelstvo města stále stárne.
die Generation|Die junge Generation lebt anders als ihre Eltern.|Mladá generace žije jinak než její rodiče.
die Jugend|In meiner Jugend habe ich viel Sport gemacht.|V mládí jsem hodně sportoval.
die Rente|Mein Vater geht nächstes Jahr in Rente.|Můj táta jde příští rok do důchodu.
die Umweltverschmutzung|Die Umweltverschmutzung ist ein großes Problem.|Znečištění životního prostředí je velký problém.
der Klimawandel|Der Klimawandel betrifft uns alle.|Změna klimatu se týká nás všech.
die Energie|Wir sollten weniger Energie verbrauchen.|Měli bychom spotřebovávat méně energie.
der Abfall|Wohin kommt der Abfall aus der Küche?|Kam patří odpad z kuchyně?
das Recycling|Recycling hilft, Rohstoffe zu sparen.|Recyklace pomáhá šetřit suroviny.
die Mülltrennung|In Deutschland ist die Mülltrennung sehr genau.|V Německu je třídění odpadu velmi důkladné.
die Ernährung|Eine gesunde Ernährung ist wichtig.|Zdravá výživa je důležitá.
die Bewegung|Mehr Bewegung würde dir guttun.|Víc pohybu by ti prospělo.
der Stress|Vor den Prüfungen habe ich viel Stress.|Před zkouškami mám hodně stresu.
die Behandlung|Die Behandlung dauert drei Wochen.|Léčba trvá tři týdny.
die Untersuchung|Die Untersuchung hat nicht wehgetan.|Vyšetření nebolelo.
die Verletzung|Die Verletzung ist zum Glück nicht schlimm.|Zranění naštěstí není vážné.
die Operation|Die Operation ist gut verlaufen.|Operace proběhla dobře.
die Allergie|Ich habe eine Allergie gegen Nüsse.|Mám alergii na ořechy.
die Entwicklung|Die Entwicklung der Stadt war sehr positiv.|Vývoj města byl velmi pozitivní.
der Grund|Aus welchem Grund hast du gekündigt?|Z jakého důvodu jsi dal výpověď?
die Ursache|Die Ursache des Unfalls ist noch unklar.|Příčina nehody je zatím nejasná.
die Folge|Das hatte schlimme Folgen.|To mělo vážné následky.
das Ergebnis|Das Ergebnis der Prüfung bekomme ich nächste Woche.|Výsledek zkoušky dostanu příští týden.
die Möglichkeit|Gibt es die Möglichkeit, später zu bezahlen?|Je možné zaplatit později?
die Wahrheit|Sag mir bitte die Wahrheit.|Řekni mi prosím pravdu.
die Lüge|Das ist eine Lüge!|To je lež!
der Zweifel|Ich habe keinen Zweifel daran.|O tom nepochybuji.
die Entscheidung|Das war eine schwierige Entscheidung.|To bylo těžké rozhodnutí.
der Unterschied|Was ist der Unterschied zwischen den beiden Angeboten?|Jaký je rozdíl mezi těmi dvěma nabídkami?
der Vergleich|Im Vergleich zu Prag ist München teuer.|Ve srovnání s Prahou je Mnichov drahý.
der Vorteil|Ein Vorteil der Wohnung ist die ruhige Lage.|Výhodou bytu je klidná poloha.
der Nachteil|Der Nachteil ist der lange Weg zur Arbeit.|Nevýhodou je dlouhá cesta do práce.
die Bedeutung|Welche Bedeutung hat dieses Wort?|Jaký význam má tohle slovo?
das Thema|Das Thema der Diskussion ist Umweltschutz.|Tématem diskuze je ochrana životního prostředí.
der Inhalt|Der Inhalt des Buches ist sehr spannend.|Obsah knihy je velmi napínavý.
der Artikel|Ich habe einen interessanten Artikel gelesen.|Četl jsem zajímavý článek.
die Diskussion|Nach dem Vortrag gab es eine lange Diskussion.|Po přednášce následovala dlouhá diskuze.
das Argument|Das ist ein gutes Argument.|To je dobrý argument.
die Beschwerde|Ich möchte eine Beschwerde einreichen.|Chtěl bych podat stížnost.
die Auskunft|Können Sie mir eine Auskunft geben?|Můžete mi podat informaci?
die Mitteilung|Wir haben eine wichtige Mitteilung für Sie.|Máme pro vás důležité sdělení.
die Anzeige|Ich habe die Wohnung über eine Anzeige gefunden.|Byt jsem našel přes inzerát.
die Sprachkenntnisse|Für den Job brauchen Sie gute Sprachkenntnisse.|Pro tu práci potřebujete dobré jazykové znalosti.
die Aussprache|Deine Aussprache ist schon sehr gut.|Tvoje výslovnost je už velmi dobrá.
die Grammatik|Die deutsche Grammatik ist nicht so schwer, wie man denkt.|Německá gramatika není tak těžká, jak se zdá.
der Wortschatz|Durch Lesen wird der Wortschatz größer.|Čtením se rozšiřuje slovní zásoba.
die Bildung|Bildung ist der Schlüssel zum Erfolg.|Vzdělání je klíčem k úspěchu.
die Wissenschaft|Sie arbeitet in der Wissenschaft.|Pracuje ve vědě.
die Forschung|Die Forschung braucht mehr Geld.|Výzkum potřebuje víc peněz.
das Wissen|Mit diesem Wissen findest du leicht eine Arbeit.|S těmito znalostmi snadno najdeš práci.
die Vorbereitung|Die Vorbereitung auf die Prüfung dauert Monate.|Příprava na zkoušku trvá měsíce.
der Abschluss|Nach dem Abschluss möchte ich im Ausland arbeiten.|Po ukončení studia chci pracovat v zahraničí.
das Semester|Das Semester beginnt im Oktober.|Semestr začíná v říjnu.
die Vorlesung|Die Vorlesung findet im großen Saal statt.|Přednáška se koná ve velkém sále.
die Teilnahme|Die Teilnahme am Kurs ist kostenlos.|Účast na kurzu je zdarma.
der Teilnehmer|Jeder Teilnehmer bekommt ein Zertifikat.|Každý účastník dostane certifikát.
die Veranstaltung|Die Veranstaltung beginnt um 19 Uhr.|Akce začíná v 19 hodin.
die Eintrittskarte|Ich habe zwei Eintrittskarten für das Konzert.|Mám dvě vstupenky na koncert.
der Eintritt|Der Eintritt für Kinder ist frei.|Vstup pro děti je zdarma.
die Vorstellung|Die Vorstellung war ausverkauft.|Představení bylo vyprodané.
die Mannschaft|Unsere Mannschaft hat das Spiel gewonnen.|Naše mužstvo vyhrálo zápas.
das Training|Das Training ist zweimal pro Woche.|Trénink je dvakrát týdně.
der Wettbewerb|Sie hat den ersten Platz im Wettbewerb gewonnen.|V soutěži vyhrála první místo.
die Erholung|Nach der Arbeit brauche ich Erholung.|Po práci potřebuji odpočinek.
die Landschaft|Die Landschaft in Südböhmen ist wunderschön.|Krajina v jižních Čechách je nádherná.
die Gegend|Kennst du dich in dieser Gegend aus?|Vyznáš se v téhle oblasti?
die Hauptstadt|Berlin ist die Hauptstadt von Deutschland.|Berlín je hlavní město Německa.
die Kontrolle|An der Grenze gibt es eine Kontrolle.|Na hranicích je kontrola.
der Zoll|Muss ich für diese Waren Zoll bezahlen?|Musím za tohle zboží platit clo?
die Währung|Die Währung in Tschechien ist die Krone.|Měnou v Česku je koruna.
der Aufenthalt|Wir wünschen Ihnen einen angenehmen Aufenthalt.|Přejeme vám příjemný pobyt.
die Buchung|Ich möchte meine Buchung ändern.|Chtěl bych změnit svou rezervaci.
die Bestätigung|Die Bestätigung bekommen Sie per E-Mail.|Potvrzení dostanete e-mailem.
die Erlaubnis|Du brauchst die Erlaubnis deiner Eltern.|Potřebuješ svolení rodičů.
die Genehmigung|Für den Umbau brauchen wir eine Genehmigung.|Na přestavbu potřebujeme povolení.
die Behörde|Die Behörde hat meinen Antrag noch nicht bearbeitet.|Úřad moji žádost ještě nezpracoval.
der Antrag|Ich habe einen Antrag auf Kindergeld gestellt.|Podal jsem žádost o přídavky na děti.
die Gebühr|Für den neuen Pass muss man eine Gebühr bezahlen.|Za nový pas se platí poplatek.
der Vertrag|Bitte lesen Sie den Vertrag genau durch.|Přečtěte si prosím smlouvu pozorně.
die Kündigung|Die Kündigung muss schriftlich erfolgen.|Výpověď musí být písemná.
die Frist|Die Frist endet am 31. März.|Lhůta končí 31. března.
die Unterlagen|Bringen Sie bitte alle Unterlagen mit.|Přineste prosím všechny podklady.
der Nachweis|Als Nachweis brauchen wir eine Kopie Ihres Zeugnisses.|Jako doklad potřebujeme kopii vašeho vysvědčení.
die Bescheinigung|Der Arzt hat mir eine Bescheinigung für die Arbeit gegeben.|Lékař mi dal potvrzení pro zaměstnavatele.
die Wohnungssuche|Die Wohnungssuche in München ist sehr schwierig.|Hledání bytu v Mnichově je velmi obtížné.
die Nebenkosten|Die Miete beträgt 600 Euro plus Nebenkosten.|Nájem je 600 eur plus poplatky za služby.
die Kaution|Die Kaution beträgt drei Monatsmieten.|Kauce činí tři měsíční nájmy.
der Mieter|Der neue Mieter zieht am Montag ein.|Nový nájemník se stěhuje v pondělí.
das Erdgeschoss|Die Wohnung liegt im Erdgeschoss.|Byt je v přízemí.
das Stockwerk|Das Haus hat fünf Stockwerke.|Dům má pět pater.
die Ausstattung|Die Ausstattung der Küche ist sehr modern.|Vybavení kuchyně je velmi moderní.
die Lage|Die Lage des Hotels ist ideal.|Poloha hotelu je ideální.
das Gebäude|In diesem Gebäude war früher eine Schule.|V této budově byla dříve škola.
die Fabrik|Mein Opa hat dreißig Jahre in einer Fabrik gearbeitet.|Můj děda pracoval třicet let v továrně.
die Werkstatt|Das Auto ist noch in der Werkstatt.|Auto je ještě v dílně.
die Botschaft|Das Visum bekommen Sie bei der Botschaft.|Vízum dostanete na velvyslanectví.
das Konsulat|Das tschechische Konsulat ist in Dresden.|Český konzulát je v Drážďanech.
das Einkommen|Sein Einkommen reicht für die ganze Familie.|Jeho příjem stačí pro celou rodinu.
die Ausgaben|Wir müssen unsere Ausgaben reduzieren.|Musíme snížit své výdaje.
die Kosten|Die Kosten für die Reparatur sind sehr hoch.|Náklady na opravu jsou velmi vysoké.
die Schulden|Er hat viele Schulden bei der Bank.|Má u banky hodně dluhů.
der Kredit|Wir haben einen Kredit für das Haus aufgenommen.|Vzali jsme si úvěr na dům.
die Zinsen|Die Zinsen sind gerade sehr niedrig.|Úroky jsou teď velmi nízké.
die Überweisung|Ich habe die Überweisung gestern gemacht.|Převod jsem udělal včera.
das Bargeld|Ich habe kein Bargeld dabei.|Nemám u sebe hotovost.
der Charakter|Sie hat einen starken Charakter.|Má silnou povahu.
die Eigenschaft|Ehrlichkeit ist eine wichtige Eigenschaft.|Upřímnost je důležitá vlastnost.
das Verhalten|Sein Verhalten war nicht in Ordnung.|Jeho chování nebylo v pořádku.
die Beziehung|Sie haben eine sehr gute Beziehung.|Mají velmi dobrý vztah.
die Freundschaft|Unsere Freundschaft ist mir sehr wichtig.|Naše přátelství je pro mě velmi důležité.
das Vertrauen|Vertrauen ist die Basis jeder Beziehung.|Důvěra je základem každého vztahu.
der Streit|Sie hatten einen Streit wegen Geld.|Pohádali se kvůli penězům.
die Geduld|Mit Kindern braucht man viel Geduld.|S dětmi člověk potřebuje hodně trpělivosti.
der Respekt|Wir sollten anderen mit Respekt begegnen.|K ostatním bychom se měli chovat s respektem.
die Sorge|Mach dir keine Sorgen!|Nedělej si starosti!
die Überraschung|Was für eine schöne Überraschung!|To je krásné překvapení!
die Enttäuschung|Das Ergebnis war eine große Enttäuschung.|Výsledek byl velké zklamání.
der Mut|Es braucht Mut, im Ausland neu anzufangen.|Začít znovu v zahraničí chce odvahu.
sich vorbereiten|Ich bereite mich auf die Prüfung vor.|Připravuji se na zkoušku.
erreichen|Hast du dein Ziel erreicht?|Dosáhl jsi svého cíle?
entwickeln|Die Firma entwickelt eine neue App.|Firma vyvíjí novou aplikaci.
leiten|Sie leitet ein Team von zehn Leuten.|Vede tým deseti lidí.
führen|Dieser Weg führt zum See.|Tahle cesta vede k jezeru.
verbessern|Ich möchte mein Deutsch verbessern.|Chci si zlepšit němčinu.
erhöhen|Die Firma hat die Preise erhöht.|Firma zvýšila ceny.
senken|Die Regierung will die Steuern senken.|Vláda chce snížit daně.
teilnehmen|Möchtest du an dem Kurs teilnehmen?|Chceš se zúčastnit toho kurzu?
vereinbaren|Wir haben einen Termin für Montag vereinbart.|Domluvili jsme si schůzku na pondělí.
verschieben|Können wir das Treffen auf Freitag verschieben?|Můžeme schůzku přesunout na pátek?
absagen|Ich muss den Termin leider absagen.|Schůzku musím bohužel zrušit.
zusagen|Er hat für die Party zugesagt.|Na večírek přislíbil účast.
bestätigen|Bitte bestätigen Sie Ihre Reservierung.|Potvrďte prosím svou rezervaci.
informieren|Wir informieren Sie rechtzeitig.|Budeme vás včas informovat.
mitteilen|Bitte teilen Sie uns Ihre neue Adresse mit.|Sdělte nám prosím svou novou adresu.
sich beschweren|Die Nachbarn haben sich über den Lärm beschwert.|Sousedé si stěžovali na hluk.
sich entschuldigen|Ich möchte mich bei dir entschuldigen.|Chci se ti omluvit.
behaupten|Er behauptet, dass er nichts gewusst hat.|Tvrdí, že nic nevěděl.
begründen|Können Sie Ihre Meinung begründen?|Můžete svůj názor zdůvodnit?
überzeugen|Du hast mich überzeugt.|Přesvědčil jsi mě.
widersprechen|Ich muss dir da widersprechen.|V tom ti musím odporovat.
zustimmen|Da stimme ich dir völlig zu.|V tom s tebou naprosto souhlasím.
ablehnen|Sie hat das Angebot abgelehnt.|Tu nabídku odmítla.
akzeptieren|Ich akzeptiere deine Entscheidung.|Přijímám tvé rozhodnutí.
kritisieren|Er kritisiert immer alles.|Pořád všechno kritizuje.
loben|Die Lehrerin hat ihn für seine Arbeit gelobt.|Učitelka ho za jeho práci pochválila.
beantworten|Bitte beantworten Sie alle Fragen.|Odpovězte prosím na všechny otázky.
nachdenken|Ich muss darüber nachdenken.|Musím o tom přemýšlet.
überlegen|Ich überlege noch, ob ich mitkomme.|Ještě si rozmýšlím, jestli půjdu s vámi.
sich entscheiden|Hast du dich schon entschieden?|Už ses rozhodl?
feststellen|Der Arzt hat nichts Schlimmes festgestellt.|Lékař nezjistil nic vážného.
bemerken|Hast du bemerkt, dass sie eine neue Frisur hat?|Všiml sis, že má nový účes?
beachten|Bitte beachten Sie die Hausordnung.|Dodržujte prosím domovní řád.
vermuten|Ich vermute, dass er krank ist.|Domnívám se, že je nemocný.
erwarten|Wir erwarten viele Gäste.|Očekáváme hodně hostů.
befürchten|Ich befürchte, dass wir zu spät kommen.|Obávám se, že přijdeme pozdě.
sich interessieren|Ich interessiere mich für Geschichte.|Zajímám se o historii.
sich kümmern|Wer kümmert sich um den Hund?|Kdo se stará o psa?
sich verlieben|Er hat sich in seine Kollegin verliebt.|Zamiloval se do své kolegyně.
sich trennen|Sie haben sich nach fünf Jahren getrennt.|Po pěti letech se rozešli.
sich streiten|Die Kinder streiten sich oft.|Děti se často hádají.
vertrauen|Ich vertraue dir.|Věřím ti.
vermissen|Ich vermisse meine Familie.|Stýská se mi po rodině.
unterstützen|Meine Eltern unterstützen mich beim Studium.|Rodiče mě podporují při studiu.
sich ärgern|Ärgere dich nicht darüber!|Nezlob se kvůli tomu!
sich gewöhnen|Ich habe mich an das Wetter hier gewöhnt.|Zvykl jsem si na zdejší počasí.
sich beeilen|Beeil dich, der Zug fährt gleich!|Pospěš si, vlak hned jede!
sich verspäten|Der Zug hat sich um zehn Minuten verspätet.|Vlak měl deset minut zpoždění.
sich setzen|Setz dich doch zu uns!|Přisedni si k nám!
sich waschen|Das Kind wäscht sich vor dem Essen.|Dítě se před jídlem myje.
sich anziehen|Ich ziehe mich schnell an.|Rychle se obléknu.
sich langweilen|Die Kinder langweilen sich im Auto.|Děti se v autě nudí.
sich erholen|Im Urlaub habe ich mich gut erholt.|Na dovolené jsem si dobře odpočinul.
sich verletzen|Er hat sich beim Fußball verletzt.|Zranil se při fotbale.
behandeln|Der Arzt behandelt viele Patienten.|Lékař léčí hodně pacientů.
untersuchen|Die Ärztin untersucht das Kind.|Lékařka vyšetřuje dítě.
abnehmen|Ich möchte fünf Kilo abnehmen.|Chci zhubnout pět kilo.
zunehmen|Im Urlaub habe ich zwei Kilo zugenommen.|Na dovolené jsem přibral dvě kila.
verhindern|Wir konnten den Unfall nicht verhindern.|Nehodě jsme nemohli zabránit.
schützen|Die Creme schützt die Haut vor der Sonne.|Krém chrání kůži před sluncem.
trennen|In Deutschland trennt man den Müll.|V Německu se třídí odpad.
verbrauchen|Das Auto verbraucht sechs Liter auf hundert Kilometer.|Auto spotřebuje šest litrů na sto kilometrů.
produzieren|Die Fabrik produziert Autoteile.|Továrna vyrábí autodíly.
herstellen|Diese Schuhe werden in Italien hergestellt.|Tyto boty se vyrábějí v Itálii.
liefern|Wir liefern die Möbel nächste Woche.|Nábytek dodáme příští týden.
umtauschen|Kann ich die Hose umtauschen?|Můžu ty kalhoty vyměnit?
reklamieren|Ich möchte diesen Drucker reklamieren.|Chci reklamovat tuhle tiskárnu.
überweisen|Bitte überweisen Sie den Betrag bis Freitag.|Převeďte prosím částku do pátku.
abheben|Ich muss noch Geld abheben.|Ještě musím vybrat peníze.
leisten|So ein teures Auto kann ich mir nicht leisten.|Tak drahé auto si nemůžu dovolit.
beantragen|Ich habe einen neuen Pass beantragt.|Požádal jsem o nový pas.
genehmigen|Mein Chef hat den Urlaub genehmigt.|Šéf mi schválil dovolenou.
verlängern|Ich möchte meinen Vertrag verlängern.|Chci si prodloužit smlouvu.
erlauben|Meine Eltern erlauben mir das nicht.|Rodiče mi to nedovolí.
verbieten|Rauchen ist hier verboten.|Kouření je tady zakázané.
zulassen|Das Gesetz lässt keine Ausnahmen zu.|Zákon nepřipouští žádné výjimky.
benötigen|Für die Anmeldung benötigen Sie einen Ausweis.|K registraci potřebujete průkaz.
besitzen|Er besitzt zwei Häuser.|Vlastní dva domy.
enthalten|Dieses Getränk enthält viel Zucker.|Tenhle nápoj obsahuje hodně cukru.
entstehen|Hier entsteht ein neues Wohngebiet.|Tady vzniká nová obytná čtvrť.
passieren|Was ist passiert?|Co se stalo?
geschehen|Das Unglück geschah in der Nacht.|Neštěstí se stalo v noci.
vorkommen|Solche Fehler kommen leider manchmal vor.|Takové chyby se bohužel občas vyskytnou.
klingen|Das klingt gut!|To zní dobře!
riechen|Hier riecht es nach frischem Kaffee.|Tady voní čerstvá káva.
fühlen|Ich fühle mich hier wohl.|Cítím se tady dobře.
beobachten|Wir beobachten die Vögel im Garten.|Pozorujeme ptáky na zahradě.
sich bemühen|Ich bemühe mich, pünktlich zu sein.|Snažím se být dochvilný.
gelingen|Der Kuchen ist mir gut gelungen.|Koláč se mi povedl.
scheitern|Das Projekt ist leider gescheitert.|Projekt bohužel ztroskotal.
aufhören|Ich habe mit dem Rauchen aufgehört.|Přestal jsem kouřit.
fortsetzen|Wir setzen das Gespräch morgen fort.|V rozhovoru budeme pokračovat zítra.
dauern|Wie lange dauert der Flug?|Jak dlouho trvá let?
verbringen|Wir verbringen den Sommer am Meer.|Léto trávíme u moře.
sich lohnen|Der Ausflug hat sich wirklich gelohnt.|Ten výlet se opravdu vyplatil.
ausreichend|Wir haben ausreichend Zeit.|Máme dostatek času.
notwendig|Ist das wirklich notwendig?|Je to opravdu nutné?
nötig|Das ist nicht nötig, danke.|To není potřeba, děkuji.
selbstständig|Mein Sohn ist schon sehr selbstständig.|Můj syn je už velmi samostatný.
zuverlässig|Sie ist eine sehr zuverlässige Kollegin.|Je to velmi spolehlivá kolegyně.
ehrlich|Ehrlich gesagt, gefällt mir das nicht.|Upřímně řečeno, nelíbí se mi to.
geduldig|Unsere Lehrerin ist sehr geduldig.|Naše učitelka je velmi trpělivá.
neugierig|Ich bin neugierig, wie es weitergeht.|Jsem zvědavý, jak to bude pokračovat.
eifersüchtig|Er ist eifersüchtig auf ihren Kollegen.|Žárlí na jejího kolegu.
stolz|Wir sind stolz auf unsere Tochter.|Jsme hrdí na naši dceru.
überrascht|Ich war überrascht, dich hier zu sehen.|Překvapilo mě, že tě tu vidím.
enttäuscht|Sie war von dem Film enttäuscht.|Byla z toho filmu zklamaná.
begeistert|Die Kinder waren von dem Zoo begeistert.|Děti byly ze zoo nadšené.
verantwortlich|Wer ist für dieses Projekt verantwortlich?|Kdo je za tenhle projekt zodpovědný?
erfolgreich|Das Unternehmen ist sehr erfolgreich.|Ten podnik je velmi úspěšný.
gemütlich|Das Café ist klein und gemütlich.|Ta kavárna je malá a útulná.
anstrengend|Die Wanderung war ziemlich anstrengend.|Ta túra byla dost namáhavá.
spannend|Das Fußballspiel war bis zum Ende spannend.|Fotbalový zápas byl napínavý až do konce.
wunderbar|Wir hatten einen wunderbaren Urlaub.|Měli jsme nádhernou dovolenou.
schrecklich|Das Wetter war schrecklich.|Počasí bylo hrozné.
fremd|Ich bin hier fremd.|Nejsem zdejší.
öffentlich|Mit öffentlichen Verkehrsmitteln ist man schnell im Zentrum.|Městskou dopravou je člověk rychle v centru.
privat|Das ist eine private Angelegenheit.|To je soukromá záležitost.
persönlich|Ich möchte mit dem Chef persönlich sprechen.|Chci mluvit se šéfem osobně.
international|Sie arbeitet in einer internationalen Firma.|Pracuje v mezinárodní firmě.
ausländisch|An der Uni gibt es viele ausländische Studenten.|Na univerzitě je hodně zahraničních studentů.
deutschsprachig|Österreich ist ein deutschsprachiges Land.|Rakousko je německy mluvící země.
gültig|Ihr Pass ist nicht mehr gültig.|Váš pas už není platný.
freiwillig|Die Teilnahme ist freiwillig.|Účast je dobrovolná.
regelmäßig|Ich gehe regelmäßig zum Zahnarzt.|K zubaři chodím pravidelně.
ständig|Das Telefon klingelt ständig.|Telefon neustále zvoní.
aktuell|Hier finden Sie die aktuellen Nachrichten.|Tady najdete aktuální zprávy.
ähnlich|Die beiden Schwestern sind sich sehr ähnlich.|Ty dvě sestry jsou si velmi podobné.
verschieden|Die Menschen haben verschiedene Meinungen.|Lidé mají různé názory.
gleichzeitig|Ich kann nicht zwei Dinge gleichzeitig machen.|Nemůžu dělat dvě věci současně.
außerdem|Die Wohnung ist groß, außerdem ist sie billig.|Byt je velký, kromě toho je levný.
ebenfalls|Danke, ebenfalls!|Děkuji, nápodobně!
eigentlich|Eigentlich wollte ich heute zu Hause bleiben.|Vlastně jsem chtěl dnes zůstat doma.
hoffentlich|Hoffentlich regnet es morgen nicht.|Snad zítra nebude pršet.
wahrscheinlich|Er kommt wahrscheinlich später.|Pravděpodobně přijde později.
bestimmt|Das schaffst du bestimmt!|To určitě zvládneš!
sicherlich|Das ist sicherlich keine leichte Aufgabe.|To jistě není snadný úkol.
plötzlich|Plötzlich ging das Licht aus.|Náhle zhaslo světlo.
endlich|Endlich ist Wochenende!|Konečně je víkend!
inzwischen|Inzwischen spreche ich gut Deutsch.|Mezitím jsem se naučil dobře německy.
bisher|Bisher hat alles gut funktioniert.|Dosud všechno fungovalo dobře.
sonst|Beeil dich, sonst verpassen wir den Bus.|Pospěš si, jinak nám ujede autobus.
stattdessen|Es hat geregnet, stattdessen sind wir ins Museum gegangen.|Pršelo, a tak jsme místo toho šli do muzea.
trotz|Trotz des Regens sind wir spazieren gegangen.|Navzdory dešti jsme se šli projít.
wegen|Wegen des Streiks fahren heute keine Züge.|Kvůli stávce dnes nejezdí vlaky.
während|Während des Essens soll man nicht telefonieren.|Během jídla by se nemělo telefonovat.
statt|Statt Kaffee trinke ich lieber Tee.|Místo kávy piju radši čaj.
innerhalb|Die Lieferung erfolgt innerhalb von drei Tagen.|Dodání proběhne do tří dnů.
außerhalb|Wir wohnen außerhalb der Stadt.|Bydlíme mimo město.
entlang|Wir sind den Fluss entlang gelaufen.|Šli jsme podél řeky.
obwohl|Obwohl er krank war, ist er zur Arbeit gegangen.|Ačkoli byl nemocný, šel do práce.
damit|Ich spreche langsam, damit du mich verstehst.|Mluvím pomalu, abys mi rozuměl.
bevor|Bevor wir essen, waschen wir uns die Hände.|Než se najíme, umyjeme si ruce.
nachdem|Nachdem er gegessen hatte, ging er schlafen.|Poté co se najedl, šel spát.
seitdem|Seitdem er in Berlin wohnt, spricht er besser Deutsch.|Od té doby, co bydlí v Berlíně, mluví lépe německy.
sobald|Ich rufe dich an, sobald ich zu Hause bin.|Zavolám ti, jakmile budu doma.
falls|Falls du Hilfe brauchst, ruf mich an.|Kdybys potřeboval pomoc, zavolej mi.
solange|Solange du Fieber hast, bleibst du im Bett.|Dokud máš horečku, zůstaneš v posteli.
sowohl ... als auch|Sie spricht sowohl Englisch als auch Deutsch.|Mluví jak anglicky, tak i německy.
weder ... noch|Er trinkt weder Kaffee noch Tee.|Nepije ani kávu, ani čaj.
entweder ... oder|Wir fahren entweder mit dem Zug oder mit dem Auto.|Pojedeme buď vlakem, nebo autem.
nicht nur ... sondern auch|Das Hotel ist nicht nur schön, sondern auch günstig.|Hotel je nejen hezký, ale i levný.
je ... desto|Je mehr ich übe, desto besser spreche ich.|Čím víc cvičím, tím lépe mluvím.
der Bereich|Sie arbeitet im Bereich Gesundheit.|Pracuje v oblasti zdravotnictví.
das Projekt|Das Projekt muss bis Ende Mai fertig sein.|Projekt musí být hotový do konce května.
die Sitzung|Die Sitzung wurde auf morgen verschoben.|Zasedání bylo přeloženo na zítřek.
das Protokoll|Wer schreibt heute das Protokoll?|Kdo dnes píše zápis?
der Bericht|Ich muss bis Freitag einen Bericht schreiben.|Do pátku musím napsat zprávu.
die Präsentation|Die Präsentation dauert zwanzig Minuten.|Prezentace trvá dvacet minut.
die Konferenz|Nächste Woche fahre ich zu einer Konferenz nach Wien.|Příští týden jedu na konferenci do Vídně.
der Auftrag|Wir haben einen großen Auftrag bekommen.|Dostali jsme velkou zakázku.
die Lieferung|Die Lieferung kommt morgen.|Dodávka přijde zítra.
die Qualität|Die Qualität der Produkte ist sehr gut.|Kvalita výrobků je velmi dobrá.
die Menge|Er hat eine große Menge Bücher.|Má velké množství knih.
das Material|Aus welchem Material ist die Tasche?|Z jakého materiálu je ta taška?
das Werkzeug|Das Werkzeug liegt im Keller.|Nářadí leží ve sklepě.
die Maschine|Die Maschine ist kaputt.|Ten stroj je rozbitý.
das Gerät|Wie funktioniert dieses Gerät?|Jak funguje tenhle přístroj?
die Technik|Mein Bruder interessiert sich sehr für Technik.|Můj bratr se velmi zajímá o techniku.
die Software|Wir müssen die Software aktualisieren.|Musíme aktualizovat software.
die Datei|Ich schicke dir die Datei per E-Mail.|Pošlu ti ten soubor e-mailem.
der Anhang|Im Anhang finden Sie meinen Lebenslauf.|V příloze najdete můj životopis.
die Anmeldung|Die Anmeldung für den Kurs ist online möglich.|Přihlásit se do kurzu lze online.
der Zugang|Ich habe keinen Zugang zum Internet.|Nemám přístup k internetu.
die Verbindung|Die Verbindung ist sehr schlecht.|Spojení je velmi špatné.
der Akku|Mein Akku ist fast leer.|Baterie je skoro vybitá.
das Ladegerät|Hast du ein Ladegerät für mein Handy?|Máš nabíječku k mému mobilu?
die Medien|Die Medien berichten viel über das Thema.|Média o tom tématu hodně informují.
der Journalist|Der Journalist hat den Minister interviewt.|Novinář udělal rozhovor s ministrem.
die Umfrage|Laut einer Umfrage lesen junge Leute weniger.|Podle ankety mladí lidé čtou méně.
die Statistik|Die Statistik zeigt, dass immer mehr Menschen Rad fahren.|Statistika ukazuje, že stále víc lidí jezdí na kole.
die Ansicht|Ich bin anderer Ansicht.|Jsem jiného názoru.
der Standpunkt|Ich verstehe deinen Standpunkt.|Rozumím tvému stanovisku.
der Eindruck|Ich habe den Eindruck, dass er müde ist.|Mám dojem, že je unavený.
die Erinnerung|Ich habe schöne Erinnerungen an diese Zeit.|Mám na tu dobu krásné vzpomínky.
das Gedächtnis|Ich habe ein schlechtes Gedächtnis für Namen.|Mám špatnou paměť na jména.
die Fantasie|Kinder haben viel Fantasie.|Děti mají hodně fantazie.
die Lösung|Wir müssen eine Lösung finden.|Musíme najít řešení.
die Schwierigkeit|Am Anfang hatte ich Schwierigkeiten mit der Sprache.|Na začátku jsem měl potíže s jazykem.
das Risiko|Das Risiko ist zu groß.|Riziko je příliš velké.
die Chance|Das ist eine einmalige Chance.|To je jedinečná šance.
der Zufall|Was für ein Zufall, dich hier zu treffen!|To je náhoda, že tě tu potkávám!
die Absicht|Das war nicht meine Absicht.|To nebylo mým úmyslem.
der Wunsch|Was ist dein größter Wunsch?|Jaké je tvoje největší přání?
die Hoffnung|Wir haben die Hoffnung nicht aufgegeben.|Nevzdali jsme naději.
die Kindheit|Ich hatte eine glückliche Kindheit.|Měl jsem šťastné dětství.
die Erziehung|Die Erziehung der Kinder ist nicht leicht.|Výchova dětí není snadná.
der Kindergarten|Meine Tochter geht in den Kindergarten.|Moje dcera chodí do školky.
die Schwangerschaft|Während der Schwangerschaft trinkt sie keinen Alkohol.|Během těhotenství nepije alkohol.
die Geburt|Herzlichen Glückwunsch zur Geburt eures Sohnes!|Srdečně blahopřejeme k narození vašeho syna!
der Tod|Der Tod seines Vaters war ein Schock.|Smrt jeho otce byla šok.
die Beerdigung|Die Beerdigung ist am Freitag.|Pohřeb je v pátek.
der Verwandte|Zu Weihnachten besuchen wir unsere Verwandten.|Na Vánoce navštěvujeme příbuzné.
die Nachbarschaft|In unserer Nachbarschaft wohnen viele Familien.|V našem sousedství bydlí hodně rodin.
der Ehepartner|Bitte geben Sie auch den Namen Ihres Ehepartners an.|Uveďte prosím i jméno svého manželského partnera.
die Scheidung|Nach der Scheidung ist er umgezogen.|Po rozvodu se odstěhoval.
das Haustier|Habt ihr ein Haustier?|Máte nějaké domácí zvíře?
die Ernte|Die Ernte war dieses Jahr sehr gut.|Úroda byla letos velmi dobrá.
die Pflanze|Diese Pflanze braucht viel Licht.|Tahle rostlina potřebuje hodně světla.
das Klima|Das Klima hier ist mild.|Zdejší klima je mírné.
die Hitze|Bei dieser Hitze kann ich nicht schlafen.|V tomhle horku nemůžu spát.
die Kälte|Die Kälte macht mir nichts aus.|Zima mi nevadí.
der Sturm|Der Sturm hat viele Bäume umgeworfen.|Bouře vyvrátila hodně stromů.
die Wettervorhersage|Laut Wettervorhersage wird es morgen sonnig.|Podle předpovědi počasí bude zítra slunečno.
die Jahreszeit|Der Herbst ist meine liebste Jahreszeit.|Podzim je moje nejoblíbenější roční období.
der Grad|Heute sind es dreißig Grad.|Dnes je třicet stupňů.
die Sorte|Welche Sorte Brot möchten Sie?|Jaký druh chleba si přejete?
die Marke|Welche Marke ist dein Handy?|Jaké značky je tvůj mobil?
die Garantie|Auf das Gerät gibt es zwei Jahre Garantie.|Na přístroj je dvouletá záruka.
die Reklamation|Die Reklamation wurde akzeptiert.|Reklamace byla uznána.
der Umtausch|Ein Umtausch ist nur mit Kassenbon möglich.|Výměna je možná jen s účtenkou.
die Bestellung|Ihre Bestellung ist auf dem Weg.|Vaše objednávka je na cestě.
die Lieferadresse|Bitte geben Sie Ihre Lieferadresse an.|Uveďte prosím doručovací adresu.
die Zahlung|Die Zahlung ist bei uns eingegangen.|Platba k nám dorazila.
der Betrag|Der Betrag wird von Ihrem Konto abgebucht.|Částka bude stržena z vašeho účtu.
die Summe|Die Summe ist höher als erwartet.|Ta suma je vyšší, než se čekalo.
das Vermögen|Er hat sein ganzes Vermögen verloren.|Přišel o celý svůj majetek.
der Gewinn|Die Firma hat dieses Jahr einen hohen Gewinn gemacht.|Firma letos dosáhla vysokého zisku.
der Verlust|Der Verlust war sehr hoch.|Ztráta byla velmi vysoká.
die Mahlzeit|Das Frühstück ist die wichtigste Mahlzeit des Tages.|Snídaně je nejdůležitější jídlo dne.
die Zutat|Für dieses Rezept brauchst du nur fünf Zutaten.|Na tenhle recept potřebuješ jen pět přísad.
der Geschmack|Über Geschmack kann man nicht streiten.|O chuti se nedá hádat.
das Gewürz|Welche Gewürze kommen in die Suppe?|Jaké koření patří do polévky?
die Portion|Die Portionen in diesem Restaurant sind sehr groß.|Porce v této restauraci jsou velmi velké.
vegetarisch|Haben Sie auch vegetarische Gerichte?|Máte i vegetariánská jídla?
scharf|Das Essen ist mir zu scharf.|To jídlo je na mě moc pálivé.
sauer|Die Milch ist sauer geworden.|Mléko zkyslo.
bitter|Der Kaffee schmeckt bitter.|Ta káva je hořká.
salzig|Die Suppe ist zu salzig.|Polévka je moc slaná.
roh|Kann man diesen Fisch roh essen?|Dá se ta ryba jíst syrová?
gekocht|Ich esse lieber gekochtes Gemüse.|Radši jím vařenou zeleninu.
satt|Danke, ich bin satt.|Děkuji, už mám dost.
hungrig|Nach dem Sport bin ich immer hungrig.|Po sportu mám vždycky hlad.
durstig|Die Kinder sind durstig.|Děti mají žízeň.
übrig|Ist noch etwas Kuchen übrig?|Zbyl ještě nějaký koláč?
fehlen|In der Klasse fehlen heute drei Schüler.|Ve třídě dnes chybějí tři žáci.
reichen|Reicht das Geld für die Reise?|Stačí ty peníze na cestu?
merken|Ich kann mir die Namen nicht merken.|Nemůžu si zapamatovat ta jména.
lösen|Wir haben das Problem gelöst.|Vyřešili jsme ten problém.
messen|Der Arzt misst meinen Blutdruck.|Lékař mi měří krevní tlak.
wiegen|Das Paket wiegt fünf Kilo.|Ten balík váží pět kilo.
zählen|Das Kind kann schon bis hundert zählen.|Dítě už umí počítat do sta.
rechnen|Wir rechnen mit zwanzig Gästen.|Počítáme s dvaceti hosty.
steigen|Die Preise steigen ständig.|Ceny neustále stoupají.
sinken|Die Temperatur ist unter null gesunken.|Teplota klesla pod nulu.
springen|Der Hund springt über den Zaun.|Pes skáče přes plot.
rennen|Er rannte zum Bus.|Utíkal na autobus.
ziehen|Bitte die Tür ziehen, nicht drücken.|Dveře prosím táhněte, netlačte.
drücken|Drücken Sie den grünen Knopf.|Zmáčkněte zelené tlačítko.
werfen|Wirf den Ball zu mir!|Hoď mi míč!
fangen|Der Torwart hat den Ball gefangen.|Brankář chytil míč.
heben|Ich kann den Koffer nicht heben.|Nemůžu zvednout ten kufr.
schieben|Wir mussten das Auto schieben.|Museli jsme auto tlačit.
drehen|Dreh den Schlüssel nach links.|Otoč klíčem doleva.
folgen|Bitte folgen Sie mir.|Pojďte prosím za mnou.
begleiten|Ich begleite dich zum Bahnhof.|Doprovodím tě na nádraží.
verlassen|Er hat das Haus um sieben Uhr verlassen.|Odešel z domu v sedm hodin.
betreten|Betreten verboten!|Vstup zakázán!
sich bewegen|Du solltest dich mehr bewegen.|Měl by ses víc hýbat.
atmen|Atmen Sie bitte tief ein.|Zhluboka se nadechněte, prosím.
schwitzen|Bei dieser Hitze schwitzt man schnell.|V tomhle horku se člověk rychle zpotí.
frieren|Ich friere, mach bitte das Fenster zu.|Je mi zima, zavři prosím okno.
der Bürgermeister|Der Bürgermeister hat das neue Schwimmbad eröffnet.|Starosta otevřel nové koupaliště.
die Stadtverwaltung|Die Stadtverwaltung ist am Freitag nur vormittags geöffnet.|Městský úřad má v pátek otevřeno jen dopoledne.
die Gemeinde|Unsere Gemeinde hat nur 800 Einwohner.|Naše obec má jen 800 obyvatel.
die Demokratie|In einer Demokratie wählen die Bürger ihre Regierung.|V demokracii si občané volí vládu.
die Partei|Welche Partei hat die Wahl gewonnen?|Která strana vyhrála volby?
das Recht|Jeder hat das Recht auf Bildung.|Každý má právo na vzdělání.
die Pflicht|Es ist meine Pflicht, dir zu helfen.|Je mou povinností ti pomoct.
die Freiheit|Die Freiheit ist ein wichtiger Wert.|Svoboda je důležitá hodnota.
der Frieden|Alle Menschen wünschen sich Frieden.|Všichni lidé si přejí mír.
der Krieg|Mein Großvater hat den Krieg erlebt.|Můj dědeček zažil válku.
die Armut|Die Armut ist in vielen Ländern ein großes Problem.|Chudoba je v mnoha zemích velký problém.
der Reichtum|Reichtum macht nicht immer glücklich.|Bohatství nedělá člověka vždy šťastným.
die Integration|Die Sprache ist wichtig für die Integration.|Jazyk je pro integraci důležitý.
der Ausländer|In der Stadt leben viele Ausländer.|Ve městě žije hodně cizinců.
die Heimat|Tschechien ist meine Heimat.|Česko je můj domov.
die Staatsangehörigkeit|Welche Staatsangehörigkeit haben Sie?|Jakou máte státní příslušnost?
der Wohnsitz|Mein Wohnsitz ist in Brünn.|Moje bydliště je v Brně.
die Aufenthaltserlaubnis|Er hat eine Aufenthaltserlaubnis für zwei Jahre.|Má povolení k pobytu na dva roky.
das Verkehrsmittel|Das Fahrrad ist mein liebstes Verkehrsmittel.|Kolo je můj nejoblíbenější dopravní prostředek.
der Fahrgast|Die Fahrgäste müssen hier aussteigen.|Cestující musí tady vystoupit.
die Strafe|Ohne Ticket muss man eine Strafe zahlen.|Bez jízdenky se platí pokuta.
die Geschwindigkeit|Die Geschwindigkeit in der Stadt ist auf 50 begrenzt.|Rychlost ve městě je omezena na 50.
die Entfernung|Die Entfernung zwischen Prag und Berlin beträgt 350 Kilometer.|Vzdálenost mezi Prahou a Berlínem je 350 kilometrů.
die Strecke|Die Strecke ist wegen Bauarbeiten gesperrt.|Trasa je kvůli stavebním pracím uzavřená.
der Umweg|Wir mussten einen Umweg fahren.|Museli jsme jet objížďkou.
die Baustelle|Vor unserem Haus ist eine Baustelle.|Před naším domem je staveniště.
der Sitzplatz|Im Zug gab es keinen freien Sitzplatz.|Ve vlaku nebylo žádné volné místo k sezení.
der Schalter|Fahrkarten gibt es am Schalter.|Jízdenky jsou k dostání u přepážky.
die Warteschlange|Vor dem Museum war eine lange Warteschlange.|Před muzeem byla dlouhá fronta.
die Öffnungszeiten|Wie sind die Öffnungszeiten der Bibliothek?|Jaká je otevírací doba knihovny?
der Zeitraum|In diesem Zeitraum bin ich im Urlaub.|V tomto období jsem na dovolené.
die Dauer|Die Dauer des Kurses beträgt sechs Monate.|Kurz trvá šest měsíců.
der Zeitpunkt|Jetzt ist nicht der richtige Zeitpunkt.|Teď není ta správná chvíle.
die Fitness|Für meine Fitness gehe ich dreimal pro Woche laufen.|Kvůli kondici chodím třikrát týdně běhat.
der Patient|Der Patient muss noch eine Woche im Krankenhaus bleiben.|Pacient musí zůstat v nemocnici ještě týden.
die Pflege|Die Pflege der alten Mutter kostet viel Zeit.|Péče o starou matku stojí hodně času.
das Pflaster|Hast du ein Pflaster für mich?|Máš pro mě náplast?
die Spritze|Die Ärztin gibt dem Kind eine Spritze.|Lékařka dává dítěti injekci.
der Rat|Danke für deinen guten Rat.|Díky za dobrou radu.
der Hinweis|Danke für den Hinweis!|Díky za upozornění!
die Warnung|Die Polizei hat eine Warnung vor dem Sturm herausgegeben.|Policie vydala varování před bouří.
der Besuch|Am Wochenende bekommen wir Besuch.|O víkendu k nám přijede návštěva.
die Gastfreundschaft|Vielen Dank für eure Gastfreundschaft!|Moc děkujeme za vaši pohostinnost!
das Gefühl|Ich habe ein gutes Gefühl.|Mám dobrý pocit.
die Stimmung|Die Stimmung auf der Party war super.|Nálada na večírku byla skvělá.
die Laune|Heute hat der Chef gute Laune.|Šéf má dnes dobrou náladu.
der Humor|Er hat einen tollen Humor.|Má skvělý smysl pro humor.
die Höflichkeit|Höflichkeit kostet nichts.|Zdvořilost nic nestojí.
die Kritik|Er kann keine Kritik vertragen.|Nesnese kritiku.
das Lob|Ein Lob motiviert die Kinder.|Pochvala děti motivuje.
der Witz|Kennst du einen guten Witz?|Znáš nějaký dobrý vtip?
das Märchen|Die Oma liest den Kindern ein Märchen vor.|Babička čte dětem pohádku.
die Kunst|Sie interessiert sich für moderne Kunst.|Zajímá se o moderní umění.
der Künstler|Der Künstler stellt seine Bilder in Prag aus.|Umělec vystavuje své obrazy v Praze.
das Gedicht|Die Kinder lernen ein Gedicht auswendig.|Děti se učí báseň nazpaměť.
die Bühne|Der Sänger kommt auf die Bühne.|Zpěvák přichází na jeviště.
das Publikum|Das Publikum hat lange applaudiert.|Publikum dlouho tleskalo.
der Schauspieler|Er ist ein bekannter Schauspieler.|Je to známý herec.
die Oper|Wir gehen heute Abend in die Oper.|Dnes večer jdeme do opery.
das Orchester|Das Orchester spielt Werke von Dvořák.|Orchestr hraje Dvořákova díla.
das Instrument|Spielst du ein Instrument?|Hraješ na nějaký nástroj?
das Abenteuer|Die Reise war ein echtes Abenteuer.|Ta cesta byla opravdové dobrodružství.
die Freizeitaktivität|Wandern ist eine beliebte Freizeitaktivität.|Turistika je oblíbená volnočasová aktivita.
die Vorsicht|Vorsicht, Stufe!|Pozor, schod!
vergleichbar|Die Preise sind mit denen in Tschechien vergleichbar.|Ceny jsou srovnatelné s cenami v Česku.
die Bedingung|Ich mache mit, aber nur unter einer Bedingung.|Přidám se, ale jen pod jednou podmínkou.
die Herausforderung|Der neue Job ist eine echte Herausforderung.|Nová práce je skutečná výzva.
die Auswirkung|Die Auswirkungen des Klimawandels sind schon spürbar.|Dopady změny klimatu jsou už znát.
der Einfluss|Freunde haben großen Einfluss auf Jugendliche.|Kamarádi mají na dospívající velký vliv.
die Maßnahme|Die Regierung hat neue Maßnahmen gegen die Inflation beschlossen.|Vláda schválila nová opatření proti inflaci.
der Ansatz|Wir brauchen einen neuen Ansatz für dieses Problem.|Na tenhle problém potřebujeme nový přístup.
die Annahme|Diese Annahme hat sich als falsch erwiesen.|Ten předpoklad se ukázal jako chybný.
die Behauptung|Diese Behauptung ist nicht bewiesen.|To tvrzení není prokázané.
die Begründung|Die Begründung des Urteils ist sehr ausführlich.|Zdůvodnění rozsudku je velmi podrobné.
der Beweis|Es gibt keinen Beweis für seine Schuld.|Pro jeho vinu neexistuje žádný důkaz.
die Schlussfolgerung|Welche Schlussfolgerung ziehen Sie aus den Daten?|Jaký závěr vyvozujete z těch dat?
der Zusammenhang|Es gibt einen Zusammenhang zwischen Schlaf und Gesundheit.|Mezi spánkem a zdravím existuje souvislost.
der Widerspruch|Seine Aussagen stehen im Widerspruch zueinander.|Jeho výpovědi si navzájem odporují.
die Einschätzung|Nach meiner Einschätzung dauert das Projekt ein Jahr.|Podle mého odhadu bude projekt trvat rok.
die Bewertung|Das Hotel hat sehr gute Bewertungen im Internet.|Hotel má na internetu velmi dobrá hodnocení.
die Stellungnahme|Die Firma hat eine offizielle Stellungnahme veröffentlicht.|Firma zveřejnila oficiální stanovisko.
der Kompromiss|Nach langen Gesprächen haben wir einen Kompromiss gefunden.|Po dlouhých rozhovorech jsme našli kompromis.
die Übereinstimmung|In diesem Punkt gibt es eine volle Übereinstimmung.|V tomto bodě panuje naprostá shoda.
die Ablehnung|Der Vorschlag stieß auf Ablehnung.|Návrh narazil na odmítnutí.
die Zustimmung|Für den Vertrag brauchen wir die Zustimmung des Chefs.|Ke smlouvě potřebujeme souhlas šéfa.
der Einwand|Haben Sie noch Einwände?|Máte ještě nějaké námitky?
die Ausnahme|Das ist eine Ausnahme, normalerweise arbeite ich sonntags nicht.|To je výjimka, normálně v neděli nepracuji.
die Tatsache|Die Tatsache, dass er gelogen hat, enttäuscht mich.|Skutečnost, že lhal, mě zklamala.
der Aspekt|Wir müssen auch den finanziellen Aspekt berücksichtigen.|Musíme zohlednit i finanční aspekt.
der Gesichtspunkt|Unter diesem Gesichtspunkt hast du recht.|Z tohoto hlediska máš pravdu.
die Perspektive|Das Studium eröffnet neue Perspektiven.|Studium otevírá nové perspektivy.
das Ausmaß|Das Ausmaß der Schäden ist noch unklar.|Rozsah škod je zatím nejasný.
die Tendenz|Die Tendenz ist steigend.|Tendence je rostoucí.
der Fortschritt|Die Medizin hat große Fortschritte gemacht.|Medicína udělala velký pokrok.
die Veränderung|Die Veränderung war für alle schwer.|Ta změna byla pro všechny těžká.
der Wandel|Die Arbeitswelt befindet sich im Wandel.|Svět práce prochází proměnou.
die Globalisierung|Die Globalisierung hat Vor- und Nachteile.|Globalizace má výhody i nevýhody.
die Digitalisierung|Die Digitalisierung verändert viele Berufe.|Digitalizace mění mnoho povolání.
die Nachhaltigkeit|Viele Kunden achten heute auf Nachhaltigkeit.|Mnoho zákazníků dnes dbá na udržitelnost.
der Verbraucher|Die Verbraucher zahlen am Ende die höheren Preise.|Vyšší ceny nakonec zaplatí spotřebitelé.
die Gleichberechtigung|Die Gleichberechtigung von Männern und Frauen ist im Gesetz verankert.|Rovnoprávnost mužů a žen je zakotvena v zákoně.
die Vielfalt|Die kulturelle Vielfalt der Stadt ist beeindruckend.|Kulturní rozmanitost města je působivá.
die Ungleichheit|Die soziale Ungleichheit wächst.|Sociální nerovnost roste.
die Gerechtigkeit|Viele Menschen kämpfen für soziale Gerechtigkeit.|Mnoho lidí bojuje za sociální spravedlnost.
die Sicherheit|Die Sicherheit der Passagiere hat Vorrang.|Bezpečnost cestujících má přednost.
die Verwaltung|Die Verwaltung arbeitet leider sehr langsam.|Úřady bohužel pracují velmi pomalu.
die Vorschrift|Nach der Vorschrift muss man hier einen Helm tragen.|Podle předpisu se tu musí nosit helma.
die Verordnung|Die neue Verordnung tritt im Juli in Kraft.|Nové nařízení vstoupí v platnost v červenci.
der Beschluss|Der Stadtrat hat einen wichtigen Beschluss gefasst.|Městská rada přijala důležité usnesení.
die Verhandlung|Die Verhandlungen dauerten bis in die Nacht.|Jednání trvala až do noci.
das Abkommen|Die beiden Länder haben ein Abkommen unterzeichnet.|Obě země podepsaly dohodu.
die Vereinbarung|Wir haben eine schriftliche Vereinbarung getroffen.|Uzavřeli jsme písemné ujednání.
die Klausel|Diese Klausel im Vertrag ist unklar.|Tahle klauzule ve smlouvě je nejasná.
der Anspruch|Sie haben Anspruch auf eine Entschädigung.|Máte nárok na odškodnění.
die Haftung|Für Garderobe wird keine Haftung übernommen.|Za odložené věci neručíme.
der Schaden|Die Versicherung zahlt den Schaden.|Pojišťovna škodu uhradí.
der Ersatz|Als Ersatz bekommen Sie ein neues Gerät.|Jako náhradu dostanete nový přístroj.
die Kündigungsfrist|Die Kündigungsfrist beträgt drei Monate.|Výpovědní lhůta je tři měsíce.
der Rechtsanwalt|Ich muss mit meinem Rechtsanwalt sprechen.|Musím si promluvit se svým advokátem.
der Richter|Der Richter hat das Urteil verkündet.|Soudce vyhlásil rozsudek.
das Urteil|Das Urteil ist noch nicht rechtskräftig.|Rozsudek ještě není pravomocný.
die Klage|Er hat Klage gegen seinen Arbeitgeber erhoben.|Podal žalobu na svého zaměstnavatele.
der Datenschutz|Der Datenschutz ist uns sehr wichtig.|Ochrana osobních údajů je pro nás velmi důležitá.
die Bilanz|Die Bilanz des Jahres ist positiv.|Bilance roku je pozitivní.
der Umsatz|Der Umsatz ist im letzten Jahr um zehn Prozent gestiegen.|Obrat loni vzrostl o deset procent.
die Investition|Das neue Gebäude war eine große Investition.|Nová budova byla velká investice.
die Konkurrenz|Die Konkurrenz auf dem Markt ist sehr stark.|Konkurence na trhu je velmi silná.
der Wettbewerbsvorteil|Unser Service ist ein klarer Wettbewerbsvorteil.|Náš servis je jasná konkurenční výhoda.
die Nachfrage|Die Nachfrage nach Elektroautos steigt.|Poptávka po elektromobilech roste.
der Lieferant|Wir haben den Lieferanten gewechselt.|Změnili jsme dodavatele.
der Auftraggeber|Der Auftraggeber ist mit dem Ergebnis zufrieden.|Zadavatel je s výsledkem spokojený.
die Strategie|Die Firma braucht eine neue Strategie.|Firma potřebuje novou strategii.
die Führungskraft|Gute Führungskräfte hören ihren Mitarbeitern zu.|Dobří vedoucí naslouchají svým zaměstnancům.
das Personal|Das Personal im Krankenhaus ist überlastet.|Personál v nemocnici je přetížený.
die Belastung|Die Belastung im Job ist sehr hoch.|Zátěž v práci je velmi vysoká.
die Leistung|Ihre Leistung in diesem Jahr war hervorragend.|Váš výkon v tomto roce byl vynikající.
die Effizienz|Die neue Software erhöht die Effizienz.|Nový software zvyšuje efektivitu.
die Kompetenz|Soziale Kompetenz ist in diesem Beruf sehr wichtig.|Sociální kompetence je v tomto povolání velmi důležitá.
die Zuständigkeit|Das liegt nicht in meiner Zuständigkeit.|To není v mé kompetenci.
die Verantwortlichkeit|Die Verantwortlichkeiten im Team müssen klar sein.|Odpovědnosti v týmu musí být jasné.
die Beförderung|Nach drei Jahren bekam sie eine Beförderung.|Po třech letech byla povýšena.
die Karriere|Er hat eine erfolgreiche Karriere als Arzt gemacht.|Udělal úspěšnou kariéru lékaře.
die Fortbildung|Die Fortbildung findet online statt.|Školení probíhá online.
die Arbeitsbedingungen|Die Arbeitsbedingungen haben sich verbessert.|Pracovní podmínky se zlepšily.
die Gewerkschaft|Die Gewerkschaft fordert höhere Löhne.|Odbory požadují vyšší mzdy.
der Streik|Wegen des Streiks fallen viele Flüge aus.|Kvůli stávce se ruší mnoho letů.
die Selbstständigkeit|Der Schritt in die Selbstständigkeit war nicht leicht.|Krok k samostatnému podnikání nebyl snadný.
die Existenz|Die Krise bedroht die Existenz vieler kleiner Firmen.|Krize ohrožuje existenci mnoha malých firem.
die Forschungsergebnisse|Die Forschungsergebnisse werden nächste Woche veröffentlicht.|Výsledky výzkumu budou zveřejněny příští týden.
die Studie|Laut einer neuen Studie schlafen Jugendliche zu wenig.|Podle nové studie mladí lidé spí příliš málo.
die Theorie|In der Theorie klingt das gut, aber in der Praxis ist es schwierig.|Teoreticky to zní dobře, ale v praxi je to těžké.
die Methode|Diese Methode hat sich bewährt.|Tato metoda se osvědčila.
die Analyse|Die Analyse der Daten dauert noch eine Woche.|Analýza dat potrvá ještě týden.
die Quelle|Bitte geben Sie immer die Quelle an.|Vždy prosím uveďte zdroj.
das Zitat|Das Zitat stammt von Goethe.|Ten citát pochází od Goetha.
die Abschlussarbeit|Ich schreibe meine Abschlussarbeit über Migration.|Píšu závěrečnou práci o migraci.
der Abschnitt|Lesen Sie bitte den zweiten Abschnitt.|Přečtěte si prosím druhý oddíl.
die Zusammenfassung|Schreiben Sie eine kurze Zusammenfassung des Textes.|Napište krátké shrnutí textu.
die Einleitung|In der Einleitung stellt der Autor das Thema vor.|V úvodu autor představuje téma.
der Schluss|Am Schluss des Artikels steht eine Empfehlung.|Na závěr článku je doporučení.
der Begriff|Diesen Begriff kenne ich nicht.|Tenhle pojem neznám.
die Definition|Gibt es eine genaue Definition dafür?|Existuje pro to přesná definice?
die Fachsprache|Die medizinische Fachsprache ist schwer zu verstehen.|Lékařská terminologie je těžko srozumitelná.
das Bewusstsein|Das Bewusstsein für Umweltschutz ist gewachsen.|Povědomí o ochraně životního prostředí vzrostlo.
die Wahrnehmung|Die Wahrnehmung von Farben ist bei jedem Menschen anders.|Vnímání barev je u každého člověka jiné.
die Vorstellungskraft|Kinder haben eine große Vorstellungskraft.|Děti mají velkou představivost.
die Überzeugung|Er hat aus Überzeugung so gehandelt.|Jednal tak z přesvědčení.
das Vorurteil|Wir sollten keine Vorurteile gegenüber anderen Kulturen haben.|Neměli bychom mít předsudky vůči jiným kulturám.
die Erwartung|Das Ergebnis hat unsere Erwartungen übertroffen.|Výsledek předčil naše očekávání.
die Befürchtung|Meine Befürchtungen haben sich zum Glück nicht bestätigt.|Moje obavy se naštěstí nepotvrdily.
die Neigung|Er hat eine Neigung zur Übertreibung.|Má sklon přehánět.
die Gewissheit|Jetzt haben wir endlich Gewissheit.|Teď už konečně máme jistotu.
die Unsicherheit|Die Unsicherheit auf dem Arbeitsmarkt ist groß.|Nejistota na trhu práce je velká.
das Selbstbewusstsein|Durch den Sport hat sie mehr Selbstbewusstsein bekommen.|Díky sportu získala víc sebevědomí.
die Anerkennung|Sie verdient Anerkennung für ihre Arbeit.|Zaslouží si uznání za svou práci.
die Rücksicht|Bitte nehmen Sie Rücksicht auf die Nachbarn.|Berte prosím ohled na sousedy.
die Toleranz|Toleranz ist die Grundlage des Zusammenlebens.|Tolerance je základem soužití.
die Solidarität|Nach der Flut zeigten die Menschen große Solidarität.|Po povodni lidé projevili velkou solidaritu.
die Zuneigung|Kinder brauchen viel Zuneigung.|Děti potřebují hodně náklonnosti.
die Eifersucht|Eifersucht kann eine Beziehung zerstören.|Žárlivost může zničit vztah.
die Einsamkeit|Viele ältere Menschen leiden unter Einsamkeit.|Mnoho starších lidí trpí samotou.
die Auseinandersetzung|Es kam zu einer heftigen Auseinandersetzung.|Došlo k prudkému sporu.
das Missverständnis|Das war nur ein Missverständnis.|To bylo jen nedorozumění.
verhandeln|Wir verhandeln noch über den Preis.|O ceně ještě vyjednáváme.
abschließen|Wir haben den Vertrag gestern abgeschlossen.|Smlouvu jsme uzavřeli včera.
haften|Eltern haften für ihre Kinder.|Rodiče ručí za své děti.
erstatten|Die Kosten werden Ihnen erstattet.|Náklady vám budou proplaceny.
investieren|Die Firma investiert viel in Forschung.|Firma hodně investuje do výzkumu.
finanzieren|Wie finanzierst du dein Studium?|Jak financuješ svoje studium?
ermöglichen|Das Stipendium ermöglicht mir ein Jahr im Ausland.|Stipendium mi umožňuje rok v zahraničí.
beeinflussen|Werbung beeinflusst unser Kaufverhalten.|Reklama ovlivňuje naše nákupní chování.
bewirken|Kleine Veränderungen können viel bewirken.|Malé změny mohou hodně způsobit.
verursachen|Der Sturm hat große Schäden verursacht.|Bouře způsobila velké škody.
beitragen|Jeder kann zum Umweltschutz beitragen.|Každý může přispět k ochraně životního prostředí.
bevorzugen|Ich bevorzuge Zugreisen.|Upřednostňuji cestování vlakem.
betonen|Der Minister betonte die Bedeutung der Bildung.|Ministr zdůraznil význam vzdělání.
hervorheben|Ich möchte besonders die gute Zusammenarbeit hervorheben.|Chtěl bych zvlášť vyzdvihnout dobrou spolupráci.
erwähnen|Er hat das Problem mit keinem Wort erwähnt.|O tom problému se ani slovem nezmínil.
darstellen|Die Grafik stellt die Entwicklung der Preise dar.|Graf znázorňuje vývoj cen.
beurteilen|Das kann ich nicht beurteilen.|To nedokážu posoudit.
bewerten|Die Lehrerin bewertet die Aufsätze nach klaren Kriterien.|Učitelka hodnotí slohové práce podle jasných kritérií.
einschätzen|Er hat die Situation falsch eingeschätzt.|Situaci špatně odhadl.
abwägen|Wir müssen die Vor- und Nachteile abwägen.|Musíme zvážit výhody a nevýhody.
berücksichtigen|Bei der Planung müssen wir auch die Kosten berücksichtigen.|Při plánování musíme zohlednit i náklady.
vernachlässigen|Er hat seine Gesundheit lange vernachlässigt.|Dlouho zanedbával své zdraví.
voraussetzen|Für diesen Kurs werden Grundkenntnisse vorausgesetzt.|Pro tento kurz se předpokládají základní znalosti.
bezweifeln|Ich bezweifle, dass er pünktlich kommt.|Pochybuji, že přijde včas.
widerlegen|Die Studie widerlegt diese These.|Studie tuto tezi vyvrací.
nachweisen|Man konnte ihm nichts nachweisen.|Nedalo se mu nic prokázat.
belegen|Die Zahlen belegen den Erfolg des Projekts.|Čísla dokládají úspěch projektu.
zusammenfassen|Kannst du den Artikel kurz zusammenfassen?|Můžeš ten článek krátce shrnout?
analysieren|Wir analysieren die Ergebnisse der Umfrage.|Analyzujeme výsledky průzkumu.
forschen|Sie forscht seit Jahren über Krebs.|Už léta bádá o rakovině.
erforschen|Das Universum ist noch kaum erforscht.|Vesmír je stále téměř neprozkoumaný.
definieren|Wie würden Sie Erfolg definieren?|Jak byste definoval úspěch?
zitieren|Er zitiert gern berühmte Philosophen.|Rád cituje slavné filozofy.
anwenden|Wie kann man diese Regel anwenden?|Jak se dá toto pravidlo použít?
umsetzen|Jetzt müssen wir den Plan umsetzen.|Teď musíme plán uskutečnit.
durchführen|Die Umfrage wurde im Mai durchgeführt.|Průzkum byl proveden v květnu.
gewährleisten|Wir gewährleisten eine schnelle Lieferung.|Zaručujeme rychlé dodání.
optimieren|Wir wollen die Abläufe in der Firma optimieren.|Chceme optimalizovat procesy ve firmě.
delegieren|Ein guter Chef kann Aufgaben delegieren.|Dobrý šéf umí delegovat úkoly.
koordinieren|Sie koordiniert die Arbeit der verschiedenen Abteilungen.|Koordinuje práci různých oddělení.
beauftragen|Wir haben eine Agentur mit der Werbung beauftragt.|Reklamou jsme pověřili agenturu.
befördern|Sie wurde zur Abteilungsleiterin befördert.|Byla povýšena na vedoucí oddělení.
einstellen|Die Firma will zehn neue Mitarbeiter einstellen.|Firma chce přijmout deset nových zaměstnanců.
entlassen|Wegen der Krise wurden viele Mitarbeiter entlassen.|Kvůli krizi bylo propuštěno mnoho zaměstnanců.
bewältigen|Diese Aufgabe kann ich allein nicht bewältigen.|Tenhle úkol sám nezvládnu.
anpassen|Wir müssen die Preise an den Markt anpassen.|Musíme přizpůsobit ceny trhu.
sich anpassen|Kinder passen sich schnell an neue Situationen an.|Děti se rychle přizpůsobují novým situacím.
sich durchsetzen|Sie konnte sich mit ihrer Idee durchsetzen.|Se svým nápadem se dokázala prosadit.
sich einsetzen|Er setzt sich für den Schutz der Tiere ein.|Angažuje se v ochraně zvířat.
sich engagieren|Sie engagiert sich ehrenamtlich im Sportverein.|Dobrovolně se angažuje ve sportovním klubu.
fördern|Die Stadt fördert junge Künstler.|Město podporuje mladé umělce.
verbreiten|Falsche Nachrichten verbreiten sich im Internet schnell.|Falešné zprávy se na internetu šíří rychle.
verringern|Wir müssen den Energieverbrauch verringern.|Musíme snížit spotřebu energie.
vermeiden|Diesen Fehler hätte man vermeiden können.|Této chybě se dalo vyhnout.
bekämpfen|Die Polizei bekämpft die Kriminalität.|Policie bojuje proti kriminalitě.
gefährden|Rauchen gefährdet die Gesundheit.|Kouření ohrožuje zdraví.
bedrohen|Viele Tierarten sind vom Aussterben bedroht.|Mnoho živočišných druhů je ohroženo vyhynutím.
regeln|Das Gesetz regelt die Rechte der Mieter.|Zákon upravuje práva nájemníků.
festlegen|Wir müssen noch einen Termin festlegen.|Ještě musíme stanovit termín.
vorschreiben|Das Gesetz schreibt eine Pause nach sechs Stunden Arbeit vor.|Zákon předepisuje přestávku po šesti hodinách práce.
verpflichten|Der Vertrag verpflichtet uns zur Geheimhaltung.|Smlouva nás zavazuje k mlčenlivosti.
sich auswirken|Der Stress wirkt sich auf die Gesundheit aus.|Stres má dopad na zdraví.
sich ergeben|Aus der Diskussion haben sich neue Fragen ergeben.|Z diskuze vyplynuly nové otázky.
sich herausstellen|Es stellte sich heraus, dass er recht hatte.|Ukázalo se, že měl pravdu.
zurückführen|Den Unfall kann man auf menschliches Versagen zurückführen.|Nehodu lze připsat lidskému selhání.
überwiegen|Die Vorteile überwiegen die Nachteile.|Výhody převažují nad nevýhodami.
übertreiben|Du übertreibst mal wieder!|Zase přeháníš!
andeuten|Er hat angedeutet, dass er die Firma verlassen will.|Naznačil, že chce z firmy odejít.
vorwerfen|Sie wirft ihm vor, dass er nie zuhört.|Vyčítá mu, že nikdy neposlouchá.
verteidigen|Der Anwalt verteidigt seinen Mandanten.|Advokát hájí svého klienta.
überreden|Er hat mich überredet, mitzukommen.|Přemluvil mě, abych šel s ním.
ermutigen|Meine Lehrerin hat mich ermutigt, Medizin zu studieren.|Učitelka mě povzbudila ke studiu medicíny.
respektieren|Wir respektieren Ihre Entscheidung.|Respektujeme vaše rozhodnutí.
schätzen|Ich schätze deine Ehrlichkeit sehr.|Velmi si vážím tvé upřímnosti.
bewundern|Ich bewundere ihren Mut.|Obdivuji její odvahu.
beneiden|Ich beneide dich um deinen Job.|Závidím ti tvoji práci.
verzeihen|Kannst du mir verzeihen?|Můžeš mi odpustit?
sich versöhnen|Nach dem Streit haben sie sich wieder versöhnt.|Po hádce se zase usmířili.
nachgeben|Am Ende hat er nachgegeben.|Nakonec ustoupil.
verzichten|Ich verzichte diesen Monat auf Süßigkeiten.|Tento měsíc se vzdávám sladkostí.
sich verlassen|Auf ihn kann man sich immer verlassen.|Na něj se člověk může vždycky spolehnout.
zweifeln|Ich zweifle an seiner Ehrlichkeit.|Pochybuji o jeho upřímnosti.
begreifen|Ich kann einfach nicht begreifen, warum er das gemacht hat.|Prostě nechápu, proč to udělal.
wahrnehmen|Viele Menschen nehmen den Lärm gar nicht mehr wahr.|Mnoho lidí hluk už vůbec nevnímá.
sich konzentrieren|Bei diesem Lärm kann ich mich nicht konzentrieren.|V tomhle hluku se nemůžu soustředit.
sich auskennen|Kennst du dich mit Computern aus?|Vyznáš se v počítačích?
sich irren|Da irrst du dich.|V tom se mýlíš.
nachhaltig|Wir setzen auf nachhaltige Produkte.|Sázíme na udržitelné výrobky.
umweltfreundlich|Das Fahrrad ist ein umweltfreundliches Verkehrsmittel.|Kolo je ekologický dopravní prostředek.
wirtschaftlich|Die wirtschaftliche Lage hat sich verbessert.|Hospodářská situace se zlepšila.
gesellschaftlich|Das ist ein wichtiges gesellschaftliches Thema.|To je důležité společenské téma.
politisch|Sie ist politisch sehr aktiv.|Je politicky velmi aktivní.
rechtlich|Das ist rechtlich nicht erlaubt.|To není právně dovoleno.
finanziell|Meine Eltern unterstützen mich finanziell.|Rodiče mě finančně podporují.
beruflich|Ich bin beruflich oft in Deutschland.|Pracovně jsem často v Německu.
zuständig|Wer ist hier für Beschwerden zuständig?|Kdo je tady příslušný pro stížnosti?
offensichtlich|Offensichtlich hat er die Nachricht nicht bekommen.|Zjevně tu zprávu nedostal.
eindeutig|Das Ergebnis ist eindeutig.|Výsledek je jednoznačný.
umstritten|Das neue Gesetz ist sehr umstritten.|Nový zákon je velmi sporný.
fragwürdig|Seine Methoden sind fragwürdig.|Jeho metody jsou pochybné.
wesentlich|Das ist ein wesentlicher Unterschied.|To je podstatný rozdíl.
entscheidend|Das war der entscheidende Moment im Spiel.|To byl rozhodující okamžik zápasu.
erheblich|Die Kosten sind erheblich gestiegen.|Náklady značně vzrostly.
gering|Das Risiko ist gering.|Riziko je nepatrné.
zahlreich|Zahlreiche Besucher kamen zur Eröffnung.|Na otevření přišli četní návštěvníci.
vorhanden|Ist ein Parkplatz vorhanden?|Je k dispozici parkoviště?
vorläufig|Das ist nur eine vorläufige Lösung.|To je jen prozatímní řešení.
endgültig|Die Entscheidung ist endgültig.|Rozhodnutí je konečné.
dauerhaft|Wir suchen eine dauerhafte Lösung.|Hledáme trvalé řešení.
vorübergehend|Das Geschäft ist vorübergehend geschlossen.|Obchod je dočasně zavřený.
zeitgemäß|Das Design ist nicht mehr zeitgemäß.|Ten design už není moderní.
veraltet|Die Software ist völlig veraltet.|Ten software je úplně zastaralý.
effizient|Wir müssen effizienter arbeiten.|Musíme pracovat efektivněji.
flexibel|Ich bin zeitlich flexibel.|Časově jsem flexibilní.
anspruchsvoll|Die Prüfung ist sehr anspruchsvoll.|Zkouška je velmi náročná.
überzeugend|Seine Argumente waren überzeugend.|Jeho argumenty byly přesvědčivé.
sachlich|Bitte bleiben Sie sachlich.|Zůstaňte prosím věcný.
objektiv|Ein Journalist sollte objektiv berichten.|Novinář by měl informovat objektivně.
subjektiv|Das ist eine sehr subjektive Meinung.|To je velmi subjektivní názor.
kritisch|Man sollte Informationen aus dem Internet kritisch prüfen.|Informace z internetu by se měly kriticky ověřovat.
tolerant|Meine Eltern sind sehr tolerant.|Moji rodiče jsou velmi tolerantní.
rücksichtsvoll|Er ist ein rücksichtsvoller Autofahrer.|Je to ohleduplný řidič.
selbstbewusst|Sie tritt sehr selbstbewusst auf.|Vystupuje velmi sebevědomě.
zurückhaltend|Am Anfang war er sehr zurückhaltend.|Na začátku byl velmi zdrženlivý.
aufmerksam|Die Schüler hören aufmerksam zu.|Žáci pozorně poslouchají.
hilfsbereit|Die Nachbarn sind sehr hilfsbereit.|Sousedé jsou velmi ochotní pomoct.
gewissenhaft|Sie erledigt ihre Arbeit sehr gewissenhaft.|Svou práci dělá velmi svědomitě.
ehrgeizig|Er ist sehr ehrgeizig und will Karriere machen.|Je velmi ctižádostivý a chce udělat kariéru.
kreativ|Für diesen Job muss man kreativ sein.|Pro tuhle práci musí být člověk kreativní.
vielseitig|Sie ist eine vielseitige Künstlerin.|Je to všestranná umělkyně.
belastbar|Wir suchen einen belastbaren Mitarbeiter.|Hledáme zaměstnance odolného vůči zátěži.
erschöpft|Nach der langen Reise war ich völlig erschöpft.|Po dlouhé cestě jsem byl úplně vyčerpaný.
verzweifelt|Er war verzweifelt, weil er keine Arbeit fand.|Byl zoufalý, protože nemohl najít práci.
erleichtert|Ich war erleichtert, als ich das Ergebnis hörte.|Ulevilo se mi, když jsem uslyšel výsledek.
dankbar|Ich bin dir sehr dankbar für deine Unterstützung.|Jsem ti velmi vděčný za tvou podporu.
empfindlich|Meine Haut ist sehr empfindlich.|Mám velmi citlivou pleť.
bedeutend|Er war ein bedeutender Wissenschaftler.|Byl to významný vědec.
dementsprechend|Er hat wenig geschlafen und war dementsprechend müde.|Málo spal, a podle toho byl unavený.
folglich|Der Zug hatte Verspätung, folglich habe ich den Anschluss verpasst.|Vlak měl zpoždění, a v důsledku toho mi ujel přípoj.
infolgedessen|Es hat stark geregnet, infolgedessen wurde das Spiel abgesagt.|Silně pršelo, a následkem toho byl zápas zrušen.
dennoch|Die Aufgabe war schwer, dennoch hat sie es geschafft.|Úkol byl těžký, přesto to zvládla.
allerdings|Das Hotel ist schön, allerdings etwas teuer.|Hotel je hezký, ovšem trochu drahý.
jedoch|Wir wollten fahren, das Wetter war jedoch zu schlecht.|Chtěli jsme jet, počasí však bylo příliš špatné.
zumindest|Du könntest zumindest anrufen.|Mohl bys aspoň zavolat.
überhaupt|Hast du überhaupt Zeit?|Máš vůbec čas?
tatsächlich|Er ist tatsächlich gekommen.|Skutečně přišel.
vermutlich|Vermutlich hat er den Termin vergessen.|Pravděpodobně na schůzku zapomněl.
offenbar|Offenbar ist niemand zu Hause.|Zřejmě nikdo není doma.
keineswegs|Das ist keineswegs selbstverständlich.|To v žádném případě není samozřejmé.
durchaus|Das ist durchaus möglich.|To je naprosto možné.
ohnehin|Ich muss ohnehin in die Stadt, ich kann dich mitnehmen.|Do města stejně musím, můžu tě vzít s sebou.
zunehmend|Die Situation wird zunehmend schwierig.|Situace je stále obtížnější.
weitgehend|Die Arbeiten sind weitgehend abgeschlossen.|Práce jsou do značné míry dokončeny.
hingegen|Mein Bruder liebt Sport, ich hingegen lese lieber.|Můj bratr miluje sport, já naproti tomu raději čtu.
schließlich|Schließlich haben wir uns doch geeinigt.|Nakonec jsme se přece jen dohodli.
anschließend|Zuerst essen wir, anschließend gehen wir ins Kino.|Nejdřív se najíme, potom půjdeme do kina.
mittlerweile|Mittlerweile habe ich mich an die Stadt gewöhnt.|Už jsem si na město zvykl.
künftig|Künftig werden wir die Rechnungen per E-Mail schicken.|V budoucnu budeme faktury posílat e-mailem.
bislang|Bislang hat sich niemand gemeldet.|Dosud se nikdo neozval.
aufgrund|Aufgrund des Wetters wurde der Flug gestrichen.|Kvůli počasí byl let zrušen.
angesichts|Angesichts der hohen Preise kaufen viele weniger ein.|Vzhledem k vysokým cenám mnoho lidí nakupuje méně.
bezüglich|Bezüglich Ihrer Anfrage melden wir uns morgen.|Ohledně vašeho dotazu se ozveme zítra.
hinsichtlich|Hinsichtlich der Kosten gibt es noch Fragen.|S ohledem na náklady jsou ještě otázky.
mithilfe|Mithilfe einer App lerne ich Vokabeln.|Pomocí aplikace se učím slovíčka.
infolge|Infolge des Unfalls war die Straße gesperrt.|V důsledku nehody byla silnice uzavřená.
zugunsten|Das Konzert findet zugunsten krebskranker Kinder statt.|Koncert se koná ve prospěch dětí s rakovinou.
anstatt|Anstatt zu arbeiten, sieht er fern.|Místo aby pracoval, dívá se na televizi.
gemäß|Gemäß dem Vertrag müssen Sie drei Monate vorher kündigen.|Podle smlouvy musíte vypovědět tři měsíce předem.
sofern|Sofern nichts dazwischenkommt, komme ich morgen.|Pokud se nic nestane, přijdu zítra.
indem|Man lernt eine Sprache am besten, indem man sie spricht.|Jazyk se člověk nejlépe naučí tím, že jím mluví.
sodass|Es regnete stark, sodass wir zu Hause blieben.|Silně pršelo, takže jsme zůstali doma.
wohingegen|Er spart jeden Cent, wohingegen sie gern Geld ausgibt.|On šetří každý cent, zatímco ona ráda utrácí.
zumal|Ich komme nicht mit, zumal ich noch arbeiten muss.|Nepůjdu s vámi, zvlášť když ještě musím pracovat.
die Ressource|Wasser ist eine wertvolle Ressource.|Voda je cenný zdroj.
der Rohstoff|Öl ist ein wichtiger Rohstoff.|Ropa je důležitá surovina.
die Emission|Die Emissionen müssen bis 2030 deutlich sinken.|Emise musí do roku 2030 výrazně klesnout.
der Treibhauseffekt|Der Treibhauseffekt führt zur Erwärmung der Erde.|Skleníkový efekt vede k oteplování Země.
die Erwärmung|Die Erwärmung der Meere bedroht viele Tiere.|Oteplování moří ohrožuje mnoho živočichů.
der Umweltschutz|Umweltschutz beginnt im Alltag.|Ochrana životního prostředí začíná v každodenním životě.
die Artenvielfalt|Die Artenvielfalt geht weltweit zurück.|Biodiverzita celosvětově ubývá.
die Dürre|Wegen der Dürre war die Ernte schlecht.|Kvůli suchu byla úroda špatná.
die Überschwemmung|Nach dem Regen kam es zu Überschwemmungen.|Po dešti došlo k povodním.
die Katastrophe|Das Erdbeben war eine Katastrophe für das Land.|Zemětřesení bylo pro zemi katastrofou.
die Verschwendung|Das ist eine Verschwendung von Lebensmitteln.|To je plýtvání potravinami.
der Verbrauch|Der Verbrauch von Strom ist im Winter höher.|Spotřeba elektřiny je v zimě vyšší.
die Solarenergie|Wir nutzen Solarenergie auf unserem Dach.|Na naší střeše využíváme solární energii.
die Windkraft|Norddeutschland setzt stark auf Windkraft.|Severní Německo silně sází na větrnou energii.
das Kraftwerk|Das alte Kraftwerk wird geschlossen.|Stará elektrárna bude uzavřena.
die Infrastruktur|Die Infrastruktur auf dem Land muss verbessert werden.|Infrastrukturu na venkově je třeba zlepšit.
der Wohlstand|Der Wohlstand ist nicht gerecht verteilt.|Blahobyt není spravedlivě rozdělen.
die Lebensqualität|Die Lebensqualität in dieser Stadt ist sehr hoch.|Kvalita života v tomto městě je velmi vysoká.
die Arbeitslosenquote|Die Arbeitslosenquote liegt bei fünf Prozent.|Míra nezaměstnanosti je pět procent.
die Inflation|Wegen der Inflation ist alles teurer geworden.|Kvůli inflaci se všechno zdražilo.
die Krise|Viele Firmen haben die Krise gut überstanden.|Mnoho firem přečkalo krizi dobře.
der Aufschwung|Nach der Krise kam ein wirtschaftlicher Aufschwung.|Po krizi přišel hospodářský vzestup.
das Wachstum|Das Wachstum der Wirtschaft ist langsamer geworden.|Růst ekonomiky se zpomalil.
die Zuwanderung|Die Zuwanderung ist ein wichtiges politisches Thema.|Přistěhovalectví je důležité politické téma.
die Auswanderung|Im 19. Jahrhundert gab es eine große Auswanderung nach Amerika.|V 19. století došlo k velkému vystěhovalectví do Ameriky.
die Minderheit|Die Rechte von Minderheiten müssen geschützt werden.|Práva menšin musí být chráněna.
die Mehrheit|Die Mehrheit der Bürger ist für das Projekt.|Většina občanů je pro projekt.
die Abstimmung|Die Abstimmung findet am Sonntag statt.|Hlasování se koná v neděli.
das Parlament|Das Parlament hat das Gesetz beschlossen.|Parlament zákon schválil.
der Abgeordnete|Der Abgeordnete hat eine Rede im Parlament gehalten.|Poslanec pronesl projev v parlamentu.
die Verfassung|Die Verfassung garantiert die Grundrechte.|Ústava zaručuje základní práva.
die Behörden|Die Behörden haben vor dem Sturm gewarnt.|Úřady varovaly před bouří.
die Bürokratie|Die Bürokratie macht vieles kompliziert.|Byrokracie spoustu věcí komplikuje.
das Ehrenamt|Sie hat ein Ehrenamt im Tierheim.|Dobrovolně pomáhá v útulku.
die Spende|Vielen Dank für Ihre Spende!|Mnohokrát děkujeme za váš dar!
die Hilfsorganisation|Die Hilfsorganisation bringt Wasser in das Krisengebiet.|Humanitární organizace přiváží vodu do krizové oblasti.
die Öffentlichkeit|Der Bericht wurde der Öffentlichkeit vorgestellt.|Zpráva byla představena veřejnosti.
die Pressefreiheit|Die Pressefreiheit ist ein Grundpfeiler der Demokratie.|Svoboda tisku je pilířem demokracie.
die Meinungsfreiheit|Meinungsfreiheit bedeutet nicht, dass man alles sagen darf.|Svoboda projevu neznamená, že člověk smí říct cokoli.
die Zensur|In manchen Ländern gibt es noch Zensur.|V některých zemích stále existuje cenzura.
die Berichterstattung|Die Berichterstattung über das Thema war einseitig.|Zpravodajství o tom tématu bylo jednostranné.
die Schlagzeile|Die Nachricht machte Schlagzeilen.|Ta zpráva se dostala do titulků.
der Leitartikel|Der Leitartikel kritisiert die Regierung.|Úvodník kritizuje vládu.
die Glaubwürdigkeit|Der Skandal hat seine Glaubwürdigkeit beschädigt.|Skandál poškodil jeho věrohodnost.
die Falschmeldung|Im Internet verbreiten sich Falschmeldungen sehr schnell.|Na internetu se falešné zprávy šíří velmi rychle.
der Beitrag|Ihr Beitrag in der Diskussion war sehr wertvoll.|Váš příspěvek do diskuze byl velmi cenný.
die Reichweite|Der Kanal hat eine große Reichweite.|Ten kanál má velký dosah.
der Nutzer|Die App hat bereits eine Million Nutzer.|Aplikace má už milion uživatelů.
die Anwendung|Die Anwendung ist kostenlos.|Aplikace je zdarma.
die Künstliche Intelligenz|Die Künstliche Intelligenz verändert viele Branchen.|Umělá inteligence mění mnoho odvětví.
der Algorithmus|Der Algorithmus entscheidet, welche Beiträge wir sehen.|Algoritmus rozhoduje, které příspěvky vidíme.
die Daten|Ihre Daten werden nicht an Dritte weitergegeben.|Vaše údaje nebudou předány třetím stranám.
die Sicherheitslücke|Das Update schließt eine wichtige Sicherheitslücke.|Aktualizace odstraňuje důležitou bezpečnostní mezeru.
die Verschlüsselung|Die Nachrichten sind durch Verschlüsselung geschützt.|Zprávy jsou chráněny šifrováním.
die Erfindung|Der Buchdruck war eine bahnbrechende Erfindung.|Knihtisk byl převratný vynález.
die Innovation|Die Firma ist bekannt für ihre Innovationen.|Firma je známá svými inovacemi.
die Automatisierung|Die Automatisierung ersetzt viele einfache Tätigkeiten.|Automatizace nahrazuje mnoho jednoduchých činností.
der Bildschirmarbeitsplatz|Am Bildschirmarbeitsplatz sollte man regelmäßig Pausen machen.|Při práci s počítačem by se měly dělat pravidelné přestávky.
die Vorsorge|Regelmäßige Vorsorge beim Arzt ist wichtig.|Pravidelná preventivní prohlídka u lékaře je důležitá.
die Impfung|Die Impfung schützt vor der Grippe.|Očkování chrání před chřipkou.
die Nebenwirkung|Das Medikament hat kaum Nebenwirkungen.|Ten lék nemá téměř žádné vedlejší účinky.
die Beschwerden|Seit wann haben Sie diese Beschwerden?|Odkdy máte tyto potíže?
die Diagnose|Der Arzt hat die Diagnose bestätigt.|Lékař diagnózu potvrdil.
die Therapie|Die Therapie hat ihm sehr geholfen.|Terapie mu velmi pomohla.
die Genesung|Wir wünschen Ihnen eine schnelle Genesung.|Přejeme vám rychlé uzdravení.
die Krankenkasse|Die Krankenkasse übernimmt die Kosten.|Zdravotní pojišťovna uhradí náklady.
die Sucht|Spielsucht ist eine ernste Krankheit.|Závislost na hazardu je vážná nemoc.
das Übergewicht|Übergewicht kann zu vielen Krankheiten führen.|Nadváha může vést k mnoha nemocem.
der Schlafmangel|Schlafmangel schadet der Konzentration.|Nedostatek spánku škodí soustředění.
die Erschöpfung|Nach dem Marathon war die Erschöpfung groß.|Po maratonu bylo vyčerpání velké.
das Wohlbefinden|Bewegung steigert das Wohlbefinden.|Pohyb zlepšuje celkovou pohodu.
die Psyche|Stress belastet die Psyche.|Stres zatěžuje psychiku.
das Selbstwertgefühl|Lob stärkt das Selbstwertgefühl der Kinder.|Pochvala posiluje sebeúctu dětí.
die Persönlichkeit|Sie hat eine starke Persönlichkeit.|Má silnou osobnost.
die Motivation|Mir fehlt heute die Motivation.|Dnes mi chybí motivace.
die Konzentration|Für diese Arbeit braucht man viel Konzentration.|Na tuhle práci je potřeba hodně soustředění.
die Aufmerksamkeit|Vielen Dank für Ihre Aufmerksamkeit.|Děkuji za pozornost.
die Kreativität|In der Werbung ist Kreativität gefragt.|V reklamě je žádaná kreativita.
die Neugier|Aus Neugier habe ich das Buch gelesen.|Ze zvědavosti jsem tu knihu přečetl.
die Vernunft|Hör auf die Stimme der Vernunft!|Poslechni hlas rozumu!
der Verstand|Hast du den Verstand verloren?|Přišel jsi o rozum?
das Gewissen|Ich habe ein schlechtes Gewissen.|Mám špatné svědomí.
die Moral|Die Moral der Geschichte ist klar.|Ponaučení z toho příběhu je jasné.
der Wert|Ehrlichkeit ist für mich ein wichtiger Wert.|Upřímnost je pro mě důležitá hodnota.
das Prinzip|Aus Prinzip esse ich kein Fleisch.|Z principu nejím maso.
das Ideal|Er lebt nach seinen Idealen.|Žije podle svých ideálů.
der Zweck|Zu welchem Zweck brauchen Sie die Daten?|K jakému účelu potřebujete ty údaje?
die Absprache|Nach Absprache mit dem Chef können Sie früher gehen.|Po domluvě se šéfem můžete odejít dřív.
die Rückmeldung|Vielen Dank für Ihre Rückmeldung.|Děkujeme za vaši zpětnou vazbu.
die Anfrage|Wir haben Ihre Anfrage erhalten.|Váš dotaz jsme obdrželi.
die Mahnung|Ich habe eine Mahnung bekommen, weil ich die Rechnung vergessen habe.|Dostal jsem upomínku, protože jsem zapomněl zaplatit fakturu.
der Vertragspartner|Beide Vertragspartner müssen unterschreiben.|Obě smluvní strany musí podepsat.
die Gewährleistung|Die gesetzliche Gewährleistung beträgt zwei Jahre.|Zákonná záruka je dva roky.
die Rechnungsstellung|Die Rechnungsstellung erfolgt am Ende des Monats.|Fakturace probíhá na konci měsíce.
die Steuererklärung|Ich muss noch meine Steuererklärung machen.|Ještě musím udělat daňové přiznání.
das Finanzamt|Das Finanzamt hat mir Geld zurückgezahlt.|Finanční úřad mi vrátil peníze.
die Rentenversicherung|Ein Teil des Lohns geht in die Rentenversicherung.|Část mzdy jde na důchodové pojištění.
das Arbeitsamt|Er ist beim Arbeitsamt gemeldet.|Je vedený na úřadu práce.
der Zuschuss|Für den Kurs bekomme ich einen Zuschuss vom Staat.|Na kurz dostávám příspěvek od státu.
die Förderung|Das Projekt bekommt eine Förderung von der EU.|Projekt dostává dotaci od EU.
die Ersparnisse|Wir haben unsere Ersparnisse in die Wohnung gesteckt.|Naše úspory jsme vložili do bytu.
die Anlage|Gold gilt als sichere Anlage.|Zlato je považováno za bezpečnou investici.
die Aktie|Er hat Aktien einer großen Firma gekauft.|Koupil akcie velké firmy.
die Börse|An der Börse sind die Kurse gefallen.|Na burze kurzy klesly.
die Hypothek|Wir zahlen noch zwanzig Jahre die Hypothek ab.|Hypotéku budeme splácet ještě dvacet let.
das Darlehen|Die Bank hat uns ein Darlehen gegeben.|Banka nám poskytla půjčku.
die Ratenzahlung|Sie können den Fernseher auch in Ratenzahlung kaufen.|Televizi můžete koupit i na splátky.
die Lebenshaltungskosten|Die Lebenshaltungskosten in München sind sehr hoch.|Životní náklady v Mnichově jsou velmi vysoké.
die Wohngemeinschaft|Als Student habe ich in einer Wohngemeinschaft gewohnt.|Jako student jsem bydlel ve sdíleném bytě.
das Eigentum|Das Haus ist unser Eigentum.|Ten dům je náš majetek.
die Eigentumswohnung|Sie haben sich eine Eigentumswohnung gekauft.|Koupili si vlastní byt.
die Renovierung|Die Renovierung der Küche hat zwei Wochen gedauert.|Renovace kuchyně trvala dva týdny.
die Hausverwaltung|Bei Problemen wenden Sie sich an die Hausverwaltung.|S problémy se obraťte na správu domu.
der Mietvertrag|Der Mietvertrag läuft auf zwei Jahre.|Nájemní smlouva je na dva roky.
die Kaltmiete|Die Kaltmiete beträgt 700 Euro.|Nájem bez energií činí 700 eur.
die Warmmiete|Die Warmmiete liegt bei 900 Euro.|Nájem včetně energií je kolem 900 eur.
der Pendler|Viele Pendler fahren jeden Tag nach Prag.|Mnoho lidí dojíždí každý den do Prahy.
der Nahverkehr|Der Nahverkehr in Wien ist sehr gut.|Městská doprava ve Vídni je velmi dobrá.
die Verkehrswende|Für die Verkehrswende braucht man mehr Radwege.|Pro dopravní transformaci je potřeba víc cyklostezek.
das Elektroauto|Immer mehr Menschen kaufen ein Elektroauto.|Stále víc lidí si kupuje elektromobil.
die Ladestation|Gibt es hier in der Nähe eine Ladestation?|Je tady poblíž nabíjecí stanice?
die Fernbeziehung|Eine Fernbeziehung ist nicht einfach.|Vztah na dálku není jednoduchý.
die Partnerschaft|Eine gute Partnerschaft braucht Vertrauen.|Dobré partnerství potřebuje důvěru.
die Kindererziehung|Beide Eltern teilen sich die Kindererziehung.|Oba rodiče se dělí o výchovu dětí.
die Elternzeit|Mein Mann nimmt ein Jahr Elternzeit.|Můj muž si bere rok rodičovské dovolené.
die Kinderbetreuung|Die Kinderbetreuung ist für berufstätige Eltern wichtig.|Péče o děti je pro pracující rodiče důležitá.
die Alleinerziehende|Als Alleinerziehende hat sie wenig Freizeit.|Jako samoživitelka má málo volného času.
die Großfamilie|Er stammt aus einer Großfamilie mit sechs Kindern.|Pochází z velké rodiny se šesti dětmi.
der Ruhestand|Mein Großvater genießt seinen Ruhestand.|Můj dědeček si užívá penzi.
die Lebenserwartung|Die Lebenserwartung ist in den letzten Jahren gestiegen.|Očekávaná délka života v posledních letech vzrostla.
die Pflegekraft|In Deutschland fehlen viele Pflegekräfte.|V Německu chybí mnoho pečovatelů.
das Pflegeheim|Meine Oma lebt in einem Pflegeheim.|Moje babička žije v domově pro seniory.
die Weltanschauung|Jeder hat seine eigene Weltanschauung.|Každý má svůj vlastní světonázor.
das Kunstwerk|Das Bild ist ein bedeutendes Kunstwerk.|Ten obraz je významné umělecké dílo.
die Aufführung|Die Aufführung war ein großer Erfolg.|Představení mělo velký úspěch.
die Inszenierung|Die neue Inszenierung ist sehr modern.|Nová inscenace je velmi moderní.
der Regisseur|Der Regisseur hat einen Preis gewonnen.|Režisér získal cenu.
das Werk|Das ist das bekannteste Werk von Kafka.|To je nejznámější Kafkovo dílo.
der Verlag|Der Verlag veröffentlicht vor allem Kinderbücher.|Nakladatelství vydává hlavně dětské knihy.
die Auflage|Das Buch erscheint in einer Auflage von 5000 Exemplaren.|Kniha vychází v nákladu 5000 výtisků.
das Denkmal|Das Denkmal erinnert an die Opfer des Krieges.|Památník připomíná oběti války.
das Erbe|Wir müssen unser kulturelles Erbe bewahren.|Musíme uchovat své kulturní dědictví.
die Epoche|Die Romantik war eine wichtige Epoche der Literatur.|Romantismus byl důležitou epochou literatury.
die Herkunft|Die Herkunft eines Menschen sollte keine Rolle spielen.|Původ člověka by neměl hrát roli.
der Brauch|Das ist ein alter Brauch in unserem Dorf.|To je starý zvyk v naší vesnici.
beabsichtigen|Wir beabsichtigen, im Herbst umzuziehen.|Zamýšlíme se na podzim přestěhovat.
bedauern|Ich bedaure sehr, dass ich nicht kommen kann.|Velmi lituji, že nemohu přijít.
befürworten|Die meisten Bürger befürworten das Projekt.|Většina občanů projekt podporuje.
begrenzen|Die Zahl der Teilnehmer ist auf zwanzig begrenzt.|Počet účastníků je omezen na dvacet.
behindern|Die Baustelle behindert den Verkehr.|Staveniště překáží dopravě.
beibehalten|Wir wollen die alte Tradition beibehalten.|Chceme zachovat starou tradici.
bekanntgeben|Die Ergebnisse werden morgen bekanntgegeben.|Výsledky budou oznámeny zítra.
benachrichtigen|Wir benachrichtigen Sie, sobald die Ware da ist.|Uvědomíme vás, jakmile bude zboží k dispozici.
beschleunigen|Wie können wir den Prozess beschleunigen?|Jak můžeme proces urychlit?
beseitigen|Der Fehler wurde inzwischen beseitigt.|Chyba už byla odstraněna.
bestimmen|Wer bestimmt die Regeln?|Kdo určuje pravidla?
beteiligen|Alle Mitarbeiter sind am Gewinn beteiligt.|Všichni zaměstnanci se podílejí na zisku.
betreuen|Sie betreut drei Kinder.|Stará se o tři děti.
bevollmächtigen|Ich bevollmächtige meinen Bruder, das Paket abzuholen.|Zplnomocňuji svého bratra k vyzvednutí balíku.
bewahren|Bewahren Sie Ruhe!|Zachovejte klid!
bezeichnen|Man bezeichnet ihn als den besten Spieler der Welt.|Označují ho za nejlepšího hráče světa.
darlegen|Bitte legen Sie Ihre Gründe schriftlich dar.|Vyložte prosím své důvody písemně.
einbeziehen|Wir sollten die Kinder in die Entscheidung einbeziehen.|Měli bychom děti zapojit do rozhodnutí.
einführen|Die Firma hat flexible Arbeitszeiten eingeführt.|Firma zavedla pružnou pracovní dobu.
eingehen|Auf diese Frage werde ich später eingehen.|Touto otázkou se budu zabývat později.
einhalten|Bitte halten Sie die Frist ein.|Dodržte prosím lhůtu.
einreichen|Der Antrag muss bis Ende Mai eingereicht werden.|Žádost musí být podána do konce května.
einschränken|Wir müssen unsere Ausgaben einschränken.|Musíme omezit své výdaje.
empfinden|Viele empfinden die neue Regel als ungerecht.|Mnoho lidí vnímá nové pravidlo jako nespravedlivé.
entlasten|Die neue Kollegin soll das Team entlasten.|Nová kolegyně má tým odlehčit.
entsprechen|Das Ergebnis entspricht nicht unseren Erwartungen.|Výsledek neodpovídá našim očekáváním.
erfordern|Diese Arbeit erfordert viel Geduld.|Tato práce vyžaduje hodně trpělivosti.
ergänzen|Ergänzen Sie bitte die fehlenden Wörter.|Doplňte prosím chybějící slova.
erleben|Im Urlaub haben wir viel erlebt.|Na dovolené jsme toho hodně zažili.
ermitteln|Die Polizei ermittelt noch.|Policie stále vyšetřuje.
erneuern|Ich muss meinen Ausweis erneuern lassen.|Musím si nechat obnovit průkaz.
erschweren|Der Regen hat die Suche erschwert.|Déšť pátrání ztížil.
erweitern|Die Firma will ihr Angebot erweitern.|Firma chce rozšířit svou nabídku.
erzielen|Die Mannschaft hat drei Tore erzielt.|Tým vstřelil tři góly.
gelten|Die Regel gilt für alle.|Pravidlo platí pro všechny.
gestalten|Die Schüler gestalten die Wand mit Bildern.|Žáci zdobí stěnu obrázky.
hinweisen|Ich möchte darauf hinweisen, dass morgen geschlossen ist.|Chtěl bych upozornit, že zítra je zavřeno.
klären|Das müssen wir noch klären.|To musíme ještě vyjasnit.
mitwirken|An dem Projekt haben viele Freiwillige mitgewirkt.|Na projektu se podílelo mnoho dobrovolníků.
nutzen|Nutzen Sie die Gelegenheit!|Využijte příležitost!
prägen|Die Kindheit prägt den Menschen.|Dětství formuje člověka.
profitieren|Von dem neuen Gesetz profitieren vor allem Familien.|Z nového zákona profitují hlavně rodiny.
sichern|Bitte sichern Sie Ihre Daten regelmäßig.|Zálohujte prosím pravidelně svá data.
steigern|Die Firma konnte ihren Umsatz steigern.|Firma dokázala zvýšit obrat.
übernehmen|Ich übernehme die Verantwortung dafür.|Přebírám za to zodpovědnost.
überprüfen|Bitte überprüfen Sie Ihre Angaben.|Zkontrolujte prosím své údaje.
überschreiten|Er hat die Geschwindigkeit deutlich überschritten.|Výrazně překročil rychlost.
unterscheiden|Man muss zwischen Meinung und Tatsache unterscheiden.|Je třeba rozlišovat mezi názorem a skutečností.
unterstreichen|Die Zahlen unterstreichen, wie wichtig das Thema ist.|Čísla podtrhují, jak důležité je to téma.
verdeutlichen|Ein Beispiel soll das Problem verdeutlichen.|Příklad má problém objasnit.
vereinfachen|Die neue App vereinfacht die Anmeldung.|Nová aplikace zjednodušuje registraci.
verfügen|Das Hotel verfügt über einen Pool.|Hotel disponuje bazénem.
verwirklichen|Sie hat sich ihren Traum verwirklicht.|Splnila si svůj sen.
vorantreiben|Die Regierung will die Digitalisierung vorantreiben.|Vláda chce posouvat digitalizaci vpřed.
vorbeugen|Mit Sport kann man vielen Krankheiten vorbeugen.|Sportem lze předcházet mnoha nemocem.
zögern|Sie zögerte einen Moment, bevor sie antwortete.|Chvíli váhala, než odpověděla.
zurechtkommen|Kommst du allein zurecht?|Poradíš si sám?
zusammenarbeiten|Wir arbeiten eng mit einer Firma in Wien zusammen.|Úzce spolupracujeme s jednou firmou ve Vídni.
nachvollziehbar|Ihre Entscheidung ist gut nachvollziehbar.|Její rozhodnutí je dobře pochopitelné.
die Abwägung|Nach sorgfältiger Abwägung haben wir uns dagegen entschieden.|Po pečlivém zvážení jsme se rozhodli proti.
unumgänglich|Eine Reform ist unumgänglich.|Reforma je nevyhnutelná.
die Tragweite|Er war sich der Tragweite seiner Entscheidung nicht bewusst.|Neuvědomoval si dosah svého rozhodnutí.
das Anliegen|Ich habe ein persönliches Anliegen an Sie.|Mám na vás osobní prosbu.
die Andeutung|Er machte nur eine vage Andeutung über seine Pläne.|O svých plánech udělal jen nejasný náznak.
die Anspielung|Die Anspielung auf seinen Fehler war nicht zu überhören.|Narážka na jeho chybu se nedala přeslechnout.
die Äußerung|Seine Äußerung im Interview sorgte für Aufregung.|Jeho výrok v rozhovoru vyvolal rozruch.
die Ausrede|Das ist doch nur eine billige Ausrede.|To je přece jen laciná výmluva.
die Beanstandung|Bei der Kontrolle gab es keine Beanstandungen.|Při kontrole nebyly žádné výtky.
die Bemerkung|Erlauben Sie mir eine kurze Bemerkung.|Dovolte mi krátkou poznámku.
die Darstellung|Die Darstellung der Ereignisse ist sehr einseitig.|Podání událostí je velmi jednostranné.
die Ermahnung|Nach der dritten Ermahnung verließ er den Raum.|Po třetím napomenutí opustil místnost.
die Floskel|Seine Rede bestand nur aus leeren Floskeln.|Jeho projev se skládal jen z prázdných frází.
das Gerücht|Im Büro kursiert ein seltsames Gerücht.|V kanceláři koluje podivná fáma.
die Kernaussage|Die Kernaussage des Textes lässt sich in einem Satz zusammenfassen.|Hlavní sdělení textu se dá shrnout jednou větou.
die Rechtfertigung|Für diese Entscheidung gibt es keine Rechtfertigung.|Pro toto rozhodnutí neexistuje ospravedlnění.
die Redewendung|Diese Redewendung kann man nicht wörtlich übersetzen.|Toto rčení se nedá přeložit doslova.
der Sachverhalt|Bitte schildern Sie mir zunächst den Sachverhalt.|Popište mi prosím nejdřív, o co přesně jde.
die Schilderung|Ihre Schilderung des Unfalls war sehr genau.|Její popis nehody byl velmi přesný.
die Unterstellung|Das ist eine böswillige Unterstellung!|To je zlomyslné podsouvání!
der Vorwurf|Sie machte ihm schwere Vorwürfe.|Vyčítala mu toho hodně.
die Zusage|Wir warten noch auf die Zusage der Firma.|Ještě čekáme na příslib od firmy.
die Absage|Leider habe ich eine Absage bekommen.|Bohužel jsem dostal(a) zamítavou odpověď.
das Zugeständnis|Beide Seiten mussten Zugeständnisse machen.|Obě strany musely udělat ústupky.
die Abweichung|Die Abweichung vom Plan ist minimal.|Odchylka od plánu je minimální.
die Annäherung|Zwischen den beiden Ländern gibt es eine vorsichtige Annäherung.|Mezi oběma zeměmi dochází k opatrnému sbližování.
die Auswertung|Die Auswertung der Daten dauert noch zwei Wochen.|Vyhodnocení dat potrvá ještě dva týdny.
der Befund|Der ärztliche Befund war zum Glück negativ.|Lékařský nález byl naštěstí negativní.
die Beobachtung|Diese Beobachtung bestätigt unsere Vermutung.|Toto pozorování potvrzuje naši domněnku.
die Erkenntnis|Die Studie liefert wichtige neue Erkenntnisse.|Studie přináší důležité nové poznatky.
die Erhebung|Laut einer aktuellen Erhebung arbeiten viele Menschen von zu Hause.|Podle aktuálního průzkumu pracuje mnoho lidí z domova.
die Fragestellung|Die Fragestellung der Arbeit ist klar formuliert.|Výzkumná otázka práce je jasně formulovaná.
die Gesetzmäßigkeit|Hinter diesen Zahlen steckt eine klare Gesetzmäßigkeit.|Za těmito čísly se skrývá jasná zákonitost.
die Größenordnung|Die Kosten bewegen sich in einer ähnlichen Größenordnung.|Náklady se pohybují v podobném řádu.
die Hypothese|Diese Hypothese konnte nicht bestätigt werden.|Tuto hypotézu se nepodařilo potvrdit.
die Messung|Die Messung muss mehrmals wiederholt werden.|Měření se musí několikrát zopakovat.
das Modell|Das Modell erklärt die Entwicklung nur teilweise.|Model vysvětluje vývoj jen částečně.
die Stichprobe|Für die Studie wurde eine Stichprobe von tausend Personen gezogen.|Pro studii byl vybrán vzorek tisíce osob.
der Versuch|Der erste Versuch ist leider gescheitert.|První pokus bohužel nevyšel.
die Wechselwirkung|Man muss die Wechselwirkung der Medikamente beachten.|Je třeba dbát na vzájemné působení léků.
die Wirksamkeit|Die Wirksamkeit des Impfstoffs ist hoch.|Účinnost vakcíny je vysoká.
die Zuverlässigkeit|Bei diesem Lieferanten ist die Zuverlässigkeit entscheidend.|U tohoto dodavatele je rozhodující spolehlivost.
der Zusammenschluss|Der Zusammenschluss der beiden Vereine wurde beschlossen.|Sloučení obou spolků bylo schváleno.
die Übernahme|Die Übernahme der Firma soll im Frühjahr erfolgen.|Převzetí firmy má proběhnout na jaře.
die Fusion|Nach der Fusion verloren viele Mitarbeiter ihren Job.|Po fúzi přišlo mnoho zaměstnanců o práci.
die Rezession|Viele Experten rechnen mit einer Rezession.|Mnoho odborníků počítá s recesí.
die Kaufkraft|Die Kaufkraft der Bevölkerung ist gesunken.|Kupní síla obyvatelstva klesla.
der Marktanteil|Das Unternehmen konnte seinen Marktanteil ausbauen.|Podnik dokázal rozšířit svůj podíl na trhu.
die Insolvenz|Die Firma musste Insolvenz anmelden.|Firma musela vyhlásit insolvenci.
der Haushalt|Das Parlament hat den neuen Haushalt beschlossen.|Parlament schválil nový rozpočet.
die Subvention|Ohne staatliche Subventionen wäre das nicht möglich.|Bez státních dotací by to nebylo možné.
der Geschäftsführer|Der Geschäftsführer hat die Pläne vorgestellt.|Jednatel firmy představil plány.
die Niederlassung|Die Firma eröffnet eine neue Niederlassung in Prag.|Firma otevírá novou pobočku v Praze.
der Standort|Der Standort bietet eine gute Verkehrsanbindung.|Lokalita nabízí dobré dopravní spojení.
die Lieferkette|Die Lieferkette wurde durch den Streik unterbrochen.|Dodavatelský řetězec přerušila stávka.
der Engpass|Bei den Ersatzteilen gibt es derzeit einen Engpass.|U náhradních dílů je momentálně nedostatek.
die Vergütung|Die Vergütung richtet sich nach Erfahrung.|Odměna se řídí podle praxe.
die Abfindung|Er erhielt eine großzügige Abfindung.|Dostal štědré odstupné.
die Arbeitsbelastung|Die Arbeitsbelastung ist in den letzten Monaten gestiegen.|Pracovní zátěž v posledních měsících vzrostla.
der Aufgabenbereich|Das gehört nicht zu meinem Aufgabenbereich.|To nepatří do oblasti mých úkolů.
die Dienstreise|Nächste Woche bin ich auf Dienstreise in Wien.|Příští týden jsem na služební cestě ve Vídni.
die Probezeit|Die Probezeit beträgt sechs Monate.|Zkušební doba trvá šest měsíců.
die Vorgesetzte|Meine Vorgesetzte hat mir den Urlaub genehmigt.|Moje nadřízená mi schválila dovolenou.
der Vorgesetzte|Sprich zuerst mit deinem Vorgesetzten.|Promluv si nejdřív se svým nadřízeným.
die Zielvereinbarung|In der Zielvereinbarung sind die Ziele für das Jahr festgelegt.|V dohodě o cílech jsou stanoveny cíle na rok.
die Unternehmenskultur|Die Unternehmenskultur ist offen und respektvoll.|Firemní kultura je otevřená a respektující.
das Arbeitsklima|In unserem Team herrscht ein gutes Arbeitsklima.|V našem týmu vládne dobrá pracovní atmosféra.
das Gutachten|Das Gericht hat ein Gutachten in Auftrag gegeben.|Soud nechal vypracovat posudek.
der Gutachter|Der Gutachter schätzte den Schaden auf zehntausend Euro.|Znalec odhadl škodu na deset tisíc eur.
die Anordnung|Die Anordnung der Möbel gefällt mir nicht.|Uspořádání nábytku se mi nelíbí.
der Bescheid|Den Bescheid vom Amt habe ich noch nicht erhalten.|Rozhodnutí z úřadu jsem ještě nedostal(a).
die Berufung|Der Anwalt hat Berufung gegen das Urteil eingelegt.|Advokát podal proti rozsudku odvolání.
die Bestimmung|Diese Bestimmung gilt nur für neue Verträge.|Toto ustanovení platí jen pro nové smlouvy.
die Ermittlung|Die Polizei hat die Ermittlungen aufgenommen.|Policie zahájila vyšetřování.
die Gesetzgebung|Die Gesetzgebung in diesem Bereich ist veraltet.|Zákonodárství v této oblasti je zastaralé.
die Rechtsprechung|Die Rechtsprechung hat sich in den letzten Jahren geändert.|Judikatura se v posledních letech změnila.
die Vollmacht|Ohne schriftliche Vollmacht darf ich das nicht unterschreiben.|Bez písemné plné moci to nesmím podepsat.
der Verstoß|Das ist ein klarer Verstoß gegen die Regeln.|To je jasné porušení pravidel.
die Ausschreibung|Die Firma hat die Ausschreibung gewonnen.|Firma vyhrála výběrové řízení.
der Ausschuss|Der Ausschuss tagt einmal im Monat.|Výbor zasedá jednou měsíčně.
das Bündnis|Die beiden Parteien haben ein Bündnis geschlossen.|Obě strany uzavřely spojenectví.
der Gesetzentwurf|Der Gesetzentwurf wird im Parlament diskutiert.|O návrhu zákona se diskutuje v parlamentu.
die Koalition|Die Koalition hat eine knappe Mehrheit.|Koalice má těsnou většinu.
die Opposition|Die Opposition kritisiert den Plan scharf.|Opozice plán ostře kritizuje.
der Rücktritt|Der Minister hat seinen Rücktritt angekündigt.|Ministr oznámil svou rezignaci.
die Volksabstimmung|Über die Frage soll eine Volksabstimmung entscheiden.|O této otázce má rozhodnout referendum.
der Wahlkampf|Im Wahlkampf versprechen alle Parteien viel.|Ve volební kampani slibují všechny strany hodně.
die Grundrechte|Die Grundrechte gelten für alle Menschen.|Základní práva platí pro všechny lidi.
das Gleichgewicht|Er verlor das Gleichgewicht und fiel hin.|Ztratil rovnováhu a upadl.
die Benachteiligung|Jede Benachteiligung wegen des Geschlechts ist verboten.|Jakékoli znevýhodnění kvůli pohlaví je zakázané.
die Chancengleichheit|Bildung ist der Schlüssel zur Chancengleichheit.|Vzdělání je klíčem k rovnosti příležitostí.
der Zusammenhalt|In der Krise zeigte sich der Zusammenhalt der Nachbarn.|V krizi se ukázala soudržnost sousedů.
die Zivilgesellschaft|Die Zivilgesellschaft spielt eine wichtige Rolle.|Občanská společnost hraje důležitou roli.
die Ausgrenzung|Ausgrenzung in der Schule kann schwere Folgen haben.|Vyloučení z kolektivu ve škole může mít vážné následky.
die Teilhabe|Ziel ist die gleichberechtigte Teilhabe aller Bürger.|Cílem je rovnoprávná účast všech občanů.
die Vereinsamung|Die Vereinsamung älterer Menschen nimmt zu.|Osamění starších lidí přibývá.
die Spaltung|Die Debatte hat zu einer Spaltung der Gesellschaft geführt.|Debata vedla k rozdělení společnosti.
das Wertesystem|Jede Kultur hat ihr eigenes Wertesystem.|Každá kultura má svůj vlastní hodnotový systém.
der Wohlfahrtsstaat|Der Wohlfahrtsstaat steht vor großen Herausforderungen.|Sociální stát stojí před velkými výzvami.
der Fachkräftemangel|Der Fachkräftemangel betrifft vor allem die Pflege.|Nedostatek odborníků se týká hlavně péče.
die Überalterung|Die Überalterung der Gesellschaft belastet das Rentensystem.|Stárnutí společnosti zatěžuje důchodový systém.
das Vorbild|Meine Großmutter war immer mein Vorbild.|Moje babička byla vždy mým vzorem.
die Gelassenheit|Sie reagierte mit bewundernswerter Gelassenheit.|Reagovala s obdivuhodným klidem.
die Hartnäckigkeit|Mit viel Hartnäckigkeit hat er sein Ziel erreicht.|S velkou houževnatostí dosáhl svého cíle.
die Bescheidenheit|Trotz seines Erfolgs hat er seine Bescheidenheit bewahrt.|Navzdory úspěchu si zachoval skromnost.
die Eitelkeit|Seine Eitelkeit geht mir auf die Nerven.|Jeho ješitnost mi leze na nervy.
die Gleichgültigkeit|Die Gleichgültigkeit der Zuschauer hat mich schockiert.|Lhostejnost přihlížejících mě šokovala.
die Hingabe|Sie pflegt ihre Mutter mit großer Hingabe.|Pečuje o svou matku s velkou oddaností.
die Selbstdisziplin|Für das Fernstudium braucht man viel Selbstdisziplin.|Na dálkové studium je potřeba hodně sebekázně.
die Sorgfalt|Diese Arbeit erfordert große Sorgfalt.|Tato práce vyžaduje velkou pečlivost.
die Verlässlichkeit|Verlässlichkeit ist ihm in einer Freundschaft am wichtigsten.|Spolehlivost je pro něj v přátelství nejdůležitější.
die Weitsicht|Mit Weitsicht hat sie schon früh vorgesorgt.|S prozíravostí se už brzy zajistila.
die Zurückhaltung|Die Anleger üben sich derzeit in Zurückhaltung.|Investoři jsou momentálně zdrženliví.
die Einfühlung|Als Therapeutin braucht man viel Einfühlung.|Jako terapeutka člověk potřebuje hodně empatie.
die Ausdauer|Beim Marathon kommt es auf Ausdauer an.|V maratonu záleží na vytrvalosti.
die Willenskraft|Mit reiner Willenskraft hat er das Rauchen aufgegeben.|Čistou silou vůle přestal kouřit.
der Ehrgeiz|Ihr Ehrgeiz treibt sie zu Höchstleistungen.|Její ctižádost ji žene k nejvyšším výkonům.
die Abneigung|Er hat eine tiefe Abneigung gegen Lügen.|Má hluboký odpor ke lžím.
die Bestürzung|Die Nachricht löste große Bestürzung aus.|Zpráva vyvolala velké zděšení.
die Ehrfurcht|Vor dem alten Dom empfand ich Ehrfurcht.|Před starou katedrálou jsem cítil(a) úctu.
die Empörung|Die Entscheidung stieß auf breite Empörung.|Rozhodnutí narazilo na široké pobouření.
die Genugtuung|Der Freispruch war für ihn eine große Genugtuung.|Osvobozující rozsudek pro něj byl velkým zadostiučiněním.
die Gewissensbisse|Nach dem Streit hatte sie Gewissensbisse.|Po hádce měla výčitky svědomí.
die Kränkung|Diese Kränkung hat er nie vergessen.|Tuto urážku nikdy nezapomněl.
die Ratlosigkeit|Auf seinem Gesicht stand pure Ratlosigkeit.|Na jeho tváři byla čistá bezradnost.
die Reue|Der Angeklagte zeigte keine Reue.|Obžalovaný neprojevil žádnou lítost.
die Sehnsucht|Sie hat große Sehnsucht nach ihrer Heimat.|Má velký stesk po domově.
die Verbitterung|Nach der Kündigung blieb nur Verbitterung.|Po výpovědi zůstala jen zahořklost.
die Verlegenheit|Er wurde vor Verlegenheit ganz rot.|Rozpaky celý zrudl.
die Verzweiflung|In ihrer Verzweiflung rief sie die Polizei.|V zoufalství zavolala policii.
die Zuversicht|Wir blicken mit Zuversicht in die Zukunft.|Hledíme do budoucnosti s optimismem.
die Wehmut|Mit Wehmut denke ich an meine Studienzeit zurück.|S nostalgií vzpomínám na svá studentská léta.
die Schadenfreude|Seine Schadenfreude war nicht zu übersehen.|Jeho škodolibost se nedala přehlédnout.
die Dankbarkeit|Ich möchte Ihnen meine Dankbarkeit aussprechen.|Rád(a) bych vám vyjádřil(a) svou vděčnost.
der Groll|Sie hegt keinen Groll gegen ihn.|Nechová vůči němu žádnou zášť.
die Ehre|Es ist mir eine große Ehre, hier zu sprechen.|Je pro mě velkou ctí zde promluvit.
die Würde|Die Würde des Menschen ist unantastbar.|Lidská důstojnost je nedotknutelná.
die Gesinnung|Seine politische Gesinnung spielt hier keine Rolle.|Jeho politické smýšlení tu nehraje roli.
die Tugend|Geduld ist eine Tugend.|Trpělivost je ctnost.
das Laster|Rauchen ist sein einziges Laster.|Kouření je jeho jediná neřest.
die Aufrichtigkeit|Ich schätze deine Aufrichtigkeit sehr.|Velmi si cením tvé upřímnosti.
die Fairness|Im Sport sollte Fairness an erster Stelle stehen.|Ve sportu by měla být férovost na prvním místě.
die Barmherzigkeit|Die Geschichte handelt von Barmherzigkeit und Vergebung.|Příběh je o milosrdenství a odpuštění.
der Naturschutz|Das Gebiet steht unter Naturschutz.|Území je chráněné.
die Abholzung|Die Abholzung des Regenwaldes schreitet voran.|Kácení deštného pralesa postupuje.
die Erderwärmung|Die Erderwärmung lässt die Gletscher schmelzen.|Globální oteplování způsobuje tání ledovců.
der Lebensraum|Viele Tiere verlieren ihren Lebensraum.|Mnoho zvířat přichází o svůj životní prostor.
der Meeresspiegel|Der Meeresspiegel steigt jedes Jahr ein wenig.|Hladina moře každý rok trochu stoupá.
der Schadstoff|Das Wasser enthält gefährliche Schadstoffe.|Voda obsahuje nebezpečné škodliviny.
die Treibhausgase|Die Treibhausgase müssen deutlich reduziert werden.|Skleníkové plyny se musí výrazně snížit.
der Klimaschutz|Klimaschutz ist eine Aufgabe für alle.|Ochrana klimatu je úkol pro všechny.
der Artenschutz|Der Artenschutz kostet viel Geld.|Ochrana druhů stojí hodně peněz.
die Kreislaufwirtschaft|In der Kreislaufwirtschaft werden Materialien wiederverwendet.|V oběhovém hospodářství se materiály znovu využívají.
die Wasserknappheit|Im Sommer droht in vielen Regionen Wasserknappheit.|V létě hrozí v mnoha oblastech nedostatek vody.
das Ökosystem|Das Ökosystem des Sees ist sehr empfindlich.|Ekosystém jezera je velmi citlivý.
die Gentechnik|Die Gentechnik ist in der Landwirtschaft umstritten.|Genetické inženýrství je v zemědělství sporné.
die Raumfahrt|Die Raumfahrt hat viele technische Erfindungen hervorgebracht.|Kosmonautika přinesla mnoho technických vynálezů.
die Schnittstelle|Die beiden Programme haben keine gemeinsame Schnittstelle.|Oba programy nemají společné rozhraní.
die Steuerung|Die Steuerung der Heizung erfolgt per App.|Topení se ovládá přes aplikaci.
die Vernetzung|Die Vernetzung der Geräte macht vieles einfacher.|Propojení zařízení mnoho věcí usnadňuje.
die Wartung|Die Maschine ist morgen wegen Wartung außer Betrieb.|Stroj je zítra kvůli údržbě mimo provoz.
die Störung|Wir bitten die Störung zu entschuldigen.|Omlouváme se za vyrušení.
der Prototyp|Der Prototyp wird nächsten Monat getestet.|Prototyp se bude testovat příští měsíc.
die Fertigung|Die Fertigung wurde nach Asien verlagert.|Výroba byla přesunuta do Asie.
die Heilung|Die Heilung der Wunde dauert einige Wochen.|Hojení rány trvá několik týdnů.
die Beeinträchtigung|Der Lärm stellt eine erhebliche Beeinträchtigung dar.|Hluk představuje značné omezení.
die Belastbarkeit|Im Job wird hohe Belastbarkeit erwartet.|V práci se očekává vysoká odolnost vůči zátěži.
die Früherkennung|Früherkennung kann Leben retten.|Včasné rozpoznání může zachránit život.
die Rehabilitation|Nach der Operation folgt eine lange Rehabilitation.|Po operaci následuje dlouhá rehabilitace.
die Unverträglichkeit|Sie hat eine Unverträglichkeit gegen Laktose.|Má nesnášenlivost laktózy.
die Vorbeugung|Zur Vorbeugung sollte man sich regelmäßig bewegen.|Jako prevenci by se člověk měl pravidelně hýbat.
der Eingriff|Der Eingriff verlief ohne Komplikationen.|Zákrok proběhl bez komplikací.
die Ansteckung|Die Gefahr einer Ansteckung ist gering.|Nebezpečí nákazy je malé.
das Immunsystem|Schlaf stärkt das Immunsystem.|Spánek posiluje imunitní systém.
die Lebensweise|Eine gesunde Lebensweise schützt vor vielen Krankheiten.|Zdravý životní styl chrání před mnoha nemocemi.
die Bildungseinrichtung|Die Stadt investiert in ihre Bildungseinrichtungen.|Město investuje do svých vzdělávacích institucí.
die Begabung|Sie hat eine besondere Begabung für Sprachen.|Má zvláštní nadání na jazyky.
die Allgemeinbildung|Diese Frage gehört zur Allgemeinbildung.|Tato otázka patří ke všeobecnému vzdělání.
die Doktorarbeit|Er schreibt seine Doktorarbeit über Kafka.|Píše disertační práci o Kafkovi.
die Fachrichtung|Welche Fachrichtung hast du studiert?|Jaký obor jsi studoval(a)?
die Gliederung|Zuerst musst du eine klare Gliederung erstellen.|Nejdřív musíš vytvořit jasnou osnovu.
die Hausarbeit|Die Hausarbeit muss bis Ende März abgegeben werden.|Seminární práce se musí odevzdat do konce března.
das Lehrbuch|Das Lehrbuch ist leider nicht mehr aktuell.|Učebnice už bohužel není aktuální.
der Lehrplan|Der neue Lehrplan legt mehr Wert auf Medienkompetenz.|Nová osnova klade větší důraz na mediální gramotnost.
das Referat|Morgen muss ich ein Referat über Goethe halten.|Zítra musím mít referát o Goethovi.
die Seminararbeit|Für die Seminararbeit habe ich zwanzig Quellen gelesen.|Na seminární práci jsem přečetl(a) dvacet zdrojů.
die Wissbegierde|Kinder haben eine natürliche Wissbegierde.|Děti mají přirozenou zvídavost.
das Gedankengut|Das Buch verbreitet gefährliches Gedankengut.|Kniha šíří nebezpečné myšlenky.
die Gattung|Der Roman ist eine literarische Gattung.|Román je literární žánr.
die Handlung|Die Handlung des Films spielt in Berlin.|Děj filmu se odehrává v Berlíně.
der Höhepunkt|Der Höhepunkt des Abends war das Feuerwerk.|Vrcholem večera byl ohňostroj.
die Hauptfigur|Die Hauptfigur ist ein junger Arzt.|Hlavní postavou je mladý lékař.
das Kulturerbe|Die Altstadt gehört zum Kulturerbe der Menschheit.|Staré město patří ke kulturnímu dědictví lidstva.
die Lesung|Die Autorin hält heute Abend eine Lesung.|Autorka má dnes večer autorské čtení.
die Rezension|Die Rezension des Buches war sehr positiv.|Recenze knihy byla velmi pozitivní.
die Uraufführung|Die Uraufführung des Stücks findet im Mai statt.|Premiéra hry se koná v květnu.
die Vorlage|Der Film basiert auf einer literarischen Vorlage.|Film vychází z literární předlohy.
der Zeitgeist|Das Lied trifft genau den Zeitgeist.|Ta píseň přesně vystihuje ducha doby.
die Ausdrucksweise|Achte bitte auf deine Ausdrucksweise!|Dávej si prosím pozor na to, jak se vyjadřuješ!
die Aufarbeitung|Die Aufarbeitung der Vergangenheit ist noch nicht abgeschlossen.|Vyrovnání se s minulostí ještě není ukončené.
der Umbruch|Das Land befindet sich in einem tiefen Umbruch.|Země prochází hlubokým zlomem.
die Wende|Nach der Wende zog die Familie nach Leipzig.|Po pádu komunismu (v NDR) se rodina přestěhovala do Lipska.
der Ablauf|Der genaue Ablauf wird noch besprochen.|Přesný průběh se ještě probere.
die Bestandsaufnahme|Zunächst brauchen wir eine ehrliche Bestandsaufnahme.|Nejdřív potřebujeme upřímné zhodnocení stavu.
die Durchführung|Die Durchführung des Projekts dauert zwei Jahre.|Provedení projektu trvá dva roky.
der Eckpunkt|Die Eckpunkte des Vertrags stehen bereits fest.|Klíčové body smlouvy jsou už stanoveny.
der Entwurf|Schick mir bitte den ersten Entwurf.|Pošli mi prosím první koncept.
die Etappe|Die erste Etappe ist geschafft.|První etapa je za námi.
die Federführung|Die Federführung liegt bei unserer Abteilung.|Vedení projektu má na starosti naše oddělení.
die Fristverlängerung|Ich habe eine Fristverlängerung beantragt.|Požádal(a) jsem o prodloužení lhůty.
der Leitfaden|Der Leitfaden erklärt alle Schritte.|Příručka vysvětluje všechny kroky.
der Meilenstein|Die Erfindung war ein Meilenstein der Medizin.|Ten vynález byl milníkem medicíny.
der Rahmen|Im Rahmen des Projekts finden mehrere Workshops statt.|V rámci projektu se koná několik workshopů.
der Spielraum|Beim Preis gibt es noch etwas Spielraum.|U ceny je ještě trochu prostor.
die Umsetzung|Die Umsetzung der Reform verzögert sich.|Realizace reformy se zpožďuje.
die Vorgabe|Wir müssen die Vorgaben der EU erfüllen.|Musíme splnit požadavky EU.
der Zeitplan|Der Zeitplan ist sehr eng.|Harmonogram je velmi napjatý.
die Grundlage|Diese Daten bilden die Grundlage unserer Entscheidung.|Tato data tvoří základ našeho rozhodnutí.
der Kerngedanke|Der Kerngedanke des Konzepts ist einfach.|Hlavní myšlenka konceptu je jednoduchá.
der Trugschluss|Es ist ein Trugschluss zu glauben, dass Geld glücklich macht.|Je mylné si myslet, že peníze dělají člověka šťastným.
die Untermauerung|Zur Untermauerung seiner These zitierte er mehrere Studien.|Na podložení své teze citoval několik studií.
der Vorbehalt|Wir stimmen unter Vorbehalt zu.|Souhlasíme s výhradou.
die Gegenüberstellung|Die Gegenüberstellung der Zahlen zeigt einen klaren Trend.|Srovnání čísel ukazuje jasný trend.
die Haltung|Ihre Haltung zu diesem Thema ist bekannt.|Její postoj k tomuto tématu je známý.
die Herangehensweise|Wir brauchen eine neue Herangehensweise.|Potřebujeme nový přístup.
die Sichtweise|Aus meiner Sichtweise ist das problematisch.|Z mého pohledu je to problematické.
die Stichhaltigkeit|Die Stichhaltigkeit der Argumente wurde bezweifelt.|Průkaznost argumentů byla zpochybněna.
die Tragfähigkeit|Die Tragfähigkeit der Brücke wurde geprüft.|Únosnost mostu byla prověřena.
die Voreingenommenheit|Der Richter wurde wegen Voreingenommenheit abgelehnt.|Soudce byl odmítnut kvůli zaujatosti.
die Widersprüchlichkeit|Die Widersprüchlichkeit seiner Aussagen fiel sofort auf.|Rozpornost jeho výpovědí byla hned patrná.
die Zweideutigkeit|Die Zweideutigkeit des Satzes führte zu Missverständnissen.|Dvojznačnost věty vedla k nedorozuměním.
abwandeln|Das Rezept kann man leicht abwandeln.|Recept se dá snadno obměnit.
anprangern|Die Zeitung prangert die Missstände an.|Noviny pranýřují nešvary.
beipflichten|Da muss ich dir beipflichten.|V tom ti musím dát za pravdu.
beschönigen|Man sollte die Lage nicht beschönigen.|Situace by se neměla přikrášlovat.
bekräftigen|Der Minister bekräftigte seine Unterstützung.|Ministr znovu potvrdil svou podporu.
einräumen|Er räumte ein, einen Fehler gemacht zu haben.|Připustil, že udělal chybu.
entgegnen|Darauf entgegnete sie nur ein kurzes „Nein“.|Na to odvětila jen krátké „Ne“.
erläutern|Können Sie das bitte genauer erläutern?|Můžete to prosím blíže vysvětlit?
ermahnen|Die Lehrerin ermahnte die Schüler zur Ruhe.|Učitelka napomenula žáky, aby byli zticha.
schildern|Schildern Sie bitte, was passiert ist.|Popište prosím, co se stalo.
umschreiben|Wenn dir das Wort fehlt, kannst du es umschreiben.|Když ti chybí slovo, můžeš ho opsat.
unterstellen|Willst du mir etwa Absicht unterstellen?|Chceš mi snad podsouvat úmysl?
veranschaulichen|Das Diagramm veranschaulicht die Entwicklung.|Graf znázorňuje vývoj.
verharmlosen|Man darf die Gefahr nicht verharmlosen.|Nebezpečí se nesmí zlehčovat.
vorbringen|Haben Sie noch Einwände vorzubringen?|Chcete ještě přednést nějaké námitky?
zusichern|Die Firma hat uns schnelle Hilfe zugesichert.|Firma nám přislíbila rychlou pomoc.
anzweifeln|Niemand zweifelt die Ergebnisse an.|Nikdo nezpochybňuje výsledky.
entkräften|Es gelang ihr, alle Vorwürfe zu entkräften.|Podařilo se jí vyvrátit všechna obvinění.
erörtern|Wir sollten das Problem in Ruhe erörtern.|Měli bychom ten problém v klidu probrat.
gegenüberstellen|Stellen Sie die Vor- und Nachteile gegenüber.|Porovnejte výhody a nevýhody.
hinterfragen|Man sollte Nachrichten kritisch hinterfragen.|Zprávy by se měly kriticky zkoumat.
relativieren|Diese Zahlen relativieren den Erfolg.|Tato čísla úspěch relativizují.
untermauern|Er untermauerte seine These mit konkreten Zahlen.|Svou tezi podložil konkrétními čísly.
verallgemeinern|Man sollte einzelne Erfahrungen nicht verallgemeinern.|Jednotlivé zkušenosti by se neměly zobecňovat.
abschätzen|Die Folgen lassen sich noch nicht abschätzen.|Následky se zatím nedají odhadnout.
ableiten|Aus den Daten kann man einen klaren Trend ableiten.|Z dat se dá odvodit jasný trend.
auswerten|Die Fragebögen werden anonym ausgewertet.|Dotazníky se vyhodnocují anonymně.
erfassen|Die Kamera erfasst jedes Fahrzeug.|Kamera zaznamená každé vozidlo.
ergründen|Die Forscher wollen die Ursache ergründen.|Vědci chtějí vyzkoumat příčinu.
erheben|Die Stadt erhebt eine Gebühr für das Parken.|Město vybírá poplatek za parkování.
quantifizieren|Der Schaden lässt sich kaum quantifizieren.|Škodu lze jen těžko vyčíslit.
verifizieren|Bitte verifizieren Sie Ihre E-Mail-Adresse.|Ověřte prosím svou e-mailovou adresu.
abwickeln|Die Bestellung wird innerhalb von zwei Tagen abgewickelt.|Objednávka se vyřídí do dvou dnů.
anstreben|Die Regierung strebt eine Einigung an.|Vláda usiluje o dohodu.
ausarbeiten|Wir müssen bis Montag ein Konzept ausarbeiten.|Do pondělí musíme vypracovat koncept.
bündeln|Wir sollten unsere Kräfte bündeln.|Měli bychom spojit své síly.
einleiten|Die Polizei hat ein Verfahren eingeleitet.|Policie zahájila řízení.
gliedern|Der Text ist in drei Teile gegliedert.|Text je členěn na tři části.
priorisieren|Bei so vielen Aufgaben muss man priorisieren.|Při tolika úkolech je třeba stanovit priority.
veranlassen|Ich werde veranlassen, dass Sie eine Kopie bekommen.|Zařídím, abyste dostal(a) kopii.
vorziehen|Wir ziehen den Termin um eine Woche vor.|Termín o týden uspíšíme.
zurückstellen|Persönliche Wünsche muss man manchmal zurückstellen.|Osobní přání musí člověk někdy odložit.
beanstanden|Der Kunde beanstandete die Qualität der Ware.|Zákazník reklamoval kvalitu zboží.
erwirtschaften|Das Unternehmen erwirtschaftete einen Gewinn von zwei Millionen.|Podnik dosáhl zisku dvou milionů.
fusionieren|Die beiden Banken wollen fusionieren.|Obě banky se chtějí sloučit.
sanieren|Das alte Schulgebäude wird saniert.|Stará budova školy se rekonstruuje.
abmahnen|Der Mitarbeiter wurde wegen Verspätung abgemahnt.|Zaměstnanec dostal kvůli zpoždění písemné napomenutí.
anfechten|Er will das Testament anfechten.|Chce napadnout závěť.
beglaubigen|Die Kopie muss notariell beglaubigt werden.|Kopie musí být notářsky ověřena.
erlassen|Die Regierung hat neue Vorschriften erlassen.|Vláda vydala nové předpisy.
widerrufen|Sie können den Vertrag innerhalb von 14 Tagen widerrufen.|Od smlouvy můžete do 14 dnů odstoupit.
anstiften|Er hat seine Freunde zu dem Streich angestiftet.|Navedl své kamarády k tomu žertu.
ausgrenzen|Niemand sollte wegen seiner Herkunft ausgegrenzt werden.|Nikdo by neměl být vyloučen kvůli svému původu.
benachteiligen|Das neue Gesetz benachteiligt Familien mit Kindern.|Nový zákon znevýhodňuje rodiny s dětmi.
eingliedern|Die Flüchtlinge sollen schnell in den Arbeitsmarkt eingegliedert werden.|Uprchlíci mají být rychle začleněni na trh práce.
mitgestalten|Die Bürger dürfen den Park mitgestalten.|Občané se mohou podílet na podobě parku.
spalten|Die Frage spaltet das ganze Land.|Ta otázka rozděluje celou zemi.
sich auflehnen|Die Arbeiter lehnten sich gegen die Ungerechtigkeit auf.|Dělníci se vzepřeli nespravedlnosti.
sich bewähren|Die neue Methode hat sich bewährt.|Nová metoda se osvědčila.
sich zurückziehen|Nach dem Skandal zog er sich aus der Politik zurück.|Po skandálu se stáhl z politiky.
sich überwinden|Ich musste mich überwinden, ihn anzurufen.|Musel(a) jsem se přemoci, abych mu zavolal(a).
sich abfinden|Mit dieser Entscheidung kann ich mich nicht abfinden.|S tímto rozhodnutím se nemůžu smířit.
sich empören|Viele empörten sich über die hohen Preise.|Mnoho lidí se pohoršovalo nad vysokými cenami.
sich sehnen|Sie sehnt sich nach Ruhe.|Touží po klidu.
bereuen|Ich bereue keine einzige Minute.|Nelituji ani jediné minuty.
kränken|Seine Worte haben sie tief gekränkt.|Jeho slova ji hluboce ranila.
verdrängen|Er hat die schlimmen Erinnerungen verdrängt.|Vytěsnil ty zlé vzpomínky.
verkraften|Sie hat den Verlust nur schwer verkraftet.|Se ztrátou se vyrovnávala jen těžko.
aufblühen|Seit sie den neuen Job hat, blüht sie richtig auf.|Od té doby, co má novou práci, úplně rozkvetla.
ausfallen|Der Unterricht fällt heute aus.|Vyučování dnes odpadá.
beheben|Der Fehler wurde inzwischen behoben.|Chyba byla mezitím odstraněna.
steuern|Das System wird zentral gesteuert.|Systém je řízen centrálně.
vernetzen|Auf der Konferenz kann man sich gut vernetzen.|Na konferenci se dají dobře navázat kontakty.
abklingen|Die Schmerzen klingen langsam ab.|Bolest pomalu odeznívá.
anstecken|Pass auf, dass du die anderen nicht ansteckst.|Dávej pozor, ať nenakazíš ostatní.
lindern|Das Medikament lindert die Beschwerden.|Lék zmírňuje potíže.
erschöpfen|Die lange Reise hat ihn völlig erschöpft.|Dlouhá cesta ho úplně vyčerpala.
abholzen|Für die Straße wurde ein ganzer Wald abgeholzt.|Kvůli silnici byl vykácen celý les.
ausstoßen|Ältere Autos stoßen mehr CO2 aus.|Starší auta vypouštějí víc CO2.
eindämmen|Man versucht, die Ausbreitung des Virus einzudämmen.|Snaží se omezit šíření viru.
schonen|Mit dem Rad schonst du die Umwelt.|Na kole šetříš životní prostředí.
aufarbeiten|Das Land muss seine Geschichte aufarbeiten.|Země se musí vyrovnat se svou historií.
inszenieren|Er hat das Stück modern inszeniert.|Inscenoval hru moderně.
verkörpern|Sie verkörpert die Rolle mit großer Überzeugung.|Ztvárňuje tu roli velmi přesvědčivě.
würdigen|Der Bürgermeister würdigte ihre Verdienste.|Starosta ocenil její zásluhy.
anregen|Das Buch regt zum Nachdenken an.|Kniha podněcuje k zamyšlení.
aneignen|Er hat sich die Sprache selbst angeeignet.|Jazyk si osvojil sám.
vertiefen|Im Kurs können Sie Ihre Kenntnisse vertiefen.|V kurzu si můžete prohloubit znalosti.
nachholen|Den verpassten Stoff muss ich nachholen.|Zameškanou látku musím dohnat.
ausharren|Die Bergsteiger mussten die Nacht im Zelt ausharren.|Horolezci museli vydržet noc ve stanu.
beherrschen|Sie beherrscht vier Sprachen fließend.|Ovládá plynně čtyři jazyky.
bewerkstelligen|Wie sollen wir das bis morgen bewerkstelligen?|Jak to máme do zítřka zařídit?
einbüßen|Die Partei hat viele Stimmen eingebüßt.|Strana přišla o mnoho hlasů.
entbehren|Die Behauptung entbehrt jeder Grundlage.|Tvrzení postrádá jakýkoli základ.
heranziehen|Für die Analyse wurden mehrere Studien herangezogen.|Pro analýzu bylo použito několik studií.
innehaben|Sie hat den Posten seit fünf Jahren inne.|Tu funkci zastává pět let.
nachlassen|Der Regen lässt langsam nach.|Déšť pomalu slábne.
scheuen|Er scheut keine Mühe.|Nebojí se žádné námahy.
überbrücken|Mit dem Nebenjob überbrückt sie die Zeit bis zum Studium.|Brigádou si překlenuje čas do začátku studia.
unterlaufen|Bei der Berechnung ist mir ein Fehler unterlaufen.|Při výpočtu se mi vloudila chyba.
verfehlen|Der Ball verfehlte das Tor nur knapp.|Míč jen těsně minul bránu.
vergewissern|Ich wollte mich nur vergewissern, dass alles in Ordnung ist.|Chtěl(a) jsem se jen ujistit, že je všechno v pořádku.
verkennen|Man darf die Gefahr nicht verkennen.|Nebezpečí se nesmí podceňovat.
verschärfen|Die Regierung will die Regeln verschärfen.|Vláda chce zpřísnit pravidla.
verwerfen|Der Plan wurde schließlich verworfen.|Plán byl nakonec zavržen.
zuspitzen|Die Lage hat sich weiter zugespitzt.|Situace se dál vyostřila.
zuvorkommen|Er wollte der Konkurrenz zuvorkommen.|Chtěl předběhnout konkurenci.
ausschöpfen|Wir haben noch nicht alle Möglichkeiten ausgeschöpft.|Ještě jsme nevyčerpali všechny možnosti.
beibringen|Mein Vater hat mir das Schwimmen beigebracht.|Táta mě naučil plavat.
einhergehen|Mehr Freiheit geht mit mehr Verantwortung einher.|Víc svobody jde ruku v ruce s větší odpovědností.
erübrigen|Damit erübrigt sich jede weitere Diskussion.|Tím je jakákoli další diskuse zbytečná.
gewähren|Die Bank gewährte ihm einen Kredit.|Banka mu poskytla úvěr.
hervorrufen|Die Nachricht rief große Unruhe hervor.|Zpráva vyvolala velký neklid.
standhalten|Das Gebäude hat dem Sturm standgehalten.|Budova odolala bouři.
abwegig|Dieser Gedanke ist gar nicht so abwegig.|Ta myšlenka není vůbec tak scestná.
angebracht|Eine Entschuldigung wäre hier angebracht.|Omluva by tu byla na místě.
ausgewogen|Achte auf eine ausgewogene Ernährung.|Dbej na vyváženou stravu.
bahnbrechend|Die Erfindung war bahnbrechend.|Ten vynález byl průkopnický.
bedenklich|Die Entwicklung ist äußerst bedenklich.|Vývoj je velmi znepokojivý.
belanglos|Diese Details sind völlig belanglos.|Tyto detaily jsou zcela bezvýznamné.
beachtlich|Sie hat beachtliche Fortschritte gemacht.|Udělala pozoruhodné pokroky.
dürftig|Die Beweise sind ziemlich dürftig.|Důkazy jsou dost chabé.
einschlägig|Er hat einschlägige Erfahrung im Vertrieb.|Má příslušnou praxi v prodeji.
fundiert|Sie hat fundierte Kenntnisse in Statistik.|Má podložené znalosti statistiky.
gravierend|Das hätte gravierende Folgen.|To by mělo závažné následky.
hinfällig|Durch die neue Regelung ist der alte Plan hinfällig.|Novou úpravou je starý plán neplatný.
lückenhaft|Seine Angaben waren lückenhaft.|Jeho údaje byly neúplné.
maßgeblich|Sie war maßgeblich an dem Erfolg beteiligt.|Na úspěchu se rozhodující měrou podílela.
naheliegend|Die Lösung ist eigentlich naheliegend.|Řešení je vlastně nasnadě.
plausibel|Seine Erklärung klingt plausibel.|Jeho vysvětlení zní věrohodně.
stichhaltig|Haben Sie stichhaltige Beweise?|Máte průkazné důkazy?
tiefgreifend|Die Reform bringt tiefgreifende Veränderungen.|Reforma přináší zásadní změny.
triftig|Er hatte einen triftigen Grund, abzusagen.|Měl pádný důvod to odřeknout.
unabdingbar|Gute Deutschkenntnisse sind unabdingbar.|Dobrá znalost němčiny je nezbytná.
unerlässlich|Für die Stelle ist ein Führerschein unerlässlich.|Pro tuto pozici je řidičský průkaz nezbytný.
unzulänglich|Die Sicherheitsmaßnahmen waren unzulänglich.|Bezpečnostní opatření byla nedostačující.
vertretbar|Der Preis ist gerade noch vertretbar.|Cena je ještě obhajitelná.
vielversprechend|Die ersten Ergebnisse sind vielversprechend.|První výsledky jsou slibné.
weitreichend|Die Entscheidung hat weitreichende Folgen.|Rozhodnutí má dalekosáhlé následky.
zweckmäßig|Die Einrichtung ist einfach, aber zweckmäßig.|Zařízení je jednoduché, ale účelné.
zweifelhaft|Es ist zweifelhaft, ob das funktioniert.|Je pochybné, jestli to bude fungovat.
zutreffend|Bitte kreuzen Sie Zutreffendes an.|Označte prosím křížkem, co platí.
aufgeschlossen|Sie ist neuen Ideen gegenüber sehr aufgeschlossen.|Je velmi otevřená novým nápadům.
beharrlich|Beharrlich verfolgte er sein Ziel.|Vytrvale šel za svým cílem.
besonnen|In der Krise reagierte sie besonnen.|V krizi reagovala rozvážně.
einfühlsam|Er ist ein einfühlsamer Zuhörer.|Je empatický posluchač.
gelassen|Trotz des Stresses blieb er gelassen.|Navzdory stresu zůstal klidný.
gewandt|Sie ist im Umgang mit Kunden sehr gewandt.|V jednání se zákazníky je velmi obratná.
hartnäckig|Die Erkältung ist ziemlich hartnäckig.|To nachlazení je dost vytrvalé.
redegewandt|Der Anwalt ist äußerst redegewandt.|Advokát je nesmírně výřečný.
souverän|Sie hat die Prüfung souverän bestanden.|Zkoušku složila suverénně.
taktvoll|Er hat das Thema taktvoll angesprochen.|To téma otevřel taktně.
unbeholfen|Er wirkte etwas unbeholfen.|Působil trochu nešikovně.
verbindlich|Die Anmeldung ist verbindlich.|Přihláška je závazná.
vorausschauend|Vorausschauendes Fahren spart Benzin.|Předvídavá jízda šetří benzín.
weitsichtig|Das war eine weitsichtige Entscheidung.|To bylo prozíravé rozhodnutí.
zielstrebig|Sie ist sehr zielstrebig und fleißig.|Je velmi cílevědomá a pilná.
zuvorkommend|Das Personal im Hotel war sehr zuvorkommend.|Personál v hotelu byl velmi ochotný.
bestürzt|Wir sind zutiefst bestürzt über die Nachricht.|Ta zpráva nás hluboce zděsila.
empört|Die Anwohner sind empört über den Lärm.|Obyvatelé jsou pobouřeni hlukem.
gekränkt|Sie war gekränkt, weil niemand ihr gratuliert hatte.|Byla uražená, protože jí nikdo nepogratuloval.
ratlos|Die Ärzte stehen vor einem Rätsel und sind ratlos.|Lékaři stojí před záhadou a jsou bezradní.
verbittert|Nach der Scheidung wurde er verbittert.|Po rozvodu zahořkl.
verlegen|Sie lächelte verlegen.|Rozpačitě se usmála.
wehmütig|Wehmütig blickte sie auf das alte Haus.|Nostalgicky se dívala na starý dům.
zuversichtlich|Ich bin zuversichtlich, dass wir es schaffen.|Jsem optimista, že to zvládneme.
angespannt|Die Stimmung im Raum war angespannt.|Nálada v místnosti byla napjatá.
ehrenamtlich|Sie arbeitet ehrenamtlich im Tierheim.|Dobrovolně pracuje v útulku.
rechtskräftig|Das Urteil ist noch nicht rechtskräftig.|Rozsudek ještě není pravomocný.
rechtswidrig|Die Kündigung war rechtswidrig.|Výpověď byla protiprávní.
strafbar|Das ist in Deutschland strafbar.|To je v Německu trestné.
unverbindlich|Fordern Sie ein unverbindliches Angebot an.|Vyžádejte si nezávaznou nabídku.
zulässig|Diese Geschwindigkeit ist hier nicht zulässig.|Tato rychlost tu není přípustná.
gemeinnützig|Der Verein ist als gemeinnützig anerkannt.|Spolek je uznán jako obecně prospěšný.
benachteiligt|Kinder aus armen Familien sind oft benachteiligt.|Děti z chudých rodin jsou často znevýhodněné.
gleichberechtigt|Alle Partner sind gleichberechtigt.|Všichni partneři jsou rovnoprávní.
multikulturell|Berlin ist eine multikulturelle Stadt.|Berlín je multikulturní město.
klimaneutral|Die Stadt will bis 2040 klimaneutral werden.|Město chce být do roku 2040 klimaticky neutrální.
erneuerbar|Der Anteil erneuerbarer Energien wächst.|Podíl obnovitelných energií roste.
störanfällig|Die alte Anlage ist sehr störanfällig.|Staré zařízení je velmi náchylné k poruchám.
benutzerfreundlich|Die neue App ist sehr benutzerfreundlich.|Nová aplikace je velmi uživatelsky přívětivá.
zukunftsweisend|Das Projekt gilt als zukunftsweisend.|Projekt je považován za perspektivní.
ansteckend|Ihr Lachen ist ansteckend.|Její smích je nakažlivý.
chronisch|Er leidet an chronischen Rückenschmerzen.|Trpí chronickými bolestmi zad.
heilbar|Die Krankheit ist heute gut heilbar.|Ta nemoc je dnes dobře vyléčitelná.
zeitgenössisch|Das Museum zeigt zeitgenössische Kunst.|Muzeum vystavuje současné umění.
vielschichtig|Das Problem ist vielschichtiger, als es scheint.|Problém je mnohovrstevnatější, než se zdá.
anschaulich|Die Lehrerin erklärt alles sehr anschaulich.|Učitelka vysvětluje všechno velmi názorně.
wissenschaftlich|Das ist wissenschaftlich nicht bewiesen.|To není vědecky prokázané.
lehrreich|Der Ausflug war sehr lehrreich.|Výlet byl velmi poučný.
beiläufig|Er erwähnte beiläufig, dass er kündigen will.|Mimochodem zmínil, že chce dát výpověď.
demnach|Demnach hätten wir mehr Zeit gebraucht.|Podle toho bychom bývali potřebovali víc času.
diesbezüglich|Diesbezüglich gibt es noch offene Fragen.|V tomto ohledu jsou ještě otevřené otázky.
ebenso|Sie spricht Deutsch ebenso gut wie Englisch.|Mluví německy stejně dobře jako anglicky.
fortan|Fortan wollte er nur noch Rad fahren.|Odteď chtěl jezdit už jen na kole.
gleichwohl|Die Aufgabe war schwer, gleichwohl haben wir sie gelöst.|Úkol byl těžký, nicméně jsme ho vyřešili.
hierdurch|Hierdurch sparen wir viel Zeit.|Díky tomu ušetříme hodně času.
immerhin|Immerhin hat es nicht geregnet.|Aspoň že nepršelo.
insofern|Insofern hast du recht.|V tomto smyslu máš pravdu.
mitunter|Mitunter dauert es etwas länger.|Občas to trvá trochu déle.
nichtsdestotrotz|Nichtsdestotrotz bleibt das Risiko bestehen.|Přesto riziko trvá.
schlichtweg|Das ist schlichtweg falsch.|To je prostě špatně.
somit|Somit ist das Problem gelöst.|Tím je problém vyřešen.
umso|Umso besser, wenn du früher kommst.|Tím lépe, když přijdeš dřív.
unterdessen|Unterdessen hatte es angefangen zu schneien.|Mezitím začalo sněžit.
vielmehr|Es geht nicht um Geld, vielmehr um Respekt.|Nejde o peníze, spíš o respekt.
zudem|Die Wohnung ist günstig und zudem zentral gelegen.|Byt je levný a navíc v centru.
zwangsläufig|Das führt zwangsläufig zu Problemen.|To nevyhnutelně vede k problémům.
zweifellos|Das ist zweifellos ihr bestes Buch.|To je nepochybně její nejlepší kniha.
es sei denn|Wir treffen uns um acht, es sei denn, es regnet.|Sejdeme se v osm, ledaže by pršelo.
geschweige denn|Ich habe keine Zeit, geschweige denn Lust.|Nemám čas, natož chuť.
anhand|Anhand dieses Beispiels wird das Prinzip klar.|Na tomto příkladu je princip jasný.
binnen|Die Antwort kommt binnen einer Woche.|Odpověď přijde do týdne.
kraft|Kraft seines Amtes darf er das entscheiden.|Na základě svého úřadu o tom smí rozhodnout.
mangels|Mangels Interesse wurde der Kurs abgesagt.|Pro nedostatek zájmu byl kurz zrušen.
seitens|Seitens der Firma gab es keine Reaktion.|Ze strany firmy nepřišla žádná reakce.
ungeachtet|Ungeachtet aller Warnungen fuhr er los.|Bez ohledu na všechna varování vyjel.
unweit|Das Hotel liegt unweit des Bahnhofs.|Hotel leží nedaleko nádraží.
zwecks|Zwecks besserer Planung bitten wir um Anmeldung.|Za účelem lepšího plánování prosíme o přihlášení.
zufolge|Einem Bericht zufolge sind die Mieten gestiegen.|Podle jedné zprávy vzrostly nájmy.
etwas in Kauf nehmen|Für die schöne Lage nehmen wir den langen Weg in Kauf.|Kvůli krásné poloze se smíříme s dlouhou cestou.
zur Sprache bringen|Ich möchte heute ein Problem zur Sprache bringen.|Dnes bych rád(a) nadhodil(a) jeden problém.
in Frage stellen|Er stellt die ganze Methode in Frage.|Zpochybňuje celou metodu.
zur Verfügung stellen|Die Firma stellt uns einen Raum zur Verfügung.|Firma nám poskytne místnost.
in Betracht ziehen|Wir ziehen auch andere Möglichkeiten in Betracht.|Bereme v úvahu i jiné možnosti.
Rücksicht nehmen|Bitte nehmen Sie Rücksicht auf die Nachbarn.|Berte prosím ohled na sousedy.
zum Ausdruck bringen|Er brachte seine Enttäuschung deutlich zum Ausdruck.|Své zklamání jasně vyjádřil.
Bescheid geben|Gib mir bitte Bescheid, wenn du ankommst.|Dej mi prosím vědět, až dorazíš.
den Ausschlag geben|Am Ende gab der Preis den Ausschlag.|Nakonec rozhodla cena.
ins Gewicht fallen|Diese kleinen Fehler fallen kaum ins Gewicht.|Tyto drobné chyby skoro nemají váhu.
auf der Hand liegen|Die Vorteile liegen auf der Hand.|Výhody jsou nasnadě.
in Kraft treten|Das Gesetz tritt im Januar in Kraft.|Zákon vstoupí v platnost v lednu.
zur Rechenschaft ziehen|Die Verantwortlichen müssen zur Rechenschaft gezogen werden.|Odpovědní musí být pohnáni k odpovědnosti.
Abstand nehmen|Wir haben von dem Plan Abstand genommen.|Od plánu jsme upustili.
einen Beitrag leisten|Jeder kann einen Beitrag zum Klimaschutz leisten.|Každý může přispět k ochraně klimatu.
Maßnahmen ergreifen|Die Stadt muss sofort Maßnahmen ergreifen.|Město musí okamžitě přijmout opatření.
eine Rolle spielen|Das Alter spielt dabei keine Rolle.|Věk při tom nehraje roli.
Wert legen auf|Wir legen großen Wert auf Qualität.|Klademe velký důraz na kvalitu.
im Vordergrund stehen|Bei uns steht der Mensch im Vordergrund.|U nás je v popředí člověk.
unter Druck setzen|Lass dich nicht unter Druck setzen.|Nenech na sebe vyvíjet tlak.
die Weichen stellen|Mit dieser Entscheidung werden die Weichen für die Zukunft gestellt.|Tímto rozhodnutím se nastavuje směr do budoucna.
auf Augenhöhe|Wir wollen mit unseren Partnern auf Augenhöhe verhandeln.|S partnery chceme jednat jako rovný s rovným.
im Großen und Ganzen|Im Großen und Ganzen bin ich zufrieden.|Celkově vzato jsem spokojený(á).
nach wie vor|Das Problem besteht nach wie vor.|Problém stále trvá.
im Nachhinein|Im Nachhinein war es die richtige Entscheidung.|Zpětně to bylo správné rozhodnutí.
auf Anhieb|Sie hat die Prüfung auf Anhieb bestanden.|Zkoušku složila napoprvé.
unter Umständen|Unter Umständen dauert es länger.|Za určitých okolností to potrvá déle.
in erster Linie|Es geht in erster Linie um die Sicherheit.|Jde především o bezpečnost.
im Zuge|Im Zuge der Renovierung wurde auch die Heizung erneuert.|V rámci rekonstrukce se obnovilo i topení.
von Grund auf|Das Haus wurde von Grund auf renoviert.|Dům byl zrekonstruován od základu.
der Teufelskreis|Schulden können zu einem Teufelskreis werden.|Dluhy se mohou stát bludným kruhem.
die Zwickmühle|Ich stecke in einer echten Zwickmühle.|Jsem ve skutečném dilematu.
der Knackpunkt|Der Knackpunkt ist die Finanzierung.|Jádrem problému je financování.
der Stolperstein|Die Bürokratie ist oft ein Stolperstein.|Byrokracie bývá často kamenem úrazu.
die Durststrecke|Nach einer langen Durststrecke hat die Mannschaft wieder gewonnen.|Po dlouhém těžkém období tým zase vyhrál.
der Lichtblick|Die guten Zahlen sind ein Lichtblick.|Dobrá čísla jsou zábleskem naděje.
der Wendepunkt|Das Treffen war ein Wendepunkt in ihrem Leben.|To setkání bylo bodem obratu v jejím životě.
die Kehrseite|Jede Medaille hat ihre Kehrseite.|Každá mince má dvě strany.
der Handlungsbedarf|Hier besteht dringender Handlungsbedarf.|Tady je naléhavě potřeba jednat.
die Eigenverantwortung|Im Homeoffice ist viel Eigenverantwortung gefragt.|Při práci z domova je potřeba hodně vlastní odpovědnosti.
die Zumutung|Diese Wartezeit ist eine echte Zumutung.|Tahle čekací doba je skutečně neúnosná.
die Gegebenheit|Wir müssen uns den örtlichen Gegebenheiten anpassen.|Musíme se přizpůsobit místním podmínkám.
die Begebenheit|Der Film beruht auf einer wahren Begebenheit.|Film vychází ze skutečné události.
die Hinterlassenschaft|Die Hinterlassenschaft des Künstlers wird im Museum gezeigt.|Pozůstalost umělce je vystavena v muzeu.
der Werdegang|Erzählen Sie uns etwas über Ihren beruflichen Werdegang.|Řekněte nám něco o své profesní dráze.
die Laufbahn|Er begann seine Laufbahn als Journalist.|Svou kariéru začal jako novinář.
die Anlaufstelle|Die Beratungsstelle ist die erste Anlaufstelle für Fragen.|Poradna je prvním kontaktním místem pro dotazy.
der Ansprechpartner|Ihr Ansprechpartner ist Herr Müller.|Vaší kontaktní osobou je pan Müller.
die Rücksprache|Nach Rücksprache mit dem Chef kann ich zusagen.|Po konzultaci se šéfem můžu potvrdit.
die Nachbesserung|Das Gesetz braucht dringend eine Nachbesserung.|Zákon naléhavě potřebuje dodatečnou opravu.
die Rückerstattung|Die Rückerstattung des Betrags erfolgt in fünf Tagen.|Vrácení částky proběhne do pěti dnů.
die Anzahlung|Für die Reservierung ist eine Anzahlung nötig.|Pro rezervaci je nutná záloha.
`;
// </PRIKLADY>
// Tvary a další významy: zdroj je kurzy/tvary/de-*.txt, vkládá je tools/tvary.py.
// <TVARY>
const VOCAB_FORMS_RAW = `
ihr / ihre||Ihr / Ihre (velké I) = Váš / Vaše (vykání)
was||něco (hovorově: was = etwas)
wo||kdepak
ja||jo (hovorově)
danke||díky
hallo||haló, nazdar
guten Morgen||dobré jitro
Entschuldigung||promiň, omluva
oder||anebo
aber||avšak
denn||neboť
auch||též
sehr||velice, moc
viel|mehr · am meisten|mnohem (viel besser)
gern|lieber · am liebsten|
nur||jenom
immer||vždycky, stále
oft|öfter · am öftesten|
jetzt||nyní
gleich||stejný (das gleiche Auto)
bald|eher · am ehesten|brzo
schon||již
später||pozdější
früh|früher · am frühesten|raný, časně
spät|später · am spätesten|pozdní
hier||zde, tu
da||protože (spojka da), tu
links||nalevo
rechts||napravo
geradeaus||přímo
in||ve, dovnitř
aus||ze, ven
nach||podle (nach dem Essen = po jídle; meiner Meinung nach = podle mě)
von||ode
zu||příliš (zu teuer)
für||za (danke für …)
ohne||beze
vor||před (časem): vor zwei Jahren = před dvěma lety
eins||jeden
zwei||dvě
der Tag|Pl. die Tage|
die Woche|Pl. die Wochen|
der Monat|Pl. die Monate|
das Jahr|Pl. die Jahre|
die Stunde|Pl. die Stunden|vyučovací hodina
die Minute|Pl. die Minuten|
die Uhr|Pl. die Uhren|hodina (um drei Uhr = ve tři hodiny)
die Zeit|Pl. die Zeiten|doba
der Morgen|Pl. die Morgen|jitro; morgen (malé m) = zítra
der Vormittag|Pl. die Vormittage|
der Mittag|Pl. die Mittage|
der Nachmittag|Pl. die Nachmittage|
der Abend|Pl. die Abende|
die Nacht|Pl. die Nächte|
das Wochenende|Pl. die Wochenenden|
der Montag|Pl. die Montage|
der Dienstag|Pl. die Dienstage|úterek
der Mittwoch|Pl. die Mittwoche|
der Donnerstag|Pl. die Donnerstage|
der Freitag|Pl. die Freitage|
der Samstag|Pl. die Samstage|
der Sonntag|Pl. die Sonntage|
der Januar|Pl. die Januare|
der Sommer|Pl. die Sommer|
der Winter|Pl. die Winter|
der Frühling|Pl. die Frühlinge|
der Herbst|Pl. die Herbste|
der Geburtstag|Pl. die Geburtstage|
das Kind|Pl. die Kinder|
die Kinder|j. č. das Kind|
die Eltern|jen množné číslo|
die Mutter|Pl. die Mütter|máma, maminka
der Vater|Pl. die Väter|táta
der Sohn|Pl. die Söhne|
die Tochter|Pl. die Töchter|
die Familie|Pl. die Familien|
die Oma|Pl. die Omas|
der Opa|Pl. die Opas|
der Freund|Pl. die Freunde|kluk, partner (mein Freund)
die Freundin|Pl. die Freundinnen|holka, partnerka (meine Freundin)
der Mensch|Pl. die Menschen|
die Leute|jen množné číslo|
der Herr|Pl. die Herren|pan (Herr Müller)
das Baby|Pl. die Babys|nemluvně, kojenec
der Junge|Pl. die Jungen|kluk, hoch
das Mädchen|Pl. die Mädchen|děvče, holka
der Name|Pl. die Namen|název
der Vorname|Pl. die Vornamen|
die Adresse|Pl. die Adressen|
die Telefonnummer|Pl. die Telefonnummern|
das Alter|jen j. č.|stáří
das Land|Pl. die Länder|pevnina, půda
die Sprache|Pl. die Sprachen|
das Zimmer|Pl. die Zimmer|místnost
die Küche|Pl. die Küchen|kuchyně (jídlo: die italienische Küche)
das Bad|Pl. die Bäder|koupel, lázně
das Schlafzimmer|Pl. die Schlafzimmer|
der Tisch|Pl. die Tische|
der Stuhl|Pl. die Stühle|
das Bett|Pl. die Betten|lůžko
das Sofa|Pl. die Sofas|
der Schrank|Pl. die Schränke|
die Tür|Pl. die Türen|
das Fenster|Pl. die Fenster|
die Lampe|Pl. die Lampen|
der Schlüssel|Pl. die Schlüssel|
der Garten|Pl. die Gärten|
der Balkon|Pl. die Balkone / Balkons|
die Straße|Pl. die Straßen|silnice
der Platz|Pl. die Plätze|prostor, umístění
das Dorf|Pl. die Dörfer|ves
die Schule|Pl. die Schulen|
der Supermarkt|Pl. die Supermärkte|
das Geschäft|Pl. die Geschäfte|obchod (byznys)
der Laden|Pl. die Läden|krám, prodejna
die Bäckerei|Pl. die Bäckereien|pekařství
die Bank|Pl. die Banken (banky) / die Bänke (lavice)|
die Post|jen j. č.|
die Apotheke|Pl. die Apotheken|
das Krankenhaus|Pl. die Krankenhäuser|
der Arzt|Pl. die Ärzte|doktor
das Restaurant|Pl. die Restaurants|
das Café|Pl. die Cafés|
das Hotel|Pl. die Hotels|
der Park|Pl. die Parks|
das Kino|Pl. die Kinos|
der Bahnhof|Pl. die Bahnhöfe|
der Bus|Pl. die Busse|
die Bahn|Pl. die Bahnen|železnice
die U-Bahn|Pl. die U-Bahnen|
die Straßenbahn|Pl. die Straßenbahnen|
das Auto|Pl. die Autos|
das Fahrrad|Pl. die Fahrräder|
das Taxi|Pl. die Taxis|taxík
die Haltestelle|Pl. die Haltestellen|
das Ticket|Pl. die Tickets|vstupenka
die Milch|jen j. č.|
der Saft|Pl. die Säfte|
das Bier|Pl. die Biere|
der Wein|Pl. die Weine|vinná réva
das Essen|jen j. č.|jedení
das Frühstück|Pl. die Frühstücke|
das Mittagessen|Pl. die Mittagessen|
das Abendessen|Pl. die Abendessen|
der Apfel|Pl. die Äpfel|
die Banane|Pl. die Bananen|
das Obst|jen j. č.|
das Gemüse|jen j. č.|
die Kartoffel|Pl. die Kartoffeln|brambor
die Tomate|Pl. die Tomaten|
der Salat|Pl. die Salate|hlávkový salát
das Fleisch|jen j. č.|
der Fisch|Pl. die Fische|
das Ei|Pl. die Eier|vajíčko
der Käse|jen j. č.|
die Butter|jen j. č.|
die Wurst|Pl. die Würste|párek, vuřt
der Reis|jen j. č.|
die Nudeln|j. č. die Nudel|
die Suppe|Pl. die Suppen|
der Kuchen|Pl. die Kuchen|
die Schokolade|Pl. die Schokoladen|
das Brötchen|Pl. die Brötchen|
der Zucker|jen j. č.|
das Salz|jen j. č.|
die Pizza|Pl. die Pizzas / Pizzen|
das Glas|Pl. die Gläser|sklo
die Tasse|Pl. die Tassen|
die Flasche|Pl. die Flaschen|
der Teller|Pl. die Teller|
die Arbeit|Pl. die Arbeiten|zaměstnání
der Beruf|Pl. die Berufe|profese
das Büro|Pl. die Büros|
die Firma|Pl. die Firmen|
der Kollege|Pl. die Kollegen|
die Kollegin|Pl. die Kolleginnen|
der Chef|Pl. die Chefs|
der Lehrer|Pl. die Lehrer|
die Lehrerin|Pl. die Lehrerinnen|
der Student|Pl. die Studenten|
die Studentin|Pl. die Studentinnen|
der Schüler|Pl. die Schüler|
der Kurs|Pl. die Kurse|
die Klasse|Pl. die Klassen|
das Buch|Pl. die Bücher|
das Heft|Pl. die Hefte|číslo časopisu
der Kuli|Pl. die Kulis|
das Papier|Pl. die Papiere|doklady (Pl. die Papiere)
das Wort|Pl. die Wörter (slova) / die Worte (výroky)|
der Satz|Pl. die Sätze|sada (v tenise)
die Frage|Pl. die Fragen|
die Antwort|Pl. die Antworten|
die Hausaufgabe|Pl. die Hausaufgaben|
das Geld|jen j. č.|
der Euro|Pl. die Euro(s)|
der Preis|Pl. die Preise|cena (ocenění), odměna
die Kasse|Pl. die Kassen|
die Tasche|Pl. die Taschen|kapsa, kabelka
die Kleidung|jen j. č.|oděv
die Hose|Pl. die Hosen|
das Hemd|Pl. die Hemden|
das T-Shirt|Pl. die T-Shirts|
das Kleid|Pl. die Kleider|Pl. die Kleider = oblečení
die Jacke|Pl. die Jacken|
der Mantel|Pl. die Mäntel|plášť
der Schuh|Pl. die Schuhe|
die Schuhe|j. č. der Schuh|
der Rock|Pl. die Röcke|rock (hudba)
die Mütze|Pl. die Mützen|
das Handy|Pl. die Handys|
der Computer|Pl. die Computer|
das Telefon|Pl. die Telefone|
die E-Mail|Pl. die E-Mails|
das Internet|jen j. č.|
der Fernseher|Pl. die Fernseher|
das Foto|Pl. die Fotos|
der Brief|Pl. die Briefe|
die Nachricht|Pl. die Nachrichten|Pl. die Nachrichten = zprávy (v televizi)
die Zeitung|Pl. die Zeitungen|
der Körper|Pl. die Körper|těleso
der Kopf|Pl. die Köpfe|
das Auge|Pl. die Augen|
das Ohr|Pl. die Ohren|
die Nase|Pl. die Nasen|
der Mund|Pl. die Münder|pusa
der Zahn|Pl. die Zähne|
die Hand|Pl. die Hände|
der Arm|Pl. die Arme|
das Bein|Pl. die Beine|
der Fuß|Pl. die Füße|zu Fuß = pěšky
der Bauch|Pl. die Bäuche|
der Rücken|Pl. die Rücken|hřbet
das Haar|Pl. die Haare|
die Haare|j. č. das Haar|
das Fieber|jen j. č.|
die Tablette|Pl. die Tabletten|pilulka
das Wetter|jen j. č.|
die Sonne|Pl. die Sonnen|
der Regen|jen j. č.|
der Schnee|jen j. č.|
der Wind|Pl. die Winde|
der Himmel|Pl. die Himmel|obloha
der Baum|Pl. die Bäume|
die Blume|Pl. die Blumen|květ
der Hund|Pl. die Hunde|
die Katze|Pl. die Katzen|
das Tier|Pl. die Tiere|živočich
der Vogel|Pl. die Vögel|
das Pferd|Pl. die Pferde|
die Farbe|Pl. die Farben|
rot|röter · am rötesten|rudý, zrzavý
alt|älter · am ältesten|
jung|jünger · am jüngsten|
schön|schöner · am schönsten|
lang|länger · am längsten|
kurz|kürzer · am kürzesten|
billig|billiger · am billigsten|laciný
teuer|teurer · am teuersten|
schlecht|schlechter · am schlechtesten|zlý
falsch||falešný
heiß|heißer · am heißesten|
leicht|leichter · am leichtesten|
schwer|schwerer · am schwersten|
laut||hlučný; laut (+ Gen./Dat.) = podle
krank|kränker · am kränksten|chorý
gesund|gesünder · am gesündesten|
süß||líbezný
frei||svobodný; zdarma
freundlich||vlídný
wichtig||závažný
fertig||připravený
nah|näher · am nächsten|
weit|weiter · am weitesten|široký
werden|wird · wurde · ist geworden|bude (pomocné sloveso budoucího času)
machen|macht · machte · hat gemacht|udělat
gehen|geht · ging · ist gegangen|chodit; Wie geht's? = Jak se máš?
kommen|kommt · kam · ist gekommen|přicházet, přijíždět
fahren|fährt · fuhr · ist gefahren|jezdit, řídit
laufen|läuft · lief · ist gelaufen|běhat
fliegen|fliegt · flog · ist geflogen|létat
essen|isst · aß · hat gegessen|
kochen|kocht · kochte · hat gekocht|uvařit
bestellen|bestellt · bestellte · hat bestellt|
bezahlen|bezahlt · bezahlte · hat bezahlt|platit
kosten|kostet · kostete · hat gekostet|ochutnat
nehmen|nimmt · nahm · hat genommen|brát
geben|gibt · gab · hat gegeben|dávat; es gibt = je, existuje
bringen|bringt · brachte · hat gebracht|přinášet, přivést
brauchen|braucht · brauchte · hat gebraucht|
finden|findet · fand · hat gefunden|nacházet; myslet si (Ich finde …)
sehen|sieht · sah · hat gesehen|uvidět
hören|hört · hörte · hat gehört|poslouchat
lesen|liest · las · hat gelesen|přečíst
schreiben|schreibt · schrieb · hat geschrieben|napsat
fragen|fragt · fragte · hat gefragt|ptát se
antworten|antwortet · antwortete · hat geantwortet|odpovídat
sagen|sagt · sagte · hat gesagt|říkat
heißen|heißt · hieß · hat geheißen|znamenat (das heißt = to znamená)
verstehen|versteht · verstand · hat verstanden|chápat, pochopit
wissen|weiß · wusste · hat gewusst|
kennen|kennt · kannte · hat gekannt|
glauben|glaubt · glaubte · hat geglaubt|
denken|denkt · dachte · hat gedacht|
möchten|möchte (minulý čas: wollte)|
mögen|mag · mochte · hat gemocht|
können|kann · konnte · hat gekonnt|
müssen|muss · musste · hat gemusst|
wollen|will · wollte · hat gewollt|
dürfen|darf · durfte · hat gedurft|
sollen|soll · sollte · hat gesollt|
spielen|spielt · spielte · hat gespielt|
schlafen|schläft · schlief · hat geschlafen|
aufstehen|steht auf · stand auf · ist aufgestanden|vstát
duschen|duscht · duschte · hat geduscht|
helfen|hilft · half · hat geholfen|pomáhat
öffnen|öffnet · öffnete · hat geöffnet|otevírat
schließen|schließt · schloss · hat geschlossen|zavírat, končit
warten|wartet · wartete · hat gewartet|počkat
bleiben|bleibt · blieb · ist geblieben|zůstávat
liegen|liegt · lag · hat gelegen|
stehen|steht · stand · hat gestanden|slušet (Das steht dir.)
sitzen|sitzt · saß · hat gesessen|
leben|lebt · lebte · hat gelebt|
lieben|liebt · liebte · hat geliebt|
besuchen|besucht · besuchte · hat besucht|navštěvovat
zeigen|zeigt · zeigte · hat gezeigt|ukazovat
anrufen|ruft an · rief an · hat angerufen|telefonovat
studieren|studiert · studierte · hat studiert|
üben|übt · übte · hat geübt|
wiederholen|wiederholt · wiederholte · hat wiederholt|zopakovat
beginnen|beginnt · begann · hat begonnen|začínat
anfangen|fängt an · fing an · hat angefangen|začínat
enden|endet · endete · hat geendet|končit
reisen|reist · reiste · ist gereist|
tanzen|tanzt · tanzte · hat getanzt|tancovat
singen|singt · sang · hat gesungen|
schwimmen|schwimmt · schwamm · ist geschwommen|
malen|malt · malte · hat gemalt|namalovat
fotografieren|fotografiert · fotografierte · hat fotografiert|fotografovat
einkaufen|kauft ein · kaufte ein · hat eingekauft|nakoupit
verkaufen|verkauft · verkaufte · hat verkauft|prodávat
mieten|mietet · mietete · hat gemietet|najmout si
putzen|putzt · putzte · hat geputzt|
waschen|wäscht · wusch · hat gewaschen|
tragen|trägt · trug · hat getragen|nést
anziehen|zieht an · zog an · hat angezogen|oblékat (si)
mitkommen|kommt mit · kam mit · ist mitgekommen|
fernsehen|sieht fern · sah fern · hat ferngesehen|
treffen|trifft · traf · hat getroffen|setkat se, trefit
zahlen|zahlt · zahlte · hat gezahlt|
holen|holt · holte · hat geholt|
legen|legt · legte · hat gelegt|pokládat
stellen|stellt · stellte · hat gestellt|klást (eine Frage stellen)
setzen|setzt · setzte · hat gesetzt|sich setzen = sednout si
fallen|fällt · fiel · ist gefallen|klesat
gewinnen|gewinnt · gewann · hat gewonnen|zvítězit, získat
verlieren|verliert · verlor · hat verloren|ztrácet, prohrávat
vergessen|vergisst · vergaß · hat vergessen|zapomínat
erklären|erklärt · erklärte · hat erklärt|prohlásit
erzählen|erzählt · erzählte · hat erzählt|povídat
die Musik|jen j. č.|muzika
der Film|Pl. die Filme|
das Spiel|Pl. die Spiele|zápas
der Sport|jen j. č.|
der Fußball|Pl. die Fußbälle|fotbalový míč
das Hobby|Pl. die Hobbys|
der Urlaub|Pl. die Urlaube|
die Reise|Pl. die Reisen|cestování
der Koffer|Pl. die Koffer|
der Pass|Pl. die Pässe|průsmyk
das Meer|Pl. die Meere|
der See|Pl. die Seen|die See = moře
der Berg|Pl. die Berge|
der Fluss|Pl. die Flüsse|tok
der Weg|Pl. die Wege|
die Ecke|Pl. die Ecken|kout
die Mitte|jen j. č.|polovina (Mitte Mai = v polovině května)
der Termin|Pl. die Termine|
das Ende|Pl. die Enden|
der Anfang|Pl. die Anfänge|počátek
die Hilfe|Pl. die Hilfen|nápověda
das Problem|Pl. die Probleme|
das Flugzeug|Pl. die Flugzeuge|letoun
der Fahrplan|Pl. die Fahrpläne|
das Gleis|Pl. die Gleise|
die Abfahrt|Pl. die Abfahrten|
die Ankunft|Pl. die Ankünfte|přílet, příchod
die Verspätung|Pl. die Verspätungen|
das Gepäck|jen j. č.|
die Grenze|Pl. die Grenzen|mez
das Ausland|jen j. č.|cizina
der Ausflug|Pl. die Ausflüge|
die Unterkunft|Pl. die Unterkünfte|nocleh
die Rezeption|Pl. die Rezeptionen|
die Übernachtung|Pl. die Übernachtungen|nocleh
der Stadtplan|Pl. die Stadtpläne|plán města
die Sehenswürdigkeit|Pl. die Sehenswürdigkeiten|
die Kirche|Pl. die Kirchen|chrám, církev
das Rathaus|Pl. die Rathäuser|
die Brücke|Pl. die Brücken|
der Markt|Pl. die Märkte|
das Zentrum|Pl. die Zentren|středisko
die Polizei|jen j. č.|
das Theater|Pl. die Theater|
das Konzert|Pl. die Konzerte|
die Ausstellung|Pl. die Ausstellungen|
die Bibliothek|Pl. die Bibliotheken|
das Schwimmbad|Pl. die Schwimmbäder|koupaliště, plovárna
der Verein|Pl. die Vereine|
die Party|Pl. die Partys|
das Fest|Pl. die Feste|
das Geschenk|Pl. die Geschenke|dar
die Einladung|Pl. die Einladungen|pozvání
die Freizeit|jen j. č.|
der Spaziergang|Pl. die Spaziergänge|
die Gitarre|Pl. die Gitarren|
das Klavier|Pl. die Klaviere|
das Lied|Pl. die Lieder|písnička
das Bild|Pl. die Bilder|fotka, výkres
die Geschichte|Pl. die Geschichten|historie, dějepis, historka
der Roman|Pl. die Romane|
die Zeitschrift|Pl. die Zeitschriften|
das Programm|Pl. die Programme|plán
die Sendung|Pl. die Sendungen|vysílání, zásilka
die Werbung|jen j. č.|propagace
das Gespräch|Pl. die Gespräche|hovor
die Meinung|Pl. die Meinungen|mínění
der Vorschlag|Pl. die Vorschläge|
die Information|Pl. die Informationen|
die Bitte|Pl. die Bitten|
der Dank|jen j. č.|
der Gruß|Pl. die Grüße|
die Entschuldigung|Pl. die Entschuldigungen|promiňte
der Ausweis|Pl. die Ausweise|
das Formular|Pl. die Formulare|
die Unterschrift|Pl. die Unterschriften|
das Amt|Pl. die Ämter|
die Praxis|Pl. die Praxen|praxe (zkušenost)
die Krankheit|Pl. die Krankheiten|choroba
die Erkältung|Pl. die Erkältungen|
der Husten|jen j. č.|
die Schmerzen|j. č. der Schmerz|
das Medikament|Pl. die Medikamente|
das Rezept|Pl. die Rezepte|recept (na jídlo)
der Unfall|Pl. die Unfälle|úraz
die Gesundheit|jen j. č.|Gesundheit! = Na zdraví! (při kýchnutí)
der Zahnarzt|Pl. die Zahnärzte|
die Versicherung|Pl. die Versicherungen|pojišťovna
der Arbeitsplatz|Pl. die Arbeitsplätze|
die Stelle|Pl. die Stellen|místo (obecně)
der Lohn|Pl. die Löhne|
das Gehalt|Pl. die Gehälter|
die Bewerbung|Pl. die Bewerbungen|
das Praktikum|Pl. die Praktika|
der Feierabend|Pl. die Feierabende|
die Pause|Pl. die Pausen|
die Besprechung|Pl. die Besprechungen|
der Kunde|Pl. die Kunden|
die Kundin|Pl. die Kundinnen|
der Mitarbeiter|Pl. die Mitarbeiter|spolupracovník
die Aufgabe|Pl. die Aufgaben|úloha
der Plan|Pl. die Pläne|úmysl
das Ziel|Pl. die Ziele|
der Erfolg|Pl. die Erfolge|
die Prüfung|Pl. die Prüfungen|kontrola
die Note|Pl. die Noten|Pl. die Noten = noty
das Zeugnis|Pl. die Zeugnisse|osvědčení, certifikát
die Universität|Pl. die Universitäten|
das Studium|Pl. die Studien|
das Fach|Pl. die Fächer|přihrádka
der Fehler|Pl. die Fehler|omyl, vada
die Übung|Pl. die Übungen|
das Beispiel|Pl. die Beispiele|
die Regel|Pl. die Regeln|předpis, norma
die Erklärung|Pl. die Erklärungen|prohlášení
das Wörterbuch|Pl. die Wörterbücher|
die Seite|Pl. die Seiten|stránka
der Text|Pl. die Texte|
die Mietwohnung|Pl. die Mietwohnungen|
die Miete|Pl. die Mieten|nájemné
der Vermieter|Pl. die Vermieter|
der Stock|Pl. die Stockwerke (patra) / die Stöcke (hole)|hůl
der Aufzug|Pl. die Aufzüge|
die Treppe|Pl. die Treppen|schodiště
der Keller|Pl. die Keller|
die Heizung|Pl. die Heizungen|
die Möbel|jen množné číslo|
der Kühlschrank|Pl. die Kühlschränke|chladnička
die Waschmaschine|Pl. die Waschmaschinen|
der Herd|Pl. die Herde|
der Teppich|Pl. die Teppiche|
das Regal|Pl. die Regale|
der Spiegel|Pl. die Spiegel|
die Wand|Pl. die Wände|zeď
der Boden|Pl. die Böden|země, dno, půda
die Decke|Pl. die Decken|pokrývka
der Müll|jen j. č.|odpad, smetí
der Umzug|Pl. die Umzüge|průvod
die Umgebung|Pl. die Umgebungen|
der Stadtteil|Pl. die Stadtteile|
die Größe|Pl. die Größen|velikost (oblečení)
das Angebot|Pl. die Angebote|
der Rabatt|Pl. die Rabatte|
die Quittung|Pl. die Quittungen|stvrzenka
das Kaufhaus|Pl. die Kaufhäuser|
die Kreditkarte|Pl. die Kreditkarten|
das Konto|Pl. die Konten|
der Automat|Pl. die Automaten|
das Stück|Pl. die Stücke|divadelní hra
das Kilo|Pl. die Kilos (po číslovce: zwei Kilo)|
der Liter|Pl. die Liter|
die Packung|Pl. die Packungen|
die Dose|Pl. die Dosen|krabička, dóza
der Ring|Pl. die Ringe|kruh, okruh
die Brille|Pl. die Brillen|
der Pullover|Pl. die Pullover|
der Anzug|Pl. die Anzüge|
der Hut|Pl. die Hüte|
der Schal|Pl. die Schals|
der Handschuh|Pl. die Handschuhe|
die Socke|Pl. die Socken|
der Regenschirm|Pl. die Regenschirme|
die Temperatur|Pl. die Temperaturen|
das Gewitter|Pl. die Gewitter|
die Wolke|Pl. die Wolken|oblak
der Nebel|Pl. die Nebel|
der Wald|Pl. die Wälder|
die Wiese|Pl. die Wiesen|
das Feld|Pl. die Felder|
die Natur|jen j. č.|
die Umwelt|jen j. č.|
die Luft|Pl. die Lüfte|
die Erde|jen j. č.|Země (planeta)
der Stern|Pl. die Sterne|
der Mond|Pl. die Monde|
die Insel|Pl. die Inseln|
der Strand|Pl. die Strände|
das Ufer|Pl. die Ufer|
die Kuh|Pl. die Kühe|
das Schwein|Pl. die Schweine|vepř; Schwein haben = mít kliku
die Maus|Pl. die Mäuse|myš (počítačová)
der Ehemann|Pl. die Ehemänner|choť
die Ehefrau|Pl. die Ehefrauen|choť
die Großeltern|jen množné číslo|
die Großmutter|Pl. die Großmütter|
der Großvater|Pl. die Großväter|
der Onkel|Pl. die Onkel|strejda
die Tante|Pl. die Tanten|
der Cousin|Pl. die Cousins|
die Cousine|Pl. die Cousinen|
die Geschwister|jen množné číslo|
der Enkel|Pl. die Enkel|
die Hochzeit|Pl. die Hochzeiten|
die Liebe|jen j. č.|
das Paar|Pl. die Paare|dvojice; ein paar (malé p) = pár, několik
der Partner|Pl. die Partner|
die Partnerin|Pl. die Partnerinnen|
der Bekannte|Pl. die Bekannten|
die Gruppe|Pl. die Gruppen|
die Gefühle|j. č. das Gefühl|
die Angst|Pl. die Ängste|obava
die Freude|Pl. die Freuden|potěšení
der Spaß|Pl. die Späße|vtip
das Glück|jen j. č.|
die Lust|jen j. č.|
der Ärger|jen j. č.|
ankommen|kommt an · kam an · ist angekommen|záležet (es kommt darauf an = záleží na tom)
abfahren|fährt ab · fuhr ab · ist abgefahren|
umsteigen|steigt um · stieg um · ist umgestiegen|
einsteigen|steigt ein · stieg ein · ist eingestiegen|
aussteigen|steigt aus · stieg aus · ist ausgestiegen|
buchen|bucht · buchte · hat gebucht|
reservieren|reserviert · reservierte · hat reserviert|
packen|packt · packte · hat gepackt|popadnout; zvládnout (Das packe ich.)
übernachten|übernachtet · übernachtete · hat übernachtet|
wandern|wandert · wanderte · ist gewandert|putovat
Rad fahren|fährt Rad · fuhr Rad · ist Rad gefahren|
joggen|joggt · joggte · ist gejoggt|
feiern|feiert · feierte · hat gefeiert|
einladen|lädt ein · lud ein · hat eingeladen|nakládat
schenken|schenkt · schenkte · hat geschenkt|věnovat
gratulieren|gratuliert · gratulierte · hat gratuliert|
sich freuen|freut sich · freute sich · hat sich gefreut|sich freuen auf = těšit se na; über = mít radost z
sich treffen|trifft sich · traf sich · hat sich getroffen|
heiraten|heiratet · heiratete · hat geheiratet|
kennenlernen|lernt kennen · lernte kennen · hat kennengelernt|
lachen|lacht · lachte · hat gelacht|
weinen|weint · weinte · hat geweint|brečet
hoffen|hofft · hoffte · hat gehofft|
meinen|meint · meinte · hat gemeint|znamenat
vergleichen|vergleicht · verglich · hat verglichen|porovnávat
wählen|wählt · wählte · hat gewählt|vytočit (číslo)
entscheiden|entscheidet · entschied · hat entschieden|rozhodovat
planen|plant · plante · hat geplant|
versuchen|versucht · versuchte · hat versucht|pokusit se, zkoušet
erinnern|erinnert · erinnerte · hat erinnert|
sich erinnern|erinnert sich · erinnerte sich · hat sich erinnert|sich erinnern an = vzpomínat na
vorstellen|stellt vor · stellte vor · hat vorgestellt|sich etwas vorstellen = představit si
sich vorstellen|stellt sich vor · stellte sich vor · hat sich vorgestellt|
besprechen|bespricht · besprach · hat besprochen|
diskutieren|diskutiert · diskutierte · hat diskutiert|
empfehlen|empfiehlt · empfahl · hat empfohlen|poradit
berichten|berichtet · berichtete · hat berichtet|
beschreiben|beschreibt · beschrieb · hat beschrieben|
buchstabieren|buchstabiert · buchstabierte · hat buchstabiert|
telefonieren|telefoniert · telefonierte · hat telefoniert|
schicken|schickt · schickte · hat geschickt|zaslat
senden|sendet · sandte / sendete · hat gesandt / gesendet|vysílat
bekommen|bekommt · bekam · hat bekommen|
benutzen|benutzt · benutzte · hat benutzt|
brennen|brennt · brannte · hat gebrannt|pálit
drucken|druckt · druckte · hat gedruckt|
herunterladen|lädt herunter · lud herunter · hat heruntergeladen|
speichern|speichert · speicherte · hat gespeichert|ukládat
ausmachen|macht aus · machte aus · hat ausgemacht|zhasnout; domluvit (einen Termin ausmachen)
anmachen|macht an · machte an · hat angemacht|
funktionieren|funktioniert · funktionierte · hat funktioniert|
reparieren|repariert · reparierte · hat repariert|
ändern|ändert · änderte · hat geändert|
aufräumen|räumt auf · räumte auf · hat aufgeräumt|
umziehen|zieht um · zog um · ist umgezogen|sich umziehen = převléknout se
einziehen|zieht ein · zog ein · ist eingezogen|
ausziehen|zieht aus · zog aus · ist ausgezogen (stěhovat) / hat ausgezogen (svléknout)|
sich umziehen|zieht sich um · zog sich um · hat sich umgezogen|
passen|passt · passte · hat gepasst|
anprobieren|probiert an · probierte an · hat anprobiert|
gefallen|gefällt · gefiel · hat gefallen|
gehören|gehört · gehörte · hat gehört|náležet
schmecken|schmeckt · schmeckte · hat geschmeckt|
probieren|probiert · probierte · hat probiert|
backen|backt / bäckt · backte · hat gebacken|
braten|brät · briet · hat gebraten|
schneiden|schneidet · schnitt · hat geschnitten|řezat, stříhat
frühstücken|frühstückt · frühstückte · hat gefrühstückt|
abholen|holt ab · holte ab · hat abgeholt|
mitbringen|bringt mit · brachte mit · hat mitgebracht|
zurückkommen|kommt zurück · kam zurück · ist zurückgekommen|
zurückgeben|gibt zurück · gab zurück · hat zurückgegeben|
ausgeben|gibt aus · gab aus · hat ausgegeben|
sparen|spart · sparte · hat gespart|ušetřit
leihen|leiht · lieh · hat geliehen|
tauschen|tauscht · tauschte · hat getauscht|
bestehen|besteht · bestand · hat bestanden|bestehen aus = skládat se z; trvat na (auf)
unterrichten|unterrichtet · unterrichtete · hat unterrichtet|
korrigieren|korrigiert · korrigierte · hat korrigiert|
übersetzen|übersetzt · übersetzte · hat übersetzt|
ausfüllen|füllt aus · füllte aus · hat ausgefüllt|
unterschreiben|unterschreibt · unterschrieb · hat unterschrieben|
anmelden|meldet an · meldete an · hat angemeldet|
abmelden|meldet ab · meldete ab · hat abgemeldet|
verdienen|verdient · verdiente · hat verdient|zasloužit si
sich bewerben|bewirbt sich · bewarb sich · hat sich beworben|
kündigen|kündigt · kündigte · hat gekündigt|
erledigen|erledigt · erledigte · hat erledigt|
organisieren|organisiert · organisierte · hat organisiert|
kontrollieren|kontrolliert · kontrollierte · hat kontrolliert|
schaffen|schafft · schaffte · hat geschafft|stihnout; schaffen (schuf, geschaffen) = stvořit
weh tun|tut weh · tat weh · hat wehgetan|
sich fühlen|fühlt sich · fühlte sich · hat sich gefühlt|
husten|hustet · hustete · hat gehustet|
sich ausruhen|ruht sich aus · ruhte sich aus · hat sich ausgeruht|
regnen|regnet · regnete · hat geregnet|
schneien|schneit · schneite · hat geschneit|
scheinen|scheint · schien · hat geschienen|zdát se
blühen|blüht · blühte · hat geblüht|
klettern|klettert · kletterte · ist geklettert|
segeln|segelt · segelte · ist gesegelt|
berühmt||proslulý
ruhig||tichý
pünktlich||přesný
hell||jasný
dunkel|dunkler · am dunkelsten|temný
hoch|höher · am höchsten (hoh-: ein hoher Berg)|
stark|stärker · am stärksten|pevný
schwach|schwächer · am schwächsten|
hart|härter · am härtesten|
nass|nässer / nasser · am nässesten|
sicher||jistě
einfach||prostý; prostě (Das ist einfach so.)
schwierig||složitý
praktisch||prakticky
günstig||příznivý
kostenlos||bezplatný
allein||samotný
zusammen||dohromady, společně
wieder||opět
ziemlich||značně
fast||téměř, málem
etwa||okolo
genau||přesný
vielleicht||snad
natürlich||přirozený, přírodní
wirklich||skutečný, skutečně
sofort||ihned
selten||vzácný
meistens||zpravidla
zuerst||nejprve
dann||potom
danach||poté
über||o (sprechen über = mluvit o)
unter||mezi (unter uns = mezi námi)
gegenüber||vůči
durch||přes; díky (čemu)
gegen||kolem (gegen 8 Uhr = kolem osmé)
als||jako (als Lehrer = jako učitel)
etwas||trochu
dieser / diese||ten
das Gesicht|Pl. die Gesichter|tvář
der Hals|Pl. die Hälse|hrdlo
die Schulter|Pl. die Schultern|
das Knie|Pl. die Knie|
der Finger|Pl. die Finger|
das Herz|Pl. die Herzen|
das Blut|jen j. č.|
die Haut|Pl. die Häute|pokožka
der Kalender|Pl. die Kalender|
das Datum|Pl. die Daten|Pl. die Daten = data, údaje
der Feiertag|Pl. die Feiertage|
das Jahrhundert|Pl. die Jahrhunderte|
die Vergangenheit|jen j. č.|
die Zukunft|jen j. č.|budoucnost
die Gegenwart|jen j. č.|současnost
der Moment|Pl. die Momente|
der Augenblick|Pl. die Augenblicke|
das Getränk|Pl. die Getränke|
das Mineralwasser|Pl. die Mineralwässer|
die Limonade|Pl. die Limonaden|
das Gericht|Pl. die Gerichte|
die Vorspeise|Pl. die Vorspeisen|
die Nachspeise|Pl. die Nachspeisen|zákusek
das Rindfleisch|jen j. č.|
das Schweinefleisch|jen j. č.|
die Erdbeere|Pl. die Erdbeeren|
die Kirsche|Pl. die Kirschen|
die Birne|Pl. die Birnen|žárovka
die Gurke|Pl. die Gurken|
die Karotte|Pl. die Karotten|
der Knoblauch|jen j. č.|
die Sahne|jen j. č.|šlehačka
der Honig|jen j. č.|
die Marmelade|Pl. die Marmeladen|džem
das Mehl|jen j. č.|
der Senf|jen j. č.|
das Trinkgeld|Pl. die Trinkgelder|
die Kneipe|Pl. die Kneipen|hostinec
die Bar|Pl. die Bars|
die Bedienung|jen j. č.|číšník, servírka
das Gewicht|Pl. die Gewichte|hmotnost
die Diät|Pl. die Diäten|
der Schlaf|jen j. č.|
der Traum|Pl. die Träume|
das Leben|Pl. die Leben|
der Alltag|jen j. č.|
die Gewohnheit|Pl. die Gewohnheiten|návyk
die Ordnung|jen j. č.|řád; in Ordnung = v pořádku
die Nähe|jen j. č.|in der Nähe = poblíž
die Richtung|Pl. die Richtungen|
die Kreuzung|Pl. die Kreuzungen|
die Ampel|Pl. die Ampeln|
der Parkplatz|Pl. die Parkplätze|
die Autobahn|Pl. die Autobahnen|
der Verkehr|jen j. č.|
der Stau|Pl. die Staus|
der Führerschein|Pl. die Führerscheine|
die Tankstelle|Pl. die Tankstellen|čerpací stanice
das Benzin|jen j. č.|
die Fahrt|Pl. die Fahrten|
der Fahrer|Pl. die Fahrer|
das Schiff|Pl. die Schiffe|
das Boot|Pl. die Boote|loďka
der Hafen|Pl. die Häfen|
die Landkarte|Pl. die Landkarten|
der Tourist|Pl. die Touristen|
die Kamera|Pl. die Kameras|kamera
der Bildschirm|Pl. die Bildschirme|
die Tastatur|Pl. die Tastaturen|
das Passwort|Pl. die Passwörter|
die Webseite|Pl. die Webseiten|
die App|Pl. die Apps|
das Netz|Pl. die Netze|
der Drucker|Pl. die Drucker|
das Radio|Pl. die Radios|
das Licht|Pl. die Lichter|
der Strom|Pl. die Ströme|
das Handtuch|Pl. die Handtücher|
die Seife|Pl. die Seifen|
die Zahnbürste|Pl. die Zahnbürsten|
das Kissen|Pl. die Kissen|
der Topf|Pl. die Töpfe|
die Pfanne|Pl. die Pfannen|
der Becher|Pl. die Becher|
das Paket|Pl. die Pakete|
die Briefmarke|Pl. die Briefmarken|
der Umschlag|Pl. die Umschläge|obrat, změna
die Postleitzahl|Pl. die Postleitzahlen|
die Sprechstunde|Pl. die Sprechstunden|
der Notfall|Pl. die Notfälle|
der Krankenwagen|Pl. die Krankenwagen|
die Feuerwehr|Pl. die Feuerwehren|
das Feuer|Pl. die Feuer|
die Gefahr|Pl. die Gefahren|
der Dieb|Pl. die Diebe|
die Ruhe|jen j. č.|
der Lärm|jen j. č.|
der Briefkasten|Pl. die Briefkästen|
die Steckdose|Pl. die Steckdosen|
die Mülltonne|Pl. die Mülltonnen|
die Klingel|Pl. die Klingeln|
die Ausbildung|Pl. die Ausbildungen|vzdělávání
die Weiterbildung|Pl. die Weiterbildungen|
der Lebenslauf|Pl. die Lebensläufe|
das Vorstellungsgespräch|Pl. die Vorstellungsgespräche|
die Arbeitszeit|Pl. die Arbeitszeiten|
die Überstunden|j. č. die Überstunde|
der Arbeitgeber|Pl. die Arbeitgeber|
der Arbeitnehmer|Pl. die Arbeitnehmer|
die Abteilung|Pl. die Abteilungen|
die Leitung|Pl. die Leitungen|řízení; potrubí, vedení (elektrické)
das Unternehmen|Pl. die Unternehmen|
der Betrieb|Pl. die Betriebe|podnik; außer Betrieb = mimo provoz
die Branche|Pl. die Branchen|
die Kenntnisse|j. č. die Kenntnis|
die Fähigkeit|Pl. die Fähigkeiten|
die Arbeitslosigkeit|jen j. č.|
die Gesellschaft|Pl. die Gesellschaften|společnost (firma)
die Politik|jen j. č.|
die Regierung|Pl. die Regierungen|
der Staat|Pl. die Staaten|
das Gesetz|Pl. die Gesetze|
die Wahl|Pl. die Wahlen|volba
die Bürger|j. č. der Bürger|
die Steuer|Pl. die Steuern|das Steuer = volant
die Wirtschaft|Pl. die Wirtschaften|ekonomika
die Industrie|Pl. die Industrien|
der Handel|jen j. č.|obchodování
die Kultur|Pl. die Kulturen|
die Tradition|Pl. die Traditionen|
die Religion|Pl. die Religionen|víra
die Bevölkerung|Pl. die Bevölkerungen|populace
die Generation|Pl. die Generationen|pokolení
die Jugend|jen j. č.|mládí
die Rente|Pl. die Renten|
die Umweltverschmutzung|jen j. č.|
der Klimawandel|jen j. č.|
die Energie|Pl. die Energien|
der Abfall|Pl. die Abfälle|pokles
das Recycling|jen j. č.|
die Mülltrennung|jen j. č.|
die Ernährung|jen j. č.|strava
die Bewegung|Pl. die Bewegungen|hnutí
der Stress|jen j. č.|
die Behandlung|Pl. die Behandlungen|zacházení, ošetření
die Untersuchung|Pl. die Untersuchungen|vyšetřování, průzkum
die Verletzung|Pl. die Verletzungen|porušení (zákona)
die Operation|Pl. die Operationen|
die Allergie|Pl. die Allergien|
die Entwicklung|Pl. die Entwicklungen|rozvoj
der Grund|Pl. die Gründe|pozemek, dno; im Grunde = v podstatě
die Ursache|Pl. die Ursachen|Keine Ursache! = Není zač!
die Folge|Pl. die Folgen|důsledek; díl seriálu
das Ergebnis|Pl. die Ergebnisse|
die Möglichkeit|Pl. die Möglichkeiten|
die Wahrheit|Pl. die Wahrheiten|
die Lüge|Pl. die Lügen|
der Zweifel|Pl. die Zweifel|
die Entscheidung|Pl. die Entscheidungen|
der Unterschied|Pl. die Unterschiede|
der Vergleich|Pl. die Vergleiche|porovnání
der Vorteil|Pl. die Vorteile|
der Nachteil|Pl. die Nachteile|
die Bedeutung|Pl. die Bedeutungen|smysl
das Thema|Pl. die Themen|námět
der Inhalt|Pl. die Inhalte|
der Artikel|Pl. die Artikel|člen (der, die, das); zboží
die Diskussion|Pl. die Diskussionen|
das Argument|Pl. die Argumente|
die Beschwerde|Pl. die Beschwerden|Pl. die Beschwerden = potíže (zdravotní)
die Auskunft|Pl. die Auskünfte|
die Mitteilung|Pl. die Mitteilungen|oznámení
die Anzeige|Pl. die Anzeigen|udání (na policii)
die Sprachkenntnisse|j. č. die Sprachkenntnis|
die Aussprache|Pl. die Aussprachen|rozhovor (vyjasnění)
die Grammatik|Pl. die Grammatiken|mluvnice
der Wortschatz|Pl. die Wortschätze|
die Bildung|jen j. č.|tvoření
die Wissenschaft|Pl. die Wissenschaften|
die Forschung|Pl. die Forschungen|bádání
das Wissen|jen j. č.|
die Vorbereitung|Pl. die Vorbereitungen|
der Abschluss|Pl. die Abschlüsse|uzavření (smlouvy)
das Semester|Pl. die Semester|
die Vorlesung|Pl. die Vorlesungen|
die Teilnahme|jen j. č.|
der Teilnehmer|Pl. die Teilnehmer|
die Veranstaltung|Pl. die Veranstaltungen|
die Eintrittskarte|Pl. die Eintrittskarten|
der Eintritt|Pl. die Eintritte|
die Vorstellung|Pl. die Vorstellungen|představa
die Mannschaft|Pl. die Mannschaften|posádka, družstvo
das Training|Pl. die Trainings|
der Wettbewerb|Pl. die Wettbewerbe|konkurence
die Erholung|jen j. č.|
die Landschaft|Pl. die Landschaften|kraj
die Gegend|Pl. die Gegenden|kraj
die Hauptstadt|Pl. die Hauptstädte|
die Kontrolle|Pl. die Kontrollen|
der Zoll|Pl. die Zölle|celnice
die Währung|Pl. die Währungen|
der Aufenthalt|Pl. die Aufenthalte|zastávka (vlaku)
die Buchung|Pl. die Buchungen|
die Bestätigung|Pl. die Bestätigungen|
die Erlaubnis|Pl. die Erlaubnisse|dovolení
die Genehmigung|Pl. die Genehmigungen|povolení
die Behörde|Pl. die Behörden|
der Antrag|Pl. die Anträge|návrh; žádost o ruku (Heiratsantrag)
die Gebühr|Pl. die Gebühren|
die Kündigung|Pl. die Kündigungen|
die Frist|Pl. die Fristen|
die Unterlagen|jen množné číslo|
der Nachweis|Pl. die Nachweise|
die Bescheinigung|Pl. die Bescheinigungen|osvědčení
die Wohnungssuche|jen j. č.|
die Nebenkosten|jen množné číslo|
die Kaution|Pl. die Kautionen|
der Mieter|Pl. die Mieter|nájemce
das Erdgeschoss|Pl. die Erdgeschosse|
das Stockwerk|Pl. die Stockwerke|poschodí
die Ausstattung|Pl. die Ausstattungen|zařízení
die Lage|Pl. die Lagen|situace; vrstva
das Gebäude|Pl. die Gebäude|
die Fabrik|Pl. die Fabriken|
die Werkstatt|Pl. die Werkstätten|autoservis
die Botschaft|Pl. die Botschaften|poselství
das Konsulat|Pl. die Konsulate|
das Einkommen|Pl. die Einkommen|
die Ausgaben|j. č. die Ausgabe (také vydání knihy)|
die Kosten|jen množné číslo|výdaje
die Schulden|jen množné číslo|
der Kredit|Pl. die Kredite|
die Zinsen|j. č. der Zins|
die Überweisung|Pl. die Überweisungen|doporučení k lékaři
das Bargeld|jen j. č.|
der Charakter|Pl. die Charaktere|
die Eigenschaft|Pl. die Eigenschaften|
das Verhalten|jen j. č.|
die Beziehung|Pl. die Beziehungen|Pl. die Beziehungen = známosti, konexe
die Freundschaft|Pl. die Freundschaften|
das Vertrauen|jen j. č.|
der Streit|Pl. die Streite|spor
die Geduld|jen j. č.|
der Respekt|jen j. č.|
die Sorge|Pl. die Sorgen|obava, péče
die Überraschung|Pl. die Überraschungen|
die Enttäuschung|Pl. die Enttäuschungen|
der Mut|jen j. č.|
sich vorbereiten|bereitet sich vor · bereitete sich vor · hat sich vorbereitet|
erreichen|erreicht · erreichte · hat erreicht|zastihnout (telefonem), stihnout (vlak)
entwickeln|entwickelt · entwickelte · hat entwickelt|vyvolat (fotky)
leiten|leitet · leitete · hat geleitet|
führen|führt · führte · hat geführt|
verbessern|verbessert · verbesserte · hat verbessert|opravit
erhöhen|erhöht · erhöhte · hat erhöht|
senken|senkt · senkte · hat gesenkt|
teilnehmen|nimmt teil · nahm teil · hat teilgenommen|
vereinbaren|vereinbart · vereinbarte · hat vereinbart|domluvit
verschieben|verschiebt · verschob · hat verschoben|přesunout
absagen|sagt ab · sagte ab · hat abgesagt|
zusagen|sagt zu · sagte zu · hat zugesagt|vyhovovat (Das sagt mir zu.)
bestätigen|bestätigt · bestätigte · hat bestätigt|
informieren|informiert · informierte · hat informiert|
mitteilen|teilt mit · teilte mit · hat mitgeteilt|oznámit
sich beschweren|beschwert sich · beschwerte sich · hat sich beschwert|
sich entschuldigen|entschuldigt sich · entschuldigte sich · hat sich entschuldigt|
behaupten|behauptet · behauptete · hat behauptet|
begründen|begründet · begründete · hat begründet|založit
überzeugen|überzeugt · überzeugte · hat überzeugt|
widersprechen|widerspricht · widersprach · hat widersprochen|
zustimmen|stimmt zu · stimmte zu · hat zugestimmt|
ablehnen|lehnt ab · lehnte ab · hat abgelehnt|
akzeptieren|akzeptiert · akzeptierte · hat akzeptiert|
kritisieren|kritisiert · kritisierte · hat kritisiert|
loben|lobt · lobte · hat gelobt|
beantworten|beantwortet · beantwortete · hat beantwortet|zodpovědět
nachdenken|denkt nach · dachte nach · hat nachgedacht|uvažovat
überlegen|überlegt · überlegte · hat überlegt|überlegen (příd. jm.) = nadřazený, lepší
sich entscheiden|entscheidet sich · entschied sich · hat sich entschieden|
feststellen|stellt fest · stellte fest · hat festgestellt|
bemerken|bemerkt · bemerkte · hat bemerkt|poznamenat
beachten|beachtet · beachtete · hat beachtet|
vermuten|vermutet · vermutete · hat vermutet|
erwarten|erwartet · erwartete · hat erwartet|
befürchten|befürchtet · befürchtete · hat befürchtet|
sich interessieren|interessiert sich · interessierte sich · hat sich interessiert|sich interessieren für = zajímat se o
sich kümmern|kümmert sich · kümmerte sich · hat sich gekümmert|sich kümmern um = starat se o
sich verlieben|verliebt sich · verliebte sich · hat sich verliebt|
sich trennen|trennt sich · trennte sich · hat sich getrennt|
sich streiten|streitet sich · stritt sich · hat sich gestritten|
vertrauen|vertraut · vertraute · hat vertraut|
vermissen|vermisst · vermisste · hat vermisst|pohřešovat
unterstützen|unterstützt · unterstützte · hat unterstützt|
sich ärgern|ärgert sich · ärgerte sich · hat sich geärgert|
sich gewöhnen|gewöhnt sich · gewöhnte sich · hat sich gewöhnt|sich gewöhnen an = zvyknout si na
sich beeilen|beeilt sich · beeilte sich · hat sich beeilt|
sich verspäten|verspätet sich · verspätete sich · hat sich verspätet|
sich setzen|setzt sich · setzte sich · hat sich gesetzt|
sich waschen|wäscht sich · wusch sich · hat sich gewaschen|
sich anziehen|zieht sich an · zog sich an · hat sich angezogen|
sich langweilen|langweilt sich · langweilte sich · hat sich gelangweilt|
sich erholen|erholt sich · erholte sich · hat sich erholt|
sich verletzen|verletzt sich · verletzte sich · hat sich verletzt|
behandeln|behandelt · behandelte · hat behandelt|zacházet; projednat
untersuchen|untersucht · untersuchte · hat untersucht|zkoumat
abnehmen|nimmt ab · nahm ab · hat abgenommen|sejmout; zvednout telefon
zunehmen|nimmt zu · nahm zu · hat zugenommen|přibývat
verhindern|verhindert · verhinderte · hat verhindert|zamezit
schützen|schützt · schützte · hat geschützt|
trennen|trennt · trennte · hat getrennt|
verbrauchen|verbraucht · verbrauchte · hat verbraucht|
produzieren|produziert · produzierte · hat produziert|
herstellen|stellt her · stellte her · hat hergestellt|
liefern|liefert · lieferte · hat geliefert|
umtauschen|tauscht um · tauschte um · hat umgetauscht|
reklamieren|reklamiert · reklamierte · hat reklamiert|
überweisen|überweist · überwies · hat überwiesen|poslat (k lékaři)
abheben|hebt ab · hob ab · hat abgehoben|zvednout (telefon); vzlétnout
leisten|leistet · leistete · hat geleistet|sich etwas leisten = dovolit si něco
beantragen|beantragt · beantragte · hat beantragt|
genehmigen|genehmigt · genehmigte · hat genehmigt|
verlängern|verlängert · verlängerte · hat verlängert|
erlauben|erlaubt · erlaubte · hat erlaubt|povolit
verbieten|verbietet · verbot · hat verboten|
zulassen|lässt zu · ließ zu · hat zugelassen|povolit, dopustit
benötigen|benötigt · benötigte · hat benötigt|
besitzen|besitzt · besaß · hat besessen|
enthalten|enthält · enthielt · hat enthalten|sich enthalten = zdržet se
entstehen|entsteht · entstand · ist entstanden|
passieren|passiert · passierte · ist passiert|projet (kolem)
geschehen|geschieht · geschah · ist geschehen|dít se
vorkommen|kommt vor · kam vor · ist vorgekommen|připadat (Das kommt mir komisch vor.)
klingen|klingt · klang · hat geklungen|
riechen|riecht · roch · hat gerochen|páchnout
fühlen|fühlt · fühlte · hat gefühlt|
beobachten|beobachtet · beobachtete · hat beobachtet|
sich bemühen|bemüht · bemühte · hat bemüht|sich bemühen = snažit se
gelingen|gelingt · gelang · ist gelungen|
scheitern|scheitert · scheiterte · ist gescheitert|
aufhören|hört auf · hörte auf · hat aufgehört|
fortsetzen|setzt fort · setzte fort · hat fortgesetzt|
dauern|dauert · dauerte · hat gedauert|
verbringen|verbringt · verbrachte · hat verbracht|prožít
sich lohnen|lohnt sich · lohnte sich · hat sich gelohnt|
nötig||nezbytný
ehrlich||poctivý
eifersüchtig||žárlivý
stolz||pyšný
gemütlich||pohodlný
spannend||poutavý
schrecklich||strašný
persönlich||osobně
verschieden||odlišný
gleichzeitig||současný
eigentlich||vlastní
hoffentlich||snad
wahrscheinlich||pravděpodobný
bestimmt||určitý
plötzlich||najednou
endlich||nakonec
inzwischen||zatím
sonst||jinak; Sonst noch etwas? = Ještě něco?
trotz|+ 2. pád|
wegen|+ 2. pád (hovorově i 3. pád)|
während|+ 2. pád; spojka: zatímco|
statt|+ 2. pád|
innerhalb|+ 2. pád|
außerhalb|+ 2. pád|
entlang|+ 4. pád (den Fluss entlang)|
obwohl|vedlejší věta, sloveso na konec|přestože
damit|vedlejší věta, sloveso na konec|tím (Was meinst du damit?)
bevor|vedlejší věta, sloveso na konec|
nachdem|vedlejší věta, sloveso na konec|
seitdem|vedlejší věta, sloveso na konec|
sobald|vedlejší věta, sloveso na konec|
falls|vedlejší věta, sloveso na konec|
solange|vedlejší věta, sloveso na konec|
der Bereich|Pl. die Bereiche|obor
das Projekt|Pl. die Projekte|
die Sitzung|Pl. die Sitzungen|schůze
das Protokoll|Pl. die Protokolle|
der Bericht|Pl. die Berichte|
die Präsentation|Pl. die Präsentationen|
die Konferenz|Pl. die Konferenzen|
der Auftrag|Pl. die Aufträge|příkaz
die Lieferung|Pl. die Lieferungen|
die Qualität|Pl. die Qualitäten|jakost
die Menge|Pl. die Mengen|spousta; dav
das Material|Pl. die Materialien|
das Werkzeug|Pl. die Werkzeuge|nářadí
die Maschine|Pl. die Maschinen|
das Gerät|Pl. die Geräte|nářadí, náčiní
die Technik|Pl. die Techniken|
die Software|Pl. die Softwares|
die Datei|Pl. die Dateien|
der Anhang|Pl. die Anhänge|
die Anmeldung|Pl. die Anmeldungen|recepce (u lékaře)
der Zugang|Pl. die Zugänge|vstup
die Verbindung|Pl. die Verbindungen|spoj (vlakový); sloučenina
der Akku|Pl. die Akkus|
das Ladegerät|Pl. die Ladegeräte|
die Medien|j. č. das Medium|
der Journalist|Pl. die Journalisten|
die Umfrage|Pl. die Umfragen|průzkum
die Statistik|Pl. die Statistiken|
die Ansicht|Pl. die Ansichten|
der Standpunkt|Pl. die Standpunkte|hledisko
der Eindruck|Pl. die Eindrücke|
die Erinnerung|Pl. die Erinnerungen|paměť; upomínka
das Gedächtnis|Pl. die Gedächtnisse|
die Fantasie|Pl. die Fantasien|
die Schwierigkeit|Pl. die Schwierigkeiten|potíž
das Risiko|Pl. die Risiken|
die Chance|Pl. die Chancen|
der Zufall|Pl. die Zufälle|
die Absicht|Pl. die Absichten|záměr
der Wunsch|Pl. die Wünsche|
die Hoffnung|Pl. die Hoffnungen|
die Kindheit|jen j. č.|
die Erziehung|jen j. č.|
der Kindergarten|Pl. die Kindergärten|mateřská škola
die Schwangerschaft|Pl. die Schwangerschaften|
die Geburt|Pl. die Geburten|porod
der Tod|Pl. die Tode|úmrtí
die Beerdigung|Pl. die Beerdigungen|
der Verwandte|Pl. die Verwandten|
die Nachbarschaft|Pl. die Nachbarschaften|
der Ehepartner|Pl. die Ehepartner|
die Scheidung|Pl. die Scheidungen|
das Haustier|Pl. die Haustiere|
die Ernte|Pl. die Ernten|úroda
die Pflanze|Pl. die Pflanzen|
das Klima|Pl. die Klimas / Klimate|podnebí
die Hitze|jen j. č.|vedro
die Kälte|jen j. č.|
der Sturm|Pl. die Stürme|vichřice
die Wettervorhersage|Pl. die Wettervorhersagen|
die Jahreszeit|Pl. die Jahreszeiten|
der Grad|Pl. die Grade (po číslovce: 20 Grad)|
die Sorte|Pl. die Sorten|odrůda
die Marke|Pl. die Marken|známka
die Garantie|Pl. die Garantien|
die Reklamation|Pl. die Reklamationen|
der Umtausch|Pl. die Umtausche|
die Bestellung|Pl. die Bestellungen|
die Lieferadresse|Pl. die Lieferadressen|
die Zahlung|Pl. die Zahlungen|
der Betrag|Pl. die Beträge|
die Summe|Pl. die Summen|částka
das Vermögen|Pl. die Vermögen|jmění; schopnost
der Gewinn|Pl. die Gewinne|
der Verlust|Pl. die Verluste|
die Mahlzeit|Pl. die Mahlzeiten|Mahlzeit! = Dobrou chuť (pozdrav v poledne)
die Zutat|Pl. die Zutaten|
der Geschmack|Pl. die Geschmäcke|vkus
das Gewürz|Pl. die Gewürze|
die Portion|Pl. die Portionen|
scharf|schärfer · am schärfsten|
sauer||naštvaný (hovorově: Ich bin sauer.)
roh||surový, hrubý
satt||Ich habe es satt. = Mám toho dost.
übrig||zbývající
fehlen|fehlt · fehlte · hat gefehlt|Was fehlt dir? = Co ti je?
reichen|reicht · reichte · hat gereicht|podat
merken|merkt · merkte · hat gemerkt|sich etwas merken = zapamatovat si
lösen|löst · löste · hat gelöst|koupit (jízdenku)
messen|misst · maß · hat gemessen|
wiegen|wiegt · wog · hat gewogen|
zählen|zählt · zählte · hat gezählt|
rechnen|rechnet · rechnete · hat gerechnet|rechnen mit = počítat s
steigen|steigt · stieg · ist gestiegen|
sinken|sinkt · sank · ist gesunken|potápět se
springen|springt · sprang · ist gesprungen|
rennen|rennt · rannte · ist gerannt|
ziehen|zieht · zog · hat gezogen|stěhovat se (ist gezogen)
drücken|drückt · drückte · hat gedrückt|tisknout
werfen|wirft · warf · hat geworfen|
fangen|fängt · fing · hat gefangen|
heben|hebt · hob · hat gehoben|zvyšovat
schieben|schiebt · schob · hat geschoben|posouvat
drehen|dreht · drehte · hat gedreht|natočit (film)
folgen|folgt · folgte · ist gefolgt|sledovat; poslechnout (hat gefolgt)
begleiten|begleitet · begleitete · hat begleitet|
verlassen|verlässt · verließ · hat verlassen|sich verlassen auf = spolehnout se na
betreten|betritt · betrat · hat betreten|betreten (příd. jm.) = rozpačitý
sich bewegen|bewegt sich · bewegte sich · hat sich bewegt|
atmen|atmet · atmete · hat geatmet|
schwitzen|schwitzt · schwitzte · hat geschwitzt|
frieren|friert · fror · hat gefroren|
der Bürgermeister|Pl. die Bürgermeister|primátor
die Stadtverwaltung|Pl. die Stadtverwaltungen|
die Gemeinde|Pl. die Gemeinden|
die Demokratie|Pl. die Demokratien|
die Partei|Pl. die Parteien|
das Recht|Pl. die Rechte|Recht haben = mít pravdu
die Pflicht|Pl. die Pflichten|
die Freiheit|Pl. die Freiheiten|
der Frieden|jen j. č.|klid, pokoj
der Krieg|Pl. die Kriege|
die Armut|jen j. č.|bída
der Reichtum|Pl. die Reichtümer|
die Integration|jen j. č.|
der Ausländer|Pl. die Ausländer|
die Heimat|Pl. die Heimaten|
die Staatsangehörigkeit|Pl. die Staatsangehörigkeiten|
der Wohnsitz|Pl. die Wohnsitze|
die Aufenthaltserlaubnis|Pl. die Aufenthaltserlaubnisse|
das Verkehrsmittel|Pl. die Verkehrsmittel|
der Fahrgast|Pl. die Fahrgäste|
die Strafe|Pl. die Strafen|
die Geschwindigkeit|Pl. die Geschwindigkeiten|
die Entfernung|Pl. die Entfernungen|odstranění
die Strecke|Pl. die Strecken|trať
der Umweg|Pl. die Umwege|oklika
die Baustelle|Pl. die Baustellen|
der Sitzplatz|Pl. die Sitzplätze|
der Schalter|Pl. die Schalter|vypínač
die Warteschlange|Pl. die Warteschlangen|
die Öffnungszeiten|jen množné číslo|
der Zeitraum|Pl. die Zeiträume|
die Dauer|jen j. č.|auf Dauer = natrvalo
der Zeitpunkt|Pl. die Zeitpunkte|
die Fitness|jen j. č.|
der Patient|Pl. die Patienten|
die Pflege|jen j. č.|
das Pflaster|Pl. die Pflaster|dlažba
die Spritze|Pl. die Spritzen|
der Rat|Pl. die Räte (rady jako orgán); rady = die Ratschläge (od der Ratschlag)|
der Hinweis|Pl. die Hinweise|pokyn, odkaz
die Warnung|Pl. die Warnungen|
der Besuch|Pl. die Besuche|
die Gastfreundschaft|jen j. č.|
das Gefühl|Pl. die Gefühle|
die Stimmung|Pl. die Stimmungen|atmosféra
die Laune|Pl. die Launen|rozmar
der Humor|jen j. č.|
die Höflichkeit|Pl. die Höflichkeiten|
die Kritik|Pl. die Kritiken|recenze
das Lob|jen j. č.|
der Witz|Pl. die Witze|důvtip
das Märchen|Pl. die Märchen|
die Kunst|Pl. die Künste|
der Künstler|Pl. die Künstler|
das Gedicht|Pl. die Gedichte|
die Bühne|Pl. die Bühnen|scéna
das Publikum|jen j. č.|obecenstvo
der Schauspieler|Pl. die Schauspieler|
die Oper|Pl. die Opern|
das Orchester|Pl. die Orchester|
das Instrument|Pl. die Instrumente|
das Abenteuer|Pl. die Abenteuer|
die Freizeitaktivität|Pl. die Freizeitaktivitäten|
die Vorsicht|jen j. č.|Vorsicht! = Pozor!
die Bedingung|Pl. die Bedingungen|okolnost
die Herausforderung|Pl. die Herausforderungen|
die Auswirkung|Pl. die Auswirkungen|účinek
der Einfluss|Pl. die Einflüsse|
die Maßnahme|Pl. die Maßnahmen|
der Ansatz|Pl. die Ansätze|nástavec; náznak
die Annahme|Pl. die Annahmen|příjem (zásilky)
die Behauptung|Pl. die Behauptungen|
die Begründung|Pl. die Begründungen|
der Beweis|Pl. die Beweise|
die Schlussfolgerung|Pl. die Schlussfolgerungen|
der Zusammenhang|Pl. die Zusammenhänge|
der Widerspruch|Pl. die Widersprüche|nesouhlas, odvolání
die Einschätzung|Pl. die Einschätzungen|
die Bewertung|Pl. die Bewertungen|recenze (online)
die Stellungnahme|Pl. die Stellungnahmen|postoj
der Kompromiss|Pl. die Kompromisse|
die Übereinstimmung|Pl. die Übereinstimmungen|soulad
die Ablehnung|Pl. die Ablehnungen|
die Zustimmung|Pl. die Zustimmungen|
der Einwand|Pl. die Einwände|
die Ausnahme|Pl. die Ausnahmen|
die Tatsache|Pl. die Tatsachen|fakt
der Aspekt|Pl. die Aspekte|
der Gesichtspunkt|Pl. die Gesichtspunkte|
die Perspektive|Pl. die Perspektiven|
das Ausmaß|Pl. die Ausmaße|
die Tendenz|Pl. die Tendenzen|
der Fortschritt|Pl. die Fortschritte|
die Veränderung|Pl. die Veränderungen|
der Wandel|jen j. č.|
die Globalisierung|jen j. č.|
die Digitalisierung|jen j. č.|
die Nachhaltigkeit|jen j. č.|
der Verbraucher|Pl. die Verbraucher|
die Gleichberechtigung|jen j. č.|
die Vielfalt|jen j. č.|
die Ungleichheit|Pl. die Ungleichheiten|
die Gerechtigkeit|jen j. č.|
die Sicherheit|Pl. die Sicherheiten|jistota; záruka (u úvěru)
die Verwaltung|Pl. die Verwaltungen|
die Vorschrift|Pl. die Vorschriften|
die Verordnung|Pl. die Verordnungen|předpis (od lékaře)
der Beschluss|Pl. die Beschlüsse|
die Verhandlung|Pl. die Verhandlungen|líčení (u soudu)
das Abkommen|Pl. die Abkommen|
die Vereinbarung|Pl. die Vereinbarungen|dohoda
die Klausel|Pl. die Klauseln|
der Anspruch|Pl. die Ansprüche|požadavek, nárok
die Haftung|jen j. č.|
der Schaden|Pl. die Schäden|poškození
der Ersatz|jen j. č.|
die Kündigungsfrist|Pl. die Kündigungsfristen|
der Rechtsanwalt|Pl. die Rechtsanwälte|
der Richter|Pl. die Richter|
das Urteil|Pl. die Urteile|úsudek, posudek
die Klage|Pl. die Klagen|nářek, stížnost
der Datenschutz|jen j. č.|
die Bilanz|Pl. die Bilanzen|
der Umsatz|Pl. die Umsätze|
die Investition|Pl. die Investitionen|
die Konkurrenz|jen j. č.|soutěž
der Wettbewerbsvorteil|Pl. die Wettbewerbsvorteile|
die Nachfrage|Pl. die Nachfragen|dotaz
der Lieferant|Pl. die Lieferanten|
der Auftraggeber|Pl. die Auftraggeber|
die Strategie|Pl. die Strategien|
die Führungskraft|Pl. die Führungskräfte|
das Personal|jen j. č.|
die Belastung|Pl. die Belastungen|zatížení
die Leistung|Pl. die Leistungen|služba, plnění
die Effizienz|jen j. č.|účinnost
die Kompetenz|Pl. die Kompetenzen|
die Zuständigkeit|Pl. die Zuständigkeiten|
die Verantwortlichkeit|Pl. die Verantwortlichkeiten|
die Beförderung|Pl. die Beförderungen|
die Karriere|Pl. die Karrieren|
die Fortbildung|Pl. die Fortbildungen|
die Arbeitsbedingungen|j. č. die Arbeitsbedingung|
die Gewerkschaft|Pl. die Gewerkschaften|
der Streik|Pl. die Streiks|
die Selbstständigkeit|jen j. č.|nezávislost
die Existenz|Pl. die Existenzen|
die Forschungsergebnisse|j. č. das Forschungsergebnis|
die Studie|Pl. die Studien|
die Theorie|Pl. die Theorien|
die Methode|Pl. die Methoden|
die Analyse|Pl. die Analysen|rozbor
die Quelle|Pl. die Quellen|pramen
das Zitat|Pl. die Zitate|
die Abschlussarbeit|Pl. die Abschlussarbeiten|
der Abschnitt|Pl. die Abschnitte|odstavec, úsek
die Zusammenfassung|Pl. die Zusammenfassungen|
die Einleitung|Pl. die Einleitungen|zahájení
der Schluss|Pl. die Schlüsse|konec
der Begriff|Pl. die Begriffe|výraz
die Definition|Pl. die Definitionen|
die Fachsprache|Pl. die Fachsprachen|
das Bewusstsein|jen j. č.|povědomí
die Wahrnehmung|Pl. die Wahrnehmungen|
die Vorstellungskraft|jen j. č.|
die Überzeugung|Pl. die Überzeugungen|
das Vorurteil|Pl. die Vorurteile|
die Erwartung|Pl. die Erwartungen|
die Befürchtung|Pl. die Befürchtungen|
die Neigung|Pl. die Neigungen|náklon
die Gewissheit|Pl. die Gewissheiten|
die Unsicherheit|Pl. die Unsicherheiten|
das Selbstbewusstsein|jen j. č.|
die Anerkennung|Pl. die Anerkennungen|uznání (diplomu)
die Rücksicht|jen j. č.|ohled
die Toleranz|Pl. die Toleranzen|
die Solidarität|jen j. č.|
die Zuneigung|jen j. č.|
die Eifersucht|jen j. č.|
die Einsamkeit|jen j. č.|osamělost
die Auseinandersetzung|Pl. die Auseinandersetzungen|
das Missverständnis|Pl. die Missverständnisse|
verhandeln|verhandelt · verhandelte · hat verhandelt|
abschließen|schließt ab · schloss ab · hat abgeschlossen|zamknout; ukončit (studium)
haften|haftet · haftete · hat gehaftet|lpět
erstatten|erstattet · erstattete · hat erstattet|Anzeige erstatten = podat trestní oznámení
investieren|investiert · investierte · hat investiert|
finanzieren|finanziert · finanzierte · hat finanziert|
ermöglichen|ermöglicht · ermöglichte · hat ermöglicht|
beeinflussen|beeinflusst · beeinflusste · hat beeinflusst|
bewirken|bewirkt · bewirkte · hat bewirkt|
verursachen|verursacht · verursachte · hat verursacht|
beitragen|trägt bei · trug bei · hat beigetragen|
bevorzugen|bevorzugt · bevorzugte · hat bevorzugt|preferovat
betonen|betont · betonte · hat betont|
hervorheben|hebt hervor · hob hervor · hat hervorgehoben|zdůraznit
erwähnen|erwähnt · erwähnte · hat erwähnt|
darstellen|stellt dar · stellte dar · hat dargestellt|představovat (Das stellt ein Problem dar.)
beurteilen|beurteilt · beurteilte · hat beurteilt|
bewerten|bewertet · bewertete · hat bewertet|
einschätzen|schätzt ein · schätzte ein · hat eingeschätzt|
abwägen|wägt ab · wog ab · hat abgewogen|
berücksichtigen|berücksichtigt · berücksichtigte · hat berücksichtigt|
vernachlässigen|vernachlässigt · vernachlässigte · hat vernachlässigt|
voraussetzen|setzt voraus · setzte voraus · hat vorausgesetzt|
bezweifeln|bezweifelt · bezweifelte · hat bezweifelt|
widerlegen|widerlegt · widerlegte · hat widerlegt|
nachweisen|weist nach · wies nach · hat nachgewiesen|doložit
belegen|belegt · belegte · hat belegt|obsadit; zapsat si (kurz)
zusammenfassen|fasst zusammen · fasste zusammen · hat zusammengefasst|
analysieren|analysiert · analysierte · hat analysiert|
forschen|forscht · forschte · hat geforscht|
erforschen|erforscht · erforschte · hat erforscht|
definieren|definiert · definierte · hat definiert|
zitieren|zitiert · zitierte · hat zitiert|
anwenden|wendet an · wandte / wendete an · hat angewandt / angewendet|
umsetzen|setzt um · setzte um · hat umgesetzt|
durchführen|führt durch · führte durch · hat durchgeführt|
gewährleisten|gewährleistet · gewährleistete · hat gewährleistet|
optimieren|optimiert · optimierte · hat optimiert|
delegieren|delegiert · delegierte · hat delegiert|
koordinieren|koordiniert · koordinierte · hat koordiniert|
beauftragen|beauftragt · beauftragte · hat beauftragt|
befördern|befördert · beförderte · hat befördert|
einstellen|stellt ein · stellte ein · hat eingestellt|zastavit (provoz)
entlassen|entlässt · entließ · hat entlassen|propustit (z nemocnice)
bewältigen|bewältigt · bewältigte · hat bewältigt|
anpassen|passt an · passte an · hat angepasst|
sich anpassen|passt sich an · passte sich an · hat sich angepasst|
sich durchsetzen|setzt sich durch · setzte sich durch · hat sich durchgesetzt|
sich einsetzen|setzt sich ein · setzte sich ein · hat sich eingesetzt|sich einsetzen für = zasazovat se o
sich engagieren|engagiert sich · engagierte sich · hat sich engagiert|
fördern|fördert · förderte · hat gefördert|těžit (uhlí)
verbreiten|verbreitet · verbreitete · hat verbreitet|
verringern|verringert · verringerte · hat verringert|
vermeiden|vermeidet · vermied · hat vermieden|
bekämpfen|bekämpft · bekämpfte · hat bekämpft|
gefährden|gefährdet · gefährdete · hat gefährdet|
bedrohen|bedroht · bedrohte · hat bedroht|
regeln|regelt · regelte · hat geregelt|
festlegen|legt fest · legte fest · hat festgelegt|určit
vorschreiben|schreibt vor · schrieb vor · hat vorgeschrieben|
verpflichten|verpflichtet · verpflichtete · hat verpflichtet|
sich auswirken|wirkt sich aus · wirkte sich aus · hat sich ausgewirkt|
sich ergeben|ergibt sich · ergab sich · hat sich ergeben|vzdát se (kapitulovat)
sich herausstellen|stellt sich heraus · stellte sich heraus · hat sich herausgestellt|
zurückführen|führt zurück · führte zurück · hat zurückgeführt|
überwiegen|überwiegt · überwog · hat überwogen|
übertreiben|übertreibt · übertrieb · hat übertrieben|
andeuten|deutet an · deutete an · hat angedeutet|
vorwerfen|wirft vor · warf vor · hat vorgeworfen|
verteidigen|verteidigt · verteidigte · hat verteidigt|hájit
überreden|überredet · überredete · hat überredet|
ermutigen|ermutigt · ermutigte · hat ermutigt|
respektieren|respektiert · respektierte · hat respektiert|
schätzen|schätzt · schätzte · hat geschätzt|ocenit
bewundern|bewundert · bewunderte · hat bewundert|
beneiden|beneidet · beneidete · hat beneidet|
verzeihen|verzeiht · verzieh · hat verziehen|prominout
sich versöhnen|versöhnt sich · versöhnte sich · hat sich versöhnt|
nachgeben|gibt nach · gab nach · hat nachgegeben|povolit (o materiálu)
verzichten|verzichtet · verzichtete · hat verzichtet|verzichten auf = vzdát se čeho
sich verlassen|verlässt sich · verließ sich · hat sich verlassen|sich verlassen auf = spolehnout se na
zweifeln|zweifelt · zweifelte · hat gezweifelt|zweifeln an = pochybovat o
begreifen|begreift · begriff · hat begriffen|
wahrnehmen|nimmt wahr · nahm wahr · hat wahrgenommen|využít (příležitost)
sich konzentrieren|konzentriert sich · konzentrierte sich · hat sich konzentriert|
sich auskennen|kennt sich aus · kannte sich aus · hat sich ausgekannt|
sich irren|irrt sich · irrte sich · hat sich geirrt|
umweltfreundlich||ekologický
wirtschaftlich||ekonomický; úsporný
zuständig||příslušný
offensichtlich||zřejmě
wesentlich||podstatně (wesentlich besser)
entscheidend||rozhodný
erheblich||podstatný
zahlreich||početný
vorläufig||předběžný
dauerhaft||stálý
vorübergehend||přechodný
sachlich||objektivní
ehrgeizig||ambiciózní
vielseitig||mnohostranný
bedeutend||značný
offenbar||zřejmý
hingegen||zato
schließlich||konečně
künftig||budoucí; příště
bislang||doposud
aufgrund|+ 2. pád|
angesichts|+ 2. pád|
bezüglich|+ 2. pád|
hinsichtlich|+ 2. pád|co se týče
mithilfe|+ 2. pád / mithilfe von + 3. pád|
infolge|+ 2. pád|
zugunsten|+ 2. pád|
anstatt|+ 2. pád; anstatt zu + inf.|namísto
gemäß|+ 3. pád (často za podst. jm.)|
sofern|vedlejší věta, sloveso na konec|
indem|vedlejší věta, sloveso na konec|
sodass|vedlejší věta, sloveso na konec|
wohingegen|vedlejší věta, sloveso na konec|
zumal|vedlejší věta, sloveso na konec|
die Ressource|Pl. die Ressourcen|
der Rohstoff|Pl. die Rohstoffe|
die Emission|Pl. die Emissionen|emise (cenných papírů)
der Treibhauseffekt|jen j. č.|
die Erwärmung|jen j. č.|
der Umweltschutz|jen j. č.|
die Artenvielfalt|jen j. č.|
die Dürre|Pl. die Dürren|
die Überschwemmung|Pl. die Überschwemmungen|záplava
die Katastrophe|Pl. die Katastrophen|pohroma
die Verschwendung|jen j. č.|
der Verbrauch|jen j. č.|
die Solarenergie|jen j. č.|
die Windkraft|jen j. č.|
das Kraftwerk|Pl. die Kraftwerke|
die Infrastruktur|Pl. die Infrastrukturen|
der Wohlstand|jen j. č.|
die Lebensqualität|jen j. č.|
die Arbeitslosenquote|Pl. die Arbeitslosenquoten|
die Inflation|Pl. die Inflationen|
die Krise|Pl. die Krisen|
der Aufschwung|Pl. die Aufschwünge|
das Wachstum|jen j. č.|
die Zuwanderung|jen j. č.|
die Auswanderung|jen j. č.|
die Minderheit|Pl. die Minderheiten|
die Mehrheit|Pl. die Mehrheiten|
die Abstimmung|Pl. die Abstimmungen|sladění, koordinace
das Parlament|Pl. die Parlamente|
der Abgeordnete|Pl. die Abgeordneten|
die Verfassung|Pl. die Verfassungen|stav (in guter Verfassung = v dobré kondici)
die Behörden|j. č. die Behörde|
die Bürokratie|Pl. die Bürokratien|
das Ehrenamt|Pl. die Ehrenämter|
die Spende|Pl. die Spenden|
die Hilfsorganisation|Pl. die Hilfsorganisationen|
die Öffentlichkeit|jen j. č.|
die Pressefreiheit|jen j. č.|
die Meinungsfreiheit|jen j. č.|
die Zensur|Pl. die Zensuren|známka (ve škole)
die Berichterstattung|jen j. č.|
die Schlagzeile|Pl. die Schlagzeilen|
der Leitartikel|Pl. die Leitartikel|
die Glaubwürdigkeit|jen j. č.|
die Falschmeldung|Pl. die Falschmeldungen|
der Beitrag|Pl. die Beiträge|členský poplatek, pojistné
die Reichweite|Pl. die Reichweiten|dojezd (auta)
der Nutzer|Pl. die Nutzer|
die Anwendung|Pl. die Anwendungen|užití
die Künstliche Intelligenz|jen j. č.|
der Algorithmus|Pl. die Algorithmen|
die Daten|j. č. das Datum (= datum)|
die Sicherheitslücke|Pl. die Sicherheitslücken|
die Verschlüsselung|Pl. die Verschlüsselungen|
die Erfindung|Pl. die Erfindungen|
die Innovation|Pl. die Innovationen|
die Automatisierung|jen j. č.|
der Bildschirmarbeitsplatz|Pl. die Bildschirmarbeitsplätze|
die Vorsorge|jen j. č.|
die Impfung|Pl. die Impfungen|
die Nebenwirkung|Pl. die Nebenwirkungen|
die Beschwerden|j. č. die Beschwerde (= stížnost)|
die Diagnose|Pl. die Diagnosen|
die Therapie|Pl. die Therapien|léčba
die Genesung|jen j. č.|
die Krankenkasse|Pl. die Krankenkassen|
die Sucht|Pl. die Süchte|
das Übergewicht|jen j. č.|
der Schlafmangel|jen j. č.|
die Erschöpfung|jen j. č.|
das Wohlbefinden|jen j. č.|
die Psyche|Pl. die Psychen|
das Selbstwertgefühl|jen j. č.|
die Persönlichkeit|Pl. die Persönlichkeiten|
die Motivation|Pl. die Motivationen|
die Konzentration|Pl. die Konzentrationen|koncentrace (v chemii)
die Aufmerksamkeit|Pl. die Aufmerksamkeiten|drobná pozornost (dárek)
die Kreativität|jen j. č.|
die Neugier|jen j. č.|
die Vernunft|jen j. č.|
der Verstand|jen j. č.|
das Gewissen|jen j. č.|
die Moral|jen j. č.|
der Wert|Pl. die Werte|cena
das Prinzip|Pl. die Prinzipien|zásada
das Ideal|Pl. die Ideale|
der Zweck|Pl. die Zwecke|
die Absprache|Pl. die Absprachen|dohoda
die Rückmeldung|Pl. die Rückmeldungen|
die Anfrage|Pl. die Anfragen|
die Mahnung|Pl. die Mahnungen|
der Vertragspartner|Pl. die Vertragspartner|
die Gewährleistung|Pl. die Gewährleistungen|zajištění
die Rechnungsstellung|Pl. die Rechnungsstellungen|
die Steuererklärung|Pl. die Steuererklärungen|
das Finanzamt|Pl. die Finanzämter|
die Rentenversicherung|Pl. die Rentenversicherungen|
das Arbeitsamt|Pl. die Arbeitsämter|
der Zuschuss|Pl. die Zuschüsse|
die Förderung|Pl. die Förderungen|těžba (surovin)
die Ersparnisse|j. č. die Ersparnis|
die Anlage|Pl. die Anlagen|zařízení; nadání
die Aktie|Pl. die Aktien|
die Börse|Pl. die Börsen|
die Hypothek|Pl. die Hypotheken|
das Darlehen|Pl. die Darlehen|
die Ratenzahlung|Pl. die Ratenzahlungen|
die Lebenshaltungskosten|jen množné číslo|
die Wohngemeinschaft|Pl. die Wohngemeinschaften (zkr. WG)|
das Eigentum|jen j. č.|majetek
die Eigentumswohnung|Pl. die Eigentumswohnungen|
die Renovierung|Pl. die Renovierungen|
die Hausverwaltung|Pl. die Hausverwaltungen|
der Mietvertrag|Pl. die Mietverträge|
die Kaltmiete|Pl. die Kaltmieten|
die Warmmiete|Pl. die Warmmieten|
der Pendler|Pl. die Pendler|
der Nahverkehr|jen j. č.|
die Verkehrswende|jen j. č.|
das Elektroauto|Pl. die Elektroautos|
die Ladestation|Pl. die Ladestationen|
die Fernbeziehung|Pl. die Fernbeziehungen|
die Partnerschaft|Pl. die Partnerschaften|
die Kindererziehung|jen j. č.|
die Elternzeit|jen j. č.|
die Kinderbetreuung|jen j. č.|
die Alleinerziehende|Pl. die Alleinerziehenden|
die Großfamilie|Pl. die Großfamilien|
der Ruhestand|jen j. č.|
die Lebenserwartung|jen j. č.|
die Pflegekraft|Pl. die Pflegekräfte|
das Pflegeheim|Pl. die Pflegeheime|
die Weltanschauung|Pl. die Weltanschauungen|
das Kunstwerk|Pl. die Kunstwerke|
die Aufführung|Pl. die Aufführungen|
die Inszenierung|Pl. die Inszenierungen|
der Regisseur|Pl. die Regisseure|
das Werk|Pl. die Werke|závod (továrna)
der Verlag|Pl. die Verlage|vydavatelství
die Auflage|Pl. die Auflagen|podmínka, povinnost (úřední)
das Denkmal|Pl. die Denkmäler|památka
das Erbe|jen j. č.|der Erbe = dědic
die Epoche|Pl. die Epochen|
die Herkunft|Pl. die Herkünfte|
der Brauch|Pl. die Bräuche|
beabsichtigen|beabsichtigt · beabsichtigte · hat beabsichtigt|hodlat
bedauern|bedauert · bedauerte · hat bedauert|
befürworten|befürwortet · befürwortete · hat befürwortet|
begrenzen|begrenzt · begrenzte · hat begrenzt|ohraničit
behindern|behindert · behinderte · hat behindert|
beibehalten|behält bei · behielt bei · hat beibehalten|
bekanntgeben|gibt bekannt · gab bekannt · hat bekanntgegeben|
benachrichtigen|benachrichtigt · benachrichtigte · hat benachrichtigt|
beschleunigen|beschleunigt · beschleunigte · hat beschleunigt|
beseitigen|beseitigt · beseitigte · hat beseitigt|
bestimmen|bestimmt · bestimmte · hat bestimmt|stanovit
beteiligen|beteiligt · beteiligte · hat beteiligt|sich beteiligen an = podílet se na
betreuen|betreut · betreute · hat betreut|
bevollmächtigen|bevollmächtigt · bevollmächtigte · hat bevollmächtigt|
bewahren|bewahrt · bewahrte · hat bewahrt|chránit
bezeichnen|bezeichnet · bezeichnete · hat bezeichnet|
darlegen|legt dar · legte dar · hat dargelegt|
einbeziehen|bezieht ein · bezog ein · hat einbezogen|
einführen|führt ein · führte ein · hat eingeführt|dovážet (zboží)
eingehen|geht ein · ging ein · ist eingegangen|dojít (o poště); uhynout (o rostlině)
einhalten|hält ein · hielt ein · hat eingehalten|
einreichen|reicht ein · reichte ein · hat eingereicht|
einschränken|schränkt ein · schränkte ein · hat eingeschränkt|
empfinden|empfindet · empfand · hat empfunden|
entlasten|entlastet · entlastete · hat entlastet|
entsprechen|entspricht · entsprach · hat entsprochen|vyhovět
erfordern|erfordert · erforderte · hat erfordert|
ergänzen|ergänzt · ergänzte · hat ergänzt|
erleben|erlebt · erlebte · hat erlebt|
ermitteln|ermittelt · ermittelte · hat ermittelt|
erneuern|erneuert · erneuerte · hat erneuert|
erschweren|erschwert · erschwerte · hat erschwert|
erweitern|erweitert · erweiterte · hat erweitert|
erzielen|erzielt · erzielte · hat erzielt|docílit
gelten|gilt · galt · hat gegolten|gelten als = být považován za
gestalten|gestaltet · gestaltete · hat gestaltet|
hinweisen|weist hin · wies hin · hat hingewiesen|poukázat
klären|klärt · klärte · hat geklärt|
mitwirken|wirkt mit · wirkte mit · hat mitgewirkt|
nutzen|nutzt · nutzte · hat genutzt|
prägen|prägt · prägte · hat geprägt|razit (mince)
profitieren|profitiert · profitierte · hat profitiert|
sichern|sichert · sicherte · hat gesichert|zálohovat (data)
steigern|steigert · steigerte · hat gesteigert|
übernehmen|übernimmt · übernahm · hat übernommen|sich übernehmen = přetížit se
überprüfen|überprüft · überprüfte · hat überprüft|
überschreiten|überschreitet · überschritt · hat überschritten|
unterscheiden|unterscheidet · unterschied · hat unterschieden|sich unterscheiden = lišit se
unterstreichen|unterstreicht · unterstrich · hat unterstrichen|
verdeutlichen|verdeutlicht · verdeutlichte · hat verdeutlicht|
vereinfachen|vereinfacht · vereinfachte · hat vereinfacht|
verfügen|verfügt · verfügte · hat verfügt|verfügen über = disponovat čím; nařídit
verwirklichen|verwirklicht · verwirklichte · hat verwirklicht|
vorantreiben|treibt voran · trieb voran · hat vorangetrieben|
vorbeugen|beugt vor · beugte vor · hat vorgebeugt|předklonit se (sich vorbeugen)
zögern|zögert · zögerte · hat gezögert|
zurechtkommen|kommt zurecht · kam zurecht · ist zurechtgekommen|
zusammenarbeiten|arbeitet zusammen · arbeitete zusammen · hat zusammengearbeitet|
die Abwägung|Pl. die Abwägungen|
die Tragweite|jen j. č.|
das Anliegen|Pl. die Anliegen|
die Andeutung|Pl. die Andeutungen|
die Anspielung|Pl. die Anspielungen|
die Äußerung|Pl. die Äußerungen|
die Ausrede|Pl. die Ausreden|
die Beanstandung|Pl. die Beanstandungen|
die Bemerkung|Pl. die Bemerkungen|
die Darstellung|Pl. die Darstellungen|
die Ermahnung|Pl. die Ermahnungen|
die Floskel|Pl. die Floskeln|
das Gerücht|Pl. die Gerüchte|
die Kernaussage|Pl. die Kernaussagen|
die Rechtfertigung|Pl. die Rechtfertigungen|
die Redewendung|Pl. die Redewendungen|
der Sachverhalt|Pl. die Sachverhalte|
die Schilderung|Pl. die Schilderungen|
die Unterstellung|Pl. die Unterstellungen|
der Vorwurf|Pl. die Vorwürfe|
die Zusage|Pl. die Zusagen|
die Absage|Pl. die Absagen|
das Zugeständnis|Pl. die Zugeständnisse|
die Abweichung|Pl. die Abweichungen|
die Annäherung|Pl. die Annäherungen|
die Auswertung|Pl. die Auswertungen|
der Befund|Pl. die Befunde|
die Beobachtung|Pl. die Beobachtungen|
die Erkenntnis|Pl. die Erkenntnisse|
die Erhebung|Pl. die Erhebungen|
die Fragestellung|Pl. die Fragestellungen|
die Gesetzmäßigkeit|Pl. die Gesetzmäßigkeiten|
die Größenordnung|Pl. die Größenordnungen|
die Hypothese|Pl. die Hypothesen|
die Messung|Pl. die Messungen|
das Modell|Pl. die Modelle|
die Stichprobe|Pl. die Stichproben|
der Versuch|Pl. die Versuche|
die Wechselwirkung|Pl. die Wechselwirkungen|
die Wirksamkeit|jen j. č.|
die Zuverlässigkeit|jen j. č.|
der Zusammenschluss|Pl. die Zusammenschlüsse|
die Übernahme|Pl. die Übernahmen|
die Fusion|Pl. die Fusionen|
die Rezession|Pl. die Rezessionen|
die Kaufkraft|jen j. č.|
der Marktanteil|Pl. die Marktanteile|
die Insolvenz|Pl. die Insolvenzen|
der Haushalt|Pl. die Haushalte|
die Subvention|Pl. die Subventionen|
der Geschäftsführer|Pl. die Geschäftsführer|
die Niederlassung|Pl. die Niederlassungen|
der Standort|Pl. die Standorte|
die Lieferkette|Pl. die Lieferketten|
der Engpass|Pl. die Engpässe|
die Vergütung|Pl. die Vergütungen|
die Abfindung|Pl. die Abfindungen|
die Arbeitsbelastung|Pl. die Arbeitsbelastungen|
der Aufgabenbereich|Pl. die Aufgabenbereiche|
die Dienstreise|Pl. die Dienstreisen|
die Probezeit|Pl. die Probezeiten|
die Vorgesetzte|Pl. die Vorgesetzten|
der Vorgesetzte|Pl. die Vorgesetzten (ein Vorgesetzter)|
die Zielvereinbarung|Pl. die Zielvereinbarungen|
die Unternehmenskultur|Pl. die Unternehmenskulturen|
das Arbeitsklima|jen j. č.|
das Gutachten|Pl. die Gutachten|
der Gutachter|Pl. die Gutachter|
die Anordnung|Pl. die Anordnungen|
der Bescheid|Pl. die Bescheide|Bescheid wissen = vědět o tom
die Berufung|Pl. die Berufungen|
die Bestimmung|Pl. die Bestimmungen|
die Ermittlung|Pl. die Ermittlungen|
die Gesetzgebung|jen j. č.|
die Rechtsprechung|jen j. č.|
die Vollmacht|Pl. die Vollmachten|
der Verstoß|Pl. die Verstöße|
die Ausschreibung|Pl. die Ausschreibungen|
der Ausschuss|Pl. die Ausschüsse|zmetek (výroba)
das Bündnis|Pl. die Bündnisse|
der Gesetzentwurf|Pl. die Gesetzentwürfe|
die Koalition|Pl. die Koalitionen|
die Opposition|Pl. die Oppositionen|
der Rücktritt|Pl. die Rücktritte|
die Volksabstimmung|Pl. die Volksabstimmungen|
der Wahlkampf|Pl. die Wahlkämpfe|
die Grundrechte|j. č. das Grundrecht|
das Gleichgewicht|jen j. č.|
die Benachteiligung|Pl. die Benachteiligungen|
die Chancengleichheit|jen j. č.|
der Zusammenhalt|jen j. č.|
die Zivilgesellschaft|Pl. die Zivilgesellschaften|
die Ausgrenzung|Pl. die Ausgrenzungen|
die Teilhabe|jen j. č.|
die Vereinsamung|jen j. č.|
die Spaltung|Pl. die Spaltungen|
das Wertesystem|Pl. die Wertesysteme|
der Wohlfahrtsstaat|Pl. die Wohlfahrtsstaaten|
der Fachkräftemangel|jen j. č.|
die Überalterung|jen j. č.|
das Vorbild|Pl. die Vorbilder|
die Gelassenheit|jen j. č.|
die Hartnäckigkeit|jen j. č.|
die Bescheidenheit|jen j. č.|
die Eitelkeit|Pl. die Eitelkeiten|
die Gleichgültigkeit|jen j. č.|
die Hingabe|jen j. č.|
die Selbstdisziplin|jen j. č.|
die Sorgfalt|jen j. č.|
die Verlässlichkeit|jen j. č.|
die Weitsicht|jen j. č.|
die Zurückhaltung|jen j. č.|
die Einfühlung|jen j. č.|
die Ausdauer|jen j. č.|
die Willenskraft|jen j. č.|
der Ehrgeiz|jen j. č.|
die Abneigung|Pl. die Abneigungen|
die Bestürzung|jen j. č.|
die Ehrfurcht|jen j. č.|
die Empörung|jen j. č.|
die Genugtuung|jen j. č.|
die Gewissensbisse|jen množné číslo|
die Kränkung|Pl. die Kränkungen|
die Ratlosigkeit|jen j. č.|
die Reue|jen j. č.|
die Sehnsucht|Pl. die Sehnsüchte|
die Verbitterung|jen j. č.|
die Verlegenheit|Pl. die Verlegenheiten|in Verlegenheit bringen = uvést do rozpaků
die Verzweiflung|jen j. č.|
die Zuversicht|jen j. č.|
die Wehmut|jen j. č.|
die Schadenfreude|jen j. č.|
die Dankbarkeit|jen j. č.|
der Groll|jen j. č.|
die Ehre|Pl. die Ehren|
die Würde|jen j. č.|
die Gesinnung|Pl. die Gesinnungen|
die Tugend|Pl. die Tugenden|
das Laster|Pl. die Laster|der Laster = nákladní auto (hovor.)
die Aufrichtigkeit|jen j. č.|
die Fairness|jen j. č.|
die Barmherzigkeit|jen j. č.|
der Naturschutz|jen j. č.|
die Abholzung|Pl. die Abholzungen|
die Erderwärmung|jen j. č.|
der Lebensraum|Pl. die Lebensräume|
der Meeresspiegel|jen j. č.|
der Schadstoff|Pl. die Schadstoffe|
die Treibhausgase|j. č. das Treibhausgas|
der Klimaschutz|jen j. č.|
der Artenschutz|jen j. č.|
die Kreislaufwirtschaft|jen j. č.|
die Wasserknappheit|jen j. č.|
das Ökosystem|Pl. die Ökosysteme|
die Gentechnik|jen j. č.|
die Raumfahrt|jen j. č.|
die Schnittstelle|Pl. die Schnittstellen|
die Steuerung|Pl. die Steuerungen|
die Vernetzung|Pl. die Vernetzungen|
die Wartung|Pl. die Wartungen|
die Störung|Pl. die Störungen|
der Prototyp|Pl. die Prototypen|
die Fertigung|jen j. č.|
die Heilung|Pl. die Heilungen|
die Beeinträchtigung|Pl. die Beeinträchtigungen|
die Belastbarkeit|jen j. č.|
die Früherkennung|jen j. č.|
die Rehabilitation|Pl. die Rehabilitationen|
die Unverträglichkeit|Pl. die Unverträglichkeiten|
die Vorbeugung|jen j. č.|
der Eingriff|Pl. die Eingriffe|zásah
die Ansteckung|Pl. die Ansteckungen|
das Immunsystem|Pl. die Immunsysteme|
die Lebensweise|Pl. die Lebensweisen|
die Bildungseinrichtung|Pl. die Bildungseinrichtungen|
die Begabung|Pl. die Begabungen|
die Allgemeinbildung|jen j. č.|
die Doktorarbeit|Pl. die Doktorarbeiten|
die Fachrichtung|Pl. die Fachrichtungen|
die Gliederung|Pl. die Gliederungen|
die Hausarbeit|Pl. die Hausarbeiten|
das Lehrbuch|Pl. die Lehrbücher|
der Lehrplan|Pl. die Lehrpläne|
das Referat|Pl. die Referate|
die Seminararbeit|Pl. die Seminararbeiten|
die Wissbegierde|jen j. č.|
das Gedankengut|jen j. č.|
die Gattung|Pl. die Gattungen|
die Handlung|Pl. die Handlungen|
der Höhepunkt|Pl. die Höhepunkte|
die Hauptfigur|Pl. die Hauptfiguren|
das Kulturerbe|jen j. č.|
die Lesung|Pl. die Lesungen|čtení (zákona v parlamentu)
die Rezension|Pl. die Rezensionen|
die Uraufführung|Pl. die Uraufführungen|
die Vorlage|Pl. die Vorlagen|šablona; nahrávka (sport)
der Zeitgeist|jen j. č.|
die Ausdrucksweise|Pl. die Ausdrucksweisen|
die Aufarbeitung|jen j. č.|
der Umbruch|Pl. die Umbrüche|
die Wende|Pl. die Wenden|
der Ablauf|Pl. die Abläufe|
die Bestandsaufnahme|Pl. die Bestandsaufnahmen|
die Durchführung|Pl. die Durchführungen|
der Eckpunkt|Pl. die Eckpunkte|
der Entwurf|Pl. die Entwürfe|
die Etappe|Pl. die Etappen|
die Federführung|jen j. č.|
die Fristverlängerung|Pl. die Fristverlängerungen|
der Leitfaden|Pl. die Leitfäden|
der Meilenstein|Pl. die Meilensteine|
der Rahmen|Pl. die Rahmen|rám
der Spielraum|Pl. die Spielräume|
die Umsetzung|Pl. die Umsetzungen|
die Vorgabe|Pl. die Vorgaben|
der Zeitplan|Pl. die Zeitpläne|
die Grundlage|Pl. die Grundlagen|
der Kerngedanke|Pl. die Kerngedanken|
der Trugschluss|Pl. die Trugschlüsse|
die Untermauerung|jen j. č.|
der Vorbehalt|Pl. die Vorbehalte|
die Gegenüberstellung|Pl. die Gegenüberstellungen|
die Haltung|Pl. die Haltungen|držení těla; chov (zvířat)
die Herangehensweise|Pl. die Herangehensweisen|
die Sichtweise|Pl. die Sichtweisen|
die Stichhaltigkeit|jen j. č.|
die Tragfähigkeit|jen j. č.|
die Voreingenommenheit|jen j. č.|
die Widersprüchlichkeit|Pl. die Widersprüchlichkeiten|
die Zweideutigkeit|Pl. die Zweideutigkeiten|
abwandeln|wandelt ab · wandelte ab · hat abgewandelt|
anprangern|prangert an · prangerte an · hat angeprangert|
beipflichten|pflichtet bei · pflichtete bei · hat beigepflichtet|
beschönigen|beschönigt · beschönigte · hat beschönigt|
bekräftigen|bekräftigt · bekräftigte · hat bekräftigt|
einräumen|räumt ein · räumte ein · hat eingeräumt|uklidit dovnitř (do skříně)
entgegnen|entgegnet · entgegnete · hat entgegnet|
erläutern|erläutert · erläuterte · hat erläutert|
ermahnen|ermahnt · ermahnte · hat ermahnt|
schildern|schildert · schilderte · hat geschildert|
umschreiben|schreibt um · schrieb um · hat umgeschrieben (přepsat) / umschreibt · umschrieb · hat umschrieben (opsat)|
unterstellen|unterstellt · unterstellte · hat unterstellt|stellt unter · hat untergestellt = schovat pod (před deštěm)
veranschaulichen|veranschaulicht · veranschaulichte · hat veranschaulicht|
verharmlosen|verharmlost · verharmloste · hat verharmlost|
vorbringen|bringt vor · brachte vor · hat vorgebracht|
zusichern|sichert zu · sicherte zu · hat zugesichert|
anzweifeln|zweifelt an · zweifelte an · hat angezweifelt|
entkräften|entkräftet · entkräftete · hat entkräftet|
erörtern|erörtert · erörterte · hat erörtert|
gegenüberstellen|stellt gegenüber · stellte gegenüber · hat gegenübergestellt|
hinterfragen|hinterfragt · hinterfragte · hat hinterfragt|
relativieren|relativiert · relativierte · hat relativiert|
untermauern|untermauert · untermauerte · hat untermauert|
verallgemeinern|verallgemeinert · verallgemeinerte · hat verallgemeinert|
abschätzen|schätzt ab · schätzte ab · hat abgeschätzt|
ableiten|leitet ab · leitete ab · hat abgeleitet|
auswerten|wertet aus · wertete aus · hat ausgewertet|
erfassen|erfasst · erfasste · hat erfasst|pochopit
ergründen|ergründet · ergründete · hat ergründet|
erheben|erhebt · erhob · hat erhoben|sich erheben = povstat
quantifizieren|quantifiziert · quantifizierte · hat quantifiziert|
verifizieren|verifiziert · verifizierte · hat verifiziert|
abwickeln|wickelt ab · wickelte ab · hat abgewickelt|
anstreben|strebt an · strebte an · hat angestrebt|
ausarbeiten|arbeitet aus · arbeitete aus · hat ausgearbeitet|
bündeln|bündelt · bündelte · hat gebündelt|
einleiten|leitet ein · leitete ein · hat eingeleitet|vypouštět (do řeky)
gliedern|gliedert · gliederte · hat gegliedert|
priorisieren|priorisiert · priorisierte · hat priorisiert|
veranlassen|veranlasst · veranlasste · hat veranlasst|
vorziehen|zieht vor · zog vor · hat vorgezogen|
zurückstellen|stellt zurück · stellte zurück · hat zurückgestellt|
beanstanden|beanstandet · beanstandete · hat beanstandet|
erwirtschaften|erwirtschaftet · erwirtschaftete · hat erwirtschaftet|
fusionieren|fusioniert · fusionierte · hat fusioniert|
sanieren|saniert · sanierte · hat saniert|
abmahnen|mahnt ab · mahnte ab · hat abgemahnt|
anfechten|ficht an · focht an · hat angefochten|
beglaubigen|beglaubigt · beglaubigte · hat beglaubigt|
erlassen|erlässt · erließ · hat erlassen|
widerrufen|widerruft · widerrief · hat widerrufen|
anstiften|stiftet an · stiftete an · hat angestiftet|
ausgrenzen|grenzt aus · grenzte aus · hat ausgegrenzt|
benachteiligen|benachteiligt · benachteiligte · hat benachteiligt|
eingliedern|gliedert ein · gliederte ein · hat eingegliedert|
mitgestalten|gestaltet mit · gestaltete mit · hat mitgestaltet|
spalten|spaltet · spaltete · hat gespalten / gespaltet|štípat (dřevo)
sich auflehnen|lehnt sich auf · lehnte sich auf · hat sich aufgelehnt|
sich bewähren|bewährt sich · bewährte sich · hat sich bewährt|
sich zurückziehen|zieht sich zurück · zog sich zurück · hat sich zurückgezogen|
sich überwinden|überwindet sich · überwand sich · hat sich überwunden|
sich abfinden|findet sich ab · fand sich ab · hat sich abgefunden|
sich empören|empört sich · empörte sich · hat sich empört|
sich sehnen|sehnt sich · sehnte sich · hat sich gesehnt|sich sehnen nach = toužit po
bereuen|bereut · bereute · hat bereut|
kränken|kränkt · kränkte · hat gekränkt|
verdrängen|verdrängt · verdrängte · hat verdrängt|vytlačit
verkraften|verkraftet · verkraftete · hat verkraftet|
aufblühen|blüht auf · blühte auf · ist aufgeblüht|
ausfallen|fällt aus · fiel aus · ist ausgefallen|dopadnout (gut ausfallen)
beheben|behebt · behob · hat behoben|
steuern|steuert · steuerte · hat gesteuert|
vernetzen|vernetzt · vernetzte · hat vernetzt|sich vernetzen = navazovat kontakty
abklingen|klingt ab · klang ab · ist abgeklungen|
anstecken|steckt an · steckte an · hat angesteckt|připnout (odznak); zapálit
lindern|lindert · linderte · hat gelindert|
erschöpfen|erschöpft · erschöpfte · hat erschöpft|
abholzen|holzt ab · holzte ab · hat abgeholzt|
ausstoßen|stößt aus · stieß aus · hat ausgestoßen|vyloučit (z kolektivu)
eindämmen|dämmt ein · dämmte ein · hat eingedämmt|
schonen|schont · schonte · hat geschont|sich schonen = šetřit se
aufarbeiten|arbeitet auf · arbeitete auf · hat aufgearbeitet|
inszenieren|inszeniert · inszenierte · hat inszeniert|
verkörpern|verkörpert · verkörperte · hat verkörpert|
würdigen|würdigt · würdigte · hat gewürdigt|
anregen|regt an · regte an · hat angeregt|navrhnout
aneignen|eignet sich an · eignete sich an · hat sich angeeignet|přivlastnit si
vertiefen|vertieft · vertiefte · hat vertieft|
nachholen|holt nach · holte nach · hat nachgeholt|
ausharren|harrt aus · harrte aus · hat ausgeharrt|
beherrschen|beherrscht · beherrschte · hat beherrscht|sich beherrschen = ovládnout se
bewerkstelligen|bewerkstelligt · bewerkstelligte · hat bewerkstelligt|
einbüßen|büßt ein · büßte ein · hat eingebüßt|
entbehren|entbehrt · entbehrte · hat entbehrt|
heranziehen|zieht heran · zog heran · hat herangezogen|vychovat (generaci)
innehaben|hat inne · hatte inne · hat innegehabt|
nachlassen|lässt nach · ließ nach · hat nachgelassen|
scheuen|scheut · scheute · hat gescheut|splašit se (kůň)
überbrücken|überbrückt · überbrückte · hat überbrückt|
unterlaufen|unterläuft · unterlief · ist unterlaufen|
verfehlen|verfehlt · verfehlte · hat verfehlt|
vergewissern|vergewissert sich · vergewisserte sich · hat sich vergewissert|
verkennen|verkennt · verkannte · hat verkannt|
verschärfen|verschärft · verschärfte · hat verschärft|
verwerfen|verwirft · verwarf · hat verworfen|
zuspitzen|spitzt zu · spitzte zu · hat zugespitzt|
zuvorkommen|kommt zuvor · kam zuvor · ist zuvorgekommen|
ausschöpfen|schöpft aus · schöpfte aus · hat ausgeschöpft|
beibringen|bringt bei · brachte bei · hat beigebracht|
einhergehen|geht einher · ging einher · ist einhergegangen|
erübrigen|erübrigt · erübrigte · hat erübrigt|
gewähren|gewährt · gewährte · hat gewährt|
hervorrufen|ruft hervor · rief hervor · hat hervorgerufen|
standhalten|hält stand · hielt stand · hat standgehalten|
etwas in Kauf nehmen|nimmt in Kauf · nahm in Kauf · hat in Kauf genommen|
zur Sprache bringen|bringt zur Sprache · brachte zur Sprache · hat zur Sprache gebracht|
in Frage stellen|stellt in Frage · stellte in Frage · hat in Frage gestellt|
zur Verfügung stellen|stellt zur Verfügung · stellte zur Verfügung · hat zur Verfügung gestellt|
in Betracht ziehen|zieht in Betracht · zog in Betracht · hat in Betracht gezogen|
in Kraft treten|tritt in Kraft · trat in Kraft · ist in Kraft getreten|
Maßnahmen ergreifen|ergreift · ergriff · hat ergriffen|
der Teufelskreis|Pl. die Teufelskreise|
die Zwickmühle|Pl. die Zwickmühlen|
der Knackpunkt|Pl. die Knackpunkte|
der Stolperstein|Pl. die Stolpersteine|pamětní dlažební kámen (obětem nacismu)
die Durststrecke|Pl. die Durststrecken|
der Lichtblick|Pl. die Lichtblicke|
der Wendepunkt|Pl. die Wendepunkte|
die Kehrseite|Pl. die Kehrseiten|
der Handlungsbedarf|jen j. č.|
die Eigenverantwortung|jen j. č.|
die Zumutung|Pl. die Zumutungen|
die Gegebenheit|Pl. die Gegebenheiten|
die Begebenheit|Pl. die Begebenheiten|
die Hinterlassenschaft|Pl. die Hinterlassenschaften|
der Werdegang|Pl. die Werdegänge|
die Laufbahn|Pl. die Laufbahnen|běžecká dráha
die Anlaufstelle|Pl. die Anlaufstellen|
der Ansprechpartner|Pl. die Ansprechpartner|
die Rücksprache|Pl. die Rücksprachen|
die Nachbesserung|Pl. die Nachbesserungen|
die Rückerstattung|Pl. die Rückerstattungen|
die Anzahlung|Pl. die Anzahlungen|
sein (bin / ist)|ist · war · ist gewesen|
haben (habe / hat)|hat · hatte · hat gehabt|
trinken|trinkt · trank · hat getrunken|
der Kaffee|Pl. die Kaffees|
der Tee|Pl. die Tees|
das Wasser|Pl. die Wasser / Wässer|
das Brot|Pl. die Brote|
die Frau|Pl. die Frauen|manželka (meine Frau); paní (Frau Novak)
der Mann|Pl. die Männer|manžel (mein Mann)
der Bruder|Pl. die Brüder|
die Schwester|Pl. die Schwestern|zdravotní sestra
kaufen|kauft · kaufte · hat gekauft|
arbeiten|arbeitet · arbeitete · hat gearbeitet|
wohnen|wohnt · wohnte · hat gewohnt|
sprechen|spricht · sprach · hat gesprochen|
lernen|lernt · lernte · hat gelernt|
suchen|sucht · suchte · hat gesucht|
die Wohnung|Pl. die Wohnungen|
das Haus|Pl. die Häuser|
die Stadt|Pl. die Städte|
warm|wärmer · am wärmsten|
kalt|kälter · am kältesten|
groß|größer · am größten|
klein|kleiner · am kleinsten|
gut|besser · am besten|
schnell|schneller · am schnellsten|
der Zug|Pl. die Züge|tah (ve hře), rys (obličeje)
die Fahrkarte|Pl. die Fahrkarten|
das Museum|Pl. die Museen|
der Flughafen|Pl. die Flughäfen|
müssen (muss)|muss · musste · hat gemusst|
wollen (will)|will · wollte · hat gewollt|
können (kann)|kann · konnte · hat gekonnt|umět (Ich kann Deutsch.)
die Erfahrung|Pl. die Erfahrungen|
vorbereiten|bereitet vor · bereitete vor · hat vorbereitet|
der Vertrag|Pl. die Verträge|
die Lösung|Pl. die Lösungen|roztok (v chemii)
die Verantwortung|jen j. č.|
die Voraussetzung|Pl. die Voraussetzungen|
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
  // Ručně vybraná slova s ukázkovými větami jdou první, pak skutečný seznam slov
  // podle obtížnosti; každá obtížnost má 500 slov, žádné slovo se neopakuje.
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
// GRAMMAR PATTERNS CATALOG ("VĚTNÉ VZORCE")
// ============================================================================
const GRAMMAR_PATTERNS = [
  {
    id: 'pat-v2',
    title: '1. Oznamovací věta (Pravidlo V2)',
    badge: 'Základní vzorec (A1)',
    description:
      'V běžné větě stojí podmět na 1. místě a určené sloveso vždy na 2. místě. Zbytek věty následuje za slovesem.',
    blocks: [
      { pos: 'noun' as PartOfSpeech, slot: '1. Podmět (Kdo?)', word: 'Die Frau' },
      { pos: 'verb' as PartOfSpeech, slot: '2. Sloveso (Co dělá?)', word: 'kauft' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '3. Přívlastek (Jaký?)', word: 'frisches' },
      { pos: 'noun' as PartOfSpeech, slot: '4. Předmět (Co?)', word: 'Brot.' }
    ],
    cz: 'Žena kupuje čerstvý chléb.'
  },
  {
    id: 'pat-inv',
    title: '2. Inverze po příslovci času nebo místa',
    badge: 'Pozor na chyták (A2)',
    description:
      'Začíná-li věta časem (Heute) nebo místem (In Berlin), toto určení obsadí 1. místo. Sloveso zůstává na 2. místě a podmět jde hned za něj na 3. místo!',
    blocks: [
      { pos: 'adj_prep' as PartOfSpeech, slot: '1. Čas / Místo (Kdy?)', word: 'Heute' },
      { pos: 'verb' as PartOfSpeech, slot: '2. Sloveso (Co dělá?)', word: 'trinke' },
      { pos: 'noun' as PartOfSpeech, slot: '3. Podmět (Kdo?)', word: 'ich' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '4. Přívlastek (Jakou?)', word: 'warmen' },
      { pos: 'noun' as PartOfSpeech, slot: '5. Předmět (Co?)', word: 'Kaffee.' }
    ],
    cz: 'Dnes piju (já) teplou kávu.'
  },
  {
    id: 'pat-modal',
    title: '3. Větný rámec (Modální slovesa)',
    badge: 'Rámcová konstrukce (B1)',
    description:
      'Modální sloveso (muss, kann, will) stojí na 2. místě a významové sloveso v infinitivu uzavírá celou větu až na konci.',
    blocks: [
      { pos: 'noun' as PartOfSpeech, slot: '1. Podmět (Kdo?)', word: 'Ich' },
      { pos: 'verb' as PartOfSpeech, slot: '2. Modální sloveso', word: 'muss' },
      { pos: 'adj_prep' as PartOfSpeech, slot: '3. Určení času (Kdy?)', word: 'heute' },
      { pos: 'noun' as PartOfSpeech, slot: '4. Předmět (Co?)', word: 'eine Fahrkarte' },
      { pos: 'verb' as PartOfSpeech, slot: 'Konec: Infinitiv', word: 'kaufen.' }
    ],
    cz: 'Dnes si musím (já) koupit jízdenku.'
  },
  {
    id: 'pat-b2',
    title: '4. Inverze + Modální větný rámec',
    badge: 'Pokročilá stavba (B2)',
    description:
      'Když věta s modálním slovesem začíná příslovcem (Morgen, Trotzdem), modální sloveso drží 2. místo, podmět stojí na 3. místě a infinitiv uzavírá konec věty.',
    blocks: [
      { pos: 'adj_prep' as PartOfSpeech, slot: '1. Čas (Kdy?)', word: 'Morgen' },
      { pos: 'verb' as PartOfSpeech, slot: '2. Modální sloveso', word: 'können' },
      { pos: 'noun' as PartOfSpeech, slot: '3. Podmět (Kdo?)', word: 'wir' },
      { pos: 'noun' as PartOfSpeech, slot: '4. Předmět (Co?)', word: 'den neuen Vertrag' },
      { pos: 'verb' as PartOfSpeech, slot: 'Konec: Infinitiv', word: 'unterschreiben.' }
    ],
    cz: 'Zítra můžeme (my) podepsat novou smlouvu.'
  }
];

// ============================================================================
// ÚVODY K LEKCÍM – vysvětlení před první návštěvou úrovně (lze přeskočit i kdykoliv vyvolat přes ℹ️)
// ============================================================================
type IntroChunk = { text: string; pos: PartOfSpeech; slot: string };

const LESSON_HOW_IT_WORKS: string[] = [
  'Úroveň má 10 vět. U každé vidíš český překlad a pod ním banku slov – barevné kartičky s kousky německé věty.',
  'Klikáním na kartičky skládáš větu ve správném pořadí. Kliknutím na kartičku v sestavené větě ji vrátíš zpět do banky.',
  'Barvy ti napoví roli slova: 🔵 modrá = jména a zájmena (kdo, co), 🔴 červená = slovesa, 🟡 žlutá = předložky, přídavná jména a příslovce (jak, kde, kdy).',
  'V bance jsou vždy dvě kartičky navíc (chytáky). Do věty nepatří – bývají to podobná slova nebo jiný tvar, tak si je dobře prohlédni.',
  'Máš 5 srdíček. Každá chyba stojí jedno a věta se uloží do Chybovníku, kde si ji můžeš procvičit znovu. V Klidném režimu jsou srdíčka neomezená.',
  'Věty č. 3, 6 a 9 jsou poslechové: větu neuvidíš česky, ale uslyšíš ji německy (čte ji syntéza řeči tvého prohlížeče) a skládáš, co slyšíš. Po správném složení se ukáže český překlad. Když teď nemůžeš poslouchat, poslech jde na 15 minut vypnout.',
  'Tlačítko „💡 Zobrazit nápovědu (Větný vzorec)“ ukáže, co patří na které místo. „Ukázka chyby slovosledu“ předvede nejčastější chybu.',
  'Po správné odpovědi uslyšíš celou větu a u podstatných jmen často uvidíš i člen (der / die / das). Za dokončenou úroveň dostaneš XP.'
];

const SCHOOL_TOPICS: SchoolTopic[] = [];
const SECTION_INTROS: Record<
  CefrLevel,
  { title: string; paragraphs: string[]; example: { cz: string; chunks: IntroChunk[] }; tips: string[] }
> = {
  A1: {
    title: 'Zlaté pravidlo němčiny: sloveso na 2. místě (V2)',
    paragraphs: [
      'V češtině můžeš slova ve větě přehazovat skoro libovolně. Němčina je přísnější: v oznamovací větě stojí časované sloveso – to, které se mění podle osoby (ich trinke, du trinkst, er trinkt) – vždy na 2. místě. Říká se tomu pravidlo V2.',
      '„2. místo“ neznamená druhé slovo, ale druhý větný člen. „Die Frau“ jsou dvě slova, ale jeden člen (kdo?) – proto jsou v aplikaci na jedné kartičce.',
      'V této kapitole začíná věta vždy podmětem (kdo nebo co něco dělá). Hned za ním přijde sloveso a za slovesem zbytek věty: předmět, přídavné jméno, místo.',
      'Pozor na podmět: v češtině ho často vynecháme („Piju kávu“), v němčině ale musí být vždy („Ich trinke Kaffee“). Proto v zadání uvidíš doplněk v závorce, třeba „(já)“ nebo „(my)“.'
    ],
    example: {
      cz: 'Žena kupuje čerstvý chléb.',
      chunks: [
        { text: 'Die Frau', pos: 'noun', slot: '1. Podmět' },
        { text: 'kauft', pos: 'verb', slot: '2. Sloveso' },
        { text: 'frisches', pos: 'adj_prep', slot: '3. Jaký?' },
        { text: 'Brot', pos: 'noun', slot: '4. Co?' }
      ]
    },
    tips: [
      'Nejdřív najdi červenou kartičku – sloveso. Musí být druhá.',
      'Podstatná jména se v němčině píšou vždy s velkým písmenem. Pomůže ti to poznat, co je jméno.',
      'Rod se často liší od češtiny (die Stadt = to město je v němčině ženského rodu). Proto si všímej poznámek ke členům.'
    ]
  },
  A2: {
    title: 'Inverze: když věta nezačíná podmětem',
    paragraphs: [
      'Pravidlo V2 platí dál – časované sloveso je pořád na 2. místě. Novinka je to, co stojí na 1. místě: místo podmětu tam dáš čas (Heute, Am Freitag) nebo místo (Am Bahnhof, In Berlin).',
      'Sloveso nesmí ze 2. místa odejít, a tak se podmět musí posunout až ZA sloveso. Tomuto prohození se říká inverze.',
      'Česky řekneš „Dnes jedeme vlakem“. Německy to není „Heute wir fahren…“, ale „Heute fahren wir…“. Právě „Heute wir fahren“ je jedna z nejčastějších chyb začátečníků.',
      'Na 1. místě může být i víc slov, pokud tvoří jeden celek a odpovídají na jednu otázku (kdy? kde?): „In zehn Minuten“, „Heute Morgen“, „Auf dem Platz“.',
      'V 6. úrovni přibude perfektum (minulý čas) – i tam platí inverze, jen se na konec věty přidá příčestí.'
    ],
    example: {
      cz: 'Dnes jedeme (my) rychlým vlakem.',
      chunks: [
        { text: 'Heute', pos: 'adj_prep', slot: '1. Kdy?' },
        { text: 'fahren', pos: 'verb', slot: '2. Sloveso' },
        { text: 'wir', pos: 'noun', slot: '3. Podmět' },
        { text: 'mit dem schnellen Zug', pos: 'noun', slot: '4. Zbytek' }
      ]
    },
    tips: [
      'Postup: žlutá kartička (čas nebo místo) na začátek, hned za ni červené sloveso, potom modrý podmět.',
      'Kontrola: přečti první dvě kartičky – druhá musí být sloveso.',
      'Věta „Wir fahren heute mit dem Zug“ je také správně, ale tady trénujeme variantu s inverzí – čas nebo místo dej na začátek.'
    ]
  },
  B1: {
    title: 'Větný rámec: způsobové sloveso + infinitiv na konci',
    paragraphs: [
      'Způsobová (modální) slovesa říkají, jestli něco musíš, můžeš, chceš, smíš nebo bys měl: müssen, können, wollen, dürfen, sollen, möchten.',
      'Ve větě jsou pak dvě slovesa. Časované způsobové sloveso stojí jako vždy na 2. místě. Druhé sloveso je v infinitivu (v základním tvaru: kaufen, lernen, helfen) a odchází úplně na konec věty.',
      'Vznikne tak „rámec“ neboli „závorka“: mezi „muss … kaufen“ se vejde všechno ostatní – čas, předmět, místo. „Ich muss heute eine Fahrkarte kaufen.“',
      'Čeština dává infinitiv hned za způsobové sloveso („musím koupit jízdenku“). V němčině ho musíš „donést“ až na konec – to je na této kapitole to hlavní.',
      'V úrovních 6–10 přibydou další stavby, které fungují podobně „se slovesem na konci“: vedlejší věty s weil a dass, perfektum, 3. pád a množné číslo. Co přesně se v nich mění, se dozvíš v úvodu každé z nich.'
    ],
    example: {
      cz: 'Dnes si musím (já) koupit jízdenku.',
      chunks: [
        { text: 'Ich', pos: 'noun', slot: '1. Podmět' },
        { text: 'muss', pos: 'verb', slot: '2. Způsobové sloveso' },
        { text: 'heute eine Fahrkarte', pos: 'noun', slot: '3. Střed věty' },
        { text: 'kaufen', pos: 'verb', slot: '4. Infinitiv' }
      ]
    },
    tips: [
      'V bance budou dvě červené kartičky: tvar jako muss / kann / will patří na 2. místo, infinitiv (obvykle končí na -en) na konec.',
      'Některá slovesa mají předponu, která v infinitivu drží pohromadě: vorbereiten, hochladen, kennenlernen.',
      'Způsobové sloveso se časuje nepravidelně: ich muss, du musst, er muss – v 1. a 3. osobě je tvar stejný.'
    ]
  },
  B2: {
    title: 'Inverze + větný rámec dohromady',
    paragraphs: [
      'Tady se potkává všechno, co už znáš. Věta začíná příslovcem nebo příslovečným určením: Morgen, Trotzdem, Deshalb, Im Labor, Wegen seiner Größe.',
      'Na 2. místě je časované sloveso (většinou způsobové) – to je inverze z A2. Podmět proto jde až za něj.',
      'Potom následuje předmět a další doplnění a úplně na konci infinitiv – to je větný rámec z B1.',
      'Spojovací příslovce jako trotzdem (přesto), deshalb (proto) nebo außerdem (kromě toho) zabírají 1. místo samy, takže sloveso jde hned za ně. Spojky und, aber nebo denn naopak žádné místo nezabírají.',
      'V úrovních 6–10 přibydou trpný rod, podmiňovací způsob, vztažné věty, um … zu a obwohl. Princip „časované sloveso druhé, zbytek slovesa na konci“ tě provede všemi.'
    ],
    example: {
      cz: 'Zítra můžeme (my) podepsat novou smlouvu.',
      chunks: [
        { text: 'Morgen', pos: 'adj_prep', slot: '1. Kdy?' },
        { text: 'können', pos: 'verb', slot: '2. Sloveso' },
        { text: 'wir', pos: 'noun', slot: '3. Podmět' },
        { text: 'den neuen Vertrag', pos: 'noun', slot: '4. Předmět' },
        { text: 'unterschreiben', pos: 'verb', slot: '5. Infinitiv' }
      ]
    },
    tips: [
      'Postup: 1. žlutá na začátek, 2. červené časované sloveso, 3. modrý podmět, 4. zbytek, 5. infinitiv na konec.',
      'Kontroluj dvě místa: sloveso na 2. pozici a infinitiv na posledním místě.',
      'Věty jsou delší a odbornější – nejdřív si celý český překlad přečti a teprve pak skládej.'
    ]
  },
  C1: {
    title: 'Slovesný konec s více tvary',
    paragraphs: [
      'Úroveň C1 nepřináší nové pravidlo slovosledu – jen ho dotahuje. Časované sloveso je pořád na 2. místě, ale na konci věty se sejde víc slovesných tvarů najednou.',
      'Minulý podmiňovací způsob: hätte / wäre na 2. místě a příčestí na konci (Ich hätte das Angebot angenommen). Se způsobovým slovesem jsou na konci dva infinitivy: Ich hätte früher anfangen sollen.',
      'Trpný rod se způsobovým slovesem: Der Antrag muss bis Freitag eingereicht werden. Na konci je příčestí a infinitiv werden.',
      'je … desto (čím … tím) spojuje dvě věty: v části s je jde sloveso na konec, za desto + 2. stupeň stojí hned sloveso. Úřední styl začíná předložkou s 2. pádem (Aufgrund der Nachfrage …) a domněnky se tvoří slovesy dürfte, müsste, könnte.'
    ],
    example: {
      cz: 'Měl(a) jsem začít dřív.',
      chunks: [
        { text: 'Ich', pos: 'noun', slot: '1. Podmět' },
        { text: 'hätte', pos: 'verb', slot: '2. hätte' },
        { text: 'früher', pos: 'adj_prep', slot: '3. Střed' },
        { text: 'anfangen sollen', pos: 'verb', slot: '4. Konec' }
      ]
    },
    tips: [
      'Na konci věty čti od konce: poslední bývá infinitiv (sollen, werden, haben), před ním příčestí nebo druhý infinitiv.',
      'Chytáky v bance jsou často jiný čas (habe místo hätte, wird místo muss) – hlídej, jestli věta mluví o minulosti, nebo o tom, co by bylo.',
      'Slovíčka C1 jsou abstraktnější: v Trezoru u nich najdeš příkladovou větu i tvary.'
    ]
  }
};

const STORY_INTRO_NOTE: Record<string, string> = {
  p1: 'Příběhová úroveň: věty na sebe navazují a vyprávějí pohádku Červená Karkulka (volně podle bratří Grimmů). Gramatika zůstává A1 – podmět, sloveso na 2. místě, zbytek.',
  p2: 'Příběhová úroveň: věty vyprávějí pohádku Brémští muzikanti (volně podle bratří Grimmů). Každá věta drží inverzi z A2 – začíná časem nebo místem, sloveso je druhé a podmět až za ním.',
  p3: 'Příběhová úroveň: věty vyprávějí příběh Kannitverstan (volně podle J. P. Hebela). Každá věta používá větný rámec z B1 – způsobové sloveso na 2. místě a infinitiv na konci.',
  p4: 'Příběhová úroveň: věty vyprávějí pohádku Malý Muck (volně podle Wilhelma Hauffa). Každá věta spojuje inverzi a rámec z B2 – určení na začátku, sloveso druhé, podmět, předmět a infinitiv na konci.'
};

const LEVEL_INTROS: Record<string, string[]> = {
  'c1-1': ['Začíná kapitola C1: minulý podmiňovací způsob. Mluvíš o tom, co by se bylo stalo: hätte / wäre na 2. místě a příčestí na konci.', 'Se způsobovým slovesem jsou na konci dva infinitivy: Ich hätte früher anfangen sollen (ne „gesollt“).'],
  'c1-2': ['Trpný rod se způsobovým slovesem: Der Antrag muss eingereicht werden. Způsobové sloveso je druhé, na konci příčestí a werden.'],
  'c1-3': ['je … desto (čím … tím). V části s je jde sloveso na konec, za desto + 2. stupeň stojí sloveso hned a podmět až za ním.'],
  'c1-4': ['Úřední a odborný styl. Věta začíná předložkou s 2. pádem (aufgrund, anhand, infolge, ungeachtet, seitens, zwecks, mangels) a pokračuje trpným rodem v minulosti: wurde / wurden … příčestí.'],
  'c1-5': ['Domněnky: dürfte (nejspíš), müsste (mělo by), könnte (možná), muss (určitě) + příčestí + haben / sein na konci. S „wird wohl“ odhaduješ přítomnost: Er wird wohl schon schlafen.', 'Za touto úrovní pokračují nekonečné úrovně C1 s generovanými větami.'],
  l1: ['První kroky: krátké věty podmět – sloveso – zbytek. Témata jídlo, pití a kavárna.', 'Všimni si koncovky slovesa: mění se podle osoby (ich trinke, du trinkst, er/sie trinkt, wir trinken).'],
  l2: ['Rodina a bydlení. Přibývají přivlastňovací zájmena (mein, dein, sein, unser) a určení místa (in einer großen Stadt).', 'Přivlastňovací zájmeno se chová jako člen a tvoří s podstatným jménem jeden celek: „Mein Bruder“ je pořád jen 1. místo.'],
  l3: ['Nákupy, čísla a ceny.', 'Přídavné jméno před podstatným jménem dostává koncovku podle rodu a pádu: frisches Obst, warmen Kaffee, eine neue Jacke.'],
  l4: ['Práce, škola a studium. Ve větách je víc předmětů ve 4. pádě (koho? co?).', 'Ve 4. pádě se člen mění jen u mužského rodu: der → den, ein → einen (Ich habe einen Termin). Ženský a střední rod zůstávají stejné.'],
  l5: ['Volný čas, koníčky a počasí. Příslovce jako sehr gut, gern nebo oft stojí za slovesem.', 'Je to poslední klasická úroveň A1 – za ní tě čeká první příběh.'],
  l6: ['Začíná kapitola A2 a s ní inverze. Na začátku věty stojí slova jako Heute, Morgens nebo Am Abend – sloveso jde hned za ně, podmět až potom.'],
  l7: ['Cestování a nádraží. Na 1. místě teď bývá i místo (Am Bahnhof) nebo delší časový údaj (In zehn Minuten) – pořád je to jen jeden člen.'],
  l8: ['Město a kultura. Předložky místa se 3. pádem: in der Stadt, auf dem Platz, im Museum (in + dem = im).'],
  l9: ['Zdraví, lékař a lékárna. Spojení času a místa: Heute Morgen, In der Praxis. Věty jsou o něco delší, princip zůstává stejný.'],
  l10: ['Telefon, schůzky a pozvánky. Dny a části dne s předložkou am: am Freitag, am Nachmittag (an + dem = am).', 'Za ní je úroveň s perfektem (minulý čas) a potom příběh Brémských muzikantů.'],
  l11: ['Začíná kapitola B1: způsobová slovesa müssen, können, wollen, dürfen, sollen a möchten. Časované sloveso je druhé, infinitiv jde na konec.'],
  l12: ['Práce, kariéra a pohovor. Přibývají slovesa s předponou (vorbereiten, anfangen) – v infinitivu na konci věty zůstávají pohromadě.'],
  l13: ['Bydlení, stěhování a služby. Střed rámce se plní: předmět i příslovce (die Miete pünktlich) stojí mezi způsobovým slovesem a infinitivem.'],
  l14: ['Média, internet a technologie. Moderní slovní zásoba (das Passwort, hochladen) ve stejném rámci.'],
  l15: ['Plány, přání a vzdělávání. Vyjadřuješ, co chceš a můžeš udělat v budoucnu (im Herbst die Sprachprüfung bestehen).', 'Za ní následuje pět úrovní s novými stavbami (weil, dass, perfektum, 3. pád, množné číslo) a potom příběh Kannitverstan.'],
  l16: ['Začíná kapitola B2: inverze a rámec v jedné větě. Na začátku čas nebo okolnost (Morgen, Nächste Woche, Bei der Verhandlung), pak sloveso, podmět, předmět a infinitiv. Téma: obchodní jednání.'],
  l17: ['Argumentace. Na 1. místě stojí spojovací příslovce trotzdem (přesto) a deshalb (proto) – sloveso jde hned za ně.'],
  l18: ['Věda a výzkum. Delší úvodní určení (Im Labor, Laut der Studie, Beim Experiment) a odborná slova – pořád je to jen jedno 1. místo.'],
  l19: ['Společnost, právo a ekonomika. Úvodní určení typu Laut Gesetz, Wegen der Inflation nebo Ohne Zustimmung.'],
  l20: ['Závěrečná výzva B2: dlouhé věty s úvodními určeními jako Trotz aller Hindernisse, Während des Aufenthalts nebo Durch tägliches Training.', 'Za ní následuje pět úrovní s novými stavbami (trpný rod, podmiňovací způsob, vztažné věty, um … zu, obwohl) a potom pohádka Malý Muck.'],
  'a2x-1': [
    'Novinka: perfektum – minulý čas, který Němci v mluvené řeči používají nejčastěji („Včera jsem jedl pizzu.“).',
    'Skládá se ze dvou částí: pomocné sloveso haben nebo sein a příčestí minulé (gegessen, gefahren, gespielt). Pomocné sloveso stojí na 2. místě, příčestí jde až na úplný konec věty.',
    'Věty začínají časem (Gestern, Am Wochenende), takže zároveň platí inverze z A2: haben/sein, pak podmět, pak zbytek a nakonec příčestí.',
    'S sein se pojí slovesa pohybu a změny (fahren, gehen, kommen) a také sein samo (ich bin gewesen). Většina ostatních má haben.',
    'Pravidelná slovesa mají příčestí ge- … -t (gekauft, gespielt), nepravidelná ge- … -en (gegessen, getrunken). Chytáky jsou vymyšlené tvary jako geesst nebo gegeht.'
  ],
  'b2x-1': [
    'Novinka: trpný rod (Passiv). Používá se, když je důležité, CO se děje, ne KDO to dělá: „Der Müll wird getrennt.“ = Odpad se třídí.',
    'Tvoří se pomocí werden (ich werde, er wird, sie werden) a příčestí minulého. werden stojí na 2. místě, příčestí na konci – stejný rámec jako u způsobových sloves.',
    'Česky to často překládáme zvratně (se opravuje, se mluví) nebo opisem (bude zveřejněn).',
    'Pozor na číslo: jedna věc → wird, víc věcí → werden (Autos werden produziert).'
  ],
  'b2x-2': [
    'Novinka: podmiňovací způsob (Konjunktiv II) – kdyby, bych, mohl bych, měl bys.',
    'Nejčastější je würde + infinitiv na konci („Ich würde … kaufen“ = koupil bych). U některých sloves se používá vlastní tvar: könnte (mohl bych), sollte (měl bych), hätte (měl bych / kdybych měl), wäre (byl bych).',
    'Slovosled se nemění: tvar Konjunktivu stojí na 2. místě, infinitiv nebo příčestí na konci, podmět hned za slovesem, protože věta začíná úvodním určením.',
    'Chytáky jsou tvary oznamovacího způsobu (werde, kann, soll) – ty by znamenaly „koupím, můžu“, ne „koupil bych, mohl bych“.'
  ],
  'b2x-3': [
    'Novinka: vztažné věty (Relativsätze) – který, která, které.',
    'Vztažné zájmeno vypadá skoro jako člen (der, die, das, den, dem, denen…). Rod a číslo bere od podstatného jména, ke kterému se vztahuje; pád podle toho, jakou roli hraje ve vztažné větě.',
    'Příklady: „der Mann, der nebenan wohnt“ (1. pád – kdo bydlí), „den Schlüssel, den ich verloren habe“ (4. pád – co jsem ztratil), „die Kollegin, der ich geholfen habe“ (3. pád – komu jsem pomohl).',
    'Vztažná věta je vedlejší věta, takže časované sloveso jde na konec. Před ní je vždy čárka.'
  ],
  'b2x-4': [
    'Novinka: um … zu – vyjádření účelu (abych, abys, aby).',
    'Za um nestojí podmět – platí ten z hlavní věty. Na konci je zu + infinitiv: „…, um Geld zu sparen.“',
    'U odlučitelných sloves se zu vkládá dovnitř: hereinlassen → hereinzulassen, anrufen → anzurufen.',
    'Když mají obě věty jiný podmět, používá se damit („…, damit du es verstehst“). V těchto úrovních je podmět vždy stejný, proto um … zu.'
  ],
  'b2x-5': [
    'Novinka: obwohl (přestože, ačkoli) – vedlejší věta s protikladem. Časované sloveso jde na konec, stejně jako u weil a dass.',
    'Neplést s trotzdem (přesto): trotzdem je příslovce, které zabírá 1. místo v hlavní větě, a sloveso jde hned za něj: „Es regnet. Trotzdem geht er spazieren.“',
    'V těchto větách je vždy nejdřív hlavní věta, pak čárka a věta s obwohl.'
  ],
  'b1x-1': [
    'Novinka: vedlejší věta se spojkou weil (protože). Ve vedlejší větě neplatí pravidlo 2. místa – časované sloveso jde až na úplný konec: „…, weil ich krank bin.“',
    'Hlavní věta před čárkou zůstává normální (sloveso na 2. místě). Spojka weil sama žádné místo ve vedlejší větě nezabírá, hned za ní stojí podmět.',
    'Když je ve vedlejší větě způsobové sloveso, stojí na konci až za infinitivem: „…, weil ich arbeiten muss.“',
    'Pozor na chyták dass – znamená „že“, ne „protože“.'
  ],
  'b1x-2': [
    'Novinka: vedlejší věta se spojkou dass (že). Funguje stejně jako weil – časované sloveso jde na konec: „Ich denke, dass der Film gut ist.“',
    'Typické úvody: ich denke / glaube / hoffe / weiß, dass… a es ist wichtig, dass…',
    'Před dass se v němčině vždy píše čárka – v aplikaci je proto čárka přilepená ke slovu před ní.'
  ],
  'b1x-3': [
    'Novinka: perfektum – minulý čas, který se v mluvené němčině používá nejčastěji.',
    'Skládá se ze dvou částí: pomocné sloveso haben nebo sein (na 2. místě) a příčestí minulé (gekauft, gelesen, gefahren) na konci věty. Je to stejný rámec jako u způsobových sloves.',
    'Se sein se pojí hlavně slovesa pohybu a změny stavu (fahren, kommen, aufstehen) a také bleiben. Ostatní mají haben.',
    'Chytáky jsou vymyšlené špatné tvary příčestí (gelest, getrefft) – nepravidelná slovesa mají příčestí na -en (gelesen, getroffen).'
  ],
  'b1x-4': [
    'Novinka: 3. pád (dativ) – odpovídá na otázku komu? Typická slovesa: geben, zeigen, schreiben, bringen, erklären, erzählen.',
    'Členy ve 3. pádě: der → dem, die → der, das → dem, množné číslo die → den (a podstatné jméno dostane -n: den Kindern).',
    'Pořadí: když jsou ve větě dvě podstatná jména, jde nejdřív osoba ve 3. pádě (komu) a potom věc ve 4. pádě (co): „Ich gebe dem Kind einen Apfel.“',
    'Chytákem je obvykle stejná osoba ve špatném pádě (das Kind místo dem Kind).'
  ],
  'b1x-5': [
    'Novinka: množné číslo podstatných jmen. V němčině na něj neexistuje jedno pravidlo, plurál se musí učit spolu se slovem.',
    'Nejčastější typy: -e (der Hund → die Hunde), -er s přehláskou (das Haus → die Häuser), -n / -en (die Frau → die Frauen), -nen u ženských tvarů (die Lehrerin → die Lehrerinnen), -s u cizích slov (das Auto → die Autos) a beze změny (das Fenster → die Fenster).',
    'Člen v 1. pádě množného čísla je vždy die, bez ohledu na rod.',
    'Podmět v množném čísle potřebuje i sloveso v množném čísle: die Kinder müssen, ne muss. Chytáky jsou vymyšlené špatné plurály (Kinds, Hause).'
  ],
  'p1-1': ['Karkulka dostane od maminky košík s koláčem pro nemocnou babičku, která bydlí v lese. Maminka ji varuje.'],
  'p1-2': ['Minule: Karkulka vyrazila do lesa. Teď potká vlka – ten se jí vyptává a naláká ji trhat květiny.'],
  'p1-3': ['Minule: vlk Karkulku zdržel a běží napřed. Teď dorazí k babiččině domu dřív než ona.'],
  'p1-4': ['Minule: vlk spolkl babičku a ulehl do její postele. Teď přichází slavný rozhovor o velkých očích, rukou a ústech.'],
  'p1-5': ['Minule: vlk spolkl i Karkulku a usnul. Teď ho uslyší myslivec – a všechno dobře dopadne.'],
  'p2-1': ['Starý osel celý život nosil pytle do mlýna, teď je unavený a sedlák má zlý plán. Osel v noci uteče a chce se stát muzikantem v Brémách.'],
  'p2-2': ['Minule: osel vyrazil do Brém. Teď potká hladového psa a smutnou kočku a vezme je s sebou.'],
  'p2-3': ['Minule: osel, pes a kočka jdou spolu. Teď najdou kohouta, kterého chce kuchařka uvařit do polévky.'],
  'p2-4': ['Minule: zvířat jsou čtyři. Teď je v lese zastihne noc a v dálce uvidí světlo – dům plný loupežníků.'],
  'p2-5': ['Minule: zvířata mají hlad a vymyslí plán. Teď spustí svůj „koncert“ a loupežníky vyženou.'],
  'p3-1': ['Mladý řemeslník z Německa se vydá do Amsterdamu, aby poznal svět – jenže neumí holandsky.'],
  'p3-2': ['Minule: řemeslník přišel do Amsterdamu. Teď uvidí nádherný dům a zeptá se, komu patří. Odpověď „Kannitverstan“ (holandsky „nerozumím“) si vyloží jako jméno.'],
  'p3-3': ['Minule: „pan Kannitverstan“ vlastní krásný dům. Teď řemeslník v přístavu obdivuje velkou loď – a dostane stejnou odpověď.'],
  'p3-4': ['Minule: řemeslník si myslí, že Kannitverstan je strašně bohatý. Teď potká pohřeb a zeptá se, kdo zemřel.'],
  'p3-5': ['Minule: řemeslník si myslí, že bohatý Kannitverstan zemřel. Teď přichází ponaučení příběhu.'],
  'p4-1': ['Malý Muck je kvůli své výšce terčem posměchu. Po otcově smrti odchází do světa a začne sloužit u staré paní.'],
  'p4-2': ['Minule: Muck vstoupil do zakázaného pokoje. Teď v něm najde kouzelné pantofle a hůlku a stane se královským běžcem.'],
  'p4-3': ['Minule: Muck vyhrál závod. Teď mu sluhové závidí a pomluví ho u krále.'],
  'p4-4': ['Minule: Muck přišel o pantofle i hůlku. Teď v lese najde kouzelné fíky a vymyslí, jak se králi pomstít.'],
  'p4-5': ['Minule: král má oslí uši. Teď si Muck vezme zpět, co je jeho, a vrátí se domů.']
};
