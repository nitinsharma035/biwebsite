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

// Sanitize inputs
$name        = htmlspecialchars(strip_tags(trim($data['name'] ?? '')));
$company     = htmlspecialchars(strip_tags(trim($data['company'] ?? '')));
$phone       = htmlspecialchars(strip_tags(trim($data['phone'] ?? '')));
$email       = filter_var(trim($data['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$industry    = htmlspecialchars(strip_tags(trim($data['industry'] ?? '')));
$websiteUrl  = filter_var(trim($data['websiteUrl'] ?? ''), FILTER_SANITIZE_URL);
$storeUrl    = htmlspecialchars(strip_tags(trim($data['storeUrl'] ?? '')));
$requirement = htmlspecialchars(strip_tags(trim($data['requirement'] ?? '')));
$packageType = htmlspecialchars(strip_tags(trim($data['packageType'] ?? '')));
$serviceSlug = htmlspecialchars(strip_tags(trim($data['serviceSlug'] ?? 'service-inquiry')));

$companyDisplay = !empty($company) ? $company : "N/A";

// Dynamic Row: Store URL / Website URL / Industry
if (!empty($storeUrl)) {
    $dynamicRow = "
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Store URL / Category</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a;'>{$storeUrl}</td>
      </tr>";
} elseif (!empty($websiteUrl)) {
    $safeUrl = htmlspecialchars($websiteUrl, ENT_QUOTES, 'UTF-8');
    $dynamicRow = "
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Website URL</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0;'><a href='{$safeUrl}' target='_blank' style='color: #2563EB; text-decoration: none;'>{$safeUrl}</a></td>
      </tr>";
} else {
    $industryDisplay = !empty($industry) ? $industry : "N/A";
    $dynamicRow = "
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Industry / Location</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a;'>{$industryDisplay}</td>
      </tr>";
}

// Validate required fields
if (empty($name) || empty($phone) || empty($email) || empty($requirement) || empty($packageType)) {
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
$subject = "BI Website Service Request - " . $name . " (" . $packageType . ")";

// HTML Email Template
$message = "
<!DOCTYPE html>
<html>
<head>
  <meta charset='UTF-8'>
  <title>BI Website Service Request</title>
</head>
<body style='font-family: Arial, sans-serif; background-color: #f4f7ff; padding: 20px; margin: 0;'>
  <div style='max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; padding: 24px; border: 1px solid #e2e8f0;'>
    <h2 style='color: #2563EB; margin-top: 0; margin-bottom: 8px;'>BI Website Service Request</h2>
    <p style='color: #64748b; font-size: 14px; margin-top: 0;'>
      Submitted from service page: <strong style='color: #0f172a;'>{$serviceSlug}</strong>
    </p>
    <table style='width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;'>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; width: 35%; color: #334155;'>Full Name</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a;'>{$name}</td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Company / Brand</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a;'>{$companyDisplay}</td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Phone Number</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0;'><a href='tel:{$phone}' style='color: #2563EB; text-decoration: none;'>{$phone}</a></td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Email Address</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0;'><a href='mailto:{$email}' style='color: #2563EB; text-decoration: none;'>{$email}</a></td>
      </tr>
      {$dynamicRow}
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Requirement</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a;'>{$requirement}</td>
      </tr>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>Selected Package</td>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #5B4FE9; font-weight: bold;'>{$packageType}</td>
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
if (mail($to, $subject, $message, $headers)) {
    http_response_code(200);
    echo json_encode([
        "status" => "success",
        "message" => "Quote request submitted successfully."
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Server could not send email. Please try again later."
    ]);
}
?>