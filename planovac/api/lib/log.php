<?php

function log_event(string $level, string $action, string $message = '', array $ctx = []): void
{
    try {
        db()->prepare('INSERT INTO logs (level, action, post_id, target_id, account_id, http_code, message, response) VALUES (?,?,?,?,?,?,?,?)')
            ->execute([
                $level, mb_substr($action, 0, 60),
                $ctx['post_id'] ?? null, $ctx['target_id'] ?? null, $ctx['account_id'] ?? null,
                $ctx['http_code'] ?? null, mb_substr($message, 0, 500),
                isset($ctx['response']) ? redact((string)$ctx['response']) : null,
            ]);
    } catch (Throwable $e) {
        error_log('planovac log failed: ' . $e->getMessage());
    }
}
