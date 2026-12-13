<?php
/**
 * SrmaLingua (www.srma.cz) – Official Email Dispatcher for Endora Hosting
 * Authorized Server IP in SPF: 195.181.249.126 (v=spf1 ip4:195.181.249.126 ... include:spf.seznam.cz ~all)
 *
 * Dedicated Senders:
 *  - danke@srma.cz    -> Bug Reports (user confirmation + thank-you note, admin internal notification, bug resolved notification)
 *  - danke@srma.cz    -> Support / Wall of Fame (support_submitted to admin, support_approved thank-you to supporter)
 *  - noreply@srma.cz -> General System Notifications (welcome email after registration, profile updates, announcements)
 */

// Sdílí zabezpečení s API: session, ochrana CSRF (jen z naší stránky), vypnuté ladění, bezpečnostní log.
// CORS záměrně NEpovolujeme – cizí weby tento skript volat nesmějí.
require __DIR__ . '/api/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    srma_fail('Použij prosím metodu POST.', 405);
}

$data = srma_input(6000000);
if (!$data) {
    srma_fail('Neplatný formát JSON požadavku.');
}

$type = isset($data['type']) ? trim((string)$data['type']) : 'welcome_general';
$toEmail = isset($data['toEmail']) ? trim((string)$data['toEmail']) : '';
$subject = isset($data['subject']) ? trim((string)$data['subject']) : '';
$htmlBody = isset($data['htmlBody']) ? (string)$data['htmlBody'] : '';
$screenshotBase64 = isset($data['screenshotBase64']) ? trim((string)$data['screenshotBase64']) : '';
$reporterName = isset($data['reporterName']) ? trim((string)$data['reporterName']) : '';
$category = isset($data['category']) ? trim((string)$data['category']) : '';
$description = isset($data['description']) ? trim((string)$data['description']) : '';

// Prevent header injection
$toEmail = str_replace(["\r", "\n", "%0a", "%0d"], '', $toEmail);
$subject = str_replace(["\r", "\n"], ' ', $subject);

