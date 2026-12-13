# Přehled třídy po týdnech – plán

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Učitel v tabulce žáků vidí poslední 4 týdny (lekce + XP, u dětí lekce + ⭐).

**Architecture:** Nový soubor `public/api/weekly.php` (tabulka `weekly_activity` + 4 funkce), načítaný z `db.php`. `progress.php` při uložení přičte kladné přírůstky; `classes.php?action=students` vrátí pole `weeks`; mazání přes existující `srma_school_cleanup` (volají ho všechny cesty výmazu účtu i dítěte); export v `auth.php`. UI v `app/04b-skolni-tridy.tsx`.

**Tech Stack:** PHP + MariaDB (testy: SQLite stub `testy/qt`), React 18 UMD, Puppeteer.

**Spec:** `docs/superpowers/specs/2026-11-25-prehled-po-tydnech-design.md`

## Global Constraints
- Týden = `srma_week_key()` (`db.php`, tvar `2026-W48`, ISO týden). Řetězce se dají porovnávat `<`.
- SQL musí běžet v MariaDB i SQLite: žádné `ON DUPLICATE KEY`, `ENGINE`, `CHARSET`. Zápis = `UPDATE … SET x = x + ?`, a když `rowCount() === 0`, `INSERT`.
- Tabulka: `CREATE TABLE IF NOT EXISTS weekly_activity (user_id INT NOT NULL, course VARCHAR(10) NOT NULL, week_key VARCHAR(10) NOT NULL, lessons INT NOT NULL DEFAULT 0, xp INT NOT NULL DEFAULT 0, stars INT NOT NULL DEFAULT 0, PRIMARY KEY (user_id, course, week_key))`.
- Dospělí: `course` = id kurzu (`de`/`en`/`es`), přírůstek lekcí = počet id v nových `completedLessons` daného kurzu, která nebyla ve starých; XP = to, co pro kurz vrátil `$limit` (už po denním limitu). Starý účet bez `courses` = kurz `de` s `$gainTop`.
- Děti: `course` = `'deti'`; lekce = součet `topics[*].lessons` nové minus staré, hvězdičky = `stars` nové minus staré; XP 0.
- Ukládají se jen kladné přírůstky (záporné → 0; řádek se nezapíše, když je vše 0).
- Mazání starých: při každém zápisu `DELETE FROM weekly_activity WHERE week_key < ?` s klíčem týdne před 8 týdny (`srma_week_key(time() - 56*86400)`). `// shortcut: maže při každém uložení, malá tabulka; při tisících žáků přesunout do cron.php`.
- Zápis nesmí shodit ukládání postupu: obalit `try/catch` + `error_log` jako `srma_guild_add_xp`.
- Texty: hlavičky „3 týdny zpět“, „před 2 t.“, „minulý“, „tento týden“; buňka „N lekce/lekcí“ (1 lekce, 2–4 lekce, 0 a 5+ lekcí), pod ní `text-[10px]` „N XP“ (děti „N ⭐“); prázdný týden „–“. Poznámka pod tabulkou „Týdny se počítají od 25. 11. 2026.“ jen když je dnes před 23. 12. 2026 (pak zmizí sama).
- Žák, rodič ani dítě nové údaje nevidí (jen `students` pro vlastníka třídy). Dětem žádné XP.
- Novinky: nový záznam `v1.5` nahoře (badge povinný). Zásady: doplnit řádek Školní třídy, dětský odstavec a datum účinnosti.
- Nové CSS třídy jen pokud jsou v `public/tailwind.css`, jinak do `EXTRA_CSS` v `tools/retheme.py`.
- Celá sada `bash testy/run-all.sh "$PWD"` v popředí (nikdy čekací smyčka): vše `rc=0 pe=0`, `testy/tc/*.err` po 5 řádcích, build „SEO stránky: 23“.

## Review Focus
1. Uložení postupu dvakrát se stejnými daty nepřičte nic podruhé (test `noDouble` v Task 1).
2. Lekce v jiném kurzu, než je kurz třídy, se do třídy nepočítají (test `otherCourse`).
3. Snížení čísel (klient pošle méně lekcí/hvězd) nic neodečte ani nezapíše záporně (test `negative`).
4. Řádky starší než 8 týdnů zmizí (test `cleanup`), výmaz účtu smaže řádky (test `deleteAccount`).
5. Dětská třída: `weeks` má `stars`, nikdy `xp` (test `kidsNoXp`).

