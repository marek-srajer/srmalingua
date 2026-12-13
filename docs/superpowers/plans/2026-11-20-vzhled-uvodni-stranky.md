# Nový vzhled úvodní stránky Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Přestavět rozložení úvodní stránky podle schváleného plátna, zkrátit zdvojené popisky a nechat značku v aplikaci jen jednou.

**Architecture:** AuthView (`app/09-navigace-a-prihlaseni.tsx`) dostane nový obal a sekce; vnitřek formuláře (přihlášení, registrace, ověření e-mailu, obnova hesla, host) se nemění. Ukázka věty (`TryDemo` v `app/13-ukazka-statistika-procvicovani.tsx`) dostane barvy slovních druhů. Barvy přes stávající Tailwind třídy, které `tools/retheme.py` převádí na design systém; chybějící třídy do `tools/srma-extra.css`.

**Tech Stack:** React 18 (TSX, jeden balík přes build-production.py), Tailwind (předkompilovaný + srma-extra.css), testy Puppeteer v /home/claude/t (`node run3.js tX.js`).

**Spec:** `docs/2026-11-20-vzhled-uvodni-stranky-design.md`

## Global Constraints
- Texty česky, tykání; žádná emoji v nové úvodní stránce; sociální sítě jako textové odkazy.
- Žádná nová tvrzení: výslovnost = syntéza prohlížeče; počty lekcí brát z `LESSONS_DATA.length`.
- Mobil 390 px bez vodorovného posouvání; tmavý režim musí fungovat.
- VOP a GDPR popisky beze změny.
- Novinky se nepíšou.

## Review Focus
1. Registrace s ověřením e-mailu (pendingEmail) – po odeslání kódu se musí zobrazit pole pro kód, ne nový hero.
2. Odkaz `?kviz=KÓD` u nepřihlášeného – okno kvízu se otevře hned.
3. Pozvánka od kamaráda (inviterName) – banner zůstane vidět nad hlavní částí.
4. „Začít zdarma“ přepne formulář na registraci a posune k němu; „Vyzkoušet bez účtu“ = host.
5. Tmavý režim a angličtina/španělština (?kurz=en/es) – příklady kartiček a počet lekcí podle kurzu.

---

### Task 1: Úvodní stránka (AuthView + TryDemo)
**Files:** Modify `app/09-navigace-a-prihlaseni.tsx` (render AuthView ř. 547–1075), `app/13-ukazka-statistika-procvicovani.tsx` (SOCIAL_LINKS, DEMO_SENTENCES, TryDemo), `tools/srma-extra.css`.
**Interfaces:** `DEMO_SENTENCES[l].pos: ('n'|'v'|'a')[]` souběžně s `correct`+`extra`; `SOCIAL_LINKS: [name, href][]`.
- [ ] Horní lišta: logo + název vlevo; vpravo textové odkazy Novinky, Nahlásit chybu, přepínač tmavého režimu (aria-label), „Přihlásit se“ (posun k formuláři), podpora jen když je zapnutá.
- [ ] Hero: h1 „Skládej věty. Nauč se německy, anglicky nebo španělsky.“, odstavec „{vocabTotal()} nejdůležitějších slovíček…“, tlačítka „Začít zdarma“ (setIsRegistering(true)+scroll) a „Vyzkoušet bez účtu“ (handleGuestStart), věta „Zdarma, bez reklam a bez sledovacích cookies.“; vpravo TryDemo s barevnými kartičkami.
- [ ] Pruh „Tři barvy ti ukážou, kam které slovo ve větě patří“ s příklady podle `ACTIVE_COURSE`.
- [ ] Sekce „Od první věty v kavárně po C1“ + kolečka A1–C1 + `{LESSONS_DATA.length} lekcí`.
- [ ] Sekce účtu: vlevo text + QuizCodeCard, vpravo stávající karta formuláře (beze změny vnitřku). Při `pendingEmail` sekce „Tři barvy“ a úrovně zůstávají, formulář ukáže zadání kódu.
- [ ] Patička: přehledy, sociální sítě textem, VOP/GDPR.
- [ ] Test `tLanding.js`: desktop + 390 px, de/en/es, světlý/tmavý: bez vodorovného posouvání, h1 obsahuje „Skládej věty“, žádné emoji v hlavní části, „Začít zdarma“ zobrazí registraci, „Vyzkoušet bez účtu“ spustí hosta, ukázka věty vyhodnotí správnou odpověď; `?kviz=123456` otevře kvíz; pozvánka se zobrazí.

### Task 2: Popisky bez závorek
**Files:** `app/15-profil.tsx:225,246,254,303`, `app/07-aplikace.tsx:1733,1905`, `app/11-lekce.tsx:642,749,783,811-812`, `app/09-navigace-a-prihlaseni.tsx:860`.
- [ ] Nahradit podle plátna (Tmavý režim; Klidný režim; tlačítko Zapnout / Vypnout; Denní cíl; Chybovník; Větný vzorec; „Klidný režim je zapnutý“). Ostatní věty beze změny.
- [ ] Test: Profil neobsahuje „(Dark Mode)“, „(Nekonečno životů“, „(Tempo výuky)“; lekce neobsahuje „(Trénink chyb)“.

### Task 3: Značka jen jednou
**Files:** `app/07-aplikace.tsx:1700-1722` (hlavička), `:1805-1815` (karta v menu).
- [ ] Hlavička bez podnadpisu; štítek role jen pro Helfer, Korektor, Editor, Admin.
- [ ] Smazat kartu se značkou v bočním menu.
- [ ] Test: Uživatel nemá štítek „Uživatel“ v hlavičce, Admin ano; v menu jedna značka.

### Task 4: Ověření a nasazení
- [ ] Build, check_classes, typecheck de/en/es, tCrawl2 (role × kurzy), tLanding, tFlow.
- [ ] Nasadit app.js/index.html/tailwind.css diffem, ověřit naživo (snímek obrazovky úvodní stránky v obou velikostech), archiv na Mac.
