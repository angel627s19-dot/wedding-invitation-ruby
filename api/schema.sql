CREATE DATABASE IF NOT EXISTS luxury_wedding CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE luxury_wedding;

CREATE TABLE IF NOT EXISTS rsvp_responses (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  guest_name VARCHAR(160) NOT NULL,
  phone_number VARCHAR(40) NOT NULL,
  guest_count TINYINT UNSIGNED NOT NULL DEFAULT 1,
  attendance ENUM('accept', 'decline') NOT NULL,
  dietary_preferences VARCHAR(160) DEFAULT 'No Restrictions',
  message TEXT NULL,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ip_address VARCHAR(45) NULL,
  INDEX idx_attendance (attendance),
  INDEX idx_submitted_at (submitted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
