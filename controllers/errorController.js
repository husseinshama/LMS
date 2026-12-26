const AppError = require('./../utils/appError');

const handleCastErrorDB = (err) => {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new AppError(message, 400);
};

const handleDuplicateFieldsDB = (err) => {
  const keyValue = err.keyValue || err.errorResponse?.keyValue;
  const errmsg = err.errmsg || err.errorResponse?.errmsg || '';
  const match = errmsg.match(/(["'])(?:(?=(\\?))\2.)*?\1/);

  const value = keyValue
    ? Object.values(keyValue).join(', ')
    : match?.[0] || 'duplicate value';

  const message = `Duplicate field value: ${value}. Please use another value!`;
  return new AppError(message, 400);
};

const handleValidationErrorDB = (err) => {
  const errors = Object.values(err.errors || {}).map((el) => el.message);
  const message = `Invalid input data. ${errors.join('. ')}`;
  return new AppError(message, 400);
};

const handleJWTError = () =>
  new AppError('Invalid token. Please log in again!', 401);

const handleJWTExpiredError = () =>
  new AppError('Your token has expired! Please log in again.', 401);

const sendErrorDev = (err, res) => {
  return res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
};

const sendErrorProd = (err, req, res) => {
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }
  console.error({
    level: 'error',
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.originalUrl,
    message: err.message,
    stack: err.stack,
  });
  return res.status(500).json({
    status: 'error',
    message: 'Something went very wrong!',
  });
};

module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status =
    err.status || (String(err.statusCode).startsWith('4') ? 'fail' : 'error');

  if (process.env.NODE_ENV === 'development') {
    return sendErrorDev(err, res);
  }

  if (process.env.NODE_ENV === 'production') {
    const base = err && typeof err === 'object' ? err : new Error(String(err));
    let error = Object.assign(Object.create(Object.getPrototypeOf(base)), base);
    error.message = base.message;
    error.name = base.name;
    error.statusCode = err.statusCode;
    error.status = err.status;

    if (error.name === 'CastError') error = handleCastErrorDB(error);
    if (error.code === 11000 || error.errorResponse?.code === 11000) {
      error = handleDuplicateFieldsDB(error);
    }
    if (error.name === 'ValidationError')
      error = handleValidationErrorDB(error);

    if (error.name === 'JsonWebTokenError') error = handleJWTError();
    if (error.name === 'TokenExpiredError') error = handleJWTExpiredError();
    return sendErrorProd(error, req, res);
  }
};
