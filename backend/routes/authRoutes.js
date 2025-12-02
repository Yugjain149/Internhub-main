const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  login,
  signup,
  getProfile,
  logout,
  updateProfile
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const handleValidationErrors = require('../middleware/validator');

// Validation rules
const loginValidation = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

const signupValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  body('role')
    .isIn(['candidate', 'employer'])
    .withMessage('Role must be either candidate or employer'),
  body('companyName')
    .if(body('role').equals('employer'))
    .notEmpty()
    .withMessage('Company name is required for employer registration')
];

// Routes
router.post('/login', loginValidation, handleValidationErrors, login);
router.post('/signup', signupValidation, handleValidationErrors, signup);
router.get('/me', protect, getProfile);
router.post('/logout', protect, logout);
router.put('/profile', protect, updateProfile);

module.exports = router;
