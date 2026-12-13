# Učivo ze školy (SrmaLingua pro školáky) – návrh

Stav: návrh ke schválení (2. 12. 2026). Vizuál schválen Markem (varianta C, `.superpowers/brainstorm/…/skolni-rezim-c.html`).

## Proč
Žáci ZŠ a SŠ si doma procvičují přesně to, co právě probírají ve škole (minulý čas, předpřítomný čas…), a zároveň je to argument pro školy při oslovování („žáci si u nás procvičí, co probíráte“). Podklad pro témata a pořadí: `docs/msmt-jazyky/` (průměr z ŠVP 21 ZŠ, 21 gymnázií, 24 SOŠ).

## Cíle
- Samostatný **školní režim** („🎒 Učivo ze školy“) vedle celého kurzu A1–C1, principem jako dětský režim: žák si vybere **téma podle učiva**, ne úroveň na cestě.
- V1 jen **angličtina**.
- Vyzkoušet nejdřív na **test.srma.cz**, na ostrý web až po Markově „ok“.

## Mimo rozsah v1 (non-goals)
- Němčina a španělština (struktura s nimi počítá, obsah přijde potom).
- Slovíčkové okruhy (rodina, škola…) – později.
- Rozdělení podle ročníků (ročník je u tématu jen orientační popisek „obvykle 6. tř.“).
- Žádné změny celého kurzu, cesty ani dětského režimu.

## Anti-cíle (selhání, i kdyby to technicky fungovalo)
- Téma, které je poloprázdné nebo opakuje dokola stejných 10 vět.
- Věta, kterou nezkontroloval člověk, na ostrém webu.
- Žák se ve školním režimu „ztratí“ a neví, jak zpět do celého kurzu.

## Přístupy (vybráno C)
- A) Jen převzaté věty ze stávajících úrovní – rychlé, ale u části témat jen 10 vět.
- B) Všechny věty nové – nejpřesnější, ale ~700 vět ke kontrole.
- **C) Kombinace (Marek, 2. 12.)**: převzaté věty z úrovní + generátor vět, kde ho máme; kde je vět málo, dopíšu nové. Téma se zobrazí, až má aspoň 30 vět.

## Jak to bude fungovat (schválený vizuál C)
1. **Přepínač režimu** „🗺️ Celý kurz A1–C1 / 🎒 Učivo ze školy“ na obrazovce výběru jazyka a v Profilu. Volba se pamatuje v `localStorage` (`srma_mode`); odkaz `?ucivo` režim zapne, `?ucivo=<id-tématu>` otevře rovnou téma.
2. **Domov režimu**: mřížka témat ve skupinách (Časy / Další), u tématu „obvykle X. tř.“ a hvězdičky 0–3. Nahoře úkol od učitele, pokud je.
3. **Vlastní spodní lišta**: Témata · Opakování · Třída · Profil. Žádná cesta, Trezor, Pevnost, Komunita.
4. **Téma**: krátké vysvětlení (jak se tvoří, příklad v barevných blocích), 3 lekce po 10 větách, závěrečný test (10 vět napříč tématem). Lekce = stávající skládání vět z bloků (`LessonView`), chytáky z dat úrovní / generátoru.
5. **Hvězdičky**: lekce dokončená = ★, test bez chyby = ★★★ (jako u dětí). XP a denní limit jako dnes, připisují se ke kurzu angličtiny.
6. **Opakování**: stávající Chybovník (obsahuje i chyby z témat).
7. **Třída**: stávající školní třídy; učitel může třídě zadat **téma** jako úkol (`task_lesson = 'ucivo:<id>'`, obdoba `topic:` u dětských tříd); žákovi se ukáže nahoře jako 📌.
8. **Bez účtu**: úvodní stránka dostane kartu „Procvič si učivo ze školy“; první lekci každého tématu jde zahrát bez registrace (nic se neukládá, jako host u kvízu), pak výzva k registraci.

