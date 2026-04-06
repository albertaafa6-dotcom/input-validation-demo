const express = require('express');
const validateRegister = require('./middleware/validateRegister');

const app = express();
const PORT = 3000;

// Step 2.1: Enable JSON parsing middleware
app.use(express.json());

// Step 2.2: POST /register route with validation middleware
app.post('/register', validateRegister, (req, res) => {
  // Step 5.2: This controller only runs if validation passes
  const { name, email, password } = req.body;

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: { name, email },
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
