const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./expenses.db'); // Creates a local file called expenses.db

// Initialize tables
db.serialize(() => {
    // 1. Create Users Table
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL
        )
    `);

    // 2. Create Expenses Table (with Foreign Key linking to Users)
    db.run(`
        CREATE TABLE IF NOT EXISTS expenses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            description TEXT NOT NULL,
            amount REAL NOT NULL,
            payer_id INTEGER,
            FOREIGN KEY (payer_id) REFERENCES users (id)
        )
    `);
    
    console.log("Database tables initialized successfully!");
});

module.exports = db;