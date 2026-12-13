# Dialogy ze života v angličtině: nadabované + víc scén – návrh (4. 12. 2026)

## Proč
Marek chce, aby se lidé učili věty, které opravdu použijí, a aby to znělo živě – nadabované, ne hlasem prohlížeče. Pro dospělou část aplikace.

## Výchozí stav
V aplikaci už jsou „Dialogy ze života“ (`app/19n-dialogy.tsx`, od 28. 11.): 4 scény v de/en/es, kartička na Cestě (jen přihlášení), partner mluví syntézou prohlížeče, žák skládá repliky z kartiček (+1 kartička navíc), +10 XP za scénu, fajfka jen do zavření karty.

## Co (rozhodl Marek)
- Navázat na stávající Dialogy, žádná nová sekce (Marek 4. 12.).
- Zatím **jen angličtina**. Němčina a španělština beze změny.
- Žák dál **skládá repliky z kartiček** (doporučení Claude, Marek přijal).
- **Nadabovat**: partner i správná replika žáka hrají nahrávky ze Speka.
- **6 nových anglických scén** → celkem 10, úroveň A1–A2.

## Jak (rozhodnutí Claude – opravitelná)
- Nové scény: kavárna, hotel, cesta (ptám se na cestu), letiště, seznámení, telefonát. Texty autorské, 6 řádků (3 partner, 3 žák), každá replika žáka má kartičku navíc, která nesmí dát platnou větu.
- Hlasy: partner a žák dva různé anglické hlasy Speka (jako u dětských nahrávek: cartesia, m4a přes afconvert). Soubory `public/audio/dialogy/en/<scéna>-<řádek>.m4a` (řádek od 0). Build už kopíruje celé `public/audio`.
- Přehrávání: když kurz je `en`, hraje se nahrávka; když chybí nebo selže, hlas prohlížeče (jako dnes). Kartičky po kliknutí dál čte prohlížeč (jednotlivá slova se nenahrávají).
- Partner přejde k žákovi až po dohrání nahrávky (ne pevně po 1,2 s), jinak by se nahrávky překrývaly.
- Test: rozšířit `testy/tDialogs.js` (en: 10 scén, přehrává se `audio/dialogy/en/…m4a`).
- Novinky: nepsat (stálý pokyn). Nasazení: test.srma.cz, pak ostrý web se souhlasem.

## Ne-cíle
Výběr ze 3 replik, nová sekce, nahrávky pro de/es, ukládání fajfek, rozpoznávání řeči.
