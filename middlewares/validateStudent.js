/**
 * Middleware: Validates that name, age, and course are present in the request body.
 * Used for POST requests.
 */
const validateStudent = (req, res, next) => {
  const { name, age, course } = req.body;

  if (!name || !age || !course) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error: name, age, and course are all required.',
    });
  }

  if (typeof age !== 'number' || age <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error: age must be a positive number.',
    });
  }

  next();
};

module.exports = validateStudent;