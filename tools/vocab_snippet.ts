// ============================================================================
// SKUTEČNÁ SLOVNÍ ZÁSOBA (A1–B2): řádek = německy|česky|druh (n/v/a)|kategorie
// ============================================================================
const VOCAB_DATA: Record<CefrLevel, string> = {
  A1: `
er|on|n|Zájmena
sie (ona)|ona|n|Zájmena
es|ono, to|n|Zájmena
ihr|vy (více lidí)|n|Zájmena
Sie|Vy (vykání)|n|Zájmena
mein / meine|můj / moje|a|Zájmena
dein / deine|tvůj / tvoje|a|Zájmena
sein / seine|jeho|a|Zájmena
ihr / ihre|její / jejich|a|Zájmena
unser / unsere|náš / naše|a|Zájmena
euer / eure|váš / vaše (více lidí)|a|Zájmena
man|člověk, se (neosobně)|n|Zájmena
wer|kdo|a|Otázky
was|co|a|Otázky
wo|kde|a|Otázky
wohin|kam|a|Otázky
woher|odkud|a|Otázky
wann|kdy|a|Otázky
wie|jak|a|Otázky
warum|proč|a|Otázky
wie viel|kolik|a|Otázky
welcher / welche|který / která|a|Otázky
ja|ano|a|Komunikace
nein|ne|a|Komunikace
nicht|ne (zápor slovesa)|a|Komunikace
kein / keine|žádný / žádná|a|Komunikace
bitte|prosím|a|Komunikace
danke|děkuji|a|Komunikace
hallo|ahoj, dobrý den|a|Komunikace
tschüss|ahoj (na rozloučenou)|a|Komunikace
auf Wiedersehen|na shledanou|a|Komunikace
guten Morgen|dobré ráno|a|Komunikace
guten Tag|dobrý den|a|Komunikace
guten Abend|dobrý večer|a|Komunikace
gute Nacht|dobrou noc|a|Komunikace
Entschuldigung|promiňte|a|Komunikace
und|a|a|Spojky
oder|nebo|a|Spojky
aber|ale|a|Spojky
denn|protože (v hlavní větě)|a|Spojky
auch|také|a|Příslovce
sehr|velmi|a|Příslovce
viel|hodně, mnoho|a|Příslovce
wenig|málo|a|Příslovce
mehr|více|a|Příslovce
nur|jen, pouze|a|Příslovce
gern|rád|a|Příslovce
immer|vždy|a|Čas a frekvence
oft|často|a|Čas a frekvence
manchmal|někdy|a|Čas a frekvence
nie|nikdy|a|Čas a frekvence
jetzt|teď|a|Čas a frekvence
gleich|hned, za chvíli|a|Čas a frekvence
bald|brzy, zakrátko|a|Čas a frekvence
schon|už|a|Čas a frekvence
noch|ještě|a|Čas a frekvence
gestern|včera|a|Čas a frekvence
später|později|a|Čas a frekvence
früh|brzy (ráno)|a|Čas a frekvence
spät|pozdě|a|Čas a frekvence
abends|večer (pravidelně)|a|Čas a frekvence
mittags|v poledne|a|Čas a frekvence
hier|tady|a|Místa
dort|tam|a|Místa
da|tam, tu|a|Místa
links|vlevo|a|Místa
rechts|vpravo|a|Místa
geradeaus|rovně|a|Místa
oben|nahoře|a|Místa
unten|dole|a|Místa
in|v, do|a|Předložky
an|na, u|a|Předložky
auf|na|a|Předložky
aus|z|a|Předložky
bei|u, při|a|Předložky
mit|s, se|a|Předložky
nach|do, po|a|Předložky
von|od, z|a|Předložky
zu|k, ke|a|Předložky
für|pro|a|Předložky
ohne|bez|a|Předložky
um|v (čas), kolem|a|Předložky
vor|před|a|Předložky
nach Hause|domů|a|Místa
zu Hause|doma|a|Místa
eins|jedna|a|Čísla
zwei|dva|a|Čísla
drei|tři|a|Čísla
vier|čtyři|a|Čísla
fünf|pět|a|Čísla
sechs|šest|a|Čísla
sieben|sedm|a|Čísla
acht|osm|a|Čísla
neun|devět|a|Čísla
zehn|deset|a|Čísla
elf|jedenáct|a|Čísla
zwölf|dvanáct|a|Čísla
zwanzig|dvacet|a|Čísla
hundert|sto|a|Čísla
tausend|tisíc|a|Čísla
der Tag|den|n|Čas a kalendář
die Woche|týden|n|Čas a kalendář
der Monat|měsíc|n|Čas a kalendář
das Jahr|rok|n|Čas a kalendář
die Stunde|hodina|n|Čas a kalendář
die Minute|minuta|n|Čas a kalendář
die Uhr|hodiny, hodinky|n|Čas a kalendář
die Zeit|čas|n|Čas a kalendář
der Morgen|ráno|n|Čas a kalendář
der Vormittag|dopoledne|n|Čas a kalendář
der Mittag|poledne|n|Čas a kalendář
der Nachmittag|odpoledne|n|Čas a kalendář
der Abend|večer|n|Čas a kalendář
die Nacht|noc|n|Čas a kalendář
das Wochenende|víkend|n|Čas a kalendář
der Montag|pondělí|n|Čas a kalendář
der Dienstag|úterý|n|Čas a kalendář
der Mittwoch|středa|n|Čas a kalendář
der Donnerstag|čtvrtek|n|Čas a kalendář
der Freitag|pátek|n|Čas a kalendář
der Samstag|sobota|n|Čas a kalendář
der Sonntag|neděle|n|Čas a kalendář
der Januar|leden|n|Čas a kalendář
der Sommer|léto|n|Čas a kalendář
der Winter|zima|n|Čas a kalendář
der Frühling|jaro|n|Čas a kalendář
der Herbst|podzim|n|Čas a kalendář
der Geburtstag|narozeniny|n|Čas a kalendář
das Kind|dítě|n|Lidé a rodina
die Kinder|děti|n|Lidé a rodina
die Eltern|rodiče|n|Lidé a rodina
die Mutter|matka|n|Lidé a rodina
der Vater|otec|n|Lidé a rodina
der Sohn|syn|n|Lidé a rodina
die Tochter|dcera|n|Lidé a rodina
die Familie|rodina|n|Lidé a rodina
die Oma|babička|n|Lidé a rodina
der Opa|děda|n|Lidé a rodina
der Freund|přítel, kamarád|n|Lidé a rodina
die Freundin|přítelkyně, kamarádka|n|Lidé a rodina
der Mensch|člověk|n|Lidé a rodina
die Leute|lidé|n|Lidé a rodina
der Herr|pán|n|Lidé a rodina
das Baby|miminko|n|Lidé a rodina
der Junge|chlapec|n|Lidé a rodina
das Mädchen|dívka|n|Lidé a rodina
der Name|jméno|n|Osobní údaje
der Vorname|křestní jméno|n|Osobní údaje
die Adresse|adresa|n|Osobní údaje
die Telefonnummer|telefonní číslo|n|Osobní údaje
das Alter|věk|n|Osobní údaje
das Land|země, venkov|n|Osobní údaje
die Sprache|jazyk (řeč)|n|Osobní údaje
Deutsch|němčina, německy|n|Osobní údaje
Tschechisch|čeština, česky|n|Osobní údaje
Englisch|angličtina, anglicky|n|Osobní údaje
das Zimmer|pokoj|n|Bydlení
die Küche|kuchyně|n|Bydlení
das Bad|koupelna|n|Bydlení
das Schlafzimmer|ložnice|n|Bydlení
der Tisch|stůl|n|Bydlení
der Stuhl|židle|n|Bydlení
das Bett|postel|n|Bydlení
das Sofa|pohovka|n|Bydlení
der Schrank|skříň|n|Bydlení
die Tür|dveře|n|Bydlení
das Fenster|okno|n|Bydlení
die Lampe|lampa|n|Bydlení
der Schlüssel|klíč|n|Bydlení
der Garten|zahrada|n|Bydlení
der Balkon|balkon|n|Bydlení
die Straße|ulice|n|Místa
der Platz|náměstí, místo|n|Místa
das Dorf|vesnice|n|Místa
die Schule|škola|n|Místa
der Supermarkt|supermarket|n|Místa
das Geschäft|obchod|n|Místa
der Laden|krámek, obchod|n|Místa
die Bäckerei|pekárna|n|Místa
die Bank|banka, lavička|n|Místa
die Post|pošta|n|Místa
die Apotheke|lékárna|n|Místa
das Krankenhaus|nemocnice|n|Místa
der Arzt|lékař|n|Místa
das Restaurant|restaurace|n|Místa
das Café|kavárna|n|Místa
das Hotel|hotel|n|Místa
der Park|park|n|Místa
das Kino|kino|n|Místa
der Bahnhof|nádraží|n|Doprava
der Bus|autobus|n|Doprava
die Bahn|vlak, dráha|n|Doprava
die U-Bahn|metro|n|Doprava
die Straßenbahn|tramvaj|n|Doprava
das Auto|auto|n|Doprava
das Fahrrad|kolo|n|Doprava
das Taxi|taxi|n|Doprava
die Haltestelle|zastávka|n|Doprava
das Ticket|lístek, jízdenka|n|Doprava
die Milch|mléko|n|Jídlo a pití
der Saft|džus, šťáva|n|Jídlo a pití
das Bier|pivo|n|Jídlo a pití
der Wein|víno|n|Jídlo a pití
das Essen|jídlo|n|Jídlo a pití
das Frühstück|snídaně|n|Jídlo a pití
das Mittagessen|oběd|n|Jídlo a pití
das Abendessen|večeře|n|Jídlo a pití
der Apfel|jablko|n|Jídlo a pití
die Banane|banán|n|Jídlo a pití
das Obst|ovoce|n|Jídlo a pití
das Gemüse|zelenina|n|Jídlo a pití
die Kartoffel|brambora|n|Jídlo a pití
die Tomate|rajče|n|Jídlo a pití
der Salat|salát|n|Jídlo a pití
das Fleisch|maso|n|Jídlo a pití
der Fisch|ryba|n|Jídlo a pití
das Ei|vejce|n|Jídlo a pití
der Käse|sýr|n|Jídlo a pití
die Butter|máslo|n|Jídlo a pití
die Wurst|klobása, salám|n|Jídlo a pití
der Reis|rýže|n|Jídlo a pití
die Nudeln|těstoviny|n|Jídlo a pití
die Suppe|polévka|n|Jídlo a pití
der Kuchen|koláč, dort|n|Jídlo a pití
die Schokolade|čokoláda|n|Jídlo a pití
das Brötchen|rohlík, houska|n|Jídlo a pití
der Zucker|cukr|n|Jídlo a pití
das Salz|sůl|n|Jídlo a pití
die Pizza|pizza|n|Jídlo a pití
das Glas|sklenice|n|Jídlo a pití
die Tasse|hrnek, šálek|n|Jídlo a pití
die Flasche|láhev|n|Jídlo a pití
der Teller|talíř|n|Jídlo a pití
die Arbeit|práce|n|Práce
der Beruf|povolání|n|Práce
das Büro|kancelář|n|Práce
die Firma|firma|n|Práce
der Kollege|kolega|n|Práce
die Kollegin|kolegyně|n|Práce
der Chef|šéf|n|Práce
der Lehrer|učitel|n|Práce
die Lehrerin|učitelka|n|Práce
der Student|student|n|Vzdělávání
die Studentin|studentka|n|Vzdělávání
der Schüler|žák|n|Vzdělávání
der Kurs|kurz|n|Vzdělávání
die Klasse|třída|n|Vzdělávání
das Buch|kniha|n|Vzdělávání
das Heft|sešit|n|Vzdělávání
der Kuli|propiska|n|Vzdělávání
das Papier|papír|n|Vzdělávání
das Wort|slovo|n|Vzdělávání
der Satz|věta|n|Vzdělávání
die Frage|otázka|n|Vzdělávání
die Antwort|odpověď|n|Vzdělávání
die Hausaufgabe|domácí úkol|n|Vzdělávání
das Geld|peníze|n|Nakupování
der Euro|euro|n|Nakupování
der Preis|cena|n|Nakupování
die Kasse|pokladna|n|Nakupování
die Tasche|taška|n|Nakupování
die Kleidung|oblečení|n|Oblečení
die Hose|kalhoty|n|Oblečení
das Hemd|košile|n|Oblečení
das T-Shirt|tričko|n|Oblečení
das Kleid|šaty|n|Oblečení
die Jacke|bunda|n|Oblečení
der Mantel|kabát|n|Oblečení
der Schuh|bota|n|Oblečení
die Schuhe|boty|n|Oblečení
der Rock|sukně|n|Oblečení
die Mütze|čepice|n|Oblečení
das Handy|mobil|n|Technika
der Computer|počítač|n|Technika
das Telefon|telefon|n|Technika
die E-Mail|e-mail|n|Technika
das Internet|internet|n|Technika
der Fernseher|televize (přístroj)|n|Technika
das Foto|fotka|n|Technika
der Brief|dopis|n|Komunikace
die Nachricht|zpráva|n|Komunikace
die Zeitung|noviny|n|Komunikace
der Körper|tělo|n|Tělo a zdraví
der Kopf|hlava|n|Tělo a zdraví
das Auge|oko|n|Tělo a zdraví
das Ohr|ucho|n|Tělo a zdraví
die Nase|nos|n|Tělo a zdraví
der Mund|ústa|n|Tělo a zdraví
der Zahn|zub|n|Tělo a zdraví
die Hand|ruka (dlaň)|n|Tělo a zdraví
der Arm|paže|n|Tělo a zdraví
das Bein|noha|n|Tělo a zdraví
der Fuß|chodidlo, noha|n|Tělo a zdraví
der Bauch|břicho|n|Tělo a zdraví
der Rücken|záda|n|Tělo a zdraví
das Haar|vlas|n|Tělo a zdraví
die Haare|vlasy|n|Tělo a zdraví
das Fieber|horečka|n|Tělo a zdraví
die Tablette|tableta|n|Tělo a zdraví
das Wetter|počasí|n|Počasí a příroda
die Sonne|slunce|n|Počasí a příroda
der Regen|déšť|n|Počasí a příroda
der Schnee|sníh|n|Počasí a příroda
der Wind|vítr|n|Počasí a příroda
der Himmel|nebe|n|Počasí a příroda
der Baum|strom|n|Počasí a příroda
die Blume|květina|n|Počasí a příroda
der Hund|pes|n|Zvířata
die Katze|kočka|n|Zvířata
das Tier|zvíře|n|Zvířata
der Vogel|pták|n|Zvířata
das Pferd|kůň|n|Zvířata
die Farbe|barva|n|Barvy
rot|červený|a|Barvy
blau|modrý|a|Barvy
grün|zelený|a|Barvy
gelb|žlutý|a|Barvy
schwarz|černý|a|Barvy
weiß|bílý|a|Barvy
grau|šedý|a|Barvy
braun|hnědý|a|Barvy
alt|starý|a|Přídavná jména
jung|mladý|a|Přídavná jména
schön|krásný, hezký|a|Přídavná jména
hässlich|ošklivý|a|Přídavná jména
lang|dlouhý|a|Přídavná jména
kurz|krátký|a|Přídavná jména
billig|levný|a|Přídavná jména
teuer|drahý|a|Přídavná jména
schlecht|špatný|a|Přídavná jména
richtig|správný|a|Přídavná jména
falsch|chybný, špatně|a|Přídavná jména
heiß|horký|a|Přídavná jména
leicht|lehký, snadný|a|Přídavná jména
schwer|těžký|a|Přídavná jména
langsam|pomalý, pomalu|a|Přídavná jména
laut|hlasitý|a|Přídavná jména
leise|tichý, potichu|a|Přídavná jména
müde|unavený|a|Přídavná jména
krank|nemocný|a|Přídavná jména
gesund|zdravý|a|Přídavná jména
glücklich|šťastný|a|Přídavná jména
traurig|smutný|a|Přídavná jména
lecker|chutný|a|Přídavná jména
süß|sladký|a|Přídavná jména
voll|plný|a|Přídavná jména
leer|prázdný|a|Přídavná jména
offen|otevřený|a|Přídavná jména
geschlossen|zavřený|a|Přídavná jména
frei|volný|a|Přídavná jména
nett|milý|a|Přídavná jména
freundlich|přátelský|a|Přídavná jména
toll|skvělý|a|Přídavná jména
wichtig|důležitý|a|Přídavná jména
fertig|hotový|a|Přídavná jména
nah|blízký|a|Přídavná jména
weit|daleký|a|Přídavná jména
sein|být|v|Základní slovesa
werden|stát se|v|Základní slovesa
machen|dělat|v|Základní slovesa
gehen|jít|v|Pohyb
kommen|přijít, přijet|v|Pohyb
fahren|jet|v|Pohyb
laufen|běžet, chodit|v|Pohyb
fliegen|letět|v|Pohyb
essen|jíst|v|Jídlo a pití
kochen|vařit|v|Jídlo a pití
bestellen|objednat|v|Jídlo a pití
bezahlen|zaplatit|v|Nakupování
kosten|stát (o ceně)|v|Nakupování
nehmen|vzít|v|Každodenní život
geben|dát|v|Každodenní život
bringen|přinést|v|Každodenní život
brauchen|potřebovat|v|Každodenní život
finden|najít|v|Každodenní život
sehen|vidět|v|Vnímání
hören|slyšet|v|Vnímání
lesen|číst|v|Vzdělávání
schreiben|psát|v|Vzdělávání
fragen|zeptat se|v|Komunikace
antworten|odpovědět|v|Komunikace
sagen|říct|v|Komunikace
heißen|jmenovat se|v|Komunikace
verstehen|rozumět|v|Komunikace
wissen|vědět|v|Myšlení
kennen|znát|v|Myšlení
glauben|věřit, myslet si|v|Myšlení
denken|myslet|v|Myšlení
möchten|chtěl bych|v|Modální slovesa
mögen|mít rád|v|Modální slovesa
können|moci, umět|v|Modální slovesa
müssen|muset|v|Modální slovesa
wollen|chtít|v|Modální slovesa
dürfen|smět|v|Modální slovesa
sollen|mít (povinnost)|v|Modální slovesa
spielen|hrát|v|Volný čas
schlafen|spát|v|Každodenní život
aufstehen|vstávat|v|Každodenní život
duschen|sprchovat se|v|Každodenní život
helfen|pomoct|v|Každodenní život
öffnen|otevřít|v|Každodenní život
schließen|zavřít|v|Každodenní život
warten|čekat|v|Každodenní život
bleiben|zůstat|v|Každodenní život
liegen|ležet|v|Každodenní život
stehen|stát|v|Každodenní život
sitzen|sedět|v|Každodenní život
leben|žít|v|Každodenní život
lieben|milovat|v|Vztahy
besuchen|navštívit|v|Volný čas
zeigen|ukázat|v|Komunikace
anrufen|zavolat (telefonem)|v|Komunikace
studieren|studovat|v|Vzdělávání
üben|cvičit, procvičovat|v|Vzdělávání
wiederholen|opakovat|v|Vzdělávání
beginnen|začít|v|Čas a kalendář
anfangen|začít|v|Čas a kalendář
enden|skončit|v|Čas a kalendář
reisen|cestovat|v|Cestování
tanzen|tančit|v|Volný čas
singen|zpívat|v|Volný čas
schwimmen|plavat|v|Volný čas
malen|malovat|v|Volný čas
fotografieren|fotit|v|Volný čas
einkaufen|nakupovat|v|Nakupování
verkaufen|prodat|v|Nakupování
mieten|pronajmout si|v|Bydlení
putzen|uklízet, čistit|v|Bydlení
waschen|prát, mýt|v|Bydlení
tragen|nosit|v|Oblečení
anziehen|obléct si|v|Oblečení
mitkommen|jít s někým|v|Pohyb
fernsehen|dívat se na televizi|v|Volný čas
treffen|potkat|v|Vztahy
suchen|hledat|v|Každodenní život
zahlen|platit|v|Nakupování
holen|přinést, dojít pro|v|Každodenní život
legen|položit|v|Každodenní život
stellen|postavit, dát|v|Každodenní život
setzen|posadit|v|Každodenní život
fallen|padat|v|Pohyb
gewinnen|vyhrát|v|Volný čas
verlieren|ztratit, prohrát|v|Každodenní život
vergessen|zapomenout|v|Myšlení
erklären|vysvětlit|v|Komunikace
erzählen|vyprávět|v|Komunikace
die Musik|hudba|n|Volný čas
der Film|film|n|Volný čas
das Spiel|hra|n|Volný čas
der Sport|sport|n|Volný čas
der Fußball|fotbal|n|Volný čas
das Hobby|koníček|n|Volný čas
der Urlaub|dovolená|n|Cestování
die Reise|cesta, výlet|n|Cestování
der Koffer|kufr|n|Cestování
der Pass|pas|n|Cestování
das Meer|moře|n|Cestování
der See|jezero|n|Cestování
der Berg|hora|n|Cestování
der Fluss|řeka|n|Cestování
der Weg|cesta|n|Místa
die Ecke|roh|n|Místa
die Mitte|střed|n|Místa
der Termin|termín, schůzka|n|Čas a kalendář
das Ende|konec|n|Čas a kalendář
der Anfang|začátek|n|Čas a kalendář
die Hilfe|pomoc|n|Každodenní život
das Problem|problém|n|Každodenní život
die Idee|nápad|n|Každodenní život
das Ding|věc|n|Každodenní život
die Sache|věc, záležitost|n|Každodenní život
die Zahl|číslo|n|Čísla
die Nummer|číslo (pořadové)|n|Čísla
die Person|osoba|n|Lidé a rodina
der Nachbar|soused|n|Lidé a rodina
die Nachbarin|sousedka|n|Lidé a rodina
der Gast|host|n|Lidé a rodina
der Kellner|číšník|n|Práce
die Rechnung|účet (k zaplacení)|n|Nakupování
die Karte|karta, lístek|n|Nakupování
die Speisekarte|jídelní lístek|n|Jídlo a pití
der Hunger|hlad|n|Jídlo a pití
der Durst|žízeň|n|Jídlo a pití
das Wasser|voda|n|Jídlo a pití
die Orange|pomeranč|n|Jídlo a pití
die Zitrone|citron|n|Jídlo a pití
der Joghurt|jogurt|n|Jídlo a pití
das Eis|zmrzlina, led|n|Jídlo a pití
das Hähnchen|kuře|n|Jídlo a pití
die Zwiebel|cibule|n|Jídlo a pití
das Öl|olej|n|Jídlo a pití
der Pfeffer|pepř|n|Jídlo a pití
das Messer|nůž|n|Jídlo a pití
die Gabel|vidlička|n|Jídlo a pití
der Löffel|lžíce|n|Jídlo a pití
`,
  A2: `
der Flughafen|letiště|n|Cestování
das Flugzeug|letadlo|n|Cestování
der Zug|vlak|n|Cestování
die Fahrkarte|jízdenka|n|Cestování
der Fahrplan|jízdní řád|n|Cestování
das Gleis|kolej, nástupiště|n|Cestování
die Abfahrt|odjezd|n|Cestování
die Ankunft|příjezd|n|Cestování
die Verspätung|zpoždění|n|Cestování
das Gepäck|zavazadla|n|Cestování
die Grenze|hranice|n|Cestování
das Ausland|zahraničí|n|Cestování
der Ausflug|výlet|n|Cestování
die Unterkunft|ubytování|n|Cestování
die Rezeption|recepce|n|Cestování
die Übernachtung|přenocování|n|Cestování
der Stadtplan|mapa města|n|Cestování
die Sehenswürdigkeit|pamětihodnost|n|Cestování
die Kirche|kostel|n|Místa
das Rathaus|radnice|n|Místa
die Brücke|most|n|Místa
der Markt|trh|n|Místa
das Zentrum|centrum|n|Místa
die Polizei|policie|n|Místa
das Theater|divadlo|n|Kultura
das Konzert|koncert|n|Kultura
die Ausstellung|výstava|n|Kultura
die Bibliothek|knihovna|n|Kultura
das Schwimmbad|bazén|n|Volný čas
der Verein|spolek, klub|n|Volný čas
die Party|večírek|n|Volný čas
das Fest|slavnost, oslava|n|Volný čas
das Geschenk|dárek|n|Volný čas
die Einladung|pozvánka|n|Volný čas
die Freizeit|volný čas|n|Volný čas
der Spaziergang|procházka|n|Volný čas
die Gitarre|kytara|n|Volný čas
das Klavier|klavír|n|Volný čas
das Lied|píseň|n|Kultura
das Bild|obraz, obrázek|n|Kultura
die Geschichte|příběh, dějiny|n|Kultura
der Roman|román|n|Kultura
die Zeitschrift|časopis|n|Komunikace
das Programm|program|n|Komunikace
die Sendung|pořad|n|Komunikace
die Werbung|reklama|n|Komunikace
das Gespräch|rozhovor|n|Komunikace
die Meinung|názor|n|Komunikace
der Vorschlag|návrh|n|Komunikace
die Information|informace|n|Komunikace
die Bitte|prosba|n|Komunikace
der Dank|díky, poděkování|n|Komunikace
der Gruß|pozdrav|n|Komunikace
die Entschuldigung|omluva|n|Komunikace
der Ausweis|průkaz|n|Úřady
das Formular|formulář|n|Úřady
die Unterschrift|podpis|n|Úřady
das Amt|úřad|n|Úřady
die Praxis|ordinace|n|Tělo a zdraví
die Krankheit|nemoc|n|Tělo a zdraví
die Erkältung|nachlazení|n|Tělo a zdraví
der Husten|kašel|n|Tělo a zdraví
die Schmerzen|bolesti|n|Tělo a zdraví
das Medikament|lék|n|Tělo a zdraví
das Rezept|recept|n|Tělo a zdraví
der Unfall|nehoda|n|Tělo a zdraví
die Gesundheit|zdraví|n|Tělo a zdraví
der Zahnarzt|zubař|n|Tělo a zdraví
die Versicherung|pojištění|n|Úřady
der Arbeitsplatz|pracovní místo|n|Práce
die Stelle|místo (pracovní)|n|Práce
der Lohn|mzda|n|Práce
das Gehalt|plat|n|Práce
die Bewerbung|žádost o místo|n|Práce
das Praktikum|praxe, stáž|n|Práce
der Feierabend|konec pracovní doby|n|Práce
die Pause|přestávka|n|Práce
die Besprechung|porada|n|Práce
der Kunde|zákazník|n|Práce
die Kundin|zákaznice|n|Práce
der Mitarbeiter|zaměstnanec|n|Práce
die Aufgabe|úkol|n|Práce
der Plan|plán|n|Práce
das Ziel|cíl|n|Práce
der Erfolg|úspěch|n|Práce
die Prüfung|zkouška|n|Vzdělávání
die Note|známka|n|Vzdělávání
das Zeugnis|vysvědčení|n|Vzdělávání
die Universität|univerzita|n|Vzdělávání
das Studium|studium|n|Vzdělávání
das Fach|předmět, obor|n|Vzdělávání
der Fehler|chyba|n|Vzdělávání
die Übung|cvičení|n|Vzdělávání
das Beispiel|příklad|n|Vzdělávání
die Regel|pravidlo|n|Vzdělávání
die Erklärung|vysvětlení|n|Vzdělávání
das Wörterbuch|slovník|n|Vzdělávání
die Seite|strana|n|Vzdělávání
der Text|text|n|Vzdělávání
die Mietwohnung|nájemní byt|n|Bydlení
die Miete|nájem|n|Bydlení
der Vermieter|pronajímatel|n|Bydlení
der Stock|patro|n|Bydlení
der Aufzug|výtah|n|Bydlení
die Treppe|schody|n|Bydlení
der Keller|sklep|n|Bydlení
die Heizung|topení|n|Bydlení
die Möbel|nábytek|n|Bydlení
der Kühlschrank|lednice|n|Bydlení
die Waschmaschine|pračka|n|Bydlení
der Herd|sporák|n|Bydlení
der Teppich|koberec|n|Bydlení
das Regal|regál, police|n|Bydlení
der Spiegel|zrcadlo|n|Bydlení
die Wand|stěna|n|Bydlení
der Boden|podlaha|n|Bydlení
die Decke|strop, deka|n|Bydlení
der Müll|odpadky|n|Bydlení
der Umzug|stěhování|n|Bydlení
die Umgebung|okolí|n|Bydlení
der Stadtteil|čtvrť|n|Místa
die Größe|velikost|n|Nakupování
das Angebot|nabídka|n|Nakupování
der Rabatt|sleva|n|Nakupování
die Quittung|účtenka|n|Nakupování
das Kaufhaus|obchodní dům|n|Nakupování
die Kreditkarte|kreditní karta|n|Nakupování
das Konto|účet (bankovní)|n|Nakupování
der Automat|automat|n|Nakupování
das Stück|kus|n|Nakupování
das Kilo|kilo|n|Nakupování
der Liter|litr|n|Nakupování
die Packung|balení|n|Nakupování
die Dose|plechovka|n|Nakupování
der Ring|prsten|n|Oblečení
die Brille|brýle|n|Oblečení
der Pullover|svetr|n|Oblečení
der Anzug|oblek|n|Oblečení
der Hut|klobouk|n|Oblečení
der Schal|šála|n|Oblečení
der Handschuh|rukavice|n|Oblečení
die Socke|ponožka|n|Oblečení
der Regenschirm|deštník|n|Oblečení
die Temperatur|teplota|n|Počasí a příroda
das Gewitter|bouřka|n|Počasí a příroda
die Wolke|mrak|n|Počasí a příroda
der Nebel|mlha|n|Počasí a příroda
der Wald|les|n|Počasí a příroda
die Wiese|louka|n|Počasí a příroda
das Feld|pole|n|Počasí a příroda
die Natur|příroda|n|Počasí a příroda
die Umwelt|životní prostředí|n|Počasí a příroda
die Luft|vzduch|n|Počasí a příroda
die Erde|země, hlína|n|Počasí a příroda
der Stern|hvězda|n|Počasí a příroda
der Mond|měsíc (na nebi)|n|Počasí a příroda
die Insel|ostrov|n|Cestování
der Strand|pláž|n|Cestování
das Ufer|břeh|n|Cestování
die Kuh|kráva|n|Zvířata
das Schwein|prase|n|Zvířata
die Maus|myš|n|Zvířata
der Ehemann|manžel|n|Lidé a rodina
die Ehefrau|manželka|n|Lidé a rodina
die Großeltern|prarodiče|n|Lidé a rodina
die Großmutter|babička|n|Lidé a rodina
der Großvater|dědeček|n|Lidé a rodina
der Onkel|strýc|n|Lidé a rodina
die Tante|teta|n|Lidé a rodina
der Cousin|bratranec|n|Lidé a rodina
die Cousine|sestřenice|n|Lidé a rodina
die Geschwister|sourozenci|n|Lidé a rodina
der Enkel|vnuk|n|Lidé a rodina
die Hochzeit|svatba|n|Lidé a rodina
die Liebe|láska|n|Vztahy
das Paar|pár|n|Vztahy
der Partner|partner|n|Vztahy
die Partnerin|partnerka|n|Vztahy
der Bekannte|známý (člověk)|n|Vztahy
die Gruppe|skupina|n|Vztahy
die Gefühle|pocity|n|Vztahy
die Angst|strach|n|Vztahy
die Freude|radost|n|Vztahy
der Spaß|zábava, legrace|n|Vztahy
das Glück|štěstí|n|Vztahy
die Lust|chuť (něco dělat)|n|Vztahy
der Ärger|zlost, potíže|n|Vztahy
ankommen|přijet, dorazit|v|Cestování
abfahren|odjet|v|Cestování
umsteigen|přestoupit|v|Cestování
einsteigen|nastoupit|v|Cestování
aussteigen|vystoupit|v|Cestování
buchen|rezervovat (zájezd)|v|Cestování
reservieren|rezervovat|v|Cestování
packen|balit|v|Cestování
übernachten|přespat|v|Cestování
wandern|chodit na túry|v|Volný čas
Rad fahren|jezdit na kole|v|Volný čas
joggen|běhat (rekreačně)|v|Volný čas
feiern|slavit|v|Volný čas
einladen|pozvat|v|Volný čas
schenken|darovat|v|Volný čas
gratulieren|blahopřát|v|Volný čas
sich freuen|těšit se, mít radost|v|Vztahy
sich treffen|scházet se|v|Vztahy
heiraten|vzít se|v|Vztahy
kennenlernen|seznámit se|v|Vztahy
lachen|smát se|v|Vztahy
weinen|plakat|v|Vztahy
hoffen|doufat|v|Myšlení
meinen|mínit, myslet|v|Myšlení
vergleichen|srovnávat|v|Myšlení
wählen|vybrat, volit|v|Myšlení
entscheiden|rozhodnout|v|Myšlení
planen|plánovat|v|Myšlení
versuchen|zkusit|v|Myšlení
erinnern|připomenout|v|Myšlení
sich erinnern|vzpomínat si|v|Myšlení
vorstellen|představit|v|Komunikace
sich vorstellen|představit se|v|Komunikace
besprechen|probrat|v|Komunikace
diskutieren|diskutovat|v|Komunikace
empfehlen|doporučit|v|Komunikace
berichten|informovat, podat zprávu|v|Komunikace
beschreiben|popsat|v|Komunikace
buchstabieren|hláskovat|v|Komunikace
telefonieren|telefonovat|v|Komunikace
schicken|poslat|v|Komunikace
senden|odeslat|v|Komunikace
bekommen|dostat|v|Každodenní život
benutzen|používat|v|Každodenní život
brennen|hořet|v|Každodenní život
drucken|tisknout|v|Technika
herunterladen|stáhnout|v|Technika
speichern|uložit|v|Technika
ausmachen|vypnout|v|Technika
anmachen|zapnout|v|Technika
funktionieren|fungovat|v|Technika
kaputt|rozbitý|a|Technika
reparieren|opravit|v|Technika
ändern|změnit|v|Každodenní život
aufräumen|uklidit|v|Bydlení
umziehen|stěhovat se|v|Bydlení
einziehen|nastěhovat se|v|Bydlení
ausziehen|vystěhovat se, svléknout|v|Bydlení
sich umziehen|převléknout se|v|Oblečení
passen|hodit se, padnout|v|Oblečení
anprobieren|vyzkoušet (oblečení)|v|Oblečení
gefallen|líbit se|v|Vztahy
gehören|patřit|v|Každodenní život
schmecken|chutnat|v|Jídlo a pití
probieren|ochutnat, zkusit|v|Jídlo a pití
backen|péct|v|Jídlo a pití
braten|smažit, péct|v|Jídlo a pití
schneiden|krájet|v|Jídlo a pití
frühstücken|snídat|v|Jídlo a pití
abholen|vyzvednout|v|Každodenní život
mitbringen|přinést s sebou|v|Každodenní život
zurückkommen|vrátit se|v|Pohyb
zurückgeben|vrátit (věc)|v|Každodenní život
ausgeben|utratit|v|Nakupování
sparen|šetřit|v|Nakupování
leihen|půjčit|v|Nakupování
tauschen|vyměnit|v|Nakupování
bestehen|obstát, složit (zkoušku)|v|Vzdělávání
lernen|učit se|v|Vzdělávání
unterrichten|vyučovat|v|Vzdělávání
korrigieren|opravit (chybu)|v|Vzdělávání
übersetzen|přeložit|v|Vzdělávání
ausfüllen|vyplnit|v|Úřady
unterschreiben|podepsat|v|Úřady
anmelden|přihlásit|v|Úřady
abmelden|odhlásit|v|Úřady
verdienen|vydělávat|v|Práce
sich bewerben|ucházet se o místo|v|Práce
kündigen|dát výpověď|v|Práce
erledigen|vyřídit|v|Práce
organisieren|organizovat|v|Práce
kontrollieren|kontrolovat|v|Práce
schaffen|zvládnout|v|Práce
weh tun|bolet|v|Tělo a zdraví
sich fühlen|cítit se|v|Tělo a zdraví
husten|kašlat|v|Tělo a zdraví
sich ausruhen|odpočinout si|v|Tělo a zdraví
regnen|pršet|v|Počasí a příroda
schneien|sněžit|v|Počasí a příroda
scheinen|svítit|v|Počasí a příroda
blühen|kvést|v|Počasí a příroda
klettern|lézt|v|Volný čas
segeln|plachtit|v|Volný čas
beliebt|oblíbený|a|Přídavná jména
bekannt|známý|a|Přídavná jména
berühmt|slavný|a|Přídavná jména
interessant|zajímavý|a|Přídavná jména
langweilig|nudný|a|Přídavná jména
lustig|vtipný, veselý|a|Přídavná jména
ernst|vážný|a|Přídavná jména
ruhig|klidný|a|Přídavná jména
nervös|nervózní|a|Přídavná jména
zufrieden|spokojený|a|Přídavná jména
fleißig|pilný|a|Přídavná jména
faul|líný|a|Přídavná jména
höflich|zdvořilý|a|Přídavná jména
pünktlich|dochvilný|a|Přídavná jména
sauber|čistý|a|Přídavná jména
schmutzig|špinavý|a|Přídavná jména
hell|světlý|a|Přídavná jména
dunkel|tmavý|a|Přídavná jména
breit|široký|a|Přídavná jména
schmal|úzký|a|Přídavná jména
hoch|vysoký|a|Přídavná jména
tief|hluboký|a|Přídavná jména
dick|tlustý|a|Přídavná jména
dünn|tenký|a|Přídavná jména
stark|silný|a|Přídavná jména
schwach|slabý|a|Přídavná jména
weich|měkký|a|Přídavná jména
hart|tvrdý|a|Přídavná jména
nass|mokrý|a|Přídavná jména
trocken|suchý|a|Přídavná jména
sicher|jistý, bezpečný|a|Přídavná jména
gefährlich|nebezpečný|a|Přídavná jména
möglich|možný|a|Přídavná jména
unmöglich|nemožný|a|Přídavná jména
einfach|jednoduchý|a|Přídavná jména
schwierig|obtížný|a|Přídavná jména
praktisch|praktický|a|Přídavná jména
modern|moderní|a|Přídavná jména
bequem|pohodlný|a|Přídavná jména
günstig|výhodný|a|Přídavná jména
kostenlos|zdarma|a|Přídavná jména
pleite|na mizině|a|Přídavná jména
verheiratet|ženatý, vdaná|a|Přídavná jména
ledig|svobodný|a|Přídavná jména
geschieden|rozvedený|a|Přídavná jména
allein|sám|a|Přídavná jména
zusammen|spolu|a|Příslovce
wieder|znovu|a|Příslovce
genug|dost|a|Příslovce
ziemlich|docela|a|Příslovce
fast|skoro|a|Příslovce
etwa|asi, přibližně|a|Příslovce
genau|přesně|a|Příslovce
besonders|zvlášť, obzvlášť|a|Příslovce
leider|bohužel|a|Příslovce
vielleicht|možná|a|Příslovce
natürlich|samozřejmě|a|Příslovce
wirklich|opravdu|a|Příslovce
sofort|okamžitě|a|Čas a frekvence
selten|zřídka|a|Čas a frekvence
meistens|většinou|a|Čas a frekvence
zuerst|nejdřív|a|Čas a frekvence
dann|pak|a|Čas a frekvence
danach|potom|a|Čas a frekvence
zuletzt|naposledy, nakonec|a|Čas a frekvence
vorher|předtím|a|Čas a frekvence
nachher|potom, později|a|Čas a frekvence
damals|tehdy|a|Čas a frekvence
neulich|nedávno|a|Čas a frekvence
übermorgen|pozítří|a|Čas a frekvence
vorgestern|předevčírem|a|Čas a frekvence
irgendwo|někde|a|Místa
nirgends|nikde|a|Místa
draußen|venku|a|Místa
drinnen|uvnitř|a|Místa
vorne|vpředu|a|Místa
hinten|vzadu|a|Místa
neben|vedle|a|Předložky
hinter|za|a|Předložky
über|nad, přes|a|Předložky
unter|pod|a|Předložky
zwischen|mezi|a|Předložky
gegenüber|naproti|a|Předložky
durch|skrz|a|Předložky
gegen|proti|a|Předložky
bis|až, do|a|Předložky
seit|od (časově)|a|Předložky
ab|od|a|Předložky
weil|protože|a|Spojky
dass|že|a|Spojky
wenn|když, jestliže|a|Spojky
ob|zda|a|Spojky
als|když (v minulosti), než|a|Spojky
deshalb|proto|a|Spojky
trotzdem|přesto|a|Spojky
sondern|nýbrž, ale|a|Spojky
etwas|něco|a|Zájmena
nichts|nic|a|Zájmena
alles|všechno|a|Zájmena
jemand|někdo|a|Zájmena
niemand|nikdo|a|Zájmena
jeder / jede|každý / každá|a|Zájmena
dieser / diese|tento / tato|a|Zájmena
andere|jiný|a|Zájmena
einige|několik|a|Zájmena
viele|mnozí, hodně|a|Zájmena
beide|oba|a|Zájmena
das Gesicht|obličej|n|Tělo a zdraví
der Hals|krk|n|Tělo a zdraví
die Schulter|rameno|n|Tělo a zdraví
das Knie|koleno|n|Tělo a zdraví
der Finger|prst|n|Tělo a zdraví
das Herz|srdce|n|Tělo a zdraví
das Blut|krev|n|Tělo a zdraví
die Haut|kůže|n|Tělo a zdraví
der Termin|schůzka|n|Čas a kalendář
der Kalender|kalendář|n|Čas a kalendář
das Datum|datum|n|Čas a kalendář
der Feiertag|svátek|n|Čas a kalendář
Weihnachten|Vánoce|n|Čas a kalendář
Ostern|Velikonoce|n|Čas a kalendář
das Jahrhundert|století|n|Čas a kalendář
die Vergangenheit|minulost|n|Čas a kalendář
die Zukunft|budoucnost|n|Čas a kalendář
die Gegenwart|přítomnost|n|Čas a kalendář
der Moment|okamžik|n|Čas a kalendář
der Augenblick|okamžik|n|Čas a kalendář
das Getränk|nápoj|n|Jídlo a pití
das Mineralwasser|minerální voda|n|Jídlo a pití
die Limonade|limonáda|n|Jídlo a pití
das Gericht|pokrm, soud|n|Jídlo a pití
die Vorspeise|předkrm|n|Jídlo a pití
die Nachspeise|dezert|n|Jídlo a pití
das Rindfleisch|hovězí maso|n|Jídlo a pití
das Schweinefleisch|vepřové maso|n|Jídlo a pití
die Erdbeere|jahoda|n|Jídlo a pití
die Kirsche|třešeň|n|Jídlo a pití
die Birne|hruška|n|Jídlo a pití
die Gurke|okurka|n|Jídlo a pití
die Karotte|mrkev|n|Jídlo a pití
der Knoblauch|česnek|n|Jídlo a pití
die Sahne|smetana|n|Jídlo a pití
der Honig|med|n|Jídlo a pití
die Marmelade|marmeláda|n|Jídlo a pití
das Mehl|mouka|n|Jídlo a pití
der Senf|hořčice|n|Jídlo a pití
das Trinkgeld|spropitné|n|Jídlo a pití
die Kneipe|hospoda|n|Jídlo a pití
die Bar|bar|n|Jídlo a pití
die Bedienung|obsluha|n|Jídlo a pití
das Gewicht|váha|n|Tělo a zdraví
die Diät|dieta|n|Tělo a zdraví
der Schlaf|spánek|n|Tělo a zdraví
der Traum|sen|n|Tělo a zdraví
das Leben|život|n|Každodenní život
der Alltag|všední den|n|Každodenní život
die Gewohnheit|zvyk|n|Každodenní život
die Ordnung|pořádek|n|Každodenní život
die Nähe|blízkost|n|Místa
die Richtung|směr|n|Místa
die Kreuzung|křižovatka|n|Doprava
die Ampel|semafor|n|Doprava
der Parkplatz|parkoviště|n|Doprava
die Autobahn|dálnice|n|Doprava
der Verkehr|doprava, provoz|n|Doprava
der Stau|zácpa|n|Doprava
der Führerschein|řidičský průkaz|n|Doprava
die Tankstelle|benzinka|n|Doprava
das Benzin|benzín|n|Doprava
die Fahrt|jízda|n|Doprava
der Fahrer|řidič|n|Doprava
das Schiff|loď|n|Doprava
das Boot|člun|n|Doprava
der Hafen|přístav|n|Doprava
die Landkarte|mapa|n|Cestování
der Tourist|turista|n|Cestování
die Kamera|fotoaparát|n|Technika
der Bildschirm|obrazovka|n|Technika
die Tastatur|klávesnice|n|Technika
das Passwort|heslo|n|Technika
die Webseite|webová stránka|n|Technika
die App|aplikace|n|Technika
das Netz|síť|n|Technika
der Drucker|tiskárna|n|Technika
das Radio|rádio|n|Technika
das Licht|světlo|n|Bydlení
der Strom|elektřina, proud|n|Bydlení
das Handtuch|ručník|n|Bydlení
die Seife|mýdlo|n|Bydlení
die Zahnbürste|zubní kartáček|n|Bydlení
das Kissen|polštář|n|Bydlení
der Topf|hrnec|n|Bydlení
die Pfanne|pánev|n|Bydlení
der Becher|kelímek, hrnek|n|Bydlení
das Paket|balík|n|Komunikace
die Briefmarke|poštovní známka|n|Komunikace
der Umschlag|obálka|n|Komunikace
die Postleitzahl|PSČ|n|Komunikace
die Sprechstunde|ordinační hodiny|n|Tělo a zdraví
der Notfall|nouzový případ|n|Tělo a zdraví
der Krankenwagen|sanitka|n|Tělo a zdraví
die Feuerwehr|hasiči|n|Úřady
das Feuer|oheň|n|Každodenní život
die Gefahr|nebezpečí|n|Každodenní život
der Dieb|zloděj|n|Každodenní život
die Ruhe|klid|n|Každodenní život
der Lärm|hluk|n|Každodenní život
`,
  B1: `
die Erfahrung|zkušenost|n|Práce
die Ausbildung|vzdělání, vyučení|n|Práce
die Weiterbildung|další vzdělávání|n|Práce
der Lebenslauf|životopis|n|Práce
das Vorstellungsgespräch|pracovní pohovor|n|Práce
die Arbeitszeit|pracovní doba|n|Práce
die Überstunden|přesčasy|n|Práce
der Arbeitgeber|zaměstnavatel|n|Práce
der Arbeitnehmer|zaměstnanec|n|Práce
die Abteilung|oddělení|n|Práce
die Leitung|vedení|n|Práce
das Unternehmen|podnik|n|Práce
der Betrieb|provoz, závod|n|Práce
die Branche|obor, odvětví|n|Práce
die Kenntnisse|znalosti|n|Práce
die Fähigkeit|schopnost|n|Práce
die Verantwortung|zodpovědnost|n|Práce
die Arbeitslosigkeit|nezaměstnanost|n|Společnost
die Gesellschaft|společnost|n|Společnost
die Politik|politika|n|Společnost
die Regierung|vláda|n|Společnost
der Staat|stát|n|Společnost
das Gesetz|zákon|n|Společnost
die Wahl|volby, výběr|n|Společnost
die Bürger|občané|n|Společnost
die Steuer|daň|n|Společnost
die Wirtschaft|hospodářství|n|Společnost
die Industrie|průmysl|n|Společnost
der Handel|obchod (odvětví)|n|Společnost
die Kultur|kultura|n|Společnost
die Tradition|tradice|n|Společnost
die Religion|náboženství|n|Společnost
die Bevölkerung|obyvatelstvo|n|Společnost
die Generation|generace|n|Společnost
die Jugend|mládež|n|Společnost
die Rente|důchod|n|Společnost
die Umweltverschmutzung|znečištění prostředí|n|Životní prostředí
der Klimawandel|změna klimatu|n|Životní prostředí
die Energie|energie|n|Životní prostředí
der Abfall|odpad|n|Životní prostředí
das Recycling|recyklace|n|Životní prostředí
die Mülltrennung|třídění odpadu|n|Životní prostředí
die Ernährung|výživa|n|Zdraví
die Bewegung|pohyb|n|Zdraví
der Stress|stres|n|Zdraví
die Behandlung|léčba|n|Zdraví
die Untersuchung|vyšetření|n|Zdraví
die Verletzung|zranění|n|Zdraví
die Operation|operace|n|Zdraví
die Allergie|alergie|n|Zdraví
die Entwicklung|vývoj|n|Myšlení
der Grund|důvod|n|Myšlení
die Ursache|příčina|n|Myšlení
die Folge|následek|n|Myšlení
das Ergebnis|výsledek|n|Myšlení
die Möglichkeit|možnost|n|Myšlení
die Wahrheit|pravda|n|Myšlení
die Lüge|lež|n|Myšlení
der Zweifel|pochybnost|n|Myšlení
die Entscheidung|rozhodnutí|n|Myšlení
der Unterschied|rozdíl|n|Myšlení
der Vergleich|srovnání|n|Myšlení
der Vorteil|výhoda|n|Myšlení
der Nachteil|nevýhoda|n|Myšlení
die Bedeutung|význam|n|Myšlení
das Thema|téma|n|Komunikace
der Inhalt|obsah|n|Komunikace
der Artikel|článek|n|Komunikace
die Diskussion|diskuze|n|Komunikace
das Argument|argument|n|Komunikace
die Beschwerde|stížnost|n|Komunikace
die Auskunft|informace, podání zprávy|n|Komunikace
die Mitteilung|sdělení|n|Komunikace
die Anzeige|inzerát, oznámení|n|Komunikace
die Sprachkenntnisse|jazykové znalosti|n|Vzdělávání
die Aussprache|výslovnost|n|Vzdělávání
die Grammatik|gramatika|n|Vzdělávání
der Wortschatz|slovní zásoba|n|Vzdělávání
die Bildung|vzdělání|n|Vzdělávání
die Wissenschaft|věda|n|Vzdělávání
die Forschung|výzkum|n|Vzdělávání
das Wissen|vědění|n|Vzdělávání
die Vorbereitung|příprava|n|Vzdělávání
der Abschluss|absolvování, závěr|n|Vzdělávání
das Semester|semestr|n|Vzdělávání
die Vorlesung|přednáška|n|Vzdělávání
die Teilnahme|účast|n|Vzdělávání
der Teilnehmer|účastník|n|Vzdělávání
die Veranstaltung|akce, událost|n|Volný čas
die Eintrittskarte|vstupenka|n|Volný čas
der Eintritt|vstup, vstupné|n|Volný čas
die Vorstellung|představení|n|Volný čas
die Mannschaft|tým, mužstvo|n|Volný čas
das Training|trénink|n|Volný čas
der Wettbewerb|soutěž|n|Volný čas
die Erholung|odpočinek|n|Volný čas
die Landschaft|krajina|n|Cestování
die Gegend|oblast, okolí|n|Cestování
die Hauptstadt|hlavní město|n|Cestování
die Kontrolle|kontrola|n|Cestování
der Zoll|clo|n|Cestování
die Währung|měna|n|Cestování
der Aufenthalt|pobyt|n|Cestování
die Buchung|rezervace|n|Cestování
die Bestätigung|potvrzení|n|Cestování
die Erlaubnis|povolení|n|Úřady
die Genehmigung|schválení|n|Úřady
die Behörde|úřad|n|Úřady
der Antrag|žádost|n|Úřady
die Gebühr|poplatek|n|Úřady
der Vertrag|smlouva|n|Úřady
die Kündigung|výpověď|n|Úřady
die Frist|lhůta|n|Úřady
die Unterlagen|podklady|n|Úřady
der Nachweis|doklad|n|Úřady
die Bescheinigung|potvrzení|n|Úřady
die Wohnungssuche|hledání bytu|n|Bydlení
die Nebenkosten|vedlejší náklady|n|Bydlení
die Kaution|kauce|n|Bydlení
der Mieter|nájemník|n|Bydlení
das Erdgeschoss|přízemí|n|Bydlení
das Stockwerk|patro|n|Bydlení
die Ausstattung|vybavení|n|Bydlení
die Lage|poloha|n|Bydlení
das Gebäude|budova|n|Místa
die Fabrik|továrna|n|Místa
die Werkstatt|dílna|n|Místa
die Botschaft|velvyslanectví|n|Úřady
das Konsulat|konzulát|n|Úřady
das Einkommen|příjem|n|Peníze
die Ausgaben|výdaje|n|Peníze
die Kosten|náklady|n|Peníze
die Schulden|dluhy|n|Peníze
der Kredit|úvěr|n|Peníze
die Zinsen|úroky|n|Peníze
die Überweisung|převod|n|Peníze
das Bargeld|hotovost|n|Peníze
der Charakter|povaha|n|Vztahy
die Eigenschaft|vlastnost|n|Vztahy
das Verhalten|chování|n|Vztahy
die Beziehung|vztah|n|Vztahy
die Freundschaft|přátelství|n|Vztahy
das Vertrauen|důvěra|n|Vztahy
der Streit|hádka|n|Vztahy
die Geduld|trpělivost|n|Vztahy
der Respekt|respekt|n|Vztahy
die Sorge|starost|n|Vztahy
die Überraschung|překvapení|n|Vztahy
die Enttäuschung|zklamání|n|Vztahy
der Mut|odvaha|n|Vztahy
vorbereiten|připravit|v|Práce
sich vorbereiten|připravit se|v|Práce
erreichen|dosáhnout|v|Práce
entwickeln|vyvinout, rozvíjet|v|Práce
leiten|vést, řídit|v|Práce
führen|vést|v|Práce
verbessern|zlepšit|v|Práce
erhöhen|zvýšit|v|Práce
senken|snížit|v|Práce
teilnehmen|zúčastnit se|v|Práce
vereinbaren|dohodnout|v|Práce
verschieben|odložit, posunout|v|Práce
absagen|zrušit (schůzku)|v|Práce
zusagen|přislíbit|v|Práce
bestätigen|potvrdit|v|Práce
informieren|informovat|v|Komunikace
mitteilen|sdělit|v|Komunikace
sich beschweren|stěžovat si|v|Komunikace
sich entschuldigen|omluvit se|v|Komunikace
behaupten|tvrdit|v|Komunikace
begründen|zdůvodnit|v|Komunikace
überzeugen|přesvědčit|v|Komunikace
widersprechen|odporovat|v|Komunikace
zustimmen|souhlasit|v|Komunikace
ablehnen|odmítnout|v|Komunikace
akzeptieren|přijmout, akceptovat|v|Komunikace
kritisieren|kritizovat|v|Komunikace
loben|chválit|v|Komunikace
beantworten|odpovědět na|v|Komunikace
nachdenken|přemýšlet|v|Myšlení
überlegen|rozmyslet si|v|Myšlení
sich entscheiden|rozhodnout se|v|Myšlení
feststellen|zjistit|v|Myšlení
bemerken|všimnout si|v|Myšlení
beachten|dbát na|v|Myšlení
vermuten|domnívat se|v|Myšlení
erwarten|očekávat|v|Myšlení
befürchten|obávat se|v|Myšlení
sich interessieren|zajímat se|v|Myšlení
sich kümmern|starat se|v|Vztahy
sich verlieben|zamilovat se|v|Vztahy
sich trennen|rozejít se|v|Vztahy
sich streiten|hádat se|v|Vztahy
vertrauen|důvěřovat|v|Vztahy
vermissen|postrádat, stýskat se|v|Vztahy
unterstützen|podporovat|v|Vztahy
sich ärgern|zlobit se|v|Vztahy
sich gewöhnen|zvyknout si|v|Každodenní život
sich beeilen|pospíšit si|v|Každodenní život
sich verspäten|opozdit se|v|Každodenní život
sich setzen|posadit se|v|Každodenní život
sich waschen|umýt se|v|Každodenní život
sich anziehen|obléknout se|v|Každodenní život
sich langweilen|nudit se|v|Volný čas
sich erholen|zotavit se, odpočinout si|v|Zdraví
sich verletzen|zranit se|v|Zdraví
behandeln|léčit, jednat s|v|Zdraví
untersuchen|vyšetřit|v|Zdraví
abnehmen|zhubnout|v|Zdraví
zunehmen|přibrat|v|Zdraví
verhindern|zabránit|v|Společnost
schützen|chránit|v|Životní prostředí
trennen|třídit, oddělit|v|Životní prostředí
verbrauchen|spotřebovat|v|Životní prostředí
produzieren|vyrábět|v|Společnost
herstellen|vyrábět|v|Společnost
liefern|dodat|v|Společnost
umtauschen|vyměnit (zboží)|v|Nakupování
reklamieren|reklamovat|v|Nakupování
überweisen|převést (peníze)|v|Peníze
abheben|vybrat (peníze)|v|Peníze
leisten|dovolit si, vykonat|v|Peníze
beantragen|požádat o|v|Úřady
genehmigen|schválit|v|Úřady
verlängern|prodloužit|v|Úřady
erlauben|dovolit|v|Úřady
verbieten|zakázat|v|Úřady
zulassen|připustit|v|Úřady
benötigen|potřebovat|v|Úřady
besitzen|vlastnit|v|Každodenní život
enthalten|obsahovat|v|Každodenní život
entstehen|vzniknout|v|Myšlení
passieren|stát se|v|Každodenní život
geschehen|stát se, přihodit se|v|Každodenní život
vorkommen|vyskytovat se|v|Každodenní život
klingen|znít|v|Vnímání
riechen|vonět, čichat|v|Vnímání
fühlen|cítit|v|Vnímání
beobachten|pozorovat|v|Vnímání
bemühen|snažit se|v|Práce
gelingen|podařit se|v|Práce
scheitern|ztroskotat|v|Práce
aufhören|přestat|v|Čas a kalendář
fortsetzen|pokračovat|v|Čas a kalendář
dauern|trvat|v|Čas a kalendář
verbringen|strávit (čas)|v|Čas a kalendář
sich lohnen|vyplatit se|v|Peníze
ausreichend|dostatečný|a|Přídavná jména
notwendig|nutný|a|Přídavná jména
nötig|potřebný|a|Přídavná jména
selbstständig|samostatný|a|Přídavná jména
zuverlässig|spolehlivý|a|Přídavná jména
ehrlich|upřímný|a|Přídavná jména
geduldig|trpělivý|a|Přídavná jména
neugierig|zvědavý|a|Přídavná jména
eifersüchtig|žárlivý|a|Přídavná jména
stolz|hrdý|a|Přídavná jména
überrascht|překvapený|a|Přídavná jména
enttäuscht|zklamaný|a|Přídavná jména
begeistert|nadšený|a|Přídavná jména
verantwortlich|zodpovědný|a|Přídavná jména
erfolgreich|úspěšný|a|Přídavná jména
gemütlich|útulný|a|Přídavná jména
anstrengend|namáhavý|a|Přídavná jména
spannend|napínavý|a|Přídavná jména
wunderbar|nádherný|a|Přídavná jména
schrecklich|hrozný|a|Přídavná jména
fremd|cizí|a|Přídavná jména
öffentlich|veřejný|a|Přídavná jména
privat|soukromý|a|Přídavná jména
persönlich|osobní|a|Přídavná jména
international|mezinárodní|a|Přídavná jména
ausländisch|zahraniční|a|Přídavná jména
deutschsprachig|německy mluvící|a|Přídavná jména
gültig|platný|a|Přídavná jména
freiwillig|dobrovolný|a|Přídavná jména
regelmäßig|pravidelný|a|Přídavná jména
ständig|neustálý|a|Přídavná jména
aktuell|aktuální|a|Přídavná jména
ähnlich|podobný|a|Přídavná jména
verschieden|různý|a|Přídavná jména
gleichzeitig|současně|a|Příslovce
außerdem|kromě toho|a|Příslovce
ebenfalls|rovněž|a|Příslovce
eigentlich|vlastně|a|Příslovce
hoffentlich|doufejme|a|Příslovce
wahrscheinlich|pravděpodobně|a|Příslovce
bestimmt|určitě|a|Příslovce
sicherlich|jistě|a|Příslovce
plötzlich|náhle|a|Příslovce
endlich|konečně|a|Příslovce
inzwischen|mezitím|a|Příslovce
bisher|dosud|a|Příslovce
sonst|jinak|a|Příslovce
stattdessen|místo toho|a|Příslovce
trotz|navzdory|a|Předložky
wegen|kvůli|a|Předložky
während|během|a|Předložky
statt|místo|a|Předložky
innerhalb|uvnitř, během|a|Předložky
außerhalb|mimo|a|Předložky
entlang|podél|a|Předložky
obwohl|ačkoli|a|Spojky
damit|aby|a|Spojky
bevor|než, předtím než|a|Spojky
nachdem|poté co|a|Spojky
seitdem|od té doby co|a|Spojky
sobald|jakmile|a|Spojky
falls|pokud, v případě že|a|Spojky
solange|dokud, pokud|a|Spojky
sowohl ... als auch|jak ... tak i|a|Spojky
weder ... noch|ani ... ani|a|Spojky
entweder ... oder|buď ... nebo|a|Spojky
nicht nur ... sondern auch|nejen ... ale i|a|Spojky
je ... desto|čím ... tím|a|Spojky
der Bereich|oblast|n|Práce
das Projekt|projekt|n|Práce
die Sitzung|zasedání|n|Práce
das Protokoll|zápis|n|Práce
der Bericht|zpráva|n|Práce
die Präsentation|prezentace|n|Práce
die Konferenz|konference|n|Práce
der Auftrag|zakázka|n|Práce
die Lieferung|dodávka|n|Práce
die Qualität|kvalita|n|Práce
die Menge|množství|n|Práce
das Material|materiál|n|Práce
das Werkzeug|nástroj|n|Práce
die Maschine|stroj|n|Práce
das Gerät|přístroj|n|Technika
die Technik|technika|n|Technika
die Software|software|n|Technika
die Datei|soubor|n|Technika
der Anhang|příloha|n|Technika
die Anmeldung|přihlášení, registrace|n|Technika
der Zugang|přístup|n|Technika
die Verbindung|spojení|n|Technika
der Akku|baterie|n|Technika
das Ladegerät|nabíječka|n|Technika
die Medien|média|n|Komunikace
der Journalist|novinář|n|Komunikace
die Umfrage|anketa|n|Komunikace
die Statistik|statistika|n|Komunikace
die Ansicht|názor, pohled|n|Komunikace
der Standpunkt|stanovisko|n|Komunikace
der Eindruck|dojem|n|Myšlení
die Erinnerung|vzpomínka|n|Myšlení
das Gedächtnis|paměť|n|Myšlení
die Fantasie|fantazie|n|Myšlení
die Lösung|řešení|n|Myšlení
die Schwierigkeit|obtíž|n|Myšlení
das Risiko|riziko|n|Myšlení
die Chance|šance|n|Myšlení
der Zufall|náhoda|n|Myšlení
die Absicht|úmysl|n|Myšlení
der Wunsch|přání|n|Myšlení
die Hoffnung|naděje|n|Myšlení
die Kindheit|dětství|n|Lidé a rodina
die Erziehung|výchova|n|Lidé a rodina
der Kindergarten|školka|n|Lidé a rodina
die Schwangerschaft|těhotenství|n|Lidé a rodina
die Geburt|narození|n|Lidé a rodina
der Tod|smrt|n|Lidé a rodina
die Beerdigung|pohřeb|n|Lidé a rodina
der Verwandte|příbuzný|n|Lidé a rodina
die Nachbarschaft|sousedství|n|Lidé a rodina
der Ehepartner|manželský partner|n|Lidé a rodina
die Scheidung|rozvod|n|Lidé a rodina
das Haustier|domácí zvíře|n|Zvířata
die Ernte|sklizeň|n|Životní prostředí
die Pflanze|rostlina|n|Životní prostředí
das Klima|klima|n|Životní prostředí
die Hitze|horko|n|Počasí a příroda
die Kälte|zima, chlad|n|Počasí a příroda
der Sturm|bouře|n|Počasí a příroda
die Wettervorhersage|předpověď počasí|n|Počasí a příroda
die Jahreszeit|roční období|n|Počasí a příroda
der Grad|stupeň|n|Počasí a příroda
die Sorte|druh|n|Nakupování
die Marke|značka|n|Nakupování
die Garantie|záruka|n|Nakupování
die Reklamation|reklamace|n|Nakupování
der Umtausch|výměna (zboží)|n|Nakupování
die Bestellung|objednávka|n|Nakupování
die Lieferadresse|doručovací adresa|n|Nakupování
die Zahlung|platba|n|Peníze
der Betrag|částka|n|Peníze
die Summe|součet, suma|n|Peníze
das Vermögen|majetek|n|Peníze
der Gewinn|zisk, výhra|n|Peníze
der Verlust|ztráta|n|Peníze
die Mahlzeit|jídlo (chod), pokrm|n|Jídlo a pití
die Zutat|přísada|n|Jídlo a pití
der Geschmack|chuť|n|Jídlo a pití
das Gewürz|koření|n|Jídlo a pití
die Portion|porce|n|Jídlo a pití
vegetarisch|vegetariánský|a|Jídlo a pití
scharf|pálivý, ostrý|a|Jídlo a pití
sauer|kyselý|a|Jídlo a pití
bitter|hořký|a|Jídlo a pití
salzig|slaný|a|Jídlo a pití
roh|syrový|a|Jídlo a pití
gekocht|vařený|a|Jídlo a pití
satt|sytý|a|Jídlo a pití
hungrig|hladový|a|Jídlo a pití
durstig|žíznivý|a|Jídlo a pití
übrig|zbylý|a|Přídavná jména
fehlen|chybět|v|Každodenní život
reichen|stačit|v|Každodenní život
merken|všimnout si, zapamatovat si|v|Myšlení
lösen|vyřešit|v|Myšlení
messen|měřit|v|Práce
wiegen|vážit|v|Práce
zählen|počítat|v|Čísla
rechnen|počítat (matematicky)|v|Čísla
steigen|stoupat|v|Pohyb
sinken|klesat|v|Pohyb
springen|skákat|v|Pohyb
rennen|utíkat|v|Pohyb
ziehen|táhnout|v|Pohyb
drücken|tlačit, mačkat|v|Pohyb
werfen|hodit|v|Pohyb
fangen|chytit|v|Pohyb
heben|zvednout|v|Pohyb
schieben|strkat|v|Pohyb
drehen|otočit|v|Pohyb
folgen|následovat|v|Pohyb
begleiten|doprovodit|v|Pohyb
verlassen|opustit|v|Pohyb
betreten|vstoupit|v|Pohyb
sich bewegen|hýbat se|v|Zdraví
atmen|dýchat|v|Zdraví
schwitzen|potit se|v|Zdraví
frieren|mrznout|v|Zdraví
der Bürgermeister|starosta|n|Společnost
die Stadtverwaltung|městský úřad|n|Úřady
die Gemeinde|obec|n|Společnost
die Demokratie|demokracie|n|Společnost
die Partei|strana (politická)|n|Společnost
das Recht|právo|n|Společnost
die Pflicht|povinnost|n|Společnost
die Freiheit|svoboda|n|Společnost
der Frieden|mír|n|Společnost
der Krieg|válka|n|Společnost
die Armut|chudoba|n|Společnost
der Reichtum|bohatství|n|Společnost
die Integration|integrace|n|Společnost
der Ausländer|cizinec|n|Společnost
die Heimat|domov, vlast|n|Společnost
die Staatsangehörigkeit|státní příslušnost|n|Úřady
der Wohnsitz|bydliště|n|Úřady
die Aufenthaltserlaubnis|povolení k pobytu|n|Úřady
das Verkehrsmittel|dopravní prostředek|n|Doprava
der Fahrgast|cestující|n|Doprava
die Strafe|pokuta, trest|n|Doprava
die Geschwindigkeit|rychlost|n|Doprava
die Entfernung|vzdálenost|n|Doprava
die Strecke|trasa|n|Doprava
der Umweg|objížďka|n|Doprava
die Baustelle|staveniště|n|Doprava
der Sitzplatz|místo k sezení|n|Doprava
der Schalter|přepážka|n|Úřady
die Warteschlange|fronta|n|Úřady
die Öffnungszeiten|otevírací doba|n|Úřady
der Zeitraum|období|n|Čas a kalendář
die Dauer|doba trvání|n|Čas a kalendář
der Zeitpunkt|okamžik, doba|n|Čas a kalendář
die Fitness|kondice|n|Zdraví
der Patient|pacient|n|Zdraví
die Pflege|péče|n|Zdraví
das Pflaster|náplast|n|Zdraví
die Spritze|injekce|n|Zdraví
der Rat|rada|n|Komunikace
der Hinweis|upozornění, tip|n|Komunikace
die Warnung|varování|n|Komunikace
der Besuch|návštěva|n|Vztahy
die Gastfreundschaft|pohostinnost|n|Vztahy
das Gefühl|pocit|n|Vztahy
die Stimmung|nálada|n|Vztahy
die Laune|nálada|n|Vztahy
der Humor|humor|n|Vztahy
die Höflichkeit|zdvořilost|n|Vztahy
die Kritik|kritika|n|Komunikace
das Lob|pochvala|n|Komunikace
der Witz|vtip|n|Komunikace
das Märchen|pohádka|n|Kultura
die Kunst|umění|n|Kultura
der Künstler|umělec|n|Kultura
das Gedicht|báseň|n|Kultura
die Bühne|jeviště|n|Kultura
das Publikum|publikum|n|Kultura
der Schauspieler|herec|n|Kultura
die Oper|opera|n|Kultura
das Orchester|orchestr|n|Kultura
das Instrument|nástroj (hudební)|n|Kultura
das Abenteuer|dobrodružství|n|Volný čas
die Freizeitaktivität|volnočasová aktivita|n|Volný čas
`,
  B2: `
die Voraussetzung|předpoklad|n|Argumentace
die Bedingung|podmínka|n|Argumentace
die Herausforderung|výzva|n|Argumentace
die Auswirkung|dopad|n|Argumentace
der Einfluss|vliv|n|Argumentace
die Maßnahme|opatření|n|Argumentace
der Ansatz|přístup (k řešení)|n|Argumentace
die Annahme|předpoklad, přijetí|n|Argumentace
die Behauptung|tvrzení|n|Argumentace
die Begründung|zdůvodnění|n|Argumentace
der Beweis|důkaz|n|Argumentace
die Schlussfolgerung|závěr|n|Argumentace
der Zusammenhang|souvislost|n|Argumentace
der Widerspruch|rozpor|n|Argumentace
die Einschätzung|odhad, posouzení|n|Argumentace
die Bewertung|hodnocení|n|Argumentace
die Stellungnahme|stanovisko|n|Argumentace
der Kompromiss|kompromis|n|Argumentace
die Übereinstimmung|shoda|n|Argumentace
die Ablehnung|odmítnutí|n|Argumentace
die Zustimmung|souhlas|n|Argumentace
der Einwand|námitka|n|Argumentace
die Ausnahme|výjimka|n|Argumentace
die Tatsache|skutečnost|n|Argumentace
der Aspekt|aspekt|n|Argumentace
der Gesichtspunkt|hledisko|n|Argumentace
die Perspektive|perspektiva|n|Argumentace
das Ausmaß|rozsah|n|Argumentace
die Tendenz|tendence|n|Argumentace
der Fortschritt|pokrok|n|Společnost
die Veränderung|změna|n|Společnost
der Wandel|proměna|n|Společnost
die Globalisierung|globalizace|n|Společnost
die Digitalisierung|digitalizace|n|Společnost
die Nachhaltigkeit|udržitelnost|n|Životní prostředí
der Verbraucher|spotřebitel|n|Společnost
die Gleichberechtigung|rovnoprávnost|n|Společnost
die Vielfalt|rozmanitost|n|Společnost
die Ungleichheit|nerovnost|n|Společnost
die Gerechtigkeit|spravedlnost|n|Společnost
die Sicherheit|bezpečnost|n|Společnost
die Verwaltung|správa|n|Úřady
die Vorschrift|předpis|n|Úřady
die Verordnung|nařízení|n|Úřady
der Beschluss|usnesení|n|Úřady
die Verhandlung|jednání|n|Obchod a právo
das Abkommen|dohoda|n|Obchod a právo
die Vereinbarung|ujednání|n|Obchod a právo
die Klausel|klauzule|n|Obchod a právo
der Anspruch|nárok|n|Obchod a právo
die Haftung|ručení|n|Obchod a právo
der Schaden|škoda|n|Obchod a právo
der Ersatz|náhrada|n|Obchod a právo
die Kündigungsfrist|výpovědní lhůta|n|Obchod a právo
der Rechtsanwalt|advokát|n|Obchod a právo
der Richter|soudce|n|Obchod a právo
das Urteil|rozsudek|n|Obchod a právo
die Klage|žaloba|n|Obchod a právo
der Datenschutz|ochrana osobních údajů|n|Obchod a právo
die Bilanz|bilance, rozvaha|n|Obchod a právo
der Umsatz|obrat|n|Obchod a právo
die Investition|investice|n|Obchod a právo
die Konkurrenz|konkurence|n|Obchod a právo
der Wettbewerbsvorteil|konkurenční výhoda|n|Obchod a právo
die Nachfrage|poptávka|n|Obchod a právo
der Lieferant|dodavatel|n|Obchod a právo
der Auftraggeber|zadavatel|n|Obchod a právo
die Strategie|strategie|n|Práce
die Führungskraft|vedoucí pracovník|n|Práce
das Personal|personál|n|Práce
die Belastung|zátěž|n|Práce
die Leistung|výkon|n|Práce
die Effizienz|efektivita|n|Práce
die Kompetenz|kompetence|n|Práce
die Zuständigkeit|příslušnost, kompetence|n|Práce
die Verantwortlichkeit|odpovědnost|n|Práce
die Beförderung|povýšení, přeprava|n|Práce
die Karriere|kariéra|n|Práce
die Fortbildung|školení|n|Práce
die Arbeitsbedingungen|pracovní podmínky|n|Práce
die Gewerkschaft|odbory|n|Práce
der Streik|stávka|n|Práce
die Selbstständigkeit|samostatnost, podnikání|n|Práce
die Existenz|existence|n|Společnost
die Forschungsergebnisse|výsledky výzkumu|n|Vzdělávání
die Studie|studie|n|Vzdělávání
die Theorie|teorie|n|Vzdělávání
die Methode|metoda|n|Vzdělávání
die Analyse|analýza|n|Vzdělávání
die Quelle|zdroj|n|Vzdělávání
das Zitat|citát|n|Vzdělávání
die Abschlussarbeit|závěrečná práce|n|Vzdělávání
der Abschnitt|oddíl|n|Vzdělávání
die Zusammenfassung|shrnutí|n|Vzdělávání
die Einleitung|úvod|n|Vzdělávání
der Schluss|závěr|n|Vzdělávání
der Begriff|pojem|n|Vzdělávání
die Definition|definice|n|Vzdělávání
die Fachsprache|odborný jazyk|n|Vzdělávání
das Bewusstsein|vědomí|n|Myšlení
die Wahrnehmung|vnímání|n|Myšlení
die Vorstellungskraft|představivost|n|Myšlení
die Überzeugung|přesvědčení|n|Myšlení
das Vorurteil|předsudek|n|Myšlení
die Erwartung|očekávání|n|Myšlení
die Befürchtung|obava|n|Myšlení
die Neigung|sklon|n|Myšlení
die Gewissheit|jistota|n|Myšlení
die Unsicherheit|nejistota|n|Myšlení
das Selbstbewusstsein|sebevědomí|n|Vztahy
die Anerkennung|uznání|n|Vztahy
die Rücksicht|ohleduplnost|n|Vztahy
die Toleranz|tolerance|n|Vztahy
die Solidarität|solidarita|n|Vztahy
die Zuneigung|náklonnost|n|Vztahy
die Eifersucht|žárlivost|n|Vztahy
die Einsamkeit|samota|n|Vztahy
die Auseinandersetzung|spor, konfrontace|n|Vztahy
das Missverständnis|nedorozumění|n|Vztahy
verhandeln|vyjednávat|v|Obchod a právo
abschließen|uzavřít|v|Obchod a právo
haften|ručit|v|Obchod a právo
erstatten|nahradit, proplatit|v|Obchod a právo
investieren|investovat|v|Obchod a právo
finanzieren|financovat|v|Obchod a právo
ermöglichen|umožnit|v|Argumentace
beeinflussen|ovlivnit|v|Argumentace
bewirken|způsobit|v|Argumentace
verursachen|zapříčinit|v|Argumentace
beitragen|přispět|v|Argumentace
bevorzugen|upřednostnit|v|Argumentace
betonen|zdůraznit|v|Argumentace
hervorheben|vyzdvihnout|v|Argumentace
erwähnen|zmínit|v|Argumentace
darstellen|znázornit|v|Argumentace
beurteilen|posoudit|v|Argumentace
bewerten|hodnotit|v|Argumentace
einschätzen|odhadnout|v|Argumentace
abwägen|zvážit|v|Argumentace
berücksichtigen|zohlednit|v|Argumentace
vernachlässigen|zanedbat|v|Argumentace
voraussetzen|předpokládat|v|Argumentace
bezweifeln|pochybovat|v|Argumentace
widerlegen|vyvrátit|v|Argumentace
nachweisen|prokázat|v|Argumentace
belegen|doložit|v|Argumentace
zusammenfassen|shrnout|v|Vzdělávání
analysieren|analyzovat|v|Vzdělávání
forschen|bádat|v|Vzdělávání
erforschen|prozkoumat|v|Vzdělávání
definieren|definovat|v|Vzdělávání
zitieren|citovat|v|Vzdělávání
anwenden|použít|v|Vzdělávání
umsetzen|realizovat|v|Práce
durchführen|provést|v|Práce
gewährleisten|zaručit|v|Práce
optimieren|optimalizovat|v|Práce
delegieren|delegovat|v|Práce
koordinieren|koordinovat|v|Práce
beauftragen|pověřit|v|Práce
befördern|povýšit, přepravovat|v|Práce
einstellen|zaměstnat, nastavit|v|Práce
entlassen|propustit|v|Práce
bewältigen|zvládnout|v|Práce
anpassen|přizpůsobit|v|Práce
sich anpassen|přizpůsobit se|v|Práce
sich durchsetzen|prosadit se|v|Práce
sich einsetzen|angažovat se|v|Společnost
sich engagieren|angažovat se|v|Společnost
fördern|podporovat|v|Společnost
verbreiten|šířit|v|Společnost
verringern|snížit|v|Společnost
vermeiden|vyhnout se|v|Společnost
bekämpfen|bojovat proti|v|Společnost
gefährden|ohrozit|v|Společnost
bedrohen|ohrožovat|v|Společnost
regeln|upravit, regulovat|v|Úřady
festlegen|stanovit|v|Úřady
vorschreiben|předepsat|v|Úřady
verpflichten|zavázat|v|Úřady
sich auswirken|mít dopad|v|Argumentace
sich ergeben|vyplynout|v|Argumentace
sich herausstellen|ukázat se|v|Argumentace
zurückführen|připsat (příčinu)|v|Argumentace
überwiegen|převažovat|v|Argumentace
übertreiben|přehánět|v|Komunikace
andeuten|naznačit|v|Komunikace
vorwerfen|vyčítat|v|Komunikace
verteidigen|bránit|v|Komunikace
überreden|přemluvit|v|Komunikace
ermutigen|povzbudit|v|Vztahy
respektieren|respektovat|v|Vztahy
schätzen|vážit si, odhadnout|v|Vztahy
bewundern|obdivovat|v|Vztahy
beneiden|závidět|v|Vztahy
verzeihen|odpustit|v|Vztahy
sich versöhnen|usmířit se|v|Vztahy
nachgeben|ustoupit|v|Vztahy
verzichten|vzdát se|v|Vztahy
sich verlassen|spolehnout se|v|Vztahy
zweifeln|pochybovat|v|Myšlení
begreifen|pochopit|v|Myšlení
wahrnehmen|vnímat|v|Myšlení
sich konzentrieren|soustředit se|v|Myšlení
sich auskennen|vyznat se|v|Myšlení
sich irren|mýlit se|v|Myšlení
gemeinsam|společný, společně|a|Přídavná jména
nachhaltig|udržitelný|a|Přídavná jména
umweltfreundlich|šetrný k životnímu prostředí|a|Přídavná jména
wirtschaftlich|hospodářský|a|Přídavná jména
gesellschaftlich|společenský|a|Přídavná jména
politisch|politický|a|Přídavná jména
rechtlich|právní|a|Přídavná jména
finanziell|finanční|a|Přídavná jména
beruflich|pracovní, profesní|a|Přídavná jména
zuständig|příslušný|a|Přídavná jména
offensichtlich|zjevný|a|Přídavná jména
eindeutig|jednoznačný|a|Přídavná jména
umstritten|sporný|a|Přídavná jména
fragwürdig|pochybný|a|Přídavná jména
wesentlich|podstatný|a|Přídavná jména
entscheidend|rozhodující|a|Přídavná jména
erheblich|značný|a|Přídavná jména
gering|nepatrný|a|Přídavná jména
zahlreich|četný|a|Přídavná jména
vorhanden|k dispozici, existující|a|Přídavná jména
vorläufig|prozatímní|a|Přídavná jména
endgültig|konečný|a|Přídavná jména
dauerhaft|trvalý|a|Přídavná jména
vorübergehend|dočasný|a|Přídavná jména
zeitgemäß|moderní, aktuální|a|Přídavná jména
veraltet|zastaralý|a|Přídavná jména
effizient|efektivní|a|Přídavná jména
flexibel|flexibilní|a|Přídavná jména
anspruchsvoll|náročný|a|Přídavná jména
überzeugend|přesvědčivý|a|Přídavná jména
sachlich|věcný|a|Přídavná jména
objektiv|objektivní|a|Přídavná jména
subjektiv|subjektivní|a|Přídavná jména
kritisch|kritický|a|Přídavná jména
tolerant|tolerantní|a|Přídavná jména
rücksichtsvoll|ohleduplný|a|Přídavná jména
selbstbewusst|sebevědomý|a|Přídavná jména
zurückhaltend|zdrženlivý|a|Přídavná jména
aufmerksam|pozorný|a|Přídavná jména
hilfsbereit|ochotný pomoci|a|Přídavná jména
gewissenhaft|svědomitý|a|Přídavná jména
ehrgeizig|ctižádostivý|a|Přídavná jména
kreativ|kreativní|a|Přídavná jména
vielseitig|všestranný|a|Přídavná jména
belastbar|odolný vůči zátěži|a|Přídavná jména
erschöpft|vyčerpaný|a|Přídavná jména
verzweifelt|zoufalý|a|Přídavná jména
erleichtert|ulevený|a|Přídavná jména
dankbar|vděčný|a|Přídavná jména
empfindlich|citlivý|a|Přídavná jména
bedeutend|významný|a|Přídavná jména
dementsprechend|tomu odpovídající|a|Příslovce
folglich|v důsledku toho|a|Příslovce
infolgedessen|následkem toho|a|Příslovce
dennoch|přesto|a|Příslovce
allerdings|ovšem|a|Příslovce
jedoch|však|a|Příslovce
zumindest|přinejmenším|a|Příslovce
überhaupt|vůbec|a|Příslovce
tatsächlich|skutečně|a|Příslovce
vermutlich|pravděpodobně|a|Příslovce
offenbar|zřejmě|a|Příslovce
keineswegs|v žádném případě|a|Příslovce
durchaus|naprosto|a|Příslovce
ohnehin|beztak|a|Příslovce
zunehmend|stále více|a|Příslovce
weitgehend|do značné míry|a|Příslovce
hingegen|naproti tomu|a|Příslovce
schließlich|nakonec, koneckonců|a|Příslovce
anschließend|následně|a|Příslovce
mittlerweile|mezitím, nyní už|a|Příslovce
künftig|v budoucnu|a|Příslovce
bislang|dosud|a|Příslovce
aufgrund|na základě|a|Předložky
angesichts|vzhledem k|a|Předložky
bezüglich|ohledně|a|Předložky
hinsichtlich|s ohledem na|a|Předložky
mithilfe|pomocí|a|Předložky
infolge|v důsledku|a|Předložky
zugunsten|ve prospěch|a|Předložky
anstatt|místo|a|Předložky
gemäß|podle|a|Předložky
laut|podle (zdroje)|a|Předložky
sofern|pokud|a|Spojky
indem|tím, že|a|Spojky
sodass|takže|a|Spojky
wohingegen|zatímco|a|Spojky
zumal|zvláště když|a|Spojky
die Ressource|zdroj (surovina)|n|Životní prostředí
der Rohstoff|surovina|n|Životní prostředí
die Emission|emise|n|Životní prostředí
der Treibhauseffekt|skleníkový efekt|n|Životní prostředí
die Erwärmung|oteplování|n|Životní prostředí
der Umweltschutz|ochrana životního prostředí|n|Životní prostředí
die Artenvielfalt|biodiverzita|n|Životní prostředí
die Dürre|sucho|n|Životní prostředí
die Überschwemmung|povodeň|n|Životní prostředí
die Katastrophe|katastrofa|n|Životní prostředí
die Verschwendung|plýtvání|n|Životní prostředí
der Verbrauch|spotřeba|n|Životní prostředí
die Solarenergie|solární energie|n|Životní prostředí
die Windkraft|větrná energie|n|Životní prostředí
das Kraftwerk|elektrárna|n|Životní prostředí
die Infrastruktur|infrastruktura|n|Společnost
der Wohlstand|blahobyt|n|Společnost
die Lebensqualität|kvalita života|n|Společnost
die Arbeitslosenquote|míra nezaměstnanosti|n|Společnost
die Inflation|inflace|n|Společnost
die Krise|krize|n|Společnost
der Aufschwung|vzestup|n|Společnost
das Wachstum|růst|n|Společnost
die Zuwanderung|přistěhovalectví|n|Společnost
die Auswanderung|vystěhovalectví|n|Společnost
die Minderheit|menšina|n|Společnost
die Mehrheit|většina|n|Společnost
die Abstimmung|hlasování|n|Společnost
das Parlament|parlament|n|Společnost
der Abgeordnete|poslanec|n|Společnost
die Verfassung|ústava|n|Společnost
die Behörden|úřady|n|Úřady
die Bürokratie|byrokracie|n|Úřady
das Ehrenamt|dobrovolnická funkce|n|Společnost
die Spende|dar|n|Společnost
die Hilfsorganisation|humanitární organizace|n|Společnost
die Öffentlichkeit|veřejnost|n|Společnost
die Pressefreiheit|svoboda tisku|n|Společnost
die Meinungsfreiheit|svoboda projevu|n|Společnost
die Zensur|cenzura|n|Společnost
die Berichterstattung|zpravodajství|n|Komunikace
die Schlagzeile|titulek|n|Komunikace
der Leitartikel|úvodník|n|Komunikace
die Glaubwürdigkeit|věrohodnost|n|Komunikace
die Falschmeldung|falešná zpráva|n|Komunikace
der Beitrag|příspěvek|n|Komunikace
die Reichweite|dosah|n|Komunikace
der Nutzer|uživatel|n|Technika
die Anwendung|aplikace, použití|n|Technika
die Künstliche Intelligenz|umělá inteligence|n|Technika
der Algorithmus|algoritmus|n|Technika
die Daten|data|n|Technika
die Sicherheitslücke|bezpečnostní mezera|n|Technika
die Verschlüsselung|šifrování|n|Technika
die Erfindung|vynález|n|Technika
die Innovation|inovace|n|Technika
die Automatisierung|automatizace|n|Technika
der Bildschirmarbeitsplatz|pracoviště u počítače|n|Technika
die Vorsorge|prevence|n|Zdraví
die Impfung|očkování|n|Zdraví
die Nebenwirkung|vedlejší účinek|n|Zdraví
die Beschwerden|potíže (zdravotní)|n|Zdraví
die Diagnose|diagnóza|n|Zdraví
die Therapie|terapie|n|Zdraví
die Genesung|uzdravení|n|Zdraví
die Krankenkasse|zdravotní pojišťovna|n|Zdraví
die Sucht|závislost|n|Zdraví
das Übergewicht|nadváha|n|Zdraví
der Schlafmangel|nedostatek spánku|n|Zdraví
die Erschöpfung|vyčerpání|n|Zdraví
das Wohlbefinden|pohoda|n|Zdraví
die Psyche|psychika|n|Zdraví
das Selbstwertgefühl|sebeúcta|n|Vztahy
die Persönlichkeit|osobnost|n|Vztahy
die Motivation|motivace|n|Myšlení
die Konzentration|soustředění|n|Myšlení
die Aufmerksamkeit|pozornost|n|Myšlení
die Kreativität|kreativita|n|Myšlení
die Neugier|zvědavost|n|Myšlení
die Vernunft|rozum|n|Myšlení
der Verstand|rozum, intelekt|n|Myšlení
das Gewissen|svědomí|n|Myšlení
die Moral|morálka|n|Myšlení
der Wert|hodnota|n|Myšlení
das Prinzip|princip|n|Myšlení
das Ideal|ideál|n|Myšlení
der Zweck|účel|n|Myšlení
die Absprache|domluva|n|Komunikace
die Rückmeldung|zpětná vazba|n|Komunikace
die Anfrage|dotaz, poptávka|n|Komunikace
die Mahnung|upomínka|n|Obchod a právo
der Vertragspartner|smluvní partner|n|Obchod a právo
die Gewährleistung|záruka (zákonná)|n|Obchod a právo
die Rechnungsstellung|fakturace|n|Obchod a právo
die Steuererklärung|daňové přiznání|n|Obchod a právo
das Finanzamt|finanční úřad|n|Úřady
die Rentenversicherung|důchodové pojištění|n|Úřady
das Arbeitsamt|úřad práce|n|Úřady
der Zuschuss|příspěvek (finanční)|n|Peníze
die Förderung|podpora (dotace)|n|Peníze
die Ersparnisse|úspory|n|Peníze
die Anlage|investice, příloha|n|Peníze
die Aktie|akcie|n|Peníze
die Börse|burza|n|Peníze
die Hypothek|hypotéka|n|Peníze
das Darlehen|půjčka|n|Peníze
die Ratenzahlung|splátky|n|Peníze
die Lebenshaltungskosten|životní náklady|n|Peníze
die Wohngemeinschaft|spolubydlení|n|Bydlení
das Eigentum|vlastnictví|n|Bydlení
die Eigentumswohnung|vlastní byt|n|Bydlení
die Renovierung|renovace|n|Bydlení
die Hausverwaltung|správa domu|n|Bydlení
der Mietvertrag|nájemní smlouva|n|Bydlení
die Kaltmiete|nájem bez energií|n|Bydlení
die Warmmiete|nájem s energiemi|n|Bydlení
der Pendler|dojíždějící|n|Doprava
der Nahverkehr|městská doprava|n|Doprava
die Verkehrswende|dopravní transformace|n|Doprava
das Elektroauto|elektromobil|n|Doprava
die Ladestation|nabíjecí stanice|n|Doprava
die Fernbeziehung|vztah na dálku|n|Vztahy
die Partnerschaft|partnerství|n|Vztahy
die Kindererziehung|výchova dětí|n|Lidé a rodina
die Elternzeit|rodičovská dovolená|n|Lidé a rodina
die Kinderbetreuung|péče o děti|n|Lidé a rodina
die Alleinerziehende|samoživitelka|n|Lidé a rodina
die Großfamilie|velká rodina|n|Lidé a rodina
der Ruhestand|penze, odpočinek|n|Lidé a rodina
die Lebenserwartung|očekávaná délka života|n|Společnost
die Pflegekraft|pečovatel|n|Zdraví
das Pflegeheim|domov pro seniory|n|Zdraví
die Weltanschauung|světonázor|n|Myšlení
das Kunstwerk|umělecké dílo|n|Kultura
die Aufführung|představení, provedení|n|Kultura
die Inszenierung|inscenace|n|Kultura
der Regisseur|režisér|n|Kultura
das Werk|dílo|n|Kultura
der Verlag|nakladatelství|n|Kultura
die Auflage|náklad (vydání)|n|Kultura
das Denkmal|památník|n|Kultura
das Erbe|dědictví|n|Kultura
die Epoche|epocha|n|Kultura
die Herkunft|původ|n|Společnost
der Brauch|zvyk, obyčej|n|Kultura
beabsichtigen|zamýšlet|v|Myšlení
bedauern|litovat|v|Vztahy
befürworten|podporovat (názor)|v|Argumentace
begrenzen|omezit|v|Společnost
behindern|bránit, překážet|v|Společnost
beibehalten|zachovat|v|Argumentace
bekanntgeben|oznámit|v|Komunikace
benachrichtigen|uvědomit, vyrozumět|v|Komunikace
beschleunigen|urychlit|v|Práce
beseitigen|odstranit|v|Práce
bestimmen|určit|v|Argumentace
beteiligen|podílet se|v|Práce
betreuen|pečovat, mít na starosti|v|Práce
bevollmächtigen|zplnomocnit|v|Obchod a právo
bewahren|uchovat|v|Kultura
bezeichnen|označit|v|Argumentace
darlegen|vyložit|v|Argumentace
einbeziehen|zahrnout|v|Argumentace
einführen|zavést|v|Společnost
eingehen|zabývat se, vstoupit|v|Argumentace
einhalten|dodržet|v|Obchod a právo
einreichen|podat (dokument)|v|Úřady
einschränken|omezit|v|Společnost
empfinden|pociťovat|v|Vztahy
entlasten|ulehčit|v|Práce
entsprechen|odpovídat|v|Argumentace
erfordern|vyžadovat|v|Práce
ergänzen|doplnit|v|Práce
erleben|zažít|v|Vztahy
ermitteln|zjistit, vyšetřovat|v|Obchod a právo
erneuern|obnovit|v|Práce
erschweren|ztížit|v|Práce
erweitern|rozšířit|v|Práce
erzielen|dosáhnout (výsledku)|v|Práce
gelten|platit|v|Obchod a právo
gestalten|utvářet|v|Práce
hinweisen|upozornit|v|Komunikace
klären|vyjasnit|v|Komunikace
mitwirken|spolupůsobit|v|Práce
nutzen|využít|v|Práce
prägen|formovat|v|Kultura
profitieren|profitovat|v|Peníze
sichern|zajistit|v|Práce
steigern|zvýšit|v|Práce
übernehmen|převzít|v|Práce
überprüfen|přezkoumat|v|Práce
überschreiten|překročit|v|Obchod a právo
unterscheiden|rozlišovat|v|Argumentace
unterstreichen|podtrhnout|v|Argumentace
verdeutlichen|objasnit|v|Argumentace
vereinfachen|zjednodušit|v|Práce
verfügen|disponovat|v|Práce
verwirklichen|uskutečnit|v|Práce
vorantreiben|posouvat vpřed|v|Práce
vorbeugen|předcházet|v|Zdraví
zögern|váhat|v|Myšlení
zurechtkommen|poradit si|v|Každodenní život
zusammenarbeiten|spolupracovat|v|Práce
`,
};
