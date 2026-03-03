/**
 * Express Application Configuration
 * Sets up middleware, routes, and error handling
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const aiRoutes = require('./routes/ai.routes');

const app = express();

/**
 * Middleware Configuration
 */

// CORS - Allow cross-origin requests
app.use(cors());

// JSON body parser
app.use(express.json());

/**
 * API Routes
 */

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// AI endpoints
app.use('/api/ai', aiRoutes);

/**
 * Error Handling Middleware
 */

// 404 handler - Catch unmatched routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  
  // Determine status code
  const statusCode = err.statusCode || 500;
  
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal server error',
    // Only show error details in development
    error: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

module.exports = app;
