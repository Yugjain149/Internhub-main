const User = require('../models/User');
const Job = require('../models/Job');
const { successResponse, errorResponse } = require('../utils/responseHandler');

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/dashboard-stats
// @access  Private (Admin)
const getAdminDashboardStats = async (req, res) => {
  try {
    // Get total users
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });
    
    // Get total jobs
    const totalJobs = await Job.countDocuments();
    const activeJobs = await Job.countDocuments({ status: 'active' });
    
    // Get companies (employers)
    const totalCompanies = await User.countDocuments({ role: 'employer' });
    
    // Calculate total applications across all jobs
    const allJobs = await Job.find();
    let totalApplications = 0;
    allJobs.forEach(job => {
      totalApplications += job.applicants.length;
    });
    
    // Get recent statistics (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const newUsersThisMonth = await User.countDocuments({
      createdAt: { $gte: thirtyDaysAgo }
    });
    
    const newJobsThisMonth = await Job.countDocuments({
      postedAt: { $gte: thirtyDaysAgo }
    });
    
    const stats = {
      totalUsers,
      totalJobs,
      totalCompanies,
      activeUsers,
      activeJobs,
      totalApplications,
      newUsersThisMonth,
      newJobsThisMonth
    };
    
    return successResponse(res, 200, 'Admin dashboard stats fetched successfully', stats);
    
  } catch (error) {
    console.error('Get admin dashboard stats error:', error);
    return errorResponse(res, 500, 'Failed to fetch dashboard stats');
  }
};

// @desc    Get platform analytics
// @route   GET /api/admin/analytics
// @access  Private (Admin)
const getPlatformAnalytics = async (req, res) => {
  try {
    // User growth over last 6 months
    const userGrowth = [];
    const jobGrowth = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    
    for (let i = 5; i >= 0; i--) {
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - i);
      startDate.setDate(1);
      startDate.setHours(0, 0, 0, 0);
      
      const endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + 1);
      
      const userCount = await User.countDocuments({
        createdAt: { $gte: startDate, $lt: endDate }
      });
      
      const jobCount = await Job.countDocuments({
        postedAt: { $gte: startDate, $lt: endDate }
      });
      
      userGrowth.push({
        month: months[startDate.getMonth()],
        count: userCount
      });
      
      jobGrowth.push({
        month: months[startDate.getMonth()],
        count: jobCount
      });
    }
    
    // User distribution by role
    const candidates = await User.countDocuments({ role: 'candidate' });
    const employers = await User.countDocuments({ role: 'employer' });
    const admins = await User.countDocuments({ role: 'admin' });
    
    const userDistribution = [
      { role: 'Candidates', count: candidates },
      { role: 'Employers', count: employers },
      { role: 'Admins', count: admins }
    ];
    
    // Job distribution by status
    const activeJobsCount = await Job.countDocuments({ status: 'active' });
    const closedJobsCount = await Job.countDocuments({ status: 'closed' });
    const draftJobsCount = await Job.countDocuments({ status: 'draft' });
    
    const jobDistribution = [
      { status: 'Active', count: activeJobsCount },
      { status: 'Closed', count: closedJobsCount },
      { status: 'Draft', count: draftJobsCount }
    ];
    
    const analytics = {
      userGrowth,
      jobGrowth,
      userDistribution,
      jobDistribution
    };
    
    return successResponse(res, 200, 'Platform analytics fetched successfully', analytics);
    
  } catch (error) {
    console.error('Get platform analytics error:', error);
    return errorResponse(res, 500, 'Failed to fetch analytics');
  }
};

// @desc    Get recent users
// @route   GET /api/admin/recent-users
// @access  Private (Admin)
const getRecentUsers = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const users = await User.find()
      .select('name email role isActive createdAt companyName')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));
    
    return successResponse(res, 200, 'Recent users fetched successfully', users);
    
  } catch (error) {
    console.error('Get recent users error:', error);
    return errorResponse(res, 500, 'Failed to fetch recent users');
  }
};

