<?php
require_once __DIR__ . '/../config/database.php';

try {
    $pdo = getDBConnection();
    
    // Check if columns already exist
    $stmt = $pdo->query("SHOW COLUMNS FROM users LIKE 'password_reset_token'");
    $tokenExists = $stmt->rowCount() > 0;
    
    if (!$tokenExists) {
        echo "Adding password_reset_token and password_reset_expires columns...\n";
        $pdo->exec("ALTER TABLE users 
            ADD COLUMN password_reset_token VARCHAR(255) NULL,
            ADD COLUMN password_reset_expires DATETIME NULL");
        echo "✅ Migration successful: password reset fields added\n";
    } else {
        echo "✅ Columns already exist, no migration needed\n";
    }
    
} catch (PDOException $e) {
    echo "❌ Migration failed: " . $e->getMessage() . "\n";
    exit(1);
}
