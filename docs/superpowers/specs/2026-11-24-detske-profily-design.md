# Dětské profily a Angličtina pro malé

Stav: návrh ke schválení (24. 11. 2026), po kontrole stavitelem
Náhled: https://claude.ai/artifact/Fb88YqQHRqapbTJ6LvtzVi (klikací, 7 obrazovek)
Kontrola stavitelem: hotová (24. 11.), otázky zapracované níže.

## Proč
Marek chce nabídnout SrmaLinguu i dětem ze 2.–4. třídy (7–10 let). Dnešní lekce stojí na čtení vět a skládání bloků, to je pro ně moc těžké, a veřejné funkce (žebříček, přátelé, výzvy, cechy) se k dětem nehodí. Děti mají mít účet, aby se jim ukládal postup, ale registraci musí odsouhlasit rodič nebo zákonný zástupce.

## Cíle
- Dospělý uživatel přidá ke svému účtu dítě (nejvýš **5 dětí** na účet), pod svým e-mailem.
- Dítě se učí v dětském režimu: obrázky, poslech, velká tlačítka, skoro žádné čtení.
- Dítě se přihlásí i samo na jiném zařízení (školní tablet): e-mail rodiče + **4místný PIN**.
- Obsah v1: **jen angličtina**, **britský hlas** (en-GB). Přidání dalšího jazyka = jen nový datový soubor se slovy.
- Dítě se může přidat do školní třídy kódem od učitele.

## Mimo rozsah (v1)
- Kvízy pro dětské třídy.
- Němčina a španělština pro malé (jen připravit, nedělat).
- Psaní, skládání vět, gramatika.
- Vlastní účet dítěte s e-mailem, samostatná registrace dítěte.
- Statistiky dětských lekcí v admin kartě (stačí stávající anonymní měření).

## Nesmí se stát
- Dítě vidí nebo je vidět ve veřejných funkcích: žebříček, přátelé, výzvy, živé souboje, cechy, Síň slávy / dary, nábor do týmu.
- Dítě se dostane do účtu rodiče bez hesla rodiče.
- Dítěti nebo na „jeho“ adresu odejde jakýkoli e-mail (připomínky, novinky…).
- Kdo zná e-mail rodiče, zjistí jména jeho dětí.
- Dětská lekce kohokoli trestá (srdíčka, ztráta postupu).

## Rozhodnutí Marka
- Varianta „dětský účet zakládá rodič“, ne přepínač pro kohokoli (24. 11.).
- Dítě se přidává k existujícímu účtu rodiče pod jedním e-mailem (24. 11.).
- Samostatné přihlášení dítěte s PINem (24. 11.).
- Nejvýš 5 dětí na účet, britský hlas, v1 jen angličtina, připravit na další jazyky (24. 11.).
- Obrázky: vlastní jednoduché SVG kresby (plochý styl, silný obrys jako v náhledu), ne emoji (24. 11.).
- Školní třídy: **dětské třídy** („Angličtina pro malé“), **kód zadá dítě samo** (24. 11.).
- Dítě může hrát v dětské třídě i **jako host jen s kódem třídy**, bez účtu; nic se neukládá a učitel u hostů nic nevidí. Souhlas se školní výukou dávají rodiče škole (24. 11.).

## Způsoby (zvážené)
1. **Přepínač „dětský režim“ v Profilu pro kohokoli** – nejjednodušší, ale dítě ho samo vypne a dostane se k veřejným funkcím. Zamítnuto.
2. **Dětský profil navázaný na účet rodiče (vybráno)** – rodič přidá dítě, profil má natrvalo dětský režim, ven jen heslem rodiče.
3. **Samostatná dětská aplikace (deti.srma.cz)** – úplné oddělení, ale dvojnásobná práce a údržba. Zamítnuto pro v1.

## Jak to bude fungovat

### Data
- Dítě = řádek v tabulce `users` s **novou rolí `Dítě`** a novým sloupcem `parent_id` (INT NULL, přidá si ho `auth.php` sám jako ostatní sloupce).
- `email`: interní nedoručitelná adresa `dite-<náhodné>@deti.invalid` (doména `.invalid` nikdy nic nedoručí; sloupec je v DB povinný a unikátní). Nikdy se nezobrazuje.
- `username`: interní unikátní (`dite_<id rodiče>_<n>`); přezdívka dítěte (1–20 znaků, `srma_name_problem`) je v `data.kidName`, ročník v `data.kidGrade`.
- `password_hash` = `password_hash(PIN)`. PINy dětí jednoho rodiče se musí lišit.
- Postup dítěte v `data.kids = { course: 'en', topics: { <idTématu>: { lessons: n, stars: n } }, stickers: [...], stars: n }` – odděleně od dospělých `courses`.
- Výmaz účtu rodiče smaže i jeho děti; export rodiče obsahuje data dětí; výmaz dítěte jen rodič.

