// 404 for unknown routes
exports.notFoundHandler = (req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
};

// Global error handler: never leaks stack traces to the client
// eslint-disable-next-line no-unused-vars
exports.errorHandler = (err, req, res, next) => {
  // Malformed JSON body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }
  // Mongoose validation errors (e.g., title too long, bad date)
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation failed',
      details: Object.values(err.errors).map((e) => e.message),
    });
  }
  // Bad value type (e.g., dueDate = "abc")
  if (err.name === 'CastError') {
    return res.status(400).json({ error: `Invalid value for '${err.path}'` });
  }

  // Everything else: log internally, return a clean message
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
};
