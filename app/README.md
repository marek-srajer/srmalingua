# Jádro aplikace SrmaLingua

Dřív to byl jeden soubor `n_m_ina_2000.tsx`. Teď je rozdělený do menších souborů podle témat.
`build-production.py` je skládá **v pořadí čísel** do jednoho celku a z něj vyrábí `app.js`. Výsledek je stejný jako dřív.

| Soubor | Co v něm je |
|---|---|
| `01-ikony.tsx` | ikony (vlastní SVG místo knihovny) |
| `02-typy.tsx` | datové typy: uživatel, lekce, věta, slovíčko, hlášení chyb |
| `03-vety-a-test-slovicek.tsx` | barevné zvýraznění slov, generátor vět, test slovíček |
| `04-komunita-a-cechy.tsx` | žebříček, přátelé, výzvy, cechy |
| `05-novinky.tsx` | okno „těžší obtížnost“ a seznam Novinek (`INITIAL_CHANGELOG`) |
| `06-zaklad.tsx` | série, načtení a ukládání postupu, pozvánky, dialogy, kurzy, hlas |
| `07-aplikace.tsx` | hlavní komponenta `App`: stav aplikace, lekce, přepínání obrazovek |
| `08-podpora.tsx` | podpora projektu, oslava po lekci, obrázek ke sdílení, správa podporovatelů |
| `09-navigace-a-prihlaseni.tsx` | menu, obnova hesla, úvodní stránka a přihlášení |
| `10-cesta.tsx` | Věta dne a hlavní obrazovka Cesta |
| `11-lekce.tsx` | průvodce skladbou, úvod lekce, samotná lekce |
| `12-trezor-a-vzorce.tsx` | Trezor slovíček a Větné vzorce |
| `13-ukazka-statistika-procvicovani.tsx` | anonymní statistiky, sociální sítě, ukázka na úvodní stránce, Chybovník, Věta dne |
| `14-admin-karty.tsx` | administrátorské karty: statistiky, zálohy, historie obsahu, připomínky |
| `15-profil.tsx` | Profil |
| `16-admin-panel.tsx` | administrace: uživatelé, hlášení chyb, obsah |
| `17-tym-a-paticka.tsx` | kroužek postupu, nábor do týmu, patička |
| `18-dialogy.tsx` | VOP/GDPR, okno Novinek, nahlášení chyby, náhled e-mailu |

Pořadí souborů je důležité: všechno je jeden společný rozsah, jako dřív v jednom souboru.
Nový soubor pojmenuj s číslem tam, kam patří (např. `10b-…`).
