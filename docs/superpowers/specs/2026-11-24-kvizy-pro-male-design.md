# Kvízy pro malé – návrh

Schváleno Markem v konverzaci 24. 11. 2026 („ano sedí, sepiš návrh“).

## Proč
Učitel dětské třídy („Angličtina pro malé“, kurz `en-deti`) chce děti z 2.–4. třídy vyzkoušet jako v Kahootu: každé dítě na svém tabletu, otázky na tabuli. Chce taky poslat kvíz jako domácí úkol odkazem, e-mailem nebo přes Bakaláře. Dnes dětské třídy kvízy nemají: `quiz.php enter` dítě odmítne a `classes.php assign_quiz` vrací u dětských tříd 400.

## Cíle
- Učitel vytvoří kvíz pro malé ze hotového tématu jedním klepnutím a může ho upravit (otázky přidat, ubrat, vyměnit slovo a obrázky).
- Kvíz jde spustit živě (tabule a tablety) i „na doma“ (odkaz `?kviz=KÓD`, 7 dní), stejně jako dnešní kvízy.
- Hrát může host s přezdívkou i dítě s dětským profilem. Dítě s profilem se připojí bez psaní přezdívky, výsledek se uloží k němu, dostane hvězdičky a učitel ho vidí ve třídě (kvíz jde dětské třídě zadat).
- Otázku zvládne dítě, které čte jen málo: anglické slovo se přečte nahlas a dítě klepne na obrázek.

## Mimo rozsah
- Jiné typy otázek pro děti (psaní, poslech vět, obrázek → slovo).
- Kvízy pro malé v jiném jazyce než angličtina (dětský obsah je zatím jen `KIDS_COURSES.en`; návrh má jít rozšířit stejně jako `KIDS_COURSES`).
- Vlastní obrázky učitele (jen sada `KID_PICS` z aplikace).
- Změny dospělých kvízů.

## Anti-cíle
- Nic, co by o dětech ukládalo víc, než je nutné. Host: jen přezdívka a výsledek u hry, jako dnes. Dítě s profilem: navíc vazba výsledku na profil (už dnes existuje sloupec `quiz_players.user_id`).
- Žádné externí služby ani nové knihovny (CSP `'self'`).
- Dospělé kvízy, odkazy `?kviz=` a živé hry se nesmí změnit.

## Přístupy
1. **Rozšířit dnešní kvízy (vybráno).** Kvíz dostane kurz `en-deti` a otázky typu „obrázek“. Využije se všechno, co už je: kód, živá tabule, „na doma“, výsledky, export, zadání třídě.
2. Samostatný dětský kvízový modul: zdvojil by kódy, tabuli, výsledky i zabezpečení. Zamítnuto.
3. Kvíz jen z tématu bez úprav: méně práce, ale Marek chce i vlastní úpravy („obojí“). Zamítnuto.

## Co Marek rozhodl
- Každé dítě odpovídá na svém tabletu, jako v Kahootu. Tabule ukazuje otázku a pořadí.
- „Na doma“ odkazem (e-mail, Bakaláři), jako dnešní kvízy.
- Hrát může host s přezdívkou i dítě s profilem.
- Otázky: hotový kvíz z tématu, který jde upravit.

## Návrh

### Otázka pro malé
- Zadání `p` = anglické slovo (např. `dog`). Odpovědi `o` = 2–4 id obrázků z `KID_PICS` (např. `["dog","cat","cow"]`), `c` = index správného. Rozlišení typem `k: 'pic'` u otázky. Kvíz s kurzem `en-deti` má všechny otázky typu `pic` (server to vynutí: id obrázků musí být v seznamu povolených id a správný obrázek musí patřit ke slovu podle dětského obsahu, tj. slovo i obrázek pocházejí ze stejné položky `KidWord`).
- Výchozí čas na odpověď 30 s.
- Hráč (tablet): velké slovo, tlačítko 🔊 (přečte slovo hlasem `en-GB` přes `speakGerman` / stejnou cestu jako dětský režim) a mřížka 2×2 velkých obrázků bez textu. Slovo se přečte samo při zobrazení otázky.
- Tabule (živě): slovo, obrázky odpovědí a 🔊; slovo se přečte při přepnutí na další otázku.

### Vytvoření kvízu
- V Učitelském profilu tlačítko „＋ Kvíz pro malé“: výběr tématu z `KIDS_COURSES.en.topics` → vygeneruje 8 otázek (každé slovo tématu jednou, 3 odpovědi: správný obrázek + 2 jiné z téhož tématu, náhodné pořadí) a otevře editor.
- Editor pro malé: seznam otázek; u otázky výběr slova (ze všech témat) a 2–3 špatných obrázků; přidat/ubrat otázku (1–40 jako dnes); název kvízu (výchozí = název tématu).
- V seznamu „Moje kvízy“ se kvíz pro malé označí (např. „🧸 Pro malé“) místo vlajky jazyka.
- Úroveň (`level`) kvízů pro malé = `A1` (sloupec je povinný; v UI se pro malé nezobrazuje).

