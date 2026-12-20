function errorHandler(err, req, res, next) {
  const statusCode =
    err.statusCode ||
    (err.name === 'ValidationError' || err.name === 'CastError' ? 400 : 500);

  res.status(statusCode).json({
    message: err.message || 'Something went wrong',
  });
}

module.exports = errorHandler;
