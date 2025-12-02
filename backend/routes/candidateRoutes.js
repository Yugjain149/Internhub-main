const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const upload = require('../config/multer');
const {
  getCandidateStats,
  getCandidateProfile,
  updateCandidateProfile,
  uploadProfileImage,
  deleteProfileImage,
  addEducation,
  updateEducation,
  deleteEducation,
  addExperience,
  updateExperience,
  deleteExperience,
  addProject,
  updateProject,
  deleteProject,
  addCertification,
  updateCertification,
  deleteCertification,
  addLanguage,
  updateLanguage,
  deleteLanguage,
  getCandidateApplications,
  getApplicationById,
  getRecommendedJobs,
  getProfileAnalytics,
  saveResume,
  getSavedResumes,
  getResumeById,
  updateResume,
  deleteResume,
  generateResumeFromProfile,
} = require('../controllers/candidateController');

// All routes require authentication and candidate role
router.use(protect);
router.use(authorize('candidate'));

// Statistics and analytics
router.get('/stats', getCandidateStats);
router.get('/analytics', getProfileAnalytics);

// Profile management
router.get('/profile', getCandidateProfile);
router.put('/profile', updateCandidateProfile);
router.post('/profile/image', upload.single('profileImage'), uploadProfileImage);
router.delete('/profile/image', deleteProfileImage);

// Education management
router.post('/profile/education', addEducation);
router.put('/profile/education/:eduId', updateEducation);
router.delete('/profile/education/:eduId', deleteEducation);

// Experience management
router.post('/profile/experience', addExperience);
router.put('/profile/experience/:expId', updateExperience);
router.delete('/profile/experience/:expId', deleteExperience);

// Project management
router.post('/profile/projects', addProject);
router.put('/profile/projects/:projId', updateProject);
router.delete('/profile/projects/:projId', deleteProject);

// Certification management
router.post('/profile/certifications', addCertification);
router.put('/profile/certifications/:certId', updateCertification);
router.delete('/profile/certifications/:certId', deleteCertification);

// Language management
router.post('/profile/languages', addLanguage);
router.put('/profile/languages/:langId', updateLanguage);
router.delete('/profile/languages/:langId', deleteLanguage);

// Applications
router.get('/applications', getCandidateApplications);
router.get('/applications/:applicationId', getApplicationById);

// Job recommendations
router.get('/recommended-jobs', getRecommendedJobs);

// Resume management
router.post('/resume', saveResume);
router.get('/resume', getSavedResumes);
router.get('/resume/generate', generateResumeFromProfile);
router.get('/resume/:resumeId', getResumeById);
router.put('/resume/:resumeId', updateResume);
router.delete('/resume/:resumeId', deleteResume);

module.exports = router;
