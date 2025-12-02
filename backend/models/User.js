const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// User Schema - Base schema for all users
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false // Don't include password in queries by default
  },
  role: {
    type: String,
    enum: ['candidate', 'employer', 'admin'],
    default: 'candidate'
  },
  profileData: {
    avatar: String,
    bio: String,
    location: String,
    phone: String,
    title: String
  },
  profileImage: String,
  
  // Candidate specific fields
  resumeUrl: String,
  skills: [String],
  
  // Social Links
  socialLinks: {
    linkedin: String,
    github: String,
    portfolio: String,
    twitter: String
  },
  
  // Professional Summary
  summary: {
    type: String,
    maxlength: [1000, 'Summary cannot exceed 1000 characters']
  },
  
  // Education
  education: [{
    institution: {
      type: String,
      required: true
    },
    degree: {
      type: String,
      required: true
    },
    field: String,
    startYear: String,
    endYear: String,
    grade: String,
    current: {
      type: Boolean,
      default: false
    }
  }],
  
  // Work Experience
  experience: [{
    company: {
      type: String,
      required: true
    },
    position: {
      type: String,
      required: true
    },
    location: String,
    startDate: String,
    endDate: String,
    current: {
      type: Boolean,
      default: false
    },
    description: String
  }],
  
  // Projects
  projects: [{
    name: {
      type: String,
      required: true
    },
    description: String,
    technologies: [String],
    link: String,
    startDate: String,
    endDate: String,
    current: {
      type: Boolean,
      default: false
    }
  }],
  
  // Certifications & Achievements
  certifications: [{
    name: {
      type: String,
      required: true
    },
    issuer: String,
    issueDate: String,
    expiryDate: String,
    credentialId: String,
    credentialUrl: String
  }],
  
  // Languages
  languages: [{
    name: {
      type: String,
      required: true
    },
    proficiency: {
      type: String,
      enum: ['Basic', 'Intermediate', 'Advanced', 'Fluent', 'Native'],
      default: 'Intermediate'
    }
  }],
  
  // Resume Templates & Generated Resumes
  savedResumes: [{
    template: {
      type: String,
      enum: ['modern', 'classic', 'creative', 'minimal'],
      default: 'modern'
    },
    resumeData: mongoose.Schema.Types.Mixed,
    generatedAt: {
      type: Date,
      default: Date.now
    },
    fileUrl: String,
    fileName: String
  }],
  
  visibilitySettings: {
    profilePublic: {
      type: Boolean,
      default: true
    },
    resumePublic: {
      type: Boolean,
      default: false
    }
  },
  
  // Employer specific fields
  companyName: {
    type: String,
    required: function() {
      return this.role === 'employer';
    }
  },
  companyLogoUrl: String,
  companyInfo: {
    website: String,
    industry: String,
    size: String,
    founded: String,
    description: String
  },
  socialMedia: {
    linkedin: String,
    twitter: String,
    facebook: String,
    instagram: String,
    youtube: String
  },
  
  // Admin specific fields
  permissions: [String],
  
  // Common fields
  isActive: {
    type: Boolean,
    default: true
  },
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  lastLogin: Date
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) {
    return next();
  }
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    throw new Error('Password comparison failed');
  }
};

// Method to get public profile (exclude sensitive data)
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  delete user.__v;
  return user;
};

// Static method to find user by credentials
userSchema.statics.findByCredentials = async function(email, password) {
  const user = await this.findOne({ email }).select('+password');
  
  if (!user) {
    throw new Error('Invalid email or password');
  }
  
  const isMatch = await user.comparePassword(password);
  
  if (!isMatch) {
    throw new Error('Invalid email or password');
  }
  
  return user;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
