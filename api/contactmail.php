<?php
// CORS Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

// Handle Preflight Request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Allow only POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        "status" => "error",
        "message" => "Method not allowed"
    ]);
    exit();
}

// Read JSON input from React
$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Invalid request payload."
    ]);
    exit();
}

// Sanitize Inputs
$name    = htmlspecialchars(strip_tags(trim($data['name'] ?? '')));
$company = htmlspecialchars(strip_tags(trim($data['company'] ?? '')));
$email   = filter_var(trim($data['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$service = htmlspecialchars(strip_tags(trim($data['service'] ?? '')));
$messageText = nl2br(htmlspecialchars(strip_tags(trim($data['message'] ?? ''))));

$companyDisplay = !empty($company) ? $company : "N/A";

// Validate Required Fields
if (empty($name) || empty($email) || empty($service) || empty($messageText)) {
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

// Email Configuration (To, CC, BCC)
$to      = "marketing@beingingenious.in";
$cc      = "tanvi@beingingenious.in";
$bcc     = "nitins.beingingenious@gmail.com";
$subject = "New Contact Us Inquiry - " . $name . " (" . $service . ")";

// HTML Email Template
$emailBody = "
<!DOCTYPE html>
<html>
<head>
  <meta charset='UTF-8'>
  <title>{$subject}</title>
</head>
<body style='font-family: Arial, sans-serif; background-color: #f4f7ff; padding: 20px; margin: 0;'>
  <div style='max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; padding: 24px; border: 1px solid #e2e8f0;'>
    <h2 style='color: #0A95DC; margin-top: 0; margin-bottom: 8px;'>New Contact Page Inquiry</h2>
    <p style='color: #64748b; font-size: 14px; margin-top: 0;'>
      Submitted from the <strong style='color: #003142;'>Contact Us</strong> page.
    </p>

    <table style='width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;'>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; width: 35%; color: #334155;'>Full Name</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a;'>{$name}</td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Company</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a;'>{$companyDisplay}</td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Email Address</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0;'><a href='mailto:{$email}' style='color: #0A95DC; text-decoration: none;'>{$email}</a></td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Selected Service</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #830FBC; font-weight: bold;'>{$service}</td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155; vertical-align: top;'>Message</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a; line-height: 1.5;'>{$messageText}</td>
      </tr>
    </table>
  </div>
</body>
</html>
";

// Headers
$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-type: text/html; charset=UTF-8\r\n";
$headers .= "From: Being Ingenious <noreply@beingingenious.in>\r\n";
$headers .= "Reply-To: {$email}\r\n";

if (!empty($cc)) {
    $headers .= "Cc: {$cc}\r\n";
}

if (!empty($bcc)) {
    $headers .= "Bcc: {$bcc}\r\n";
}

// Send Mail
if (mail($to, $subject, $emailBody, $headers)) {
    http_response_code(200);
    echo json_encode([
        "status" => "success",
        "message" => "Message sent successfully."
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Server could not send email. Please try again later."
    ]);
}
?>