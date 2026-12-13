<?php
// Přihlášení přes Facebook: připojí k projektu jednu stránku a s ní propojený Instagram.
// Když účet spravuje víc stránek, Marek si vybere, kterou (pamatuje se pro projekt).

const META_SCOPES = 'pages_show_list,pages_read_engagement,pages_manage_posts,instagram_basic,instagram_content_publish,business_management';

function meta_graph(): string { return 'https://graph.facebook.com/' . cfg('meta.graph_version', 'v21.0'); }
function meta_redirect_uri(): string { return rtrim((string)cfg('app_url'), '/') . '/api/meta-callback.php'; }

function oauth_meta_start(): void
{
    if (!cfg('meta.app_id')) redirect('/#/ucty?chyba=' . rawurlencode('V config.php chybí Meta app_id.'));
    require_role('admin');
    $state = bin2hex(random_bytes(16));
    $_SESSION['oauth_state_meta'] = $state;
    $_SESSION['oauth_project_meta'] = project_id();
    redirect('https://www.facebook.com/' . cfg('meta.graph_version', 'v21.0') . '/dialog/oauth?' . http_build_query([
        'client_id' => cfg('meta.app_id'),
        'redirect_uri' => meta_redirect_uri(),
        'state' => $state,
        'response_type' => 'code',
    ] + (cfg('meta.config_id') ? ['config_id' => cfg('meta.config_id')] : ['scope' => META_SCOPES]))); // Facebook Login for Business chce config_id
}

function oauth_meta_callback(): void
{
    $state = $_SESSION['oauth_state_meta'] ?? '';
    unset($_SESSION['oauth_state_meta']);
    if (!$state || !hash_equals($state, (string)($_GET['state'] ?? ''))) redirect('/#/ucty?chyba=' . rawurlencode('Neplatný návrat z Facebooku, zkus to znovu.'));
    if (!empty($_GET['error'])) redirect('/#/ucty?chyba=' . rawurlencode('Přihlášení k Facebooku zrušeno.'));

    $g = meta_graph();
    $short = http('GET', $g . '/oauth/access_token?' . http_build_query([
        'client_id' => cfg('meta.app_id'), 'client_secret' => cfg('meta.app_secret'),
        'redirect_uri' => meta_redirect_uri(), 'code' => (string)($_GET['code'] ?? ''),
    ]));
    $userToken = $short['json']['access_token'] ?? null;
    if (!$userToken) {
        log_event('error', 'oauth.meta', 'Výměna kódu selhala', ['http_code' => $short['code'], 'response' => $short['body']]);
        redirect('/#/ucty?chyba=' . rawurlencode('Facebook nevrátil token.'));
    }
    // dlouhodobý token uživatele → tokeny stránek z něj odvozené nevyprší
    $long = http('GET', $g . '/oauth/access_token?' . http_build_query([
        'grant_type' => 'fb_exchange_token', 'client_id' => cfg('meta.app_id'),
        'client_secret' => cfg('meta.app_secret'), 'fb_exchange_token' => $userToken,
    ]));
    $userToken = $long['json']['access_token'] ?? $userToken;

    $pages = http('GET', $g . '/me/accounts?' . http_build_query([
        'fields' => 'id,name,access_token,picture{url},instagram_business_account{id,username,profile_picture_url}',
        'limit' => 50, 'access_token' => $userToken,
    ]));
    $list = $pages['json']['data'] ?? [];
    if (!$list) {
        log_event('error', 'oauth.meta', 'Žádná stránka', ['http_code' => $pages['code'], 'response' => $pages['body']]);
        redirect('/#/ucty?chyba=' . rawurlencode('Účet nespravuje žádnou Facebook stránku.'));
    }
    $pid = (int)($_SESSION['oauth_project_meta'] ?? project_id());
    unset($_SESSION['oauth_project_meta']);
    $proj = project_by_id($pid);
    $set = $proj['settings'] ?? [];
    $page = null;
    foreach ($list as $p) if (($set['meta_page_id'] ?? '') === $p['id']) $page = $p;
    if (!$page && !empty($set['meta_page_name'])) {
        foreach ($list as $p) if (str_contains(mb_strtolower($p['name']), mb_strtolower($set['meta_page_name']))) { $page = $p; break; }
    }
    if (!$page && count($list) === 1) $page = $list[0];
    if (!$page) { // víc stránek → výběr v aplikaci (tokeny zůstanou jen v relaci, šifrovaně)
        $_SESSION['meta_pages'] = ['project' => $pid, 'at' => time(), 'pages' => array_map(fn($p) => [
            'id' => $p['id'], 'name' => $p['name'], 'picture' => $p['picture']['data']['url'] ?? null,
            'token' => enc($p['access_token']), 'ig' => $p['instagram_business_account'] ?? null,
        ], $list)];
        redirect('/#/ucty?vyber=meta');
    }
    $r = meta_connect_page($pid, [
        'id' => $page['id'], 'name' => $page['name'], 'picture' => $page['picture']['data']['url'] ?? null,
        'token' => enc($page['access_token']), 'ig' => $page['instagram_business_account'] ?? null,
    ]);
    redirect('/#/ucty?ok=' . $r['ok'] . ($r['warning'] ? '&chyba=' . rawurlencode($r['warning']) : ''));
}

