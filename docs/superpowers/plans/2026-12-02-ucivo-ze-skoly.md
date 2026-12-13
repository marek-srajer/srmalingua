# Učivo ze školy – implementační plán

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Školní režim „🎒 Učivo ze školy“: žák vybere gramatické téma (angličtina v1), hraje 3 lekce skládání vět + test, sbírá hvězdičky; učitel může téma zadat třídě.

**Architecture:** Jazyk = jen data `SCHOOL_TOPICS` v `kurzy/<id>.tsx`; nový jazykově nezávislý `app/20-ucivo.tsx` z nich skládá `LessonNode` (převzaté cvičení z `LESSONS_DATA` + generátor kurzu omezený na vzorce) a vykresluje režim. Lekce běží ve stávajícím `LessonView`; postup v `users.data.ucivo`, server ho slučuje „nahoru“.

**Tech Stack:** React 18 UMD + TSX (build `build-production.py`), PHP 8 + MariaDB, testy puppeteer/node (`testy/run-all.sh`), SQLite stub (`testy/qt`).

**Spec:** `docs/superpowers/specs/2026-12-02-ucivo-ze-skoly-design.md`

## Global Constraints
- Kód režimu (`app/20-ucivo.tsx`, PHP) nesmí obsahovat nic anglického natvrdo; jazyk = `SCHOOL_TOPICS` v `kurzy/<id>.tsx`, prázdné pole = jazyk se v režimu nenabízí.
- Téma se zobrazí jen s ≥ 30 větami; `overeno: false` → jen na hostu `test.srma.cz` nebo pro roli Admin.
- Jen běžný účet + host (host: vysvětlení + 1. lekce, bez ukládání); role `Dítě` režim nemá.
- Hvězdičky = počet dokončených lekcí 0–3; test ≥ 8/10 = téma „Hotovo“; server slučuje maximum.
- Id lekcí `ucivo-<kurz>-<téma>-<1|2|3|test>`, opakování `ucivo-<kurz>-<téma>-znovu-<k>`; postup `data.ucivo.<kurz>.<téma> = {l: number[], t: 0|1}`; max 50 témat na kurz.
- Režim: `localStorage.srma_mode = 'ucivo'`, URL `?ucivo` / `?ucivo=<téma>`.
- Texty česky, uživateli tykat, „učitel“ (ne „paní učitelka“); Novinky NEpřidávat.
- Nové CSS třídy → `EXTRA_CSS` v `tools/retheme.py`; každý POST s `X-SRMA-Request: 1` (`srmaApi`).
- Nasazení jen `bash tools/test-web.sh nahraj`; ostrý web až po Markově „ok“ (mimo tento plán).

## Review Focus
1. Uživatel přepne do režimu, zavře prohlížeč a vrátí se → má být zase v režimu (localStorage), a „Celý kurz“ ho vrátí na cestu bez ztráty postupu. → Task 4 test.
2. Lekce tématu nesmí započítat do `completedLessons` cesty ani do „dokončeno X z Y“ (jinak se odemknou úrovně). → Task 4 test.
3. Starší zařízení pošle `ucivo` s méně hvězdičkami → server je nesmí ubrat; nesmysl (string, 200 témat) → oříznout. → Task 3 test.
4. Chyba ve větě z tématu se objeví v Chybovníku a jde ji tam zahrát (včetně generované věty). → Task 2 test.
5. Neověřené téma se na ostrém hostu běžnému uživateli neukáže ani přes `?ucivo=<id>`. → Task 2 test.

---

### Task 1: Datový kontrakt kurzu – `SCHOOL_TOPICS` a generátor podle vzorců

**Files:**
- Modify: `app/02-typy.tsx` (typ), `kurzy/en.tsx`, `kurzy/de.tsx`, `kurzy/es.tsx`
- Test: `testy/tUcivoData.js` (node, bez prohlížeče: načte `dist/app.js` + `dist/kurzy/en.js` ve `vm` jako `tools/lekce-json.cjs`), řádek `tUcivoData||` v `run-all.sh`

