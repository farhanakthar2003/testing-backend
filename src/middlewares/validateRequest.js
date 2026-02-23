// Middleware factory to validate required fields in request body.
function validateRequest(requiredFields) {
  return (req, res, next) => {
    const missingFields = requiredFields.filter((field) => {
      const value = req.body[field];
      return value === undefined || value === null || value === '';
    });

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        data: null,
        message: `Missing required fields: ${missingFields.join(', ')}`
      });
    }

    return next();
  };
}

module.exports = validateRequest;
