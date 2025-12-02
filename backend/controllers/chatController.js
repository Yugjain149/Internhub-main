const Message = require('../models/Message');
const Conversation = require('../models/Conversation');
const User = require('../models/User');
const Job = require('../models/Job');
const { AppError } = require('../utils/AppError');
const { successResponse } = require('../utils/responseHandler');

// Get or Create Conversation
exports.getOrCreateConversation = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { jobId, participantId } = req.body;

    // Validate job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return next(new AppError('Job not found', 404));
    }

    // Validate participant exists
    const participant = await User.findById(participantId);
    if (!participant) {
      return next(new AppError('User not found', 404));
    }

    // Determine employer and candidate
    let employer, candidate;
    if (req.user.role === 'employer') {
      employer = userId;
      candidate = participantId;
      
      // Verify that this candidate has applied to this job
      const hasApplied = job.applicants.some(
        app => app.candidateId.toString() === participantId.toString()
      );
      
      if (!hasApplied) {
        return next(new AppError('Candidate has not applied to this job', 400));
      }
    } else {
      candidate = userId;
      employer = participantId;
      
      // Verify that the candidate has applied to this job
      const hasApplied = job.applicants.some(
        app => app.candidateId.toString() === userId.toString()
      );
      
      if (!hasApplied) {
        return next(new AppError('You have not applied to this job', 400));
      }
    }

    // Verify employer owns the job
    if (job.employerId.toString() !== employer.toString()) {
      return next(new AppError('Invalid employer for this job', 400));
    }

    // Check if conversation already exists
    let conversation = await Conversation.findOne({
      jobId,
      employer,
      candidate
    }).populate('jobId', 'title company location')
      .populate('employer', 'name email profileImage companyName companyLogoUrl')
      .populate('candidate', 'name email profileImage skills experience location education projects summary socialLinks');

    // Create new conversation if doesn't exist
    if (!conversation) {
      conversation = await Conversation.create({
        jobId,
        employer,
        candidate
      });

      conversation = await Conversation.findById(conversation._id)
        .populate('jobId', 'title company location')
        .populate('employer', 'name email profileImage companyName companyLogoUrl')
        .populate('candidate', 'name email profileImage skills experience location education projects summary socialLinks');
    }

    return successResponse(res, 200, 'Conversation retrieved successfully', conversation);
  } catch (error) {
    next(error);
  }
};

// Get All Conversations for User
exports.getConversations = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const userRole = req.user.role;

    const query = userRole === 'employer' 
      ? { employer: userId, isActive: true }
      : { candidate: userId, isActive: true };

    const conversations = await Conversation.find(query)
      .populate('jobId', 'title company location applicants')
      .populate('employer', 'name email profileImage companyName companyLogoUrl')
      .populate('candidate', 'name email profileImage skills experience location education projects summary socialLinks certifications languages')
      .sort({ lastMessageTime: -1 });

    // Add application status to candidate data if employer
    const conversationsWithStatus = conversations.map(conv => {
      const convObj = conv.toObject();
      
      if (userRole === 'employer' && convObj.jobId && convObj.jobId.applicants) {
        const applicant = convObj.jobId.applicants.find(
          app => app.candidateId.toString() === convObj.candidate._id.toString()
        );
        
        if (applicant) {
          convObj.candidate.applicationStatus = applicant.status;
        }
      }
      
      return convObj;
    });

    return successResponse(res, 200, 'Conversations retrieved successfully', conversationsWithStatus);
  } catch (error) {
    console.error('Error in getConversations:', error);
    next(error);
  }
};

// Get Messages for a Conversation
exports.getMessages = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { conversationId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    // Verify user is part of conversation
    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return next(new AppError('Conversation not found', 404));
    }

    if (conversation.employer.toString() !== userId.toString() && 
        conversation.candidate.toString() !== userId.toString()) {
      return next(new AppError('You do not have access to this conversation', 403));
    }

    const messages = await Message.find({ conversationId })
      .populate('sender', 'name email profileImage companyName role')
      .populate('receiver', 'name email profileImage companyName role')
      .sort({ createdAt: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Message.countDocuments({ conversationId });

    return successResponse(res, 200, 'Messages retrieved successfully', {
      messages,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      totalMessages: count
    });
  } catch (error) {
    next(error);
  }
};

