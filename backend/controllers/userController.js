const User = require('../models/User');
const { successResponse, errorResponse } = require('../utils/responseHandler');

// @desc    Get all users with filters and pagination
// @route   GET /api/users
// @access  Private (Admin)
const getAllUsers = async (req, res) => {
  try {
    const { role, search, page = 1, limit = 10, isActive } = req.query;
    
    const query = {};
    
    // Filter by role
    if (role) {
      query.role = role;
    }
    
    // Filter by active status
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }
    
    // Search by name or email
    if (search) {
      query.$or = [
        { name: new RegExp(search, 'i') },
        { email: new RegExp(search, 'i') }
      ];
    }
    
    const skip = (page - 1) * limit;
    const totalUsers = await User.countDocuments(query);
    
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const pagination = {
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
      totalUsers,
      totalPages: Math.ceil(totalUsers / limit)
    };
    
    return successResponse(res, 200, 'Users fetched successfully', users, pagination);
    
  } catch (error) {
    console.error('Get all users error:', error);
    return errorResponse(res, 500, 'Failed to fetch users');
  }
};

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }
    
    // If not admin, users can only view their own profile or public profiles
    if (req.user.role !== 'admin' && req.user.id !== req.params.id) {
      // Check if profile is public for candidates
      if (user.role === 'candidate' && !user.visibilitySettings?.profilePublic) {
        return errorResponse(res, 403, 'This profile is private');
      }
    }
    
    return successResponse(res, 200, 'User fetched successfully', user);
    
  } catch (error) {
    console.error('Get user by ID error:', error);
    
    if (error.kind === 'ObjectId') {
      return errorResponse(res, 400, 'Invalid user ID format');
    }
    
    return errorResponse(res, 500, 'Failed to fetch user');
  }
};

// @desc    Update user status (activate/deactivate)
// @route   PUT /api/users/:id/status
// @access  Private (Admin)
const updateUserStatus = async (req, res) => {
  try {
    const { isActive } = req.body;
    
    if (typeof isActive !== 'boolean') {
      return errorResponse(res, 400, 'isActive must be a boolean value');
    }
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive },
      { new: true }
    ).select('-password');
    
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }
    
    const message = isActive ? 'User activated successfully' : 'User deactivated successfully';
    
    return successResponse(res, 200, message, user);
    
  } catch (error) {
    console.error('Update user status error:', error);
    return errorResponse(res, 500, 'Failed to update user status');
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private (Admin)
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }
    
    // Prevent deleting admin users
    if (user.role === 'admin') {
      return errorResponse(res, 403, 'Cannot delete admin users');
    }
    
    await user.deleteOne();
    
    return successResponse(res, 200, 'User deleted successfully');
    
  } catch (error) {
    console.error('Delete user error:', error);
    return errorResponse(res, 500, 'Failed to delete user');
  }
};

// @desc    Get user statistics (for admin dashboard)
// @route   GET /api/users/stats
// @access  Private (Admin)
const getUserStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });
    const inactiveUsers = await User.countDocuments({ isActive: false });
    
    const candidates = await User.countDocuments({ role: 'candidate' });
    const employers = await User.countDocuments({ role: 'employer' });
    const admins = await User.countDocuments({ role: 'admin' });
    
    // Recent registrations (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentRegistrations = await User.countDocuments({
      createdAt: { $gte: thirtyDaysAgo }
    });
    
    const stats = {
      total: totalUsers,
      active: activeUsers,
      inactive: inactiveUsers,
      byRole: {
        candidates,
        employers,
        admins
      },
      recentRegistrations
    };
    
    return successResponse(res, 200, 'User statistics fetched successfully', stats);
    
  } catch (error) {
    console.error('Get user stats error:', error);
    return errorResponse(res, 500, 'Failed to fetch user statistics');
  }
};

// @desc    Update user profile (for self or admin)
// @route   PUT /api/users/:id
// @access  Private
const updateUser = async (req, res) => {
  try {
    // Check authorization (only self or admin can update)
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      return errorResponse(res, 403, 'Not authorized to update this user');
    }
    
    const updates = { ...req.body };
    
    // Remove fields that should not be updated directly
    delete updates.password;
    delete updates.email;
    delete updates._id;
    delete updates.createdAt;
    delete updates.updatedAt;
    
    // Only admin can change role and isActive
    if (req.user.role !== 'admin') {
      delete updates.role;
      delete updates.isActive;
    }
    
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');
    
    if (!user) {
      return errorResponse(res, 404, 'User not found');
    }
    
    return successResponse(res, 200, 'User updated successfully', user);
    
  } catch (error) {
    console.error('Update user error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return errorResponse(res, 400, messages.join(', '));
    }
    
    return errorResponse(res, 500, 'Failed to update user');
  }
};

// @desc    Get candidates with filters
// @route   GET /api/users/candidates
// @access  Private (Employer, Admin)
const getCandidates = async (req, res) => {
  try {
    const { skills, location, page = 1, limit = 10 } = req.query;
    
    const query = {
      role: 'candidate',
      isActive: true,
      'visibilitySettings.profilePublic': true
    };
    
    // Filter by skills
    if (skills) {
      const skillsArray = skills.split(',').map(s => s.trim());
      query.skills = { $in: skillsArray };
    }
    
    // Filter by location
    if (location) {
      query['profileData.location'] = new RegExp(location, 'i');
    }
    
    const skip = (page - 1) * limit;
    const totalCandidates = await User.countDocuments(query);
    
    const candidates = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const pagination = {
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
      totalCandidates,
      totalPages: Math.ceil(totalCandidates / limit)
    };
    
    return successResponse(res, 200, 'Candidates fetched successfully', candidates, pagination);
    
  } catch (error) {
    console.error('Get candidates error:', error);
    return errorResponse(res, 500, 'Failed to fetch candidates');
  }
};

// @desc    Get employers with filters
// @route   GET /api/users/employers
// @access  Public
const getEmployers = async (req, res) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;
    
    const query = {
      role: 'employer',
      isActive: true
    };
    
    // Search by company name
    if (search) {
      query.companyName = new RegExp(search, 'i');
    }
    
    const skip = (page - 1) * limit;
    const totalEmployers = await User.countDocuments(query);
    
    const employers = await User.find(query)
      .select('name companyName companyLogoUrl companyInfo profileData createdAt')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const pagination = {
      currentPage: parseInt(page),
      pageSize: parseInt(limit),
      totalEmployers,
      totalPages: Math.ceil(totalEmployers / limit)
    };
    
    return successResponse(res, 200, 'Employers fetched successfully', employers, pagination);
    
  } catch (error) {
    console.error('Get employers error:', error);
    return errorResponse(res, 500, 'Failed to fetch employers');
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUserStatus,
  deleteUser,
  getUserStats,
  updateUser,
  getCandidates,
  getEmployers
};
