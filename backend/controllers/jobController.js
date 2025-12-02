const Job = require('../models/Job');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const AppError = require('../utils/AppError');

// @desc    Get all jobs with filters and pagination
// @route   GET /api/jobs
// @access  Public
const getAllJobs = async (req, res, next) => {
  try {
    const { search, type, category, location, page = 1, limit = 10 } = req.query;
    
    const query = { status: 'active' };
    
    // Add search filter using text index
    if (search) {
      query.$text = { $search: search };
    }
    
    // Add type filter
    if (type) {
      query.type = type;
    }
    
    // Add category filter
    if (category) {
      query.category = category;
    }
    
    // Add location filter (case-insensitive regex)
    if (location) {
      query.location = new RegExp(location, 'i');
    }
    
    // Pagination
    const skip = (page - 1) * limit;
    const totalJobs = await Job.countDocuments(query);
    
    const jobs = await Job.find(query)
      .populate('employerId', 'name companyName companyLogoUrl email')
      .sort({ postedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const pagination = {
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
      totalJobs,
      totalPages: Math.ceil(totalJobs / limit),
      hasNextPage: page * limit < totalJobs,
      hasPrevPage: page > 1
    };
    
    return successResponse(res, 200, 'Jobs fetched successfully', jobs, pagination);
    
  } catch (error) {
    console.error('Get all jobs error:', error);
    return errorResponse(res, 500, 'Failed to fetch jobs');
  }
};

// @desc    Get single job by ID
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('employerId', 'name companyName companyLogoUrl companyInfo email');
    
    if (!job) {
      return errorResponse(res, 404, 'Job not found');
    }
    
    return successResponse(res, 200, 'Job fetched successfully', job);
    
  } catch (error) {
    console.error('Get job by ID error:', error);
    
    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return errorResponse(res, 400, 'Invalid job ID format');
    }
    
    return errorResponse(res, 500, 'Failed to fetch job');
  }
};

// @desc    Create new job
// @route   POST /api/jobs
// @access  Private (Employer, Admin)
const createJob = async (req, res, next) => {
  try {
    const {
      title,
      description,
      company,
      location,
      type,
      category,
      salary,
      requirements,
      responsibilities,
      skills,
      experience,
      deadline
    } = req.body;
    
    // Validate required fields
    if (!title || !description || !company || !location || !category) {
      return errorResponse(res, 400, 'Please provide all required fields');
    }
    
    // Create job with employer ID
    const job = await Job.create({
      title,
      description,
      company,
      location,
      type,
      category,
      salary,
      requirements,
      responsibilities,
      skills,
      experience,
      deadline,
      employerId: req.user.id,
      status: 'active'
    });
    
    // Populate employer info
    await job.populate('employerId', 'name companyName companyLogoUrl email');
    
    return successResponse(res, 201, 'Job created successfully', job);
    
  } catch (error) {
    console.error('Create job error:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return errorResponse(res, 400, messages.join(', '));
    }
    
    return errorResponse(res, 500, 'Failed to create job');
  }
};

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private (Employer - own jobs, Admin - all jobs)
const updateJob = async (req, res, next) => {
  try {
    let job = await Job.findById(req.params.id);
    
    if (!job) {
      return errorResponse(res, 404, 'Job not found');
    }
    
    // Check ownership (employer can only update their own jobs)
    if (job.employerId.toString() !== req.user.id && req.user.role !== 'admin') {
      return errorResponse(res, 403, 'Not authorized to update this job');
    }
    
    // Fields that can be updated
    const allowedUpdates = [
      'title',
      'description',
      'company',
      'location',
      'type',
      'category',
      'salary',
      'requirements',
      'responsibilities',
      'skills',
      'experience',
      'status',
      'deadline'
    ];
    
    // Filter out fields that are not allowed
    const updates = {};
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });
    
    // Update job
    job = await Job.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).populate('employerId', 'name companyName companyLogoUrl email');
    
    return successResponse(res, 200, 'Job updated successfully', job);
    
  } catch (error) {
    console.error('Update job error:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return errorResponse(res, 400, messages.join(', '));
    }
    
    return errorResponse(res, 500, 'Failed to update job');
  }
};

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private (Employer - own jobs, Admin - all jobs)
const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return errorResponse(res, 404, 'Job not found');
    }
    
    // Check ownership
    if (job.employerId.toString() !== req.user.id && req.user.role !== 'admin') {
      return errorResponse(res, 403, 'Not authorized to delete this job');
    }
    
    await job.deleteOne();
    
    return successResponse(res, 200, 'Job deleted successfully');
    
  } catch (error) {
    console.error('Delete job error:', error);
    return errorResponse(res, 500, 'Failed to delete job');
  }
};

