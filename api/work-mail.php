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

// Core Required Fields
$pageTitle = htmlspecialchars(strip_tags(trim($data['pageTitle'] ?? 'Industry Page Inquiry')));
$name      = htmlspecialchars(strip_tags(trim($data['name'] ?? '')));
$email     = filter_var(trim($data['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$phone     = htmlspecialchars(strip_tags(trim($data['phone'] ?? '')));

if (empty($name) || empty($email) || empty($phone)) {
    http_response_code(400);
    echo json_encode([
        "status" => "error",
        "message" => "Please fill Name, Email, and Phone Number."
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

// Optional / Dynamic Fields (Har industry page ke alag-alag fields)
$extraFields = [
    'projectType'   => 'Project Type',
    'projectLocation' => 'Project Location',
    'projectDetails'=> 'Project Details',
    'brandName'     => 'Brand / Store / Institute Name',
    'websiteLink'   => 'Website / Instagram Link',
    'category'      => 'Category / Niche / Specialty',
    'city'          => 'City / Target Region',
];

$dynamicRowsHtml = "";
foreach ($extraFields as $key => $label) {
    if (!empty($data[$key])) {
        $val = htmlspecialchars(strip_tags(trim($data[$key])));
        $dynamicRowsHtml .= "
        <tr>
          <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; color: #334155;'>{$label}</td>
          <td style='padding: 10px 12px; border: 1px solid #e2e8f0; color: #0f172a;'>{$val}</td>
        </tr>";
    }
}

// Email Configuration (To, CC, BCC)
$to      = "marketing@beingingenious.in";
$cc      = "tanvi@beingingenious.in";
$bcc     = "nitins.beingingenious@gmail.com";
$subject = "New Industry Lead ({$pageTitle}) - " . $name;

// HTML Email Template
$message = "
<!DOCTYPE html>
<html>
<head>
  <meta charset='UTF-8'>
  <title>{$subject}</title>
</head>
<body style='font-family: Arial, sans-serif; background-color: #f4f7ff; padding: 20px; margin: 0;'>
  <div style='max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; padding: 24px; border: 1px solid #e2e8f0;'>
    <h2 style='color: #0A95DC; margin-top: 0; margin-bottom: 8px;'>New Industry Campaign Inquiry</h2>
    <p style='color: #64748b; font-size: 14px; margin-top: 0;'>
      Submitted from page: <strong style='color: #003142;'>{$pageTitle}</strong>
    </p>

    <table style='width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;'>
      <tr>
        <td style='padding: 10px 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: bold; width: 38%; color: #334155;'>Full Name</td>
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
      {$dynamicRowsHtml}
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
        "message" => "Inquiry submitted successfully."
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        "status" => "error",
        "message" => "Server could not send email. Please try again later."
    ]);
}
?>