import React from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from './Adminlayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import {
  Users,
  Briefcase,
  Building2,
  UserCheck,
  Activity,
  AlertCircle,
  Eye,
  ArrowUp,
  TrendingUp,
  TrendingDown,
  DollarSign,
  UserPlus,
  CheckCircle2,
  Clock,
  FileText,
  Target,
  Zap,
  Award,
  Shield,
  BarChart3,
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  // Mock data - Replace with actual API calls
  const stats = {
    totalUsers: 52340,
    totalJobs: 10234,
    totalCompanies: 2456,
    activeUsers: 18950,
  };

  const recentUsers = [
    {
      id: 1,
      name: 'Priya Sharma',
      email: 'priya@example.com',
      role: 'candidate',
      joinedDate: '2024-10-08',
      status: 'active',
    },
    {
      id: 2,
      name: 'Tech Corp',
      email: 'hr@techcorp.com',
      role: 'employer',
      joinedDate: '2024-10-07',
      status: 'active',
    },
    {
      id: 3,
      name: 'Rahul Kumar',
      email: 'rahul@example.com',
      role: 'candidate',
      joinedDate: '2024-10-06',
      status: 'pending',
    },
    {
      id: 4,
      name: 'Design Studio',
      email: 'contact@designstudio.com',
      role: 'employer',
      joinedDate: '2024-10-05',
      status: 'active',
    },
  ];

  const recentJobs = [
    {
      id: 1,
      title: 'Frontend Developer Intern',
      company: 'Tech Corp',
      postedDate: '2024-10-08',
      applicants: 45,
      status: 'active',
    },
    {
      id: 2,
      title: 'Backend Developer Intern',
      company: 'StartupXYZ',
      postedDate: '2024-10-07',
      applicants: 38,
      status: 'active',
    },
    {
      id: 3,
      title: 'UI/UX Design Intern',
      company: 'Design Studio',
      postedDate: '2024-10-06',
      applicants: 52,
      status: 'flagged',
    },
    {
      id: 4,
      title: 'Data Science Intern',
      company: 'Analytics Pro',
      postedDate: '2024-10-05',
      applicants: 67,
      status: 'active',
    },
  ];

  const systemActivity = [
    { action: 'New user registration', user: 'Priya Sharma', time: '5 minutes ago', type: 'user' },
    { action: 'Job posted', user: 'Tech Corp', time: '15 minutes ago', type: 'job' },
    { action: 'Company verified', user: 'Design Studio', time: '1 hour ago', type: 'company' },
    { action: 'Application submitted', user: 'Rahul Kumar', time: '2 hours ago', type: 'application' },
    { action: 'Job flagged for review', user: 'System', time: '3 hours ago', type: 'alert' },
  ];

  const platformMetrics = [
    { label: 'Job Success Rate', value: '87%', trend: '+5%', isPositive: true },
    { label: 'Avg. Time to Hire', value: '18 days', trend: '-2 days', isPositive: true },
    { label: 'User Satisfaction', value: '4.6/5', trend: '+0.3', isPositive: true },
    { label: 'Application Rate', value: '3.2/job', trend: '+0.5', isPositive: true },
  ];

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'candidate':
        return <Badge variant="primary" size="sm">Candidate</Badge>;
      case 'employer':
        return <Badge variant="info" size="sm">Employer</Badge>;
      case 'admin':
        return <Badge variant="danger" size="sm">Admin</Badge>;
      default:
        return <Badge variant="gray" size="sm">{role}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="success" size="sm">Active</Badge>;
      case 'pending':
        return <Badge variant="warning" size="sm">Pending</Badge>;
      case 'flagged':
        return <Badge variant="danger" size="sm">Flagged</Badge>;
      case 'suspended':
        return <Badge variant="danger" size="sm">Suspended</Badge>;
      default:
        return <Badge variant="gray" size="sm">{status}</Badge>;
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user':
        return <Users className="w-4 h-4 text-primary-500" />;
      case 'job':
        return <Briefcase className="w-4 h-4 text-success-500" />;
      case 'company':
        return <Building2 className="w-4 h-4 text-info-500" />;
      case 'application':
        return <UserCheck className="w-4 h-4 text-warning-500" />;
      case 'alert':
        return <AlertCircle className="w-4 h-4 text-danger-500" />;
      default:
        return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Welcome Banner */}
        <div className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-3xl p-8 shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-start justify-between flex-wrap gap-6">
              <div className="flex-1 min-w-[300px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl">
                    <Shield className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold text-white mb-1">
                      Welcome Back, Admin! 👋
                    </h1>
                    <p className="text-white/90 text-lg">
                      Here's what's happening with your platform today
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-5 h-5 text-white" />
                      <span className="text-white/80 text-sm">Growth</span>
                    </div>
                    <p className="text-3xl font-bold text-white">+23.5%</p>
                    <p className="text-white/70 text-xs mt-1">vs last month</p>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-5 h-5 text-white" />
                      <span className="text-white/80 text-sm">Revenue</span>
                    </div>
                    <p className="text-3xl font-bold text-white">₹8.4L</p>
                    <p className="text-white/70 text-xs mt-1">this month</p>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-5 h-5 text-white" />
                      <span className="text-white/80 text-sm">Active</span>
                    </div>
                    <p className="text-3xl font-bold text-white">1,847</p>
                    <p className="text-white/70 text-xs mt-1">users online</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-3">
                <Link to="/admin/users">
                  <Button
                    variant="secondary"
                    size="lg"
                    icon={<Users className="w-5 h-5" />}
                    className="bg-white text-purple-600 hover:bg-white/90 shadow-lg hover:scale-105 transition-transform"
                  >
                    Manage Users
                  </Button>
                </Link>
                <Link to="/admin/jobs">
                  <Button
                    variant="secondary"
                    size="lg"
                    icon={<Briefcase className="w-5 h-5" />}
                    className="bg-white text-purple-600 hover:bg-white/90 shadow-lg hover:scale-105 transition-transform"
                  >
                    Manage Jobs
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group relative overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  +12%
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Total Users</p>
              <p className="text-4xl font-bold text-white mb-2">{stats.totalUsers.toLocaleString()}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <UserPlus className="w-4 h-4" />
                <span>+2,847 this month</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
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
              <p className="text-4xl font-bold text-white mb-2">{stats.totalJobs.toLocaleString()}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <TrendingUp className="w-4 h-4" />
                <span>+687 this month</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  +15
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Companies</p>
              <p className="text-4xl font-bold text-white mb-2">{stats.totalCompanies.toLocaleString()}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>124 verified</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Activity className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  +5%
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Active Today</p>
              <p className="text-4xl font-bold text-white mb-2">{stats.activeUsers.toLocaleString()}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <Clock className="w-4 h-4" />
                <span>Peak: 2:30 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Platform Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-800 border-2 border-blue-100 dark:border-gray-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                    Platform Performance
                  </CardTitle>
                  <CardDescription>Key performance indicators</CardDescription>
                </div>
                <Award className="w-12 h-12 text-blue-600 opacity-20" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {platformMetrics.map((metric) => (
                  <div key={metric.label} className="flex items-center justify-between p-4 bg-white dark:bg-gray-700/50 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{metric.label}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium ${
                        metric.isPositive 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                          : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {metric.isPositive ? (
                          <TrendingUp className="w-4 h-4" />
                        ) : (
                          <TrendingDown className="w-4 h-4" />
                        )}
                        <span>{metric.trend}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats Cards */}
          <Card className="bg-gradient-to-br from-white to-purple-50 dark:from-gray-800 dark:to-gray-800 border-2 border-purple-100 dark:border-gray-700">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-6 h-6 text-purple-600" />
                Today's Overview
              </CardTitle>
              <CardDescription>Real-time platform statistics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl text-white shadow-lg hover:scale-105 transition-transform">
                  <UserPlus className="w-8 h-8 mb-3 opacity-80" />
                  <p className="text-sm opacity-90 mb-1">New Signups</p>
                  <p className="text-3xl font-bold">234</p>
                  <p className="text-xs opacity-75 mt-2">+18% from yesterday</p>
                </div>
                
                <div className="p-5 bg-gradient-to-br from-green-500 to-green-600 rounded-xl text-white shadow-lg hover:scale-105 transition-transform">
                  <Briefcase className="w-8 h-8 mb-3 opacity-80" />
                  <p className="text-sm opacity-90 mb-1">Jobs Posted</p>
                  <p className="text-3xl font-bold">47</p>
                  <p className="text-xs opacity-75 mt-2">+12% from yesterday</p>
                </div>
                
                <div className="p-5 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl text-white shadow-lg hover:scale-105 transition-transform">
                  <CheckCircle2 className="w-8 h-8 mb-3 opacity-80" />
                  <p className="text-sm opacity-90 mb-1">Applications</p>
                  <p className="text-3xl font-bold">892</p>
                  <p className="text-xs opacity-75 mt-2">+24% from yesterday</p>
                </div>
                
                <div className="p-5 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl text-white shadow-lg hover:scale-105 transition-transform">
                  <DollarSign className="w-8 h-8 mb-3 opacity-80" />
                  <p className="text-sm opacity-90 mb-1">Revenue</p>
                  <p className="text-3xl font-bold">₹42K</p>
                  <p className="text-xs opacity-75 mt-2">+8% from yesterday</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Users */}
          <Card className="lg:col-span-1 hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  Recent Users
                </CardTitle>
                <CardDescription>Latest registrations</CardDescription>
              </div>
              <Link to="/admin/users">
                <Button variant="ghost" size="sm" className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                  View All →
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentUsers.map((user) => (
                <div
                  key={user.id}
                  className="group p-4 border-2 border-gray-100 dark:border-gray-700 rounded-xl hover:border-blue-200 dark:hover:border-blue-700 hover:shadow-md transition-all duration-200 hover:scale-[1.02]"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-white font-bold text-lg">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm text-gray-900 dark:text-white truncate group-hover:text-blue-600 transition-colors">
                        {user.name}
                      </h4>
                      <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{user.email}</p>
                    </div>
                    {getRoleBadge(user.role)}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    {getStatusBadge(user.status)}
                    <span className="text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(user.joinedDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Jobs */}
          <Card className="lg:col-span-1 hover:shadow-xl transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-green-600" />
                  Recent Jobs
                </CardTitle>
                <CardDescription>Latest job postings</CardDescription>
              </div>
              <Link to="/admin/jobs">
                <Button variant="ghost" size="sm" className="hover:bg-green-50 dark:hover:bg-green-900/20">
                  View All →
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentJobs.map((job) => (
                <div
                  key={job.id}
                  className="group p-4 border-2 border-gray-100 dark:border-gray-700 rounded-xl hover:border-green-200 dark:hover:border-green-700 hover:shadow-md transition-all duration-200 hover:scale-[1.02]"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                        <Briefcase className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm text-gray-900 dark:text-white truncate group-hover:text-green-600 transition-colors">
                          {job.title}
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1 mt-1">
                          <Building2 className="w-3 h-3" />
                          {job.company}
                        </p>
                      </div>
                    </div>
                    {getStatusBadge(job.status)}
                  </div>
                  <div className="flex items-center justify-between text-xs bg-gray-50 dark:bg-gray-800/50 p-2 rounded-lg">
                    <span className="text-gray-600 dark:text-gray-400 flex items-center gap-1 font-medium">
                      <UserCheck className="w-3 h-3" />
                      {job.applicants} applicants
                    </span>
                    <span className="text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(job.postedDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* System Activity */}
          <Card className="lg:col-span-1 hover:shadow-xl transition-shadow">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-orange-600" />
                System Activity
              </CardTitle>
              <CardDescription>Real-time platform events</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {systemActivity.map((activity, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-3 p-3 rounded-xl hover:bg-gradient-to-r hover:from-orange-50 hover:to-pink-50 dark:hover:from-orange-900/10 dark:hover:to-pink-900/10 transition-all duration-200 border-2 border-transparent hover:border-orange-100 dark:hover:border-orange-900/30"
                >
                  <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg group-hover:scale-110 transition-transform">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 truncate mt-1">
                      {activity.user}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {activity.time}
                    </p>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Eye className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              ))}
              <div className="pt-3">
                <Button variant="outline" className="w-full hover:bg-orange-50 dark:hover:bg-orange-900/20 hover:border-orange-300">
                  View All Activity →
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="overflow-hidden border-2 border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-purple-600" />
              Quick Management Actions
            </CardTitle>
            <CardDescription>Common administrative tasks at your fingertips</CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link to="/admin/users" className="block group">
                <div className="relative p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl hover:border-blue-400 dark:hover:border-blue-500 hover:bg-gradient-to-br hover:from-blue-50 hover:to-cyan-50 dark:hover:from-blue-900/20 dark:hover:to-cyan-900/20 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-xl">
                  <div className="absolute top-3 right-3 w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg">
                      <Users className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">Manage Users</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">View, edit, or suspend user accounts</p>
                  </div>
                </div>
              </Link>
              
              <Link to="/admin/jobs" className="block group">
                <div className="relative p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl hover:border-green-400 dark:hover:border-green-500 hover:bg-gradient-to-br hover:from-green-50 hover:to-emerald-50 dark:hover:from-green-900/20 dark:hover:to-emerald-900/20 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-xl">
                  <div className="absolute top-3 right-3 w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg">
                      <Briefcase className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">Manage Jobs</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Review and moderate all job postings</p>
                  </div>
                </div>
              </Link>
              
              <button className="group w-full text-left">
                <div className="relative p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl hover:border-purple-400 dark:hover:border-purple-500 hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-xl">
                  <div className="absolute top-3 right-3 w-20 h-20 bg-purple-100 dark:bg-purple-900/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg">
                      <BarChart3 className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">Analytics</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">View detailed platform statistics</p>
                  </div>
                </div>
              </button>
              
              <button className="group w-full text-left">
                <div className="relative p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl hover:border-orange-400 dark:hover:border-orange-500 hover:bg-gradient-to-br hover:from-orange-50 hover:to-red-50 dark:hover:from-orange-900/20 dark:hover:to-red-900/20 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-xl">
                  <div className="absolute top-3 right-3 w-20 h-20 bg-orange-100 dark:bg-orange-900/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg">
                      <Eye className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">Content Review</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Review flagged content items</p>
                  </div>
                </div>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Additional Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border-2 border-indigo-100 dark:border-indigo-900/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-6 h-6 text-indigo-600" />
                Platform Health
              </CardTitle>
              <CardDescription>System status and performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">All Systems Operational</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Last checked: 2 minutes ago</p>
                    </div>
                  </div>
                  <Badge variant="success" className="font-bold">99.9%</Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-white dark:bg-gray-800/50 rounded-lg">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">API Response</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">45ms</p>
                  </div>
                  <div className="p-3 bg-white dark:bg-gray-800/50 rounded-lg">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Server Load</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">23%</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 border-2 border-pink-100 dark:border-pink-900/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-6 h-6 text-pink-600" />
                Recent Reports
              </CardTitle>
              <CardDescription>Generated analytics and reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800/50 rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-gray-900 dark:text-white">Monthly User Report</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Generated today</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-white dark:bg-gray-800/50 rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-gray-900 dark:text-white">Revenue Analysis</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Generated yesterday</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
  </AdminLayout>
  );
};

export default AdminDashboard;
