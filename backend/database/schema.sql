CREATE DATABASE IF NOT EXISTS ruby_hour_wedding
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ruby_hour_wedding;

CREATE TABLE IF NOT EXISTS wedding_rsvps (
  guest_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  response_token CHAR(32) NOT NULL UNIQUE,
  full_name VARCHAR(160) NOT NULL,
  normalized_name VARCHAR(160) NOT NULL,
  attendance_status ENUM('yes', 'no', 'maybe') NOT NULL,
  partner_name VARCHAR(160) DEFAULT '',
  guest_count TINYINT UNSIGNED NOT NULL DEFAULT 1,
  meal_preference VARCHAR(160) DEFAULT '',
  dietary_requirements VARCHAR(500) DEFAULT '',
  drink_preference VARCHAR(160) DEFAULT '',
  song_request VARCHAR(200) DEFAULT '',
  personal_message TEXT NULL,
  selected_events JSON NULL,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ip_address VARCHAR(45) NULL,
  UNIQUE KEY uq_normalized_name (normalized_name),
  INDEX idx_attendance (attendance_status),
  INDEX idx_submitted_at (submitted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
