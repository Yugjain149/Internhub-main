const User = require('../models/User');
const Job = require('../models/Job');
const ProfileView = require('../models/ProfileView');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const path = require('path');
const fs = require('fs');

// @desc    Get candidate dashboard statistics
// @route   GET /api/candidates/stats
// @access  Private (Candidate)
const getCandidateStats = async (req, res) => {
  try {
    const candidateId = req.user.id;

    // Get all active jobs
    const allJobs = await Job.find({ status: 'active' });
    
    // Get all jobs where this candidate has applied
    const jobsWithApplications = await Job.find({
      'applicants.candidateId': candidateId
    }).populate('employerId', 'name companyName');
    
    // Calculate application statistics
    let appliedJobs = 0;
    let pendingApplications = 0;
    let interviewsScheduled = 0;
    let shortlistedApplications = 0;
    let rejectedApplications = 0;
    let acceptedApplications = 0;
    
    const recentActivityList = [];
    
    jobsWithApplications.forEach(job => {
      const application = job.applicants.find(app => 
        app.candidateId.toString() === candidateId
      );
      
      if (application) {
        appliedJobs++;
        
        // Count by status
        switch(application.status) {
          case 'pending':
            pendingApplications++;
            break;
          case 'reviewing':
            pendingApplications++;
            break;
          case 'shortlisted':
            shortlistedApplications++;
            recentActivityList.push({
              type: 'shortlist',
              message: `You were shortlisted for ${job.title} at ${job.company}`,
              timestamp: application.appliedAt
            });
            break;
          case 'interview':
            interviewsScheduled++;
            recentActivityList.push({
              type: 'interview',
              message: `Interview scheduled for ${job.title} at ${job.company}`,
              timestamp: application.appliedAt
            });
            break;
          case 'rejected':
            rejectedApplications++;
            break;
          case 'accepted':
            acceptedApplications++;
            recentActivityList.push({
              type: 'accepted',
              message: `Congratulations! You were accepted for ${job.title} at ${job.company}`,
              timestamp: application.appliedAt
            });
            break;
        }
        
        // Add application to recent activity
        recentActivityList.push({
          type: 'application',
          message: `Applied to ${job.title} at ${job.company}`,
          timestamp: application.appliedAt
        });
      }
    });
    
    // Sort recent activity by timestamp (newest first) and take top 5
    const recentActivity = recentActivityList
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 5);
    
    // Calculate profile completion
    const user = await User.findById(candidateId);
    let profileCompletion = 0;
    if (user.name) profileCompletion += 12;
    if (user.email) profileCompletion += 12;
    if (user.profileData?.phone) profileCompletion += 8;
    if (user.profileData?.location) profileCompletion += 8;
    if (user.profileData?.bio || user.summary) profileCompletion += 10;
    if (user.skills && user.skills.length > 0) profileCompletion += 15;
    if (user.experience && user.experience.length > 0) profileCompletion += 15;
    if (user.education && user.education.length > 0) profileCompletion += 10;
    if (user.projects && user.projects.length > 0) profileCompletion += 5;
    if (user.certifications && user.certifications.length > 0) profileCompletion += 5;

    const stats = {
      appliedJobs,
      profileViews: 0, // Will implement view tracking later
      pendingApplications,
      interviewsScheduled,
      shortlistedApplications,
      rejectedApplications,
      acceptedApplications,
      totalJobs: allJobs.length,
      profileCompletion,
      recentActivity,
    };

    return successResponse(res, 200, 'Candidate statistics fetched successfully', stats);
  } catch (error) {
    console.error('Get candidate stats error:', error);
    return errorResponse(res, 500, 'Failed to fetch candidate statistics');
  }
};

// @desc    Get candidate profile
// @route   GET /api/candidates/profile
// @access  Private (Candidate)
const getCandidateProfile = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const user = await User.findById(candidateId).select('-password');

    if (!user) {
      return errorResponse(res, 404, 'Candidate profile not found');
    }

    return successResponse(res, 200, 'Candidate profile fetched successfully', user);
  } catch (error) {
    console.error('Get candidate profile error:', error);
    return errorResponse(res, 500, 'Failed to fetch candidate profile');
  }
};

// @desc    Update candidate profile
// @route   PUT /api/candidates/profile
// @access  Private (Candidate)
const updateCandidateProfile = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const updates = { ...req.body };

    // Remove fields that should not be updated directly
    delete updates.password;
    delete updates.email;
    delete updates.role;
    delete updates._id;
    delete updates.createdAt;
    delete updates.updatedAt;

    const user = await User.findByIdAndUpdate(
      candidateId,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return errorResponse(res, 404, 'Candidate profile not found');
    }

    return successResponse(res, 200, 'Profile updated successfully', user);
  } catch (error) {
    console.error('Update candidate profile error:', error);

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return errorResponse(res, 400, messages.join(', '));
    }

    return errorResponse(res, 500, 'Failed to update profile');
  }
};