// Send Message
exports.sendMessage = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { conversationId, message, messageType = 'text' } = req.body;

    // Verify conversation exists and user is participant
    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return next(new AppError('Conversation not found', 404));
    }

    const isEmployer = conversation.employer.toString() === userId.toString();
    const isCandidate = conversation.candidate.toString() === userId.toString();

    if (!isEmployer && !isCandidate) {
      return next(new AppError('You do not have access to this conversation', 403));
    }

    // Determine receiver
    const receiver = isEmployer ? conversation.candidate : conversation.employer;

    // Create message
    const newMessage = await Message.create({
      conversationId,
      sender: userId,
      receiver,
      message,
      messageType
    });

    // Update conversation
    const updateData = {
      lastMessage: message,
      lastMessageTime: new Date(),
      lastMessageSender: userId
    };

    // Increment unread count for receiver
    if (isEmployer) {
      updateData.unreadCountCandidate = conversation.unreadCountCandidate + 1;
    } else {
      updateData.unreadCountEmployer = conversation.unreadCountEmployer + 1;
    }

    await Conversation.findByIdAndUpdate(conversationId, updateData);

    const populatedMessage = await Message.findById(newMessage._id)
      .populate('sender', 'name email profileImage companyName role')
      .populate('receiver', 'name email profileImage companyName role');

    return successResponse(res, 201, 'Message sent successfully', populatedMessage);
  } catch (error) {
    next(error);
  }
};

// Mark Messages as Read
exports.markAsRead = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { conversationId } = req.params;

    // Verify conversation
    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return next(new AppError('Conversation not found', 404));
    }

    const isEmployer = conversation.employer.toString() === userId.toString();
    const isCandidate = conversation.candidate.toString() === userId.toString();

    if (!isEmployer && !isCandidate) {
      return next(new AppError('You do not have access to this conversation', 403));
    }

    // Mark all unread messages as read
    await Message.updateMany(
      {
        conversationId,
        receiver: userId,
        isRead: false
      },
      {
        isRead: true,
        readAt: new Date()
      }
    );

    // Reset unread count
    const updateData = isEmployer 
      ? { unreadCountEmployer: 0 }
      : { unreadCountCandidate: 0 };

    await Conversation.findByIdAndUpdate(conversationId, updateData);

    return successResponse(res, 200, 'Messages marked as read');
  } catch (error) {
    next(error);
  }
};

// Delete Conversation (soft delete)
exports.deleteConversation = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { conversationId } = req.params;

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return next(new AppError('Conversation not found', 404));
    }

    if (conversation.employer.toString() !== userId.toString() && 
        conversation.candidate.toString() !== userId.toString()) {
      return next(new AppError('You do not have access to this conversation', 403));
    }

    await Conversation.findByIdAndUpdate(conversationId, { isActive: false });

    return successResponse(res, 200, 'Conversation deleted successfully');
  } catch (error) {
    next(error);
  }
};

// Get Unread Message Count
exports.getUnreadCount = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const userRole = req.user.role;

    const conversations = await Conversation.find(
      userRole === 'employer' 
        ? { employer: userId, isActive: true }
        : { candidate: userId, isActive: true }
    );

    const totalUnread = conversations.reduce((sum, conv) => {
      return sum + (userRole === 'employer' ? conv.unreadCountEmployer : conv.unreadCountCandidate);
    }, 0);

    return successResponse(res, 200, 'Unread count retrieved successfully', { 
      totalUnread,
      conversationsWithUnread: conversations.filter(c => 
        (userRole === 'employer' ? c.unreadCountEmployer : c.unreadCountCandidate) > 0
      ).length
    });
  } catch (error) {
    next(error);
  }
};

