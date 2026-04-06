// Step 4.1: Validation middleware for /register route

const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  // Step 3.1: Validate required fields
  if (!name || name.trim() === '') {
    errors.push('Name is required');
  }
  if (!email || email.trim() === '') {
    errors.push('Email is required');
  }
  if (!password || password.trim() === '') {
    errors.push('Password is required');
  }

  // Step 3.2: Email format validation (regex)
  if (email && email.trim() !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.push('Email format is not valid');
    }
  }

  // Step 3.3: Password length validation (minimum 8 characters)
  if (password && password.trim() !== '') {
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long');
    }
  }

  // Step 4.2: Return structured error response if any validation fails
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid input data',
      errors: errors,
    });
  }

  // All validations passed — proceed to controller
  next();
};

module.exports = validateRegister;
