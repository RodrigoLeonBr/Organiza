<?php
// Simple migration script to add password_hash column
$host = 'localhost';
$user = 'organiza';
$password = 'organiza12345678';
$database = 'organiza';

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "ALTER TABLE users ADD COLUMN IF NOT EXISTS password_hash VARCHAR(255) AFTER email";

if ($conn->query($sql) === TRUE) {
    echo "Migration successful: password_hash column added\n";
} else {
    echo "Error: " . $conn->error . "\n";
}

$conn->close();
?>