## Témata angličtiny v1 (zdroj vět)
Ročník = průměr ŠVP (`docs/msmt-jazyky/svp2-zs-anglictina.md`, gymnázia/SOŠ). „gen“ = generátor `generateSentenceSpecs` má vzorec → vět je dost.

| Téma | Obvykle | Převzaté úrovně (po 10 větách) | Generátor |
|---|---|---|---|
| Sloveso be (am/is/are) | 3. tř. | en1 | – (dopsat 20) |
| have got / has | 3.–4. | en4 | – (dopsat 20) |
| There is / There are | 3.–4. | en8 | – (dopsat 20) |
| can / can't | 3.–4. | en10 | can |
| Přítomný čas prostý | 4.–5. | en2, en3, en6, en7, en9 | svo, neg, q |
| Přítomný čas průběhový | 5. | en11 | cont |
| Minulý čas prostý | 6. | en12, en13, en15 | past, didq |
| Minulý čas slovesa be (was/were) | 6. | en14 | – (dopsat 20) |
| going to | 6. | en16 | going |
| will | 7. | en17 | will |
| Stupňování přídavných jmen | 7. | en18 | – (dopsat 20) |
| must / have to / should | 7. | en19 | should |
| Předpřítomný čas | 8. | en20, en23 | never |
| Minulý čas průběhový | 8. | en21 | pastcont |
| 1. kondicionál (If…, will) | 9. | en22 | cond1 |
| Trpný rod | 9. / SŠ | en26, en27 | – (dopsat 10) |
| used to | SŠ | en28 | used |
| Vztažné věty (who, which, that) | SŠ | en25 | – (dopsat 20) |
| 2. kondicionál | SŠ | en31 | cond2 |
| Nepřímá řeč | SŠ | en33 | – (dopsat 20) |
| Předminulý čas | SŠ | en35 | – (dopsat 20) |
| 3. kondicionál | SŠ | en32 | – (dopsat 20) |

12 témat má věty hned (převzaté + generátor nebo ≥ 30 převzatých); 10 témat potřebuje dopsat 10–20 vět (celkem ~190 nových vět). Ty se zobrazí až po kontrole člověkem (Korektor / Marek) – do té doby jen na test.srma.cz.

## Další jazyk rychle a bez komplikací (požadavek Marka 2. 12.)
- Celý školní režim (`app/20-ucivo.tsx`, server, testy) je **na jazyku nezávislý** – nesmí obsahovat nic anglického natvrdo (žádná id úrovní, vzorce, texty o angličtině).
- Jazyk = jen data v `kurzy/<id>.tsx`: pole `SCHOOL_TOPICS` (téma: id, název, skupina, ročník, vysvětlení, převzaté úrovně, vzorce generátoru – volitelné, nové věty). Prázdné pole = jazyk se ve školním režimu nenabízí.
- Přidání němčiny/španělštiny tedy znamená: doplnit `SCHOOL_TOPICS` v `kurzy/de.tsx` / `es.tsx` (témata a ročníky už jsou v `docs/msmt-jazyky/svp2-*`), nic dalšího. Generátor je volitelný – téma bez něj prostě potřebuje ≥ 30 vět.
- Postup, statistika a zadání třídě mají jazyk v klíči (`data.ucivo.<jazyk>`, `ucivo-<jazyk>-<téma>`), takže další jazyk nic nepřepisuje.
- Test `tUcivoLang`: druhý jazyk se dvěma zkušebními tématy se zobrazí a hraje bez úprav kódu režimu.

## Data a server
- Témata jsou data kurzu: `SCHOOL_TOPICS` v `kurzy/en.tsx` (id, název, skupina, ročník, vysvětlení, id převzatých úrovní, vzorce generátoru, nové věty). `kurzy/de.tsx` a `es.tsx` dostanou prázdné `SCHOOL_TOPICS = []` (build bere stejná jména ze všech kurzů).
- Postup: `data.ucivo = { en: { <idTématu>: { l: [hotové lekce], stars: 0–3 } } }` v `users.data`; `progress.php` ho slučuje jen „nahoru“ (starší zařízení nesmí ubrat – stejně jako `kids`), max. 50 témat na jazyk.
- Statistika témat (anonymní, jako `lesson_stats`) s předponou `ucivo-`.
- Zásady (GDPR): nové pole postupu je ve stejném `users.data`, nová tabulka ani třetí strana nevzniká → Zásady beze změny (ověřit při implementaci).