### Server (`auth.php`, nové akce; všechny POST mají CSRF jako dnes)
- `kid_add {name, pin, grade, consent: true, password}` – jen přihlášený dospělý (ne role Dítě), ověří heslo rodiče, max 5 dětí, PIN 4 číslice odlišný od sourozenců. Uloží `consentAt`.
- `kid_list` – děti přihlášeného rodiče (id, přezdívka, ročník, avatar).
- `kid_update {kidId, name?, pin?, grade?}`, `kid_delete {kidId, password}` – jen rodič daného dítěte.
- `kid_switch {kidId}` – rodič se přepne do dětského profilu; do relace se uloží `$_SESSION['parent'] = id rodiče` (stejný mechanismus jako testovací účty admina `test_switch`/`$_SESSION['imp']`).
- `kid_back {password}` – návrat na rodiče jen s heslem rodiče.
- `kid_login {email, pin}` – samostatné přihlášení dítěte: najde rodiče podle e-mailu a dítě podle PINu; **neposílá seznam dětí** (ochrana jmen). Limity: 5 chybných pokusů na e-mail rodiče a 20 z IP za 15 min (`srma_recent`, `security_log`). Odpověď na neexistující e-mail je stejná jako na špatný PIN.
- Role `Dítě` v `srma_can()` nemá žádné oprávnění; `social.php`, `guilds.php`, `support.php` (submit), `bugs.php` (create), `quiz.php` (tvorba), `send-mail.php` (všechny typy) dítě odmítnou (403). Dítě se nikdy nedostane do žebříčku (vynutit i na serveru). `cron.php` připomínky dětem nikdy.
- `classes.php` – **dětské třídy**: nový kurz třídy `en-deti` (učitel ho vybere při zakládání: „Angličtina pro malé“). Dítě zadá kód v dětském režimu (`join`); do dětské třídy se nepřidá dospělý a dítě se nepřidá do dospělé třídy. Učitel u dětí vidí přezdívku, ročník, hvězdičky a hotové lekce po tématech z `data.kids` (ne XP ani sérii) a může zadat **téma** (místo lekce), které se dítěti zvýrazní na domovské obrazovce. Kvízy do dětských tříd v1 nejdou.
- **Jedno okénko na všechny kódy:** karta „Máš kód od učitele?“ (`QuizCodeCard`) přijme číslice i písmena; kód kvízu = 6 číslic, kód třídy = 6 znaků z `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`. Aplikace sama rozhodne (s písmenem = třída, jen číslice = nejdřív kvíz, pak třída); dítě nic nevybírá. Totéž okénko je v dětském režimu („Mám kód od paní učitelky“) pro děti s profilem.
- **Host s kódem dětské třídy:** karta „Máš kód od učitele?“ na úvodní stránce rozpozná kód dětské třídy (veřejné `classes.php?action=kid_guest&code=…` vrátí jen jazyk třídy a zadané téma, nic o učiteli ani žácích) a otevře dětský režim bez účtu: zadané téma + ostatní témata v1, hvězdičky jen v paměti stránky. Server nic neukládá (žádná přezdívka, žádné výsledky); zapíše se jen anonymní statistika lekcí jako dnes. Limit volání jako u kvízů.
- Pojistka k tomu, že kód zadává dítě: **rodiči přijde e-mail** „Ema se přidala do třídy X (učitel Y)“ (`send-mail.php`, nový typ, příjemce vždy rodič) a v „Moje děti“ vidí třídy dítěte a může ho z třídy jedním klepnutím odebrat.
- `progress.php`: dítě ukládá postup jako dnes (stejné limity XP/den).

### Aplikace
- `ROLE_CONFIG` + nová role `Dítě` (vše `false`).
- Když je přihlášená role `Dítě`, `App` místo běžného rozhraní vykreslí **dětský režim** (`KidApp`): domov s tématy a hvězdičkami, lekce, odměna, tlačítko „Rodič“ (heslo → `kid_back`). Jen při přepnutí z rodiče; po samostatném přihlášení PINem tlačítko „Odhlásit“.
- Typy cvičení v1: **obrázek → vyber slovo** (3 možnosti), **slyšíš slovo → klepni na obrázek** (4 obrázky), **spoj obrázek se slovem** (3–4 dvojice). Každé slovo jde přehrát; chyba = jemné zatřesení a „zkus to znovu“, žádná srdíčka. Lekce = 6 úloh, za dokončení 1–3 hvězdičky a nálepka.
- Profil rodiče: sekce „Moje děti“ (přidat, upravit, smazat, přepnout). Hlavička: výběr profilu (rodič + děti).
- Přihlašovací obrazovka: odkaz „Přihlásit dítě“ → e-mail rodiče + PIN na velké klávesnici. Zařízení si po úspěšném přihlášení **pamatuje e-mail rodiče a přezdívku dítěte** (localStorage `srma_kid_device`, bez PINu), aby příště stačil PIN.
- Výslovnost: `speakGerman(text, slow, 'en-GB')` – britský hlas přes `pickVoice` (Google UK English Female, jinak Daniel).