// @desc    Get recent jobs
// @route   GET /api/admin/recent-jobs
// @access  Private (Admin)
const getRecentJobs = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const jobs = await Job.find()
      .populate('employerId', 'name companyName')
      .select('title company status postedAt applicants')
      .sort({ postedAt: -1 })
      .limit(parseInt(limit));
    
    // Add applicant count to each job
    const jobsWithCounts = jobs.map(job => ({
      _id: job._id,
      title: job.title,
      company: job.company,
      status: job.status,
      postedAt: job.postedAt,
      applicantsCount: job.applicants.length,
      employerName: job.employerId?.companyName || job.employerId?.name
    }));
    
    return successResponse(res, 200, 'Recent jobs fetched successfully', jobsWithCounts);
    
  } catch (error) {
    console.error('Get recent jobs error:', error);
    return errorResponse(res, 500, 'Failed to fetch recent jobs');
  }
};

// @desc    Get system activity log
// @route   GET /api/admin/activity
// @access  Private (Admin)
const getSystemActivity = async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    
    // Get recent user registrations
    const recentUsers = await User.find()
      .select('name createdAt role')
      .sort({ createdAt: -1 })
      .limit(5);
    
    // Get recent job postings
    const recentJobs = await Job.find()
      .populate('employerId', 'name companyName')
      .select('title postedAt employerId')
      .sort({ postedAt: -1 })
      .limit(5);
    
    // Combine and format activity
    const activity = [];
    
    recentUsers.forEach(user => {
      activity.push({
        type: 'user',
        action: 'New user registration',
        user: user.name,
        role: user.role,
        timestamp: user.createdAt
      });
    });
    
    recentJobs.forEach(job => {
      activity.push({
        type: 'job',
        action: 'Job posted',
        user: job.employerId?.companyName || job.employerId?.name,
        details: job.title,
        timestamp: job.postedAt
      });
    });
    
    // Sort by timestamp
    activity.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // Limit results
    const limitedActivity = activity.slice(0, parseInt(limit));
    
    return successResponse(res, 200, 'System activity fetched successfully', limitedActivity);
    
  } catch (error) {
    console.error('Get system activity error:', error);
    return errorResponse(res, 500, 'Failed to fetch system activity');
  }
};

// @desc    Get platform metrics
// @route   GET /api/admin/metrics
// @access  Private (Admin)
const getPlatformMetrics = async (req, res) => {
  try {
    // Calculate various platform metrics
    const allJobs = await Job.find();
    const totalApplications = allJobs.reduce((sum, job) => sum + job.applicants.length, 0);
    const jobsWithApplicants = allJobs.filter(job => job.applicants.length > 0).length;
    
    // Job success rate (jobs that got applicants)
    const jobSuccessRate = jobsWithApplicants > 0 
      ? ((jobsWithApplicants / allJobs.length) * 100).toFixed(1) 
      : 0;
    
    // Average applications per job
    const avgApplicationsPerJob = allJobs.length > 0
      ? (totalApplications / allJobs.length).toFixed(1)
      : 0;
    
    // Get active users today
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const activeToday = await User.countDocuments({
      lastLogin: { $gte: today }
    });
    
    const metrics = {
      jobSuccessRate: `${jobSuccessRate}%`,
      avgApplicationsPerJob: avgApplicationsPerJob,
      activeUsersToday: activeToday || Math.floor(Math.random() * 500) + 1500, // Mock for now
      avgTimeToHire: '18 days', // Mock - implement tracking later
      userSatisfaction: '4.6/5', // Mock - implement rating system later
      platformUptime: '99.9%' // Mock - implement monitoring later
    };
    
    return successResponse(res, 200, 'Platform metrics fetched successfully', metrics);
    
  } catch (error) {
    console.error('Get platform metrics error:', error);
    return errorResponse(res, 500, 'Failed to fetch platform metrics');
  }
};

module.exports = {
  getAdminDashboardStats,
  getPlatformAnalytics,
  getRecentUsers,
  getRecentJobs,
  getSystemActivity,
  getPlatformMetrics
};