## Rozhodnutí po kontrole návrhu (2. 12.)
- **Účet: jen běžný účet** (pod 15 let se souhlasem rodiče, jak to aplikace už umí), plus host bez účtu (první lekce tématu). Dětské profily (`Dítě`) školní režim nemají (rozhodnutí Marka).
- **Nové věty kontroluje Marek** (rozhodnutí Marka). Téma s novými větami má v `SCHOOL_TOPICS` příznak `overeno: false`; takové téma se zobrazí jen na test.srma.cz (a Adminovi), na ostrém webu až po Markově „ok“ k tématu (pak `overeno: true`). Marek věty projde přímo hraním tématu na testu; k tomu dostane seznam nových vět po tématech.
- Generované věty (generátor) se berou stejně jako dnes v nekonečných úrovních na ostrém webu – nekontrolují se jednotlivě. *(moje rozhodnutí)*
- Lekce 1–3 a test mají **pevné věty** (sestavené jednou, generátor s pevným semínkem podle id tématu) → stabilní id vět pro postup i Chybovník. Po dokončení tématu tlačítko „Procvičit znovu“ s novými generovanými větami (neukládá hvězdičky). *(moje rozhodnutí)*
- Hvězdičky: ★ za každou dokončenou lekci (0–3); test ≥ 8/10 = téma „Hotovo“ (zelená dlaždice). Test není povinný. Server slučuje „nahoru“ (max). *(moje rozhodnutí)*
- Opakování = stávající Chybovník kurzu (věty z témat v něm jsou se stejným id; oddělovat je zvlášť nemá v1 smysl). *(moje rozhodnutí)*
- Zadání tématu třídě jen u tříd pro starší se stejným jazykem; dětské třídy (`en-deti`) ho nemají. Žák mimo školní režim uvidí 📌 v části Třída; klik přepne do režimu a otevře téma. *(moje rozhodnutí)*
- Host (bez účtu) vidí vysvětlení a první lekci; anonymní statistika hostů s předponou `ucivo-`. *(moje rozhodnutí)*

## Kde v kódu
- Nový `app/20-ucivo.tsx`: domov režimu, téma, lišta, přepínač; lekci skládá z převzatých `LESSONS_DATA` + `getGeneratedLevelSpecs`-podobného výběru pro dané vzorce.
- `app/09-navigace-a-prihlaseni.tsx` (výběr jazyka, úvodní karta), `app/15-profil.tsx` (přepínač), `app/07-aplikace.tsx` (směrování do režimu).
- `classes.php` + `app/04b-skolni-tridy.tsx`: zadání tématu třídě.
- Nové třídy CSS → `EXTRA_CSS` v `tools/retheme.py`.

## Testy
- tUcivoHome (přepínač, mřížka, `?ucivo`), tUcivoLesson (lekce z tématu, hvězdičky, uložení), tUcivoGuest (bez účtu jen 1. lekce), tUcivoProgress (server: starší zařízení neubere), tUcivoTask (zadání tématu třídě).

## Postup nasazení
build → testy → commit → `bash tools/test-web.sh nahraj` → Marek zkouší na test.srma.cz → po „ok“ `tools/nasadit.sh nahraj`. Novinky se nepřidávají (pokyn Marka).

## Nechávám na stavitele
- Přesné texty vysvětlení u témat (krátké, česky, tykání).
- Jak přesně rozdělit převzaté věty do 3 lekcí a jak míchat generátor.
- Vzhled v rámci schváleného vizuálu.
