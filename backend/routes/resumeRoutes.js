const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');

// Public routes (no authentication required)
router.get('/public/:userId', resumeController.getPublicResume);

// Protected routes (authentication required)
// Get user's resume
router.get('/', protect, resumeController.getResume);

// Save/update user's resume
router.post('/', protect, resumeController.saveResume);
router.put('/', protect, resumeController.saveResume); // Same functionality for PUT

// Delete user's resume
router.delete('/', protect, resumeController.deleteResume);

// Upload profile image
router.post('/upload-image', protect, resumeController.uploadProfileImage);

module.exports = router;