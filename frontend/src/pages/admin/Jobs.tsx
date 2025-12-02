import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import AdminLayout from './Adminlayout';
import {
  Briefcase,
  Search,
  Filter,
  MapPin,
  Building2,
  Calendar,
  DollarSign,
  Eye,
  CheckCircle,
  XCircle,
  AlertCircle,
  Clock,
  TrendingUp,
  ArrowUp,
  Download,
  Plus,
  Edit,
  Users,
  BarChart3,
  FileText,
  MoreVertical,
} from 'lucide-react';

type JobStatus = 'active' | 'pending' | 'rejected' | 'expired';
type JobType = 'full-time' | 'part-time' | 'contract' | 'internship';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: JobType;
  status: JobStatus;
  salary: string;
  postedDate: string;
  applications: number;
  views: number;
}

const JobsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<JobStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<JobType | 'all'>('all');

  const jobs: Job[] = [
    {
      id: '1',
      title: 'Frontend Developer',
      company: 'Tech Solutions Inc.',
      location: 'Mumbai, Maharashtra',
      type: 'full-time',
      status: 'active',
      salary: '₹6-8 LPA',
      postedDate: '2024-01-15',
      applications: 45,
      views: 320,
    },
    {
      id: '2',
      title: 'React Developer Intern',
      company: 'StartupXYZ',
      location: 'Bangalore, Karnataka',
      type: 'internship',
      status: 'pending',
      salary: '₹15,000/month',
      postedDate: '2024-01-20',
      applications: 28,
      views: 180,
    },
    {
      id: '3',
      title: 'Full Stack Developer',
      company: 'Digital Innovations',
      location: 'Pune, Maharashtra',
      type: 'full-time',
      status: 'active',
      salary: '₹5-7 LPA',
      postedDate: '2024-01-10',
      applications: 62,
      views: 450,
    },
    {
      id: '4',
      title: 'Backend Developer',
      company: 'Cloud Systems',
      location: 'Hyderabad, Telangana',
      type: 'contract',
      status: 'rejected',
      salary: '₹7-9 LPA',
      postedDate: '2023-12-28',
      applications: 12,
      views: 95,
    },
    {
      id: '5',
      title: 'UI/UX Designer',
      company: 'Creative Agency',
      location: 'Delhi NCR',
      type: 'part-time',
      status: 'expired',
      salary: '₹4-6 LPA',
      postedDate: '2023-12-15',
      applications: 35,
      views: 210,
    },
  ];

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    const matchesType = typeFilter === 'all' || job.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getStatusBadgeVariant = (status: JobStatus) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'pending':
        return 'warning';
      case 'rejected':
        return 'danger';
      case 'expired':
        return 'gray';
      default:
        return 'gray';
    }
  };

  const getStatusIcon = (status: JobStatus) => {
    switch (status) {
      case 'active':
        return CheckCircle;
      case 'pending':
        return Clock;
      case 'rejected':
        return XCircle;
      case 'expired':
        return AlertCircle;
      default:
        return AlertCircle;
    }
  };

  const stats = {
    total: jobs.length,
    active: jobs.filter((j) => j.status === 'active').length,
    pending: jobs.filter((j) => j.status === 'pending').length,
    rejected: jobs.filter((j) => j.status === 'rejected').length,
  };

  const handleApprove = (jobId: string) => {
    console.log('Approving job:', jobId);
    alert('Job approved successfully!');
  };

  const handleReject = (jobId: string) => {
    console.log('Rejecting job:', jobId);
    alert('Job rejected successfully!');
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
              <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              Job Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg ml-1">
              Moderate and manage all job postings on the platform
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" icon={<Download className="w-4 h-4" />} className="hover:scale-105 transition-transform">
              Export
            </Button>
            <Button variant="outline" icon={<FileText className="w-4 h-4" />} className="hover:scale-105 transition-transform">
              Reports
            </Button>
            <Button 
              variant="primary" 
              icon={<Plus className="w-4 h-4" />}
              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg hover:scale-105 transition-transform"
            >
              Post New Job
            </Button>
          </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group relative overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  +8%
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Total Jobs</p>
              <p className="text-4xl font-bold text-white mb-2">{stats.total}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <TrendingUp className="w-4 h-4" />
                <span>+47 this month</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  Active
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Active Jobs</p>
              <p className="text-4xl font-bold text-white mb-2">{stats.active}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <BarChart3 className="w-4 h-4" />
                <span>Currently hiring</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-orange-500 to-yellow-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <Badge variant="warning" className="bg-white/20 text-white border-white/30">
                  Review
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Pending Review</p>
              <p className="text-4xl font-bold text-white mb-2">{stats.pending}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <AlertCircle className="w-4 h-4" />
                <span>Needs attention</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <XCircle className="w-8 h-8 text-white" />
                </div>
                <Badge variant="danger" className="bg-white/20 text-white border-white/30">
                  Declined
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Rejected</p>
              <p className="text-4xl font-bold text-white mb-2">{stats.rejected}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <XCircle className="w-4 h-4" />
                <span>Not approved</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Filters */}
        <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-green-500 transition-colors" />
                  <input
                    type="text"
                    placeholder="Search by job title, company, or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:border-green-500 dark:focus:border-green-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 transition-all duration-200"
                  />
                </div>
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as JobStatus | 'all')}
                className="px-5 py-3.5 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium focus:outline-none focus:border-green-500 transition-all cursor-pointer hover:border-green-300"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
                <option value="expired">Expired</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as JobType | 'all')}
                className="px-5 py-3.5 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium focus:outline-none focus:border-green-500 transition-all cursor-pointer hover:border-green-300"
              >
                <option value="all">All Types</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
              </select>
              <Button variant="outline" icon={<Filter className="w-4 h-4" />} className="px-6 hover:bg-green-50 dark:hover:bg-green-900/20 border-2 hover:border-green-300 transition-all">
                More Filters
              </Button>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="font-medium">Showing {filteredJobs.length} of {jobs.length} jobs</span>
              {(statusFilter !== 'all' || typeFilter !== 'all' || searchTerm) && (
                <button 
                  onClick={() => {
                    setStatusFilter('all');
                    setTypeFilter('all');
                    setSearchTerm('');
                  }}
                  className="ml-2 text-green-600 hover:text-green-700 font-medium underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Job Cards */}
        <div className="space-y-6">
          {filteredJobs.map((job) => {
            const StatusIcon = getStatusIcon(job.status);
            return (
              <Card
                key={job.id}
                className="group border-2 border-gray-200 dark:border-gray-700 hover:border-green-300 dark:hover:border-green-700 hover:shadow-2xl transition-all duration-300 hover:scale-[1.01]"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-start gap-5">
                        <div className="relative">
                          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                            <Building2 className="w-8 h-8 text-white" />
                          </div>
                          {job.status === 'active' && (
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white dark:border-gray-800 animate-pulse"></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3 flex-wrap">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                              {job.title}
                            </h3>
                            <Badge variant={getStatusBadgeVariant(job.status)} className="text-sm font-bold px-3 py-1.5">
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                            </Badge>
                            <Badge variant="primary" className="text-sm font-medium px-3 py-1.5">
                              {job.type}
                            </Badge>
                          </div>
                          <p className="text-lg font-semibold text-green-600 dark:text-green-400 mb-4 flex items-center gap-2">
                            <Building2 className="w-5 h-5" />
                            {job.company}
                          </p>
                          <div className="flex flex-wrap gap-4 text-sm">
                            <div className="flex items-center gap-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                              <MapPin className="w-4 h-4 text-blue-600" />
                              <span className="font-medium text-gray-900 dark:text-white">{job.location}</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                              <DollarSign className="w-4 h-4 text-green-600" />
                              <span className="font-medium text-gray-900 dark:text-white">{job.salary}</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                              <Calendar className="w-4 h-4 text-purple-600" />
                              <span className="font-medium text-gray-900 dark:text-white">
                                Posted: {new Date(job.postedDate).toLocaleDateString('en-GB')}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-start lg:items-end gap-4">
                      <div className="flex gap-4">
                        <div className="text-center p-4 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl text-white shadow-lg min-w-[100px]">
                          <Users className="w-5 h-5 mx-auto mb-2 opacity-80" />
                          <div className="text-3xl font-bold">{job.applications}</div>
                          <div className="text-xs opacity-90 mt-1">Applications</div>
                        </div>
                        <div className="text-center p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl text-white shadow-lg min-w-[100px]">
                          <Eye className="w-5 h-5 mx-auto mb-2 opacity-80" />
                          <div className="text-3xl font-bold">{job.views}</div>
                          <div className="text-xs opacity-90 mt-1">Views</div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          icon={<Eye className="w-4 h-4" />}
                          className="hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-400"
                        >
                          View Details
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          icon={<Edit className="w-4 h-4" />}
                          className="hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:border-purple-400"
                        >
                          Edit
                        </Button>
                        {job.status === 'pending' && (
                          <>
                            <Button
                              variant="success"
                              size="sm"
                              icon={<CheckCircle className="w-4 h-4" />}
                              onClick={() => handleApprove(job.id)}
                              className="hover:scale-105 transition-transform shadow-md"
                            >
                              Approve
                            </Button>
                            <Button
                              variant="danger"
                              size="sm"
                              icon={<XCircle className="w-4 h-4" />}
                              onClick={() => handleReject(job.id)}
                              className="hover:scale-105 transition-transform shadow-md"
                            >
                              Reject
                            </Button>
                          </>
                        )}
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          icon={<MoreVertical className="w-4 h-4" />}
                          className="hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Pagination */}
        <Card className="border-2 border-gray-200 dark:border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Showing <span className="font-bold text-gray-900 dark:text-white">{filteredJobs.length}</span> of <span className="font-bold text-gray-900 dark:text-white">{jobs.length}</span> jobs
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="hover:bg-green-50 dark:hover:bg-green-900/20">
                  Previous
                </Button>
                <Button variant="primary" size="sm" className="bg-green-600 hover:bg-green-700">
                  1
                </Button>
                <Button variant="outline" size="sm" className="hover:bg-green-50 dark:hover:bg-green-900/20">
                  2
                </Button>
                <Button variant="outline" size="sm" className="hover:bg-green-50 dark:hover:bg-green-900/20">
                  3
                </Button>
                <Button variant="outline" size="sm" className="hover:bg-green-50 dark:hover:bg-green-900/20">
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default JobsPage;
