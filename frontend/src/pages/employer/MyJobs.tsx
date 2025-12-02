import React, { useState, useEffect } from 'react';
import EmployerDashboardLayout from './EmployerDashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import {
  Briefcase,
  MapPin,
  Calendar,
  Clock,
  Users,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  Plus,
  DollarSign,
  CheckCircle,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ROUTES from '../../utils/routes';
import { getMyJobs, deleteJob, updateJob } from '../../services/jobs';
import { showSuccessToast, showErrorToast } from '../../utils/toast';

type JobStatus = 'active' | 'closed' | 'draft';

interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  postedAt: string;
  deadline?: string;
  status: JobStatus;
  applicants: any[];
  description: string;
}

const MyJobs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<JobStatus | 'all'>('all');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch jobs from API
  useEffect(() => {
    fetchJobs();
  }, [statusFilter]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const filters = statusFilter !== 'all' ? { status: statusFilter } : {};
      const response = await getMyJobs(filters);
      setJobs(response.data || response || []);
    } catch (error: any) {
      console.error('Error fetching jobs:', error);
      showErrorToast('Failed to fetch jobs');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: JobStatus) => {
    switch (status) {
      case 'active':
        return { variant: 'success' as const, icon: CheckCircle, label: 'Active' };
      case 'closed':
        return { variant: 'danger' as const, icon: XCircle, label: 'Closed' };
      case 'draft':
        return { variant: 'gray' as const, icon: AlertCircle, label: 'Draft' };
    }
  };

  const stats = [
    {
      title: 'Total Jobs',
      value: jobs.length.toString(),
      icon: Briefcase,
      color: 'blue',
    },
    {
      title: 'Active Jobs',
      value: jobs.filter(j => j.status === 'active').length.toString(),
      icon: CheckCircle,
      color: 'green',
    },
    {
      title: 'Total Applications',
      value: jobs.reduce((sum, job) => sum + (job.applicants?.length || 0), 0).toString(),
      icon: Users,
      color: 'purple',
    },
    {
      title: 'Total Views',
      value: '0', // Views tracking not implemented yet
      icon: Eye,
      color: 'indigo',
    },
  ];

  const handleDelete = async (jobId: string) => {
    if (confirm('Are you sure you want to delete this job?')) {
      try {
        await deleteJob(jobId);
        showSuccessToast('Job deleted successfully!');
        fetchJobs(); // Refresh the list
      } catch (error: any) {
        console.error('Error deleting job:', error);
        showErrorToast('Failed to delete job');
      }
    }
  };

  const handleStatusChange = async (jobId: string, newStatus: JobStatus) => {
    try {
      await updateJob(jobId, { status: newStatus });
      showSuccessToast(`Job status changed to ${newStatus}!`);
      fetchJobs(); // Refresh the list
    } catch (error: any) {
      console.error('Error updating job status:', error);
      showErrorToast('Failed to update job status');
    }
  };

  return (
    <EmployerDashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 rounded-2xl shadow-xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-48 h-48 bg-white opacity-5 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Briefcase className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">My Job Postings</h1>
                <p className="text-emerald-100 text-sm">Manage and track all your job listings</p>
              </div>
            </div>
            <Link to={ROUTES.EMPLOYER.CREATE_JOB}>
              <Button
                variant="primary"
                icon={<Plus className="w-5 h-5" />}
                className="bg-red text-emerald-600 hover:bg-emerald-50 font-bold shadow-lg hover:shadow-xl transition-all"
              >
                Post New Job
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
                <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-50 to-${stat.color}-100 dark:from-${stat.color}-900/20 dark:to-${stat.color}-800/20 opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{stat.title}</p>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Filter Section */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search jobs by title or location..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-gray-900 dark:text-white transition-all"
                  />
                </div>
              </div>
              <select
                id="status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as JobStatus | 'all')}
                aria-label="Filter by job status"
                className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500 transition-all"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="closed">Closed</option>
                <option value="draft">Draft</option>
              </select>
              <Button variant="outline" icon={<Filter className="w-4 h-4" />} className="px-6 rounded-xl font-semibold">
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Job Cards */}
        <div className="grid grid-cols-1 gap-6">
          {loading ? (
            <Card className="border-0 shadow-lg">
              <CardContent className="p-12 text-center">
                <div className="animate-spin w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Loading jobs...</h3>
                <p className="text-gray-600 dark:text-gray-400">Please wait while we fetch your job postings</p>
              </CardContent>
            </Card>
          ) : filteredJobs.length === 0 ? (
            <Card className="border-0 shadow-lg">
              <CardContent className="p-12 text-center">
                <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No jobs found</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {searchTerm || statusFilter !== 'all'
                    ? 'Try adjusting your filters'
                    : 'Start by posting your first job'}
                </p>
                <Link to={ROUTES.EMPLOYER.CREATE_JOB}>
                  <Button variant="primary" icon={<Plus className="w-5 h-5" />}>
                    Post New Job
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            filteredJobs.map((job) => {
              const statusInfo = getStatusBadge(job.status);
              const StatusIcon = statusInfo.icon;
              const deadline = job.deadline ? new Date(job.deadline) : null;
              const daysLeft = deadline ? Math.ceil((deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : null;

              // Format salary display
              const salaryDisplay = job.salary 
                ? `₹${(job.salary.min / 100000).toFixed(1)}-${(job.salary.max / 100000).toFixed(1)} LPA`
                : 'Not specified';

              return (
                <Card key={job._id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col lg:flex-row">
                      {/* Left Side - Job Info */}
                      <div className="flex-1 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                                {job.title}
                              </h3>
                              <Badge variant={statusInfo.variant}>
                                <StatusIcon className="w-3 h-3 mr-1" />
                                {statusInfo.label}
                              </Badge>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">{job.description || 'No description available'}</p>
                            
                            <div className="flex flex-wrap gap-4 text-sm">
                              <span className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg">
                                <MapPin className="w-4 h-4 text-emerald-600" />
                                <span className="font-medium">{job.location}</span>
                              </span>
                              <span className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg">
                                <Briefcase className="w-4 h-4 text-blue-600" />
                                <span className="font-medium">{job.type}</span>
                              </span>
                              <span className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg">
                                <DollarSign className="w-4 h-4 text-purple-600" />
                                <span className="font-medium">{salaryDisplay}</span>
                              </span>
                              <span className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded-lg">
                                <Calendar className="w-4 h-4 text-orange-600" />
                                <span className="font-medium">Posted: {new Date(job.postedAt).toLocaleDateString('en-GB')}</span>
                              </span>
                              {job.status === 'active' && daysLeft !== null && (
                                <span className={`flex items-center gap-2 px-3 py-2 rounded-lg ${daysLeft > 7 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                  <Clock className="w-4 h-4" />
                                  <span className="font-medium">{daysLeft > 0 ? `${daysLeft} days left` : 'Expired'}</span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Side - Stats & Actions */}
                      <div className="lg:w-80 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900 p-6 border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-gray-700">
                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md">
                            <div className="flex items-center gap-2 mb-2">
                              <Users className="w-5 h-5 text-purple-600" />
                              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Applicants</span>
                            </div>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{job.applicants?.length || 0}</p>
                          </div>
                          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md">
                            <div className="flex items-center gap-2 mb-2">
                              <Eye className="w-5 h-5 text-blue-600" />
                              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Views</span>
                            </div>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">0</p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="space-y-2">
                          <Link to={`/employer/jobs/${job._id}`} className="block">
                            <Button
                              variant="primary"
                              icon={<Eye className="w-4 h-4" />}
                              className="w-full rounded-xl font-semibold"
                            >
                              View Details
                            </Button>
                          </Link>
                          <Link to={typeof ROUTES.EMPLOYER.EDIT_JOB === 'function' ? ROUTES.EMPLOYER.EDIT_JOB(job._id) : `/employer/jobs/edit/${job._id}`} className="block">
                            <Button
                              variant="outline"
                              icon={<Edit className="w-4 h-4" />}
                              className="w-full rounded-xl font-semibold"
                            >
                              Edit Job
                            </Button>
                          </Link>
                          
                          {job.status === 'active' && (
                            <Button
                              variant="warning"
                              onClick={() => handleStatusChange(job._id, 'closed')}
                              className="w-full rounded-xl font-semibold"
                            >
                              Close Job
                            </Button>
                          )}
                          
                          {job.status === 'closed' && (
                            <Button
                              variant="success"
                              onClick={() => handleStatusChange(job._id, 'active')}
                              className="w-full rounded-xl font-semibold"
                            >
                              Reopen Job
                            </Button>
                          )}
                          
                          <Button
                            variant="danger"
                            icon={<Trash2 className="w-4 h-4" />}
                            onClick={() => handleDelete(job._id)}
                            className="w-full rounded-xl font-semibold"
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </EmployerDashboardLayout>
  );
};
export default MyJobs;