// @desc    Add education entry
// @route   POST /api/candidates/profile/education
// @access  Private (Candidate)
const addEducation = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const educationData = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    user.education.push(educationData);
    await user.save();

    return successResponse(res, 201, 'Education added successfully', user.education);
  } catch (error) {
    console.error('Add education error:', error);
    return errorResponse(res, 500, 'Failed to add education');
  }
};

// @desc    Update education entry
// @route   PUT /api/candidates/profile/education/:eduId
// @access  Private (Candidate)
const updateEducation = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { eduId } = req.params;
    const updates = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    const eduIndex = user.education.findIndex(edu => edu._id.toString() === eduId);
    if (eduIndex === -1) {
      return errorResponse(res, 404, 'Education entry not found');
    }

    Object.assign(user.education[eduIndex], updates);
    await user.save();

    return successResponse(res, 200, 'Education updated successfully', user.education);
  } catch (error) {
    console.error('Update education error:', error);
    return errorResponse(res, 500, 'Failed to update education');
  }
};

// @desc    Delete education entry
// @route   DELETE /api/candidates/profile/education/:eduId
// @access  Private (Candidate)
const deleteEducation = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { eduId } = req.params;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    user.education = user.education.filter(edu => edu._id.toString() !== eduId);
    await user.save();

    return successResponse(res, 200, 'Education deleted successfully', user.education);
  } catch (error) {
    console.error('Delete education error:', error);
    return errorResponse(res, 500, 'Failed to delete education');
  }
};

// @desc    Add experience entry
// @route   POST /api/candidates/profile/experience
// @access  Private (Candidate)
const addExperience = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const experienceData = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    user.experience.push(experienceData);
    await user.save();

    return successResponse(res, 201, 'Experience added successfully', user.experience);
  } catch (error) {
    console.error('Add experience error:', error);
    return errorResponse(res, 500, 'Failed to add experience');
  }
};

// @desc    Update experience entry
// @route   PUT /api/candidates/profile/experience/:expId
// @access  Private (Candidate)
const updateExperience = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { expId } = req.params;
    const updates = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    const expIndex = user.experience.findIndex(exp => exp._id.toString() === expId);
    if (expIndex === -1) {
      return errorResponse(res, 404, 'Experience entry not found');
    }

    Object.assign(user.experience[expIndex], updates);
    await user.save();

    return successResponse(res, 200, 'Experience updated successfully', user.experience);
  } catch (error) {
    console.error('Update experience error:', error);
    return errorResponse(res, 500, 'Failed to update experience');
  }
};

// @desc    Delete experience entry
// @route   DELETE /api/candidates/profile/experience/:expId
// @access  Private (Candidate)
const deleteExperience = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { expId } = req.params;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    user.experience = user.experience.filter(exp => exp._id.toString() !== expId);
    await user.save();

    return successResponse(res, 200, 'Experience deleted successfully', user.experience);
  } catch (error) {
    console.error('Delete experience error:', error);
    return errorResponse(res, 500, 'Failed to delete experience');
  }
};

// @desc    Add project entry
// @route   POST /api/candidates/profile/projects
// @access  Private (Candidate)
const addProject = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const projectData = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    user.projects.push(projectData);
    await user.save();

    return successResponse(res, 201, 'Project added successfully', user.projects);
  } catch (error) {
    console.error('Add project error:', error);
    return errorResponse(res, 500, 'Failed to add project');
  }
};

// @desc    Update project entry
// @route   PUT /api/candidates/profile/projects/:projId
// @access  Private (Candidate)
const updateProject = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { projId } = req.params;
    const updates = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    const projIndex = user.projects.findIndex(proj => proj._id.toString() === projId);
    if (projIndex === -1) {
      return errorResponse(res, 404, 'Project entry not found');
    }

    Object.assign(user.projects[projIndex], updates);
    await user.save();

    return successResponse(res, 200, 'Project updated successfully', user.projects);
  } catch (error) {
    console.error('Update project error:', error);
    return errorResponse(res, 500, 'Failed to update project');
  }
};

// @desc    Delete project entry
// @route   DELETE /api/candidates/profile/projects/:projId
// @access  Private (Candidate)
const deleteProject = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { projId } = req.params;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    user.projects = user.projects.filter(proj => proj._id.toString() !== projId);
    await user.save();

    return successResponse(res, 200, 'Project deleted successfully', user.projects);
  } catch (error) {
    console.error('Delete project error:', error);
    return errorResponse(res, 500, 'Failed to delete project');
  }
};

