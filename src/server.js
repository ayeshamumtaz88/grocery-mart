// Main entry point: starts the Express web server.
require('dotenv').config();
const path = require('path');
const express = require('express');
const pool = require('./db');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

// Health check: shows whether the server can talk to MySQL.
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT VERSION() AS mysql_version, DATABASE() AS db');
    res.json({ status: 'ok', ...rows[0] });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`Grocery Mart running at http://localhost:${PORT}`);
});
