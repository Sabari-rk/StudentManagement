/**
 * Custom Middleware: Logs the HTTP method and URL for every incoming request.
 */
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}]  Method: ${req.method}  |  URL: ${req.originalUrl}`);
  next();
};

module.exports = requestLogger;