### Obsah a další jazyky
- Obrázky: `app/19-deti-obrazky.tsx` – mapa `KID_PICS: Record<idObrázku, svg>` nezávislá na jazyce (pes, kočka, jablko, červená…).
- Slova: per jazyk `KIDS_COURSES: Record<kód, { speech: 'en-GB', name, topics: [{ id, title (česky), picture, words: [{ pic: 'dog', word: 'dog', cz: 'pes' }] }] }>`. **Nový jazyk = nový záznam se stejnými `pic` id**, obrázky i cvičení se použijí znovu.
- Témata v1 (angličtina): Zvířátka, Barvy, Ovoce, Čísla 1–10, Škola, Rodina; 6–8 slov na téma, 3 lekce na téma. Cca 40 obrázků.
- Slova a jejich český význam má zkontrolovat člověk s angličtinou (stejně jako u příběhů).

### Právo a texty
- Zásady (`LegalModal`): nová část o dětských profilech – sdílení postupu s učitelem dětské třídy (dítě zadá kód, rodič dostane e-mail a může dítě odebrat), kdo dává souhlas (rodič při přidání, potvrzeno heslem), jaké údaje (přezdívka, ročník, PIN jako hash, postup), že nejsou veřejné, žádné e-maily dítěti, výmaz s účtem rodiče; nový klíč `srma_kid_device` v localStorage.
- VOP 3.3 (registrace mladších 15 let jen se souhlasem rodiče) doplnit o dětské profily.
- Novinky: záznam při spuštění.

## Ověření
- Testy (`testy/run-all.sh`): přidání dítěte (limit 5, stejný PIN, špatné heslo), přepnutí a návrat jen s heslem, přihlášení PINem (špatný PIN, limit pokusů, neexistující e-mail = stejná odpověď), dětský režim neukáže žebříček/přátele/cechy, server odmítne dítěti `social.php`/`guilds.php`, průchod dětskou lekcí, výslovnost en-GB.
- Serverovou část vyzkoušet na kvízovém PHP serveru (`testy/qt`, SQLite) jako u karty Učitelé.

## Moje rozhodnutí (Claude) – zkontroluj
- Dítě na jiném zařízení zadá **e-mail rodiče + PIN** a profil se pozná podle PINu; seznam dětí se podle e-mailu nikomu neukazuje (jinak by kdokoli, kdo zná tvůj e-mail, viděl jména tvých dětí). Proto PINy sourozenců musí být různé. Zařízení si pak dítě pamatuje.
- Souhlas rodiče = zaškrtnutí + heslo rodiče (rodič má e-mail už ověřený), bez dalšího potvrzovacího e-mailu.
- Dítě má vlastní řádek v `users` (role `Dítě`) – tak na něj sedí stávající ukládání postupu, třídy i ochrana rolí.
- Dětem se nezobrazují výzvy k darům ani Síň slávy.
- Obsah v jádře aplikace (`app/19-…`), ne jako další soubor v `kurzy/` – je malý a dětský režim ho potřebuje bez ohledu na zvolený kurz.

- **Kdo smí přidat dítě:** přihlášený účet s jakoukoli rolí kromě `Dítě`, ne během přepnutí admina do testovacího účtu (`$_SESSION['imp']`). Formulář chce navíc potvrzení „je mi 18 let a jsem rodič nebo zákonný zástupce“ (účet jde založit od 15 let) – uloží se k `consentAt`.
- **Kvízy a Věta dne:** v dětském režimu v1 nejsou (karta „Máš kód od učitele?“ ani Věta dne se nezobrazí). Kvízy jsou bez účtu, takže blokace role by nic nechránila; žebříček hráčů by ukázal přezdívky. Kvízy pro děti případně později.
- **Přihlášení na sdíleném tabletu:** dítě zadá e-mail rodiče + PIN (podle návrhu, profil podle PINu – ne výběr profilu jako v náhledu). Zapamatování na zařízení **jen zaškrtnutím „Zapamatovat na tomto zařízení“** (výchozí vypnuto); uloží se seznam nejvýš 5 dětí (e-mail rodiče + přezdívka, bez PINu) v `srma_kid_device`, aby sdílený školní tablet nic neprozrazoval, pokud o to rodič/učitel výslovně nepožádá. Relace dítěte přihlášeného PINem platí 8 hodin (pak znovu PIN); relace přepnutá z rodiče končí s relací rodiče.
- **Admin:** děti se v Správě uživatelů zobrazují s označením „Dítě (rodič: přezdívka)“, bez interního e-mailu. Admin je smí smazat, ale nesmí jim změnit roli; na roli `Dítě` nejde nikoho přepnout (kontrola v `users.php` i `srma_can`).
- **XP:** děti XP nesbírají. `progress.php` pro roli `Dítě` přijme jen `data.kids` (hvězdičky, nálepky) a nic nepřičítá rodiči, cechu ani žebříčku.

## Pro stavitele
- Rozdělení na úkoly a pořadí (server → dětský režim → obsah a obrázky → Zásady), přesný vzhled podle náhledu, výběr slov v tématech.
