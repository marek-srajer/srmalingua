# Pevnost – rework – plán

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pevnost staví jen za učení (okamžité stavby), má denní úkoly, denní truhlu, sérii a po hradu V Předhradí + ozdoby; návod odpovídá skutečnosti.

**Architecture:** Logika zůstává v `app/04d-pevnost.tsx` (čisté funkce nad `FortressState`, nově `v: 2`), stav v poli `fortress` účtu (server ho jen ukládá – `progress.php` beze změny). Odměny se připisují z míst, kde dnes volá `fortSpeedUp` (`app/07-aplikace.tsx` ~ř. 1295 slovíčka, ~ř. 1791 věty), z dokončení lekce (~ř. 1220–1255) a z Věty dne / Chybovníku / opakování. 3D scéna (`createFortScene`) dostane Předhradí a místa pro ozdoby.

**Tech Stack:** React 18 UMD (app/*.tsx jeden skript), three.js r128 (jen na serveru; v testech se nemusí načíst), Puppeteer testy (apiHook, `p.evaluate` nad globálními funkcemi).

**Spec:** `docs/superpowers/specs/2026-11-25-pevnost-rework-design.md` (včetně části „Upřesnění“)

## Global Constraints
- Odměny: správná věta v lekci +1 cihla +1 dřevo; zopakované slovíčko +1 dřevo; dokončená lekce +5/+5; denní truhla (dnes splněný denní cíl `todayCompletedCount >= (dailyGoalTarget || 2)`) +30/+30 jednou za den. Každé cvičení/slovíčko dává jen jednou za den (`fx`, klíč jako dnes: id cvičení, u slovíček `'w'+id`). Denní strop surovin 400 cihel a 400 dřeva (truhla a úkoly se do stropu nepočítají). Vše násobí bonus budov: `1 + 0.1*lom (jen cihly) + 0.1*pila (jen dřevo) + 0.1*farma + 0.05*skola`, zaokrouhlení dolů na celé, ale s průběžným zbytkem (desetinná čísla v `c`/`d` jako dnes).
- Sklad (`fortCap`) beze změny; nad strop se nepřipisuje.
- Stavba je okamžitá: `fortStart` odečte cenu a hned zvýší úroveň + `news` (oslava). Žádné `bs`, žádný stavitel, žádné zrychlování. Kovárna: cena × `(1 - 0.1*kovarna)`.
- Hrad III místo druhého stavitele odemyká **4. denní úkol**.
- Denní úkoly: sada `lekce` (dokonči lekci), `cil` (splň denní cíl), `slovicka` (zopakuj aspoň 5 slovíček), `veta` (zahraj Větu dne), `chyby` (oprav chybu v Chybovníku), `spoj` (zahraj Spoj dvojice). Výběr 3 (s hradem III 4) podle data deterministicky (stejný pro všechny v daný den), `lekce` je vždy mezi nimi. Odměna za úkol +15/+15 (mimo strop). Úkol, který uživatel nemůže splnit (nemá co opakovat / žádné chyby), se nevybírá – rozhoduje se při prvním otevření dne a výběr se uloží do stavu.
- Série úkolů: den se počítá, když jsou splněné všechny dnešní úkoly. 3 dny v řadě +50/+50, 7 dní v řadě +150/+150 (pak znovu od 1). Vynechaný den sérii vynuluje, nic se nebere.
- Převod `v: 1` → `v: 2`: nejdřív starý `fortTick` (výroba + dokončení staveb podle starých pravidel k okamžiku převodu), pak všechny probíhající stavby dokončit hned (bez vrácení ceny), `bs` zrušit. Úrovně a suroviny zůstávají.
- Předhradí: odemkne hrad V. Budovy `hostinec`, `stale`, `vez`, `zahrada`, `studna` (Hostinec, Stáje, Strážní věž, Zahrada, Studna), každá 3 úrovně, ceny tak, aby celé předhradí stálo cca 3× víc než dnešní celá pevnost (≈ 4200 dřeva + 3200 cihel). Bonus jen v pevnosti: každá úroveň předhradí přidá 2 místa pro ozdoby.
- Ozdoby: 6 základních míst + 2 za každou úroveň předhradí; druhy `strom`, `vlajka`, `socha`, `lucerna`, `kvetiny`; cena 40/40 a s každou další ozdobou +10 %. Hráč vybere druh, ozdoba jde na další volné pevné místo.
- Bez trestů. Žádné nové API ani pole mimo `fortress`; Zásady beze změny. Dětský režim a kvízy suroviny nedávají.
- Texty v aplikaci česky, tykat. Novinky: připravit záznam `v1.5`, ale **Marek rozhodne při nasazení**, zda ho chce (commitnout jen pokud ano – v plánu ho nevkládat).
- Nové CSS třídy jen pokud jsou v `public/tailwind.css`, jinak `EXTRA_CSS` v `tools/retheme.py`.
- Celá sada `bash testy/run-all.sh "$PWD"` v popředí (nikdy čekací smyčka): vše `rc=0 pe=0`, `testy/tc/*.err` po 5 řádcích, build „SEO stránky: 23“. Testy musí při chybě `throw`.

## Review Focus
1. Stejná věta / slovíčko dvakrát za den nepřidá suroviny podruhé (test v Task 1).
2. Převod stávajícího hráče s rozestavěnou stavbou: nic se neztratí, stavba je hotová, úrovně a suroviny sedí (test v Task 1).
3. Truhla a úkoly jen jednou za den, i po znovuotevření / uložení (test v Task 1 a 2).
4. Přechod přes půlnoc: nové úkoly, `fx` a strop se vynulují, série se správně prodlouží / vynuluje (test v Task 1).
5. Bez načteného three.js (testy, slabý telefon) jde Pevnost ovládat: úkoly, stavění, ozdoby (test v Task 2 a 3).

---

### Task 1: Herní logika v2 (čisté funkce)

**Files:** Modify `app/04d-pevnost.tsx` (typy, `newFortress`, `sanitizeFortress`, `fortTick`, `fortStart`, `fortCanUpgrade`, `fortCost`, odebrat `fortSpeedUp`/`fortSlots`/časovače nebo je nahradit), Test `testy/tFortLogic.js` + řádek v `run-all.sh`.

**Interfaces (Produces):**
- `FortressState` `v: 2` s poli: `lv`, `c`, `d`, `fd`, `fx: string[]`, `fe: {c:number,d:number}` (dnes získáno do stropu), `ak`, `news`, `tq: string[]` (dnešní úkoly), `td: string[]` (dnes splněné), `chest: string` (den vyzvednuté truhly), `ser: number` (série), `serDay: string` (poslední den s celou sadou úkolů), `orn: string[]` (ozdoby v pořadí míst). Předhradí jsou další klíče v `lv` (`hostinec`…`studna`, start 0).
- `fortEarn(f, key: string, kind: 'veta'|'slovo'|'lekce', now?) => { f, c: number, d: number }` – připíše podle Global Constraints (strop, `fx`, bonus); `c`/`d` = kolik skutečně přibylo (pro hlášku).
- `fortChest(f, goalDone: boolean, now?) => { f, got: boolean }`.
- `fortDayTasks(f, avail: { slovicka: boolean; chyby: boolean }, now?) => f` – vybere úkoly dne, pokud ještě nejsou.
- `fortTaskDone(f, task: string, now?) => { f, reward: {c,d} | null, streakBonus: {c,d} | null }`.
- `fortOrnCost(f)`, `fortOrnSlots(f)`, `fortAddOrn(f, kind)`.
- `fortTick(f, now)` už jen přepočítá den (vynuluje `fx`, `fe`, `tq`, `td`; sérii vynuluje, když `serDay` není včera ani dnes).

- [ ] **Step 1: Test `tFortLogic.js`** (bez UI, `p.evaluate` nad globálními funkcemi, pevné `now`): `earnOnce` (stejný key 2× → podruhé 0), `cap` (500 vět → `fe.c === 400`), `bonus` (lom 3 farma 3 → věta dá >1 cihly v součtu 10 vět), `instantBuild` (`fortStart` hned zvýší úroveň, odečte cenu, `news` obsahuje budovu), `kovarna` (sleva 10 %/úroveň), `migrate` (v1 s `bs:[{id:'lom',to:2,end:now+3600000}]` a `c:50` → v2, `lv.lom===2`, `c>=50`, žádné `bs`), `chestOnce`, `tasks` (3 úkoly, `lekce` mezi nimi, s hradem III 4; bez slovíček k opakování není `slovicka`), `taskReward` (splnění → +15/+15 jen jednou), `streak` (3 dny celé sady → bonus 50; vynechaný den → `ser` 0), `midnight` (posun `now` o den → nové úkoly, `fx` a `fe` prázdné), `predhradi` (bez hradu V nejde stavět `hostinec`, s ním jde), `ornaments` (6 míst, 7. ozdoba nejde; cena roste o 10 %).
- [ ] **Step 2: Spusť → FAIL.**
- [ ] **Step 3: Implementuj** podle Interfaces a Global Constraints.
- [ ] **Step 4: PASS + celá sada.** (`tFort`, `tFortSave` mohou selhat až v Task 2 – pokud spadnou kvůli odstraněným funkcím, uprav je minimálně, ať sada prochází.)
- [ ] **Step 5: Commit** „Pevnost v2: suroviny za učení, okamžité stavby, úkoly, převod (logika) + test“.

### Task 2: Napojení na učení a obrazovka Pevnosti

**Files:** Modify `app/07-aplikace.tsx` (místo `fortSpeedUp` volat `fortEarn` u vět ~ř. 1791 a slovíček ~ř. 1295; po dokončení lekce `fortEarn(...,'lekce')` + `fortTaskDone('lekce')`; při splnění denního cíle `fortTaskDone('cil')`; Věta dne, Chybovník (oprava chyby), Spoj dvojice, opakování ≥5 slovíček → `fortTaskDone`), `app/04d-pevnost.tsx` (`FortressView`: panel „Dnešní úkoly“ se zaškrtnutím a odměnou, tlačítko „Otevřít truhlu“, série dní, stavění bez časovače, hláška kolik přibylo; text u věty v lekci „+1 🧱 +1 🪵“ místo „−5 min“), `FortressPathCard` (úkoly dne x/3 a truhla), `FortressAdminStats` (úroveň hradu, předhradí, dnes splněné úkoly, série místo výroby/h). Test `testy/tFortUi.js` + upravit `tFort.js`, `tFortSave.js` tak, aby při chybě `throw`.

**Interfaces:** Consumes vše z Task 1.

- [ ] **Step 1: Test `tFortUi.js`** (ROLE=Uživatel, apiHook ukládá POST `progress.php`): otevři Pevnost → vidí „Dnešní úkoly“ a 3 úkoly; postav budovu → úroveň hned vyšší, uložený `fortress.v===2`; projdi lekci se správnými větami → uložené `c`/`d` vyšší a úkol „lekce“ splněný; truhla se ukáže po splnění denního cíle a jde vyzvednout jen jednou; bez three.js (scéna se nenačte) jdou tlačítka ovládat; šířka 390 px bez vodorovného posunu.
- [ ] **Step 2: FAIL. Step 3: Implementuj. Step 4: PASS + celá sada.**
- [ ] **Step 5: Commit** „Pevnost v2: odměny za učení, denní úkoly a truhla v aplikaci“.

### Task 3: Předhradí a ozdoby ve 3D

**Files:** Modify `app/04d-pevnost.tsx` (`createFortScene`: předhradí jako rozšíření ostrova nebo druhý ostrov s mostem, 5 budov po 3 úrovních ve stylu stávajících, prázdné parcely do odemčení; pevná místa pro ozdoby a 5 druhů ozdob; `setLevels` přijme i předhradí a ozdoby; panel budovy pro předhradí, výběr ozdoby). Test `testy/tFortPredhradi.js`.

- [ ] **Step 1: Test** (stav s hradem V přes `fortress` v datech účtu): Předhradí je v seznamu budov, jde postavit Hostinec, ozdoba se přidá a uloží; bez hradu V je Předhradí zamčené s textem „Odemkne se s hradem V“. Pokud se three.js v testu nenačte, test ověřuje jen panel (žádná chyba v konzoli).
- [ ] **Step 2: FAIL. Step 3: Implementuj** (vizuálně zkontroluj screenshotem scény na živé kopii, pokud jde three.js načíst z `dist/three.min.js` – není v gitu; když chybí, uveď to v reportu).
- [ ] **Step 4: PASS + celá sada. Step 5: Commit** „Pevnost v2: Předhradí a ozdoby“.

### Task 4: Návod a texty proti skutečnosti

**Files:** Modify `app/13b-navod.tsx` (kroky Pevnost + všechny ostatní kroky porovnat s aplikací), zvýšit `TOUR_VERSION` na 4 a `TOURV=3` → `TOURV=4` v `testy/run-all.sh` (a v testech, které ho nastavují), případně texty v `app/05-novinky.tsx` NEměnit.

- [ ] **Step 1:** Projdi **každý krok návodu** a ověř tvrzení v kódu (role, menu, čísla – životy, XP, Trezor, Spoj dvojice, Chybovník, Komunita, Profil, Novinky). Seznam nesouladů zapiš do reportu (krok, tvrzení, skutečnost, oprava).
- [ ] **Step 2:** Oprav texty; Pevnost popsat podle v2 (suroviny jen za učení, okamžité stavby, denní úkoly a truhla, předhradí). Uprav testy návodu (tTour*, tKidTour) na nový text/verzi.
- [ ] **Step 3: Celá sada. Step 4: Commit** „Návod: Pevnost v2 a kontrola všech kroků“, pak build commit „Build: Pevnost v2“.
