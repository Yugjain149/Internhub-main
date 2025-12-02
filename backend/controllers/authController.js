const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '10m'
  });
};

// @desc    Login user (Admin, Employer, Candidate)
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Check if this is admin login (hardcoded credentials)
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
    const ADMIN_NAME = process.env.ADMIN_NAME || 'Administrator';

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // Admin login with hardcoded credentials
      let adminUser = await User.findOne({ email: ADMIN_EMAIL, role: 'admin' });
      
      // Create admin user if doesn't exist
      if (!adminUser) {
        adminUser = await User.create({
          name: ADMIN_NAME,
          email: ADMIN_EMAIL,
          password: ADMIN_PASSWORD,
          role: 'admin',
          isActive: true,
          isEmailVerified: true,
          permissions: ['all']
        });
      }

      // Update last login
      adminUser.lastLogin = new Date();
      await adminUser.save();

      // Generate token
      const token = generateToken(adminUser._id);

      return res.status(200).json({
        success: true,
        user: {
          id: adminUser._id,
          name: adminUser.name,
          email: adminUser.email,
          role: adminUser.role,
          createdAt: adminUser.createdAt,
          profileData: adminUser.profileData
        },
        token
      });
    }

    // Regular user login (Employer/Candidate)
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check password
    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Your account has been deactivated. Please contact support.'
      });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        profileData: user.profileData,
        ...(user.role === 'employer' && {
          companyName: user.companyName,
          companyLogoUrl: user.companyLogoUrl,
          companyInfo: user.companyInfo
        })
      },
      token
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
};

// @desc    Register new user (Employer or Candidate only)
// @route   POST /api/auth/signup
// @access  Public
const signup = async (req, res) => {
  try {
    const { name, email, password, role, companyName, companyInfo } = req.body;

    // Validate input
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Prevent admin registration through signup
    if (role === 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Cannot register as admin through signup'
      });
    }

    // Validate role
    if (!['candidate', 'employer'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role. Must be either candidate or employer'
      });
    }

    // Validate employer specific fields
    if (role === 'employer' && !companyName) {
      return res.status(400).json({
        success: false,
        message: 'Company name is required for employer registration'
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    // Create user data
    const userData = {
      name,
      email,
      password,
      role,
      isActive: true
    };

    // Add employer specific data
    if (role === 'employer') {
      userData.companyName = companyName;
      if (companyInfo) {
        userData.companyInfo = companyInfo;
      }
    }

    // Create user
    const user = await User.create(userData);

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        profileData: user.profileData,
        ...(user.role === 'employer' && {
          companyName: user.companyName,
          companyInfo: user.companyInfo
        })
      },
      token
    });

  } catch (error) {
    console.error('Signup error:', error);
    
    // Handle duplicate key error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
};

// @desc    Get current logged in user profile
// @route   GET /api/auth/me
// @access  Private
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        profileData: user.profileData,
        ...(user.role === 'employer' && {
          companyName: user.companyName,
          companyLogoUrl: user.companyLogoUrl,
          companyInfo: user.companyInfo
        }),
        ...(user.role === 'candidate' && {
          resumeUrl: user.resumeUrl,
          skills: user.skills,
          education: user.education,
          experience: user.experience,
          visibilitySettings: user.visibilitySettings
        })
      }
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching profile'
    });
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
const logout = async (req, res) => {
  try {
    // If using cookies, clear the cookie
    if (res.cookie) {
      res.cookie('token', 'none', {
        expires: new Date(Date.now() + 1 * 1000),
        httpOnly: true
      });
    }

    res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    });

  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during logout'
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const updates = req.body;
    
    // Remove sensitive fields that shouldn't be updated here
    delete updates.password;
    delete updates.email;
    delete updates.role;
    delete updates._id;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        profileData: user.profileData,
        ...(user.role === 'employer' && {
          companyName: user.companyName,
          companyLogoUrl: user.companyLogoUrl,
          companyInfo: user.companyInfo
        }),
        ...(user.role === 'candidate' && {
          resumeUrl: user.resumeUrl,
          skills: user.skills,
          education: user.education,
          experience: user.experience,
          visibilitySettings: user.visibilitySettings
        })
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating profile'
    });
  }
};

module.exports = {
  login,
  signup,
  getProfile,
  logout,
  updateProfile
};
