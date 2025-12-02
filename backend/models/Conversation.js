const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true
  },
  employer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  candidate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  applicationId: {
    type: mongoose.Schema.Types.ObjectId,
    default: null
  },
  lastMessage: {
    type: String,
    default: ''
  },
  lastMessageTime: {
    type: Date,
    default: Date.now
  },
  lastMessageSender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  unreadCountEmployer: {
    type: Number,
    default: 0
  },
  unreadCountCandidate: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Compound index to prevent duplicate conversations
conversationSchema.index({ jobId: 1, employer: 1, candidate: 1 }, { unique: true });
conversationSchema.index({ employer: 1, isActive: 1 });
conversationSchema.index({ candidate: 1, isActive: 1 });

const Conversation = mongoose.model('Conversation', conversationSchema);

module.exports = Conversation;