---

### Task 1: Server – ukládání a vrácení týdnů

**Files:**
- Create: `public/api/weekly.php`
- Modify: `public/api/db.php` (`require_once __DIR__ . '/weekly.php';` na konci; `srma_school_cleanup` volá `srma_weekly_forget`), `public/api/progress.php` (dětská větev před `UPDATE`; dospělá: zachytit přírůstek po kurzech ve smyčce s `$limit`, zápis po `UPDATE` vedle `srma_guild_add_xp`), `public/api/classes.php` (`students`: obě větve přidají `weeks`), `public/api/auth.php` (export: `'tydenni_aktivita'` u účtu a `'weekly'` u každého dítěte v `children`)
- Modify (testy): `testy/qt/api/db.php` (`require_once __DIR__ . '/weekly.php';` a stub `srma_school_cleanup` volá `srma_weekly_forget`), `testy/run-all.sh` (do `cp … "$T/qt/api/"` přidat `"$SRC"/public/api/weekly.php`; `tWeeklyApi` do seznamu i do regexu SERIAL)
- Test: `testy/tWeeklyApi.js` (vzor `testy/tKidClasses.js`: `call`, `sql`, `U(id)`, ids 150–153)

**Interfaces:**
- Produces (weekly.php):
  - `srma_weekly_add(PDO $db, int $userId, string $course, int $lessons, int $xp, int $stars): void` – kladné části přičte do aktuálního týdne, pak smaže staré; sama si založí tabulku.
  - `srma_weekly_get(PDO $db, int $userId, string $course): array` – 4 položky od nejstaršího (týden −3) po aktuální, každá `['lessons'=>int,'xp'=>int,'stars'=>int]`, chybějící týden = nuly.
  - `srma_weekly_forget(PDO $db, int $userId): void` – smaže řádky uživatele (try/catch, tabulka nemusí existovat).
  - `srma_weekly_export(PDO $db, int $userId): array` – všechny řádky uživatele `{course, week, lessons, xp, stars}`.
- Produces (API): `students` → každý žák má `weeks`: dospělí `[{lessons, xp}]×4`, děti `[{lessons, stars}]×4`.

- [ ] **Step 1: Test `tWeeklyApi.js`** (bez ROLE; přes `progress.php` POST s `X-Test-User`, pak `classes.php?action=students&id=`). Učitel 150 (Učitel) s třídou `en`, žák 151 se `courses.en.completedLessons:[]`, xp 0; dětská třída `en-deti` s dítětem 153 (rodič 152) – nastavit SQL jako v tKidClasses. Kontroly:
  - `adultWeek`: žák uloží `courses.en.completedLessons:['en1','en2']` a +20 XP → `weeks[3]` = `{lessons:2, xp:20}`, `weeks.length===4`, `weeks[0..2]` nuly.
  - `noDouble`: stejné uložení znovu → `weeks[3].lessons===2`.
  - `otherCourse`: uloží `courses.de.completedLessons:['l1']` → `weeks[3].lessons` třídy `en` pořád 2.
  - `negative`: uloží `en.completedLessons:['en1']` → pořád 2, v DB žádný záporný řádek (`SELECT count(*) FROM weekly_activity WHERE lessons<0 OR xp<0 OR stars<0` = 0).
  - `pastWeek`: `INSERT` řádku 151/en s `week_key` = klíč před 7 dny (spočítat v JS stejně jako ISO týden, nebo vzít z PHP: `php -r`), lessons 5 → `weeks[2].lessons===5`.
  - `cleanup`: `INSERT` řádku s `week_key='2000-W01'` → po dalším uložení zmizí.
  - `kidsNoXp`: dítě 153 uloží (role Dítě) `kids` s +1 lekcí v tématu a +3 hvězdami → v dětské třídě `weeks[3]` = `{lessons:1, stars:3}` a `!('xp' in weeks[3])`.
  - `export`: `auth.php?action=export` pro 151 obsahuje `tydenni_aktivita` s řádkem `course:'en'`.
  - `deleteAccount`: zavolat přímo `srma_weekly_forget` přes `delete_account` stubu není spolehlivé → ověřit `kids.php` delete dítěte (POST jako rodič 152, vzor v tKidsApi) → `SELECT count(*) FROM weekly_activity WHERE user_id=153` = 0.
  - Úklid na konci: smazat users 150–153, třídy učitele 150, řádky weekly_activity těchto uživatelů.
