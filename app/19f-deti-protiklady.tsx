// Dětská hra Protiklady („Najdi opak“): obrázek + slovo, dítě klepne na obrázek opaku. Postup jako téma (kids.topics.protiklady).
// Dvojice: [obrázek, slovo, česky] ×2; skupina = dvojice, které si jsou podobné (den/noc a světlo/tma) a nesmí být chyták jedna pro druhou.
const KID_OPPOSITES: { a: KidWord; b: KidWord; group?: string }[] = ([
  ['big', 'big', 'velký', 'small', 'small', 'malý'],
  ['long', 'long', 'dlouhý', 'short', 'short', 'krátký'],
  ['fast', 'fast', 'rychlý', 'slow', 'slow', 'pomalý'],
  ['light', 'light', 'světlo', 'dark', 'dark', 'tma', 'svetlo'],
  ['full', 'full', 'plný', 'empty', 'empty', 'prázdný'],
  ['sun', 'day', 'den', 'moon', 'night', 'noc', 'svetlo'],
  ['hot', 'hot', 'horko', 'cold', 'cold', 'zima'],
  ['happy', 'happy', 'veselý', 'sad', 'sad', 'smutný']
] as string[][]).map(([p1, w1, c1, p2, w2, c2, group]) => ({ a: { pic: p1, word: w1, cz: c1 }, b: { pic: p2, word: w2, cz: c2 }, group }));

const KID_OPP_TOPIC: KidTopic = {
  id: 'protiklady',
  title: 'Protiklady',
  pic: 'big',
  words: KID_OPPOSITES.flatMap((o) => [o.a, o.b])
};

/** Lekce „Zopakuj si“ (chybovníček): netvoří postup tématu ani nálepku */
const KID_REVIEW_TOPIC: KidTopic = { id: 'opakovani', title: 'Zopakuj si', pic: 'star', words: [] };

/** Co může učitel dětské třídě zadat (témata + hra); shoduje se se SRMA_KIDS_TOPICS v api/classes.php */
const KID_ASSIGNABLE_TOPICS: KidTopic[] = [...KIDS_COURSES.en.topics, KID_OPP_TOPIC];

/** Kolo Protikladů: 6 otázek, každé kolo začíná u jiné dvojice; ukáže se jedna strana, správně je druhá + 3 chytáky z jiných dvojic */
function buildKidOpposites(lessonIndex: number, rng: () => number): KidTask[] {
  const n = KID_OPPOSITES.length;
  return Array.from({ length: KID_TASKS_PER_LESSON }, (_, i) => {
    const pair = KID_OPPOSITES[(lessonIndex * 3 + i) % n];
    const flip = rng() < 0.5;
    const cue = flip ? pair.b : pair.a;
    const target = flip ? pair.a : pair.b;
    const pool = KID_OPPOSITES.filter((o) => o !== pair && !(pair.group && o.group === pair.group)).flatMap((o) => [o.a, o.b]);
    const words = shuffleWith([target, ...shuffleWith(pool, rng).slice(0, 3)], rng);
    return { kind: 'opp' as const, cue, words, answer: words.indexOf(target), key: `${KID_OPP_TOPIC.id}|${target.word}` };
  });
}
