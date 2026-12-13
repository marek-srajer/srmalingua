# Kvízy pro malé – plán

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Obrázkové kvízy „Angličtina pro malé“ (kurz `en-deti`) v dnešním kvízovém systému: živě na tabuli s tablety i „na doma“ odkazem, pro hosty i děti s profilem.

**Architecture:** Kvíz s kurzem `en-deti` má otázky typu `k: 'pic'` (slovo + 2–4 id obrázků z `KID_PICS`). `quiz.php` je validuje a pustí do takové hry i dětský profil. Hráčská i učitelská obrazovka kvízu umí místo textových odpovědí ukázat obrázky a přečíst slovo. Dětský režim umí zadat kód kvízu, ukázat „Kvíz od učitele“ a připsat hvězdičky.

**Tech Stack:** React 18 UMD (app/*.tsx spojené do jednoho skriptu), PHP 8 + MariaDB (testy: SQLite stub `testy/qt`), Puppeteer testy `testy/t*.js`.

**Spec:** `docs/superpowers/specs/2026-11-24-kvizy-pro-male-design.md`

## Global Constraints
- Kurz kvízu pro malé je přesně `'en-deti'`; `level` = `'A1'`; výchozí čas otázky `t` = 30.
- Otázka pro malé: `{k:'pic', p:<anglické slovo>, o:[2–4 id obrázků], c:<index>, t}`; správný obrázek patří ke slovu (stejná položka `KidWord` v `KIDS_COURSES.en`), žádný špatný obrázek nemá stejné `word` jako otázka (`orange` barva × `orange-fruit`), obrázky se neopakují.
- Kvíz z tématu: tolik otázek, kolik slov má téma (Čísla 10, ostatní 8), 3 odpovědi (správná + 2 jiné obrázky z téhož tématu s jiným slovem), náhodné pořadí.
- Hvězdičky: `kidQuizStars(correct, total)` = vše správně 3, aspoň polovina 2, jinak 1, 0 správných 0. Za jednu hru jen jednou: `data.kids.quizzes` = id odměněných her, nejvýš posledních 30.
- Dítě (role `Dítě`) smí do hry jen s kurzem `en-deti`, přezdívka = `kidName`; do jiných her 403 jako dnes. Host do hry pro malé s přezdívkou jako dnes.
- Dospělé kvízy, odkazy `?kviz=`, živé hry a dosavadní kvízy bez `k` se nesmí změnit (testy tQuiz*, tClassQuiz musí dál projít).
- Hlas: anglické slovo přes `speakGerman(slovo, false, 'en-GB')` jako v dětském režimu (`app/19d-deti-rezim.tsx` ř. ~174); vždy i tlačítko 🔊.
- Žádné nové knihovny ani externí servery (CSP `'self'`); nové CSS třídy do `EXTRA_CSS` v `tools/retheme.py`; nové fetch přes `srmaApi`.
- Texty v aplikaci česky, uživatelům se vyká; v Novinkách nic o zabezpečení.
- Testy: soubor `testy/tXxx.js`, řádek v seznamu v `testy/run-all.sh`, při nesplnění `throw`. Celá sada: `bash testy/run-all.sh "$PWD"` → všechny řádky `rc=0 pe=0`, `testy/tc/{de,en,es}.err` po 5 řádcích. Build `python3 build-production.py` → „SEO stránky: 23“. Nikdy nespouštět dvě sady naráz. Nenasazovat.

## Review Focus
1. Dítě s profilem zadá kód dospělého kvízu → srozumitelná hláška v dětském režimu, žádný pád (test v Task 5).
2. Tablet/iPad blokuje automatické čtení bez klepnutí → tlačítko 🔊 musí vždy přečíst slovo (test v Task 3: klik na 🔊 zavolá řeč se slovem otázky).
3. Učitel v editoru zvolí jako špatnou odpověď obrázek se stejným slovem (`orange`) → editor to nepovolí a server vrátí 400 (testy v Task 1 a 4).
4. Dítě dohraje stejnou hru dvakrát (znovu otevře odkaz) → hvězdičky jen jednou (test v Task 5).
5. Stávající kvíz bez `k` (text) se hraje i zobrazuje jako dřív, i kdyby kurz byl `en-deti` omylem – server takový kvíz neuloží (test v Task 1).

---

### Task 1: Server – kvízy pro malé v `quiz.php`

**Files:**
- Modify: `public/api/quiz.php` (konstanty, `srma_quiz_tables` migrace, `srma_quiz_clean_questions`, `srma_quiz_public_q`, `save`, `enter`, odpověď `play`)
- Test: `testy/tKidQuizApi.js` (nový, proti qt serveru jako `testy/tKidsApi.js`), řádek `tKidQuizApi||` v `testy/run-all.sh`

**Interfaces:**
- Produces: `const SRMA_KIDS_WORDS` (PHP, seznam `['word'=>…, 'pic'=>…]` všech slov `KIDS_COURSES.en`); `SRMA_QUIZ_COURSES` obsahuje `'en-deti'`; `save` přijme kurz `en-deti` jen s otázkami `k:'pic'`; `srma_quiz_public_q` vrací i `k`; `enter` pro dítě vrátí `{ok, token, nick: kidName}`; `play` vrací i `gameId` a `course`.

- [ ] **Step 1: Napiš test `testy/tKidQuizApi.js`** (vzor volání, `sql()` a X-Test-User z `testy/tKidsApi.js`; učitel = uživatel s rolí Učitel, dítě = řádek role `Dítě` s `parent_id`):
  - `wordsMatch`: seznam dvojic word/pic vytažený z `public/api/quiz.php` (regex na `SRMA_KIDS_WORDS`) je stejný jako z `app/19b-deti-obsah.tsx` (regex na `{ pic: '…', word: '…'`).
  - `saveOk`: save `{title:'Zvířátka', course:'en-deti', level:'A1', questions:[{k:'pic',p:'dog',o:['dog','cat','cow'],c:0,t:30}]}` → 200.
  - `saveWrongPic` (`p:'dog', o:['cat','dog'], c:0`) → 400; `saveSameWord` (`p:'orange', o:['orange','orange-fruit'], c:0`) → 400; `saveUnknownPic` (`o:['dog','xyz']`) → 400; `saveTextInKids` (otázka bez `k`) → 400; `savePicInAdult` (`course:'en'` s `k:'pic'`) → 400.
  - `start` hry z kvízu (mode self) → kód; `joinInfo`: `join&code=` vrací `course:'en-deti'`.
  - `kidEnter`: dítě (X-Test-User dítěte) `enter {code}` → 200, `nick` = kidName; `kidEnterAdult`: dítě do dospělého kvízu → 403.
  - `guestEnter`: host `{code, nick:'Ema'}` → 200.
  - `publicQ`: `play&token=` vrací otázku s `k:'pic'`, bez `c`; vrací `gameId` a `course`.
- [ ] **Step 2: Spusť test** (qt server jako v `run-all.sh` ř. 13, nebo celá sada) → FAIL (`saveOk` 400 neplatný jazyk).
- [ ] **Step 3: Implementuj v `public/api/quiz.php`:** `'en-deti'` do `SRMA_QUIZ_COURSES`; `SRMA_KIDS_WORDS` (všech 50 dvojic z `KIDS_COURSES.en`); migrace `quizzes.course` a `quiz_games.course` z `varchar(5)` na `VARCHAR(10)` stejně jako `school_classes.course` v `public/api/classes.php` ř. ~79–82 (jen když typ začíná `varchar(5)`, v try/catch, a `CREATE TABLE` rovnou `VARCHAR(10)`); `srma_quiz_clean_questions($qs, string $course)` s pravidly z Global Constraints (výchozí `t` 30 pro `en-deti`; u `pic` se nehlídá vulgarita odpovědí, slovo se ověří proti seznamu); `srma_quiz_public_q` přidá `'k'` když je; `enter`: místo plošného `srma_forbid_child` pustí dítě jen když `game.course === 'en-deti'` (nick = `kidName` z `users.data`, nejvýš 24 znaků, záloha `'Dítě'`); `play` přidá `gameId`, `course`. Zkopíruj do `testy/qt/api/` jen pokud to `run-all.sh` nedělá (dělá – quiz.php kopíruje).
- [ ] **Step 4: Test → PASS; tQuiz*, tClassQuiz, tKidGuards projdou** (celá sada).
- [ ] **Step 5: Commit** `git add public/api/quiz.php testy/tKidQuizApi.js testy/run-all.sh && git commit -m "Kvízy pro malé: server (quiz.php)"`

### Task 2: Server – třída, export, výmaz

**Files:**
- Modify: `public/api/classes.php` (`assign_quiz`, `overview`), `public/api/auth.php` (export `children`)
- Test: rozšířit `testy/tKidQuizApi.js`

**Interfaces:**
- Consumes: kvíz `en-deti` z Task 1.
- Produces: `assign_quiz` u dětské třídy přijme jen kód hry s kurzem `en-deti`, u dospělé třídy `en-deti` odmítne (400); `overview` u dětské třídy vrací `member.quiz = {code, title, open, done}` stejně jako u dospělých (`done` = dítě má v té hře `finished_at` nebo odpověděl na všechny otázky – stejné pravidlo jako u dospělých `quizDone`); `students` dětské třídy přidá `quizDone: bool` jen když má třída zadaný kvíz; export rodiče u dítěte `quizzes: [{title, score, correct, total, date}]`.

- [ ] **Step 1: Testy:** `assignKids` (dětská třída + kód hry `en-deti`) → 200; `assignKidsAdultQuiz` (dětská třída + hra `en`) → 400; `assignAdultKidsQuiz` (dospělá třída + hra `en-deti`) → 400; `overviewKidQuiz` (dítě ve třídě) má `member.quiz.code`; `studentsQuizDone` po odehrání `true`; `exportKidQuiz` export rodiče obsahuje u dítěte `quizzes[0].title`; `deleteKidQuiz` po `kids.php delete` není v `quiz_players` řádek s `user_id` dítěte (výmaz už dělá `srma_school_cleanup` v `public/api/db.php` – test to jen pojistí).
- [ ] **Step 2: Spusť → FAIL** (`assignKids` 400).
- [ ] **Step 3: Implementuj** v `classes.php` a `auth.php`; nic nového do `students` kromě `quizDone`.
- [ ] **Step 4: PASS + tKidClasses, tKidsData, tClassQuiz.**
- [ ] **Step 5: Commit** „Kvízy pro malé: zadání dětské třídě, export“.

### Task 3: Hraní – obrázkové odpovědi na tabletu i tabuli

**Files:**
- Create: `app/19e-deti-kvizy.tsx` (sdílené kousky kvízů pro malé)
- Modify: `app/04c-kvizy.tsx` (`QuizQ`, `QuizAnswerGrid`, `QuizPlayModal`, `QuizHostScreen`, `quizResultRows`/`quizPrint` zobrazení odpovědi)
- Test: `testy/tKidQuizPlay.js` (apiHook, `LOGGEDOUT=1`) a řádek v `run-all.sh`

**Interfaces:**
- Consumes: `KidPic({id, className})` z `app/19d-deti-rezim.tsx`; `speakGerman`.
- Produces: `QuizQ.k?: 'pic'`; `function KidQuizWord({ word }: { word: string })` (velké slovo + tlačítko 🔊 s `aria-label="Přečíst slovo"`, při zobrazení slova jednou samo přečte); `QuizAnswerGrid` prop `pics?: boolean` (odpovědi jako `KidPic`, `aria-label` = id obrázku).

- [ ] **Step 1: Test `tKidQuizPlay.js`:** apiHook vrací pro `join` `{course:'en-deti', …}`, pro `play` otázku `{k:'pic', p:'dog', o:['dog','cat','cow'], t:30}`. Kontroly: `picsShown` – v hráčské obrazovce 3 tlačítka s `svg` a bez textu `dog`/`cat` v tlačítkách; `wordShown` – je vidět `dog`; `speakBtn` – klik na `[aria-label="Přečíst slovo"]` zavolá `speechSynthesis.speak` s textem `dog` (zachyť přes `page.evaluateOnNewDocument` náhradou `speechSynthesis.speak`); `answerSent` – klik na obrázek pošle `answer` s `choice`; `hostPics` – `QuizHostScreen` (ROLE=Učitel varianta téhož testu nebo druhý průchod) ukazuje obrázky. Plus `textQuizSame` – kvíz bez `k` vykreslí textové odpovědi jako dřív.
- [ ] **Step 2: → FAIL.**
- [ ] **Step 3: Implementuj** (rozlišení jen podle `q.k === 'pic'`; mřížka 2×2, velké obrázky).
- [ ] **Step 4: PASS + všechny tQuiz* testy.**
- [ ] **Step 5: Commit** „Kvízy pro malé: obrázkové odpovědi a čtení slova“.

### Task 4: Učitel – kvíz z tématu a editor

**Files:**
- Modify: `app/19e-deti-kvizy.tsx`, `app/04c-kvizy.tsx` (`TeacherView`: tlačítko a seznam)
- Test: `testy/tKidQuizEditor.js` (ROLE=Učitel, apiHook) a řádek v `run-all.sh`

**Interfaces:**
- Consumes: `KIDS_COURSES.en.topics` (`KidTopic {id, title, pic, words: KidWord[]}`), `KidPic`.
- Produces: `function buildKidQuiz(topic: KidTopic): QuizQ[]` (pravidla z Global Constraints); `function kidPicChoiceOk(word: string, pics: string[]): boolean` (správný obrázek ke slovu, žádný jiný se stejným slovem, bez opakování); `KidQuizEditor({ initial, onSaved, onCancel }: { initial: QuizItem | null; onSaved: () => void; onCancel: () => void })`; v `TeacherView` tlačítko „＋ Kvíz pro malé“, kvíz s `course === 'en-deti'` se v seznamu označí „🧸 Pro malé“ a „Upravit“ otevře `KidQuizEditor`.

- [ ] **Step 1: Test:** `buildCount` – `buildKidQuiz` pro `cisla` dá 10 otázek, pro `zviratka` 8, každá 3 odpovědi, správný obrázek ke slovu, žádný špatný se stejným slovem (projdi všech 6 témat, včetně barvy/ovoce kvůli `orange`); `choiceOk` – `kidPicChoiceOk('orange',['orange','orange-fruit'])` je false, `kidPicChoiceOk('dog',['dog','cat'])` true; UI: klik „＋ Kvíz pro malé“ → výběr tématu „Zvířátka“ → editor s 8 otázkami → „Uložit“ pošle `save` s `course:'en-deti'`, `level:'A1'`, otázkami `k:'pic'`; v editoru nejde vybrat jako špatnou odpověď obrázek se stejným slovem; seznam ukazuje „🧸 Pro malé“.
- [ ] **Step 2: → FAIL.**
- [ ] **Step 3: Implementuj.**
- [ ] **Step 4: PASS + tQuizCreate, tTeacherClasses.**
- [ ] **Step 5: Commit** „Kvízy pro malé: kvíz z tématu a editor“.

### Task 5: Dětský režim – kód kvízu, kvíz od učitele, hvězdičky

**Files:**
- Modify: `app/19d-deti-rezim.tsx` (`KidJoinClass`, `KidHome`, `KidApp`), `app/19e-deti-kvizy.tsx`, `app/06-zaklad.tsx` (`sanitizeKids`: pole `quizzes`), typ `KidProgress`
- Test: `testy/tKidQuizKid.js` (ROLE=Dítě, apiHook) a řádek v `run-all.sh`

**Interfaces:**
- Consumes: `overview.member.quiz` (Task 2), `play.gameId` (Task 1), `QuizPlayModal` s obrázky (Task 3).
- Produces: `function kidQuizStars(correct: number, total: number): 0 | 1 | 2 | 3`; `KidProgress.quizzes?: number[]`; karta „Mám kód od paní učitelky“ přijme i 6 číslic (kvíz) – písmena dál třída; na domovské obrazovce „Kvíz od učitele“ s tlačítkem „Hrát“, když `member.quiz.open`.

- [ ] **Step 1: Test:** `starsRule` – `kidQuizStars(8,8)=3`, `(4,8)=2`, `(3,8)=1`, `(0,8)=0`, `(10,10)=3`; UI: dítě zadá `482913` → hra se otevře v dětském režimu bez pole pro přezdívku, po dohrání (apiHook: 6 z 8 správně) obrazovka se 2 hvězdičkami a uložení postupu (`progress.php`) obsahuje `kids.stars` +2 a `kids.quizzes` s `gameId`; druhé dohrání téže hry nepřidá hvězdičky; kód dospělého kvízu (enter 403) → hláška „Tenhle kvíz je pro dospělé.“; overview s `member.quiz.open` → domovská obrazovka ukáže „Kvíz od učitele“; `quizzes` se ořízne na 30.
- [ ] **Step 2: → FAIL.**
- [ ] **Step 3: Implementuj.**
- [ ] **Step 4: PASS + tKidMode, tKidClasses, tKidTour, tKidsData.**
- [ ] **Step 5: Commit** „Kvízy pro malé: dětský režim a hvězdičky“.

### Task 6: Texty, build, celá sada

**Files:**
- Modify: `app/18-dialogy.tsx` (Zásady, sekce dětských profilů), `app/05-novinky.tsx` (nová verze nahoře), `CLAUDE.md`

- [ ] **Step 1:** Zásady: věta, že když dítě s profilem hraje kvíz od učitele, uloží se k němu výsledek (body, správné odpovědi) a vidí ho učitel; host jen přezdívka jako u ostatních kvízů. Novinky: `id 'cl-v1-4'`, `version 'v1.4'`, `date '24. 11. 2026'`, `title 'Kvízy pro malé'`, `badge 'Novinka'`, 3 věty (obrázkový kvíz jako Kahoot na tabuli i tabletech; „na doma“ odkazem, který jde poslat e-mailem nebo přes Bakaláře; dítě s profilem dostane hvězdičky a učitel vidí, kdo kvíz splnil). CLAUDE.md: odstavec „Kvízy pro malé“ v Dětských profilech (kurz `en-deti`, `k:'pic'`, `SRMA_KIDS_WORDS` musí odpovídat `KIDS_COURSES.en` – hlídá tKidQuizApi, hvězdičky `data.kids.quizzes`, testy).
- [ ] **Step 2:** `python3 build-production.py` → „SEO stránky: 23“; `bash testy/run-all.sh "$PWD"` → vše `rc=0 pe=0`, typecheck 5/5/5.
- [ ] **Step 3: Commit** zdrojů, pak build commit „Build: kvízy pro malé“ (bez `dist/api/config.php`).

### Task 7: Smazat odehranou hru i s výsledky (přání Marka 25. 11. 2026)

Platí pro všechny kvízy (dospělé i pro malé). Dnes „Smazat“ u kvízu maže jen kvíz a „spuštěné hry a jejich výsledky zůstanou“; ukončená hra zůstává v seznamu „Dokončené“ u „Moje kvízy“ navždy.

**Files:**
- Modify: `public/api/quiz.php` (nová akce `delete_game`, popis v hlavičce souboru), `app/04c-kvizy.tsx` (`TeacherView` seznam ukončených her, `QuizHostScreen` výsledky)
- Test: `testy/tQuizDeleteGame.js` (qt server, vzor `testy/tKidQuizApi.js`) a UI kontrola (apiHook) v témže nebo druhém souboru; řádky v `run-all.sh`

**Interfaces:**
- Produces: `POST quiz.php?action=delete_game {id}` → `{ok:true}`; jen vlastník hry (nebo Admin) přes `srma_game_owned`; smaže `quiz_answers`, `quiz_players`, `quiz_games` řádek; když je kód hry zadaný ve třídě (`school_classes.quiz_code`), vynuluje `quiz_code` i `quiz_title`. Smazat lze i běžící hru (nejdřív se tím ukončí).

- [ ] **Step 1: Testy:** `delOwn` – učitel smaže svou ukončenou hru → 200 a v DB není hra, hráči ani odpovědi; `delForeign` – jiný učitel → 404; `delChild` – dítě → 403/404; `delClears` – hra zadaná ve třídě → po smazání má třída prázdné `quiz_code`; `delKeepsQuiz` – samotný kvíz (`quizzes`) zůstane; UI – u ukončené hry v Učitelském profilu tlačítko „🗑 Smazat výsledky“, po potvrzení (`srmaConfirm` s textem „Smazat hru „<název>“ i s výsledky žáků? Nejde to vrátit.“) odejde `delete_game` a hra zmizí ze seznamu; totéž tlačítko ve výsledcích hry (`QuizHostScreen`, po ukončení).
- [ ] **Step 2: → FAIL.**
- [ ] **Step 3: Implementuj.**
- [ ] **Step 4: PASS + tQuiz*, tClassQuiz.**
- [ ] **Step 5: Commit** „Kvízy: smazání odehrané hry i s výsledky“. (Novinky: v Task 6 doplň do záznamu v1.4 větu „🗑 Odehranou hru můžete smazat i s výsledky žáků.“ — pokud Task 6 už proběhl, doplň ji v tomto kroku.)
