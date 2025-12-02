const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getJobsByEmployer,
  getMyJobs,
  applyForJob,
  getJobApplicants,
  updateApplicationStatus,
  getEmployerDashboardStats,
  getEmployerAnalytics,
  getRecentApplicants
} = require('../controllers/jobController');

// Public routes
router.get('/', getAllJobs);

// Protected routes - Employer/Admin (MUST be before dynamic routes!)
router.post('/', protect, authorize('employer', 'admin'), createJob);
router.get('/my/jobs', protect, authorize('employer', 'admin'), getMyJobs);
router.get('/employer/dashboard-stats', protect, authorize('employer', 'admin'), getEmployerDashboardStats);
router.get('/employer/analytics', protect, authorize('employer', 'admin'), getEmployerAnalytics);
router.get('/employer/recent-applicants', protect, authorize('employer', 'admin'), getRecentApplicants);

// Public routes with dynamic params (MUST be after specific routes!)
router.get('/employer/:employerId', getJobsByEmployer);
router.get('/:id', getJobById);

// Protected routes - Update/Delete
router.put('/:id', protect, authorize('employer', 'admin'), updateJob);
router.delete('/:id', protect, authorize('employer', 'admin'), deleteJob);

// Protected routes - Candidate
router.post('/:id/apply', protect, authorize('candidate'), applyForJob);

// Protected routes - Employer (view applicants)
router.get('/:id/applicants', protect, authorize('employer', 'admin'), getJobApplicants);
router.put('/:jobId/applicants/:applicantId', protect, authorize('employer', 'admin'), updateApplicationStatus);

module.exports = router;
