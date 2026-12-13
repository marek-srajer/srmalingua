# Nový vzhled úvodní stránky, popisky a hlavička

Schváleno uživatelem (Marek) 20. 11. 2026 podle plátna
https://claude.ai/artifact/Jgm49nqgP2cZk2Wfpyj2bP („libí se mi to, aplikuj to“).

## Proč
Aplikace nemá působit jako „AI slop“. Člověk, který ji poprvé otevře, si má říct
„jé, to vypadá hezky“. Texty jsou v pořádku, problém je ve vzhledu.

## Cíle (body 5, 6, 7 z prohlídky)
- **5 – Úvodní stránka (AuthView):** nadpis s jasným slibem vlevo a ukázka skládání věty
  vpravo (na mobilu pod sebou). Místo čtyř karet s ikonami pruh „Tři barvy…“ se skutečnými
  kartičkami. Řada úrovní A1–C1 jako kolečka z Cesty. Registrace a kód od učitele níž.
  Zelený pruh „💚 100% zdarma“ nahradí nenápadná věta. Sociální sítě jako textové odkazy
  bez emoji. Ovládání nahoře jako textové odkazy.
- **6 – Popisky bez zdvojení v závorce:** Tmavý režim, Klidný režim, Chybovník, Denní cíl,
  Větný vzorec (nápověda) a „Klidný režim je zapnutý“. VOP a GDPR zůstávají.
- **7 – Značka jen jednou:** v hlavičce aplikace logo a název bez podnadpisu. Štítek role
  jen pro tým. Karta se značkou v bočním menu zmizí.

## Mimo rozsah
Emoji v aplikaci obecně, karty a barvy tlačítek uvnitř aplikace (body 1–4), texty lekcí.

## Nesmí se rozbít
Přihlášení, registrace s ověřením e-mailu, obnova hesla, host, pozvánka od kamaráda,
kvíz na kód (i z odkazu ?kviz=), ukázka věty (vede do první lekce), tmavý režim,
podpora (když je zapnutá), přepínání jazyka kurzu, SEO texty a odkazy na přehledy,
přístupnost (skutečná tlačítka a odkazy, popisky polí), mobil 390 px bez přetékání.

## Přístupy
1. **Přestavět rozložení AuthView a nechat vnitřek formuláře beze změny (zvoleno).**
   Nejmenší riziko: logika přihlášení se nedotkne, mění se jen obal a sekce kolem.
2. Nová samostatná stránka místo AuthView: víc práce a riziko, že se ztratí některý
   z toků (ověření e-mailu, pozvánka, kvíz z odkazu).
3. Jen přebarvit stávající stránku: neřeší šablonovité rozložení, které uživatel chce pryč.

## Rozhodnutí na mně (stavitel)
- Barvy přes stávající třídy (retheme je převádí na barvy design systému), chybějící
  třídy do tools/srma-extra.css.
- Příklady kartiček v pruhu „Tři barvy…“ podle jazyka kurzu (de/en/es) a počet lekcí
  aktivního kurzu, ne pevná čísla všech jazyků.
- Ukázka věty dostane barevné kartičky podle slovního druhu.
- Bez zápisu do Novinek (není to velká funkce).
