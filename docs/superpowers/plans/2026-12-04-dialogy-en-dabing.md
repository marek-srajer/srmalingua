# Dialogy EN: dabing + 6 scén – plán

> Provádí Claude sám (Marek: „připrav scénář atd. a pak to dej na testovací web“).

**Cíl:** anglické Dialogy ze života mají 10 scén a hrají nahrávky ze Speka. **Spec:** `docs/superpowers/specs/2026-12-04-rozhovory-design.md`

## Globální omezení
- Jen `en`; de/es se chovají jako dnes. Skládání z kartiček beze změny, +10 XP za scénu.
- Nahrávky `public/audio/dialogy/en/<scéna>-<řádek>.m4a`, řádek = index v `lines` (0–5). Partner = Archie (cartesia `ef191366-…`), žák = Lily (`62ae83ad-…`), speed 0.9, m4a AAC 48 kb/s (afconvert).
- Kartička navíc (`x`) nesmí dát platnou větu; poslední řádek scény je žák.
- Novinky ne. Nasazení jen na test.srma.cz.

## Review Focus
1. Nahrávka chybí / play() selže → hlas prohlížeče a dialog jde dál (nesmí zamrznout).
2. Zavření scény během nahrávky → zvuk utichne, krok se už neposune.
3. de/es → žádný požadavek na `audio/dialogy`.
4. Partner čeká na dohrání nahrávky, nepřekrývá se.
5. Každý řádek všech 10 en scén má soubor.

### Task 1: Scénář + přehrávání + test
- Modify `app/19n-dialogy.tsx`: 6 scén do `DIALOGS.en` (kavarna, hotel, cesta, letiste, seznameni, telefon); nová `dialogSay(sceneId, i, text, onEnd?)`; DialogPlayer ji používá pro partnera (krok po `onEnd`) i správnou repliku; při odchodu ze scény zastaví zvuk.
- Create `testy/tDialogsEn.js` (+ řádek `tDialogsEn||` v run-all.sh): 10 en scén; každý řádek má soubor v `testy/audio/dialogy/en/`; průchod scénou s podvrženým `Audio.play` hraje `audio/dialogy/en/restaurace-0.m4a` …; podvržené selhání play → zavolá se syntéza a dialog postoupí; zavření během nahrávky → pause.
- Ověření: test nejdřív selže (bez nahrávek/kódu), pak projde; tDialogs (de) dál projde.

### Task 2: Nahrávky
- 60 volání Speko audio.synthesize → wav → afconvert do `public/audio/dialogy/en/`.
- Ověření: 60 souborů, tDialogsEn projde.

### Task 3: Sada + test web
- `bash testy/run-all.sh "$PWD"` vše rc=0 pe=0, typecheck 5/5/5; commit; `echo ano | bash tools/test-web.sh nahraj`; ověřit na test.srma.cz, že se nahrávka stáhne (HTTP 200).