// @desc    Get jobs by employer
// @route   GET /api/jobs/employer/:employerId
// @access  Public
const getJobsByEmployer = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    
    const query = {
      employerId: req.params.employerId,
      status: { $in: ['active', 'closed'] }
    };
    
    const skip = (page - 1) * limit;
    const totalJobs = await Job.countDocuments(query);
    
    const jobs = await Job.find(query)
      .populate('employerId', 'name companyName companyLogoUrl')
      .sort({ postedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const pagination = {
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
      totalJobs,
      totalPages: Math.ceil(totalJobs / limit)
    };
    
    return successResponse(res, 200, 'Employer jobs fetched successfully', jobs, pagination);
    
  } catch (error) {
    console.error('Get jobs by employer error:', error);
    return errorResponse(res, 500, 'Failed to fetch employer jobs');
  }
};

// @desc    Get my posted jobs (for logged-in employer)
// @route   GET /api/jobs/my-jobs
// @access  Private (Employer)
const getMyJobs = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    const query = { employerId: req.user.id };
    
    if (status) {
      query.status = status;
    }
    
    const skip = (page - 1) * limit;
    const totalJobs = await Job.countDocuments(query);
    
    const jobs = await Job.find(query)
      .sort({ postedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const pagination = {
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
      totalJobs,
      totalPages: Math.ceil(totalJobs / limit)
    };
    
    return successResponse(res, 200, 'Your jobs fetched successfully', jobs, pagination);
    
  } catch (error) {
    console.error('Get my jobs error:', error);
    return errorResponse(res, 500, 'Failed to fetch your jobs');
  }
};

// @desc    Apply for a job
// @route   POST /api/jobs/:id/apply
// @access  Private (Candidate)
const applyForJob = async (req, res, next) => {
  try {
    const { resumeUrl, coverLetter } = req.body;
    
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return errorResponse(res, 404, 'Job not found');
    }
    
    // Check if job is active
    if (job.status !== 'active') {
      return errorResponse(res, 400, 'This job is no longer accepting applications');
    }
    
    // Check if already applied
    const alreadyApplied = job.applicants.some(
      applicant => applicant.candidateId.toString() === req.user.id
    );
    
    if (alreadyApplied) {
      return errorResponse(res, 400, 'You have already applied for this job');
    }
    
    // Add application
    job.applicants.push({
      candidateId: req.user.id,
      resumeUrl,
      coverLetter,
      appliedAt: new Date(),
      status: 'pending'
    });
    
    await job.save();
    
    return successResponse(res, 200, 'Application submitted successfully');
    
  } catch (error) {
    console.error('Apply for job error:', error);
    return errorResponse(res, 500, 'Failed to submit application');
  }
};

// @desc    Get applicants for a job
// @route   GET /api/jobs/:id/applicants
// @access  Private (Employer - own jobs, Admin)
const getJobApplicants = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('applicants.candidateId', 'name email profileData skills education experience');
    
    if (!job) {
      return errorResponse(res, 404, 'Job not found');
    }
    
    // Check ownership
    if (job.employerId.toString() !== req.user.id && req.user.role !== 'admin') {
      return errorResponse(res, 403, 'Not authorized to view applicants');
    }
    
    return successResponse(res, 200, 'Applicants fetched successfully', job.applicants);
    
  } catch (error) {
    console.error('Get job applicants error:', error);
    return errorResponse(res, 500, 'Failed to fetch applicants');
  }
};

