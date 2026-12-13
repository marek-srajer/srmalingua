<?php
// Návrat z přihlášení přes Facebook. Meta neumí adresu s ?r=… v redirect_uri, proto vlastní soubor.
$_GET['r'] = 'oauth/meta/callback';
require __DIR__ . '/index.php';
