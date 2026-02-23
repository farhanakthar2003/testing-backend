// Custom request logger middleware with response time tracking.
function logger(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    const responseTime = Date.now() - start;
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.originalUrl} ${res.statusCode} - ${responseTime}ms`);
  });

  next();
}

module.exports = logger;