**Interfaces:**
- Produces:
  ```ts
  interface SchoolTopic { id: string; title: string; group: 'casy' | 'dalsi'; grade: string; // „6. tř.“
    explain: string; example: string; // tiles ve formátu 'I:n|played:v|…'
    levels: string[]; gen?: string[]; extra?: RawSentenceSpec[]; overeno: boolean }
  const SCHOOL_TOPICS: SchoolTopic[]   // v každém kurzu (de/es = [])
  function generateSentenceSpecs(cefr, seedKey, count = 10, seen = new Set(), only?: string[]): GenSpec[] // only = jen tyto vzorce
  ```

- [ ] **Step 1: Test** `tUcivoData.js`: `SCHOOL_TOPICS.length === 22` (en); id unikátní a `/^[a-z0-9-]{2,24}$/`; každé `levels[i]` existuje v `LESSONS_DATA`; každý `gen` vrátí `generateSentenceSpecs('A2','t',5,new Set(),gen).length === 5`; témata s `overeno:true` mají `levels*10 + (gen?∞:0) + extra.length ≥ 30`; de/es `SCHOOL_TOPICS` je pole. Hlásí `UCIVODATA ok` / throw.
- [ ] **Step 2:** `python3 build-production.py && node testy/tUcivoData.js` → FAIL (SCHOOL_TOPICS undefined).
- [ ] **Step 3:** Doplnit typ, parametr `only` do `generateSentenceSpecs` ve všech třech kurzech (`const patterns = only && only.length ? only : GEN_PATTERNS[cefr]`), `SCHOOL_TOPICS = []` v de/es, 22 témat v en přesně podle tabulky ve specu (id např. `be`, `have-got`, `there-is`, `can`, `present-simple`, `present-cont`, `past-simple`, `was-were`, `going-to`, `will`, `comparison`, `modals`, `present-perfect`, `past-cont`, `cond1`, `passive`, `used-to`, `relative`, `cond2`, `reported`, `past-perfect`, `cond3`); `levels` = `en1`… podle tabulky; `gen` podle sloupce „Generátor“; témata označená „dopsat“ mají `overeno:false`, `extra: []` (věty doplní Task 7).
- [ ] **Step 4:** `node testy/tUcivoData.js` → `UCIVODATA ok`; `bash testy/run-all.sh "$PWD"` typecheck pořád 5/5/5.
- [ ] **Step 5:** `git commit -m "Učivo: SCHOOL_TOPICS v kurzech, generátor podle vzorců"`

### Task 2: Jádro – sestavení lekcí tématu (jazykově nezávislé)

**Files:**
- Create: `app/20-ucivo.tsx` (jen logika v tomto tasku)
- Modify: `app/07-aplikace.tsx` (`allExercisesLookup` řeší i id `ucivo-…`)
- Test: rozšířit `testy/tUcivoData.js`

**Interfaces:**
- Consumes: `SCHOOL_TOPICS`, `generateSentenceSpecs(..., only)`, `LESSONS_DATA`, `buildExercisesForLevel`.
- Produces:
  ```ts
  function schoolTopicsFor(opts: { isAdmin: boolean; host: string }): SchoolTopic[] // filtr overeno + ≥30 vět
  function buildSchoolLesson(lessonId: string): LessonNode | null // ucivo-<ACTIVE_COURSE>-<téma>-<1|2|3|test|znovu-k>
  const SCHOOL_LESSON_RE = /^ucivo-([a-z]{2})-([a-z0-9-]+)-(1|2|3|test|znovu-\d+)$/
  ```
  Lekce 1–2 = převzatá cvičení z `levels` (původní id → Chybovník funguje), lekce 3 = 10 generovaných (pevné semínko `ucivo-<téma>-3`) nebo `extra`; test = 10 vět napříč (semínko `…-test`); `znovu-k` = nové generované. Generovaná cvičení mají id `<lessonId>-ex-<i>`.
- [ ] **Step 1: Test:** `buildSchoolLesson('ucivo-en-past-simple-1').exercises.length === 10`; dvakrát stejné id → stejné věty; `…-test` má 10 cvičení; neznámé téma → `null`; chybné id → `null`; `schoolTopicsFor({isAdmin:false,host:'www.srma.cz'})` neobsahuje žádné `overeno:false`, s `host:'test.srma.cz'` obsahuje; **jazykový test**: dočasně `SCHOOL_TOPICS` druhého kurzu se 2 tématy (`levels` z jeho `LESSONS_DATA`) → `buildSchoolLesson('ucivo-de-x-1')` funguje bez změny jádra.
- [ ] **Step 2:** Run → FAIL. **Step 3:** Implementace. **Step 4:** Run → ok; Chybovník: v `allExercisesLookup` pro id odpovídající `SCHOOL_LESSON_RE` (bez `-ex-N`) zavolat `buildSchoolLesson`.
- [ ] **Step 5:** commit.

