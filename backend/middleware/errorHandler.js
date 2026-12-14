const errorHandler = (err, req, res, next) => {
  console.error(err.message);

  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map(
      (error) => error.message
    );

    return res.status(400).json({
      message: messages.join(", "),
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID or field value",
    });
  }

  const status = err.status || 500;

  res.status(status).json({
    message:
      status === 500
        ? "Internal server error"
        : err.message,
  });
};

module.exports = errorHandler;