// @desc    Update application status
// @route   PUT /api/jobs/:jobId/applicants/:applicantId
// @access  Private (Employer - own jobs, Admin)
const updateApplicationStatus = async (req, res, next) => {
  try {
    const { jobId, applicantId } = req.params;
    const { status } = req.body;
    
    if (!['pending', 'reviewing', 'shortlisted', 'rejected', 'accepted'].includes(status)) {
      return errorResponse(res, 400, 'Invalid status');
    }
    
    const job = await Job.findById(jobId);
    
    if (!job) {
      return errorResponse(res, 404, 'Job not found');
    }
    
    // Check ownership
    if (job.employerId.toString() !== req.user.id && req.user.role !== 'admin') {
      return errorResponse(res, 403, 'Not authorized to update application');
    }
    
    // Find and update applicant
    const applicant = job.applicants.id(applicantId);
    
    if (!applicant) {
      return errorResponse(res, 404, 'Applicant not found');
    }
    
    applicant.status = status;
    await job.save();
    
    return successResponse(res, 200, 'Application status updated successfully', applicant);
    
  } catch (error) {
    console.error('Update application status error:', error);
    return errorResponse(res, 500, 'Failed to update application status');
  }
};

// @desc    Get employer dashboard statistics
// @route   GET /api/jobs/employer/dashboard-stats
// @access  Private (Employer)
const getEmployerDashboardStats = async (req, res, next) => {
  try {
    const employerId = req.user.id;
    
    // Get all jobs for this employer
    const allJobs = await Job.find({ employerId });
    const activeJobs = allJobs.filter(job => job.status === 'active');
    
    // Count applications across all jobs
    let totalApplications = 0;
    let shortlisted = 0;
    let interviewed = 0;
    let hired = 0;
    
    allJobs.forEach(job => {
      totalApplications += job.applicants.length;
      shortlisted += job.applicants.filter(app => app.status === 'shortlisted').length;
      interviewed += job.applicants.filter(app => app.status === 'interview').length;
      hired += job.applicants.filter(app => app.status === 'accepted').length;
    });
    
    // Calculate views (mock for now - implement tracking later)
    const profileViews = 2847;
    
    // Calculate average response time (mock for now)
    const avgResponseTime = '1.8 hours';
    
    const stats = {
      activeJobs: activeJobs.length,
      totalApplications,
      shortlisted,
      hired,
      profileViews,
      avgResponseTime,
      interviewScheduled: interviewed,
      offersSent: hired,
      applicationRate: ((totalApplications / (activeJobs.length || 1)) * 100).toFixed(1),
      hireRate: ((hired / (totalApplications || 1)) * 100).toFixed(1)
    };
    
    return successResponse(res, 200, 'Employer dashboard stats fetched successfully', stats);
    
  } catch (error) {
    console.error('Get employer dashboard stats error:', error);
    return errorResponse(res, 500, 'Failed to fetch dashboard stats');
  }
};

