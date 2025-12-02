const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true // One resume per user
  },
  personalInfo: {
    name: String,
    jobTitle: String,
    email: String,
    phone: String,
    address: String,
    website: String,
    summary: String,
    photoUrl: String
  },
  education: [{
    institution: String,
    location: String,
    degree: String,
    coursework: String,
    gpa: String,
    date: String
  }],
  experience: [{
    company: String,
    location: String,
    position: String,
    date: String,
    responsibilities: [String]
  }],
  projects: [{
    name: String,
    description: String,
    technologies: String,
    link: String
  }],
  skills: {
    technical: [String],
    languages: [String],
    certifications: [String],
    computer: [String]
  },
  // For simple text-based sections (like current form)
  simpleData: {
    name: String,
    jobTitle: String,
    email: String,
    phone: String,
    address: String,
    summary: String,
    skills: [String],
    experience: String, // multi-line text
    education: String,  // multi-line text
    photoUrl: String
  },
  selectedTemplate: {
    type: Number,
    default: 1
  },
  isPublic: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

const Resume = mongoose.model('Resume', resumeSchema);

module.exports = Resume;