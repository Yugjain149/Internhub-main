import React, { useState } from 'react';
import AdminLayout from './Adminlayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import {
  FileText,
  Download,
  Calendar,
  Filter,
  Users,
  Briefcase,
  DollarSign,
  Clock,
  CheckCircle,
  XCircle,
  BarChart3,
  PieChart,
  Activity,
  FileSpreadsheet,
  FilePlus,
  Eye,
  RefreshCw,
  Send,
} from 'lucide-react';

const Reports: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'users' | 'jobs' | 'financial' | 'performance'>('all');

  // Mock Reports Data
  const recentReports = [
    {
      id: 1,
      title: 'Monthly User Growth Report',
      category: 'users',
      type: 'PDF',
      generatedDate: '2024-10-08',
      generatedBy: 'System',
      size: '2.4 MB',
      status: 'completed',
      downloads: 45,
    },
    {
      id: 2,
      title: 'Q3 Revenue Analysis',
      category: 'financial',
      type: 'Excel',
      generatedDate: '2024-10-07',
      generatedBy: 'Admin',
      size: '5.8 MB',
      status: 'completed',
      downloads: 23,
    },
    {
      id: 3,
      title: 'Job Posting Performance',
      category: 'jobs',
      type: 'PDF',
      generatedDate: '2024-10-06',
      generatedBy: 'System',
      size: '3.1 MB',
      status: 'completed',
      downloads: 67,
    },
    {
      id: 4,
      title: 'Platform Analytics Overview',
      category: 'performance',
      type: 'PDF',
      generatedDate: '2024-10-05',
      generatedBy: 'Admin',
      size: '4.2 MB',
      status: 'processing',
      downloads: 0,
    },
    {
      id: 5,
      title: 'User Demographics Report',
      category: 'users',
      type: 'Excel',
      generatedDate: '2024-10-04',
      generatedBy: 'System',
      size: '1.9 MB',
      status: 'completed',
      downloads: 89,
    },
    {
      id: 6,
      title: 'Employer Engagement Metrics',
      category: 'jobs',
      type: 'PDF',
      generatedDate: '2024-10-03',
      generatedBy: 'System',
      size: '3.7 MB',
      status: 'failed',
      downloads: 0,
    },
  ];

  const reportTemplates = [
    {
      id: 1,
      name: 'User Activity Report',
      description: 'Comprehensive user engagement and activity metrics',
      icon: Users,
      color: 'blue',
      category: 'users',
    },
    {
      id: 2,
      name: 'Job Performance Report',
      description: 'Job posting performance and application analytics',
      icon: Briefcase,
      color: 'green',
      category: 'jobs',
    },
    {
      id: 3,
      name: 'Revenue Report',
      description: 'Financial metrics and revenue breakdown',
      icon: DollarSign,
      color: 'purple',
      category: 'financial',
    },
    {
      id: 4,
      name: 'Platform Analytics',
      description: 'Overall platform performance and health metrics',
      icon: BarChart3,
      color: 'orange',
      category: 'performance',
    },
    {
      id: 5,
      name: 'User Demographics',
      description: 'User distribution by location, age, and profession',
      icon: PieChart,
      color: 'pink',
      category: 'users',
    },
    {
      id: 6,
      name: 'Custom Report',
      description: 'Create a custom report with selected metrics',
      icon: FilePlus,
      color: 'indigo',
      category: 'all',
    },
  ];

  const scheduledReports = [
    { name: 'Weekly User Report', frequency: 'Every Monday', nextRun: '2024-10-14', status: 'active' },
    { name: 'Monthly Financial Summary', frequency: '1st of every month', nextRun: '2024-11-01', status: 'active' },
    { name: 'Quarterly Performance Review', frequency: 'Every 3 months', nextRun: '2025-01-01', status: 'active' },
    { name: 'Daily Activity Log', frequency: 'Every day at 6 AM', nextRun: '2024-10-09', status: 'paused' },
  ];

  const filteredReports = selectedCategory === 'all' 
    ? recentReports 
    : recentReports.filter(report => report.category === selectedCategory);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success"><CheckCircle className="w-3 h-3 mr-1" />Completed</Badge>;
      case 'processing':
        return <Badge variant="warning"><Clock className="w-3 h-3 mr-1" />Processing</Badge>;
      case 'failed':
        return <Badge variant="danger"><XCircle className="w-3 h-3 mr-1" />Failed</Badge>;
      default:
        return <Badge variant="gray">{status}</Badge>;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'users': return 'blue';
      case 'jobs': return 'green';
      case 'financial': return 'purple';
      case 'performance': return 'orange';
      default: return 'gray';
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
              <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
                <FileText className="w-8 h-8 text-white" />
              </div>
              Reports & Insights
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg ml-1">
              Generate, view, and download comprehensive platform reports
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" icon={<RefreshCw className="w-4 h-4" />} className="hover:scale-105 transition-transform">
              Refresh
            </Button>
            <Button 
              variant="primary" 
              icon={<FilePlus className="w-4 h-4" />}
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg hover:scale-105 transition-transform"
            >
              Generate New Report
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl border-2 border-blue-200 dark:border-gray-700 hover:shadow-xl transition-all hover:scale-105">
            <div className="flex items-center justify-between mb-2">
              <FileText className="w-8 h-8 text-blue-600" />
              <Badge variant="primary">This Month</Badge>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">47</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Reports Generated</p>
          </div>

          <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl border-2 border-green-200 dark:border-gray-700 hover:shadow-xl transition-all hover:scale-105">
            <div className="flex items-center justify-between mb-2">
              <Download className="w-8 h-8 text-green-600" />
              <Badge variant="success">Active</Badge>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">234</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Downloads</p>
          </div>

          <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl border-2 border-purple-200 dark:border-gray-700 hover:shadow-xl transition-all hover:scale-105">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-8 h-8 text-purple-600" />
              <Badge variant="warning">Scheduled</Badge>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">12</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Scheduled Reports</p>
          </div>

          <div className="p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-gray-800 dark:to-gray-800 rounded-2xl border-2 border-orange-200 dark:border-gray-700 hover:shadow-xl transition-all hover:scale-105">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-8 h-8 text-orange-600" />
              <Badge variant="danger">Processing</Badge>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">3</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Reports in Queue</p>
          </div>
        </div>

        {/* Report Templates */}
        <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileSpreadsheet className="w-6 h-6 text-indigo-600" />
              Report Templates
            </CardTitle>
            <CardDescription>Quick access to commonly generated reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reportTemplates.map((template) => {
                const Icon = template.icon;
                return (
                  <div
                    key={template.id}
                    className="group relative p-6 border-2 border-gray-200 dark:border-gray-700 rounded-2xl hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"
                  >
                    <div className={`absolute top-0 right-0 w-20 h-20 bg-${template.color}-100 dark:bg-${template.color}-900/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                    <div className="relative">
                      <div className={`w-14 h-14 bg-gradient-to-br ${
                        template.color === 'blue' ? 'from-blue-500 to-cyan-600' :
                        template.color === 'green' ? 'from-green-500 to-emerald-600' :
                        template.color === 'purple' ? 'from-purple-500 to-pink-600' :
                        template.color === 'orange' ? 'from-orange-500 to-red-600' :
                        template.color === 'pink' ? 'from-pink-500 to-rose-600' :
                        'from-indigo-500 to-purple-600'
                      } rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {template.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        {template.description}
                      </p>
                      <Button variant="outline" size="sm" icon={<FilePlus className="w-4 h-4" />} className="w-full">
                        Generate Report
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recent Reports */}
        <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-6 h-6 text-purple-600" />
                  Recent Reports
                </CardTitle>
                <CardDescription>View and download recently generated reports</CardDescription>
              </div>
              <div className="flex items-center gap-3">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as any)}
                  className="px-4 py-2 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium focus:outline-none focus:border-purple-500 transition-all cursor-pointer"
                >
                  <option value="all">All Categories</option>
                  <option value="users">Users</option>
                  <option value="jobs">Jobs</option>
                  <option value="financial">Financial</option>
                  <option value="performance">Performance</option>
                </select>
                <Button variant="outline" icon={<Filter className="w-4 h-4" />} size="sm">
                  Filters
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-800 border-b-2 border-purple-200 dark:border-gray-700">
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Report Name</th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Category</th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Type</th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Generated Date</th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Status</th>
                    <th className="px-6 py-4 text-center text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Downloads</th>
                    <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 dark:text-gray-300 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredReports.map((report) => (
                    <tr key={report.id} className="hover:bg-purple-50 dark:hover:bg-gray-800 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shadow-lg">
                            <FileText className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white">{report.title}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">{report.size}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Badge variant="primary" className={`bg-${getCategoryColor(report.category)}-100 text-${getCategoryColor(report.category)}-700 dark:bg-${getCategoryColor(report.category)}-900/30`}>
                          {report.category}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-medium text-gray-900 dark:text-white">{report.type}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <Calendar className="w-4 h-4" />
                          {new Date(report.generatedDate).toLocaleDateString('en-GB')}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {getStatusBadge(report.status)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <Download className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                          <span className="font-bold text-gray-900 dark:text-white">{report.downloads}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm" icon={<Eye className="w-4 h-4" />} className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                            View
                          </Button>
                          <Button 
                            variant="primary" 
                            size="sm" 
                            icon={<Download className="w-4 h-4" />}
                            disabled={report.status !== 'completed'}
                            className="bg-purple-600 hover:bg-purple-700"
                          >
                            Download
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Scheduled Reports */}
        <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-6 h-6 text-green-600" />
              Scheduled Reports
            </CardTitle>
            <CardDescription>Automated report generation schedule</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scheduledReports.map((report, index) => (
                <div
                  key={index}
                  className="p-5 border-2 border-gray-200 dark:border-gray-700 rounded-xl hover:shadow-lg transition-all hover:scale-[1.02]"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Calendar className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white">{report.name}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{report.frequency}</p>
                      </div>
                    </div>
                    {report.status === 'active' ? (
                      <Badge variant="success">Active</Badge>
                    ) : (
                      <Badge variant="warning">Paused</Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Next run: <span className="font-semibold text-gray-900 dark:text-white">{report.nextRun}</span>
                    </div>
                    <Button variant="ghost" size="sm" icon={<Send className="w-4 h-4" />}>
                      Run Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default Reports;