// @desc    Get single application details
// @route   GET /api/candidates/applications/:applicationId
// @access  Private (Candidate)
const getApplicationById = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { applicationId } = req.params;

    // Find job with this application
    const job = await Job.findOne({
      'applicants._id': applicationId,
      'applicants.candidateId': candidateId
    }).populate('employerId', 'name companyName companyLogoUrl email phone profileData');

    if (!job) {
      return errorResponse(res, 404, 'Application not found');
    }

    const application = job.applicants.find(app => 
      app._id.toString() === applicationId
    );

    if (!application) {
      return errorResponse(res, 404, 'Application not found');
    }

    // Format salary
    let salaryStr = 'Not specified';
    if (job.salary && job.salary.min && job.salary.max) {
      const currency = job.salary.currency === 'INR' ? '₹' : '$';
      if (job.type === 'Internship') {
        salaryStr = `${currency}${job.salary.min}/month`;
      } else {
        salaryStr = `${currency}${job.salary.min}-${job.salary.max} LPA`;
      }
    }

    // Build detailed response
    const applicationDetails = {
      id: application._id,
      jobId: job._id,
      jobTitle: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      salary: salaryStr,
      description: job.description,
      requirements: job.requirements,
      skills: job.skills,
      benefits: job.benefits,
      appliedDate: application.appliedAt,
      status: application.status,
      resumeUrl: application.resumeUrl,
      coverLetter: application.coverLetter,
      statusHistory: [
        {
          status: 'pending',
          date: application.appliedAt,
          message: 'Application submitted successfully'
        }
      ],
      employerInfo: {
        id: job.employerId?._id,
        name: job.employerId?.name || job.company,
        companyName: job.employerId?.companyName || job.company,
        email: job.employerId?.email,
        phone: job.employerId?.phone,
        logo: job.employerId?.companyLogoUrl,
        location: job.employerId?.profileData?.location
      }
    };

    return successResponse(res, 200, 'Application details fetched successfully', applicationDetails);
  } catch (error) {
    console.error('Get application details error:', error);
    return errorResponse(res, 500, 'Failed to fetch application details');
  }
};

// @desc    Get candidate applications
// @route   GET /api/candidates/applications
// @access  Private (Candidate)
const getCandidateApplications = async (req, res) => {
  try {
    console.log('📋 Get Applications Request:');
    console.log('  - User ID:', req.user?.id);
    console.log('  - User Role:', req.user?.role);
    console.log('  - Query Params:', req.query);
    
    const candidateId = req.user.id;
    const { 
      status, 
      page = 1, 
      limit = 10,
      sortBy = 'appliedDate',
      sortOrder = 'desc',
      search = ''
    } = req.query;

    // Build query to find jobs where candidate has applied
    const query = {
      'applicants.candidateId': candidateId
    };

    // Add search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }

    // Get jobs with applications
    const jobsWithApplications = await Job.find(query)
      .populate('employerId', 'name companyName companyLogoUrl email')
      .sort({ 'applicants.appliedAt': -1 });

    // Extract and format applications
    let applications = [];
    jobsWithApplications.forEach(job => {
      const application = job.applicants.find(app => 
        app.candidateId.toString() === candidateId
      );
      
      if (application) {
        // Format salary
        let salaryStr = 'Not specified';
        let salaryMin = 0;
        let salaryMax = 0;
        if (job.salary && job.salary.min && job.salary.max) {
          salaryMin = job.salary.min;
          salaryMax = job.salary.max;
          const currency = job.salary.currency === 'INR' ? '₹' : '$';
          if (job.type === 'Internship') {
            salaryStr = `${currency}${job.salary.min}/month`;
          } else {
            salaryStr = `${currency}${job.salary.min}-${job.salary.max} LPA`;
          }
        }

        // Calculate days since applied
        const daysSinceApplied = Math.floor(
          (new Date() - new Date(application.appliedAt)) / (1000 * 60 * 60 * 24)
        );
        let lastUpdate = 'Just now';
        if (daysSinceApplied === 0) lastUpdate = 'Today';
        else if (daysSinceApplied === 1) lastUpdate = '1 day ago';
        else if (daysSinceApplied < 7) lastUpdate = `${daysSinceApplied} days ago`;
        else if (daysSinceApplied < 30) lastUpdate = `${Math.floor(daysSinceApplied / 7)} weeks ago`;
        else lastUpdate = `${Math.floor(daysSinceApplied / 30)} months ago`;

        applications.push({
          id: application._id,
          jobId: job._id,
          jobTitle: job.title,
          company: job.company,
          location: job.location,
          appliedDate: application.appliedAt,
          status: application.status,
          salary: salaryStr,
          salaryMin,
          salaryMax,
          type: job.type,
          lastUpdate,
          daysSinceApplied,
          resumeUrl: application.resumeUrl,
          coverLetter: application.coverLetter,
          description: job.description,
          requirements: job.requirements,
          skills: job.skills,
          employerInfo: {
            id: job.employerId?._id,
            name: job.employerId?.name || job.company,
            companyName: job.employerId?.companyName || job.company,
            email: job.employerId?.email,
            logo: job.employerId?.companyLogoUrl
          }
        });
      }
    });

    // Filter by status if provided
    if (status && status !== 'all') {
      applications = applications.filter((app) => app.status === status);
    }

    // Sorting
    applications.sort((a, b) => {
      let compareA, compareB;
      
      switch (sortBy) {
        case 'appliedDate':
          compareA = new Date(a.appliedDate).getTime();
          compareB = new Date(b.appliedDate).getTime();
          break;
        case 'company':
          compareA = a.company.toLowerCase();
          compareB = b.company.toLowerCase();
          break;
        case 'salary':
          compareA = a.salaryMax;
          compareB = b.salaryMax;
          break;
        case 'status':
          compareA = a.status;
          compareB = b.status;
          break;
        default:
          compareA = new Date(a.appliedDate).getTime();
          compareB = new Date(b.appliedDate).getTime();
      }
      
      if (sortOrder === 'asc') {
        return compareA > compareB ? 1 : -1;
      } else {
        return compareA < compareB ? 1 : -1;
      }
    });

    // Calculate stats
    const stats = {
      total: applications.length,
      pending: applications.filter(app => app.status === 'pending').length,
      reviewing: applications.filter(app => app.status === 'reviewing').length,
      shortlisted: applications.filter(app => app.status === 'shortlisted').length,
      interview: applications.filter(app => app.status === 'interview').length,
      rejected: applications.filter(app => app.status === 'rejected').length,
      accepted: applications.filter(app => app.status === 'accepted').length,
    };

    // Pagination
    const skip = (page - 1) * limit;
    const totalApplications = applications.length;
    const paginatedApplications = applications.slice(skip, skip + parseInt(limit));

    const pagination = {
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
      totalApplications,
      totalPages: Math.ceil(totalApplications / limit),
      hasNextPage: page * limit < totalApplications,
      hasPrevPage: page > 1
    };

    return successResponse(
      res,
      200,
      'Applications fetched successfully',
      {
        applications: paginatedApplications,
        stats,
        pagination
      }
    );
  } catch (error) {
    console.error('Get candidate applications error:', error);
    return errorResponse(res, 500, 'Failed to fetch applications');
  }
};

