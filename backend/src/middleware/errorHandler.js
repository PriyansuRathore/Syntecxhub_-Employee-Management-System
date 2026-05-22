const buildValidationErrors = (error) =>
  Object.values(error.errors).map((detail) => detail.message);

export const notFound = (_req, res) => {
  res.status(404).json({ message: "Route not found" });
};

export const errorHandler = (error, _req, res, _next) => {
  console.error(error);

  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: buildValidationErrors(error)
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      message: "An employee with this email already exists"
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      message: "Invalid employee id"
    });
  }

  return res.status(error.statusCode || 500).json({
    message: error.message || "Internal server error"
  });
};