// @desc    Get employer analytics data
// @route   GET /api/jobs/employer/analytics
// @access  Private (Employer)
const getEmployerAnalytics = async (req, res, next) => {
  try {
    const employerId = req.user.id;
    
    if (!employerId) {
      return errorResponse(res, 401, 'User not authenticated');
    }
    
    // Get all jobs
    const allJobs = await Job.find({ employerId }).sort({ postedAt: -1 });
    
    // Overall stats
    const totalJobs = allJobs.length;
    const activeJobs = allJobs.filter(job => job.status === 'active').length;
    
    // If no jobs, return empty analytics
    if (totalJobs === 0) {
      const emptyAnalytics = {
        stats: {
          totalJobs: 0,
          activeJobs: 0,
          totalApplications: 0,
          hiredCount: 0,
          totalViews: 0,
          applicationsChange: 0,
          activeJobsChange: 0,
          hiredChange: 0
        },
        monthlyData: Array.from({ length: 6 }, (_, i) => {
          const date = new Date();
          date.setMonth(date.getMonth() - (5 - i));
          return {
            month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][date.getMonth()],
            applications: 0,
            hired: 0
          };
        }),
        jobPerformance: [],
        applicationStatus: [
          { status: 'Pending', count: 0, percentage: 0, color: 'bg-yellow-500' },
          { status: 'Reviewing', count: 0, percentage: 0, color: 'bg-blue-500' },
          { status: 'Shortlisted', count: 0, percentage: 0, color: 'bg-purple-500' },
          { status: 'Interview', count: 0, percentage: 0, color: 'bg-indigo-500' },
          { status: 'Rejected', count: 0, percentage: 0, color: 'bg-red-500' },
          { status: 'Hired', count: 0, percentage: 0, color: 'bg-green-500' }
        ]
      };
      return successResponse(res, 200, 'Employer analytics fetched successfully', emptyAnalytics);
    }
    
    // Count applications by status
    let totalApplications = 0;
    let pendingCount = 0;
    let reviewingCount = 0;
    let shortlistedCount = 0;
    let interviewCount = 0;
    let rejectedCount = 0;
    let hiredCount = 0;
    
    allJobs.forEach(job => {
      if (job.applicants && Array.isArray(job.applicants)) {
        job.applicants.forEach(app => {
          totalApplications++;
          switch (app.status) {
            case 'pending':
              pendingCount++;
              break;
            case 'reviewing':
              reviewingCount++;
              break;
            case 'shortlisted':
              shortlistedCount++;
              break;
            case 'interview':
              interviewCount++;
              break;
            case 'rejected':
              rejectedCount++;
              break;
            case 'accepted':
              hiredCount++;
              break;
            default:
              pendingCount++;
          }
        });
      }
    });
    
    // Monthly data (last 6 months)
    const monthlyData = [];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthName = monthNames[date.getMonth()];
      
      let monthApplications = 0;
      let monthHired = 0;
      
      allJobs.forEach(job => {
        if (job.applicants && Array.isArray(job.applicants)) {
          job.applicants.forEach(app => {
            const appDate = new Date(app.appliedAt);
            if (appDate.getMonth() === date.getMonth() && appDate.getFullYear() === date.getFullYear()) {
              monthApplications++;
              if (app.status === 'accepted') {
                monthHired++;
              }
            }
          });
        }
      });
      
      monthlyData.push({
        month: monthName,
        applications: monthApplications,
        hired: monthHired
      });
    }
    
    // Job performance (top 5 jobs by applications)
    const jobPerformance = allJobs
      .map(job => {
        const applicationsCount = job.applicants ? job.applicants.length : 0;
        const hiredCount = job.applicants ? job.applicants.filter(app => app.status === 'accepted').length : 0;
        // Calculate mock views based on applications (views = applications * 10-15)
        const mockViews = Math.floor(applicationsCount * (10 + Math.random() * 5));
        
        return {
          _id: job._id,
          job: job.title,
          views: mockViews,
          applications: applicationsCount,
          hired: hiredCount
        };
      })
      .sort((a, b) => b.applications - a.applications)
      .slice(0, 5);
    
    // Application status distribution
    const applicationStatus = [
      { 
        status: 'Pending', 
        count: pendingCount, 
        percentage: totalApplications > 0 ? Math.round((pendingCount / totalApplications) * 100) : 0,
        color: 'bg-yellow-500' 
      },
      { 
        status: 'Reviewing', 
        count: reviewingCount, 
        percentage: totalApplications > 0 ? Math.round((reviewingCount / totalApplications) * 100) : 0,
        color: 'bg-blue-500' 
      },
      { 
        status: 'Shortlisted', 
        count: shortlistedCount, 
        percentage: totalApplications > 0 ? Math.round((shortlistedCount / totalApplications) * 100) : 0,
        color: 'bg-purple-500' 
      },
      { 
        status: 'Interview', 
        count: interviewCount, 
        percentage: totalApplications > 0 ? Math.round((interviewCount / totalApplications) * 100) : 0,
        color: 'bg-indigo-500' 
      },
      { 
        status: 'Rejected', 
        count: rejectedCount, 
        percentage: totalApplications > 0 ? Math.round((rejectedCount / totalApplications) * 100) : 0,
        color: 'bg-red-500' 
      },
      { 
        status: 'Hired', 
        count: hiredCount, 
        percentage: totalApplications > 0 ? Math.round((hiredCount / totalApplications) * 100) : 0,
        color: 'bg-green-500' 
      }
    ];
    
    // Calculate percentage changes (comparing last month to previous month)
    let lastMonthApps = 0;
    let prevMonthApps = 0;
    
    if (monthlyData.length >= 2) {
      lastMonthApps = monthlyData[monthlyData.length - 1].applications;
      prevMonthApps = monthlyData[monthlyData.length - 2].applications;
    }
    
    const applicationsChange = prevMonthApps > 0 
      ? Math.round(((lastMonthApps - prevMonthApps) / prevMonthApps) * 100)
      : 0;
    
    // Calculate total views safely
    const totalViews = jobPerformance && jobPerformance.length > 0 
      ? jobPerformance.reduce((sum, job) => sum + (job.views || 0), 0) 
      : 0;

    const analytics = {
      stats: {
        totalJobs,
        activeJobs,
        totalApplications,
        hiredCount,
        totalViews,
        applicationsChange,
        activeJobsChange: -5, // Mock value
        hiredChange: hiredCount > 0 ? 18 : 0 // Mock value
      },
      monthlyData,
      jobPerformance,
      applicationStatus
    };
    
    return successResponse(res, 200, 'Employer analytics fetched successfully', analytics);
    
  } catch (error) {
    console.error('Get employer analytics error:', error);
    console.error('Error stack:', error.stack);
    return errorResponse(res, 500, 'Failed to fetch analytics: ' + error.message);
  }
};