// @desc    Get recommended jobs for candidate
// @route   GET /api/candidates/recommended-jobs
// @access  Private (Candidate)
const getRecommendedJobs = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { limit = 10 } = req.query;

    // Get candidate profile to match skills
    const user = await User.findById(candidateId);

    // Find jobs matching candidate's skills (basic recommendation)
    let query = { status: 'active' };

    if (user.skills && user.skills.length > 0) {
      // Match jobs that have any of the candidate's skills in requirements
      query.skills = { $in: user.skills };
    }

    const jobs = await Job.find(query)
      .sort({ postedAt: -1 })
      .limit(parseInt(limit))
      .populate('employerId', 'name companyName companyLogoUrl');

    return successResponse(res, 200, 'Recommended jobs fetched successfully', jobs);
  } catch (error) {
    console.error('Get recommended jobs error:', error);
    return errorResponse(res, 500, 'Failed to fetch recommended jobs');
  }
};

// @desc    Get profile analytics
// @route   GET /api/candidates/analytics
// @access  Private (Candidate)
const getProfileAnalytics = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { days = 30 } = req.query;
    
    // Get profile view statistics
    const viewStats = await ProfileView.getViewStats(candidateId, parseInt(days));
    
    // Get all jobs where candidate has applied
    const jobsWithApplications = await Job.find({
      'applicants.candidateId': candidateId
    });

    // Calculate application statistics
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const twoWeeksAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
    
    let applicationResponses = 0;
    let responsesThisWeek = 0;
    let responsesLastWeek = 0;
    
    jobsWithApplications.forEach(job => {
      const application = job.applicants.find(app => 
        app.candidateId.toString() === candidateId
      );
      
      if (application && application.status !== 'pending') {
        applicationResponses++;
        const appliedDate = new Date(application.appliedAt);
        
        if (appliedDate >= oneWeekAgo) {
          responsesThisWeek++;
        } else if (appliedDate >= twoWeeksAgo) {
          responsesLastWeek++;
        }
      }
    });

    // Calculate trends
    const calculateTrend = (current, previous) => {
      if (previous === 0) return current > 0 ? '+100%' : '0%';
      const change = ((current - previous) / previous * 100).toFixed(1);
      return change > 0 ? `+${change}%` : `${change}%`;
    };

    // Format views timeline
    const viewsTimeline = viewStats.viewsTimeline.map(item => ({
      date: item._id,
      views: item.count
    }));

    // Format views by role
    const viewsByRole = viewStats.viewsByRole.map(item => ({
      role: item._id || 'Other',
      count: item.count
    }));

    // Format top companies
    const topCompanies = viewStats.topCompanies.map(item => ({
      name: item._id,
      views: item.count
    }));

    // Calculate profile strength
    const user = await User.findById(candidateId);
    const profileStrength = calculateProfileStrength(user);

    // Calculate skills match (mock for now - can be enhanced)
    const skillsMatch = user.skills ? user.skills.slice(0, 6).map(skill => ({
      skill,
      demand: Math.floor(Math.random() * 30) + 70, // Mock demand 70-100
      yourLevel: Math.floor(Math.random() * 20) + 70, // Mock level 70-90
      jobs: Math.floor(Math.random() * 30) + 15 // Mock job count 15-45
    })) : [];
    
    // Generate application timeline
    const applicationTimeline = generateApplicationTimeline(candidateId, jobsWithApplications);
    
    // Generate status distribution
    let statusDistribution = [
      { name: 'Pending', value: 0, color: '#3B82F6' },
      { name: 'Reviewing', value: 0, color: '#60A5FA' },
      { name: 'Shortlisted', value: 0, color: '#10B981' },
      { name: 'Interview', value: 0, color: '#F59E0B' },
      { name: 'Rejected', value: 0, color: '#EF4444' },
      { name: 'Accepted', value: 0, color: '#8B5CF6' }
    ];
    
    jobsWithApplications.forEach(job => {
      const application = job.applicants.find(app => 
        app.candidateId.toString() === candidateId
      );
      if (application) {
        const statusIndex = {
          'pending': 0,
          'reviewing': 1,
          'shortlisted': 2,
          'interview': 3,
          'rejected': 4,
          'accepted': 5
        }[application.status];
        
        if (statusIndex !== undefined) {
          statusDistribution[statusIndex].value++;
        }
      }
    });
    
    // Filter out statuses with 0 value
    statusDistribution = statusDistribution.filter(item => item.value > 0);
    
    // Generate weekly achievements
    const weeklyAchievements = generateWeeklyAchievements(candidateId, jobsWithApplications, viewStats);
    
    // Calculate total applications
    const totalApplications = jobsWithApplications.length;
    
    // Calculate interviews scheduled
    const interviewsScheduled = jobsWithApplications.filter(job => {
      const application = job.applicants.find(app => 
        app.candidateId.toString() === candidateId
      );
      return application && application.status === 'interview';
    }).length;
    
    // Calculate response rate
    const responseRate = totalApplications > 0 
      ? Math.round((applicationResponses / totalApplications) * 100) 
      : 0;

    const analytics = {
      profileViews: {
        total: viewStats.totalViews,
        unique: viewStats.uniqueViewers,
        thisWeek: viewsTimeline.slice(-7).reduce((sum, day) => sum + day.views, 0),
        lastWeek: viewsTimeline.slice(-14, -7).reduce((sum, day) => sum + day.views, 0),
        trend: calculateTrend(
          viewsTimeline.slice(-7).reduce((sum, day) => sum + day.views, 0),
          viewsTimeline.slice(-14, -7).reduce((sum, day) => sum + day.views, 0)
        ),
      },
      applicationResponses: {
        total: applicationResponses,
        thisWeek: responsesThisWeek,
        lastWeek: responsesLastWeek,
        trend: calculateTrend(responsesThisWeek, responsesLastWeek),
      },
      totalApplications: {
        count: totalApplications,
        thisWeek: applicationTimeline.length > 0 ? applicationTimeline[applicationTimeline.length - 1].applications : 0,
        trend: applicationTimeline.length > 1 
          ? calculateTrend(
              applicationTimeline[applicationTimeline.length - 1].applications,
              applicationTimeline[applicationTimeline.length - 2]?.applications || 0
            )
          : '+0%'
      },
      interviewsScheduled: {
        count: interviewsScheduled,
        trend: '+0%' // Can be calculated if we track historical data
      },
      responseRate: {
        percentage: responseRate,
        trend: '+0%' // Can be calculated if we track historical data
      },
      viewsByRole,
      topCompanies,
      viewsTimeline,
      profileStrength,
      skillsMatch,
      weeklyActivity: generateWeeklyActivity(candidateId, jobsWithApplications),
      applicationTimeline,
      statusDistribution,
      weeklyAchievements,
    };

    return successResponse(res, 200, 'Profile analytics fetched successfully', analytics);
  } catch (error) {
    console.error('Get profile analytics error:', error);
    return errorResponse(res, 500, 'Failed to fetch profile analytics');
  }
};

