<?php
// Šifrování tokenů v DB (AES-256-GCM). Klíč je jen v config.php.

function crypto_key(): string
{
    $k = base64_decode((string)cfg('encryption_key'), true);
    if ($k === false || strlen($k) !== 32) throw new RuntimeException('encryption_key v config.php chybí nebo nemá 32 bajtů');
    return $k;
}

function enc(?string $plain): ?string
{
    if ($plain === null || $plain === '') return null;
    $iv = random_bytes(12);
    $tag = '';
    $c = openssl_encrypt($plain, 'aes-256-gcm', crypto_key(), OPENSSL_RAW_DATA, $iv, $tag);
    return base64_encode($iv . $tag . $c);
}

function dec(?string $stored): ?string
{
    if (!$stored) return null;
    $b = base64_decode($stored, true);
    if ($b === false || strlen($b) < 29) return null;
    $p = openssl_decrypt(substr($b, 28), 'aes-256-gcm', crypto_key(), OPENSSL_RAW_DATA, substr($b, 0, 12), substr($b, 12, 16));
    return $p === false ? null : $p;
}
