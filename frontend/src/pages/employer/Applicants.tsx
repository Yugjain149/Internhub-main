import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployerDashboardLayout from './EmployerDashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { getRecentApplicants, updateApplicationStatus } from '../../services/jobs';
import { getOrCreateConversation } from '../../services/chat';
import ROUTES from '../../utils/routes';
import {
  Users,
  Search,
  Filter,
  Mail,
  Phone,
  Calendar,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Star,
  MessageSquare,
  RefreshCw,
} from 'lucide-react';

type ApplicationStatus = 'pending' | 'reviewing' | 'shortlisted' | 'interview' | 'rejected' | 'accepted';

interface Applicant {
  id: string;
  name: string;
  email: string;
  phone?: string;
  jobTitle: string;
  jobId: string;
  appliedDate: string;
  status: ApplicationStatus;
  experience?: unknown[];
  skills: string[];
  resumeUrl?: string;
  coverLetter?: string;
  candidateId?: string | { _id: string };
}

const ApplicantsPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'all'>('all');
  const [jobFilter, setJobFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);
  const [startingChat, setStartingChat] = useState<string | null>(null);

  // Fetch applicants data
  const fetchApplicants = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      else setRefreshing(true);

      const response = await getRecentApplicants(100);
      console.log('✅ Applicants Response:', response);

      if (response && Array.isArray(response)) {
        setApplicants(response);
      } else if (response?.success && response?.data) {
        setApplicants(response.data);
      } else {
        console.warn('⚠️ Unexpected response format:', response);
        setApplicants([]);
      }
    } catch (error) {
      console.error('❌ Error fetching applicants:', error);
      setApplicants([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  // Get unique job titles for filter
  const jobs = Array.from(new Set(applicants.map(a => a.jobTitle)));

  const filteredApplicants = applicants.filter((applicant) => {
    const matchesSearch =
      applicant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      applicant.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || applicant.status === statusFilter;
    const matchesJob = jobFilter === 'all' || applicant.jobTitle === jobFilter;
    return matchesSearch && matchesStatus && matchesJob;
  });

  const getStatusBadgeVariant = (status: ApplicationStatus) => {
    switch (status) {
      case 'accepted':
        return 'success';
      case 'interview':
        return 'primary';
      case 'shortlisted':
        return 'warning';
      case 'reviewing':
        return 'info';
      case 'rejected':
        return 'danger';
      case 'pending':
        return 'gray';
      default:
        return 'gray';
    }
  };

  const getStatusIcon = (status: ApplicationStatus) => {
    switch (status) {
      case 'accepted':
        return CheckCircle;
      case 'interview':
      case 'shortlisted':
        return Star;
      case 'reviewing':
        return Eye;
      case 'rejected':
        return XCircle;
      case 'pending':
        return Clock;
      default:
        return Clock;
    }
  };

  const stats = {
    total: applicants.length,
    pending: applicants.filter((a) => a.status === 'pending').length,
    shortlisted: applicants.filter((a) => a.status === 'shortlisted').length,
    interview: applicants.filter((a) => a.status === 'interview').length,
  };

  const handleStatusChange = async (applicant: Applicant, newStatus: ApplicationStatus) => {
    try {
      setUpdatingStatus(applicant.id);
      
      await updateApplicationStatus(applicant.jobId, applicant.id, newStatus);
      
      // Update local state
      setApplicants(prev => prev.map(a => 
        a.id === applicant.id ? { ...a, status: newStatus } : a
      ));
      
      alert(`Status updated to ${newStatus} successfully!`);
    } catch (error) {
      console.error('Error updating status:', error);
      alert(error instanceof Error ? error.message : 'Failed to update status');
    } finally {
      setUpdatingStatus(null);
    }
  };

  const handleRefresh = () => {
    fetchApplicants(false);
  };

  const handleViewResume = (resumeUrl?: string) => {
    if (resumeUrl) {
      const url = resumeUrl.startsWith('http') 
        ? resumeUrl 
        : `${import.meta.env.VITE_API_BASE?.replace('/api', '') || 'http://localhost:5000'}${resumeUrl}`;
      window.open(url, '_blank');
    } else {
      alert('Resume not available');
    }
  };

  const handleMessageCandidate = async (applicant: Applicant) => {
    try {
      setStartingChat(applicant.id);
      
      console.log('📧 Starting chat with applicant:', {
        applicantId: applicant.id,
        candidateId: applicant.candidateId,
        jobId: applicant.jobId,
        name: applicant.name
      });
      
      // Extract candidate ID
      const candidateId = typeof applicant.candidateId === 'string' 
        ? applicant.candidateId 
        : applicant.candidateId?._id;
      
      console.log('📧 Extracted candidateId:', candidateId);
      
      if (!candidateId) {
        throw new Error('Candidate ID not found');
      }
      
      // Get or create conversation with this candidate for this job
      console.log('📧 Creating conversation with jobId:', applicant.jobId, 'candidateId:', candidateId);
      await getOrCreateConversation(applicant.jobId, candidateId);
      
      // Navigate to chat page
      navigate(ROUTES.EMPLOYER.CHAT);
    } catch (error) {
      console.error('Error starting chat:', error);
      alert(error instanceof Error ? error.message : 'Failed to start chat');
    } finally {
      setStartingChat(null);
    }
  };

  if (loading) {
    return (
      <EmployerDashboardLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading applicants...</p>
          </div>
        </div>
      </EmployerDashboardLayout>
    );
  }

  return (
    <EmployerDashboardLayout>
      <div className="space-y-6">
        {/* Enhanced Header */}
        <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl shadow-xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-48 h-48 bg-white opacity-5 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Job Applicants</h1>
                <p className="text-blue-100 text-sm">Review and manage applications for your job postings</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              icon={refreshing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
              onClick={handleRefresh}
              disabled={refreshing}
              className="border-white/30 text-white hover:bg-white/10"
            >
              Refresh
            </Button>
          </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <Users className="w-7 h-7 text-white" />
                </div>
              </div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Applications</p>
              <p className="text-4xl font-bold text-gray-900 dark:text-white mb-1">{stats.total}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">All time applications</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-orange-100 dark:from-yellow-900/20 dark:to-orange-800/20 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <Clock className="w-7 h-7 text-white" />
                </div>
              </div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Pending Review</p>
              <p className="text-4xl font-bold text-gray-900 dark:text-white mb-1">{stats.pending}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Awaiting your review</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <Star className="w-7 h-7 text-white" />
                </div>
              </div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Shortlisted</p>
              <p className="text-4xl font-bold text-gray-900 dark:text-white mb-1">{stats.shortlisted}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Top candidates selected</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-7 h-7 text-white" />
                </div>
              </div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Interview Stage</p>
              <p className="text-4xl font-bold text-gray-900 dark:text-white mb-1">{stats.interview}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Ready for interview</p>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Filter Section */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white transition-all"
                  />
                </div>
              </div>
              <select
                value={jobFilter}
                onChange={(e) => setJobFilter(e.target.value)}
                aria-label="Filter by job"
                className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="all">All Jobs</option>
                {jobs.map((job) => (
                  <option key={job} value={job}>
                    {job}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ApplicationStatus | 'all')}
                aria-label="Filter by status"
                className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="reviewing">Reviewing</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="interview">Interview</option>
                <option value="rejected">Rejected</option>
                <option value="accepted">Accepted</option>
              </select>
              <Button variant="outline" icon={<Filter className="w-4 h-4" />} className="px-6 rounded-xl font-semibold">
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Applicants List or Empty State */}
        {filteredApplicants.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {searchTerm || statusFilter !== 'all' || jobFilter !== 'all' 
                  ? 'No applicants found' 
                  : 'No applications yet'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {searchTerm || statusFilter !== 'all' || jobFilter !== 'all'
                  ? 'Try adjusting your search or filters'
                  : 'Applications will appear here once candidates apply to your jobs'}
              </p>
              {(searchTerm || statusFilter !== 'all' || jobFilter !== 'all') && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm('');
                    setStatusFilter('all');
                    setJobFilter('all');
                  }}
                >
                  Clear Filters
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredApplicants.map((applicant) => {
              const StatusIcon = getStatusIcon(applicant.status);
              return (
              <Card key={applicant.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Left Section - Applicant Info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg text-white text-xl font-bold group-hover:scale-110 transition-transform">
                          {applicant.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                              {applicant.name}
                            </h3>
                            <Badge variant={getStatusBadgeVariant(applicant.status)}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {applicant.status.charAt(0).toUpperCase() + applicant.status.slice(1)}
                            </Badge>
                          </div>
                          <p className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-3">
                            Applied for: {applicant.jobTitle}
                          </p>
                          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                            <span className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-700 px-3 py-1.5 rounded-lg">
                              <Mail className="w-4 h-4 text-blue-600" />
                              {applicant.email}
                            </span>
                            <span className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-700 px-3 py-1.5 rounded-lg">
                              <Phone className="w-4 h-4 text-green-600" />
                              {applicant.phone}
                            </span>
                            <span className="flex items-center gap-1.5 bg-gray-50 dark:bg-gray-700 px-3 py-1.5 rounded-lg">
                              <Calendar className="w-4 h-4 text-purple-600" />
                              {new Date(applicant.appliedDate).toLocaleDateString('en-GB')}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {applicant.skills.map((skill, index) => (
                              <Badge key={index} variant="info" size="sm" className="font-medium">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Section - Actions */}
                    <div className="flex flex-col justify-between gap-3 lg:min-w-[200px]">
                      <div className="flex flex-wrap lg:flex-col gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          icon={<Eye className="w-4 h-4" />} 
                          className="flex-1 lg:flex-none rounded-xl font-semibold"
                          onClick={() => alert('Profile view coming soon!')}
                        >
                          View Profile
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          icon={<FileText className="w-4 h-4" />} 
                          className="flex-1 lg:flex-none rounded-xl font-semibold"
                          onClick={() => handleViewResume(applicant.resumeUrl)}
                          disabled={!applicant.resumeUrl}
                        >
                          Resume
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          icon={<MessageSquare className="w-4 h-4" />} 
                          className="flex-1 lg:flex-none rounded-xl font-semibold"
                          onClick={() => handleMessageCandidate(applicant)}
                          disabled={startingChat === applicant.id}
                        >
                          {startingChat === applicant.id ? 'Opening...' : 'Message'}
                        </Button>
                      </div>
                      
                      {/* Status-specific Actions */}
                      {applicant.status === 'pending' && (
                        <div className="flex flex-col gap-2">
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => handleStatusChange(applicant, 'shortlisted')}
                            className="rounded-xl font-bold"
                            disabled={updatingStatus === applicant.id}
                          >
                            {updatingStatus === applicant.id ? '...' : '✓ Shortlist'}
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleStatusChange(applicant, 'rejected')}
                            className="rounded-xl font-bold"
                            disabled={updatingStatus === applicant.id}
                          >
                            {updatingStatus === applicant.id ? '...' : '✕ Reject'}
                          </Button>
                        </div>
                      )}
                      {applicant.status === 'shortlisted' && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleStatusChange(applicant, 'interview')}
                          className="rounded-xl font-bold"
                          disabled={updatingStatus === applicant.id}
                        >
                          {updatingStatus === applicant.id ? '...' : 'Schedule Interview'}
                        </Button>
                      )}
                      {applicant.status === 'interview' && (
                        <div className="flex flex-col gap-2">
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => handleStatusChange(applicant, 'accepted')}
                            className="rounded-xl font-bold"
                            disabled={updatingStatus === applicant.id}
                          >
                            {updatingStatus === applicant.id ? '...' : '✓ Accept'}
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleStatusChange(applicant, 'rejected')}
                            className="rounded-xl font-bold"
                            disabled={updatingStatus === applicant.id}
                          >
                            {updatingStatus === applicant.id ? '...' : '✕ Reject'}
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          </div>
        )}
      </div>
    </EmployerDashboardLayout>
  );
};

export default ApplicantsPage;
