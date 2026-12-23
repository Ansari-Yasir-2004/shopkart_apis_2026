const createError = (message, statusCode, code) => {
  const error = new Error(message);

  error.statusCode = statusCode;
  error.code = code;
  error.isOperational = true;

  return error;
};

module.exports = createError;
