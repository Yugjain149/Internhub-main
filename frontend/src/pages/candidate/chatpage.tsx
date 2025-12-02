import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MessageSquare, Send, Search, Phone, Video, MoreVertical, Image, Paperclip, Smile, Check, CheckCheck, Briefcase, MapPin, X } from 'lucide-react';
import EmojiPicker, { type EmojiClickData } from 'emoji-picker-react';
import CandidateDashboardLayout from './CandidateDashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import * as chatService from '../../services/chat';
import { showErrorToast } from '../../utils/toast';

const CandidateChatPage: React.FC = () => {
  const [conversations, setConversations] = useState<chatService.Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messages, setMessages] = useState<chatService.Message[]>([]);
  const [messageText, setMessageText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [sendingMessage, setSendingMessage] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [showNewMessageIndicator, setShowNewMessageIndicator] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const emojiPickerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [uploadingFile, setUploadingFile] = useState(false);

  const checkIfAtBottom = () => {
    if (messagesContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
      const atBottom = scrollHeight - scrollTop - clientHeight < 100;
      setIsAtBottom(atBottom);
      if (atBottom) {
        setShowNewMessageIndicator(false);
      }
    }
  };

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    // Scroll to bottom when conversation changes (initial load)
    if (selectedConversation && messages.length > 0) {
      setTimeout(() => scrollToBottom('auto'), 100);
      setShowNewMessageIndicator(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedConversation]);

  useEffect(() => {
    // Only auto-scroll for new messages if user is already at bottom
    if (messages.length > 0) {
      if (isAtBottom) {
        scrollToBottom('smooth');
      } else {
        // Show new message indicator when not at bottom
        setShowNewMessageIndicator(true);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length]);

  // Close emoji picker when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false);
      }
    };

    if (showEmojiPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showEmojiPicker]);

  // Load messages function
  const loadMessages = useCallback(async (conversationId: string) => {
    try {
      const data = await chatService.getMessages(conversationId);
      setMessages(data.messages);
    } catch (error) {
      console.error('Error loading messages:', error);
      showErrorToast('Failed to load messages');
    }
  }, []);

  // Auto-refresh messages every 5 seconds
  useEffect(() => {
    if (!selectedConversation) return;

    const interval = setInterval(() => {
      loadMessages(selectedConversation);
    }, 5000); // Refresh every 5 seconds

    return () => clearInterval(interval);
  }, [selectedConversation, loadMessages]);

  // Load conversations
  const loadConversations = useCallback(async () => {
    try {
      setLoading(true);
      const data = await chatService.getConversations();
      setConversations(data);
      
      // Auto-select first conversation if available
      if (data.length > 0 && !selectedConversation) {
        setSelectedConversation(data[0]._id);
      }
    } catch (error) {
      console.error('Error loading conversations:', error);
      showErrorToast('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  }, [selectedConversation]);

  const markConversationAsRead = useCallback(async (conversationId: string) => {
    try {
      await chatService.markAsRead(conversationId);
      // Update local state to reset unread count
      setConversations(prev =>
        prev.map(conv =>
          conv._id === conversationId
            ? { ...conv, unreadCountCandidate: 0 }
            : conv
        )
      );
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  // Load messages when conversation is selected
  useEffect(() => {
    if (selectedConversation) {
      loadMessages(selectedConversation);
      markConversationAsRead(selectedConversation);
    }
  }, [selectedConversation, loadMessages, markConversationAsRead]);

  const handleSendMessage = async () => {
    if (!messageText.trim() || !selectedConversation || sendingMessage) return;

    const tempMessage = messageText;
    setMessageText('');
    setSendingMessage(true);

    try {
      const newMessage = await chatService.sendMessage(selectedConversation, tempMessage);
      setMessages(prev => [...prev, newMessage]);

      // Update conversation list
      setConversations(prev =>
        prev.map(conv =>
          conv._id === selectedConversation
            ? {
                ...conv,
                lastMessage: tempMessage,
                lastMessageTime: new Date().toISOString(),
              }
            : conv
        )
      );
    } catch (error) {
      console.error('Error sending message:', error);
      showErrorToast('Failed to send message');
      setMessageText(tempMessage); // Restore message on error
    } finally {
      setSendingMessage(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleEmojiClick = (emojiData: EmojiClickData) => {
    const emoji = emojiData.emoji;
    const textarea = textareaRef.current;
    
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const text = messageText;
      const before = text.substring(0, start);
      const after = text.substring(end);
      
      setMessageText(before + emoji + after);
      
      // Set cursor position after emoji
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + emoji.length;
        textarea.focus();
      }, 0);
    } else {
      setMessageText(prev => prev + emoji);
    }
  };

  const toggleEmojiPicker = () => {
    setShowEmojiPicker(prev => !prev);
  };

  // Handle file upload
  const handleFileUpload = async (file: File) => {
    if (!selectedConversation || uploadingFile) return;

    setUploadingFile(true);
    try {
      const newMessage = await chatService.sendMessageWithFile(selectedConversation, file);
      setMessages(prev => [...prev, newMessage]);

      // Update conversation list
      const messagePreview = file.type.startsWith('image/') ? '📷 Photo' : `📎 ${file.name}`;
      setConversations(prev =>
        prev.map(conv =>
          conv._id === selectedConversation
            ? {
                ...conv,
                lastMessage: messagePreview,
                lastMessageTime: new Date().toISOString(),
              }
            : conv
        )
      );
    } catch (error) {
      console.error('Error uploading file:', error);
      showErrorToast('Failed to upload file');
    } finally {
      setUploadingFile(false);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        showErrorToast('File size must be less than 10MB');
        return;
      }
      if (!file.type.startsWith('image/')) {
        showErrorToast('Please select an image file');
        return;
      }
      handleFileUpload(file);
    }
    e.target.value = ''; // Reset input
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        showErrorToast('File size must be less than 10MB');
        return;
      }
      handleFileUpload(file);
    }
    e.target.value = ''; // Reset input
  };

  // Auto-resize textarea
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessageText(e.target.value);
    
    // Auto-resize
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  };

  const formatMessageTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getFileUrl = (fileUrl?: string) => {
    if (!fileUrl) return null;
    const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';
    const baseUrl = API_BASE.replace('/api', '');
    return `${baseUrl}${fileUrl}`;
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const selectedConv = conversations.find(c => c._id === selectedConversation);

  const getDisplayName = (employer: { name: string; companyName?: string }) => {
    // Show company name if available, otherwise show person's name
    return employer.companyName || employer.name;
  };

  const filteredConversations = conversations.filter(conv =>
    conv.employer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.employer.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.jobId.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (conv.jobId.company && conv.jobId.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) {
    return (
      <CandidateDashboardLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="w-16 h-16 border-4 border-[#0CF2B1] border-t-transparent rounded-full animate-spin"></div>
        </div>
      </CandidateDashboardLayout>
    );
  }

  return (
    <CandidateDashboardLayout>
      <div className="min-h-screen bg-[#010F2A] p-6">
      <div className="flex flex-col h-[calc(100vh-80px)]">
        {/* Header */}
        <div className="mb-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF] flex items-center gap-2 sm:gap-3">
                <div className="bg-gradient-to-br from-[#0CF2B1] to-[#00CF65] p-2 rounded-xl">
                  <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                Messages
              </h1>
              <p className="text-sm sm:text-base text-[#A8B3CF] mt-1 ml-11 sm:ml-12">
                Chat with employers about job opportunities
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2 sm:gap-4 flex-1 min-h-0 overflow-hidden">
          {/* Conversations List */}
          <div className="col-span-12 lg:col-span-4 xl:col-span-3 h-full overflow-hidden">
            <Card className="h-full flex flex-col border border-[#0E1F44] bg-[#0A1A3B]">
              <CardContent className="p-3 sm:p-4 flex-1 flex flex-col min-h-0 overflow-hidden">
                {/* Search */}
                <div className="mb-3 sm:mb-4">
                  <div className="relative">
                    <Input
                      placeholder="Search employers or jobs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      icon={<Search className="w-4 h-4" />}
                      className="pl-10 bg-[#06142E] border-[#0E1F44] text-[#FFFFFF] placeholder:text-[#6E7B9D]"
                    />
                  </div>
                </div>

                {/* Conversations */}
                <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
                  {filteredConversations.length === 0 ? (
                    <div className="text-center py-8">
                      <MessageSquare className="w-12 h-12 text-[#6E7B9D] mx-auto mb-3" />
                      <p className="text-[#A8B3CF]">
                        No conversations yet
                      </p>
                      <p className="text-sm text-[#6E7B9D] mt-1">
                        Apply to jobs to start chatting with employers
                      </p>
                    </div>
                  ) : (
                    filteredConversations.map((conv) => (
                      <div
                        key={conv._id}
                        onClick={() => setSelectedConversation(conv._id)}
                        className={`p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                          selectedConversation === conv._id
                            ? 'bg-[#06142E] border-2 border-[#0CF2B1]'
                            : 'hover:bg-[#06142E] border border-transparent'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative flex-shrink-0">
                            {conv.employer.profileImage ? (
                              <img
                                src={conv.employer.profileImage}
                                alt={getDisplayName(conv.employer)}
                                className="w-12 h-12 rounded-full object-cover"
                              />
                            ) : (
                              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0CF2B1] to-[#00CF65] flex items-center justify-center text-white font-semibold text-sm">
                                {getInitials(getDisplayName(conv.employer))}
                              </div>
                            )}
                            {conv.unreadCountCandidate > 0 && (
                              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                                {conv.unreadCountCandidate}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-semibold text-[#FFFFFF] truncate text-sm">
                                {getDisplayName(conv.employer)}
                              </h3>
                              <span className="text-xs text-[#6E7B9D] flex-shrink-0">
                                {formatTime(conv.lastMessageTime)}
                              </span>
                            </div>
                            <p className="text-xs text-[#0CF2B1] font-medium truncate mt-0.5">
                              {conv.jobId.title}
                            </p>
                            {conv.jobId.company && (
                              <p className="text-xs text-[#A8B3CF] truncate">
                                {conv.jobId.company}
                              </p>
                            )}
                            <p className={`text-sm truncate mt-1 ${
                              conv.unreadCountCandidate > 0
                                ? 'text-gray-900 dark:text-white font-medium'
                                : 'text-gray-600 dark:text-gray-400'
                            }`}>
                              {conv.lastMessage || 'No messages yet'}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat Area */}
          <div className="col-span-12 lg:col-span-8 xl:col-span-9 h-full overflow-hidden">
            {selectedConv ? (
              <Card className="h-full flex flex-col border-0 bg-white dark:bg-gray-900 overflow-hidden">
                {/* Chat Header */}
                <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {selectedConv.employer.profileImage ? (
                        <img
                          src={selectedConv.employer.profileImage}
                          alt={getDisplayName(selectedConv.employer)}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                          {getInitials(getDisplayName(selectedConv.employer))}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h2 className="font-bold text-gray-900 dark:text-white truncate">
                          {getDisplayName(selectedConv.employer)}
                        </h2>
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <Briefcase className="w-3.5 h-3.5" />
                          <span className="truncate">{selectedConv.jobId.title}</span>
                        </div>
                        {selectedConv.jobId.location && (
                          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500 mt-0.5">
                            <MapPin className="w-3 h-3" />
                            <span>{selectedConv.jobId.location}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full p-2"
                        icon={<Phone className="w-4 h-4" />}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full p-2"
                        icon={<Video className="w-4 h-4" />}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        className="rounded-full p-2"
                        icon={<MoreVertical className="w-4 h-4" />}
                      />
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div 
                  ref={messagesContainerRef}
                  onScroll={checkIfAtBottom}
                  className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent relative min-h-0">
                  {messages.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <MessageSquare className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-500 dark:text-gray-400">
                          No messages yet. Start the conversation!
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-center my-4">
                        <div className="bg-gray-200 dark:bg-gray-700 px-4 py-1.5 rounded-full">
                          <p className="text-xs text-gray-600 dark:text-gray-300 font-medium">
                            {new Date(selectedConv.createdAt).toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>

                      {messages.map((msg) => {
                        // Candidate is the current user viewing this page
                        // Check if this message was sent by the candidate (current user)
                        const isSentByCandidate = msg.sender._id === selectedConv.candidate._id;
                        const displayName = msg.sender.role === 'employer' 
                          ? (msg.sender.companyName || msg.sender.name)
                          : msg.sender.name;
                        
                        return (
                          <div
                            key={msg._id}
                            className={`flex ${isSentByCandidate ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                          >
                            <div className={`flex gap-2 max-w-[75%] ${isSentByCandidate ? 'flex-row-reverse' : 'flex-row'}`}>
                              {/* Show avatar on left side for employer messages */}
                              {!isSentByCandidate && (
                                <div className="flex-shrink-0 self-end mb-1">
                                  {msg.sender.profileImage ? (
                                    <img
                                      src={msg.sender.profileImage}
                                      alt={displayName}
                                      className="w-8 h-8 rounded-full object-cover"
                                    />
                                  ) : (
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-semibold">
                                      {getInitials(displayName)}
                                    </div>
                                  )}
                                </div>
                              )}
                              <div className={`flex flex-col ${isSentByCandidate ? 'items-end' : 'items-start'}`}>
                                <div
                                  className={`px-4 py-2.5 rounded-2xl ${
                                    isSentByCandidate
                                      ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-tr-sm'
                                      : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-tl-sm'
                                  }`}
                                >
                                  {msg.messageType === 'image' && msg.fileUrl ? (
                                    <div className="flex flex-col gap-2">
                                      <img
                                        src={getFileUrl(msg.fileUrl) || ''}
                                        alt={msg.fileName || 'Image'}
                                        className="max-w-xs rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                                        onClick={() => window.open(getFileUrl(msg.fileUrl) || '', '_blank')}
                                      />
                                      {msg.message && msg.message !== msg.fileName && (
                                        <p className="text-sm whitespace-pre-wrap break-words">{msg.message}</p>
                                      )}
                                    </div>
                                  ) : msg.messageType === 'file' && msg.fileUrl ? (
                                    <div className="flex items-center gap-3">
                                      <div className="flex-shrink-0 w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                                        <Paperclip className="w-5 h-5" />
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <a
                                          href={getFileUrl(msg.fileUrl) || ''}
                                          download={msg.fileName}
                                          className="text-sm font-medium hover:underline block truncate"
                                        >
                                          {msg.fileName || 'File'}
                                        </a>
                                        {msg.fileSize && (
                                          <p className="text-xs opacity-75">{formatFileSize(msg.fileSize)}</p>
                                        )}
                                      </div>
                                    </div>
                                  ) : (
                                    <p className="text-sm whitespace-pre-wrap break-words">{msg.message}</p>
                                  )}
                                </div>
                                <div className="flex items-center gap-1 mt-1 px-1">
                                  <span className="text-xs text-gray-500 dark:text-gray-400">
                                    {formatMessageTime(msg.createdAt)}
                                  </span>
                                  {isSentByCandidate && (
                                    <span className={`${msg.isRead ? 'text-blue-400' : 'text-gray-400'}`}>
                                      {msg.isRead ? (
                                        <CheckCheck className="w-3.5 h-3.5" />
                                      ) : (
                                        <Check className="w-3.5 h-3.5" />
                                      )}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      <div ref={messagesEndRef} />
                    </>
                  )}
                  
                  {/* New Message Indicator */}
                  {showNewMessageIndicator && !isAtBottom && (
                    <div className="sticky bottom-4 left-0 right-0 flex justify-center pointer-events-none">
                      <button
                        onClick={() => scrollToBottom('smooth')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium pointer-events-auto transition-all hover:scale-105"
                      >
                        <MessageSquare className="w-4 h-4" />
                        New message
                      </button>
                    </div>
                  )}
                </div>

                {/* Message Input */}
                <div className="p-3 sm:p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex-shrink-0">
                  {/* Hidden file inputs */}
                  <input
                    type="file"
                    ref={imageInputRef}
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                    aria-label="Upload image"
                  />
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    className="hidden"
                    aria-label="Upload file"
                  />
                  
                  <div className="flex items-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => imageInputRef.current?.click()}
                      disabled={uploadingFile}
                      className="rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all p-2"
                      icon={<Image className="w-4 h-4" />}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingFile}
                      className="rounded-full hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-300 dark:hover:border-purple-700 transition-all p-2"
                      icon={<Paperclip className="w-4 h-4" />}
                    />
                    <div className="flex-1 relative">
                      <textarea
                        ref={textareaRef}
                        value={messageText}
                        onChange={handleTextareaChange}
                        onKeyPress={handleKeyPress}
                        placeholder="Type your message..."
                        disabled={sendingMessage}
                        className="w-full px-4 py-3 pr-12 rounded-2xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent resize-none scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 disabled:opacity-50 max-h-[120px] min-h-[48px]"
                        rows={1}
                      />
                      <div className="absolute right-2 bottom-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={toggleEmojiPicker}
                          className="rounded-full hover:bg-yellow-50 dark:hover:bg-yellow-900/20 hover:border-yellow-300 dark:hover:border-yellow-700 transition-all p-2"
                          icon={showEmojiPicker ? <X className="w-4 h-4" /> : <Smile className="w-4 h-4" />}
                        />
                      </div>
                      
                      {/* Emoji Picker */}
                      {showEmojiPicker && (
                        <div 
                          ref={emojiPickerRef}
                          className="absolute bottom-14 right-0 z-50 rounded-lg overflow-hidden max-w-[350px] w-full"
                        >
                          <EmojiPicker
                            onEmojiClick={handleEmojiClick}
                            width="100%"
                            height={400}
                            searchDisabled={false}
                            skinTonesDisabled={false}
                            previewConfig={{
                              showPreview: false
                            }}
                          />
                        </div>
                      )}
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleSendMessage}
                      disabled={!messageText.trim() || sendingMessage}
                      className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all p-3 disabled:opacity-50 disabled:cursor-not-allowed"
                      icon={<Send className="w-5 h-5" />}
                    />
                  </div>
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 h-4">
                    {sendingMessage && <span>Sending...</span>}
                    {uploadingFile && <span>Uploading file...</span>}
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="h-full flex items-center justify-center border-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
                <CardContent className="text-center p-8">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-full mx-auto mb-6 w-24 h-24 flex items-center justify-center">
                    <MessageSquare className="w-12 h-12 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    Select a conversation
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                    Choose a conversation from the list to start chatting with employers
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
      </div>
    </CandidateDashboardLayout>
  );
};

export default CandidateChatPage;