// Helper function to calculate profile strength
const calculateProfileStrength = (user) => {
  const categories = [
    { name: 'Basic Info', score: 0, maxScore: 100 },
    { name: 'Skills', score: 0, maxScore: 100 },
    { name: 'Education', score: 0, maxScore: 100 },
    { name: 'Experience', score: 0, maxScore: 100 },
    { name: 'Projects', score: 0, maxScore: 100 },
    { name: 'Profile Quality', score: 0, maxScore: 100 },
  ];

  // Basic Info
  if (user.name) categories[0].score += 25;
  if (user.email) categories[0].score += 25;
  if (user.profileData?.phone) categories[0].score += 25;
  if (user.profileData?.location) categories[0].score += 25;

  // Skills
  if (user.skills && user.skills.length > 0) {
    categories[1].score = Math.min(100, user.skills.length * 15);
  }

  // Education
  if (user.education && user.education.length > 0) {
    categories[2].score = Math.min(100, user.education.length * 50);
  }

  // Experience
  if (user.experience && user.experience.length > 0) {
    categories[3].score = Math.min(100, user.experience.length * 35);
  }

  // Projects
  if (user.projects && user.projects.length > 0) {
    categories[4].score = Math.min(100, user.projects.length * 30);
  }

  // Profile Quality
  if (user.summary) categories[5].score += 20;
  if (user.resumeUrl) categories[5].score += 20;
  if (user.socialLinks?.linkedin) categories[5].score += 20;
  if (user.socialLinks?.github) categories[5].score += 20;
  if (user.certifications && user.certifications.length > 0) categories[5].score += 20;

  return categories.map(cat => ({
    category: cat.name,
    score: cat.score
  }));
};

