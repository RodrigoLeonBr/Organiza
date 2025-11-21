-- Migration: Add sessions table for session management and remember-me functionality
CREATE TABLE IF NOT EXISTS sessions (
    id CHAR(36) PRIMARY KEY,
    user_id CHAR(36) NOT NULL,
    refresh_token VARCHAR(255) NOT NULL,
    expires_at DATETIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    revoked BOOLEAN DEFAULT FALSE,
    remember_me BOOLEAN DEFAULT FALSE,
    INDEX idx_user_id (user_id)
);

-- Optional: add remember_me column to users if you want a flag (not required for current design)
-- ALTER TABLE users ADD COLUMN remember_me BOOLEAN DEFAULT FALSE;
