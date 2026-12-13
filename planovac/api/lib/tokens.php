<?php
// Účty sítí a jejich tokeny (v DB šifrovaně).

// Účty patří k projektu (brand_id). Bez udání projektu = aktuální projekt přihlášeného.
function account_get(string $platform, ?int $brandId = null): ?array
{
    $st = db()->prepare('SELECT * FROM social_accounts WHERE brand_id = ? AND platform = ?');
    $st->execute([$brandId ?? project_id(), $platform]);
    $a = $st->fetch();
    return $a ?: null;
}

function account_save(string $platform, array $d, ?int $brandId = null): int
{
    $brandId ??= project_id();
    $old = account_get($platform, $brandId);
    $fields = [
        'external_id' => $d['external_id'],
        'display_name' => $d['display_name'] ?? null,
        'avatar_url' => $d['avatar_url'] ?? null,
        'access_token' => enc($d['access_token'] ?? null),
        // když Google refresh token znovu nepošle, nech starý
        'refresh_token' => array_key_exists('refresh_token', $d) && $d['refresh_token'] ? enc($d['refresh_token']) : ($old['refresh_token'] ?? null),
        'token_expires_at' => $d['token_expires_at'] ?? null,
        'scopes' => $d['scopes'] ?? null,
        'extra' => isset($d['extra']) ? json_encode($d['extra'], JSON_UNESCAPED_UNICODE) : null,
        'status' => 'ok',
        'updated_at' => now_utc(),
    ];
    if ($old) {
        $set = implode(', ', array_map(fn($k) => "$k = ?", array_keys($fields)));
        db()->prepare("UPDATE social_accounts SET $set WHERE id = ?")->execute([...array_values($fields), $old['id']]);
        return (int)$old['id'];
    }
    $fields['brand_id'] = $brandId;
    $fields['platform'] = $platform;
    $cols = implode(', ', array_keys($fields));
    $qs = implode(', ', array_fill(0, count($fields), '?'));
    db()->prepare("INSERT INTO social_accounts ($cols) VALUES ($qs)")->execute(array_values($fields));
    return (int)db()->lastInsertId();
}

function account_mark(int $id, string $status): void
{
    db()->prepare('UPDATE social_accounts SET status = ?, updated_at = ? WHERE id = ?')->execute([$status, now_utc(), $id]);
}

// Platný access token pro účet; u YouTube ho podle potřeby obnoví refresh tokenem.
function account_token(array $acc): string
{
    if ($acc['platform'] === 'youtube') {
        $exp = $acc['token_expires_at'] ? strtotime($acc['token_expires_at'] . ' UTC') : 0;
        if ($exp < time() + 300) return google_refresh($acc);
    }
    $t = dec($acc['access_token']);
    if (!$t) throw new RuntimeException('Účet ' . $acc['platform'] . ' nemá platný token, připoj ho znovu.');
    return $t;
}
