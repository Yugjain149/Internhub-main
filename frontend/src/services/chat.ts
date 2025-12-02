import { apiFetch } from './api';

export interface Message {
  _id: string;
  conversationId: string;
  sender: {
    _id: string;
    name: string;
    profileImage?: string;
    companyName?: string;
    role: 'candidate' | 'employer' | 'admin';
  };
  receiver: {
    _id: string;
    name: string;
    profileImage?: string;
    companyName?: string;
    role: 'candidate' | 'employer' | 'admin';
  };
  message: string;
  messageType: 'text' | 'image' | 'file';
  fileUrl?: string;
  fileName?: string;
  fileSize?: number;
  isRead: boolean;
  readAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  _id: string;
  jobId: {
    _id: string;
    title: string;
    company?: string;
    location?: string;
  };
  employer: {
    _id: string;
    name: string;
    email: string;
    profileImage?: string;
    companyName?: string;
  };
  candidate: {
    _id: string;
    name: string;
    email: string;
    profileImage?: string;
    skills?: string[];
    experience?: string;
    location?: string;
    applicationStatus?: string;
  };
  applicationId?: string;
  lastMessage: string;
  lastMessageTime: string;
  lastMessageSender?: string;
  unreadCountEmployer: number;
  unreadCountCandidate: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MessageResponse {
  messages: Message[];
  totalPages: number;
  currentPage: number;
  totalMessages: number;
}

export interface UnreadCountResponse {
  totalUnread: number;
  conversationsWithUnread: number;
}

// Get or create conversation
export async function getOrCreateConversation(jobId: string, participantId: string) {
  return apiFetch<Conversation>('/chat/conversations', {
    method: 'POST',
    body: JSON.stringify({ jobId, participantId })
  });
}

// Get all conversations for user
export async function getConversations() {
  return apiFetch<Conversation[]>('/chat/conversations');
}

// Get messages for a conversation
export async function getMessages(conversationId: string, page = 1, limit = 50) {
  return apiFetch<MessageResponse>(`/chat/conversations/${conversationId}/messages?page=${page}&limit=${limit}`);
}

// Send a message
export async function sendMessage(conversationId: string, message: string, messageType: 'text' | 'image' | 'file' = 'text') {
  return apiFetch<Message>('/chat/messages', {
    method: 'POST',
    body: JSON.stringify({ conversationId, message, messageType })
  });
}

// Send a message with file/image
export async function sendMessageWithFile(conversationId: string, file: File, message?: string) {
  const token = localStorage.getItem('token');
  const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';
  
  const formData = new FormData();
  formData.append('file', file);
  formData.append('conversationId', conversationId);
  if (message) {
    formData.append('message', message);
  }

  const response = await fetch(`${API_BASE}/chat/messages/upload`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to send file');
  }

  const result = await response.json();
  return result.data;
}

// Mark messages as read
export async function markAsRead(conversationId: string) {
  return apiFetch(`/chat/conversations/${conversationId}/read`, {
    method: 'PUT'
  });
}

// Delete conversation
export async function deleteConversation(conversationId: string) {
  return apiFetch(`/chat/conversations/${conversationId}`, {
    method: 'DELETE'
  });
}

// Get unread count
export async function getUnreadCount() {
  return apiFetch<UnreadCountResponse>('/chat/unread-count');
}

export default {
  getOrCreateConversation,
  getConversations,
  getMessages,
  sendMessage,
  sendMessageWithFile,
  markAsRead,
  deleteConversation,
  getUnreadCount
};

