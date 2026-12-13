// ============================================================================
// NAMLUVENÉ ZVUKY DĚTSKÉHO REŽIMU (Speko): anglická slovíčka hlasem Lily (audio/deti/en/<slovo>.m4a)
// a české pokyny hlasem Nina (audio/deti/cs/<klíč>.m4a). Slovo bez nahrávky přečte hlas prohlížeče.
// ============================================================================
const kidAudioSlug = (w: string) => w.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const KID_AUDIO_WORDS = new Set(KIDS_COURSES.en.topics.flatMap((t) => t.words.map((w) => w.word)));
KID_OPP_TOPIC.words.forEach((w) => KID_AUDIO_WORDS.add(w.word)); // Protiklady nejsou v KIDS_COURSES
/** Český pokyn k druhu úlohy */
const KID_PROMPT: Record<string, string> = { pic2word: 'cs:co-je-to', word2pic: 'cs:klepni', match: 'cs:spoj', opp: 'cs:opak' };
const KID_PROMPT_GAP = 60 * 60 * 1000;
const kidPromptHeard: Record<string, number> = {}; // jen v otevřené aplikaci, nic se neukládá
/** Pokyn zazní, jen když ho dítě za poslední hodinu neslyšelo; vrací [] nebo [pokyn] */
function kidPromptOnce(key: string): string[] {
  const now = Date.now();
  if (now - (kidPromptHeard[key] || 0) < KID_PROMPT_GAP) return [];
  kidPromptHeard[key] = now;
  return [key];
}

let kidAudioEl: HTMLAudioElement | null = null;
/** Přehraje zvuky po sobě a přeruší předchozí. Položka: „cs:klíč“, cesta k .m4a, nebo anglické slovo. */
function kidPlay(items: string[], speech = 'en-GB') {
  if (kidAudioEl) kidAudioEl.pause();
  kidAudioEl = null;
  try {
    window.speechSynthesis.cancel();
  } catch {
    /* bez syntézy */
  }
  const run = (i: number) => {
    const it = items[i];
    if (!it) return;
    const cs = it.startsWith('cs:');
    const src = cs ? `audio/deti/cs/${it.slice(3)}.m4a` : it.endsWith('.m4a') ? it : speech === 'en-GB' && KID_AUDIO_WORDS.has(it) ? `audio/deti/en/${kidAudioSlug(it)}.m4a` : '';
    // shortcut: po slově čteném prohlížečem se další položky už nepřehrají (u dětí je slovo vždy poslední)
    if (!src) return speakGerman(it, false, speech);
    const a = new Audio(src);
    kidAudioEl = a;
    a.onended = () => {
      if (kidAudioEl === a) run(i + 1);
    };
    a.play().catch(() => {
      if (kidAudioEl !== a) return;
      if (cs || it.endsWith('.m4a')) run(i + 1);
      else speakGerman(it, false, speech);
    });
  };
  run(0);
}