// @desc    Get recent applicants for employer
// @route   GET /api/jobs/employer/recent-applicants
// @access  Private (Employer)
const getRecentApplicants = async (req, res, next) => {
  try {
    const employerId = req.user.id;
    const { limit = 10 } = req.query;
    
    // Get all jobs with populated applicants
    const jobs = await Job.find({ employerId })
      .populate('applicants.candidateId', 'name email profileData skills experience')
      .sort({ postedAt: -1 });
    
    // Collect all applicants with job info
    let allApplicants = [];
    jobs.forEach(job => {
      job.applicants.forEach(applicant => {
        allApplicants.push({
          id: applicant._id,
          candidateId: applicant.candidateId?._id || applicant.candidateId,
          name: applicant.candidateId?.name || 'Unknown',
          email: applicant.candidateId?.email || '',
          phone: applicant.candidateId?.profileData?.phone || '',
          jobTitle: job.title,
          jobId: job._id,
          appliedDate: applicant.appliedAt,
          status: applicant.status,
          skills: applicant.candidateId?.skills || [],
          experience: applicant.candidateId?.experience || [],
          resumeUrl: applicant.resumeUrl,
          coverLetter: applicant.coverLetter
        });
      });
    });
    
    // Sort by application date and limit
    allApplicants.sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));
    allApplicants = allApplicants.slice(0, parseInt(limit));
    
    return successResponse(res, 200, 'Recent applicants fetched successfully', allApplicants);
    
  } catch (error) {
    console.error('Get recent applicants error:', error);
    return errorResponse(res, 500, 'Failed to fetch recent applicants');
  }
};

module.exports = {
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
};