// Helper function to generate weekly activity
const generateWeeklyActivity = (candidateId, jobsWithApplications) => {
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const today = new Date();
  const weekActivity = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dayIndex = (date.getDay() + 6) % 7; // Convert Sunday=0 to Monday=0
    
    // Count applications for this day
    let applications = 0;
    let jobViews = 0;
    
    jobsWithApplications.forEach(job => {
      const application = job.applicants.find(app => 
        app.candidateId.toString() === candidateId
      );
      if (application) {
        const appliedDate = new Date(application.appliedAt);
        if (appliedDate.toDateString() === date.toDateString()) {
          applications++;
        }
      }
    });
    
    // Simulate job views (can be tracked with real implementation later)
    jobViews = applications * Math.floor(Math.random() * 3 + 2); // 2-5 views per application

    weekActivity.push({
      day: weekDays[dayIndex],
      applications,
      profileUpdates: i === 0 ? 1 : 0, // Current day has profile update
      jobViews
    });
  }

  return weekActivity;
};

// Helper function to generate weekly achievements
const generateWeeklyAchievements = (candidateId, jobsWithApplications, viewStats) => {
  const achievements = [];
  const now = new Date();
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  
  // Count applications this week
  let applicationsThisWeek = 0;
  let interviewsThisWeek = 0;
  let shortlistedThisWeek = 0;
  
  jobsWithApplications.forEach(job => {
    const application = job.applicants.find(app => 
      app.candidateId.toString() === candidateId
    );
    if (application) {
      const appliedDate = new Date(application.appliedAt);
      if (appliedDate >= oneWeekAgo) {
        applicationsThisWeek++;
        
        if (application.status === 'interview') {
          interviewsThisWeek++;
        } else if (application.status === 'shortlisted') {
          shortlistedThisWeek++;
        }
      }
    }
  });
  
  // Profile views this week
  const viewsThisWeek = viewStats.viewsTimeline
    .filter(item => new Date(item._id) >= oneWeekAgo)
    .reduce((sum, item) => sum + item.count, 0);
  
  // Generate achievements
  if (applicationsThisWeek > 0) {
    achievements.push({
      title: `${applicationsThisWeek} Applications Submitted`,
      description: `You applied to ${applicationsThisWeek} job${applicationsThisWeek > 1 ? 's' : ''} this week`,
      icon: 'briefcase',
      color: 'blue',
      date: now.toISOString()
    });
  }
  
  if (interviewsThisWeek > 0) {
    achievements.push({
      title: `${interviewsThisWeek} Interview${interviewsThisWeek > 1 ? 's' : ''} Scheduled`,
      description: 'Great progress! Keep preparing for your interviews',
      icon: 'calendar',
      color: 'green',
      date: now.toISOString()
    });
  }
  
  if (shortlistedThisWeek > 0) {
    achievements.push({
      title: `Shortlisted ${shortlistedThisWeek} Time${shortlistedThisWeek > 1 ? 's' : ''}`,
      description: 'Employers are interested in your profile',
      icon: 'star',
      color: 'yellow',
      date: now.toISOString()
    });
  }
  
  if (viewsThisWeek >= 10) {
    achievements.push({
      title: `${viewsThisWeek} Profile Views`,
      description: 'Your profile is getting great visibility',
      icon: 'eye',
      color: 'purple',
      date: now.toISOString()
    });
  }
  
  // If no achievements, add motivational message
  if (achievements.length === 0) {
    achievements.push({
      title: 'Start Your Week Strong',
      description: 'Apply to jobs and update your profile to boost visibility',
      icon: 'target',
      color: 'blue',
      date: now.toISOString()
    });
  }
  
  return achievements;
};

// Helper function to generate application timeline for charts
const generateApplicationTimeline = (candidateId, jobsWithApplications) => {
  const timeline = [];
  const monthsData = {};
  
  jobsWithApplications.forEach(job => {
    const application = job.applicants.find(app => 
      app.candidateId.toString() === candidateId
    );
    if (application) {
      const date = new Date(application.appliedAt);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!monthsData[monthKey]) {
        monthsData[monthKey] = {
          month: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
          applications: 0,
          interviews: 0,
          offers: 0
        };
      }
      
      monthsData[monthKey].applications++;
      
      if (application.status === 'interview') {
        monthsData[monthKey].interviews++;
      } else if (application.status === 'accepted') {
        monthsData[monthKey].offers++;
      }
    }
  });
  
  // Convert to array and sort by date
  const sortedTimeline = Object.entries(monthsData)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([_, data]) => data);
  
  // Return last 6 months
  return sortedTimeline.slice(-6);
};

