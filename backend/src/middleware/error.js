export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: "Validation failed",
      details: Object.values(err.errors).map((validationErr) => validationErr.message),
    });
  }

  if (err.name === "CastError" && err.path === "_id") {
    return res.status(400).json({ error: "Invalid task id" });
  }

  return res
    .status(err.statusCode || 500)
    .json({ error: err.message || "Internal server error" });
};
