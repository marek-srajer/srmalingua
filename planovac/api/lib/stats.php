<?php
// Statistiky zveřejněných příspěvků (zhlédnutí, lajky, komentáře) → post_targets.stats / stats_at.
// YouTube: videos.list part=statistics (stačí oprávnění youtube.readonly, které účet už má).
// Udržení diváků: YouTube Analytics API (scope yt-analytics.readonly, po přidání scope je nutné kanál znovu připojit)
// → další klíče ve stejném JSON stats: avg_pct, stayed_pct, retention, analytics_at.
// Instagram/Facebook: připraveno, vypnuto (META_STATS) – potřebuje oprávnění ke statistikám
// (instagram_manage_insights, read_insights) v nastavení přihlášení Meta a nové propojení účtu.

const STATS_EVERY_H = 6;   // jak často obnovit jeden příspěvek
const STATS_DAYS = 60;     // jak dlouho po zveřejnění sledovat
const ANALYTICS_PER_RUN = 10; // videí na běh; Analytics se na video ptá 2 dotazy
const ANALYTICS_EVERY_H = 24; // data mají zpoždění 1–2 dny, častěji nemá smysl
const META_STATS = false;

/** Obnoví statistiky nejstarších příspěvků (nejvýš 50 za běh); vrací počet obnovených */
function stats_refresh(): int
{
    $platforms = META_STATS ? "'youtube','instagram','facebook'" : "'youtube'";
    $st = db()->prepare("SELECT id, account_id, platform, remote_id, stats FROM post_targets
        WHERE status = 'published' AND remote_id IS NOT NULL AND platform IN ($platforms)
          AND published_at > ? AND (stats_at IS NULL OR stats_at < ?)
        ORDER BY stats_at IS NOT NULL, stats_at LIMIT 50");
    $st->execute([gmdate('Y-m-d H:i:s', time() - STATS_DAYS * 86400), gmdate('Y-m-d H:i:s', time() - STATS_EVERY_H * 3600)]);
    $by = [];
    foreach ($st->fetchAll() as $t) $by[$t['platform'] . ':' . $t['account_id']][] = $t;
    $done = 0;
    foreach ($by as $group) {
        if (Budget::left() < 8) break;
        $acc = db()->prepare('SELECT * FROM social_accounts WHERE id = ?');
        $acc->execute([(int)$group[0]['account_id']]);
        $acc = $acc->fetch();
        if (!$acc) continue;
        try {
            $stats = $group[0]['platform'] === 'youtube' ? stats_youtube($acc, $group) : stats_meta($acc, $group);
        } catch (Throwable $e) {
            log_event('warning', 'stats', $e->getMessage(), ['account_id' => $acc['id']]);
            continue;
        }
        foreach ($group as $t) {
            // i bez dat (smazané video) zapsat čas, ať se příště nezkouší hned znovu
            // sloučit se starým JSON, ať nezmizí klíče z Analytics (avg_pct, retention…)
            $new = isset($stats[$t['remote_id']]) ? json_encode(array_merge(json_decode((string)$t['stats'], true) ?: [], $stats[$t['remote_id']])) : null;
            db()->prepare('UPDATE post_targets SET stats = ?, stats_at = ? WHERE id = ?')
                ->execute([$new, now_utc(), $t['id']]);
            $done++;
        }
    }
    stats_analytics_refresh();
    return $done;
}

/** Udržení diváků z YouTube Analytics pro pár videí na běh (bez dat nebo s nejstarším analytics_at) */
function stats_analytics_refresh(): void
{
    $st = db()->prepare("SELECT id, account_id, remote_id, stats FROM post_targets
        WHERE status = 'published' AND remote_id IS NOT NULL AND platform = 'youtube' AND stats IS NOT NULL AND published_at > ?");
    $st->execute([gmdate('Y-m-d H:i:s', time() - STATS_DAYS * 86400)]);
    $due = [];
    foreach ($st->fetchAll() as $t) {
        $t['old'] = json_decode((string)$t['stats'], true) ?: [];
        if (empty($t['old']['analytics_at']) || $t['old']['analytics_at'] < gmdate('Y-m-d H:i:s', time() - ANALYTICS_EVERY_H * 3600)) $due[] = $t;
    }
    usort($due, fn($a, $b) => strcmp($a['old']['analytics_at'] ?? '', $b['old']['analytics_at'] ?? ''));
    $denied = [];
    foreach (array_slice($due, 0, ANALYTICS_PER_RUN) as $t) {
        if (Budget::left() < 8) break;
        // po 403 zkoušet účet znovu až za hodinu – cron běží každých 5 minut a zahltil by log
        $denied[$t['account_id']] ??= ($d = setting_get('yt_analytics_denied_' . $t['account_id'])) && strtotime($d . ' UTC') > time() - 3600;
        if ($denied[$t['account_id']]) continue;
        try {
            $acc = db()->prepare('SELECT * FROM social_accounts WHERE id = ?');
            $acc->execute([(int)$t['account_id']]);
            $acc = $acc->fetch();
            if (!$acc) continue;
            $q = ['ids' => 'channel==MINE', 'startDate' => '2020-01-01', 'endDate' => gmdate('Y-m-d'), 'filters' => 'video==' . $t['remote_id']];
            $url = 'https://youtubeanalytics.googleapis.com/v2/reports?';
            $bearer = ['bearer' => account_token($acc)];
            $a = http('GET', $url . http_build_query($q + ['metrics' => 'views,engagedViews,averageViewPercentage,averageViewDuration']), $bearer);
            $b = $a['code'] === 200 ? http('GET', $url . http_build_query($q + ['dimensions' => 'elapsedVideoTimeRatio', 'metrics' => 'audienceWatchRatio']), $bearer) : $a;
            if ($a['code'] === 403 || $b['code'] === 403) { // kanál ještě nemá scope yt-analytics.readonly nebo je API vypnuté
                $denied[$t['account_id']] = true;
                setting_set('yt_analytics_denied_' . $t['account_id'], now_utc());
                log_event('warning', 'stats', 'YouTube Analytics: HTTP 403 (znovu připoj kanál / zapni API)', ['account_id' => $acc['id']]);
                continue;
            }
            // když selže jen křivka, procenta z prvního dotazu si nechat
            $new = $a['code'] === 200 ? stats_parse_analytics($a['json'] ?? [], $b['code'] === 200 ? ($b['json'] ?? []) : []) : [];
            if ($a['code'] !== 200 || $b['code'] !== 200) log_event('warning', 'stats', 'YouTube Analytics: HTTP ' . ($a['code'] !== 200 ? $a['code'] : $b['code']), ['account_id' => $acc['id']]);
            // analytics_at i bez dat (čerstvé video, chyba), ať se to nezkouší pořád dokola
            db()->prepare('UPDATE post_targets SET stats = ? WHERE id = ?')
                ->execute([json_encode(array_merge($t['old'], $new, ['analytics_at' => now_utc()])), $t['id']]);
        } catch (Throwable $e) {
            log_event('warning', 'stats', $e->getMessage(), ['account_id' => $t['account_id']]);
            $denied[$t['account_id']] = true;
        }
    }
}

/** Odpovědi YouTube Analytics (obecný dotaz + udržení) → ['avg_pct','stayed_pct','retention']; bez řádků prázdné pole. Bez sítě a DB. */
function stats_parse_analytics(array $general, array $retention): array
{
    $out = [];
    $col = fn(array $r) => array_flip(array_column($r['columnHeaders'] ?? [], 'name'));
    if (!empty($general['rows'][0])) {
        $c = $col($general);
        $row = $general['rows'][0];
        if (isset($c['averageViewPercentage'])) $out['avg_pct'] = round((float)$row[$c['averageViewPercentage']], 1);
        if (isset($c['views'], $c['engagedViews']) && $row[$c['views']] > 0) $out['stayed_pct'] = round($row[$c['engagedViews']] / $row[$c['views']] * 100, 1);
    }
    $c = $col($retention);
    if (!empty($retention['rows']) && isset($c['audienceWatchRatio'])) {
        $out['retention'] = array_map(fn($r) => round((float)$r[$c['audienceWatchRatio']], 2), $retention['rows']);
    }
    return $out;
}

/** Celkové statistiky YouTube kanálů (odběratelé, zhlédnutí, počet videí) → app_settings yt_channel_<účet>,
 *  denní historie yt_channel_hist_<účet> (90 dní, čte ji provoz.srma.cz). Obnoví nejdřív po STATS_EVERY_H hodinách. */
function stats_channels(): int
{
    $n = 0;
    foreach (db()->query("SELECT * FROM social_accounts WHERE platform = 'youtube' AND status = 'ok'")->fetchAll() as $acc) {
        $prev = json_decode((string)setting_get('yt_channel_' . $acc['id']), true);
        if ($prev && strtotime($prev['at'] . ' UTC') > time() - STATS_EVERY_H * 3600) continue;
        if (Budget::left() < 8) break;
        $r = http('GET', 'https://www.googleapis.com/youtube/v3/channels?' . http_build_query(['part' => 'statistics', 'id' => $acc['external_id']]), ['bearer' => account_token($acc)]);
        if ($r['code'] !== 200) throw new RuntimeException('YouTube kanál: HTTP ' . $r['code']);
        $s = $r['json']['items'][0]['statistics'] ?? null;
        if (!$s) continue;
        $now = ['name' => (string)$acc['display_name'], 'subscribers' => (int)($s['subscriberCount'] ?? 0), 'hidden' => !empty($s['hiddenSubscriberCount']),
            'views' => (int)($s['viewCount'] ?? 0), 'videos' => (int)($s['videoCount'] ?? 0), 'at' => now_utc()];
        setting_set('yt_channel_' . $acc['id'], json_encode($now));
        $hist = json_decode((string)setting_get('yt_channel_hist_' . $acc['id']), true) ?: [];
        $hist[gmdate('Y-m-d')] = [$now['subscribers'], $now['views'], $now['videos']];
        ksort($hist);
        setting_set('yt_channel_hist_' . $acc['id'], json_encode(array_slice($hist, -90, null, true)));
        $n++;
    }
    return $n;
}

/** remote_id => ['views','likes','comments'] */
function stats_youtube(array $acc, array $targets): array
{
    $ids = implode(',', array_map(fn($t) => $t['remote_id'], $targets));
    $r = http('GET', 'https://www.googleapis.com/youtube/v3/videos?' . http_build_query(['part' => 'statistics', 'id' => $ids]), ['bearer' => account_token($acc)]);
    if ($r['code'] !== 200) throw new RuntimeException('YouTube statistiky: HTTP ' . $r['code']);
    $out = [];
    foreach ($r['json']['items'] ?? [] as $it) {
        $s = $it['statistics'] ?? [];
        $out[$it['id']] = ['views' => (int)($s['viewCount'] ?? 0), 'likes' => (int)($s['likeCount'] ?? 0), 'comments' => (int)($s['commentCount'] ?? 0)];
    }
    return $out;
}

/** Připraveno pro Metu (zatím se nevolá, META_STATS = false) */
function stats_meta(array $acc, array $targets): array
{
    $token = account_token($acc);
    $out = [];
    foreach ($targets as $t) {
        if ($acc['platform'] === 'instagram') {
            $r = http('GET', meta_graph() . '/' . rawurlencode($t['remote_id']) . '/insights?' . http_build_query(['metric' => 'views,likes,comments', 'access_token' => $token]));
            $v = [];
            foreach ($r['json']['data'] ?? [] as $m) $v[$m['name']] = (int)($m['values'][0]['value'] ?? 0);
        } else {
            $r = http('GET', meta_graph() . '/' . rawurlencode($t['remote_id']) . '/video_insights?' . http_build_query(['metric' => 'blue_reels_play_count', 'access_token' => $token]));
            $v = ['views' => (int)($r['json']['data'][0]['values'][0]['value'] ?? 0)];
        }
        if ($r['code'] !== 200) throw new RuntimeException(ucfirst($acc['platform']) . ' statistiky: HTTP ' . $r['code']);
        $out[$t['remote_id']] = ['views' => $v['views'] ?? 0, 'likes' => $v['likes'] ?? 0, 'comments' => $v['comments'] ?? 0];
    }
    return $out;
}