// @desc    Save resume data
// @route   POST /api/candidates/resume
// @access  Private (Candidate)
const saveResume = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { template, resumeData, fileName } = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    // Add new resume to saved resumes
    user.savedResumes.push({
      template: template || 'modern',
      resumeData,
      fileName: fileName || `Resume_${Date.now()}`,
      generatedAt: new Date()
    });

    await user.save();

    const savedResume = user.savedResumes[user.savedResumes.length - 1];
    return successResponse(res, 201, 'Resume saved successfully', savedResume);
  } catch (error) {
    console.error('Save resume error:', error);
    return errorResponse(res, 500, 'Failed to save resume');
  }
};

// @desc    Get all saved resumes
// @route   GET /api/candidates/resume
// @access  Private (Candidate)
const getSavedResumes = async (req, res) => {
  try {
    const candidateId = req.user.id;

    const user = await User.findById(candidateId).select('savedResumes');
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    return successResponse(res, 200, 'Saved resumes fetched successfully', user.savedResumes);
  } catch (error) {
    console.error('Get saved resumes error:', error);
    return errorResponse(res, 500, 'Failed to fetch saved resumes');
  }
};

// @desc    Get specific resume by ID
// @route   GET /api/candidates/resume/:resumeId
// @access  Private (Candidate)
const getResumeById = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { resumeId } = req.params;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    const resume = user.savedResumes.id(resumeId);
    if (!resume) {
      return errorResponse(res, 404, 'Resume not found');
    }

    return successResponse(res, 200, 'Resume fetched successfully', resume);
  } catch (error) {
    console.error('Get resume error:', error);
    return errorResponse(res, 500, 'Failed to fetch resume');
  }
};

// @desc    Update saved resume
// @route   PUT /api/candidates/resume/:resumeId
// @access  Private (Candidate)
const updateResume = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { resumeId } = req.params;
    const updates = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    const resumeIndex = user.savedResumes.findIndex(r => r._id.toString() === resumeId);
    if (resumeIndex === -1) {
      return errorResponse(res, 404, 'Resume not found');
    }

    // Update allowed fields
    if (updates.template) user.savedResumes[resumeIndex].template = updates.template;
    if (updates.resumeData) user.savedResumes[resumeIndex].resumeData = updates.resumeData;
    if (updates.fileName) user.savedResumes[resumeIndex].fileName = updates.fileName;
    
    await user.save();

    return successResponse(res, 200, 'Resume updated successfully', user.savedResumes[resumeIndex]);
  } catch (error) {
    console.error('Update resume error:', error);
    return errorResponse(res, 500, 'Failed to update resume');
  }
};

// @desc    Delete saved resume
// @route   DELETE /api/candidates/resume/:resumeId
// @access  Private (Candidate)
const deleteResume = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { resumeId } = req.params;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    user.savedResumes = user.savedResumes.filter(r => r._id.toString() !== resumeId);
    await user.save();

    return successResponse(res, 200, 'Resume deleted successfully', { resumeId });
  } catch (error) {
    console.error('Delete resume error:', error);
    return errorResponse(res, 500, 'Failed to delete resume');
  }
};

// @desc    Generate resume data from profile
// @route   GET /api/candidates/resume/generate
// @access  Private (Candidate)
const generateResumeFromProfile = async (req, res) => {
  try {
    const candidateId = req.user.id;

    const user = await User.findById(candidateId).select('-password');
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    // Generate resume data from user profile
    const resumeData = {
      // Personal Info
      name: user.name || '',
      email: user.email || '',
      phone: user.profileData?.phone || '',
      location: user.profileData?.location || '',
      linkedin: user.socialLinks?.linkedin || '',
      github: user.socialLinks?.github || '',
      website: user.socialLinks?.portfolio || '',
      
      // Professional Summary
      summary: user.summary || '',
      
      // Education
      education: user.education || [],
      
      // Experience
      experience: user.experience || [],
      
      // Skills
      technicalSkills: user.skills ? user.skills.join(', ') : '',
      softSkills: '',
      
      // Projects
      projects: user.projects || [],
      
      // Certifications
      certifications: user.certifications ? user.certifications.map(cert => 
        `${cert.name}${cert.issuer ? ` - ${cert.issuer}` : ''}${cert.issueDate ? ` (${cert.issueDate})` : ''}`
      ).join('\n') : '',
      
      // Languages
      languages: user.languages ? user.languages.map(lang => 
        `${lang.name} (${lang.proficiency})`
      ).join(', ') : '',
    };

    return successResponse(res, 200, 'Resume data generated from profile', resumeData);
  } catch (error) {
    console.error('Generate resume error:', error);
    return errorResponse(res, 500, 'Failed to generate resume');
  }
};