### Task 3: Server – slučování `data.ucivo`

**Files:** Modify `public/api/progress.php`; Test `testy/tUcivoProgress.js` (SQLite stub jako `tProgressStale.js`, zařadit do SERIAL v `run-all.sh`).
- **Produces:** po uložení `data.ucivo[kurz][téma] = {l: setříděné unikátní z {1,2,3}, t: max}`; nejvýš 50 témat/kurz, klíče `/^[a-z0-9-]{1,24}$/`, kurz `/^[a-z]{2}$/`; neplatné hodnoty zahodit.
- [ ] **Step 1: Test:** uloženo `{en:{past-simple:{l:[1,2],t:1}}}`, přijde `{en:{past-simple:{l:[1],t:0},will:{l:[1],t:0}}}` → výsledek `past-simple {l:[1,2],t:1}`, `will {l:[1],t:0}`; přijde `ucivo:"x"` → uložené beze změny; 60 témat → uloženo 50. **Step 2:** FAIL. **Step 3:** sloučení vedle větve pro `kids` (běžný účet). **Step 4:** ok. **Step 5:** commit.

### Task 4: UI režimu – přepínač, domov, téma, lišta, dokončení lekce

**Files:** Modify `app/20-ucivo.tsx` (komponenty `SchoolModeHome`, `SchoolTopicView`, `SchoolNav`, `SchoolModeSwitch`), `app/07-aplikace.tsx` (stav `schoolMode`, view `'ucivo'`, `handleFinishLesson` větev pro `SCHOOL_LESSON_RE`), `app/09-navigace-a-prihlaseni.tsx` (přepínač nad výběrem jazyka), `app/15-profil.tsx` (přepínač), `tools/retheme.py`; Test `testy/tUcivoHome.js`, `testy/tUcivoLesson.js` (`TOURDONE=1`).
- **Consumes:** Task 2. **Produces:** `data-ucivo-home`, `data-ucivo-topic="<id>"` (s `data-stars`, `data-done`), `data-ucivo-switch`, `data-ucivo-nav="temata|opakovani|trida|profil"`, `data-ucivo-lesson="1|2|3|test"`.
- Dokončení lekce tématu: přičíst XP jako dnes (denní limit), **nepřidávat** do `completedLessons`; zapsat `ucivo[kurz][téma].l`; test: počítat chyby (`onRecordMistake`), ≤ 2 → `t:1`. `znovu-k` hvězdičky nemění. Opakování = stávající Chybovník (`handleStartMistakePractice`). Lišta režimu nahrazuje hlavní lištu; Komunita/Trezor/Pevnost/cesta skryté.
- [ ] **Step 1: Testy:** tUcivoHome – přepínač zapne režim, `localStorage.srma_mode==='ucivo'`, po reloadu je režim pořád zapnutý, mřížka ≥ 12 dlaždic, texty „Celý kurz“ a „Učivo ze školy“, žádná „Cesta“/„Trezor“ v liště; `?ucivo=past-simple` otevře téma; přepnutí zpět ukáže cestu. tUcivoLesson – lekce 1 se dohraje, POST na progress.php obsahuje `ucivo.en['past-simple'].l` = `[1]`, `completedLessons` beze změny; dlaždice má `data-stars="1"`; test s 3 chybami → `t` zůstane 0.
- [ ] **Step 2:** FAIL. **Step 3:** implementace dle vizuálu `skolni-rezim-c.html`. **Step 4:** `bash testy/run-all.sh "$PWD"` vše rc=0. **Step 5:** commit.

### Task 5: Host a úvodní stránka

**Files:** Modify `app/09-navigace-a-prihlaseni.tsx` (karta „Procvič si učivo ze školy“), `app/20-ucivo.tsx`; Test `testy/tUcivoGuest.js`.
- Host: vidí mřížku a vysvětlení, hraje jen lekci 1; lekce 2/3/test → výzva k registraci; nic se neukládá; anonymní funnel `ucivo-…`.
- [ ] **Step 1: Test:** bez přihlášení karta existuje; klik → mřížka; lekce 1 jde; lekce 2 ukáže výzvu „Zaregistruj se“; žádný POST na progress.php. **Step 2–5** jako výše.