### Hraní
- Host: kód (nebo `?kviz=`), přezdívka, hraje. Beze změny toku.
- Dítě s profilem (role Dítě, přihlášené): v dětském režimu na kartě kódu („Mám kód od paní učitelky“) zadá i kód kvízu (6 číslic) → vstoupí do hry bez přezdívky (přezdívka = `kidName`), hra běží uvnitř dětského režimu. `quiz.php enter` pustí dítě jen do her s kurzem `en-deti`; do dospělých kvízů dál 403.
- Na konci: obrazovka s hvězdičkami (počet správných odpovědí, nejvýš 3 hvězdičky za kvíz – stejně jako lekce), hvězdičky se připíšou do `data.kids.stars` běžným uložením dětského postupu. Hvězdičky za jednu hru jen jednou.
- Dítě s profilem, které hraje přes odkaz `?kviz=` přihlášené, dostane stejný tok.

### Třída
- `classes.php assign_quiz` povolí u dětských tříd kvíz s kurzem `en-deti` (a jen ten); u dospělých tříd dál jen kvíz ve stejném jazyce a nikdy `en-deti`.
- Učitel v dětské třídě uvidí u žáků sloupec Kvíz (✅/⏳) stejně jako u dospělých tříd; dítě uvidí na domovské obrazovce „Kvíz od učitele“ s tlačítkem, které hru otevře.

### Server a data
- `quizzes.course` a `quiz_games.course` jsou dnes `VARCHAR(5)` → rozšířit na `VARCHAR(10)` stejnou bezpečnou migrací jako `school_classes.course` (jen když je typ `varchar(5)`).
- `SRMA_QUIZ_COURSES` doplnit o `en-deti`. Validace otázek podle kurzu (pic pro `en-deti`, text jinak).
- Seznam povolených dvojic slovo–obrázek musí znát server (pro validaci): krátký seznam v PHP vedle `SRMA_KIDS_TOPICS`, s testem, že se shoduje s `KIDS_COURSES.en` v `app/19b-deti-obsah.tsx`.
- Dítě v kvízu: `quiz_players.user_id` = id dítěte. Učitel u hry vidí jen přezdívky a body jako dnes.

### Texty
- Zásady: u dětských profilů doplnit, že když dítě s profilem hraje kvíz od učitele, uloží se k němu výsledek (body, správné odpovědi) a učitel ho vidí; host jen přezdívku jako u ostatních kvízů.
- Novinky: nový záznam (Kvízy pro malé: obrázkový kvíz jako Kahoot, na tabuli i na doma odkazem, dítě s profilem dostane hvězdičky).
- CLAUDE.md: odstavec u Kvízů / Dětských profilů.

## Upřesnění po kontrole (moje rozhodnutí, Marek je může změnit)
- **Jméno dítěte na tabuli:** dítě s profilem vystupuje pod svou přezdívkou `kidName` i na živé tabuli. Je to stejné jméno, které učitel vidí ve třídě, a rodič ho volí jako přezdívku. Spolužáci ve třídě se znají.
- **Kde dítě uvidí kvíz od učitele:** `classes.php overview` vrátí i u dětské třídy `member.quiz` (kód, název, zda je otevřený), stejně jako u dospělých. Domovská obrazovka dítěte z toho ukáže „Kvíz od učitele“. Žádný nový endpoint v `kids.php`.
- **Výmaz a export:** smazání dítěte (rodič v `kids.php`, výmaz účtu rodiče, Admin) musí smazat i jeho `quiz_players` / `quiz_answers` (sdílená funkce v `db.php` ~ř. 599 maže podle `user_id` – ověřit, že ji volají všechny cesty výmazu dítěte). Export rodiče u dítěte uvede i výsledky kvízů (název kvízu, body, správně/celkem, datum).
- **Hvězdičky:** podíl správných odpovědí – vše správně = 3, aspoň polovina = 2, jinak 1 (0 správných = 0). Za jednu hru jen jednou: v `data.kids.quizzes` se drží id odměněných her (nejvýš posledních 30).
- **Stejné slovo u dvou obrázků:** `orange` je barva i ovoce. Špatná odpověď nesmí být obrázek, jehož slovo je stejné jako slovo otázky (hlídá editor i server).
- **Čísla mají 10 slov:** kvíz z tématu má tolik otázek, kolik slov má téma (Čísla 10, ostatní 8).

## Co je na staviteli
- Přesný vzhled editoru a obrazovek (držet styl dětského režimu: velké obrázky, málo textu).
- Rozdělení kódu do souborů (pravděpodobně `app/04c-kvizy.tsx` a nový `app/19e-deti-kvizy.tsx`).
- Jak přesně vložit hru do `KidApp` (přes stávající `QuizPlayModal` s režimem pro malé, nebo vlastní obrazovku).
