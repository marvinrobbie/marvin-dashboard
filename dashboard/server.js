const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// API routes for dashboard data
app.get('/api/agents', (req, res) => {
  res.json([
    { id: 'coding', name: 'Coding Agent', status: 'active', lastRun: null },
    { id: 'pm', name: 'PM Agent', status: 'standby', lastRun: null }
  ]);
});

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Marvin Dashboard running on port ${PORT}`);
  console.log(`Local: http://localhost:${PORT}`);
});