// @desc    Add certification entry
// @route   POST /api/candidates/profile/certifications
// @access  Private (Candidate)
const addCertification = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const certificationData = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    user.certifications.push(certificationData);
    await user.save();

    return successResponse(res, 201, 'Certification added successfully', user.certifications);
  } catch (error) {
    console.error('Add certification error:', error);
    return errorResponse(res, 500, 'Failed to add certification');
  }
};

// @desc    Update certification entry
// @route   PUT /api/candidates/profile/certifications/:certId
// @access  Private (Candidate)
const updateCertification = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { certId } = req.params;
    const updates = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    const certIndex = user.certifications.findIndex(cert => cert._id.toString() === certId);
    if (certIndex === -1) {
      return errorResponse(res, 404, 'Certification entry not found');
    }

    Object.assign(user.certifications[certIndex], updates);
    await user.save();

    return successResponse(res, 200, 'Certification updated successfully', user.certifications);
  } catch (error) {
    console.error('Update certification error:', error);
    return errorResponse(res, 500, 'Failed to update certification');
  }
};

// @desc    Delete certification entry
// @route   DELETE /api/candidates/profile/certifications/:certId
// @access  Private (Candidate)
const deleteCertification = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { certId } = req.params;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    user.certifications = user.certifications.filter(cert => cert._id.toString() !== certId);
    await user.save();

    return successResponse(res, 200, 'Certification deleted successfully', user.certifications);
  } catch (error) {
    console.error('Delete certification error:', error);
    return errorResponse(res, 500, 'Failed to delete certification');
  }
};

// @desc    Add language entry
// @route   POST /api/candidates/profile/languages
// @access  Private (Candidate)
const addLanguage = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const languageData = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    user.languages.push(languageData);
    await user.save();

    return successResponse(res, 201, 'Language added successfully', user.languages);
  } catch (error) {
    console.error('Add language error:', error);
    return errorResponse(res, 500, 'Failed to add language');
  }
};

// @desc    Update language entry
// @route   PUT /api/candidates/profile/languages/:langId
// @access  Private (Candidate)
const updateLanguage = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { langId } = req.params;
    const updates = req.body;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    const langIndex = user.languages.findIndex(lang => lang._id.toString() === langId);
    if (langIndex === -1) {
      return errorResponse(res, 404, 'Language entry not found');
    }

    Object.assign(user.languages[langIndex], updates);
    await user.save();

    return successResponse(res, 200, 'Language updated successfully', user.languages);
  } catch (error) {
    console.error('Update language error:', error);
    return errorResponse(res, 500, 'Failed to update language');
  }
};

// @desc    Delete language entry
// @route   DELETE /api/candidates/profile/languages/:langId
// @access  Private (Candidate)
const deleteLanguage = async (req, res) => {
  try {
    const candidateId = req.user.id;
    const { langId } = req.params;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    user.languages = user.languages.filter(lang => lang._id.toString() !== langId);
    await user.save();

    return successResponse(res, 200, 'Language deleted successfully', user.languages);
  } catch (error) {
    console.error('Delete language error:', error);
    return errorResponse(res, 500, 'Failed to delete language');
  }
};

// @desc    Upload profile image
// @route   POST /api/candidates/profile/image
// @access  Private (Candidate)
const uploadProfileImage = async (req, res) => {
  try {
    const candidateId = req.user.id;

    if (!req.file) {
      return errorResponse(res, 400, 'No file uploaded');
    }

    const user = await User.findById(candidateId);
    if (!user) {
      // Delete uploaded file if user not found
      fs.unlinkSync(req.file.path);
      return errorResponse(res, 404, 'User not found');
    }

    // Delete old profile image if exists
    if (user.profileImage) {
      const oldImagePath = path.join(__dirname, '..', user.profileImage);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    // Update user with new image path
    const imageUrl = `/uploads/profile-images/${req.file.filename}`;
    user.profileImage = imageUrl;
    await user.save();

    return successResponse(res, 200, 'Profile image uploaded successfully', {
      profileImage: imageUrl
    });
  } catch (error) {
    console.error('Upload profile image error:', error);
    // Delete uploaded file on error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    return errorResponse(res, 500, 'Failed to upload profile image');
  }
};

// @desc    Delete profile image
// @route   DELETE /api/candidates/profile/image
// @access  Private (Candidate)
const deleteProfileImage = async (req, res) => {
  try {
    const candidateId = req.user.id;

    const user = await User.findById(candidateId);
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }

    // Delete image file if exists
    if (user.profileImage) {
      const imagePath = path.join(__dirname, '..', user.profileImage);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    user.profileImage = null;
    await user.save();

    return successResponse(res, 200, 'Profile image deleted successfully');
  } catch (error) {
    console.error('Delete profile image error:', error);
    return errorResponse(res, 500, 'Failed to delete profile image');
  }
};

module.exports = {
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
};
