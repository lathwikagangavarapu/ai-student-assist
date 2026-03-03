/**
 * Server Entry Point
 * Starts the Express application
 */

const app = require('./app');

const PORT = process.env.PORT || 5000;

/**
 * Start the server
 */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
