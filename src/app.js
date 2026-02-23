// Express app setup: middleware registration, route mounting, and error handling.
const express = require('express');
const cors = require('cors');

const logger = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');
const { generalLimiter } = require('./middlewares/rateLimiter');

const authRoutes = require('./routes/authRoutes');
const prRoutes = require('./routes/prRoutes');
const predictionRoutes = require('./routes/predictionRoutes');
const repoRoutes = require('./routes/repoRoutes');
const webhookRoutes = require('./routes/webhookRoutes');
const chatRoutes = require('./routes/chatRoutes');
const historyRoutes = require('./routes/historyRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);
app.use(generalLimiter);

app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    data: { status: 'ok' },
    message: 'Service is healthy'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/prs', prRoutes);
app.use('/api/predictions', predictionRoutes);
app.use('/api/repos', repoRoutes);
app.use('/api/webhook', webhookRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/history', historyRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    data: null,
    message: 'Route not found'
  });
});

app.use(errorHandler);

module.exports = app;
