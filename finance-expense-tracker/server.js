

const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Temporary in-memory data
let expenses = [];

// Get all expenses
app.get('/expenses', (req, res) => {
  res.json(expenses);
});

// Add a new expense
app.post('/expenses', (req, res) => {
  const { purpose, cost, date } = req.body;
  if (!purpose || !cost || !date) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  const newExpense = { purpose, cost, date };
  expenses.push(newExpense);
  res.status(201).json(newExpense);
});

// Start server
app.listen(3000, () => console.log('✅ Server running on http://localhost:3000'));