### Task 6: Zadání tématu třídě

**Files:** Modify `public/api/classes.php` (`assign`: povolit `ucivo-<téma>`; `taskDone` z `data.ucivo[kurz][téma].t` nebo `l` obsahuje 3), `app/04b-skolni-tridy.tsx` (učitel: výběr tématu u třídy se stejným kurzem; žák: 📌 v části Třída a v domově režimu, klik → režim + téma); Test `testy/tUcivoTask.js` (+ PHP část přes stub).
- [ ] **Step 1: Test:** učitel zadá `ucivo-past-simple` třídě `en` → 200; dětské třídě → 400 („Dětské třídě se zadává téma.“); žák vidí 📌 s názvem tématu; po `t:1` je `taskDone=true`. **Step 2–5** jako výše.

### Task 7: Nové věty pro 10 neověřených témat

**Files:** Modify `kurzy/en.tsx` (`extra` u témat `be`, `have-got`, `there-is`, `was-were`, `comparison`, `passive`, `relative`, `reported`, `past-perfect`, `cond3`); Create `docs/ucivo-nove-vety.md` (seznam po tématech: česky | anglicky | chytáky) pro Markovu kontrolu.
- Každé téma doplnit na ≥ 30 vět (počty ze specu: 20, u `passive` 10); formát řádků jako `enLevel` (`[cz, 'I:n|…', 'chytáky']`); chytáky = typické chyby žáků, nesmí být platná alternativa.
- [ ] **Step 1:** rozšířit tUcivoData: každé z 10 témat má ≥ 30 vět a všechna `extra` projdou `buildExercisesForLevel` bez chyby. **Step 2:** FAIL. **Step 3:** věty. **Step 4:** ok, `overeno` zůstává `false`. **Step 5:** commit.

### Task 8: Nahrání na test.srma.cz a ověření

- [ ] **Step 1:** `python3 build-production.py && bash testy/run-all.sh "$PWD"` → všechny řádky `rc=0 pe=0`, typecheck 5/5/5.
- [ ] **Step 2:** `git status` čistý; `echo ano | bash tools/test-web.sh nahraj` → „Hotovo, vše ověřeno.“
- [ ] **Step 3:** na testu (`--resolve` není potřeba, DNS funguje) přihlásit TestZak přes API, ověřit `?ucivo` vrací stránku a `auth.php?action=me` ok; ostrý web: `bash tools/nasadit.sh porovnej app.js` hlásí ROZDÍL (server má pořád starou verzi = na ostrý web se nic nenahrálo).
- [ ] **Step 4:** Markovi: odkaz, co zkusit, seznam `docs/ucivo-nove-vety.md`.

## Výsledek realizace (2. 12. 2026)

Hotovo na větvi `ucivo` (ea6e302..a4bec80), nahráno na test.srma.cz, ostrý web beze změny.

