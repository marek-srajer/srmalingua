<?php
// Tenký obal nad cURL. Vrací ['code' => int, 'body' => string, 'json' => ?array, 'headers' => array].

if (!function_exists('http')) { function http(string $method, string $url, array $o = []): array
{
    $ch = curl_init($url);
    $headers = $o['headers'] ?? [];
    $body = null;
    if (isset($o['json'])) {
        $body = json_encode($o['json'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        $headers[] = 'Content-Type: application/json; charset=utf-8';
    } elseif (isset($o['form'])) {
        $body = http_build_query($o['form']);
        $headers[] = 'Content-Type: application/x-www-form-urlencoded';
    } elseif (isset($o['body'])) {
        $body = $o['body'];
    }
    if (!empty($o['bearer'])) $headers[] = 'Authorization: Bearer ' . $o['bearer'];

    $respHeaders = [];
    curl_setopt_array($ch, [
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_TIMEOUT => $o['timeout'] ?? 60,
        CURLOPT_CONNECTTIMEOUT => 15,
        CURLOPT_FOLLOWLOCATION => $o['follow'] ?? false,
        CURLOPT_HEADERFUNCTION => function ($ch, $line) use (&$respHeaders) {
            $p = strpos($line, ':');
            if ($p !== false) $respHeaders[strtolower(trim(substr($line, 0, $p)))] = trim(substr($line, $p + 1));
            return strlen($line);
        },
    ]);
    if ($body !== null) curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
    if (!empty($o['sink'])) { // stažení rovnou do souboru
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, false);
        curl_setopt($ch, CURLOPT_FILE, $o['sink']);
    }
    $resp = curl_exec($ch);
    $err = curl_error($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    curl_close($ch);
    if ($resp === false) return ['code' => 0, 'body' => 'cURL: ' . $err, 'json' => null, 'headers' => []];
    $text = is_string($resp) ? $resp : '';
    $json = $text !== '' ? json_decode($text, true) : null;
    return ['code' => $code, 'body' => $text, 'json' => is_array($json) ? $json : null, 'headers' => $respHeaders];
}}

// Z odpovědi API, která jde do logu, odstraní tokeny a tajemství.
function redact(string $s): string
{
    $s = preg_replace('/("(?:access_token|refresh_token|id_token|client_secret|token)"\s*:\s*")[^"]+"/i', '$1***"', $s);
    $s = preg_replace('/((?:access_token|client_secret|fb_exchange_token|code)=)[^&\s"]+/i', '$1***', $s);
    return mb_substr($s, 0, 20000);
}
