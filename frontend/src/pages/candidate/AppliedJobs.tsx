import React, { useState, useEffect, useCallback } from 'react';
import CandidateDashboardLayout from './CandidateDashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import { getCandidateApplications } from '../../services/candidate';
import {
  Briefcase,
  MapPin,
  Calendar,
  Clock,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Eye,
  TrendingUp,
  Building2,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Download,
  RefreshCw,
  SortAsc,
  SortDesc,
} from 'lucide-react';

type ApplicationStatus = 'pending' | 'reviewing' | 'shortlisted' | 'interview' | 'rejected' | 'accepted';

interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  location: string;
  appliedDate: string;
  status: ApplicationStatus;
  salary: string;
  salaryMin?: number;
  salaryMax?: number;
  type: string;
  lastUpdate: string;
  daysSinceApplied?: number;
  resumeUrl?: string;
  coverLetter?: string;
  description?: string;
  requirements?: string;
  skills?: string[];
  employerInfo?: {
    id: string;
    name: string;
    email?: string;
  };
}

const AppliedJobs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState('appliedDate');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // State for applications data
  const [applications, setApplications] = useState<Application[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    reviewing: 0,
    interview: 0,
    shortlisted: 0,
    rejected: 0,
    accepted: 0,
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    pageSize: 10,
    totalApplications: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });

  // Debug: Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    console.log('🔐 Authentication Check:');
    console.log('  - Token exists:', !!token);
    console.log('  - Token:', token ? `${token.substring(0, 20)}...` : 'null');
  }, []);

  // Fetch applications
  const fetchApplications = useCallback(async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      else setRefreshing(true);

      const params: {
        page: number;
        limit: number;
        sortBy: string;
        sortOrder: 'asc' | 'desc';
        status?: ApplicationStatus;
        search?: string;
      } = {
        page: currentPage,
        limit: 10,
        sortBy,
        sortOrder,
      };

      if (statusFilter !== 'all') {
        params.status = statusFilter;
      }

      if (searchTerm) {
        params.search = searchTerm;
      }

      const response = await getCandidateApplications(params);
      console.log('✅ Applications Response:', response);
      console.log('✅ Response Type:', typeof response);
      console.log('✅ Response Keys:', response ? Object.keys(response) : 'null');

      // api.ts returns response.data directly, so response IS the data
      // Backend sends: { success: true, message: '...', data: { applications, stats, pagination } }
      // api.ts extracts and returns: { applications, stats, pagination }
      
      if (response && typeof response === 'object') {
        const { applications: apps, stats: statsData, pagination: paginationData } = response;
        
        console.log('✅ Extracted Data:', {
          apps: apps?.length || 0,
          stats: statsData,
          pagination: paginationData
        });
        
        if (apps !== undefined) {
          setApplications((apps || []) as Application[]);
          setStats(statsData || {
            total: 0,
            pending: 0,
            reviewing: 0,
            interview: 0,
            shortlisted: 0,
            rejected: 0,
            accepted: 0,
          });
          setPagination(paginationData || {
            currentPage: 1,
            pageSize: 10,
            totalApplications: 0,
            totalPages: 0,
            hasNextPage: false,
            hasPrevPage: false,
          });
        } else {
          console.warn('⚠️ No applications array in response');
          setApplications([]);
        }
      } else {
        console.warn('⚠️ Unexpected response format:', response);
        setApplications([]);
      }
    } catch (error: unknown) {
      console.error('❌ Error fetching applications:', error);
      console.error('❌ Error message:', error instanceof Error ? error.message : 'Unknown error');
      console.error('❌ Error stack:', error instanceof Error ? error.stack : 'No stack trace');
      
      // Check if it's an authentication error
      if (error instanceof Error && (error.message?.includes('Not authorized') || error.message?.includes('401'))) {
        console.error('❌ Authentication error - User needs to login');
      }
      
      // Set empty state on error
      setApplications([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [currentPage, statusFilter, sortBy, sortOrder, searchTerm]);

  // Fetch on mount and when filters change
  useEffect(() => {
    fetchApplications();
  }, [currentPage, statusFilter, sortBy, sortOrder, fetchApplications]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentPage === 1) {
        fetchApplications();
      } else {
        setCurrentPage(1);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, currentPage, fetchApplications]);

  const getStatusConfig = (status: ApplicationStatus) => {
    const configs = {
      pending: { variant: 'gray' as const, label: 'Pending', icon: Clock, color: '[#A07BFF]', borderColor: 'border-l-[#A07BFF]' },
      reviewing: { variant: 'info' as const, label: 'Under Review', icon: Eye, color: '[#FF729B]', borderColor: 'border-l-[#FF729B]' },
      shortlisted: { variant: 'warning' as const, label: 'Shortlisted', icon: TrendingUp, color: '[#FFD953]', borderColor: 'border-l-[#FFD953]' },
      interview: { variant: 'primary' as const, label: 'Interview', icon: CheckCircle, color: '[#3BF995]', borderColor: 'border-l-[#3BF995]' },
      rejected: { variant: 'danger' as const, label: 'Not Selected', icon: XCircle, color: '[#FF4D6D]', borderColor: 'border-l-[#FF4D6D]' },
      accepted: { variant: 'success' as const, label: 'Accepted', icon: CheckCircle, color: '[#3BF995]', borderColor: 'border-l-[#3BF995]' },
    };
    return configs[status];
  };

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const handleRefresh = () => {
    fetchApplications(false);
  };

  if (loading) {
    return (
      <CandidateDashboardLayout>
        <div className="min-h-screen bg-[#010F2A] flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#0CF2B1] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-[#A8B3CF]">Loading applications...</p>
          </div>
        </div>
      </CandidateDashboardLayout>
    );
  }

  return (
    <CandidateDashboardLayout>
      <div className="min-h-screen bg-[#010F2A] px-4 py-6 md:px-6 lg:px-8 xl:px-12">
        <div className="w-full space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#FFFFFF] flex items-center gap-3">
              <Briefcase className="w-8 h-8 text-[#0CF2B1]" />
              Applied Jobs
            </h1>
            <p className="text-[#A8B3CF] mt-1">
              Track your {stats.total} job applications and their status
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            icon={refreshing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            onClick={handleRefresh}
            disabled={refreshing}
            className="border-[#0CF2B1] text-[#0CF2B1] hover:bg-[#0CF2B1] hover:text-[#010F2A]"
          >
            Refresh
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 w-full">
          <Card 
            className={`cursor-pointer transition-all hover:scale-[1.02] ${
              statusFilter === 'all' 
                ? 'bg-gradient-to-br from-[#3BF995] via-[#00CF65] to-[#4DF589] border-2 border-[#0CF2B1] shadow-xl shadow-[#3BF995]/25' 
                : 'bg-[#0A1A3B] border border-[#0E1F44] hover:border-[#0CF2B1]/50 shadow-lg'
            }`}
            onClick={() => setStatusFilter('all')}
          >
            <CardContent className="p-4 relative">
              <div className="absolute top-2 right-2 w-12 h-12 opacity-10">
                <div className="w-full h-full rounded-full bg-white/40"></div>
              </div>
              <p className={`text-xs font-medium mb-1 ${statusFilter === 'all' ? 'text-white' : 'text-[#A8B3CF]'}`}>
                Total
              </p>
              <p className={`text-2xl font-bold ${statusFilter === 'all' ? 'text-white' : 'text-white'}`}>
                {stats.total}
              </p>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all hover:scale-[1.02] ${
              statusFilter === 'pending' 
                ? 'bg-gradient-to-br from-[#A07BFF] via-[#6B4EFF] to-[#8B5CF6] border-2 border-[#A07BFF] shadow-xl shadow-[#A07BFF]/25' 
                : 'bg-[#0A1A3B] border border-[#0E1F44] hover:border-[#A07BFF]/50 shadow-lg'
            }`}
            onClick={() => setStatusFilter('pending')}
          >
            <CardContent className="p-4 relative">
              <div className="absolute top-2 right-2 w-12 h-12 opacity-10">
                <div className="w-full h-full rounded-full bg-white/40"></div>
              </div>
              <p className={`text-xs font-medium mb-1 ${statusFilter === 'pending' ? 'text-white' : 'text-[#A8B3CF]'}`}>
                Pending
              </p>
              <p className={`text-2xl font-bold ${statusFilter === 'pending' ? 'text-white' : 'text-white'}`}>
                {stats.pending}
              </p>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all hover:scale-[1.02] ${
              statusFilter === 'reviewing' 
                ? 'bg-gradient-to-br from-[#FF729B] via-[#FF4D6D] to-[#F472B6] border-2 border-[#FF729B] shadow-xl shadow-[#FF729B]/25' 
                : 'bg-[#0A1A3B] border border-[#0E1F44] hover:border-[#FF729B]/50 shadow-lg'
            }`}
            onClick={() => setStatusFilter('reviewing')}
          >
            <CardContent className="p-4 relative">
              <div className="absolute top-2 right-2 w-12 h-12 opacity-10">
                <div className="w-full h-full rounded-full bg-white/40"></div>
              </div>
              <p className={`text-xs font-medium mb-1 ${statusFilter === 'reviewing' ? 'text-white' : 'text-[#A8B3CF]'}`}>
                Reviewing
              </p>
              <p className={`text-2xl font-bold ${statusFilter === 'reviewing' ? 'text-white' : 'text-white'}`}>
                {stats.reviewing}
              </p>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all hover:scale-[1.02] ${
              statusFilter === 'shortlisted' 
                ? 'bg-gradient-to-br from-[#FFD953] via-[#FEBE4F] to-[#F59E0B] border-2 border-[#FFD953] shadow-xl shadow-[#FFD953]/25' 
                : 'bg-[#0A1A3B] border border-[#0E1F44] hover:border-[#FFD953]/50 shadow-lg'
            }`}
            onClick={() => setStatusFilter('shortlisted')}
          >
            <CardContent className="p-4 relative">
              <div className="absolute top-2 right-2 w-12 h-12 opacity-10">
                <div className="w-full h-full rounded-full bg-white/30"></div>
              </div>
              <p className={`text-xs font-medium mb-1 ${statusFilter === 'shortlisted' ? 'text-black' : 'text-[#A8B3CF]'}`}>
                Shortlisted
              </p>
              <p className={`text-2xl font-bold ${statusFilter === 'shortlisted' ? 'text-black' : 'text-white'}`}>
                {stats.shortlisted}
              </p>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all hover:scale-[1.02] ${
              statusFilter === 'interview' 
                ? 'bg-gradient-to-br from-[#3BF995] via-[#00CF65] to-[#4DF589] border-2 border-[#3BF995] shadow-xl shadow-[#3BF995]/25' 
                : 'bg-[#0A1A3B] border border-[#0E1F44] hover:border-[#3BF995]/50 shadow-lg'
            }`}
            onClick={() => setStatusFilter('interview')}
          >
            <CardContent className="p-4 relative">
              <div className="absolute top-2 right-2 w-12 h-12 opacity-10">
                <div className="w-full h-full rounded-full bg-white/40"></div>
              </div>
              <p className={`text-xs font-medium mb-1 ${statusFilter === 'interview' ? 'text-white' : 'text-[#A8B3CF]'}`}>
                Interview
              </p>
              <p className={`text-2xl font-bold ${statusFilter === 'interview' ? 'text-white' : 'text-white'}`}>
                {stats.interview}
              </p>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all hover:scale-[1.02] ${
              statusFilter === 'rejected' 
                ? 'bg-gradient-to-br from-[#FF4D6D] via-[#FF729B] to-[#F472B6] border-2 border-[#FF4D6D] shadow-xl shadow-[#FF4D6D]/25' 
                : 'bg-[#0A1A3B] border border-[#0E1F44] hover:border-[#FF4D6D]/50 shadow-lg'
            }`}
            onClick={() => setStatusFilter('rejected')}
          >
            <CardContent className="p-4 relative">
              <div className="absolute top-2 right-2 w-12 h-12 opacity-10">
                <div className="w-full h-full rounded-full bg-white/40"></div>
              </div>
              <p className={`text-xs font-medium mb-1 ${statusFilter === 'rejected' ? 'text-white' : 'text-[#A8B3CF]'}`}>
                Rejected
              </p>
              <p className={`text-2xl font-bold ${statusFilter === 'rejected' ? 'text-white' : 'text-white'}`}>
                {stats.rejected}
              </p>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all hover:scale-[1.02] ${
              statusFilter === 'accepted' 
                ? 'bg-gradient-to-br from-[#3BF995] via-[#00CF65] to-[#4DF589] border-2 border-[#3BF995] shadow-xl shadow-[#3BF995]/25' 
                : 'bg-[#0A1A3B] border border-[#0E1F44] hover:border-[#3BF995]/50 shadow-lg'
            }`}
            onClick={() => setStatusFilter('accepted')}
          >
            <CardContent className="p-4 relative">
              <div className="absolute top-2 right-2 w-12 h-12 opacity-10">
                <div className="w-full h-full rounded-full bg-white/40"></div>
              </div>
              <p className={`text-xs font-medium mb-1 ${statusFilter === 'accepted' ? 'text-white' : 'text-[#A8B3CF]'}`}>
                Accepted
              </p>
              <p className={`text-2xl font-bold ${statusFilter === 'accepted' ? 'text-white' : 'text-white'}`}>
                {stats.accepted}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Search, Filter and Sort */}
        <Card className="relative overflow-hidden bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44]">
          <CardContent className="p-6 relative">
            {/* Decorative elements */}
            <div className="absolute top-2 right-2 w-12 h-12 opacity-5">
              <div className="w-full h-full rounded-full bg-[#0CF2B1]/30"></div>
            </div>
            <div className="flex flex-col xl:flex-row gap-4 w-full">
              <div className="flex-1 w-full">
                <div className="relative">
                  <Input
                    placeholder="Search by job title or company..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    icon={<Search className="w-4 h-4 text-[#A8B3CF]" />}
                    className="bg-[#0E1F44] border-[#0E1F44] text-[#FFFFFF] placeholder-[#A8B3CF] focus:border-[#0CF2B1] focus:ring-[#0CF2B1]/20"
                  />
                </div>
              </div>
              <div className="flex gap-2 flex-wrap justify-start xl:justify-end w-full xl:w-auto">
                <Button 
                  variant="outline" 
                  size="sm"
                  icon={sortOrder === 'desc' ? <SortDesc className="w-4 h-4" /> : <SortAsc className="w-4 h-4" />}
                  onClick={() => handleSort('appliedDate')}
                  className={`border-[#0E1F44] text-[#A8B3CF] hover:bg-[#0CF2B1] hover:text-[#010F2A] ${sortBy === 'appliedDate' ? 'bg-[#0CF2B1] text-[#010F2A] border-[#0CF2B1]' : ''}`}
                >
                  Date
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  icon={<ArrowUpDown className="w-4 h-4" />}
                  onClick={() => handleSort('company')}
                  className={`border-[#0E1F44] text-[#A8B3CF] hover:bg-[#0CF2B1] hover:text-[#010F2A] ${sortBy === 'company' ? 'bg-[#0CF2B1] text-[#010F2A] border-[#0CF2B1]' : ''}`}
                >
                  Company
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  icon={<span className="text-lg">₹</span>}
                  onClick={() => handleSort('salary')}
                  className={`border-[#0E1F44] text-[#A8B3CF] hover:bg-[#0CF2B1] hover:text-[#010F2A] ${sortBy === 'salary' ? 'bg-[#0CF2B1] text-[#010F2A] border-[#0CF2B1]' : ''}`}
                >
                  Salary
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  icon={<Filter className="w-4 h-4" />}
                  className="border-[#0E1F44] text-[#A8B3CF] hover:bg-[#0CF2B1] hover:text-[#010F2A]"
                >
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Applications List */}
        <div className="space-y-4 w-full">
          {applications.length === 0 ? (
            <Card className="relative overflow-hidden bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44]">
              <CardContent className="p-12 text-center relative">
                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-20 h-20 opacity-5">
                  <div className="w-full h-full rounded-full bg-[#0CF2B1]/30"></div>
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 opacity-5">
                  <div className="w-full h-full rounded-full bg-[#0CF2B1]/30"></div>
                </div>
                <Briefcase className="w-16 h-16 text-[#A8B3CF] mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-[#FFFFFF] mb-2">
                  {searchTerm || statusFilter !== 'all' ? 'No applications found' : 'No applications yet'}
                </h3>
                <p className="text-[#A8B3CF] mb-6">
                  {searchTerm || statusFilter !== 'all' 
                    ? 'Try adjusting your search or filters' 
                    : 'Start applying to jobs to see them here'}
                </p>
                {searchTerm || statusFilter !== 'all' ? (
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setSearchTerm('');
                      setStatusFilter('all');
                    }}
                    className="border-[#0CF2B1] text-[#0CF2B1] hover:bg-[#0CF2B1] hover:text-[#010F2A]"
                  >
                    Clear Filters
                  </Button>
                ) : (
                  <Button variant="primary" className="bg-gradient-to-r from-[#0CF2B1] to-[#00CF65] text-[#010F2A] hover:from-[#00CF65] hover:to-[#4DF589] border-none">Browse Jobs</Button>
                )}
              </CardContent>
            </Card>
          ) : (
            applications.map((app) => {
              const statusConfig = getStatusConfig(app.status);
              const StatusIcon = statusConfig.icon;

              return (
                <Card
                  key={app.id}
                  className={`relative overflow-hidden transition-all duration-300 border-l-4 ${statusConfig.borderColor} bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44] hover:scale-[1.01] hover:border-[#3BF995] hover:shadow-lg hover:shadow-[#3BF995]/20`}
                >
                  <CardContent className="p-6 relative">
                    {/* Decorative elements */}
                    <div className="absolute top-2 right-2 w-16 h-16 opacity-5">
                      <div className="w-full h-full rounded-full bg-[#0CF2B1]/30"></div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 opacity-5">
                      <div className="w-full h-full rounded-full bg-[#0CF2B1]/30"></div>
                    </div>
                    
                    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 relative z-10">
                      {/* Left Section - Job Info */}
                      <div className="flex-1 w-full">
                        <div className="flex items-start gap-4 w-full">
                          <div className="w-14 h-14 bg-gradient-to-br from-[#0CF2B1]/20 to-[#0A1A3B] rounded-xl flex items-center justify-center flex-shrink-0 border border-[#0CF2B1]/30">
                            <Building2 className="w-7 h-7 text-[#0CF2B1]" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="text-xl font-bold text-[#FFFFFF]">
                                {app.jobTitle}
                              </h3>
                              <Badge variant={statusConfig.variant} className="flex items-center gap-1 ml-2">
                                <StatusIcon className="w-3 h-3" />
                                {statusConfig.label}
                              </Badge>
                            </div>
                            <p className="text-lg text-[#0CF2B1] font-semibold mb-3">
                              {app.company}
                            </p>
                            <div className="flex flex-wrap gap-4 text-sm text-[#A8B3CF]">
                              <span className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-[#6E7B9D]" />
                                {app.location}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Briefcase className="w-4 h-4 text-[#6E7B9D]" />
                                {app.type}
                              </span>
                              <span className="flex items-center gap-1.5 font-semibold text-[#0CF2B1]">
                              <span className="w-4 h-4 flex items-center justify-center text-base">₹</span>
                                {app.salary}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4 text-[#6E7B9D]" />
                                Applied: {new Date(app.appliedDate).toLocaleDateString('en-GB')}
                              </span>
                              <span className="flex items-center gap-1.5 text-xs">
                                <Clock className="w-3 h-3 text-[#6E7B9D]" />
                                {app.lastUpdate}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Section - Actions */}
                      <div className="flex gap-2 xl:flex-col xl:items-end w-full xl:w-auto">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          icon={<FileText className="w-4 h-4" />}
                          className="border-[#0CF2B1] text-[#0CF2B1] hover:bg-gradient-to-r hover:from-[#0CF2B1] hover:to-[#00CF65] hover:text-[#010F2A] hover:border-transparent flex-1 xl:flex-none transition-all duration-300"
                        >
                          View Details
                        </Button>
                        {app.resumeUrl && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            icon={<Download className="w-4 h-4" />}
                            className="text-[#A8B3CF] hover:text-[#0CF2B1] hover:bg-[#0CF2B1]/10 transition-all duration-300"
                          >
                            Resume
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Interview Section */}
                    {app.status === 'interview' && (
                      <div className="mt-6 pt-6 border-t border-[#0E1F44] bg-gradient-to-r from-[#0CF2B1]/10 to-[#00CF65]/10 -mx-6 -mb-6 px-6 py-4 rounded-b-xl backdrop-blur-sm">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-r from-[#0CF2B1] to-[#00CF65] rounded-lg">
                              <Calendar className="w-5 h-5 text-[#010F2A]" />
                            </div>
                            <div>
                              <span className="font-semibold text-[#FFFFFF] block">
                                Interview Scheduled
                              </span>
                              <span className="text-sm text-[#A8B3CF]">
                                Check your email for details
                              </span>
                            </div>
                          </div>
                          <Button variant="primary" size="sm" className="bg-gradient-to-r from-[#0CF2B1] to-[#00CF65] hover:from-[#00CF65] hover:to-[#4DF589] text-[#010F2A] border-none">
                            View Schedule
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <Card className="relative overflow-hidden bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44]">
            <CardContent className="p-4 relative">
              {/* Decorative elements */}
              <div className="absolute top-1 right-1 w-8 h-8 opacity-5">
                <div className="w-full h-full rounded-full bg-[#0CF2B1]/30"></div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#A8B3CF]">
                  Showing {((pagination.currentPage - 1) * pagination.pageSize) + 1} to{' '}
                  {Math.min(pagination.currentPage * pagination.pageSize, pagination.totalApplications)} of{' '}
                  {pagination.totalApplications} applications
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    icon={<ChevronLeft className="w-4 h-4" />}
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={!pagination.hasPrevPage}
                    className="border-[#0E1F44] text-[#A8B3CF] hover:bg-gradient-to-r hover:from-[#0CF2B1] hover:to-[#00CF65] hover:text-[#010F2A] hover:border-transparent disabled:opacity-50 transition-all duration-300"
                  >
                    Previous
                  </Button>
                  <div className="flex gap-1">
                    {Array.from({ length: Math.min(pagination.totalPages, 5) }, (_, i) => {
                      const page = i + 1;
                      return (
                        <Button
                          key={page}
                          variant={currentPage === page ? 'primary' : 'outline'}
                          size="sm"
                          onClick={() => setCurrentPage(page)}
                          className={currentPage === page ? 'bg-gradient-to-r from-[#0CF2B1] to-[#00CF65] text-[#010F2A] border-transparent' : 'border-[#0E1F44] text-[#A8B3CF] hover:bg-gradient-to-r hover:from-[#0CF2B1] hover:to-[#00CF65] hover:text-[#010F2A] hover:border-transparent transition-all duration-300'}
                        >
                          {page}
                        </Button>
                      );
                    })}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={<ChevronRight className="w-4 h-4" />}
                    iconPosition="right"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={!pagination.hasNextPage}
                    className="border-[#0E1F44] text-[#A8B3CF] hover:bg-gradient-to-r hover:from-[#0CF2B1] hover:to-[#00CF65] hover:text-[#010F2A] hover:border-transparent disabled:opacity-50 transition-all duration-300"
                  >
                    Next
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
    </CandidateDashboardLayout>
  );
};

export default AppliedJobs;
