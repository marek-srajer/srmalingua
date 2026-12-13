<?php
// Spuštění: php tests/stats.test.php (jen čistá funkce rozboru, bez sítě a DB; mimo api/, takže se nenasazuje)
require __DIR__ . '/../api/lib/stats.php';

$h = fn(...$n) => array_map(fn($x) => ['name' => $x], $n);
$gen = ['columnHeaders' => $h('views', 'engagedViews', 'averageViewPercentage', 'averageViewDuration'), 'rows' => [[200, 126, 48.456, 31]]];
$ret = ['columnHeaders' => $h('elapsedVideoTimeRatio', 'audienceWatchRatio'), 'rows' => [[0.01, 1.2345], [0.02, 0.9], [0.03, 0.8149]]];

$r = stats_parse_analytics($gen, $ret);
assert($r === ['avg_pct' => 48.5, 'stayed_pct' => 63.0, 'retention' => [1.23, 0.9, 0.81]]);

assert(stats_parse_analytics(['columnHeaders' => $h('views'), 'rows' => []], ['rows' => []]) === []);
assert(stats_parse_analytics([], []) === []);

$z = stats_parse_analytics(['columnHeaders' => $gen['columnHeaders'], 'rows' => [[0, 0, 0, 0]]], $ret);
assert(!isset($z['stayed_pct']) && $z['avg_pct'] === 0.0 && count($z['retention']) === 3);

echo "OK\n";
