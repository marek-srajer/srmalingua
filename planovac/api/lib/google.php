<?php
// Přihlášení přes Google (YouTube kanál) a obnova tokenu.

const GOOGLE_SCOPES = 'https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly https://www.googleapis.com/auth/yt-analytics.readonly';

function google_redirect_uri(): string { return rtrim((string)cfg('app_url'), '/') . '/api/?r=oauth/google/callback'; }

function oauth_google_start(): void
{
    if (!cfg('google.client_id')) redirect('/#/ucty?chyba=' . rawurlencode('V config.php chybí Google client_id.'));
    require_role('admin');
    $state = bin2hex(random_bytes(16));
    $_SESSION['oauth_state_google'] = $state;
    $_SESSION['oauth_project_google'] = project_id(); // účet se uloží k projektu, ze kterého se připojovalo
    redirect('https://accounts.google.com/o/oauth2/v2/auth?' . http_build_query([
        'client_id' => cfg('google.client_id'),
        'redirect_uri' => google_redirect_uri(),
        'response_type' => 'code',
        'scope' => GOOGLE_SCOPES,
        'access_type' => 'offline',
        'prompt' => 'consent',
        'include_granted_scopes' => 'true',
        'state' => $state,
    ]));
}

function oauth_google_callback(): void
{
    $state = $_SESSION['oauth_state_google'] ?? '';
    unset($_SESSION['oauth_state_google']);
    if (!$state || !hash_equals($state, (string)($_GET['state'] ?? ''))) redirect('/#/ucty?chyba=' . rawurlencode('Neplatný návrat z Google, zkus to znovu.'));
    if (!empty($_GET['error'])) redirect('/#/ucty?chyba=' . rawurlencode('Google přihlášení zrušeno: ' . $_GET['error']));

    $r = http('POST', 'https://oauth2.googleapis.com/token', ['form' => [
        'code' => (string)($_GET['code'] ?? ''),
        'client_id' => cfg('google.client_id'),
        'client_secret' => cfg('google.client_secret'),
        'redirect_uri' => google_redirect_uri(),
        'grant_type' => 'authorization_code',
    ]]);
    if ($r['code'] !== 200 || empty($r['json']['access_token'])) {
        log_event('error', 'oauth.google', 'Výměna kódu selhala', ['http_code' => $r['code'], 'response' => $r['body']]);
        redirect('/#/ucty?chyba=' . rawurlencode('Google nevrátil token (HTTP ' . $r['code'] . ').'));
    }
    $tok = $r['json'];

    $ch = http('GET', 'https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true', ['bearer' => $tok['access_token']]);
    $item = $ch['json']['items'][0] ?? null;
    if (!$item) {
        log_event('error', 'oauth.google', 'Účet nemá YouTube kanál', ['http_code' => $ch['code'], 'response' => $ch['body']]);
        redirect('/#/ucty?chyba=' . rawurlencode('K tomuto Google účtu není YouTube kanál.'));
    }
    $pid = (int)($_SESSION['oauth_project_google'] ?? project_id());
    unset($_SESSION['oauth_project_google']);
    $id = account_save('youtube', [
        'external_id' => $item['id'],
        'display_name' => $item['snippet']['title'] ?? 'YouTube',
        'avatar_url' => $item['snippet']['thumbnails']['default']['url'] ?? null,
        'access_token' => $tok['access_token'],
        'refresh_token' => $tok['refresh_token'] ?? null,
        'token_expires_at' => gmdate('Y-m-d H:i:s', time() + (int)($tok['expires_in'] ?? 3600)),
        'scopes' => $tok['scope'] ?? GOOGLE_SCOPES,
    ], $pid);
    log_event('info', 'oauth.google', 'YouTube připojen: ' . ($item['snippet']['title'] ?? ''), ['account_id' => $id]);
    redirect('/#/ucty?ok=youtube');
}

function google_refresh(array $acc): string
{
    $refresh = dec($acc['refresh_token']);
    if (!$refresh) { account_mark((int)$acc['id'], 'expired'); throw new RuntimeException('YouTube nemá refresh token, připoj účet znovu.'); }
    $r = http('POST', 'https://oauth2.googleapis.com/token', ['form' => [
        'client_id' => cfg('google.client_id'),
        'client_secret' => cfg('google.client_secret'),
        'refresh_token' => $refresh,
        'grant_type' => 'refresh_token',
    ]]);
    if ($r['code'] !== 200 || empty($r['json']['access_token'])) {
        if (($r['json']['error'] ?? '') === 'invalid_grant') account_mark((int)$acc['id'], 'expired');
        log_event('error', 'token.refresh', 'Obnova YouTube tokenu selhala', ['account_id' => $acc['id'], 'http_code' => $r['code'], 'response' => $r['body']]);
        throw new RuntimeException('Obnova YouTube tokenu selhala (HTTP ' . $r['code'] . ').');
    }
    $exp = gmdate('Y-m-d H:i:s', time() + (int)($r['json']['expires_in'] ?? 3600));
    db()->prepare('UPDATE social_accounts SET access_token = ?, token_expires_at = ?, status = ?, updated_at = ? WHERE id = ?')
        ->execute([enc($r['json']['access_token']), $exp, 'ok', now_utc(), $acc['id']]);
    return $r['json']['access_token'];
}
