import mysql from 'mysql2/promise';

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '', // Default XAMPP password
};

async function setupUser() {
    try {
        console.log('Connecting as root...');
        const connection = await mysql.createConnection(dbConfig);
        console.log('Connected.');

        console.log('Creating user and database...');
        await connection.query("CREATE DATABASE IF NOT EXISTS organiza");
        await connection.query("CREATE USER IF NOT EXISTS 'organiza'@'localhost' IDENTIFIED BY 'organiza12345678'");
        await connection.query("GRANT ALL PRIVILEGES ON organiza.* TO 'organiza'@'localhost'");
        await connection.query("FLUSH PRIVILEGES");

        console.log('User and database set up successfully.');
        await connection.end();
    } catch (error) {
        console.error('Error setting up user:', error);
    }
}

setupUser();