- [ ] **Step 2: Spusť** `cd testy && env ROLE= TOURDONE=1 TOURV=3 timeout 300 node run3.js tWeeklyApi.js` (s běžícím PHP serverem z run-all, nebo celou sadou) → FAIL.
- [ ] **Step 3: Implementuj** podle Interfaces a Global Constraints.
- [ ] **Step 4: Celá sada** → vše `rc=0 pe=0`.
- [ ] **Step 5: Commit** „Týdenní souhrn aktivity žáků pro učitele (server) + test“.

### Task 2: Tabulka učitele, Zásady, Novinky

**Files:**
- Modify: `app/04b-skolni-tridy.tsx` (`SchoolStudent.weeks?: { lessons: number; xp?: number; stars?: number }[]`; dospělá tabulka ~ř. 394: 4 sloupce za „Naposledy“ před „Úkol“; dětská tabulka ~ř. 353: 4 sloupce za „Hvězdičky“ před tématy), `app/18-dialogy.tsx` (Zásady), `app/05-novinky.tsx`
- Test: `testy/tWeeklyUi.js` + řádek `tWeeklyUi|ROLE=Učitel|` v `run-all.sh`

**Interfaces:**
- Consumes: `weeks` z `classes.php?action=students` (Task 1).

- [ ] **Step 1: Test `tWeeklyUi.js`** (apiHook podvrhne `overview` s jednou dospělou a jednou dětskou třídou a `students`): dospělý žák `weeks:[{lessons:0,xp:0},{lessons:1,xp:5},{lessons:3,xp:30},{lessons:5,xp:60}]` → v řádku žáka texty „–“, „1 lekce“, „3 lekce“, „5 lekcí“, „60 XP“; hlavičky „3 týdny zpět“, „tento týden“; poznámka „Týdny se počítají od 25. 11. 2026.“ je vidět (test běží před 23. 12. 2026 – jinak ji test nekontroluje: `if (new Date() < new Date('2026-12-23'))`). Dětská třída: `weeks[3]={lessons:2,stars:4}` → „2 lekce“, „4 ⭐“, a v řádku dítěte žádné „XP“. Při šířce 390 px stránka nescrolluje do strany (`document.documentElement.scrollWidth <= 390`; tabulka je v `overflow-x-auto`).
- [ ] **Step 2: Spusť → FAIL.**
- [ ] **Step 3: Implementuj** tabulky (bez `weeks` = sloupce nezobrazit, kvůli starému serveru). Zásady v `app/18-dialogy.tsx`: v řádku „Školní třídy“ doplnit do údajů „a týdenní souhrn za poslední 4 týdny (počet lekcí a XP)“ a do doby uložení „týdenní souhrn nejvýše 8 týdnů“; v odstavci o dětské třídě (ř. ~294) za „dokončené lekce“ doplnit „, i po týdnech za poslední 4 týdny“; v ř. ~335 „účinné od 25. 11. 2026 (doplněn týdenní přehled ve školních třídách; dříve kvízy pro malé, …)“. Novinky `v1.5`, datum dle dne nasazení, title „Přehled třídy po týdnech“, badge „Novinka“, highlights: „📅 Učitel u třídy vidí, kolik lekcí a XP každý žák udělal v posledních 4 týdnech.“ a „⭐ U dětských tříd lekce a hvězdičky po týdnech.“
- [ ] **Step 4: PASS + celá sada** (vč. tKidClasses, tSchool*, tTeacher*).
- [ ] **Step 5: Commit** zdrojů, pak build commit „Build: přehled třídy po týdnech“.
