/* eslint-env node */
'use strict';
var express = require('express');
var cors = require('cors');
var morgan = require('morgan');
var rateLimit = require('express-rate-limit');
var authRoutes = require('./routes/auth.routes');
var authMiddleware = require('./middleware/auth.middleware');
var errorHandler = authMiddleware.errorHandler;
require('dotenv').config();

var app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

// Root route (simple status) and health check so visiting / shows something
app.get('/', (res) => {
    console.log('[GET /] incoming request');
    res.json({message: 'Auth server is running. Use /api/auth for auth endpoints.'});
});

app.get('/health', (req, res) => {
    console.log('[GET /health] incoming request from', req.ip || req.connection.remoteAddress);
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Rate limiting
var limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/auth', limiter);

// Routes
app.use('/api/auth', authRoutes);

// Error handling
app.use(errorHandler);

module.exports = app;