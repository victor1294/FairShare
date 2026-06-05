const express = require('express');
const db = require('./database');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON and serve static frontend files
app.use(express.json());
app.use(express.static(path.join(__dirname, '/'))); // Assuming frontend files are in a 'public' folder

// --- API ENDPOINTS ---

// 1. POST /api/users -> Add a new member
app.post('/api/users', (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Name is required" });

    db.run(`INSERT INTO users (name) VALUES (?)`, [name], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, name });
    });
});

// 2. GET /api/users -> Fetch all members
app.get('/api/users', (req, res) => {
    db.all(`SELECT * FROM users`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// 3. POST /api/expenses -> Log a new expense
app.post('/api/expenses', (req, res) => {
    const { description, amount, payer_id } = req.body;
    if (!description || !amount || !payer_id) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    db.run(
        `INSERT INTO expenses (description, amount, payer_id) VALUES (?, ?, ?)`,
        [description, amount, payer_id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ id: this.lastID, description, amount, payer_id });
        }
    );
});

// 4. GET /api/summary -> Fetch history AND calculate splitting math
app.get('/api/summary', (req, res) => {
    // Join tables to get clean logs for history panel
    const expenseQuery = `
        SELECT expenses.id, expenses.description, expenses.amount, users.name AS payer_name 
        FROM expenses 
        JOIN users ON expenses.payer_id = users.id
    `;

    db.all(expenseQuery, [], (err, expenseRows) => {
        if (err) return res.status(500).json({ error: err.message });

        db.all(`SELECT * FROM users`, [], (err, userRows) => {
            if (err) return res.status(500).json({ error: err.message });

            // --- THE MATH BRAINS ---
            const totalUsers = userRows.length;
            let totalExpenses = 0;
            
            // Track total paid per person
            let paidMap = {};
            userRows.forEach(user => paidMap[user.id] = 0);
            
            expenseRows.forEach(exp => {
                totalExpenses += exp.amount;
                paidMap[exp.payer_id] += exp.amount;
            });

            const targetShare = totalUsers > 0 ? (totalExpenses / totalUsers) : 0;

            // Generate individual balances
            let balances = userRows.map(user => {
                const totalPaid = paidMap[user.id];
                const balance = totalPaid - targetShare;
                return {
                    id: user.id,
                    name: user.name,
                    totalPaid: totalPaid,
                    balance: parseFloat(balance.toFixed(2)) // Positive means owed, negative means owes
                };
            });

            // Send full package back to Frontend
            res.json({
                expenses: expenseRows,
                totalExpenses: totalExpenses,
                targetShare: targetShare.toFixed(2),
                balances: balances
            });
        });
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running smoothly on http://localhost:${PORT}`);
});