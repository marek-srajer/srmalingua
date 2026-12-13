<?php
/**
 * SrmaLingua – Konfigurace databáze MySQL (Endora)
 * --------------------------------------------------------------
 * 1) V administraci Endory (webadmin.endora.cz) vytvořte databázi MySQL.
 * 2) Níže vyplňte údaje, které vám Endora zobrazí.
 * 3) Nahrajte složku api/ na FTP a otevřete https://www.srma.cz/api/install.php
 *
 * Tento soubor je chráněn souborem .htaccess – nelze ho stáhnout přes prohlížeč.
 */

return [
    // Údaje k databázi MySQL (najdete je v administraci Endory → Databáze)
    'db_host' => 'localhost',
    'db_name' => 'DOPLNTE_NAZEV_DATABAZE',
    'db_user' => 'DOPLNTE_UZIVATELE_DATABAZE',
    'db_pass' => 'DOPLNTE_HESLO_K_DATABAZI',

    // Účet administrátora – vytvoří se při spuštění install.php
    'admin_email' => 'danke@srma.cz',
    'admin_username' => 'Admin',
    'admin_password' => 'ZDE_ZVOLTE_SILNE_HESLO_ADMINA',
];
