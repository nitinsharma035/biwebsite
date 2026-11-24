<?php
// Prevent PHP warnings/notices from breaking JSON output
error_reporting(0);
ini_set('display_errors', 0);

// Set JSON & CORS headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Accept");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Allow only POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        "status" => "error",
        "message" => "Method not allowed. Please submit via POST."
    ]);
    exit;
}

// ============================================================================
// 1. CONFIGURATION (Yahan apne emails configure karein)
// ============================================================================
$toEmail   = "nitins.beingingenious@gmail.com"; // Main recipient (Jahan lead aayegi)
$ccEmail   = ""; // Optional: e.g. "team@beingingenious.in" (Multiple ke liye comma use karein)
$bccEmail  = ""; // Optional: e.g. "archive@beingingenious.in"

$brandName = "Being Ingenious";

// Server domain nikal kar safe "From" address banana (cPanel SPF/DMARC block se bachne ke liye)
$serverHost = isset($_SERVER['HTTP_HOST']) ? preg_replace('/^www\./', '', $_SERVER['HTTP_HOST']) : 'beingingenious.in';
if (strpos($serverHost, 'localhost') !== false || strpos($serverHost, '127.0.0.1') !== false) {
    $serverHost = "beingingenious.in";
}
$fromEmail = "no-reply@" . $serverHost;

// ============================================================================
// 2. READ & PARSE JSON PAYLOAD
// ============================================================================
$rawInput = file_get_contents("php://input");
$data = json_decode($rawInput, true);

if (!is_array($data)) {
    $data = $_POST;
}

function cleanInput($str) {
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], '', (string)$str));
}

$name    = isset($data['name']) ? cleanInput($data['name']) : '';
$company = isset($data['company']) ? cleanInput($data['company']) : '';
$email   = isset($data['email']) ? filter_var(cleanInput($data['email']), FILTER_SANITIZE_EMAIL) : '';
$service = isset($data['service']) ? cleanInput($data['service']) : '';
$message = isset($data['message']) ? trim((string)$data['message']) : '';

// ============================================================================
// 3. VALIDATION
// ============================================================================
if (empty($name) || empty($email) || empty($service) || empty($message)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Please fill in all required fields (Name, Email, Service, and Message)."
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Please enter a valid email address."
    ]);
    exit;
}

$displayCompany = !empty($company) ? $company : "Not Provided";
$emailSubject   = "[$brandName] New Inquiry: $service — from $name";

$safeName    = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$safeCompany = htmlspecialchars($displayCompany, ENT_QUOTES, 'UTF-8');
$safeEmail   = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$safeService = htmlspecialchars($service, ENT_QUOTES, 'UTF-8');
$safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));
$submittedAt = date("d M Y, h:i A");

// ============================================================================
// 4. HTML EMAIL TEMPLATE
// ============================================================================
$htmlBody = <<<HTML
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>{$emailSubject}</title>
</head>
<body style="margin:0; padding:24px; background-color:#f4f5f7; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color:#161515;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px; margin:0 auto; background-color:#ffffff; border-radius:16px; overflow:hidden; box-shadow:0 8px 24px rgba(0,0,0,0.08); border:1px solid #e2e4e7;">
    
    <!-- Top Header -->
    <tr>
      <td style="background-color:#0f172a; padding:24px 32px; border-bottom:3px solid #60a5fa;">
        <p style="margin:0; font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#60a5fa; font-weight:700;">
          Direct Channel Inquiry
        </p>
        <h2 style="margin:6px 0 0 0; font-size:22px; color:#ffffff; font-weight:700;">
          {$brandName} — Contact Form
        </h2>
      </td>
    </tr>

    <!-- Details Table -->
    <tr>
      <td style="padding:28px 32px;">
        <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          <tr>
            <td style="padding:10px 0; border-bottom:1px solid #e9eaec; width:140px; font-size:13px; color:#64748b; font-weight:600;">Name</td>
            <td style="padding:10px 0; border-bottom:1px solid #e9eaec; font-size:14px; color:#0f172a; font-weight:600;">{$safeName}</td>
          </tr>
          <tr>
            <td style="padding:10px 0; border-bottom:1px solid #e9eaec; font-size:13px; color:#64748b; font-weight:600;">Company</td>
            <td style="padding:10px 0; border-bottom:1px solid #e9eaec; font-size:14px; color:#0f172a;">{$safeCompany}</td>
          </tr>
          <tr>
            <td style="padding:10px 0; border-bottom:1px solid #e9eaec; font-size:13px; color:#64748b; font-weight:600;">Email</td>
            <td style="padding:10px 0; border-bottom:1px solid #e9eaec; font-size:14px;">
              <a href="mailto:{$safeEmail}" style="color:#2563eb; text-decoration:none; font-weight:600;">{$safeEmail}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:10px 0; border-bottom:1px solid #e9eaec; font-size:13px; color:#64748b; font-weight:600;">Selected Service</td>
            <td style="padding:10px 0; border-bottom:1px solid #e9eaec; font-size:14px; color:#2563eb; font-weight:700;">{$safeService}</td>
          </tr>
        </table>

        <!-- Message Block -->
        <div style="margin-top:22px;">
          <p style="margin:0 0 8px 0; font-size:12px; text-transform:uppercase; letter-spacing:1px; color:#64748b; font-weight:700;">
            Project Message:
          </p>
          <div style="background-color:#f8fafc; border:1px solid #e2e4e7; border-left:4px solid #60a5fa; border-radius:8px; padding:16px; font-size:14px; line-height:1.6; color:#0f172a;">
            {$safeMessage}
          </div>
        </div>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="background-color:#f9fafb; padding:16px 32px; border-top:1px solid #e9eaec; font-size:12px; color:#64748b; text-align:center;">
        Received on {$submittedAt} &bull; Hit <strong>Reply</strong> to respond directly to {$safeName}.
      </td>
    </tr>

  </table>
</body>
</html>
HTML;

// ============================================================================
// 5. HEADERS (WITH CC & BCC SUPPORT) & SEND MAIL
// ============================================================================
$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-type: text/html; charset=UTF-8\r\n";
$headers .= "From: {$brandName} <{$fromEmail}>\r\n";
$headers .= "Reply-To: {$safeName} <{$email}>\r\n";

// Add CC if provided
if (!empty($ccEmail)) {
    $headers .= "Cc: " . cleanInput($ccEmail) . "\r\n";
}

// Add BCC if provided
if (!empty($bccEmail)) {
    $headers .= "Bcc: " . cleanInput($bccEmail) . "\r\n";
}

$headers .= "X-Mailer: PHP/" . phpversion();

$isSent = @mail($toEmail, $emailSubject, $htmlBody, $headers);

if ($isSent) {
    http_response_code(200);
    echo json_encode([
        "status" => "success",
        "message" => "Your message has been sent successfully."
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Failed to transmit message. Server mail function could not send the email."
    ]);
}
exit;
?>