// Get Job Applicants for Chat (Employer only)
exports.getJobApplicantsForChat = async (req, res, next) => {
  try {
    const employerId = req.user._id;
    const { jobId } = req.params;

    // Verify job exists and belongs to employer
    const job = await Job.findById(jobId)
      .populate('applicants.candidateId', 'name email profileImage skills experience location profileData');
    
    if (!job) {
      return next(new AppError('Job not found', 404));
    }

    if (job.employerId.toString() !== employerId.toString()) {
      return next(new AppError('You do not have permission to view applicants for this job', 403));
    }

    // Get all conversations for this job
    const conversations = await Conversation.find({
      jobId,
      employer: employerId,
      isActive: true
    });

    // Map applicants with conversation status
    const applicantsWithChatStatus = job.applicants.map(applicant => {
      const conversation = conversations.find(
        conv => conv.candidate.toString() === applicant.candidateId._id.toString()
      );

      return {
        _id: applicant.candidateId._id,
        name: applicant.candidateId.name,
        email: applicant.candidateId.email,
        profileImage: applicant.candidateId.profileImage,
        skills: applicant.candidateId.skills,
        experience: applicant.candidateId.experience,
        location: applicant.candidateId.location,
        profileData: applicant.candidateId.profileData,
        applicationStatus: applicant.status,
        appliedAt: applicant.appliedAt,
        resumeUrl: applicant.resumeUrl,
        hasConversation: !!conversation,
        conversationId: conversation ? conversation._id : null,
        lastMessage: conversation ? conversation.lastMessage : null,
        lastMessageTime: conversation ? conversation.lastMessageTime : null,
        unreadCount: conversation ? conversation.unreadCountEmployer : 0
      };
    });

    return successResponse(res, 200, 'Job applicants retrieved successfully', {
      jobId: job._id,
      jobTitle: job.title,
      company: job.company,
      applicants: applicantsWithChatStatus
    });
  } catch (error) {
    next(error);
  }
};

// Get All Messageable Candidates (Employer only - from all applied jobs)
exports.getMessageableCandidates = async (req, res, next) => {
  try {
    const employerId = req.user._id;

    // Find all jobs posted by this employer
    const jobs = await Job.find({ employerId, status: { $in: ['active', 'closed'] } })
      .select('_id title company applicants');

    if (!jobs || jobs.length === 0) {
      return successResponse(res, 200, 'No jobs found', []);
    }

    // Collect all unique candidate IDs who have applied
    const candidateMap = new Map();
    
    jobs.forEach(job => {
      job.applicants.forEach(applicant => {
        const candidateId = applicant.candidateId.toString();
        if (!candidateMap.has(candidateId)) {
          candidateMap.set(candidateId, {
            candidateId: applicant.candidateId,
            jobs: []
          });
        }
        candidateMap.get(candidateId).jobs.push({
          jobId: job._id,
          jobTitle: job.title,
          company: job.company,
          status: applicant.status,
          appliedAt: applicant.appliedAt
        });
      });
    });

    // Get candidate details
    const candidateIds = Array.from(candidateMap.keys());
    const candidates = await User.find({ 
      _id: { $in: candidateIds },
      role: 'candidate' 
    }).select('name email profileImage skills experience location profileData');

    // Get all conversations for this employer
    const conversations = await Conversation.find({
      employer: employerId,
      isActive: true
    });

    // Map candidates with their job applications and conversation status
    const candidatesWithDetails = candidates.map(candidate => {
      const candidateData = candidateMap.get(candidate._id.toString());
      const candidateConversations = conversations.filter(
        conv => conv.candidate.toString() === candidate._id.toString()
      );

      return {
        _id: candidate._id,
        name: candidate.name,
        email: candidate.email,
        profileImage: candidate.profileImage,
        skills: candidate.skills,
        experience: candidate.experience,
        location: candidate.location,
        profileData: candidate.profileData,
        appliedJobs: candidateData.jobs,
        totalApplications: candidateData.jobs.length,
        conversationsCount: candidateConversations.length,
        conversations: candidateConversations.map(conv => ({
          conversationId: conv._id,
          jobId: conv.jobId,
          lastMessage: conv.lastMessage,
          lastMessageTime: conv.lastMessageTime,
          unreadCount: conv.unreadCountEmployer
        }))
      };
    });

    return successResponse(res, 200, 'Messageable candidates retrieved successfully', candidatesWithDetails);
  } catch (error) {
    next(error);
  }
};

