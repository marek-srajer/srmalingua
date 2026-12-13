# Opakování na Cestě a v denním cíli – plán

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Karta „Opakování na dnes“ na Cestě, odznak u Trezoru a jednou denně započtení splněného opakování slovíček do denního cíle a série.

**Architecture:** Využije existující opakování slovíček (`dueReviewIds`, `startReview`, `handleReviewFinish` v `app/07-aplikace.tsx`, intervaly `REVIEW_INTERVALS`). Nové pole `reviewDoneDate` (po jazycích v `COURSE_FIELDS`) hlídá jedno započtení denně; započtení používá stejné `todayCompletedCount`/`lastLessonDate`/`streakUpdate` jako dokončená lekce.

**Tech Stack:** React 18 UMD (app/*.tsx jeden skript), Puppeteer testy (apiHook).

**Spec:** `docs/superpowers/specs/2026-11-25-opakovani-na-ceste-design.md`

## Global Constraints
- Započtení **jednou denně**: jen když po skončené relaci `dueReviewIds(u)` je prázdné a `u.reviewDoneDate !== dnes`; pak `todayCompletedCount` +1 (s nulováním podle `lastLessonDate` jako u lekce), `lastLessonDate = dnes`, `...streakUpdate(u, dnes)`, `reviewDoneDate = dnes`.
- XP beze změny (+1 za správně zopakované slovíčko, jak je dnes).
- Karta jen pro přihlášené (ne host) a jen když `reviewDue.length > 0` nebo `reviewDoneDate === dnes` (pak „✅ Dnešní opakování hotovo“). Texty: „🔁 Opakování na dnes“, „N slovíček“ (správný tvar: 1 slovíčko, 2–4 slovíčka, 5+ slovíček), tlačítko „ZOPAKOVAT“; oslava „Opakování splněno – počítá se do denního cíle“.
- Odznak s počtem `reviewDue.length` u položky Trezor v bočním panelu i spodní navigaci (jen > 0, jen přihlášení).
- Bez záznamu v Novinkách. Dětský režim beze změny. Chybovník beze změny.
- Nové CSS třídy jen pokud jsou v `public/tailwind.css`, jinak do `EXTRA_CSS` v `tools/retheme.py`.
- Celá sada `bash testy/run-all.sh "$PWD"` v popředí (nikdy čekací smyčka `until ! pgrep`): vše `rc=0 pe=0`, `testy/tc/*.err` po 5 řádcích; build „SEO stránky: 23“.

## Review Focus
1. Víc než 15 slovíček na dnes: první relace nezapočte (zbývají), druhá ano (test v Task 1).
2. Druhé opakování téhož dne (nová slovíčka přibyla ze Spoj dvojice) nezapočte podruhé (test v Task 1).
3. Série: včera lekce, dnes jen opakování → série +1; dnes už lekce → série se nemění, cíl +1 (test v Task 1).
4. Jiný jazyk (`?kurz=en`): `reviewDoneDate` platí po jazycích (test v Task 1).
5. Host nevidí kartu ani odznak (test v Task 1).

---

### Task 1: Karta, odznak a započtení opakování

**Files:**
- Modify: `app/07-aplikace.tsx` (`handleReviewFinish`, předání dat do Cesty, odznak v navigaci), `app/10-cesta.tsx` (karta u Chybovníku), `app/06-zaklad.tsx` (`COURSE_FIELDS` + `hydrateUserAccount`: `reviewDoneDate` jako řetězec `YYYY-MM-DD` nebo prázdný), `app/02-typy.tsx` (`UserAccount.reviewDoneDate?: string`)
- Test: `testy/tReviewCard.js` (apiHook, přihlášený uživatel s `wordReviews`/`masteredWordIds` z dneška a dřív) + řádek v `testy/run-all.sh`; varianta `LOGGEDOUT=1` pro hosta

**Interfaces:**
- Produces: `UserAccount.reviewDoneDate?: string`; Cesta dostane `reviewDueCount: number`, `reviewDoneToday: boolean`, `onStartReview: () => void`.

- [ ] **Step 1: Test `tReviewCard.js`:** `cardShown` – uživatel s 3 slovíčky k opakování vidí na Cestě „Opakování na dnes“ a „3 slovíčka“; `badge` – u Trezoru odznak „3“; `countsOnce` – dokončí relaci (všechno správně) → uložený postup (`progress.php` POST) má `todayCompletedCount` +1, `reviewDoneDate` = dnes, `streak` podle `streakUpdate`; karta ukazuje „Dnešní opakování hotovo“; druhá relace téhož dne (přidat nové due slovíčko) → `todayCompletedCount` se už nezvýší; `over15` – 20 slovíček: po první relaci (15) bez započtení, po druhé (5) započteno; `streakYesterday` – `lastLessonDate` = včera, `streak` 4 → po splnění 5; `streakToday` – dnes už lekce (`lastLessonDate` = dnes, `todayCompletedCount` 1) → `streak` beze změny, `todayCompletedCount` 2; `perCourse` – `?kurz=en` má vlastní `reviewDoneDate`; `guest` (LOGGEDOUT=1) – žádná karta ani odznak.
- [ ] **Step 2: Spusť → FAIL.**
- [ ] **Step 3: Implementuj** podle Global Constraints (vzor započtení: dokončení lekce v `app/07-aplikace.tsx` ~ř. 1220–1255 včetně oslavy cíle).
- [ ] **Step 4: PASS + celá sada** (vč. tFlow, tCrawl2, tTrezor*, tMatch).
- [ ] **Step 5: Commit** zdrojů, pak build commit „Build: opakování na Cestě“.