// Uloží stránku (a propojený Instagram) k projektu.
function meta_connect_page(int $pid, array $page): array
{
    $proj = project_by_id($pid);
    $set = $proj['settings'] ?? [];
    $set['meta_page_id'] = $page['id'];
    project_set($pid, $set);
    $token = dec($page['token']);
    $fbId = account_save('facebook', [
        'external_id' => $page['id'],
        'display_name' => $page['name'],
        'avatar_url' => $page['picture'],
        'access_token' => $token,
        'token_expires_at' => null,
        'scopes' => META_SCOPES,
    ], $pid);
    log_event('info', 'oauth.meta', 'Facebook stránka připojena k projektu ' . $proj['name'] . ': ' . $page['name'], ['account_id' => $fbId]);

    $ig = $page['ig'];
    if ($ig) {
        $igId = account_save('instagram', [
            'external_id' => $ig['id'],
            'display_name' => $ig['username'] ?? 'Instagram',
            'avatar_url' => $ig['profile_picture_url'] ?? null,
            'access_token' => $token,
            'token_expires_at' => null,
            'scopes' => META_SCOPES,
            'extra' => ['page_id' => $page['id']],
        ], $pid);
        log_event('info', 'oauth.meta', 'Instagram připojen: ' . ($ig['username'] ?? ''), ['account_id' => $igId]);
        return ['ok' => 'meta', 'warning' => null];
    }
    return ['ok' => 'facebook', 'warning' => 'Stránka nemá propojený profesionální Instagram účet.'];
}

function meta_pending(): array
{
    $m = $_SESSION['meta_pages'] ?? null;
    if (!$m || $m['at'] < time() - 900 || $m['project'] !== project_id()) fail('Výběr stránky vypršel, přihlas se k Facebooku znovu.', 410);
    return $m;
}

function meta_pages(): void
{
    require_role('admin');
    $m = meta_pending();
    json_out(['pages' => array_map(fn($p) => ['id' => $p['id'], 'name' => $p['name'], 'picture' => $p['picture'], 'instagram' => $p['ig']['username'] ?? null], $m['pages'])]);
}

function meta_choose(): void
{
    require_role('admin');
    $m = meta_pending();
    $id = (string)(body()['page_id'] ?? '');
    foreach ($m['pages'] as $p) {
        if ($p['id'] !== $id) continue;
        unset($_SESSION['meta_pages']);
        json_out(meta_connect_page($m['project'], $p));
    }
    fail('Stránka nenalezena.', 404);
}
