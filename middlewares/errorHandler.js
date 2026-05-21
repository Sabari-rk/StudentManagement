/**
 * Global Error Handler Middleware.
 * Catches any errors passed via next(err) and returns a clean JSON response.
 */
const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error.',
  });
};

module.exports = errorHandler;