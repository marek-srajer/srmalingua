# Testy SrmaLingua

`bash run-all.sh /cesta/k/projektu` – sestaví projekt, typecheck (de/en/es), PHP lint a ~47 testů v prohlížeči (Puppeteer z /opt/npm-tools).

Jak číst výsledky (`/tmp/srma-suite.log`):
- `rc=0 pe=0` = v pořádku. `pe>0` = chyba JavaScriptu na stránce → skutečná chyba.
- `rc≠0` s řádkem `Error: <TEST> FAIL …` = kontrola v testu neprošla (testy při nesplněné podmínce vyhazují chybu). Pozor: `innerText` vrací texty s CSS uppercase velkými písmeny – porovnávej bez ohledu na velikost.
- `rc≠0` s `ECONNREFUSED 127.0.0.1:8765` = neběží kvízový PHP server (run-all ho spouští sám).
- tQuizLive a tQuizGuest se spouští bez přihlášení (LOGGEDOUT=1).
- Typecheck: 5 starých hlášek na jazyk je normální (IconProps, SupporterEntry, SrmaErrorBoundary ×2, children). Hlídej jen nárůst.
- Testy běží s TOURV=3 (aktuální verze návodu). Při zvýšení TOUR_VERSION v app/13b-navod.tsx zvyš i TOURV v run-all.sh, jinak testům překáží nabídka návodu.

SQLite náhrada serveru v `testy/qt` (`qt/api`) teď pokrývá i `kids.php`, `auth.php`, `progress.php` a `users.php`; `run-all.sh` je před během zkopíruje z `public/api`. Testy běží potichu (řeč je v `run3.js` ztlumená).
