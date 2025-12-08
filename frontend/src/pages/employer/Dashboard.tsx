import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import EmployerDashboardLayout from './EmployerDashboardLayout';
import { getEmployerDashboardStats, getEmployerAnalytics, getRecentApplicants, getMyJobs } from '../../services/jobs';

// UI components
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

// Headless UI
import { Menu } from '@headlessui/react';

// Icons from lucide-react
import {
  Briefcase,
  Users,
  Eye,
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  MoreVertical,
  Calendar,
  MapPin,
  DollarSign,
  Clock,
  CheckCircle2,
  FileText,
  ChevronRight,
  ArrowUpRight,
  Target,
  UserPlus,
  Sparkles,
  Star,
  BarChart3,
  Activity,
  Send,
  Download
} from 'lucide-react';

const EmployerDashboard: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');
  const [loading, setLoading] = useState(true);
  
  // State for dashboard data
  const [stats, setStats] = useState({
    activeJobs: 0,
    totalApplications: 0,
    shortlisted: 0,
    hired: 0,
    profileViews: 0,
    avgResponseTime: '0 hours',
    interviewScheduled: 0,
    offersSent: 0,
    applicationRate: 0,
    hireRate: 0,
  });
  
  const [myJobs, setMyJobs] = useState<any[]>([]);
  const [recentApplicants, setRecentApplicants] = useState<any[]>([]);
  const [activityData, setActivityData] = useState<any[]>([]);
  const [hiringFunnelData, setHiringFunnelData] = useState<any[]>([]);
  
  // Fetch dashboard data on component mount
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Fetch stats
        const statsResponse = await getEmployerDashboardStats();
        if (statsResponse?.data) {
          setStats(statsResponse.data);
        }
        
        // Fetch analytics (for charts)
        const analyticsResponse = await getEmployerAnalytics();
        if (analyticsResponse?.data) {
          if (analyticsResponse.data.activityData) {
            setActivityData(analyticsResponse.data.activityData);
          }
          if (analyticsResponse.data.hiringFunnelData) {
            // Format hiring funnel data for UI
            const formattedFunnelData = analyticsResponse.data.hiringFunnelData.map((item: any, index: number) => {
              const colors = [
                { color: 'bg-blue-500', textColor: 'text-blue-600', bgLight: 'bg-blue-50' },
                { color: 'bg-indigo-500', textColor: 'text-indigo-600', bgLight: 'bg-indigo-50' },
                { color: 'bg-purple-500', textColor: 'text-purple-600', bgLight: 'bg-purple-50' },
                { color: 'bg-pink-500', textColor: 'text-pink-600', bgLight: 'bg-pink-50' },
                { color: 'bg-green-500', textColor: 'text-green-600', bgLight: 'bg-green-50' }
              ];
              return { ...item, ...colors[index % colors.length] };
            });
            setHiringFunnelData(formattedFunnelData);
          }
        }
        
        // Fetch my jobs
        const jobsResponse = await getMyJobs({ limit: 3, status: 'active' });
        if (jobsResponse?.data) {
          // Format jobs data for display
          const formattedJobs = jobsResponse.data.map((job: any) => ({
            id: job._id,
            title: job.title,
            location: job.location,
            salary: job.salary ? `₹${job.salary.min}-${job.salary.max} ${job.salary.currency}` : 'Not specified',
            type: job.type,
            postedDate: new Date(job.postedAt).toLocaleDateString(),
            status: job.status,
            applicants: job.applicants ? job.applicants.length : 0,
            views: 0, // Will implement tracking later
            shortlisted: job.applicants ? job.applicants.filter((a: any) => a.status === 'shortlisted').length : 0,
            interviewed: job.applicants ? job.applicants.filter((a: any) => a.status === 'interview').length : 0,
            urgency: job.applicants && job.applicants.length > 30 ? 'high' : job.applicants && job.applicants.length > 15 ? 'medium' : 'low'
          }));
          setMyJobs(formattedJobs);
        }
        
        // Fetch recent applicants
        const applicantsResponse = await getRecentApplicants(4);
        if (applicantsResponse?.data) {
          // Format applicants data
          const formattedApplicants = applicantsResponse.data.map((applicant: any) => ({
            id: applicant.id,
            name: applicant.name,
            jobTitle: applicant.jobTitle,
            appliedDate: new Date(applicant.appliedDate).toLocaleDateString(),
            status: applicant.status,
            experience: applicant.experience && applicant.experience.length > 0 
              ? `${applicant.experience.length} year${applicant.experience.length > 1 ? 's' : ''}`
              : 'Fresher',
            skills: applicant.skills || [],
            avatar: applicant.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2),
            match: 85 + Math.floor(Math.random() * 15) // Random match score 85-99
          }));
          setRecentApplicants(formattedApplicants);
        }
        
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);



  const upcomingInterviews = [
    { id: 1, candidate: 'Priya Sharma', position: 'Frontend Developer', time: 'Today, 2:00 PM', type: 'Video Call' },
    { id: 2, candidate: 'Rahul Kumar', position: 'Backend Developer', time: 'Tomorrow, 10:00 AM', type: 'In-Person' },
    { id: 3, candidate: 'Ananya Patel', position: 'UI/UX Designer', time: 'Oct 12, 3:30 PM', type: 'Video Call' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="success" size="sm"><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-1.5" />Active</Badge>;
      case 'closed':
        return <Badge variant="gray" size="sm">Closed</Badge>;
      case 'draft':
        return <Badge variant="warning" size="sm">Draft</Badge>;
      default:
        return <Badge variant="gray" size="sm">Unknown</Badge>;
    }
  };

  const getApplicantStatusBadge = (status: string) => {
    switch (status) {
      case 'new':
        return <Badge variant="info" size="sm">New</Badge>;
      case 'reviewed':
        return <Badge variant="warning" size="sm">Reviewed</Badge>;
      case 'shortlisted':
        return <Badge variant="success" size="sm">Shortlisted</Badge>;
      case 'interview':
        return <Badge variant="primary" size="sm">Interview</Badge>;
      case 'rejected':
        return <Badge variant="danger" size="sm">Rejected</Badge>;
      default:
        return <Badge variant="gray" size="sm">Pending</Badge>;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high':
        return 'border-l-4 border-red-500';
      case 'medium':
        return 'border-l-4 border-yellow-500';
      case 'low':
        return 'border-l-4 border-green-500';
      default:
        return '';
    }
  };

  const maxApplications = Math.max(...activityData.map(d => d.applications));

  if (loading) {
    return (
      <EmployerDashboardLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
          </div>
        </div>
      </EmployerDashboardLayout>
    );
  }

  return (
    <EmployerDashboardLayout>
      <div className="space-y-6 pb-8">
        {/* Professional Header with Gradient Background */}
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-2xl shadow-xl p-8">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-48 h-48 bg-white opacity-5 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Welcome Back, Employer!</h1>
                  <p className="text-blue-100 text-sm">Here's what's happening with your recruitment today</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <Menu as="div" className="relative">
                <Menu.Button className="px-5 py-2.5 text-sm font-medium text-white bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl hover:bg-white/30 transition-all shadow-lg">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {selectedPeriod}
                  </div>
                </Menu.Button>
                <Menu.Items className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 py-2 z-10">
                  {['Today', 'This Week', 'This Month', 'Last Month', 'This Year'].map((period) => (
                    <Menu.Item key={period}>
                      {({ active }) => (
                        <button
                          onClick={() => setSelectedPeriod(period)}
                          className={`${
                            active ? 'bg-blue-50 dark:bg-gray-700' : ''
                          } w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 transition-colors`}
                        >
                          {period}
                        </button>
                      )}
                    </Menu.Item>
                  ))}
                </Menu.Items>
              </Menu>
              <Link to="/employer/jobs/create">
                <Button className="bg-red-600 text-white hover:bg-red-700 shadow-lg font-semibold">
                  <Plus className="w-4 h-4 mr-2" />
                  Post New Job
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Grid with Modern Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Active Jobs */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <Briefcase className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  +3
                </span>
              </div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Active Jobs</p>
              <p className="text-4xl font-bold text-gray-900 dark:text-white mb-1">{stats.activeJobs}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">3 posted this week</p>
            </CardContent>
          </Card>

          {/* Total Applications */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <FileText className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  +12.5%
                </span>
              </div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Total Applications</p>
              <p className="text-4xl font-bold text-gray-900 dark:text-white mb-1">{stats.totalApplications}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">189 this week</p>
            </CardContent>
          </Card>

          {/* Shortlisted */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <Star className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  +8.2%
                </span>
              </div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Shortlisted</p>
              <p className="text-4xl font-bold text-gray-900 dark:text-white mb-1">{stats.shortlisted}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">18.3% of applications</p>
            </CardContent>
          </Card>

          {/* Hired */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <CardContent className="p-6 relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="w-7 h-7 text-white" />
                </div>
                <span className="text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full">
                  <ArrowUpRight className="w-3 h-3" />
                  +5.6%
                </span>
              </div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Successfully Hired</p>
              <p className="text-4xl font-bold text-gray-900 dark:text-white mb-1">{stats.hired}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">4.9% conversion rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Hiring Funnel - Takes 2 columns */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <Target className="w-5 h-5 text-blue-600" />
                      Hiring Funnel Analytics
                    </CardTitle>
                    <CardDescription className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Track candidate journey through your hiring process
                    </CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-5">
                  {hiringFunnelData.map((stage) => (
                    <div key={stage.stage} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full ${stage.color} shadow-sm`}></div>
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">{stage.stage}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">{stage.count} candidates</span>
                          <span className="text-sm font-bold text-gray-900 dark:text-white w-12 text-right">{stage.percentage}%</span>
                        </div>
                      </div>
                      <div className="relative w-full bg-gray-100 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                        <div 
                          className={`${stage.color} h-full transition-all duration-700 ease-out rounded-full relative overflow-hidden`}
                          style={{ width: `${stage.percentage}%` }}
                        >
                          <div className="absolute inset-0 bg-white opacity-20 animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Funnel Insights */}
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl">
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <TrendingUp className="w-4 h-4 text-blue-600" />
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">5.1%</p>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Conversion Rate</p>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl">
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-purple-600" />
                        <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">14d</p>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Avg. Hiring Time</p>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl">
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">67%</p>
                      </div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Offer Accept Rate</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Weekly Activity Chart */}
          <div>
            <Card className="border-0 shadow-lg h-full">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-indigo-600" />
                  Weekly Activity
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Applications received this week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activityData.map((data) => (
                    <div key={data.day} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 w-12">{data.day}</span>
                        <span className="text-sm font-bold text-gray-900 dark:text-white">{data.applications}</span>
                      </div>
                      <div className="relative w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-full transition-all duration-700 ease-out rounded-full relative"
                          style={{ width: `${(data.applications / maxApplications) * 100}%` }}
                        >
                          <div className="absolute inset-0 bg-white opacity-20 group-hover:opacity-30 transition-opacity"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between p-4 bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-900/20 dark:to-indigo-800/20 rounded-xl">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-indigo-600" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Total this week</span>
                    </div>
                    <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">189</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Job Listings and Applicants Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Job Postings - Takes 2 columns */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-blue-600" />
                      Active Job Postings
                    </CardTitle>
                    <CardDescription className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Manage and track your job listings
                    </CardDescription>
                  </div>
                  <Link to="/employer/jobs">
                    <Button variant="outline" size="sm">
                      View All
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {myJobs.map((job) => (
                    <div key={job.id} className={`p-5 border-2 border-gray-100 dark:border-gray-700 rounded-xl hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-lg transition-all duration-300 ${getUrgencyColor(job.urgency)}`}>
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-bold text-lg text-gray-900 dark:text-white">{job.title}</h3>
                            {getStatusBadge(job.status)}
                          </div>
                          <div className="flex items-center flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                            <span className="flex items-center gap-1.5">
                              <MapPin className="w-4 h-4" />
                              {job.location}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <DollarSign className="w-4 h-4" />
                              {job.salary}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-4 h-4" />
                              {job.type}
                            </span>
                          </div>
                        </div>
                        <Menu as="div" className="relative">
                          <Menu.Button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                            <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                          </Menu.Button>
                          <Menu.Items className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 py-2 z-10">
                            <Menu.Item>
                              {({ active }) => (
                                <button className={`${active ? 'bg-gray-50 dark:bg-gray-700' : ''} w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2`}>
                                  <Edit className="w-4 h-4" />
                                  Edit Job
                                </button>
                              )}
                            </Menu.Item>
                            <Menu.Item>
                              {({ active }) => (
                                <button className={`${active ? 'bg-gray-50 dark:bg-gray-700' : ''} w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 flex items-center gap-2`}>
                                  <Eye className="w-4 h-4" />
                                  View Details
                                </button>
                              )}
                            </Menu.Item>
                            <Menu.Item>
                              {({ active }) => (
                                <button className={`${active ? 'bg-red-50 dark:bg-red-900/20' : ''} w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-2`}>
                                  <Trash2 className="w-4 h-4" />
                                  Delete Job
                                </button>
                              )}
                            </Menu.Item>
                          </Menu.Items>
                        </Menu>
                      </div>
                      
                      {/* Job Stats */}
                      <div className="grid grid-cols-4 gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Eye className="w-3.5 h-3.5 text-gray-500" />
                            <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Views</p>
                          </div>
                          <p className="text-lg font-bold text-gray-900 dark:text-white">{job.views}</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Users className="w-3.5 h-3.5 text-gray-500" />
                            <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Applicants</p>
                          </div>
                          <p className="text-lg font-bold text-blue-600 dark:text-blue-400">{job.applicants}</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Star className="w-3.5 h-3.5 text-gray-500" />
                            <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Shortlisted</p>
                          </div>
                          <p className="text-lg font-bold text-purple-600 dark:text-purple-400">{job.shortlisted}</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-gray-500" />
                            <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Interviewed</p>
                          </div>
                          <p className="text-lg font-bold text-green-600 dark:text-green-400">{job.interviewed}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Applicants & Upcoming Interviews */}
          <div className="space-y-6">
            {/* Recent Applicants */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <UserPlus className="w-5 h-5 text-green-600" />
                      Top Candidates
                    </CardTitle>
                    <CardDescription className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Best matched applicants
                    </CardDescription>
                  </div>
                  <Link to="/employer/applicants">
                    <Button variant="ghost" size="sm">
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentApplicants.map((applicant) => (
                    <div key={applicant.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-xl hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all duration-300 cursor-pointer group">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0 shadow-md group-hover:scale-110 transition-transform">
                          {applicant.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-bold text-sm text-gray-900 dark:text-white truncate">{applicant.name}</p>
                            {getApplicantStatusBadge(applicant.status)}
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-2 truncate">{applicant.jobTitle}</p>
                          
                          {/* Match Score */}
                          <div className="mb-2">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Match Score</span>
                              <span className="text-xs font-bold text-green-600">{applicant.match}%</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                              <div 
                                className="bg-gradient-to-r from-green-500 to-green-600 h-full rounded-full"
                                style={{ width: `${applicant.match}%` }}
                              ></div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1">
                           {applicant.skills.slice(0, 2).map((skill: any) => (
                              <span key={skill} className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-xs text-blue-700 dark:text-blue-300 rounded-md font-medium">
                                {skill}
                              </span>
                            ))}
                            {applicant.skills.length > 2 && (
                              <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-xs text-gray-600 dark:text-gray-400 rounded-md font-medium">
                                +{applicant.skills.length - 2}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Interviews */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/10 dark:to-red-900/10">
              <CardHeader>
                <CardTitle className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-orange-600" />
                  Upcoming Interviews
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingInterviews.map((interview) => (
                    <div key={interview.id} className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-orange-200 dark:border-orange-800">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-sm text-gray-900 dark:text-white">{interview.candidate}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">{interview.position}</p>
                        </div>
                        <Badge variant="warning" size="sm">{interview.type}</Badge>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-orange-600 dark:text-orange-400 font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        {interview.time}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Profile Views</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.profileViews.toLocaleString()}</p>
                  <p className="text-xs text-green-600 dark:text-green-400 font-medium mt-1">+15.3% from last month</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                  <Eye className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Avg Response Time</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.avgResponseTime}</p>
                  <p className="text-xs text-green-600 dark:text-green-400 font-medium mt-1">-0.3hrs improvement</p>
                </div>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Interviews Scheduled</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.interviewScheduled}</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-1">3 today, 8 this week</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Offers Sent</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.offersSent}</p>
                  <p className="text-xs text-purple-600 dark:text-purple-400 font-medium mt-1">67% acceptance rate</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center">
                  <Send className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </EmployerDashboardLayout>
  );
};

export default EmployerDashboard;
