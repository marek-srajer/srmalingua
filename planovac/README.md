# Plánovač videí SrmaLingua

Interní aplikace pro víc projektů (SrmaLingua, Charm Reality…): vybere video nebo složku s obrázky z Disku Google (`<složka projektu>/nevydane`), naplánuje ji na YouTube, Instagram a Facebook a v daný čas ji cron zveřejní. TikTok se nahrává ručně.

## Složky
- `src/` – React frontend (JSX), `styles.css` = vzhled SrmaLingua v tmavém režimu.
- `api/` – PHP backend (bez frameworku). Vstup jen přes `api/index.php?r=…`, `cron.php` a `meta-callback.php`; zbytek blokuje `.htaccess`.
- `public/` – statické soubory (index.html, písmo Nunito, favicon, `.htaccess` s CSP, `soukromi.html`, `media/` pro dočasná videa).
- `schema.sql` – tabulky pro MySQL/MariaDB.
- `build.mjs` – sestaví `dist/` = to, co patří na FTP do `/_sub/planovac`.
- `dist/` – hotový build.

## Build
`npm install` a pak `node build.mjs` (potřebuje esbuild, react, react-dom).

## Google Cloud (projekt `planovac-srmalingua`) a Meta
- YouTube Data API v3 + YouTube Analytics API (zapnout v Google Cloud; scope `yt-analytics.readonly` pro udržení diváků – YouTube kanály je nutné znovu připojit, do té doby Analytics vrací 403 a zobrazí se jen zhlédnutí/lajky) + Google Drive API, servisní účet `planovac-disk@planovac-srmalingua.iam.gserviceaccount.com` (Editor na složkách `youtube` a `reely`).
- Meta aplikace „Planovac SrmaLingua“, redirect `https://planovac.srma.cz/api/meta-callback.php`.

## Nasazení (běží od 18. 11. 2026 na https://planovac.srma.cz)
- Endora: subdoména `planovac` (složka `/_sub/planovac`), vlastní databáze, tabulky ze `schema.sql`.
- Na serveru navíc (NIKDY necommitovat ani neposílat do chatu): `api/config.php` (podle `api/config.sample.php`) a `api/service-account.json`.
- MyEndora → Cron: `https://planovac.srma.cz/api/cron.php?key=…` každých 5 minut.
- Postup změny: upravit `src/` nebo `api/`, `node build.mjs`, přes net2ftp stáhnout aktuální soubor ze serveru, ověřit SHA-256, aplikovat změnu, ověřit SHA-256 výsledku proti `dist/` a nahrát. Nakonec ověřit hash na živém webu.
- `dist/` = přesná kopie toho, co je na serveru (bez config.php a service-account.json). Pozn.: `dist/assets/app.js` z 19. 11. je živá verze s ručně doplněnou úpravou mazání; nový `node build.mjs` vyrobí funkčně stejný, ale jinak zminifikovaný soubor (jiný hash) – to je v pořádku.

## Projekty a uživatelé (od 21. 11. 2026)
- Projekt = řádek v tabulce `brands` (+ `settings` JSON: `drive_folders`, `langs`, `default_time`, `meta_page_id`). Účty sítí, příspěvky i fronta patří k projektu. Aktuální projekt je v relaci (`projects/select`).
- Uživatelé: tabulka `users` (Marek = správce aplikace, `is_admin`), role v projektu v `project_members` (viewer / editor / admin). Kontroly `require_role()` a `require_app_admin()` v `api/lib/projects.php`. Přihlášení: s jediným uživatelem stačí heslo, s víc uživateli chce i e-mail. Správa uživatelů zatím v aplikaci není.
- Databáze se upravuje sama (`migrate()`, verze v `app_settings.db_version`).
- Facebook: když účet spravuje víc stránek, po přihlášení se vybírá, která patří k projektu (pamatuje se `meta_page_id`).
- Obrázkové příspěvky: podsložka v `nevydane` = jeden příspěvek (`prezentace/` grafika, `fotky/`, `popisek.txt`). Cron obrázky stáhne, převede na JPEG (max 1440 px, poměr 4:5–1,91:1; v karuselu se další obrázky doplní krémovým okrajem na poměr prvního) a pošle na Instagram (obrázek / karusel) a Facebook (fotka / příspěvek s fotkami).
- Build se od 21. 11. nezmenšuje (`minify: false`), aby šel `app.js` nasazovat řádkovým rozdílem.

## Stav (21. 11. 2026)
- Hotovo a v provozu: přihlášení (heslo, limit pokusů na IP i celkový), CSRF ochrana, šifrované tokeny, OAuth YouTube + Meta, výběr videa z Disku, plánování, fronta s logy, opakování a mazání, přesun videa z `nevydane` do `vydane`, cron (stažení z Disku, YouTube resumable + miniatura + publishAt, Instagram Reels, Facebook Reels, úklid), viditelnost a „pro děti“ u YouTube, stránka `soukromi.html`. Audit YouTube API není potřeba: od 2. 11. 2026 YouTube videa z API nezamyká jako soukromá (Google žádost 19. 11. uzavřel).
- Opravy 19. 11. 2026 (z kontroly):
  - Znaky `<` `>` v popisu se pro YouTube nahradí za `‹` `›` a popis se zkrátí na 5 000 bajtů (dřív nahrání spadlo).
  - „Zkusit znovu“ už nenahrává video podruhé: když je video na síti nahrané, jen se dokončí zbývající krok. Instagram po ztracené odpovědi pozná, že už je venku.
  - Mazání z fronty upozorní, když video už čeká na YouTube/Metě (je potřeba ho smazat i tam, např. v YouTube Studiu).
  - Složka na Macu sjednocena se serverem (zdroj i `dist/`).
- 21. 11.: projekty (SrmaLingua, Charm Reality), příprava na víc uživatelů, obrázkové příspěvky na Instagram a Facebook.
- Otevřené (z kontroly, volitelné): dlouhá videa začít nahrávat dřív než 30 min předem, po zveřejnění ověřit stav na YouTube, po smazání vrátit video na Disku do `nevydane`.
- 25. 11. 2026: projekt SrmaLingua má i španělštinu (`es`): DB_VERSION 3 rozšíří `scheduled_posts.lang` o `es` a přidá `es` do `settings.langs` projektů s němčinou; v UI výběr Španělština, štítek ŠJ, výchozí čas 17:30, jazyk podle názvu souboru (NJ/AJ/ES). Build s react/react-dom 19.2.8 (stejně jako živá verze); `config.sample.php` na serveru se liší od repozitáře – při nasazení ho nenahrávat. Složky projektu 1 jsou od 25. 11. uložené v DB (youtube 18colHKx…, reely 1KSe4L6n…), config.php se pro ně už nepoužívá.
- 6. 12. 2026 (nasazeno): ve Frontě přepínač „Všechny projekty“ – společný seznam i týdenní kalendář příspěvků ze všech projektů uživatele (`posts&all=1`), se štítkem projektu. Cizí projekt je jen ke čtení (log, opakování a mazání až po přepnutí projektu).
