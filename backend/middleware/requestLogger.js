// Global middleware to log method, path, status code, and response time
const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const timeMs = Date.now() - start;
    console.log(`[${req.method}] [${req.originalUrl}] [${res.statusCode}] [${timeMs} ms]`);
  });

  next();
};

module.exports = requestLogger;