### Rozhodnutí (z ledgeru)
- Ruling: práce na větvi `ucivo` přímo v repu (ne worktree) — CLAUDE.md „větší změny ve vlastní větvi“; testy a nasazovací skripty počítají s kořenem repa a neverzovanými soubory (testy/qt, dist/api/config.php) — kdyby to vadilo: přesun do worktree, nic ztraceno.
- Ruling: skladba lekcí — pool = převzaté věty z `levels` + `extra` (v pořadí); L1 = pool[0..9]; L2 = pool[10..19], chybějící doplní generátor (pevné semínko); L3 = pool[20..29], chybějící doplní generátor; téma bez generátoru má ≥30 v poolu (kontroluje T1/T7) — spec „3 lekce po 10 větách“, plán jen zjednodušil; když špatně: jiné rozložení vět, žádná ztráta dat.
- Ruling: Marek 2. 12.: na test.srma.cz nahrávat bez ptaní → po každém hotovém tasku (review clean) nahrát větev na test (tools/test-web.sh nahraj), git musí být čistý
- Ruling: tUcivoData v bloku node/PHP testů (ne `||` řádek prohlížeče) — test nepotřebuje puppeteer; cena chyby žádná.
- Ruling: nahrávat na test až od Task 4 (do té doby nic viditelného) — cena: žádná.
- Ruling: SCHOOL_LESSON_RE líný kvantifikátor (oprava chyby v plánu, jinak znovu-k nefunguje) — cena žádná. Pozn. pro Task 4: buildSchoolLesson nehlídá viditelnost → ?ucivo=<id> musí jít přes schoolTopicsFor (Review Focus 5).
- Ruling: režim zobrazuje mřížku ve view 'cesta' místo nového view 'ucivo' — všechny návraty na cestu pak vedou do režimu bez úprav; cena: drobná nejasnost v kódu.
- Ruling: karta „Třída“ v Profilu se nestaví — duplikuje záložku Třída v liště; cena: drobná odchylka od vizuálu.
- Ruling: přepínač ve výběru jazyka jen podle aktivního kurzu (ostatní kurzy nejsou načtené) — v1 má témata jen AJ; vstup pro ostatní zajistí Task 5 (?ucivo / karta přepne na kurz s tématy). Cena: uživatel s NJ nevidí přepínač ve výběru jazyka.
- Ruling: ?ucivo u nepřihlášeného rovnou spustí režim hosta (odkaz do e-mailů školám) — cena: žádná. Pozn.: nové anonymní události funnel ucivo-guest/ucivo-done — stejná tabulka a povaha jako stávající funnel hostů, Zásady beze změny (ověřit ve finální kontrole).
- Ruling: příznak zůstává (jiný kurz není v prohlížeči načtený), ale synchronizaci vynutí test: tUcivoData ověří, že každý kurz se `school: true` má na ostrém hostu ≥1 viditelné téma a kurz s viditelnými tématy má příznak — cena: nic, jen test.
- Ruling: znovu se objevily kopie „app/* 2.tsx“ (19:04) — build-production.py je musí ignorovat (soubory s mezerou v názvu přeskočit s varováním), jinak tiše rozbijí app.js; přidáno do fix round Task 6. Cena: žádná.
- Ruling: jedna opravná vlna = I-1 + M-2 + M-4 (levné, zabraňují zmatku); M-1, M-3, M-5 a obsahové minory odloženy (obsah je overeno:false) — cena: editor lekcí AJ se do témat nepromítne, dokud se M-1 nespraví.

### Odloženo
- minor (deferred): Chybovník přestavuje téma pro každé id zvlášť (dedup base id); test live.length===12 natvrdo; generované věty se můžou zopakovat s převzatou (seed seen); neznámý gen vzorec → krátká lekce
- minor (deferred): klíč tématu jen z číslic by z kurzu udělal JSON pole (nedosažitelné u slugů); test nepokrývá >50 už uložených ani l jako ne-pole
- Task 4: minor (deferred): tourCandidate nepoužívá inSchool; ucivo z dat bez kontroly tvaru (server čistí); testy bez hranice 2 chyb, znovu-k bez hvězd, bez lesson_stats; řádky „Lekce 1/2/3“; tTour2 timeout pod zátěží
- Task 5: minor (deferred): ucivo-guest se počítá i u skrytého id; nové události nejsou v Admin/Provoz statistice
- Task 6: minor (deferred): v režimu se nezobrazí kvíz/běžný úkol třídy (chybí náznak); server nekontroluje existenci tématu; schoolTopicsFor 2× v renderu
- Task 7: minor (deferred): relative „songs which are happy“ nepřirozené; past-perfect „Byl jsi už předtím v Londýně?“ čte se jako předpřítomný; slovosled „Když jsem (já) se vrátil“; borderline have u past-perfect; was-were „in the last week“, „moc drahé“; comparison „cheapest“; ~11 chytáků be/have-got mění jen slovní zásobu
- Pozn. pro finální kontrolu: en typecheck má 6 hlášek už na c828154 (CLAUDE.md uvádí 5/5/5) — ověřit, kdy přibyla (main vs větev).
- Task 7: pozn. — existující úroveň en35 (předminulý čas, živý web) má stejný problém „Do té doby … before“ + chyták have/has → chyba v obsahu ostrého webu, řešit samostatně (oprava chyby).
- Finální kontrola M-1: témata čtou statické LESSONS_DATA – opravy z editoru lekcí (lessons_en) se do nich nepromítnou.
- M-3: test.srma.cz běží bez hlavního .htaccess (CSP/HSTS) – zámek Endory ho vyhradil.
- M-5: srma_mode je na zařízení, ne na účtu.
