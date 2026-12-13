# Pevnost – rework (suroviny za učení, denní úkoly, předhradí)

## Proč
Pevnost (`app/04d-pevnost.tsx`) má lidi přimět, aby **se vraceli každý den** (Marek, 25. 11. 2026). Dnes to nedělá:
- Lom a pila vyrábějí suroviny samy i bez učení; učení jen zkracuje čekání (věta −5 min, slovíčko −2 min, max 4 h denně).
- Celá pevnost stojí 1400 dřeva + 1080 cihel a 67 h stavby → hotovo zhruba za týden, pak už není co dělat.
- Hra je hlavně o čekání na časovače.

## Rozhodnutí Marka (25. 11. 2026)
- Cíl: denní návrat.
- Varianta **A + C + denní úkoly**: suroviny jen za učení, denní úkoly, pokračování po dostavění hradu.
- Žádné tresty za vynechaný den (nic se nebere, jen se ten den nic nepřidá).
- Po změně projít návod (`app/13b-navod.tsx`), ať v něm nezůstane nic, co už neplatí.

## Cíle / ne-cíle / anti-cíle
- Cíl: každý den je jasné, co udělat a co za to dostanu; učení je jediný zdroj stavění; pevnost nikdy „nedojde“.
- Ne-cíl: nové 3D motory, multiplayer, obchod se skutečnými penězi, dětský režim.
- Anti-cíl: trest za vynechaný den, ztráta postaveného, hra, která odvádí od učení (např. klikání v pevnosti místo lekcí), nepravdivé texty.

## Přístupy (zvažované)
- **A) Suroviny jen za učení** – přímé spojení učení → stavění. *Vybráno.*
- **B) Denní úkoly nad dnešním systémem** – menší zásah, ale pasivní výroba zůstává. *Vybrány jen denní úkoly, ne pasivní výroba.*
- **C) Pevnost bez konce** – předhradí + nekonečné ozdoby. *Vybráno.*

## Návrh

### 1. Suroviny za učení (místo pasivní výroby)
- Pasivní výroba se ruší. Cihly a dřevo přibývají jen za učení:
  - správná věta v lekci: +1 cihla a +1 dřevo *(moje volba čísel; stavitel může doladit tak, aby denní cíl ≈ jedna menší stavba)*,
  - zopakované slovíčko v Trezoru: +1 dřevo,
  - dokončená lekce: +5 cihel + 5 dřeva,
  - **denní truhla** při splnění denního cíle (jednou denně): +30 cihel + 30 dřeva.
- Stejná pojistka jako dnes proti opakování: stejné cvičení dává suroviny nejvýš jednou za den (`fx`); denní strop surovin *(moje volba: 400 každé)*.
- **Stavby se postaví hned** (žádné časovače). Odměna „Dostavěno!“ zůstává.
- Sklad (strop surovin) zůstává jako dnes (hrad + přístav).
- Budovy, jejichž bonus stál na čase nebo výrobě, dostanou nový bonus *(moje volby)*:
  - Lom / Pila: +10 % cihel / dřeva za učení na úroveň,
  - Farma: +10 % obojího na úroveň, Škola: +5 % na úroveň,
  - Kovárna: stavby o 10 % levnější na úroveň (místo kratší doby),
  - Pekárna (životy), Akademie (ochrana série), Tržiště (směna), Přístav (sklad) beze změny.
- Druhý stavitel (hrad III) ztrácí smysl → text nahradit; hrad III místo toho odemyká denní úkol navíc *(moje volba)*.

### 2. Denní úkoly
- Každý den 3 úkoly z učení, každý za odměnu (např. 15 cihel + 15 dřeva), např.: dokonči lekci, zopakuj slovíčka v Trezoru / Opakování na dnes, zahraj Větu dne, oprav chyby v Chybovníku, splň denní cíl. *(moje volba: výběr 3 z této sady podle dne, stejný pro všechny v daný den; jen úkoly, které má uživatel k dispozici – když nemá co opakovat, úkol se nevybere)*.
- **Série dní s úkoly**: za 3 dny v řadě bonus, za 7 dní velký bonus *(moje volba)*; vynechaný den sérii jen vynuluje, nic se nebere.
- Úkoly a jejich splnění jsou vidět v Pevnosti a stručně na kartě Pevnosti na Cestě (`FortressPathCard`).

