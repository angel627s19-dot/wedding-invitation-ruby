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
    echo json_encode(['ok' => false, 'error' => 'Invalid JSON request payload.']);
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
    echo json_encode(['ok' => false, 'error' => 'Number of guests must be between 1 and 10.']);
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
$responseToken = bin2hex(random_bytes(16));

try {
    $pdo = getDbConnection();

    // Prevent accidental duplicate submissions by normalized guest name
    $checkStmt = $pdo->prepare('SELECT guest_id FROM wedding_rsvps WHERE normalized_name = :norm LIMIT 1');
    $checkStmt->execute([':norm' => $normalizedName]);
    if ($checkStmt->fetch()) {
        http_response_code(409);
        echo json_encode([
            'ok' => false,
            'error' => 'An RSVP under this name has already been recorded. Please use your unique edit link or "Edit My Response".',
        ]);
        exit;
    }

    $stmt = $pdo->prepare(
        'INSERT INTO wedding_rsvps (
            response_token, full_name, normalized_name, attendance_status,
            partner_name, guest_count, meal_preference, dietary_requirements,
            drink_preference, song_request, personal_message, selected_events, ip_address
        ) VALUES (
            :token, :full_name, :norm_name, :attendance,
            :partner_name, :guest_count, :meal, :dietary,
            :drink, :song, :message, :events, :ip
        )'
    );

    $stmt->execute([
        ':token' => $responseToken,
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
        ':ip' => $_SERVER['REMOTE_ADDR'] ?? null,
    ]);

    http_response_code(201);
    echo json_encode([
        'ok' => true,
        'guestId' => (int)$pdo->lastInsertId(),
        'responseToken' => $responseToken,
        'submittedAt' => gmdate('c'),
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'Unable to save your RSVP right now. Please try again shortly.',
    ]);
}
