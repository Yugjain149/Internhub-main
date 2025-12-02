import React, { useState } from 'react';
import AdminLayout from './Adminlayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import {
  BarChart3,
  TrendingUp,
  Users,
  Briefcase,
  DollarSign,
  Activity,
  Download,
  Filter,
  ArrowUp,
  UserPlus,
  Target,
  CheckCircle2,
  Clock,
  Building2,
  Globe,
  Smartphone,
  Monitor,
  Award,
} from 'lucide-react';

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  // Mock Analytics Data
  const overallStats = {
    totalRevenue: '₹12.4L',
    revenueGrowth: '+23.5%',
    totalUsers: 52340,
    userGrowth: '+18.2%',
    totalJobs: 10234,
    jobGrowth: '+8.7%',
    conversionRate: '4.8%',
    conversionGrowth: '+2.1%',
  };

  const monthlyData = [
    { month: 'Jan', users: 4200, jobs: 850, applications: 12400, revenue: 98000 },
    { month: 'Feb', users: 4800, jobs: 920, applications: 14200, revenue: 112000 },
    { month: 'Mar', users: 5100, jobs: 980, applications: 15800, revenue: 126000 },
    { month: 'Apr', users: 5600, jobs: 1050, applications: 17200, revenue: 134000 },
    { month: 'May', users: 6200, jobs: 1120, applications: 18900, revenue: 142000 },
    { month: 'Jun', users: 6800, jobs: 1180, applications: 20100, revenue: 156000 },
  ];

  const userDemographics = [
    { category: 'Students', count: 24500, percentage: 46.8, color: 'blue' },
    { category: 'Fresh Graduates', count: 15800, percentage: 30.2, color: 'green' },
    { category: 'Professionals', count: 8940, percentage: 17.1, color: 'purple' },
    { category: 'Others', count: 3100, percentage: 5.9, color: 'orange' },
  ];

  const topCompanies = [
    { name: 'Tech Solutions Inc.', jobs: 145, applications: 4500, hires: 89 },
    { name: 'StartupXYZ', jobs: 98, applications: 3200, hires: 67 },
    { name: 'Digital Innovations', jobs: 87, applications: 2900, hires: 54 },
    { name: 'Cloud Systems', jobs: 76, applications: 2400, hires: 48 },
    { name: 'Creative Agency', jobs: 65, applications: 1900, hires: 35 },
  ];

  const platformActivity = [
    { hour: '12 AM', users: 450 },
    { hour: '3 AM', users: 280 },
    { hour: '6 AM', users: 520 },
    { hour: '9 AM', users: 1850 },
    { hour: '12 PM', users: 2340 },
    { hour: '3 PM', users: 2680 },
    { hour: '6 PM', users: 1920 },
    { hour: '9 PM', users: 1450 },
  ];

  const deviceStats = [
    { device: 'Mobile', count: 28450, percentage: 54.3, icon: Smartphone },
    { device: 'Desktop', count: 19870, percentage: 38.0, icon: Monitor },
    { device: 'Tablet', count: 4020, percentage: 7.7, icon: Globe },
  ];

  const topLocations = [
    { city: 'Mumbai', users: 12400, growth: '+15%' },
    { city: 'Bangalore', users: 10800, growth: '+22%' },
    { city: 'Delhi NCR', users: 9600, growth: '+18%' },
    { city: 'Pune', users: 6700, growth: '+12%' },
    { city: 'Hyderabad', users: 5900, growth: '+20%' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-lg">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              Analytics Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg ml-1">
              Comprehensive platform analytics and insights
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="px-5 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium focus:outline-none focus:border-purple-500 transition-all cursor-pointer"
            >
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
              <option value="1y">Last Year</option>
            </select>
            <Button variant="outline" icon={<Filter className="w-4 h-4" />} className="hover:scale-105 transition-transform">
              Filters
            </Button>
            <Button 
              variant="primary" 
              icon={<Download className="w-4 h-4" />}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:scale-105 transition-transform"
            >
              Export Report
            </Button>
          </div>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group relative overflow-hidden bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <DollarSign className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {overallStats.revenueGrowth}
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Total Revenue</p>
              <p className="text-4xl font-bold text-white mb-2">{overallStats.totalRevenue}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <ArrowUp className="w-4 h-4" />
                <span>This month</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {overallStats.userGrowth}
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Total Users</p>
              <p className="text-4xl font-bold text-white mb-2">{overallStats.totalUsers.toLocaleString()}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <UserPlus className="w-4 h-4" />
                <span>+2,847 new</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {overallStats.jobGrowth}
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Total Jobs</p>
              <p className="text-4xl font-bold text-white mb-2">{overallStats.totalJobs.toLocaleString()}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <Briefcase className="w-4 h-4" />
                <span>+687 this month</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  {overallStats.conversionGrowth}
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Conversion Rate</p>
              <p className="text-4xl font-bold text-white mb-2">{overallStats.conversionRate}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>Improving</span>
              </div>
            </div>
          </div>
        </div>

        {/* Growth Chart & User Demographics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Growth Chart */}
          <Card className="lg:col-span-2 border-2 border-gray-200 dark:border-gray-700 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-purple-600" />
                Platform Growth Trends
              </CardTitle>
              <CardDescription>User registrations, job postings, and applications over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {monthlyData.map((data, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-gray-900 dark:text-white">{data.month}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-blue-600 dark:text-blue-400">{data.users} users</span>
                        <span className="text-green-600 dark:text-green-400">{data.jobs} jobs</span>
                        <span className="text-purple-600 dark:text-purple-400">{data.applications} apps</span>
                      </div>
                    </div>
                    <div className="flex gap-1 h-12">
                      <div 
                        className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-lg transition-all hover:scale-105"
                        style={{ width: `${(data.users / 7000) * 100}%` }}
                      ></div>
                      <div 
                        className="bg-gradient-to-t from-green-500 to-green-400 rounded-lg transition-all hover:scale-105"
                        style={{ width: `${(data.jobs / 1300) * 100}%` }}
                      ></div>
                      <div 
                        className="bg-gradient-to-t from-purple-500 to-purple-400 rounded-lg transition-all hover:scale-105"
                        style={{ width: `${(data.applications / 22000) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gradient-to-br from-blue-500 to-blue-400 rounded"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Users</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gradient-to-br from-green-500 to-green-400 rounded"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Jobs</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gradient-to-br from-purple-500 to-purple-400 rounded"></div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">Applications</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* User Demographics */}
          <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-6 h-6 text-blue-600" />
                User Demographics
              </CardTitle>
              <CardDescription>User distribution by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {userDemographics.map((demo, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{demo.category}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-900 dark:text-white">{demo.count.toLocaleString()}</span>
                        <Badge variant="primary" className="text-xs">{demo.percentage}%</Badge>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 bg-gradient-to-r ${
                          demo.color === 'blue' ? 'from-blue-500 to-cyan-500' :
                          demo.color === 'green' ? 'from-green-500 to-emerald-500' :
                          demo.color === 'purple' ? 'from-purple-500 to-pink-500' :
                          'from-orange-500 to-red-500'
                        }`}
                        style={{ width: `${demo.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Device & Location Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Device Stats */}
          <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-6 h-6 text-green-600" />
                Device Distribution
              </CardTitle>
              <CardDescription>Platform access by device type</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {deviceStats.map((device, index) => {
                  const Icon = device.icon;
                  return (
                    <div key={index} className="flex items-center gap-4 p-4 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-800 rounded-xl hover:shadow-md transition-shadow">
                      <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl shadow-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-gray-900 dark:text-white">{device.device}</span>
                          <Badge variant="primary">{device.percentage}%</Badge>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-600 transition-all duration-500"
                            style={{ width: `${device.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-2xl font-bold text-gray-900 dark:text-white">{device.count.toLocaleString()}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Top Locations */}
          <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-6 h-6 text-purple-600" />
                Top Locations
              </CardTitle>
              <CardDescription>Cities with most users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {topLocations.map((location, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-800 rounded-xl hover:shadow-md transition-all hover:scale-[1.02]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white">{location.city}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{location.users.toLocaleString()} users</p>
                      </div>
                    </div>
                    <Badge variant="success" className="font-bold">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {location.growth}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Companies */}
        <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="w-6 h-6 text-green-600" />
              Top Performing Companies
            </CardTitle>
            <CardDescription>Companies with highest engagement</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-800 border-b-2 border-green-200 dark:border-gray-700">
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Company</th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Jobs Posted</th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Applications</th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Hires</th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Success Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {topCompanies.map((company, index) => (
                    <tr key={index} className="hover:bg-green-50 dark:hover:bg-gray-800 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg">
                            <Building2 className="w-5 h-5 text-white" />
                          </div>
                          <span className="font-semibold text-gray-900 dark:text-white">{company.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Badge variant="primary" className="font-bold">{company.jobs}</Badge>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-bold text-gray-900 dark:text-white">{company.applications.toLocaleString()}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Badge variant="success" className="font-bold">{company.hires}</Badge>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="font-bold text-green-600">{((company.hires / company.applications) * 100).toFixed(1)}%</span>
                          <Award className="w-4 h-4 text-yellow-500" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Platform Activity Timeline */}
        <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-6 h-6 text-orange-600" />
              Daily Activity Pattern
            </CardTitle>
            <CardDescription>Peak usage hours throughout the day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between gap-2 h-64">
              {platformActivity.map((activity, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div className="relative w-full group">
                    <div
                      className="w-full bg-gradient-to-t from-orange-500 to-yellow-500 rounded-t-xl transition-all hover:from-orange-600 hover:to-yellow-600 cursor-pointer"
                      style={{ height: `${(activity.users / 3000) * 100}%`, minHeight: '20px' }}
                    >
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {activity.users} users
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{activity.hour}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default Analytics;
