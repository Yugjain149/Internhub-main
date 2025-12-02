const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getAdminDashboardStats,
  getPlatformAnalytics,
  getRecentUsers,
  getRecentJobs,
  getSystemActivity,
  getPlatformMetrics
} = require('../controllers/adminController');

// All routes are protected and only accessible by admin
router.use(protect);
router.use(authorize('admin'));

// Admin dashboard routes
router.get('/dashboard-stats', getAdminDashboardStats);
router.get('/analytics', getPlatformAnalytics);
router.get('/recent-users', getRecentUsers);
router.get('/recent-jobs', getRecentJobs);
router.get('/activity', getSystemActivity);
router.get('/metrics', getPlatformMetrics);

module.exports = router;
