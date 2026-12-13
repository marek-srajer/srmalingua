<?php

function accounts_list(): void
{
    $rows = db()->prepare('SELECT id, platform, external_id, display_name, avatar_url, token_expires_at, status, updated_at FROM social_accounts WHERE brand_id = ?');
    $rows->execute([project_id()]);
    $sa = drive_sa();
    // ?all=1 = přehled projekt × síť pro Účty: jen projekty, ke kterým má uživatel přístup, a jen stav (žádné tokeny, ids účtů)
    $all = null;
    if (!empty($_GET['all'])) {
        $in = implode(',', array_map('intval', array_column(projects_for_user(), 'id'))) ?: '0';
        $all = array_map(fn($a) => ['brand_id' => (int)$a['brand_id']] + $a, db()->query("SELECT brand_id, platform, display_name, status FROM social_accounts WHERE brand_id IN ($in)")->fetchAll());
    }
    json_out([
        'accounts' => $rows->fetchAll(),
        'all' => $all,
        'drive' => [
            'configured' => (bool)$sa,
            'service_account' => $sa['client_email'] ?? null,
            'folders' => array_keys(project_folders()),
        ],
        'project' => ['id' => project_id(), 'name' => current_project()['name'], 'role' => current_project()['role']],
        'images_ok' => function_exists('imagecreatefromjpeg') && function_exists('imagecreatefrompng'),
        'config' => [
            'google' => (bool)cfg('google.client_id'),
            'meta' => (bool)cfg('meta.app_id'),
        ],
        'cron_last_run' => setting_get('cron_last_run'),
    ]);
}

function accounts_disconnect(): void
{
    require_role('admin');
    $id = (int)(body()['id'] ?? 0);
    $busy = db()->prepare("SELECT COUNT(*) FROM post_targets WHERE account_id = ? AND status IN ('pending','uploading','processing')");
    $busy->execute([$id]);
    if ((int)$busy->fetchColumn() > 0) fail('Na tento účet čekají naplánovaná videa. Nejdřív je smaž z fronty, nebo účet jen připoj znovu.');
    db()->prepare('DELETE FROM social_accounts WHERE id = ? AND brand_id = ?')->execute([$id, project_id()]);
    log_event('info', 'account.disconnect', 'Účet odpojen', ['account_id' => $id]);
    json_out(['ok' => true]);
}

// Adresa pro plánovač v MyEndora (jen pro přihlášeného; klíč se nikam jinam nevypisuje).
function cron_url(): void
{
    require_app_admin();
    json_out(['cron_url' => rtrim((string)cfg('app_url'), '/') . '/api/cron.php?key=' . cfg('cron_key')]);
}

// Posledních 30 záznamů logu (pro ladění připojení účtů).
function logs_recent(): void
{
    require_app_admin();
    json_out(['logs' => db()->query('SELECT id, level, action, http_code, message, response, created_at FROM logs ORDER BY id DESC LIMIT 30')->fetchAll()]);
}
