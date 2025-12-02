const Resume = require('../models/Resume');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;

// Multer configuration for profile image upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/profile-images/');
  },
  filename: function (req, file, cb) {
    const uniqueName = `profile-${req.user.id}-${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new AppError('Only JPEG, PNG, JPG images are allowed', 400), false);
    }
  }
});

// Get user's resume
exports.getResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user.id });
    
    if (!resume) {
      return successResponse(res, 200, 'No resume found', null);
    }

    successResponse(res, 200, 'Resume fetched successfully', resume);
  } catch (error) {
    console.error('Get resume error:', error);
    errorResponse(res, 'Failed to fetch resume', 500);
  }
};

// Save or update user's resume
exports.saveResume = async (req, res) => {
  try {
    const {
      personalInfo,
      education,
      experience,
      projects,
      skills,
      simpleData,
      selectedTemplate,
      isPublic
    } = req.body;

    const resumeData = {
      user: req.user.id,
      personalInfo,
      education,
      experience,
      projects,
      skills,
      simpleData,
      selectedTemplate: selectedTemplate || 1,
      isPublic: isPublic || false
    };

    // Remove empty/null fields to keep only filled data
    const cleanData = removeEmptyFields(resumeData);

    const resume = await Resume.findOneAndUpdate(
      { user: req.user.id },
      cleanData,
      { 
        new: true, 
        upsert: true, // Create if doesn't exist
        runValidators: true 
      }
    );

    successResponse(res, 200, 'Resume saved successfully', resume);
  } catch (error) {
    console.error('Save resume error:', error);
    errorResponse(res, error.message || 'Failed to save resume', 500);
  }
};

// Delete user's resume
exports.deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOneAndDelete({ user: req.user.id });
    
    if (!resume) {
      return errorResponse(res, 'Resume not found', 404);
    }

    // Delete associated profile image if exists
    if (resume.simpleData?.photoUrl || resume.personalInfo?.photoUrl) {
      const photoUrl = resume.simpleData?.photoUrl || resume.personalInfo?.photoUrl;
      if (photoUrl && photoUrl.startsWith('/uploads/')) {
        try {
          await fs.unlink(path.join(__dirname, '..', photoUrl));
        } catch (err) {
          console.log('Error deleting old image:', err.message);
        }
      }
    }

    successResponse(res, 200, 'Resume deleted successfully');
  } catch (error) {
    console.error('Delete resume error:', error);
    errorResponse(res, 'Failed to delete resume', 500);
  }
};

// Upload profile image
exports.uploadProfileImage = [
  upload.single('profileImage'),
  async (req, res) => {
    try {
      if (!req.file) {
        return errorResponse(res, 'No image uploaded', 400);
      }

      const imageUrl = `/uploads/profile-images/${req.file.filename}`;
      
      // Update user's resume with new image URL
      await Resume.findOneAndUpdate(
        { user: req.user.id },
        { 
          $set: {
            'simpleData.photoUrl': imageUrl,
            'personalInfo.photoUrl': imageUrl
          }
        },
        { upsert: true }
      );

      successResponse(res, 200, 'Profile image uploaded successfully', {
        imageUrl: imageUrl,
        filename: req.file.filename
      });
    } catch (error) {
      console.error('Upload image error:', error);
      errorResponse(res, 'Failed to upload image', 500);
    }
  }
];

// Get public resume by user ID (for sharing)
exports.getPublicResume = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const resume = await Resume.findOne({ 
      user: userId, 
      isPublic: true 
    }).populate('user', 'name email');
    
    if (!resume) {
      return errorResponse(res, 'Public resume not found', 404);
    }

    successResponse(res, 200, 'Public resume fetched successfully', resume);
  } catch (error) {
    console.error('Get public resume error:', error);
    errorResponse(res, 'Failed to fetch public resume', 500);
  }
};

// Helper function to remove empty fields
function removeEmptyFields(obj) {
  if (obj === null || obj === undefined) return obj;
  
  if (Array.isArray(obj)) {
    return obj
      .map(removeEmptyFields)
      .filter(item => 
        item !== null && 
        item !== undefined && 
        item !== '' && 
        !(Array.isArray(item) && item.length === 0) &&
        !(typeof item === 'object' && Object.keys(item).length === 0)
      );
  }
  
  if (typeof obj === 'object') {
    const cleaned = {};
    for (const [key, value] of Object.entries(obj)) {
      const cleanedValue = removeEmptyFields(value);
      if (
        cleanedValue !== null && 
        cleanedValue !== undefined && 
        cleanedValue !== '' &&
        !(Array.isArray(cleanedValue) && cleanedValue.length === 0) &&
        !(typeof cleanedValue === 'object' && Object.keys(cleanedValue).length === 0)
      ) {
        cleaned[key] = cleanedValue;
      }
    }
    return cleaned;
  }
  
  return obj;
}