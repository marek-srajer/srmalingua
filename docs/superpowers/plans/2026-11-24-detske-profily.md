# Dětské profily a Angličtina pro malé – plán

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rodič přidá ke svému účtu až 5 dětí; děti se učí angličtinu přes obrázky a poslech v dětském režimu bez veřejných funkcí, přihlásí se PINem a mohou se přidat do dětské třídy (i jako host bez účtu).

**Architecture:** Dítě = řádek `users` s rolí `Dítě` a `parent_id`; nové API `public/api/kids.php` (profily, přepnutí, PIN). Dětský režim je samostatná komponenta `KidApp`, kterou `App` vykreslí pro roli `Dítě` (a pro hosta s kódem dětské třídy). Obsah je v jádře: obrázky nezávislé na jazyce + slova per jazyk (`KIDS_COURSES`).

**Tech Stack:** React 18 (TSX v `app/`), PHP + MariaDB (`public/api/`), testy Puppeteer + kvízový PHP server se SQLite (`testy/qt`).

**Spec:** `docs/superpowers/specs/2026-11-24-detske-profily-design.md` (+ náhled https://claude.ai/artifact/Fb88YqQHRqapbTJ6LvtzVi)

**Nasazení po částech:** Část 1 = Task 1–8 (profily, dětský režim, obsah, právní texty). Část 2 = Task 9–10 (dětské třídy, hosté). Po každé části build, celá sada testů, commit a nasazení až po souhlasu Marka.

## Global Constraints
- Role dítěte se jmenuje přesně `Dítě`; nesmí být v `SRMA_ROLES` (admin na ni nikoho nepřepne a dítěti roli nezmění).
- Nejvýš **5 dětí** na rodiče; PIN = přesně 4 číslice, u sourozenců různý; ukládá se jen `password_hash(PIN)`.
- Dítě: `email` = `dite-<16 hex>@deti.invalid`, `username` = `dite_<idRodiče>_<n>`, přezdívka `data.kidName` (1–20 znaků, `srma_name_problem`), ročník `data.kidGrade`, souhlas `data.consentAt` (ISO datum) + `data.consentAdult: true`.
- Postup dítěte jen v `data.kids = { course: 'en', topics: { [topicId]: { lessons: number, stars: number } }, stickers: string[], stars: number }`; dítě nesbírá XP.
- Přihlášení PINem: max 5 chybných pokusů na e-mail rodiče a 20 z IP za 15 min (`srma_recent` + `srma_log('kid_login_fail', …)`); odpověď na neexistující e-mail = stejná chyba jako špatný PIN. Relace dítěte z PINu platí 8 h (`$_SESSION['kid_until']`).
- Hlas dětského režimu: `speakGerman(slovo, false, KIDS_COURSES[kurz].speech)`, angličtina `en-GB`.
- Dítě nikdy nedostane e-mail; všechny e-maily o dítěti jdou rodiči.
- Každý nový POST přes `srmaApi` (hlavička `X-SRMA-Request: 1`). V `index.html` žádný vložený skript (CSP). Nové Tailwind třídy jen ty, které už jsou v `public/tailwind.css`, jinak doplnit do `EXTRA_CSS` v `tools/retheme.py`.
- Texty pro děti česky, tykat; e-maily rodičům vykat. Bez emoji jako obrázků (vlastní SVG).
- localStorage: jediný nový klíč `srma_kid_device` = pole nejvýš 5 položek `{ email, name }` (bez PINu), ukládá se jen po zaškrtnutí „Zapamatovat na tomto zařízení“.

## Review Focus
- Rodič smaže svůj účet → jeho děti se smažou taky (žádné osiřelé dětské účty) – test v Task 3.
- Admin přepnutý do testovacího účtu (`$_SESSION['imp']`) nesmí přidat dítě; přepnuté dítě nesmí přidat dítě – test v Task 2.
- Dítě s `leaderboardPublic: true` v datech (např. podvržené) se v žebříčku neobjeví – test v Task 1.
- Nové dítě bez `data.kids` otevře dětský režim s prázdným postupem bez chyby – test v Task 6.
- Kód třídy jen z číslic (možné u třídy) se nezasekne v kvízu: nejdřív kvíz, při „neexistuje“ zkusit třídu – test v Task 10.

---

## Část 1

### Task 1: Role `Dítě` a zákazy na serveru

**Files:**
- Modify: `app/02-typy.tsx` (`UserRole`, `ROLE_CONFIG`, `normalizeRole`), `public/api/db.php` (`srma_can`, nová `srma_forbid_child`), `public/api/social.php`, `public/api/guilds.php`, `public/api/support.php` (submit), `public/api/bugs.php` (create), `public/api/quiz.php` (save/start/teacher_request), `public/send-mail.php`, `public/api/cron.php` (připomínky), `public/api/users.php` (změna role)
- Test: `testy/tKidGuards.js` (+ řádek v `run-all.sh`)

**Interfaces:**
- Produces: `srma_forbid_child(array $me): void` (403 „Tohle dětský profil nemůže.“ pro roli `Dítě`); `UserRole` obsahuje `'Dítě'`; `ROLE_CONFIG['Dítě']` vše `false`.

- [ ] **Step 1: Test** `tKidGuards.js` – statická kontrola zdrojů: každý soubor z výčtu výše volá `srma_forbid_child($me)` (u `support.php`/`bugs.php`/`quiz.php` v daných akcích); `social.php` leaderboard SQL vylučuje `role = 'Dítě'`; `cron.php` výběr připomínek vylučuje `role = 'Dítě'`; `users.php` odmítne změnu role u `Dítě` i změnu na `Dítě`; `'Dítě'` není v `SRMA_ROLES`. Plus běh aplikace s `ROLE=Dítě` bez chyby stránky.
- [ ] **Step 2:** Spustit → selže.
- [ ] **Step 3:** Implementovat (`normalizeRole('Dítě') → 'Dítě'`).
- [ ] **Step 4:** Celá sada `bash testy/run-all.sh "$PWD"` → vše rc=0 pe=0, typecheck 5/5/5.
- [ ] **Step 5:** Commit „Děti: role Dítě a zákazy veřejných funkcí na serveru“.

### Task 2: API dětských profilů `kids.php`

**Files:**
- Create: `public/api/kids.php`
- Modify: `public/api/db.php` (sloupec `users.parent_id INT NULL` přidat stejně jako `srma_ensure_role_column`), `testy/qt/api/db.php` + `run-all.sh` (kopírovat `kids.php` do `testy/qt/api/`; stub doplnit o sloupce `email, password_hash, created_at, parent_id` a funkce, které `kids.php` volá: `srma_login_session`, `srma_user_out`, relace)
- Test: `testy/tKidsApi.js`

**Interfaces:**
- Produces (všechny POST kromě `list`):
  - `kids.php?action=list` (GET, rodič) → `{ ok, kids: [{ id, name, grade, avatar }] }`
  - `add { name, pin, grade, consentAdult: true, password }` → `{ ok, kid }`
  - `update { kidId, name?, pin?, grade? }`, `delete { kidId, password }` → `{ ok }`
  - `switch { kidId }` → `{ ok, user }`; do relace `$_SESSION['parent'] = idRodiče`
  - `back { password }` → `{ ok, user }` (rodič)
  - `login { email, pin, remember?: bool }` → `{ ok, user }`
- [ ] **Step 1: Test** `tKidsApi.js` proti `127.0.0.1:8765` (vzor `tTeachers.js`): add bez `consentAdult` → 400; špatné heslo rodiče → 403; 6. dítě → 400 „nejvýš 5“; stejný PIN jako sourozenec → 400; dítě (`X-Test-User` dítěte) volá `add` → 403; relace s `imp` → 403; `switch` cizího dítěte → 404; `back` se špatným heslem → 403 a relace zůstane dítě; `login` špatný PIN 5× → 429; neexistující e-mail = stejná zpráva jako špatný PIN; `login` správně → `user.role === 'Dítě'`.
- [ ] **Step 2:** Spustit → selže (soubor neexistuje).
- [ ] **Step 3:** Implementovat podle Global Constraints.
- [ ] **Step 4:** Celá sada → zelená.
- [ ] **Step 5:** Commit „Děti: API profilů, přepnutí a přihlášení PINem“.

### Task 3: Postup dítěte, výmaz a export

**Files:**
- Modify: `public/api/progress.php` (role `Dítě`: ze vstupu převzít jen `kids`, ostatní data ponechat, žádné XP, žádný cech), `public/api/auth.php` (`delete_account` smaže i děti; `export` přidá `children`), `public/api/users.php` (admin smaže dítě; smazání rodiče adminem smaže děti; seznam ukáže „Dítě (rodič: přezdívka)“ bez interního e-mailu), `app/16-admin-panel.tsx` (zobrazení)
- Test: `testy/tKidsData.js`

**Interfaces:**
- Consumes: Task 2 (`parent_id`).
- [ ] **Step 1: Test:** dítě pošle `progress.php` s `{ xp: 999, kids: {...}, leaderboardPublic: true }` → uloží se jen `kids`; `delete_account` rodiče → řádky dětí zmizí; `export` obsahuje `children`. (Server přes `testy/qt`; když `progress.php`/`auth.php` potřebují další funkce, doplnit je do stubu.)
- [ ] **Step 2–4:** fail → implementace → celá sada zelená.
- [ ] **Step 5:** Commit „Děti: postup jen hvězdičky, výmaz a export s dětmi“.

### Task 4: Obrázky a obsah (angličtina)

**Files:**
- Create: `app/19-deti-obrazky.tsx` (`KID_PICS`), `app/19b-deti-obsah.tsx` (`KIDS_COURSES`, typy)
- Test: `testy/tKidsContent.js`

**Interfaces:**
- Produces:
  - `const KID_PICS: Record<string, string>` – SVG text, `viewBox="0 0 120 120"`, styl jako náhled (plochá výplň, obrys `#262A4A` šířky 4); id anglicky malými písmeny (`dog`, `red`, `apple`, `one`…).
  - `interface KidWord { pic: string; word: string; cz: string }`, `interface KidTopic { id: string; title: string; pic: string; words: KidWord[] }`, `interface KidCourse { id: string; name: string; speech: string; topics: KidTopic[] }`
  - `const KIDS_COURSES: Record<string, KidCourse>` – v1 jen `en` (`speech: 'en-GB'`), témata v tomto pořadí: `zviratka` Zvířátka, `barvy` Barvy, `ovoce` Ovoce, `cisla` Čísla 1–10, `skola` Škola, `rodina` Rodina; 6–8 slov na téma (čísla 10).
  - `KID_LESSONS_PER_TOPIC = 3`, `KID_TASKS_PER_LESSON = 6`.
- [ ] **Step 1: Test:** každé `word.pic` existuje v `KID_PICS`; každé téma má 6–10 slov; slova v tématu jsou unikátní; `KIDS_COURSES.en.speech === 'en-GB'`; každý SVG se dá vložit bez chyby (DOMParser).
- [ ] **Step 2–4:** fail → nakreslit ~40 SVG a vyplnit slova → zelená. Obrázky barev = barevná skvrna/pastelka; čísla = počet teček + číslice.
- [ ] **Step 5:** Commit „Děti: obrázky a slova Angličtina pro malé“.

### Task 5: Rodič – „Moje děti“ a přepínač profilu

**Files:**
- Create: `app/19c-deti-rodic.tsx` (`KidsParentCard`, `ProfileSwitcher`, `ParentPasswordModal`)
- Modify: `app/15-profil.tsx` (karta pro všechny kromě `Host`/`Dítě`), `app/07-aplikace.tsx` (přepínač v hlavičce, po `switch`/`back` nastavit uživatele jako po přihlášení)
- Test: `testy/tKidsParent.js`

**Interfaces:**
- Consumes: Task 2 API.
- Produces: `ParentPasswordModal({ onConfirm(password: string): Promise<void>, onClose })`.
- [ ] **Step 1: Test** (apiHook): formulář přidání (přezdívka, PIN, ročník, zaškrtnutí „Je mi 18 let a jsem rodič nebo zákonný zástupce…“, heslo) pošle `add` se správnými poli; tlačítko je neaktivní bez zaškrtnutí nebo s PINem kratším než 4; při 5 dětech je „Přidat dítě“ skryté; klik na profil dítěte zavolá `switch`.
- [ ] **Step 2–4:** fail → implementace podle obrazovek 1–2 náhledu → zelená.
- [ ] **Step 5:** Commit „Děti: rodič přidává děti a přepíná profil“.

### Task 6: Dětský režim `KidApp`

**Files:**
- Create: `app/19d-deti-rezim.tsx` (`KidApp`, `KidHome`, `KidLesson`, `KidReward`, `buildKidLesson(topic, lessonIndex, rng): KidTask[]`)
- Modify: `app/07-aplikace.tsx` (hned za větví pro přihlášení: `if (normalizeRole(currentUser.role) === 'Dítě') return <KidApp … />`)
- Test: `testy/tKidMode.js`

**Interfaces:**
- Consumes: Task 4 (`KIDS_COURSES`, `KID_PICS`), Task 5 (`ParentPasswordModal`).
- Produces: `KidApp({ user, onSave(kids: UserAccount['kids']): void, onLogout(): void, onParentBack?: () => void, guestClass?: { code: string; topicId: string | null } })`; `type KidTask = { kind: 'pic2word' | 'word2pic' | 'match'; words: KidWord[]; answer: number }`.
- [ ] **Step 1: Test:** `ROLE=Dítě` bez `kids` → domov s 6 tématy, jen první odemčené, 0 hvězdiček; v dětském režimu není „Komunita“, žebříček, cech, výzvy, „Podpořit“, karta kvízu ani Věta dne; průchod lekcí (6 úloh, chyba = zatřesení a pokračuje se dál, žádná srdíčka) → odměna 1–3 hvězdičky → `progress.php` dostane `kids.topics.zviratka.lessons === 1`; tlačítko „Rodič“ otevře `ParentPasswordModal` a volá `kids.php?action=back`; výslovnost volá `speakGerman` s `en-GB`.
- [ ] **Step 2–4:** fail → implementace podle obrazovek 4–7 náhledu (téma se odemkne po 3 lekcích předchozího; hvězdičky 3 = bez chyby, 2 = 1–2 chyby, 1 = víc) → zelená.
- [ ] **Step 5:** Commit „Děti: dětský režim, lekce a odměny“.

### Task 7: Přihlášení dítěte PINem

**Files:**
- Modify: `app/09-navigace-a-prihlaseni.tsx` (`AuthView`: odkaz „Přihlásit dítě“ → `KidPinLogin`), `app/19c-deti-rodic.tsx` (`KidPinLogin`)
- Test: `testy/tKidLogin.js`

**Interfaces:**
- Consumes: Task 2 `login`.
- [ ] **Step 1: Test:** e-mail rodiče + PIN na klávesnici (12 tlačítek, velká) → `login` → dětský režim; špatný PIN → „To není ono, zkus to znovu.“ a smazané tečky; bez zaškrtnutí „Zapamatovat na tomto zařízení“ se `srma_kid_device` neuloží, se zaškrtnutím uloží `{ email, name }` (bez PINu) a příště se nabídne dlaždice dítěte (max 5).
- [ ] **Step 2–4:** fail → implementace → zelená.
- [ ] **Step 5:** Commit „Děti: přihlášení PINem“.

### Task 8: Právní texty, Novinky, dokumentace, nasazení části 1

**Files:**
- Modify: `app/18-dialogy.tsx` (Zásady: dětské profily – souhlas rodiče 18+ heslem, přezdívka/ročník/PIN jako hash/postup, nic veřejně, žádné e-maily dítěti, výmaz s rodičem, `srma_kid_device`; VOP 3.3 doplnit), `app/05-novinky.tsx` (nová verze nahoře, `badge` povinný), `CLAUDE.md` (sekce Dětské profily), `testy/README.md`
- [ ] **Step 1:** Texty podle specu (bez technických detailů v Novinkách).
- [ ] **Step 2:** `python3 build-production.py` → „SEO stránky: 23“; celá sada zelená; commit.
- [ ] **Step 3:** Zeptat se Marka → `bash tools/nasadit.sh nahraj` (přibude `api/kids.php`), ověřit živý web (načtení, CSP bez porušení, `kids.php?action=list` bez přihlášení → 401).

## Část 2

### Task 9: Dětské třídy

**Files:**
- Modify: `public/api/classes.php` (kurz `en-deti`: regulár `^[a-z]{2}(-deti)?$`; `join`: dítě jen do `-deti`, dospělý jen do ostatních; `students` pro `-deti`: přezdívka, ročník, hvězdičky, lekce po tématech; `assign_topic { classId, topicId }` do `task_lesson` s předponou `topic:`; po `join` dítěte zavolat rodičovský e-mail), `public/send-mail.php` (typ `kid_class_joined`, příjemce rodič z `parent_id`, jednou na `join` ze session), `public/api/kids.php` (`classes` a `leave_class { kidId, classId }` pro rodiče), `app/04b-skolni-tridy.tsx` (učitel: volba „Angličtina pro malé“, pohled na děti, zadání tématu), `app/19c-deti-rodic.tsx` (třídy dítěte + „Odebrat ze třídy“), `app/19d-deti-rezim.tsx` (okénko „Mám kód od paní učitelky“, zvýraznění zadaného tématu)
- Test: `testy/tKidClasses.js` (server přes `testy/qt` – tam už `classes.php` je)
- [ ] **Step 1: Test:** dospělý `join` do `-deti` → 400; dítě do dospělé třídy → 400; dítě do `-deti` → ok a `send-mail` typ `kid_class_joined` připravený pro rodiče; `students` dětské třídy vrací `stars` a `topics`, ne `xp`; `assign_topic` neplatné id → 400; rodič `leave_class` cizího dítěte → 404.
- [ ] **Step 2–4:** fail → implementace → zelená.
- [ ] **Step 5:** Commit „Děti: dětské třídy“.

### Task 10: Host s kódem dětské třídy, jedno okénko na kódy, nasazení části 2

**Files:**
- Modify: `public/api/classes.php` (veřejné GET `kid_guest&code=` → `{ ok, course: 'en', topicId|null }`, nic o učiteli/žácích; limit `srma_recent('kid_guest_fail', 'ip', …, 15) >= 20` → 429), `app/04c-kvizy.tsx` (`QuizCodeCard`: povolit `A–Z` a číslice, `onJoin(code)` beze změny tvaru), `app/09-navigace-a-prihlaseni.tsx` + `app/04-komunita-a-cechy.tsx` (rozhodnutí: kód s písmenem → `kid_guest`; jen číslice → kvíz, při „neexistuje“ zkusit `kid_guest`), `app/07-aplikace.tsx` (host → `KidApp` s `guestClass`, `onSave` nic neukládá), Zásady (host bez ukládání), Novinky, CLAUDE.md
- Test: `testy/tKidGuest.js`
- [ ] **Step 1: Test:** kód `K7MPQ2` → dětský režim bez účtu se zvýrazněným zadaným tématem, žádné volání `progress.php`; kód `482913` (kvíz) → kvíz jako dnes; čistě číselný kód třídy → po odpovědi kvízu „neexistuje“ dětský režim; neplatný kód → chybová hláška v okénku.
- [ ] **Step 2–4:** fail → implementace → zelená.
- [ ] **Step 5:** Build, celá sada, commit, zeptat se Marka, nasadit, ověřit živý web.
