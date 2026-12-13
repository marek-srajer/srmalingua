# Opakování na Cestě a v denním cíli – návrh (malá změna)

## Proč
Opakování podle zapomínání v aplikaci už je (slovíčka 1/3/7/14/30 dní ve `wordReviews`, opravené chyby 1/3/7 dní v `mistakeReview`), ale opakování slovíček je schované v Trezoru a nic za něj nedostaneš do denního cíle ani série. Marek chce opakování na viditelném místě a aby se počítalo (varianta C). Návrh schválil 25. 11. 2026.

## Co Marek rozhodl
- Opakování má být vidět (karta na Cestě).
- Opakování slovíček se počítá do denního cíle a série (C), **jednou denně**: když žák zopakuje všechno, co mu na dnešek vyšlo, počítá se mu to jako jedna lekce (možnost 1).
- XP beze změny (+1 za správně zopakované slovíčko).

## Návrh
- **Karta „Opakování na dnes“ na Cestě** (nahoře u tlačítka Chybovníku), jen pro přihlášené a jen když `reviewDue > 0`: „🔁 Opakování na dnes · N slovíček“ a tlačítko „ZOPAKOVAT“ → stejná relace jako dnes v Trezoru (max 15). Když je slovíček víc, karta zůstane s nižším počtem.
- **Splněno:** když po skončené relaci už dnes nic nezbývá (`dueReviewIds` je prázdné) a dnes ještě nebylo započítáno, přičte se 1 do `todayCompletedCount` a zavolá se `streakUpdate` stejně jako u lekce; nové pole `reviewDoneDate` (v `COURSE_FIELDS`, po jazycích) zabrání druhému započtení. Ukáže se krátká oslava „Opakování splněno – počítá se do denního cíle“ (a při dosažení cíle stejná hláška jako u lekce).
- Po splnění karta ukáže „✅ Dnešní opakování hotovo“ do konce dne (pak zmizí).
- **Počítadlo v menu** u Trezoru (boční panel i spodní navigace): malý odznak s počtem slovíček k opakování.
- Chybovník zůstává, jak je (už se do cíle počítá).
- Novinky: **bez záznamu** (rozhodnutí Marka 25. 11. 2026).

## Mimo rozsah
Věty ze správně dokončených lekcí do opakování, e-mailové připomínky opakování (varianta B), změna intervalů, změna XP, dětský režim.

## Na staviteli
Přesný vzhled karty (styl Cesty), umístění odznaku, testy (karta se ukáže/skryje, započtení jen jednou za den, série, host kartu nevidí, server přijme `reviewDoneDate` a pravidlo série +1 denně v `progress.php` zůstává).
