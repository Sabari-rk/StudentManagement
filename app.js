const express = require('express');
const app = express();

const requestLogger = require('./middlewares/requestLogger');
const errorHandler  = require('./middlewares/errorHandler');
const studentRoutes = require('./routes/studentRoutes');

// ── Built-in Middleware ──────────────────────────────────────────────────────
app.use(express.json());

// ── Custom Middleware ────────────────────────────────────────────────────────
app.use(requestLogger);

// ── Routes ───────────────────────────────────────────────────────────────────
app.use('/students', studentRoutes);

// ── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

// ── Global Error Handler ─────────────────────────────────────────────────────
app.use(errorHandler);

module.exports = app;