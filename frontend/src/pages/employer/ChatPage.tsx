import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MessageSquare, Send, Search, Phone, Video, MoreVertical, Image, Paperclip, Smile, Check, CheckCheck, Briefcase, MapPin, Settings, Plus, Users, Star, FileText, Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import EmojiPicker, { type EmojiClickData } from 'emoji-picker-react';
import EmployerDashboardLayout from './EmployerDashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import * as chatService from '../../services/chat';
import { showErrorToast } from '../../utils/toast';

const EmployerChatPage: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<'all' | 'applied' | 'shortlisted' | 'interview' | 'offered'>('all');
  const [conversations, setConversations] = useState<chatService.Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messages, setMessages] = useState<chatService.Message[]>([]);
  const [messageText, setMessageText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [sendingMessage, setSendingMessage] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const filterScrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [showNewMessageIndicator, setShowNewMessageIndicator] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const emojiPickerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const checkScrollButtons = () => {
    if (filterScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = filterScrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scrollFilters = (direction: 'left' | 'right') => {
    if (filterScrollRef.current) {
      const scrollAmount = 200;
      filterScrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    checkScrollButtons();
    window.addEventListener('resize', checkScrollButtons);
    return () => window.removeEventListener('resize', checkScrollButtons);
  }, []);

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

  // Load conversations
  const loadConversations = useCallback(async () => {
    try {
      setLoading(true);
      const data = await chatService.getConversations();
      console.log('🔍 Conversations Data:', data);
      console.log('🔍 First Conversation:', data[0]);
      if (data[0]) {
        console.log('🔍 Candidate Data:', data[0].candidate);
        console.log('🔍 Profile Image:', data[0].candidate?.profileImage);
      }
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
            ? { ...conv, unreadCountEmployer: 0 }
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

  const getProfileImageUrl = (profileImage?: string) => {
    if (!profileImage) return null;
    
    // If it's already a full URL, return as is
    if (profileImage.startsWith('http://') || profileImage.startsWith('https://')) {
      return profileImage;
    }
    
    // Construct URL from backend
    const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';
    const baseURL = API_BASE.replace('/api', '');
    
    // Ensure proper path formatting
    const path = profileImage.startsWith('/') ? profileImage : `/${profileImage}`;
    const fullUrl = `${baseURL}${path}`;
    
    console.log('🖼️ Profile Image URL:', {
      profileImage,
      baseURL,
      fullUrl
    });
    
    return fullUrl;
  };

  const selectedConv = conversations.find(c => c._id === selectedConversation);

  const filteredConversations = conversations.filter(conv => {
    // Search filter
    const matchesSearch = conv.candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.jobId.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (conv.jobId.company && conv.jobId.company.toLowerCase().includes(searchTerm.toLowerCase()));
    
    // Status filter - if 'all', show everything
    if (filterStatus === 'all') {
      return matchesSearch;
    }
    
    // Check if candidate has the specific status (default to 'applied' if not set)
    const candidateStatus = (conv.candidate?.applicationStatus || 'applied').toLowerCase();
    const requestedStatus = filterStatus.toLowerCase();
    
    console.log('🔍 Filter Check:', {
      candidate: conv.candidate.name,
      candidateStatus,
      requestedStatus,
      matches: candidateStatus === requestedStatus
    });
    
    return matchesSearch && candidateStatus === requestedStatus;
  });

  console.log('📊 Filter Status:', filterStatus);
  console.log('📊 Total Conversations:', conversations.length);
  console.log('📊 Filtered Conversations:', filteredConversations.length);

  if (loading) {
    return (
      <EmployerDashboardLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </EmployerDashboardLayout>
    );
  }

  return (
    <EmployerDashboardLayout>
      <div className="flex flex-col h-[calc(100vh-80px)]">
        {/* Header */}
        <div className="mb-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-2 sm:gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl shadow-lg">
                  <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                Messages
              </h1>
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mt-1 ml-11 sm:ml-12">
                Connect with candidates and manage applications
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Settings className="w-4 h-4" />
                Settings
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2 sm:gap-4 flex-1 min-h-0 overflow-hidden">
          {/* Conversations List */}
          <div className="col-span-12 lg:col-span-4 xl:col-span-3 h-full overflow-hidden">
            <Card className="h-full flex flex-col shadow-lg border-0 bg-white dark:bg-gray-900">
              <CardContent className="p-3 sm:p-4 flex-1 flex flex-col min-h-0 overflow-hidden">
                {/* Header with New Chat Button */}
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">Candidates</h2>
                  <Button variant="primary" size="sm" className="gap-1">
                    <Plus className="w-4 h-4" />
                    New
                  </Button>
                </div>

                {/* Search */}
                <div className="mb-3 sm:mb-4">
                  <div className="relative">
                    <Input
                      placeholder="Search candidates..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      icon={<Search className="w-4 h-4" />}
                      className="pl-10 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                    />
                  </div>
                </div>

                {/* Filter Tabs */}
                <div className="relative mb-3 sm:mb-4">
                  {/* Left Arrow */}
                  {showLeftArrow && (
                    <button
                      onClick={() => scrollFilters('left')}
                      className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-900 shadow-lg rounded-full p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                      aria-label="Scroll left"
                    >
                      <ChevronLeft className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                    </button>
                  )}
                  
                  {/* Scrollable Filter Container */}
                  <div 
                    ref={filterScrollRef}
                    onScroll={checkScrollButtons}
                    className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide scroll-smooth"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    <Button
                      variant={filterStatus === 'all' ? 'primary' : 'outline'}
                      size="sm"
                      className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-all flex-shrink-0 ${
                        filterStatus === 'all' 
                          ? 'bg-blue-600 text-white shadow-md' 
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                      onClick={() => setFilterStatus('all')}
                    >
                      <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                      All
                    </Button>
                    <Button
                      variant={filterStatus === 'applied' ? 'primary' : 'outline'}
                      size="sm"
                      className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-all flex-shrink-0 ${
                        filterStatus === 'applied' 
                          ? 'bg-blue-600 text-white shadow-md' 
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                      onClick={() => setFilterStatus('applied')}
                    >
                      <FileText className="w-3.5 h-3.5 mr-1.5" />
                      Applied
                    </Button>
                    <Button
                      variant={filterStatus === 'shortlisted' ? 'primary' : 'outline'}
                      size="sm"
                      className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-all flex-shrink-0 ${
                        filterStatus === 'shortlisted' 
                          ? 'bg-blue-600 text-white shadow-md' 
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                      onClick={() => setFilterStatus('shortlisted')}
                    >
                      <Star className="w-3.5 h-3.5 mr-1.5" />
                      Shortlisted
                    </Button>
                    <Button
                      variant={filterStatus === 'interview' ? 'primary' : 'outline'}
                      size="sm"
                      className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-all flex-shrink-0 ${
                        filterStatus === 'interview' 
                          ? 'bg-blue-600 text-white shadow-md' 
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                      onClick={() => setFilterStatus('interview')}
                    >
                      <Users className="w-3.5 h-3.5 mr-1.5" />
                      Interview
                    </Button>
                  </div>

                  {/* Right Arrow */}
                  {showRightArrow && (
                    <button
                      onClick={() => scrollFilters('right')}
                      className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white dark:bg-gray-900 shadow-lg rounded-full p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
                      aria-label="Scroll right"
                    >
                      <ChevronRight className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                    </button>
                  )}
                </div>

                {/* Conversations */}
                <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
                  {filteredConversations.length === 0 ? (
                    <div className="text-center py-8">
                      <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-500 dark:text-gray-400">
                        No conversations yet
                      </p>
                      <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
                        Start a conversation with candidates
                      </p>
                    </div>
                  ) : (
                    filteredConversations.map((conv) => (
                      <div
                        key={conv._id}
                        onClick={() => setSelectedConversation(conv._id)}
                        className={`p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                          selectedConversation === conv._id
                            ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-2 border-blue-200 dark:border-blue-700 shadow-md'
                            : 'hover:bg-gray-50 dark:hover:bg-gray-800 border border-transparent'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="relative flex-shrink-0">
                            {conv.candidate.profileImage && getProfileImageUrl(conv.candidate.profileImage) ? (
                              <img
                                src={getProfileImageUrl(conv.candidate.profileImage)!}
                                alt={conv.candidate.name}
                                className="w-12 h-12 rounded-full object-cover"
                                onError={(e) => {
                                  console.error('Image load error:', conv.candidate.profileImage);
                                  e.currentTarget.style.display = 'none';
                                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                }}
                              />
                            ) : null}
                            <div className={conv.candidate.profileImage && getProfileImageUrl(conv.candidate.profileImage) ? 'hidden' : 'w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm'}>
                              {getInitials(conv.candidate.name)}
                            </div>
                            {conv.unreadCountEmployer > 0 && (
                              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg">
                                {conv.unreadCountEmployer}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-semibold text-gray-900 dark:text-white truncate text-sm">
                                {conv.candidate.name}
                              </h3>
                              <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
                                {formatTime(conv.lastMessageTime)}
                              </span>
                            </div>
                            <p className="text-xs text-blue-600 dark:text-blue-400 font-medium truncate mt-0.5">
                              {conv.jobId.title}
                            </p>
                            {conv.candidate.location && (
                              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                {conv.candidate.location}
                              </p>
                            )}
                            <p className={`text-sm truncate mt-1 ${
                              conv.unreadCountEmployer > 0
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
              <Card className="h-full flex flex-col shadow-xl border-0 bg-white dark:bg-gray-900 overflow-hidden">
                {/* Chat Header */}
                <div className="p-3 sm:p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="relative w-12 h-12 flex-shrink-0">
                        {selectedConv.candidate.profileImage && getProfileImageUrl(selectedConv.candidate.profileImage) ? (
                          <img
                            src={getProfileImageUrl(selectedConv.candidate.profileImage)!}
                            alt={selectedConv.candidate.name}
                            className="w-12 h-12 rounded-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                              if (fallback) fallback.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        <div 
                          className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 items-center justify-center text-white font-semibold"
                          style={{ display: selectedConv.candidate.profileImage && getProfileImageUrl(selectedConv.candidate.profileImage) ? 'none' : 'flex' }}
                        >
                          {getInitials(selectedConv.candidate.name)}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h2 className="font-bold text-gray-900 dark:text-white truncate">
                          {selectedConv.candidate.name}
                        </h2>
                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <Briefcase className="w-3.5 h-3.5" />
                          <span className="truncate">{selectedConv.jobId.title}</span>
                        </div>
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

                  {/* Candidate Info */}
                  {selectedConv.candidate && (
                    <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex flex-wrap gap-2 text-xs">
                        {selectedConv.candidate.skills && selectedConv.candidate.skills.length > 0 && (
                          <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                            <span className="font-medium">Skills:</span>
                            <div className="flex gap-1">
                              {selectedConv.candidate.skills.slice(0, 3).map((skill, idx) => (
                                <Badge key={idx} variant="info" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                              {selectedConv.candidate.skills.length > 3 && (
                                <Badge variant="gray" className="text-xs">
                                  +{selectedConv.candidate.skills.length - 3}
                                </Badge>
                              )}
                            </div>
                          </div>
                        )}
                        {selectedConv.candidate.experience && Array.isArray(selectedConv.candidate.experience) && selectedConv.candidate.experience.length > 0 && (
                          <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                            <Calendar className="w-3 h-3" />
                            <span>{selectedConv.candidate.experience.length} {selectedConv.candidate.experience.length === 1 ? 'experience' : 'experiences'}</span>
                          </div>
                        )}
                        {selectedConv.candidate.location && (
                          <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400">
                            <MapPin className="w-3 h-3" />
                            <span>{selectedConv.candidate.location}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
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
                        // Employer is the current user viewing this page
                        // Check if this message was sent by the employer (current user)
                        const isSentByEmployer = msg.sender._id === selectedConv.employer._id;
                        return (
                          <div
                            key={msg._id}
                            className={`flex ${isSentByEmployer ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                          >
                            <div className={`flex gap-2 max-w-[75%] ${isSentByEmployer ? 'flex-row-reverse' : 'flex-row'}`}>
                              {/* Show avatar on left side for candidate messages */}
                              {!isSentByEmployer && (
                                <div className="flex-shrink-0 self-end mb-1">
                                  <div className="w-8 h-8 relative">
                                    {msg.sender.profileImage && getProfileImageUrl(msg.sender.profileImage) ? (
                                      <img
                                        src={getProfileImageUrl(msg.sender.profileImage)!}
                                        alt={msg.sender.name}
                                        className="w-8 h-8 rounded-full object-cover"
                                        onError={(e) => {
                                          e.currentTarget.style.display = 'none';
                                          const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                                          if (fallback) fallback.style.display = 'flex';
                                        }}
                                      />
                                    ) : null}
                                    <div 
                                      className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 items-center justify-center text-white text-xs font-semibold"
                                      style={{ display: msg.sender.profileImage && getProfileImageUrl(msg.sender.profileImage) ? 'none' : 'flex' }}
                                    >
                                      {getInitials(msg.sender.name)}
                                    </div>
                                  </div>
                                </div>
                              )}
                              <div className={`flex flex-col ${isSentByEmployer ? 'items-end' : 'items-start'}`}>
                                <div
                                  className={`px-4 py-2.5 rounded-2xl shadow-sm ${
                                    isSentByEmployer
                                      ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-tr-sm'
                                      : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-tl-sm'
                                  }`}
                                >
                                  <p className="text-sm whitespace-pre-wrap break-words">{msg.message}</p>
                                </div>
                                <div className="flex items-center gap-1 mt-1 px-1">
                                  <span className="text-xs text-gray-500 dark:text-gray-400">
                                    {formatMessageTime(msg.createdAt)}
                                  </span>
                                  {isSentByEmployer && (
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
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-sm font-medium pointer-events-auto transition-all hover:scale-105"
                      >
                        <MessageSquare className="w-4 h-4" />
                        New message
                      </button>
                    </div>
                  )}
                </div>

                {/* Message Input */}
                <div className="p-3 sm:p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 flex-shrink-0">
                  {/* Quick Actions */}
                  <div className="flex items-center gap-2 mb-2 overflow-x-auto pb-2 scrollbar-hide">
                    <Button variant="outline" size="sm" className="gap-1.5 whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5" />
                      Schedule Interview
                    </Button>
                    <Button variant="outline" size="sm" className="gap-1.5 whitespace-nowrap">
                      <FileText className="w-3.5 h-3.5" />
                      Request Document
                    </Button>
                    <Button variant="outline" size="sm" className="gap-1.5 whitespace-nowrap">
                      <Star className="w-3.5 h-3.5" />
                      Shortlist
                    </Button>
                  </div>

                  <div className="flex items-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-700 transition-all p-2"
                      icon={<Image className="w-4 h-4" />}
                    />
                    <Button
                      variant="outline"
                      size="sm"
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
                        className="w-full px-4 py-3 pr-12 rounded-2xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent resize-none scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 disabled:opacity-50"
                        rows={1}
                        style={{ maxHeight: '120px', minHeight: '48px' }}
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
                          className="absolute bottom-14 right-0 z-50 shadow-2xl rounded-lg overflow-hidden"
                          style={{ 
                            maxWidth: '350px',
                            width: '100%'
                          }}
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
                      className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all p-3 disabled:opacity-50 disabled:cursor-not-allowed"
                      icon={<Send className="w-5 h-5" />}
                    />
                  </div>
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 h-4">
                    {sendingMessage && <span>Sending...</span>}
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="h-full flex items-center justify-center shadow-xl border-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
                <CardContent className="text-center p-8">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-full shadow-2xl mx-auto mb-6 w-24 h-24 flex items-center justify-center">
                    <MessageSquare className="w-12 h-12 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    Select a conversation
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                    Choose a conversation from the list to start chatting with candidates
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </EmployerDashboardLayout>
  );
};

export default EmployerChatPage;
