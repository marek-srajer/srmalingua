# Měření průchodu lekcí (kde lidé lekci opouštějí)

Stav: schváleno Markem (23. 11. 2026)

## Proč
Lekci l1 v němčině za 30 dní 13× spustili a jen 1× dokončili (angličtina en1: 5 / 4). Dnešní statistika zná jen „spuštěno“ a „dokončeno“, takže nevíme, kde lidé odcházejí: v úvodu, u poslechu (3. věta), po vyčerpání srdíček, nebo jinde. Nejdřív chceme fakta, l1 se zatím nemění. Podle výsledků se pak l1 zlehčí.

## Cíle
- Pro každou úroveň vědět, kolik lidí došlo k 1., 2., … poslední větě, a kolikrát lekce skončila na srdíčkách.
- Admin to uvidí v kartě „Návštěvnost a statistika úrovní“ v Profilu.

## Mimo rozsah
- Žádné změny lekce l1 ani jiné lekce.
- Žádné sledování konkrétních lidí.

## Nesmí se stát
- Uložit cokoli, co pozná uživatele (účet, IP, cookie navíc). Stejná pravidla jako u dnešní statistiky.
- Zpomalit lekci nebo ukázat chybu, když měření selže (chyby se tiše ignorují, jako dnes).

## Způsoby (zvážené)
1. **Ozvat se u každé nové věty (vybráno).** Když se v lekci poprvé objeví věta č. N, pošle se anonymní „došel k N“. Odchod pak poznáme z rozdílu mezi čísly. Spolehlivé, funguje i při zavření okna.
2. Ozvat se jen při odchodu (zavření okna / tlačítko Zpět). Méně požadavků, ale prohlížeče zprávu při zavření karty často nepošlou, hlavně na mobilu → data by chyběla právě u těch, kdo odejdou.
3. Ukládat celý průchod v datech účtu. Odmítnuto: týkalo by se konkrétních lidí a hosté nemají účet.

## Jak to bude fungovat
- **Aplikace (`app/11-lekce.tsx` + `trackLessonEvent` v `app/13-…`):** v běžném režimu lekce (ne test úrovně, rozřazovací test, opakování) se při prvním zobrazení věty č. N pošle `{lesson, event: 'step', step: N}`. Každé číslo nejvýš jednou za spuštění lekce (opakování po vyčerpání srdíček se nepočítá znovu). Když dojdou srdíčka, pošle se `{lesson, event: 'hearts'}`.
- Nekonečné úrovně (`gen-…`) se neměří, jejich věty se pokaždé liší.
- **Server (`public/api/stats.php`):** nová tabulka `lesson_steps (day, lesson, step, hits)`, založí se sama jako ostatní statistiky. `step` 1–60 = došel k větě, `step` 0 = došla srdíčka. Platí stávající ochrana 300 záznamů za den na relaci prohlížeče. GET pro admina vrátí i tyto součty.
- **Admin (`app/14-admin-karty.tsx`):** pod tabulkou úrovní řádek „Průběh“ u úrovní, které mají data, např. `l1: spuštěno 13 · 1→11 · 2→9 · 3→4 · … · 10→1 · dokončeno 1 · srdíčka 3`.
- Poznámka: „spuštěno“ se počítá už před úvodem lekce, „1→“ až u první věty. Rozdíl = lidé, kteří odešli z úvodu.

## Moje rozhodnutí (Claude) – zkontroluj
- Měří se všechny kurátorované úrovně ve všech jazycích, ne jen l1 (stejná práce, víc užitku).
- **Zásady ochrany údajů** (`LegalModal`, `app/18-dialogy.tsx`): doplnit, že počítáme i „do které věty se v úrovni došlo a zda došla srdíčka“ – stále bez identifikátoru uživatele.
- **Novinky:** bez záznamu (rozhodnutí Marka 23. 11. 2026 – uživatel nic nevidí).
- Postup: build, testy, commit, pak se zeptám před nahráním na server.

## Pro stavitele
- Přesné místo v `LessonView`, kde se mění index věty, a vzhled řádku v admin kartě.
- Rozšířit regulární výraz povolených událostí v `stats.php` o `step` a `hearts`.
