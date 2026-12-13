<?php
// Šablona. Na serveru zkopírovat jako config.php a vyplnit. config.php se NIKDY nenahrává z gitu/dist ani nepíše do chatu.
return [
    'app_url'  => 'https://planovac.srma.cz',
    'timezone' => 'Europe/Prague',

    'db' => [
        'host' => 'db.dw386.endora.cz',
        'name' => '',
        'user' => '',
        'pass' => '',
    ],

    // 32 náhodných bajtů v base64: php -r "echo base64_encode(random_bytes(32));"
    'encryption_key' => '',
    // Tajný klíč pro cron.php?key=...
    'cron_key' => '',
    // Jednorázový kód pro první nastavení hesla (min. 12 znaků). Po nastavení hesla už k ničemu není.
    'setup_code' => '',

    'google' => [
        'client_id'     => '',
        'client_secret' => '',
        // JSON klíč servisního účtu planovac-disk (leží mimo veřejný přístup, blokuje ho .htaccess)
        'service_account_file' => __DIR__ . '/service-account.json',
    ],

    // Složky na Disku Google (Počítače → Můj MacBook Air). Plánovač čte jejich podsložku „nevydane“.
    'drive_folders' => [
        'youtube' => '',
        'reely'   => '',
    ],

    'meta' => [
        'app_id'        => '',
        'app_secret'    => '',
        'config_id'     => '', // Facebook Login for Business → Configurations
        'graph_version' => 'v21.0',
        'page_name'     => 'SrmaLingua', // stránka, která se má připojit
    ],
];
