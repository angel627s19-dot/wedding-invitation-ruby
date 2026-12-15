<?php
/**
 * Luxury Wedding RSVP API Endpoint (PHP + MySQL PDO)
 * Configure database credentials via environment variables or edit defaults below.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload']);
    exit;
}

$guestName = trim((string)($data['guestName'] ?? ''));
$phoneNumber = trim((string)($data['phoneNumber'] ?? ''));
$guestCount = (int)($data['guestCount'] ?? 1);
$attendance = trim((string)($data['attendance'] ?? ''));
$dietary = trim((string)($data['dietaryPreferences'] ?? 'No Restrictions'));
$message = trim((string)($data['message'] ?? ''));

if (mb_strlen($guestName) < 2 || mb_strlen($guestName) > 160) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid guest name.']);
    exit;
}

if (mb_strlen($phoneNumber) < 6 || mb_strlen($phoneNumber) > 40) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please enter a valid phone number.']);
    exit;
}

if (!in_array($attendance, ['accept', 'decline'], true)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please select your attendance response.']);
    exit;
}

if ($attendance === 'decline') {
    $guestCount = 0;
} elseif ($guestCount < 1 || $guestCount > 10) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Guest count must be between 1 and 10.']);
    exit;
}

$dbHost = getenv('DB_HOST') ?: '127.0.0.1';
$dbName = getenv('DB_NAME') ?: 'luxury_wedding';
$dbUser = getenv('DB_USER') ?: 'root';
$dbPass = getenv('DB_PASS') ?: '';

try {
    $dsn = "mysql:host={$dbHost};dbname={$dbName};charset=utf8mb4";
    $pdo = new PDO($dsn, $dbUser, $dbPass, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);

    $stmt = $pdo->prepare(
        'INSERT INTO rsvp_responses (guest_name, phone_number, guest_count, attendance, dietary_preferences, message, ip_address)
         VALUES (:guest_name, :phone_number, :guest_count, :attendance, :dietary, :message, :ip_address)'
    );

    $stmt->execute([
        ':guest_name' => $guestName,
        ':phone_number' => $phoneNumber,
        ':guest_count' => $guestCount,
        ':attendance' => $attendance,
        ':dietary' => mb_substr($dietary, 0, 160),
        ':message' => mb_substr($message, 0, 2000),
        ':ip_address' => $_SERVER['REMOTE_ADDR'] ?? null,
    ]);

    http_response_code(201);
    echo json_encode([
        'ok' => true,
        'id' => (int)$pdo->lastInsertId(),
        'message' => 'Your response has been graciously recorded.',
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Unable to store your RSVP at this moment. Please try again shortly.',
    ]);
}