// Start Conversation with Applicant (Employer only)
exports.startConversationWithApplicant = async (req, res, next) => {
  try {
    const employerId = req.user._id;
    const { candidateId, jobId, initialMessage } = req.body;

    // Validate job exists and belongs to employer
    const job = await Job.findById(jobId);
    if (!job) {
      return next(new AppError('Job not found', 404));
    }

    if (job.employerId.toString() !== employerId.toString()) {
      return next(new AppError('You do not have permission to message applicants for this job', 403));
    }

    // Verify candidate has applied to this job
    const hasApplied = job.applicants.some(
      app => app.candidateId.toString() === candidateId.toString()
    );

    if (!hasApplied) {
      return next(new AppError('Candidate has not applied to this job', 400));
    }

    // Check if conversation already exists
    let conversation = await Conversation.findOne({
      jobId,
      employer: employerId,
      candidate: candidateId
    });

    // Create conversation if it doesn't exist
    if (!conversation) {
      conversation = await Conversation.create({
        jobId,
        employer: employerId,
        candidate: candidateId
      });
    }

    // Send initial message if provided
    let message = null;
    if (initialMessage && initialMessage.trim()) {
      message = await Message.create({
        conversationId: conversation._id,
        sender: employerId,
        receiver: candidateId,
        message: initialMessage,
        messageType: 'text'
      });

      // Update conversation
      await Conversation.findByIdAndUpdate(conversation._id, {
        lastMessage: initialMessage,
        lastMessageTime: new Date(),
        lastMessageSender: employerId,
        unreadCountCandidate: conversation.unreadCountCandidate + 1
      });

      message = await Message.findById(message._id)
        .populate('sender', 'name email profileImage companyName companyLogoUrl role')
        .populate('receiver', 'name email profileImage role');
    }

    // Populate conversation details
    conversation = await Conversation.findById(conversation._id)
      .populate('jobId', 'title company location')
      .populate('employer', 'name email profileImage companyName companyLogoUrl')
      .populate('candidate', 'name email profileImage skills experience location education projects summary socialLinks');

    return successResponse(res, 201, 'Conversation started successfully', {
      conversation,
      message
    });
  } catch (error) {
    next(error);
  }
};

// Send Message with File
exports.sendMessageWithFile = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { conversationId, message } = req.body;
    const file = req.file;

    if (!file) {
      return next(new AppError('No file uploaded', 400));
    }

    // Verify conversation exists and user is participant
    const conversation = await Conversation.findById(conversationId);
    if (!conversation) {
      return next(new AppError('Conversation not found', 404));
    }

    const isEmployer = conversation.employer.toString() === userId.toString();
    const isCandidate = conversation.candidate.toString() === userId.toString();

    if (!isEmployer && !isCandidate) {
      return next(new AppError('You do not have access to this conversation', 403));
    }

    // Determine receiver
    const receiver = isEmployer ? conversation.candidate : conversation.employer;

    // Determine message type based on file mimetype
    let messageType = 'file';
    if (file.mimetype.startsWith('image/')) {
      messageType = 'image';
    }

    // Create file path for storing
    const filePath = '/uploads/chat-files/' + file.filename;
    const messageText = message || file.originalname;

    // Create message
    const newMessage = await Message.create({
      conversationId,
      sender: userId,
      receiver,
      message: messageText,
      messageType,
      fileUrl: filePath,
      fileName: file.originalname,
      fileSize: file.size
    });

    // Update conversation
    const updateData = {
      lastMessage: messageType === 'image' ? '📷 Photo' : `📎 ${file.originalname}`,
      lastMessageTime: new Date(),
      lastMessageSender: userId
    };

    // Increment unread count for receiver
    if (isEmployer) {
      updateData.unreadCountCandidate = conversation.unreadCountCandidate + 1;
    } else {
      updateData.unreadCountEmployer = conversation.unreadCountEmployer + 1;
    }

    await Conversation.findByIdAndUpdate(conversationId, updateData);

    const populatedMessage = await Message.findById(newMessage._id)
      .populate('sender', 'name email profileImage companyName role')
      .populate('receiver', 'name email profileImage companyName role');

    return successResponse(res, 201, 'File sent successfully', populatedMessage);
  } catch (error) {
    next(error);
  }
};