if (!in_array($type, ['bug_submitted', 'bug_rejected', 'support_submitted', 'support_approved', 'team_join'], true) && (empty($toEmail) || !filter_var($toEmail, FILTER_VALIDATE_EMAIL))) {
    http_response_code(422);
    echo json_encode([
        'ok' => false,
        'error' => 'Neplatná cílová e-mailová adresa.'
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

// ---------------------------------------------------------------------------
// Kdo smí co poslat (dřív mohl kdokoli z internetu poslat libovolný HTML e-mail
// na libovolnou adresu z noreply@srma.cz – zneužitelné pro spam a phishing)
// ---------------------------------------------------------------------------
$me = srma_current_user();
if ($me && $me['role'] === 'Dítě') {
    srma_log('mail_denied', 'kid', $type);
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Dětský profil nedostává e-maily.'], JSON_UNESCAPED_UNICODE);
    exit;
}
$toKey = mb_strtolower($toEmail);
if ($type === 'bug_resolved') {
    if (!$me || !srma_can($me['role'], 'resolve_bugs')) {
        srma_log('mail_denied', $toKey, $type);
        srma_fail('Nemáš oprávnění.', 403);
    }
} elseif ($type === 'bug_submitted') {
    // jen jednou k hlášení, které tato session právě uložila; všechny údaje bereme z databáze
    $bugId = (int)($_SESSION['bug_mail_pending'] ?? 0);
    unset($_SESSION['bug_mail_pending']);
    $bugRow = null;
    if ($bugId > 0) {
        $stmt = srma_db()->prepare('SELECT * FROM bug_reports WHERE id = ?');
        $stmt->execute([$bugId]);
        $bugRow = $stmt->fetch() ?: null;
    }
    if (!$bugRow) {
        srma_log('mail_denied', $toKey, $type);
        srma_fail('K tomuto hlášení už e-mail odešel.', 403);
    }
    $toEmail = (string)$bugRow['reporter_email'];
    $toKey = mb_strtolower($toEmail);
    $reporterName = (string)$bugRow['reporter_name'];
    $category = (string)$bugRow['category'];
    $description = (string)$bugRow['description'];
    $screenshotBase64 = (string)($bugRow['screenshot'] ?? '');
    // Host (bez účtu) může zadat cizí adresu – potvrzení mu proto pošleme bez jeho textu a snímku,
    // aby nešlo rozesílat vlastní zprávy pod jménem SrmaLingua
    $bugFromGuest = empty($bugRow['user_id']);
} elseif ($type === 'bug_rejected') {
    // jen jednou k hlášení, které tato session právě zamítla; příjemce a důvod z databáze
    $rejId = (int)($_SESSION['bug_reject_mail'] ?? 0);
    unset($_SESSION['bug_reject_mail']);
    $rejRow = null;
    if ($rejId > 0 && $me && srma_can($me['role'], 'reject_bugs')) {
        $stmt = srma_db()->prepare("SELECT * FROM bug_reports WHERE id = ? AND status = 'Zamítnuto'");
        $stmt->execute([$rejId]);
        $rejRow = $stmt->fetch() ?: null;
    }
    if (!$rejRow || (string)$rejRow['reporter_email'] === '') {
        srma_log('mail_denied', $toKey, $type);
        srma_fail('Tento e-mail nelze odeslat.', 403);
    }
    $toEmail = (string)$rejRow['reporter_email'];
    $toKey = mb_strtolower($toEmail);
} elseif ($type === 'support_submitted' || $type === 'support_approved') {
    // Podpora projektu: údaje vždy z databáze, jen jednou k záznamu, který tato session právě uložila / schválila
    $sessionKey = $type === 'support_submitted' ? 'support_mail_pending' : 'support_thanks_pending';
    $supId = (int)($_SESSION[$sessionKey] ?? 0);
    unset($_SESSION[$sessionKey]);
    $supRow = null;
    if ($supId > 0 && ($type === 'support_submitted' || ($me && srma_can($me['role'], 'manage_users')))) {
        srma_support_table(srma_db());
        $stmt = srma_db()->prepare('SELECT * FROM supporters WHERE id = ?');
        $stmt->execute([$supId]);
        $supRow = $stmt->fetch() ?: null;
    }
    if (!$supRow || ($type === 'support_approved' && ($supRow['status'] !== 'approved' || $supRow['email'] === ''))) {
        srma_log('mail_denied', $toKey, $type);
        srma_fail('Tento e-mail nelze odeslat.', 403);
    }
    $toEmail = $type === 'support_submitted' ? 'danke@srma.cz' : (string)$supRow['email'];
    $toKey = mb_strtolower($toEmail);
} elseif ($type === 'team_join') {
    // Přihláška do týmu: příjemce je vždy jen danke@srma.cz, odesílatel jde do Reply-To
    $teamEmail = isset($data['applicantEmail']) ? trim(str_replace(["\r", "\n"], '', (string)$data['applicantEmail'])) : '';
    if (!filter_var($teamEmail, FILTER_VALIDATE_EMAIL) || mb_strlen($reporterName) < 2 || mb_strlen($description) > 3000) {
        srma_fail('Vyplň prosím jméno, platný e-mail a krátkou zprávu.', 422);
    }
    $toEmail = 'danke@srma.cz';
    $toKey = 'team:' . mb_strtolower($teamEmail);
} elseif ($type === 'reset_password') {
    // kód pro obnovu hesla jen na e-mail z právě odeslané žádosti (v session)
    $pr = $_SESSION['pwreset'] ?? null;
    if (!is_array($pr) || mb_strtolower((string)$pr['email']) !== $toKey) {
        srma_log('mail_denied', $toKey, $type);
        srma_fail('Nejdřív prosím zadej e-mail pro obnovu hesla.', 403);
    }
    $wait = (int)$pr['sent_at'] + 60 - time();
    if ($wait > 0) {
        srma_fail("Nový kód můžeš poslat za {$wait} s.", 429);
    }
    if (!(int)$pr['uid']) {
        // účet neexistuje – navenek stejná odpověď jako při odeslání, nic se neposílá
        $_SESSION['pwreset']['sent_at'] = time();
        $_SESSION['pwreset']['expires'] = time() + 600;
        $_SESSION['pwreset']['code_hash'] = password_hash(bin2hex(random_bytes(8)), PASSWORD_DEFAULT);
        srma_log('pwreset_unknown', $toKey);
        // stejné limity, záznam i přibližně stejná doba jako u skutečného odeslání – jinak by šlo poznat, že účet neexistuje
        if (srma_recent('mail_sent', 'ip', srma_ip(), 60) >= 10 || srma_recent('mail_sent', 'subject', $toKey, 1440) >= 6) {
            srma_log('mail_limit', $toKey, $type);
            srma_fail('Bylo odesláno příliš mnoho e-mailů. Zkus to prosím později.', 429);
        }
        srma_log('mail_sent', $toKey, $type);
        usleep(random_int(400000, 1200000));
        echo json_encode([
            'ok' => true,
            'type' => $type,
            'from' => 'SrmaLingua <noreply@srma.cz>',
            'to' => $toEmail,
            'subject' => 'Kód pro obnovení hesla | SrmaLingua',
            'adminCopySent' => null,
            'timestamp' => date('c')
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
} elseif ($type === 'verify_email') {
    // ověřovací kód jen na e-mail právě vyplněné registrace (v session); kód od klienta se ignoruje
    $pending = $_SESSION['pending_reg'] ?? null;
    if (!is_array($pending) || mb_strtolower((string)$pending['email']) !== $toKey) {
        srma_log('mail_denied', $toKey, $type);
        srma_fail('Nejdřív prosím vyplň registrační formulář.', 403);
    }
    $wait = (int)$pending['sent_at'] + 60 - time();
    if ($wait > 0) {
        srma_fail("Nový kód můžeš poslat za {$wait} s.", 429);
    }
} elseif ($type === 'change_email') {
    // kód pro změnu e-mailu jen na adresu z právě odeslané žádosti přihlášeného uživatele
    $ec = $_SESSION['email_change'] ?? null;
    if (!$me || !is_array($ec) || (int)$ec['uid'] !== (int)$me['id'] || mb_strtolower((string)$ec['email']) !== $toKey) {
        srma_log('mail_denied', $toKey, $type);
        srma_fail('Nejdřív prosím zadej nový e-mail a heslo.', 403);
    }
    $wait = (int)$ec['sent_at'] + 60 - time();
    if ($wait > 0) {
        srma_fail("Nový kód můžeš poslat za {$wait} s.", 429);
    }
} else {
    // uvítací a informační e-maily jen přihlášenému uživateli na jeho vlastní adresu
    $type = 'welcome_general';
    if (!$me || mb_strtolower((string)$me['email']) !== $toKey) {
        srma_log('mail_denied', $toKey, $type);
        srma_fail('Nemáš oprávnění.', 403);
    }
}
// Admin schvaluje víc podporovatelů najednou – limit podle IP se na děkovné e-maily nevztahuje
$ipLimited = $type !== 'support_approved' && srma_recent('mail_sent', 'ip', srma_ip(), 60) >= 10;
// oznámení o podpoře chodí adminovi – limit na příjemce by je po šesti zablokoval
$subjectLimited = $toKey !== '' && $type !== 'support_submitted' && srma_recent('mail_sent', 'subject', $toKey, 1440) >= 6;
if ($ipLimited || $subjectLimited) {
    srma_log('mail_limit', $toKey, $type);
    srma_fail('Bylo odesláno příliš mnoho e-mailů. Zkus to prosím později.', 429);
}
srma_log('mail_sent', $toKey, $type);
$subject = mb_substr($subject, 0, 150);
$reporterName = mb_substr($reporterName, 0, 120);
$category = mb_substr($category, 0, 80);
$description = mb_substr($description, 0, 5000);

/**
 * Helper to UTF-8 Base64 encode MIME header display names & subjects
 */
function encodeMimeUtf8(string $text): string {
    return '=?UTF-8?B?' . base64_encode($text) . '?=';
}

/**
 * Parse a "data:image/...;base64,..." URL into a MIME inline attachment.
 * Returns null if invalid. Screenshots are NEVER embedded inline in HTML
 * (that produced a single ~2 MB line and Endora rejected the message with
 * "message has lines too long for transport").
 */
function parseDataUrlImage(string $dataUrl, string $cid): ?array {
    if ($dataUrl === '') {
        return null;
    }
    if (!preg_match('#^data:(image/(png|jpe?g|gif|webp));base64,(.+)$#s', $dataUrl, $m)) {
        return null;
    }
    $binary = base64_decode(preg_replace('/\s+/', '', $m[3]), true);
    if ($binary === false || strlen($binary) === 0 || strlen($binary) > 8 * 1024 * 1024) {
        return null;
    }
    $ext = $m[2] === 'jpeg' ? 'jpg' : $m[2];
    return [
        'mime' => $m[1],
        'data' => $binary,
        'filename' => 'snimek-obrazovky.' . $ext,
        'cid' => $cid,
    ];
}

/**
 * Helper to send UTF-8 HTML email (SMTP Seznamu, nebo Endora PHP mail()).
 * Body and attachments are base64-encoded and wrapped at 76 chars per line (RFC 2045),
 * so no line ever exceeds the SMTP line-length limit.
 */
function sendHtmlEmail(
    string $recipient,
    string $subjectText,
    string $htmlContent,
    string $fromEmail,
    string $fromDisplayName,
    string $replyToEmail = '',
    array $inlineImages = []
): bool {
    $encodedFromName = encodeMimeUtf8($fromDisplayName);
    $encodedSubject = encodeMimeUtf8($subjectText);
    $effectiveReplyTo = !empty($replyToEmail) ? $replyToEmail : $fromEmail;

    $headers = [];
    $headers[] = 'MIME-Version: 1.0';
    $headers[] = "From: {$encodedFromName} <{$fromEmail}>";
    $headers[] = "Reply-To: <{$effectiveReplyTo}>";
    $headers[] = 'X-Mailer: SrmaLingua-PHP/' . phpversion();

    $encodedHtml = chunk_split(base64_encode($htmlContent), 76, "\r\n");

    if (empty($inlineImages)) {
        $headers[] = 'Content-Type: text/html; charset=UTF-8';
        $headers[] = 'Content-Transfer-Encoding: base64';
        $body = $encodedHtml;
    } else {
        $boundary = 'srma_' . bin2hex(random_bytes(12));
        $headers[] = "Content-Type: multipart/related; boundary=\"{$boundary}\"";

        $body = "This is a multi-part message in MIME format.\r\n\r\n";
        $body .= "--{$boundary}\r\n";
        $body .= "Content-Type: text/html; charset=UTF-8\r\n";
        $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
        $body .= $encodedHtml . "\r\n";

        foreach ($inlineImages as $img) {
            $body .= "--{$boundary}\r\n";
            $body .= "Content-Type: {$img['mime']}; name=\"{$img['filename']}\"\r\n";
            $body .= "Content-Transfer-Encoding: base64\r\n";
            $body .= "Content-ID: <{$img['cid']}>\r\n";
            $body .= "Content-Disposition: inline; filename=\"{$img['filename']}\"\r\n\r\n";
            $body .= chunk_split(base64_encode($img['data']), 76, "\r\n") . "\r\n";
        }
        $body .= "--{$boundary}--\r\n";
    }

    $headersString = implode("\r\n", $headers);

    // Try with -f envelope sender first so SPF on Endora (195.181.249.126) aligns with @srma.cz
    // SMTP Seznamu (DKIM), když je v api/mail-config.php heslo; jinak PHP mail() s -f obálkou (SPF)
    return srma_send_mail($fromEmail, $recipient, $encodedSubject, $body, $headersString);
}

/**
 * Shared HTML Email Layout with SrmaLingua Logo at the top & Official Footer
 */
function buildBrandedEmailHtml(
    string $pageTitle,
    string $headerBannerTitle,
    string $bannerBgColor,
    string $innerBodyHtml
): string {
    $logoUrl = 'https://www.srma.cz/icon-192.png'; // malá ikona aplikace (dřív 1,4 MB starý logotyp)
    $safeTitle = htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8');
    $safeBanner = htmlspecialchars($headerBannerTitle, ENT_QUOTES, 'UTF-8');

    return '<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>' . $safeTitle . '</title>
</head>
<body style="margin:0;padding:24px 12px;background-color:#f1f5f9;font-family:\'Nunito\',Arial,Helvetica,sans-serif;color:#1e293b;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:20px;border:2px solid #e2e8f0;overflow:hidden;box-shadow:0 8px 24px rgba(15,23,42,0.06);">
    <!-- Top Brand Header with SrmaLingua Logo -->
    <div style="background:#0f172a;padding:18px 24px;display:flex;align-items:center;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;">
        <tr>
          <td style="width:52px;vertical-align:middle;">
            <img src="' . $logoUrl . '" alt="SrmaLingua Logo" width="44" height="44" style="display:block;width:44px;height:44px;border-radius:12px;object-fit:cover;border:2px solid #10b981;" />
          </td>
          <td style="vertical-align:middle;padding-left:12px;">
            <div style="font-size:18px;font-weight:900;color:#ffffff;line-height:1.2;">
              Srma<span style="color:#10b981;">Lingua</span>
            </div>
            <div style="font-size:11px;font-weight:700;color:#94a3b8;">
              Němčina: 2000 nejdůležitějších slovíček • Skládání vět bez psaní
            </div>
          </td>
        </tr>
      </table>
    </div>

    <!-- Colored Header Banner -->
    <div style="background:' . $bannerBgColor . ';color:#ffffff;padding:18px 24px;">
      <h1 style="margin:0;font-size:20px;font-weight:800;line-height:1.3;">' . $safeBanner . '</h1>
    </div>

    <!-- Main Email Body -->
    <div style="padding:26px 24px;font-size:15px;line-height:1.65;color:#334155;">
      ' . $innerBodyHtml . '
    </div>

    <!-- Official Footer -->
    <div style="padding:16px 24px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">
      <p style="margin:0;font-weight:700;color:#475569;">
        SrmaLingua (<a href="https://www.srma.cz" style="color:#10b981;text-decoration:none;">www.srma.cz</a>) • Provozovatel: Marek Šrajer, Malá Bělá 134, Bakov nad Jizerou, IČO: 19177682
      </p>
    </div>
  </div>
</body>
</html>';
}

// Configure sender address strictly by notification type
$isBugEmail = ($type === 'bug_submitted' || $type === 'bug_resolved' || $type === 'bug_rejected');
$isSupportEmail = ($type === 'support_submitted' || $type === 'support_approved');
$fromAddress = ($isBugEmail || $isSupportEmail) ? 'danke@srma.cz' : 'noreply@srma.cz';
$fromName = $isBugEmail ? 'Tým SrmaLingua' : 'SrmaLingua';
$replyTo = $fromAddress;

// Screenshot is sent as a proper MIME inline attachment (cid:), never as a data: URL inside HTML
$screenshotAttachment = ($type === 'bug_submitted')
    ? parseDataUrlImage($screenshotBase64, 'srma-screenshot@srma.cz')
    : null;
$inlineImages = $screenshotAttachment ? [$screenshotAttachment] : [];

// Build natural Czech templates by type
if ($type === 'bug_submitted') {
    $subject = 'Děkujeme za nahlášení chyby | SrmaLingua';
    $headerBanner = 'Hlášení jsme přijali – Danke! 🙌';
    $safeDescription = nl2br(htmlspecialchars($description ?: strip_tags($htmlBody), ENT_QUOTES, 'UTF-8'));
    $safeCategory = htmlspecialchars($category ?: 'Obecné hlášení', ENT_QUOTES, 'UTF-8');

    $screenshotThumbHtml = '';
    if ($screenshotAttachment) {
        $screenshotThumbHtml = '
        <div style="margin-top:12px;">
          <div style="font-size:12px;font-weight:700;color:#64748b;margin-bottom:6px;">Přiložený snímek obrazovky:</div>
          <img src="cid:' . $screenshotAttachment['cid'] . '" alt="Přiložený snímek obrazovky" style="max-width:260px;max-height:180px;width:auto;height:auto;border-radius:10px;border:1px solid #cbd5e1;display:block;" />
        </div>';
    }

    $summaryHtml = !empty($bugFromGuest) ? '' : '
      <div style="margin:18px 0;padding:16px;background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #10b981;border-radius:12px;">
        <div style="font-size:12px;font-weight:800;text-transform:uppercase;color:#0f172a;margin-bottom:6px;">Shrnutí Vašeho hlášení (' . $safeCategory . '):</div>
        <div style="font-size:14px;color:#334155;">' . $safeDescription . '</div>
        ' . $screenshotThumbHtml . '
      </div>';
    $bodyContent = '
      <p style="margin:0 0 14px 0;">Dobrý den,</p>
      <p style="margin:0 0 14px 0;">moc děkujeme, že nám pomáháte vylepšovat aplikaci <strong>SrmaLingua</strong>! Vaše hlášení chyby jsme v pořádku přijali a předali k prověření. Jakmile chybu opravíme, dáme Vám vědět dalším e-mailem.</p>
      ' . $summaryHtml . '
      <p style="margin:18px 0 0 0;">Přejeme spoustu úspěchů při studiu němčiny,<br /><strong>Tým SrmaLingua</strong></p>
    ';

    $wrappedHtml = buildBrandedEmailHtml($subject, $headerBanner, '#10b981', $bodyContent);
} elseif ($type === 'bug_resolved') {
    $subject = 'Chyba byla opravena! 🎉 | SrmaLingua';
    $headerBanner = 'Opraveno – vše už běží, jak má! ✅';

    $bodyContent = '
      <p style="margin:0 0 14px 0;">Dobrý den,</p>
      <p style="margin:0 0 14px 0;">máme pro Vás skvělou zprávu! Chyba, kterou jste nám v aplikaci <strong>SrmaLingua</strong> nahlásili, byla právě opravena. Ještě jednou Vám děkujeme za zpětnou vazbu a trpělivost.</p>
      <p style="margin:18px 0 0 0;"><strong>Tým SrmaLingua</strong></p>
    ';

    $wrappedHtml = buildBrandedEmailHtml($subject, $headerBanner, '#10b981', $bodyContent);
} elseif ($type === 'bug_rejected') {
    $subject = 'K Vašemu hlášení chyby | SrmaLingua';
    $headerBanner = 'Děkujeme za hlášení 🙏';
    $safeReason = nl2br(htmlspecialchars((string)$rejRow['reject_reason'], ENT_QUOTES, 'UTF-8'));
    $safeDesc = nl2br(htmlspecialchars(mb_substr((string)$rejRow['description'], 0, 600), ENT_QUOTES, 'UTF-8'));
    $bodyContent = '
      <p style="margin:0 0 14px 0;">Dobrý den,</p>
      <p style="margin:0 0 14px 0;">děkujeme, že jste si našli čas a nahlásili nám možnou chybu v aplikaci <strong>SrmaLingua</strong>. Hlášení jsme prověřili, ale tentokrát v aplikaci nic měnit nebudeme.</p>
      <div style="margin:18px 0;padding:16px;background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #0ea5e9;border-radius:12px;">
        <div style="font-size:12px;font-weight:800;text-transform:uppercase;color:#0f172a;margin-bottom:6px;">Důvod:</div>
        <div style="font-size:14px;color:#334155;">' . $safeReason . '</div>
      </div>
      <div style="margin:0 0 14px 0;font-size:13px;color:#64748b;"><strong>Vaše hlášení:</strong><br />' . $safeDesc . '</div>
      <p style="margin:0 0 14px 0;">Pokud máte pocit, že jsme něco přehlédli, stačí na tento e-mail odpovědět.</p>
      <p style="margin:18px 0 0 0;"><strong>Tým SrmaLingua</strong></p>
    ';
    $wrappedHtml = buildBrandedEmailHtml($subject, $headerBanner, '#0ea5e9', $bodyContent);
} elseif ($type === 'support_submitted') {
    $tierNames = ['kaffee' => '☕ Kaffee-Partner', 'brezel' => '🥨 Brezel-Sponsor', 'ehren' => '🦅 Ehrenbürger'];
    $esc = fn($v) => htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');
    $subject = 'Nový příspěvek k zapsání do Síně slávy – ' . $supRow['display_name'] . ' (' . (int)$supRow['amount'] . ' Kč) | SrmaLingua';
    $headerBanner = 'Někdo podpořil SrmaLingua ❤️';
    $replyTo = $supRow['email'] !== '' ? (string)$supRow['email'] : $fromAddress;
    $bodyContent = '
      <p style="margin:0 0 12px 0;">Podporovatel oznámil odeslaný příspěvek. Zkontrolujte prosím platbu na účtu a poté záznam schvalte v aplikaci (Admin panel → Správa podporovatelů).</p>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px;">
        <tr><td style="padding:4px 0;font-size:13px;color:#64748b;width:150px;"><strong>Jméno pro Síň slávy:</strong></td><td style="padding:4px 0;font-size:14px;font-weight:700;">' . $esc($supRow['display_name']) . '</td></tr>
        <tr><td style="padding:4px 0;font-size:13px;color:#64748b;"><strong>E-mail:</strong></td><td style="padding:4px 0;font-size:14px;font-weight:700;">' . $esc($supRow['email'] ?: '(neuveden)') . ($supRow['user_id'] ? ' – přihlášený uživatel' : ' – host') . '</td></tr>
        <tr><td style="padding:4px 0;font-size:13px;color:#64748b;"><strong>Částka:</strong></td><td style="padding:4px 0;font-size:14px;font-weight:700;">' . (int)$supRow['amount'] . ' Kč' . ((int)$supRow['hide_amount'] ? ' (veřejně skrýt)' : '') . '</td></tr>
        <tr><td style="padding:4px 0;font-size:13px;color:#64748b;"><strong>Úroveň:</strong></td><td style="padding:4px 0;font-size:14px;font-weight:700;">' . $esc($tierNames[$supRow['tier']] ?? $supRow['tier']) . '</td></tr>
        <tr><td style="padding:4px 0;font-size:13px;color:#64748b;"><strong>Vzkaz:</strong></td><td style="padding:4px 0;font-size:14px;">' . nl2br($esc($supRow['message'] ?: '–')) . '</td></tr>
      </table>
      <p style="margin:14px 0 0 0;font-size:13px;color:#64748b;">Ve zprávě pro příjemce by měl být text „SrmaLingua – ' . $esc($supRow['display_name']) . '“.</p>
    ';
    $wrappedHtml = buildBrandedEmailHtml($subject, $headerBanner, '#e11d48', $bodyContent);
} elseif ($type === 'team_join') {
    $esc = fn($v) => htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');
    $subject = 'Přihláška do týmu – ' . mb_substr($reporterName, 0, 60) . ' | SrmaLingua';
    $headerBanner = 'Někdo se chce přidat k týmu 🙌';
    $replyTo = $teamEmail;
    $bodyContent = '
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px;">
        <tr><td style="padding:4px 0;font-size:13px;color:#64748b;width:130px;"><strong>Jméno:</strong></td><td style="padding:4px 0;font-size:14px;font-weight:700;">' . $esc(mb_substr($reporterName, 0, 80)) . '</td></tr>
        <tr><td style="padding:4px 0;font-size:13px;color:#64748b;"><strong>E-mail:</strong></td><td style="padding:4px 0;font-size:14px;font-weight:700;">' . $esc($teamEmail) . ($me ? ' – účet ' . $esc($me['username'] ?? '') : ' – nepřihlášený') . '</td></tr>
        <tr><td style="padding:4px 0;font-size:13px;color:#64748b;"><strong>Chce pomoct s:</strong></td><td style="padding:4px 0;font-size:14px;font-weight:700;">' . $esc(mb_substr($category, 0, 200) ?: '–') . '</td></tr>
      </table>
      <div style="margin-top:14px;padding:14px;background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;font-size:14px;">' . nl2br($esc($description ?: '–')) . '</div>
      <p style="margin:14px 0 0 0;font-size:13px;color:#64748b;">Na tento e-mail stačí odpovědět – odpověď půjde přímo uchazeči.</p>
    ';
    $wrappedHtml = buildBrandedEmailHtml($subject, $headerBanner, '#10b981', $bodyContent);
} elseif ($type === 'support_approved') {
    $esc = fn($v) => htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');
    $subject = 'Děkujeme za Vaši podporu! ❤️ Jste v Síni slávy | SrmaLingua';
    $headerBanner = 'Herzlichen Dank! Moc děkujeme za podporu 🙌';
    $bodyContent = '
      <p style="margin:0 0 14px 0;">Dobrý den,</p>
      <p style="margin:0 0 14px 0;">z celého srdce děkujeme za Váš příspěvek na <strong>SrmaLingua</strong>. Díky lidem jako Vy může aplikace zůstat zdarma, bez reklam a bez placených úrovní.</p>
      <p style="margin:0 0 14px 0;">Vaše jméno <strong>' . $esc($supRow['display_name']) . '</strong> je nyní zveřejněné v <strong>Síni slávy</strong> na <a href="https://www.srma.cz" style="color:#10b981;">www.srma.cz</a>.</p>
      <p style="margin:18px 0 0 0;">Viel Erfolg beim Deutschlernen!<br /><strong>Marek Šrajer, autor SrmaLingua</strong></p>
    ';
    $wrappedHtml = buildBrandedEmailHtml($subject, $headerBanner, '#10b981', $bodyContent);
} elseif ($type === 'reset_password') {
    $pr = $_SESSION['pwreset'];
    if (!empty($pr['code']) && (int)$pr['expires'] > time() && (int)$pr['attempts'] < 5) {
        $resetCode = (string)$pr['code'];
    } else {
        $resetCode = str_pad((string)random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        $_SESSION['pwreset']['code'] = $resetCode;
        $_SESSION['pwreset']['code_hash'] = password_hash($resetCode, PASSWORD_DEFAULT);
        $_SESSION['pwreset']['attempts'] = 0;
    }
    $_SESSION['pwreset']['expires'] = time() + 600;
    $_SESSION['pwreset']['sent_at'] = time();

    $fromAddress = 'noreply@srma.cz';
    $fromName = 'SrmaLingua';
    $subject = 'Kód pro obnovení hesla | SrmaLingua';
    $headerBanner = 'Obnovení hesla 🔑';
    $bodyContent = '
      <p style="margin:0 0 14px 0;">Dobrý den,</p>
      <p style="margin:0 0 14px 0;">někdo (nejspíš Vy) požádal o obnovení hesla k Vašemu účtu v aplikaci <strong>SrmaLingua</strong>. Pro nastavení nového hesla zadejte v aplikaci tento 6místný kód:</p>
      <div style="margin:22px 0;text-align:center;">
        <span style="display:inline-block;padding:14px 26px;background:#eff6ff;border:2px solid #0ea5e9;border-radius:16px;font-size:36px;font-weight:900;letter-spacing:10px;color:#075985;font-family:Arial,Helvetica,sans-serif;">' . $resetCode . '</span>
      </div>
      <p style="margin:0 0 14px 0;">Kód platí <strong>10 minut</strong>. Pokud jste o obnovení hesla nežádali, tento e-mail prosím ignorujte – Vaše heslo zůstává beze změny.</p>
      <p style="margin:18px 0 0 0;"><strong>Tým SrmaLingua</strong></p>
    ';
    $wrappedHtml = buildBrandedEmailHtml($subject, $headerBanner, '#0ea5e9', $bodyContent);
} elseif ($type === 'verify_email' && !empty($_SESSION['pending_reg']['exists'])) {
    // Registrace na e-mail, který už má účet: kód neposíláme, majitel dostane upozornění.
    // Navenek (v aplikaci) to vypadá stejně jako běžná registrace – nejde tak zjistit, kdo je registrovaný.
    $_SESSION['pending_reg']['code'] = '';
    $_SESSION['pending_reg']['code_hash'] = password_hash(bin2hex(random_bytes(8)), PASSWORD_DEFAULT);
    $_SESSION['pending_reg']['expires'] = time() + 600;
    $_SESSION['pending_reg']['sent_at'] = time();
    $fromAddress = 'noreply@srma.cz';
    $fromName = 'SrmaLingua Registrace';
    $subject = 'Účet s tímto e-mailem už existuje | SrmaLingua';
    $headerBanner = 'Tento e-mail už u nás má účet ✉️';
    $bodyContent = '
      <p style="margin:0 0 14px 0;">Dobrý den,</p>
      <p style="margin:0 0 14px 0;">někdo (nejspíš Vy) se právě pokusil v aplikaci <strong>SrmaLingua</strong> založit nový účet s touto e-mailovou adresou. Účet s ní ale už existuje.</p>
      <p style="margin:0 0 14px 0;">Přihlaste se prosím na <a href="https://www.srma.cz" style="color:#10b981;">www.srma.cz</a>. Pokud si nepamatujete heslo, použijte odkaz <strong>Zapomněli jste heslo?</strong></p>
      <p style="margin:0 0 14px 0;">Pokud jste o registraci nežádali, tento e-mail prosím ignorujte.</p>
      <p style="margin:18px 0 0 0;"><strong>Tým SrmaLingua</strong></p>
    ';
    $wrappedHtml = buildBrandedEmailHtml($subject, $headerBanner, '#10b981', $bodyContent);
} elseif ($type === 'change_email') {
    $ec = $_SESSION['email_change'];
    $fromAddress = 'noreply@srma.cz';
    $fromName = 'SrmaLingua';
    $_SESSION['email_change']['expires'] = time() + 600;
    $_SESSION['email_change']['sent_at'] = time();
    if (!empty($ec['exists'])) {
        // adresa už patří jinému účtu – kód nepošleme, jen upozornění jejímu majiteli
        $_SESSION['email_change']['code_hash'] = password_hash(bin2hex(random_bytes(8)), PASSWORD_DEFAULT);
        $subject = 'Pokus o použití Vašeho e-mailu | SrmaLingua';
        $headerBanner = 'Tento e-mail už u nás má účet ✉️';
        $bodyContent = '
          <p style="margin:0 0 14px 0;">Dobrý den,</p>
          <p style="margin:0 0 14px 0;">někdo se pokusil nastavit tuto adresu u jiného účtu v aplikaci <strong>SrmaLingua</strong>. Adresa ale už patří Vašemu účtu, proto se nic nezměnilo.</p>
          <p style="margin:0 0 14px 0;">Pokud jste to nebyli Vy, nemusíte nic dělat.</p>
          <p style="margin:18px 0 0 0;"><strong>Tým SrmaLingua</strong></p>
        ';
    } else {
        if (!empty($ec['code']) && (int)$ec['attempts'] < 5) {
            $changeCode = (string)$ec['code'];
        } else {
            $changeCode = str_pad((string)random_int(0, 999999), 6, '0', STR_PAD_LEFT);
            $_SESSION['email_change']['code'] = $changeCode;
            $_SESSION['email_change']['code_hash'] = password_hash($changeCode, PASSWORD_DEFAULT);
            $_SESSION['email_change']['attempts'] = 0;
        }
        $subject = 'Kód pro změnu e-mailu | SrmaLingua';
        $headerBanner = 'Změna e-mailové adresy ✉️';
        $bodyContent = '
          <p style="margin:0 0 14px 0;">Dobrý den,</p>
          <p style="margin:0 0 14px 0;">pro potvrzení této adresy u účtu v aplikaci <strong>SrmaLingua</strong> zadejte tento 6místný kód:</p>
          <div style="margin:22px 0;text-align:center;">
            <span style="display:inline-block;padding:14px 26px;background:#ecfdf5;border:2px solid #10b981;border-radius:16px;font-size:36px;font-weight:900;letter-spacing:10px;color:#065f46;font-family:Arial,Helvetica,sans-serif;">' . $changeCode . '</span>
          </div>
          <p style="margin:0 0 14px 0;">Kód platí <strong>10 minut</strong>. Pokud jste o změnu nežádali, tento e-mail prosím ignorujte.</p>
          <p style="margin:18px 0 0 0;"><strong>Tým SrmaLingua</strong></p>
        ';
    }
    $wrappedHtml = buildBrandedEmailHtml($subject, $headerBanner, '#10b981', $bodyContent);
} elseif ($type === 'verify_email') {
    // Při opětovném odeslání posíláme STEJNÝ kód (pokud ještě platí), aby pozdě doručený
    // první e-mail nebyl neplatný. Kód je jen v session na serveru, prohlížeč ho nevidí.
    $pr = $_SESSION['pending_reg'];
    if (!empty($pr['code']) && (int)$pr['expires'] > time() && (int)$pr['attempts'] < 5) {
        $verificationCode = (string)$pr['code'];
    } else {
        $verificationCode = str_pad((string)random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        $_SESSION['pending_reg']['code'] = $verificationCode;
        $_SESSION['pending_reg']['code_hash'] = password_hash($verificationCode, PASSWORD_DEFAULT);
        $_SESSION['pending_reg']['attempts'] = 0;
    }
    $_SESSION['pending_reg']['expires'] = time() + 600;
    $_SESSION['pending_reg']['sent_at'] = time();

    $fromAddress = 'noreply@srma.cz';
    $fromName = 'SrmaLingua Registrace';
    $subject = 'Ověřovací kód pro dokončení registrace | SrmaLingua';
    $headerBanner = 'Ověření e-mailové adresy ✉️';
    $bodyContent = '
      <p style="margin:0 0 14px 0;">Dobrý den,</p>
      <p style="margin:0 0 14px 0;">děkujeme za registraci v aplikaci <strong>SrmaLingua</strong>. Pro dokončení registrace zadejte v aplikaci tento 6místný ověřovací kód:</p>
      <div style="margin:22px 0;text-align:center;">
        <span style="display:inline-block;padding:14px 26px;background:#ecfdf5;border:2px solid #10b981;border-radius:16px;font-size:36px;font-weight:900;letter-spacing:10px;color:#065f46;font-family:Arial,Helvetica,sans-serif;">' . $verificationCode . '</span>
      </div>
      <p style="margin:0 0 14px 0;">Kód platí <strong>10 minut</strong>. Pokud jste se v SrmaLingua neregistrovali, tento e-mail prosím ignorujte.</p>
      <p style="margin:18px 0 0 0;"><strong>Tým SrmaLingua</strong></p>
    ';
    $wrappedHtml = buildBrandedEmailHtml($subject, $headerBanner, '#10b981', $bodyContent);
} else {
    // Welcome / Registration Email or general notification from noreply@srma.cz
    if (empty($subject) || stripos($subject, 'Vítejte v SrmaLingua') !== false) {
        $subject = 'Vítejte v SrmaLingua! 🇩🇪';
        $headerBanner = 'Vítejte v SrmaLingua! 🇩🇪';
        $bodyContent = '
          <p style="margin:0 0 14px 0;">Dobrý den,</p>
          <p style="margin:0 0 14px 0;">vítejte v aplikaci <strong>SrmaLingua</strong>! Váš účet je připravený – čeká na Vás 2000 nejdůležitějších slovíček a trénink větné skladby bez zdlouhavého psaní na klávesnici. Držíme palce u první lekce!</p>
          <p style="margin:18px 0 0 0;"><strong>Tým SrmaLingua</strong></p>
        ';
    } else {
        $headerBanner = $subject;
        // text vždy escapovaný – žádné HTML od klienta
        $bodyContent = $description !== ''
            ? '<p>' . nl2br(htmlspecialchars($description, ENT_QUOTES, 'UTF-8')) . '</p>'
            : '<p>Dobrý den,<br />přinášíme Vám nové informace z aplikace SrmaLingua.<br /><br /><strong>Tým SrmaLingua</strong></p>';
    }

    $wrappedHtml = buildBrandedEmailHtml($subject, $headerBanner, '#0ea5e9', $bodyContent);
}

// 1. Send primary email to the user
$primarySent = $toEmail === '' ? null : sendHtmlEmail(
    $toEmail,
    $subject,
    $wrappedHtml,
    $fromAddress,
    $fromName,
    $replyTo,
    ($type === 'bug_submitted' && !empty($bugFromGuest)) ? [] : $inlineImages
);

// Když se ověřovací e-mail nepodaří odeslat, ať jde hned zkusit znovu
if ($type === 'verify_email' && !$primarySent) {
    $_SESSION['pending_reg']['sent_at'] = 0;
}
if ($type === 'reset_password' && !$primarySent) {
    $_SESSION['pwreset']['sent_at'] = 0;
}
if ($type === 'change_email' && !$primarySent) {
    $_SESSION['email_change']['sent_at'] = 0;
}

// 2. d) Admin Bug Report Notification (sent to danke@srma.cz)
$adminCopySent = null;
if ($type === 'bug_submitted') {
    $adminSubject = 'Nové hlášení chyby (' . ($category ?: 'Obecné') . ') – ' . ($reporterName ?: $toEmail) . ' | SrmaLingua';
    $safeDesc = nl2br(htmlspecialchars($description ?: strip_tags($htmlBody), ENT_QUOTES, 'UTF-8'));
    $safeCat = htmlspecialchars($category ?: 'Neuvedeno', ENT_QUOTES, 'UTF-8');
    $safeReporter = htmlspecialchars($reporterName . ($toEmail !== '' ? " ({$toEmail})" : ' (bez e-mailu)'), ENT_QUOTES, 'UTF-8');

    $adminScreenshotBlock = '';
    if ($screenshotAttachment) {
        $adminScreenshotBlock = '
        <div style="margin-top:16px;padding:14px;background:#fff1f2;border:1px solid #fecdd3;border-radius:12px;">
          <p style="margin:0 0 8px 0;font-size:12px;font-weight:800;color:#be123c;">Přiložený snímek obrazovky:</p>
          <img src="cid:' . $screenshotAttachment['cid'] . '" alt="Screenshot chyby" style="max-width:100%;height:auto;border-radius:8px;border:1px solid #fda4af;display:block;" />
        </div>';
    }

    $adminBodyHtml = '
      <p style="margin:0 0 12px 0;">Do systému podpory <strong>SrmaLingua</strong> bylo odesláno nové hlášení chyby:</p>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="width:100%;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin-bottom:14px;">
        <tr>
          <td style="padding:4px 0;font-size:13px;color:#64748b;width:130px;"><strong>E-mail nálezce:</strong></td>
          <td style="padding:4px 0;font-size:14px;color:#0f172a;font-weight:700;">' . $safeReporter . '</td>
        </tr>
        <tr>
          <td style="padding:4px 0;font-size:13px;color:#64748b;"><strong>Kategorie:</strong></td>
          <td style="padding:4px 0;font-size:14px;color:#0f172a;font-weight:700;">' . $safeCat . '</td>
        </tr>
      </table>
      <div style="padding:14px;background:#ffffff;border:1px solid #cbd5e1;border-radius:12px;">
        <div style="font-size:12px;font-weight:800;text-transform:uppercase;color:#475569;margin-bottom:6px;">Popis chyby:</div>
        <div style="font-size:14px;color:#1e293b;">' . $safeDesc . '</div>
      </div>
      ' . $adminScreenshotBlock . '
    ';

    $adminHtml = buildBrandedEmailHtml(
        $adminSubject,
        'Interní hlášení chyby z aplikace SrmaLingua 🛠️',
        '#e11d48',
        $adminBodyHtml
    );

    // Reply-To is set to the reporter's email so Admin can reply directly
    $adminCopySent = sendHtmlEmail(
        'danke@srma.cz',
        $adminSubject,
        $adminHtml,
        'danke@srma.cz',
        'SrmaLingua Bug Tracker',
        $toEmail,
        $inlineImages
    );
}

echo json_encode([
    'ok' => $primarySent ?? (bool)$adminCopySent,
    'type' => $type,
    'from' => "{$fromName} <{$fromAddress}>",
    'to' => $toEmail,
    'subject' => $subject,
    'adminCopySent' => $adminCopySent,
    'timestamp' => date('c')
], JSON_UNESCAPED_UNICODE);
