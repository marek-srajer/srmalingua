# Měření průchodu lekcí – plán

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Anonymně zjistit, u které věty lidé lekci opouštějí, a ukázat to adminovi.

**Architecture:** Lekce při prvním zobrazení věty č. N a při vyčerpání srdíček pošle anonymní událost na `stats.php` (stejná cesta jako dnešní start/done). Server je sčítá po dnech v nové tabulce `lesson_steps`. Admin karta je zobrazí jako řádek „Průběh“.

**Tech Stack:** React 18 (TSX v `app/`), PHP + MariaDB (`public/api/stats.php`), testy Puppeteer (`testy/run-all.sh`).

**Spec:** `docs/superpowers/specs/2026-11-23-mereni-pruchodu-lekci-design.md`

## Global Constraints
- Žádný identifikátor uživatele, IP ani nová cookie; chyby měření se tiše ignorují (`.catch(() => undefined)`).
- Jen běžný režim lekce (`lessonMode === 'standard'`); nekonečné úrovně (`GEN_LESSON_RE`) se neměří.
- `step` 1–60 = došel k větě, `step` 0 = došla srdíčka; každá věta nejvýš 1× za spuštění lekce.
- Id úrovně se posílá stejně jako u start/done (němčina bez předpony, jinak `en-`/`es-`).
- Bez záznamu v Novinkách. Zásady (`app/18-dialogy.tsx`) doplnit.
- Nové Tailwind třídy nepoužívat (jen ty, které už v souboru jsou).
- Na server až po souhlasu Marka.

## Review Focus
- Restart po vyčerpání srdíček → věty 1… se nesmí započítat znovu (test v Task 2).
- Úvod lekce otevřený → krok 1 se pošle až po „Rozumím, začít“, ne dřív (test v Task 2).
- Admin karta bez dat o průběhu (starý server bez `steps`) → karta se vykreslí jako dřív, bez chyby (test v Task 3).
- Podvržený POST s `step: 999` nebo `gen-sec-1` → server odmítne (kontrola v Task 1).
- Lekce z editoru s víc než 60 větami → věty nad 60 se nepošlou (podmínka v Task 2).

---

### Task 1: Server – příjem a součty kroků

**Files:**
- Modify: `public/api/stats.php` (hlavička, `srma_stats_tables`, POST větev, GET výstup)

**Interfaces:**
- Produces: POST `{lesson, event: 'step', step: 1..60}` a `{lesson, event: 'hearts'}` → `{ok:true}`; GET navíc `steps: {lesson: string, step: number, hits: number}[]` (součty za období, `step` 0 = srdíčka).

- [ ] **Step 1:** Do `srma_stats_tables` přidat `CREATE TABLE IF NOT EXISTS lesson_steps (day DATE, lesson VARCHAR(40), step TINYINT UNSIGNED, hits INT UNSIGNED DEFAULT 0, PRIMARY KEY (day, lesson, step))`.
- [ ] **Step 2:** V POST větvi povolit `event` `step`/`hearts`; pro ně odmítnout `gen-…` a `step` mimo 1–60 (`srma_fail('Neplatná data.')`); zapsat `INSERT … ON DUPLICATE KEY UPDATE hits = hits + 1` přes `srma_stats_run`. `start`/`done` beze změny.
- [ ] **Step 3:** V GET přidat dotaz `SELECT lesson, step, SUM(hits) … GROUP BY lesson, step` (v `try`, aby chybějící tabulka nic nerozbila) a pole `steps` do odpovědi. Aktualizovat komentář v hlavičce souboru.
- [ ] **Step 4:** `php -l public/api/stats.php` → „No syntax errors“. Projít očima: `step: 999`, `step: 0` s `event: 'step'`, `lesson: 'gen-sec-1'` skončí `Neplatná data.`
- [ ] **Step 5:** Commit `Statistika: příjem kroků lekce (server)`.

### Task 2: Aplikace – posílání kroků

**Files:**
- Modify: `app/13-ukazka-statistika-procvicovani.tsx` (`trackLessonEvent`)
- Modify: `app/11-lekce.tsx` (`LessonView`: nová prop, dva efekty)
- Modify: `app/07-aplikace.tsx` (předání prop u `<LessonView>`)
- Create: `testy/tSteps.js`; Modify: `testy/run-all.sh` (řádek `tSteps||`)