### 3. Předhradí a ozdoby (bez konce)
- Po hradu V se odemkne **Předhradí**: nová část ostrova (nebo druhý ostrov s mostem) s 5 budovami po 3 úrovních *(moje volba: Hostinec, Stáje, Strážní věž, Zahrada, Kaple → nebo neutrálnější Studna; stavitel zvolí podle toho, co jde ve 3D dobře udělat)*. Bonusy jen kosmetické nebo malé (např. titul v profilu, víc ozdob), nic, co by měnilo učení.
- **Ozdoby**: za přebytek surovin lze stavět ozdoby (stromy, vlajky, sochy, lucerny…) do volných míst ostrova; počet neomezený do počtu míst, cena roste. Dává smysl surovinám i po dostavění všeho.

### 4. Převod stávajících hráčů
- Úrovně budov i suroviny zůstávají.
- Probíhající stavby se při prvním otevření po změně dokončí hned.
- Kdo už má hrad V, uvidí rovnou Předhradí.
- Verze stavu `v: 2` (sanitizeFortress převede `v: 1`).

### 5. Texty a právo
- Návod (`13b-navod.tsx`): přepsat kroky o Pevnosti (pryč „samy vyrábějí“, „zkrátí stavbu o 5 minut“, „druhý stavitel“), zvýšit `TOUR_VERSION` + `TOURV` v `testy/run-all.sh`.
- Texty v Pevnosti, na kartě na Cestě, v Novinkách (starý záznam nechat, nový záznam pro změnu pravidel – Marek rozhodne při nasazení), Admin přehled pevností.
- Zásady: data zůstávají v poli `fortress` v účtu → beze změny, pokud nepřibude nic nového mimo účet.

## Upřesnění (moje volby po kontrole stavitelem)
- **Denní cíl** = existující denní cíl aplikace (`dailyGoalTarget`, počet dokončených lekcí za den, `todayCompletedCount`); truhla se dá, když se cíl dnes splní. Žádný nový cíl.
- **Kde je stav:** vše v poli `fortress` účtu (verze `v: 2`) – úkoly dne, jejich splnění, série, truhla vyzvednutá, `fx`. Počítá se v prohlížeči jako dnes; server nic nevynucuje (pevnost nemá žebříček, podvod škodí jen vlastní pevnosti). Den = místní půlnoc jako dnes (`fortDay`).
- **Převod:** probíhající stavby se dokončí bez vrácení ceny (už je zaplacená); suroviny vyrobené do okamžiku převodu se připíšou (poslední `fortTick` se starými pravidly), pak výroba končí. Úrovně Kovárny zůstávají a dostanou nový bonus (sleva).
- **Předhradí** se odemkne hradem V. Ceny budov předhradí rostou tak, aby celé předhradí trvalo přibližně další 3–4 týdny. Bonusy předhradí jen uvnitř pevnosti (vzhled, víc míst pro ozdoby) – **žádné tituly v profilu**, žádná nová data mimo `fortress`, Zásady beze změny.
- **Ozdoby** na **pevných místech** ostrova (žádné volné umísťování), hráč jen vybere ozdobu do dalšího volného místa.
- **Zdroj surovin:** správná věta v jakékoli lekci dospělé aplikace (i `gen-*` a příběhy), klíč `fx` = id cvičení (věty) jako dnes; dětský režim a kvízy nic nedávají. Proti farmení stačí jednou za větu a den + denní strop 400.
- **Admin přehled a karta na Cestě:** ukázat úroveň hradu, předhradí, splněné úkoly dnes a sérii místo výroby za hodinu.

## Na staviteli
Přesná čísla odměn a cen (cíl: kdo splní denní cíl, postaví denně aspoň jednu věc; hrad V za ~3–4 týdny pravidelného učení), 3D podoba předhradí a ozdob, umístění úkolů v UI, testy (suroviny jen za učení, jednou za cvičení a den, strop, truhla jednou denně, převod v1 → v2, úkoly, předhradí po hradu V, nic se neztratí).
