<?php
// CORS Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        "status" => "error",
        "message" => "Method not allowed"
    ]);
    exit();
}

// Sanitize POST fields
$role      = htmlspecialchars(strip_tags(trim($_POST['role'] ?? 'Job Application')));
$dept      = htmlspecialchars(strip_tags(trim($_POST['dept'] ?? '')));
$location  = htmlspecialchars(strip_tags(trim($_POST['location'] ?? '')));
$name      = htmlspecialchars(strip_tags(trim($_POST['name'] ?? '')));
$email     = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone     = htmlspecialchars(strip_tags(trim($_POST['phone'] ?? '')));
$portfolio = filter_var(trim($_POST['portfolio'] ?? ''), FILTER_SANITIZE_URL);
$coverNote = nl2br(htmlspecialchars(strip_tags(trim($_POST['coverNote'] ?? ''))));

if (empty($name) || empty($email) || empty($phone) || empty($portfolio)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Please fill all required fields."
    ]);
    exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Please enter a valid email address."
    ]);
    exit();
}

// Validate Resume Attachment
if (!isset($_FILES['resume']) || $_FILES['resume']['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Resume / CV file is required."
    ]);
    exit();
}

$fileTmpPath = $_FILES['resume']['tmp_name'];
$fileName    = basename($_FILES['resume']['name']);
$fileSize    = $_FILES['resume']['size'];
$fileExt     = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

$allowedExts = ['pdf', 'doc', 'docx'];
if (!in_array($fileExt, $allowedExts)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Only PDF, DOC, and DOCX files are allowed."
    ]);
    exit();
}

if ($fileSize > 10 * 1024 * 1024) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "File size cannot exceed 10MB."
    ]);
    exit();
}

// Email Configuration (To, CC, BCC)
$to      = "marketing@beingingenious.in";
$cc      = "tanvi@beingingenious.in";
$bcc     = "nitins.beingingenious@gmail.com";
$subject = "Job Application: {$role} - {$name}";

$safePortfolio = htmlspecialchars($portfolio, ENT_QUOTES, 'UTF-8');
$coverDisplay  = !empty($coverNote) ? $coverNote : "N/A";

// HTML Email Body
$htmlContent = "
<!DOCTYPE html>
<html>
<head>
  <meta charset='UTF-8'>
  <title>{$subject}</title>
</head>
<body style='font-family: Arial, sans-serif; background-color: #f4f7ff; padding: 20px; margin: 0;'>
  <div style='max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; padding: 24px; border: 1px solid #e2e8f0;'>
    <h2 style='color: #003142; margin-top: 0; margin-bottom: 6px;'>New Career Application</h2>
    <p style='color: #0A95DC; font-size: 14px; font-weight: bold; margin-top: 0;'>
      Role: {$role} ({$dept} — {$location})
    </p>

    <table style='width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;'>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; width: 35%; color: #334155;'>Candidate Name</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a;'>{$name}</td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Email Address</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0;'><a href='mailto:{$email}' style='color: #0A95DC; text-decoration: none;'>{$email}</a></td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Phone Number</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0;'><a href='tel:{$phone}' style='color: #0A95DC; text-decoration: none;'>{$phone}</a></td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Portfolio / LinkedIn</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0;'><a href='{$safePortfolio}' target='_blank' style='color: #830FBC; text-decoration: none;'>{$safePortfolio}</a></td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Attached Resume</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a;'>{$fileName}</td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155; vertical-align: top;'>Cover Note</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a; line-height: 1.5;'>{$coverDisplay}</td>
      </tr>
    </table>
  </div>
</body>
</html>
";

// Build Multipart MIME Email with Attachment
$boundary = md5(time());
$fileData = chunk_split(base64_encode(file_get_contents($fileTmpPath)));
$mimeType = mime_content_type($fileTmpPath) ?: 'application/octet-stream';

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "From: Being Ingenious Careers <noreply@beingingenious.in>\r\n";
$headers .= "Reply-To: {$email}\r\n";
if (!empty($cc)) {
    $headers .= "Cc: {$cc}\r\n";
}
if (!empty($bcc)) {
    $headers .= "Bcc: {$bcc}\r\n";
}
$headers .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";

$body  = "--{$boundary}\r\n";
$body .= "Content-Type: text/html; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
$body .= $htmlContent . "\r\n\r\n";

$body .= "--{$boundary}\r\n";
$body .= "Content-Type: {$mimeType}; name=\"{$fileName}\"\r\n";
$body .= "Content-Disposition: attachment; filename=\"{$fileName}\"\r\n";
$body .= "Content-Transfer-Encoding: base64\r\n\r\n";
$body .= $fileData . "\r\n";
$body .= "--{$boundary}--";

if (mail($to, $subject, $body, $headers)) {
    http_response_code(200);
    echo json_encode([
        "status" => "success",
        "message" => "Application submitted successfully."
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Server could not send application email. Please try again later."
    ]);
}
?>