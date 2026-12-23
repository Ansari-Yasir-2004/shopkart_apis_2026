const errorHandler = (error, req, res, next) => {
  // Check if response has already been sent
  if (res.headersSent) {
    return next(error);
  }

  console.error("API Error:", error);

  const isOperational = error.isOperational === true;

  const statusCode = isOperational ? error.statusCode : 500;

  const errorCode = isOperational
    ? error.code
    : "INTERNAL_SERVER_ERROR";

  const message = isOperational
    ? error.message
    : "Something went wrong. Please try again later.";

  return res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message: message,
    },
  });
};

module.exports = errorHandler;