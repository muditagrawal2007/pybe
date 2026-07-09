const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const scenarioRoutes = require('./routes/scenarios');
const sessionRoutes = require('./routes/sessions');
const analyticsRoutes = require('./routes/analytics');
const roadmapRoutes = require('./routes/roadmap');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => res.json({ ok: true, product: 'PyBe' }));
app.get('/api/phases', (_req, res) => {
  res.json([
    { id: 1, title: 'First Steps',        desc: 'Storing and naming values' },
    { id: 2, title: 'Making Decisions',    desc: 'Conditionals and comparisons' },
    { id: 3, title: 'Working with Groups', desc: 'Collections and repetition' },
    { id: 4, title: 'Processing Data',     desc: 'Transforming collections' },
    { id: 5, title: 'Structured Data',     desc: 'Key-value pairs and functions' },
    { id: 6, title: 'Real Programs',       desc: 'Combining everything' },
    { id: 7, title: 'Advanced Python',     desc: 'OOP, files, and powerful patterns' }
  ]);
});
app.use('/api/scenarios', scenarioRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/roadmap', roadmapRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.status || 500).json({ message: error.message || 'Server error' });
});

app.listen(port, () => console.log(`PyBe API running on http://localhost:${port}`));