**Interfaces:**
- Produces: `trackLessonEvent(lessonId: string, event: 'start' | 'done' | 'step' | 'hearts', step?: number): void`; `LessonView` prop `onProgress?: (event: 'step' | 'hearts', step?: number) => void`.

- [ ] **Step 1: Test `testy/tSteps.js`** – přihlášený uživatel (vzor `tHearts.js`, `tourDone`), `apiHook` sbírá těla POST na `stats.php` do pole. Otevře úroveň „1. …“, zavře úvod, 5× pošle špatnou odpověď (dojdou srdíčka), dá „znovu“. Výpis `STEPS` + aserce:
  - před „Rozumím, začít“ žádný `event:'step'`,
  - po něm přesně jeden `{lesson:'l1',event:'step',step:1}`,
  - po 5 chybách jeden `{lesson:'l1',event:'hearts'}`,
  - po restartu žádný další `step:1`.
- [ ] **Step 2:** `bash testy/run-all.sh "$PWD"` → `tSteps` hlásí false (nic se neposílá).
- [ ] **Step 3:** Rozšířit `trackLessonEvent` o `event` `'step' | 'hearts'` a volitelné `step` (posílá `{lesson, event, step}`).
- [ ] **Step 4:** V `LessonView` přidat `onProgress`. Efekt na `[exIndex, showIntro]`: když `!showIntro`, `exIndex + 1 <= 60` a `exIndex + 1 > sentRef.current`, zavolat `onProgress('step', exIndex + 1)` a uložit do `sentRef` (useRef, vynulovat při změně `lesson.id`). Efekt na `outOfHearts`: při změně na `true` zavolat `onProgress('hearts')`.
- [ ] **Step 5:** V `07-aplikace.tsx` předat `onProgress` jen když `lessonMode === 'standard' && !GEN_LESSON_RE.test(activeLesson.id)`: `(ev, step) => trackLessonEvent(activeLesson.id, ev, step)`.
- [ ] **Step 6:** `bash testy/run-all.sh "$PWD"` → `tSteps` vše true, ostatní testy `rc=0 pe=0`, typecheck 5/5/5.
- [ ] **Step 7:** Commit `Statistika: lekce posílá kroky a vyčerpání srdíček`.

### Task 3: Admin karta „Průběh“ + Zásady

**Files:**
- Modify: `app/14-admin-karty.tsx` (`StatsAdminCard`)
- Modify: `app/18-dialogy.tsx` (věta o anonymních souhrnech, ř. ~276)
- Modify: `testy/tAdminStats.js` nebo Create: `testy/tStepsAdmin.js` (ROLE=Admin) + řádek v `run-all.sh`

**Interfaces:**
- Consumes: GET `steps` z Task 1 (může chybět).

- [ ] **Step 1: Test** – `apiHook` vrátí `stats.php` s `rows:[{lesson:'l1',starts:13,completes:1}]` a `steps:[{lesson:'l1',step:1,hits:11},{lesson:'l1',step:2,hits:9},{lesson:'l1',step:0,hits:3}]`; v kartě musí být text obsahující `1→11`, `2→9`, `srdíčka 3`. Druhý běh bez `steps` → karta bez chyby (`pe=0`) a tabulka úrovní je vidět.
- [ ] **Step 2:** Spustit → false.
- [ ] **Step 3:** Pod tabulku úrovní přidat blok „Kde lidé lekci opouštějí“: pro každou úroveň (pořadí jako `rows`) s daty řádek `{lessonLabelForStats(id)}: spuštěno S · 1→a · 2→b · … · dokončeno D · srdíčka H` (srdíčka jen když > 0). Typ `data` rozšířit o `steps?`. Krátká vysvětlivka: „spuštěno se počítá už před úvodem lekce“.
- [ ] **Step 4:** Zásady: doplnit do věty „kolikrát byla daná úroveň za den spuštěna a dokončena“ → „…spuštěna a dokončena, do které věty se v ní došlo a kolikrát v ní došla srdíčka“.
- [ ] **Step 5:** Celé testy → vše `rc=0 pe=0`, typecheck 5/5/5.
- [ ] **Step 6:** Commit `Statistika: průběh lekcí v admin kartě, Zásady`.

### Task 4: Nasazení (po souhlasu)
- [ ] `bash tools/nasadit.sh porovnej vse` jen ukáže změněné soubory (čekám `app.js`, `index.html`, `api/stats.php`).
- [ ] Zeptat se Marka. Po souhlasu `nahraj`, ověřit živý web (hash, načtení bez chyb).
