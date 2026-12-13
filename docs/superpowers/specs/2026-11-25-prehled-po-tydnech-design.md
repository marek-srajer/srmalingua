# Přehled třídy po týdnech – návrh (malá změna)

## Proč
Učitel dnes u třídy vidí jen celkové součty (XP, série, poslední den, počet lekcí, úkol, kvíz). Chce jednou týdně poznat, kdo pracuje a kdo vypadl, aby mohl pochválit nebo popostrčit. Marek schválil variantu A 25. 11. 2026.

## Možnosti
- **A) Sloupce v tabulce žáků – poslední 4 týdny (vybráno):** trend je vidět na první pohled.
- B) Přepínač týdne nad tabulkou: přehlednější na mobilu, ale bez trendu.
- C) Pondělní e-mail učiteli: víc práce, limity e-mailů; jde přidat později nad stejnými daty.

## Návrh
- **Data:** nová tabulka `weekly_activity` (user_id, course, week_key ve tvaru `srma_week_key()`, lessons, xp, stars; primární klíč user+course+týden). Zapisuje ji `progress.php` při uložení postupu: přírůstek dokončených lekcí a XP v aktivním kurzu (stejně jako `srma_guild_add_xp` z `$gainTop`), u dítěte přírůstek lekcí a hvězdiček (`data.kids`). Přírůstky jen kladné. Starší než 8 týdnů se mažou.
- **Server:** `classes.php?action=students` přidá každému žákovi pole `weeks`: 4 položky od nejstaršího po tento týden, každá `{lessons, xp}` (dospělí) nebo `{lessons, stars}` (děti) pro kurz třídy.
- **Obrazovka:** v tabulce žáků učitele čtyři sloupce „3 týdny zpět · před 2 t. · minulý · tento týden“; v buňce počet lekcí (správný tvar: 1 lekce, 2–4 lekce, 5+ lekcí), pod ním menším písmem XP (u dětí ⭐). Nula = „–“. Pod tabulkou poznámka „Týdny se počítají od 25. 11. 2026“ (jen dokud nejsou 4 týdny dat – stačí napevno do konce prosince, pak smazat). Tabulka se na mobilu posouvá do strany jako dnes.
- **Zásady:** doplnit, že se ukládá týdenní souhrn aktivity (lekce, XP/hvězdičky) po dobu 8 týdnů a vidí ho učitel třídy. Export účtu ho obsahuje, výmaz účtu ho maže.
- **Novinky:** krátký záznam pro učitele.
- Žák ani rodič nové sloupce nevidí; dětem se neukazují žádné XP.

## Mimo rozsah
Pondělní e-mail (C), grafy, data před nasazením, přehled po týdnech pro samotného žáka.

## Na staviteli
Přesný vzhled buněk, název nové tabulky, testy (přírůstky jen kladné, jiný kurz se nepočítá do třídy, děti bez XP, mazání po 8 týdnech, export/výmaz).
