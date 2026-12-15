<?php
declare(strict_types=1);

require_once __DIR__ . '/../config/database.php';

sendJsonHeaders();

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
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON payload.']);
    exit;
}

$responseToken = trim((string)($data['responseToken'] ?? ''));
if (!preg_match('/^[a-f0-9]{32}$/i', $responseToken)) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'error' => 'Invalid or missing response token.']);
    exit;
}

$fullName = trim((string)($data['fullName'] ?? ''));
$attendance = trim((string)($data['attendance'] ?? ''));
$partnerName = trim((string)($data['partnerName'] ?? ''));
$guestCount = (int)($data['guestCount'] ?? 1);
$mealPreference = trim((string)($data['mealPreference'] ?? ''));
$dietary = trim((string)($data['dietaryRequirements'] ?? ''));
$drinkPreference = trim((string)($data['drinkPreference'] ?? ''));
$songRequest = trim((string)($data['songRequest'] ?? ''));
$personalMessage = trim((string)($data['personalMessage'] ?? ''));
$selectedEvents = $data['selectedEvents'] ?? [];

if (mb_strlen($fullName) < 2 || mb_strlen($fullName) > 160) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please enter your full name.']);
    exit;
}

if (!in_array($attendance, ['yes', 'no', 'maybe'], true)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please choose an attendance option.']);
    exit;
}

if ($attendance === 'no') {
    $guestCount = 0;
    $partnerName = '';
    $mealPreference = '';
    $dietary = '';
    $drinkPreference = '';
    $songRequest = '';
    $selectedEvents = [];
} elseif ($guestCount < 1 || $guestCount > 10) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Guest count must be between 1 and 10.']);
    exit;
}

if (!is_array($selectedEvents)) {
    $selectedEvents = [];
}
$selectedEvents = array_values(array_filter(array_map(
    static fn($v) => mb_substr(trim((string)$v), 0, 60),
    $selectedEvents
)));

$normalizedName = mb_strtolower(preg_replace('/\s+/', ' ', $fullName) ?? $fullName);

try {
    $pdo = getDbConnection();

    $findStmt = $pdo->prepare('SELECT guest_id, submitted_at FROM wedding_rsvps WHERE response_token = :token LIMIT 1');
    $findStmt->execute([':token' => $responseToken]);
    $existing = $findStmt->fetch();

    if (!$existing) {
        http_response_code(404);
        echo json_encode(['ok' => false, 'error' => 'No matching RSVP found for this response token.']);
        exit;
    }

    $stmt = $pdo->prepare(
        'UPDATE wedding_rsvps
         SET full_name = :full_name,
             normalized_name = :norm_name,
             attendance_status = :attendance,
             partner_name = :partner_name,
             guest_count = :guest_count,
             meal_preference = :meal,
             dietary_requirements = :dietary,
             drink_preference = :drink,
             song_request = :song,
             personal_message = :message,
             selected_events = :events
         WHERE response_token = :token'
    );

    $stmt->execute([
        ':full_name' => mb_substr($fullName, 0, 160),
        ':norm_name' => mb_substr($normalizedName, 0, 160),
        ':attendance' => $attendance,
        ':partner_name' => mb_substr($partnerName, 0, 160),
        ':guest_count' => $guestCount,
        ':meal' => mb_substr($mealPreference, 0, 160),
        ':dietary' => mb_substr($dietary, 0, 500),
        ':drink' => mb_substr($drinkPreference, 0, 160),
        ':song' => mb_substr($songRequest, 0, 200),
        ':message' => mb_substr($personalMessage, 0, 2000),
        ':events' => json_encode($selectedEvents, JSON_UNESCAPED_UNICODE),
        ':token' => $responseToken,
    ]);

    http_response_code(200);
    echo json_encode([
        'ok' => true,
        'guestId' => (int)$existing['guest_id'],
        'responseToken' => $responseToken,
        'submittedAt' => $existing['submitted_at'],
        'updatedAt' => gmdate('c'),
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Unable to update your RSVP right now.',
    ]);
}
