const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const chatController = require('../controllers/chatController');
const { protect, authorize } = require('../middleware/auth');
const handleValidationErrors = require('../middleware/validator');
const multer = require('multer');
const path = require('path');

// Configure multer for chat file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads/chat-files'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, 'chat-' + req.user._id + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB max file size
  },
  fileFilter: (req, file, cb) => {
    // Accept images and common file types
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt|zip|rar/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type. Allowed: images, PDF, DOC, TXT, ZIP'));
    }
  }
});

// All routes require authentication
router.use(protect);

// Get or create conversation
router.post('/conversations', [
  body('jobId').isMongoId().withMessage('Valid job ID is required'),
  body('participantId').isMongoId().withMessage('Valid participant ID is required'),
  handleValidationErrors
], chatController.getOrCreateConversation);

// Get all conversations for user
router.get('/conversations', chatController.getConversations);

// Get messages for a conversation
router.get('/conversations/:conversationId/messages', [
  param('conversationId').isMongoId().withMessage('Valid conversation ID is required'),
  handleValidationErrors
], chatController.getMessages);

// Send a message
router.post('/messages', [
  body('conversationId').isMongoId().withMessage('Valid conversation ID is required'),
  body('message').notEmpty().trim().withMessage('Message is required'),
  body('messageType').optional().isIn(['text', 'file', 'image']).withMessage('Invalid message type'),
  handleValidationErrors
], chatController.sendMessage);

// Send a message with file/image
router.post('/messages/upload', upload.single('file'), chatController.sendMessageWithFile);

// Mark messages as read
router.put('/conversations/:conversationId/read', [
  param('conversationId').isMongoId().withMessage('Valid conversation ID is required'),
  handleValidationErrors
], chatController.markAsRead);

// Delete conversation
router.delete('/conversations/:conversationId', [
  param('conversationId').isMongoId().withMessage('Valid conversation ID is required'),
  handleValidationErrors
], chatController.deleteConversation);

// Get unread count
router.get('/unread-count', chatController.getUnreadCount);

// Employer-only routes
router.get('/job/:jobId/applicants', [
  authorize('employer'),
  param('jobId').isMongoId().withMessage('Valid job ID is required'),
  handleValidationErrors
], chatController.getJobApplicantsForChat);

router.get('/messageable-candidates', 
  authorize('employer'), 
  chatController.getMessageableCandidates
);

router.post('/start-conversation', [
  authorize('employer'),
  body('candidateId').isMongoId().withMessage('Valid candidate ID is required'),
  body('jobId').isMongoId().withMessage('Valid job ID is required'),
  body('initialMessage').optional().trim(),
  handleValidationErrors
], chatController.startConversationWithApplicant);

module.exports = router;
