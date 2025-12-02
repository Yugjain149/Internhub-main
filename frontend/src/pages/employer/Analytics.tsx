import React, { useEffect, useState } from 'react';
import EmployerDashboardLayout from './EmployerDashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import {
  TrendingUp,
  TrendingDown,
  Users,
  Briefcase,
  Eye,
  FileText,
  Target,
  CheckCircle,
  BarChart3,
  PieChart,
  Activity,
  Loader,
} from 'lucide-react';
import { getEmployerAnalytics } from '../../services/jobs';
import { showErrorToast } from '../../utils/toast';

interface AnalyticsStats {
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
  hiredCount: number;
  totalViews: number;
  applicationsChange: number;
  activeJobsChange: number;
  hiredChange: number;
}

interface MonthlyDataItem {
  month: string;
  applications: number;
  hired: number;
}

interface JobPerformanceItem {
  _id: string;
  job: string;
  views: number;
  applications: number;
  hired: number;
}

interface ApplicationStatusItem {
  status: string;
  count: number;
  percentage: number;
  color: string;
}

interface AnalyticsData {
  stats: AnalyticsStats;
  monthlyData: MonthlyDataItem[];
  jobPerformance: JobPerformanceItem[];
  applicationStatus: ApplicationStatusItem[];
}

const Analytics: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);

  // Fetch analytics data
  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const response = await getEmployerAnalytics();
      setAnalyticsData(response);
    } catch (error: any) {
      console.error('Error fetching analytics:', error);
      showErrorToast('Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  // Inject custom CSS for analytics page
  useEffect(() => {
    const styleId = 'analytics-custom-styles';
    if (!document.getElementById(styleId)) {
      const styleEl = document.createElement('style');
      styleEl.id = styleId;
      styleEl.textContent = `
        .analytics-svg-padding {
          padding: 0 16px 32px 16px;
        }
        .analytics-pie-segment {
          filter: drop-shadow(0 4px 6px rgba(0,0,0,0.2));
        }
        .analytics-text-rotate {
          transform-origin: 50px 50px;
        }
        .analytics-text-gradient {
          stroke: url(#textGradient);
          stroke-width: 0.5;
          fill: url(#textGradient);
        }
      `;
      document.head.appendChild(styleEl);
    }
    return () => {
      const styleEl = document.getElementById(styleId);
      if (styleEl) {
        styleEl.remove();
      }
    };
  }, []);

  // Show loading state
  if (loading) {
    return (
      <EmployerDashboardLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <Loader className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
            <p className="text-lg text-gray-600 dark:text-gray-400">Loading analytics...</p>
          </div>
        </div>
      </EmployerDashboardLayout>
    );
  }

  // Show error state
  if (!analyticsData) {
    return (
      <EmployerDashboardLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Activity className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Failed to load analytics</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Please try again later</p>
            <button 
              onClick={fetchAnalytics}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </EmployerDashboardLayout>
    );
  }

  // Prepare stats for display
  const stats = [
    {
      title: 'Total Jobs Posted',
      value: analyticsData.stats.totalJobs.toString(),
      change: analyticsData.stats.applicationsChange > 0 ? `+${analyticsData.stats.applicationsChange}%` : `${analyticsData.stats.applicationsChange}%`,
      trend: analyticsData.stats.applicationsChange >= 0 ? 'up' as const : 'down' as const,
      icon: Briefcase,
      color: 'blue',
    },
    {
      title: 'Total Applications',
      value: analyticsData.stats.totalApplications.toString(),
      change: analyticsData.stats.applicationsChange > 0 ? `+${analyticsData.stats.applicationsChange}%` : `${analyticsData.stats.applicationsChange}%`,
      trend: analyticsData.stats.applicationsChange >= 0 ? 'up' as const : 'down' as const,
      icon: Users,
      color: 'green',
    },
    {
      title: 'Active Jobs',
      value: analyticsData.stats.activeJobs.toString(),
      change: analyticsData.stats.activeJobsChange > 0 ? `+${analyticsData.stats.activeJobsChange}%` : `${analyticsData.stats.activeJobsChange}%`,
      trend: analyticsData.stats.activeJobsChange >= 0 ? 'up' as const : 'down' as const,
      icon: Activity,
      color: 'purple',
    },
    {
      title: 'Hired Candidates',
      value: analyticsData.stats.hiredCount.toString(),
      change: analyticsData.stats.hiredChange > 0 ? `+${analyticsData.stats.hiredChange}%` : `${analyticsData.stats.hiredChange}%`,
      trend: analyticsData.stats.hiredChange >= 0 ? 'up' as const : 'down' as const,
      icon: CheckCircle,
      color: 'emerald',
    },
  ];

  const { monthlyData, jobPerformance, applicationStatus } = analyticsData;

  return (
    <EmployerDashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl shadow-xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-48 h-48 bg-white opacity-5 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Analytics Dashboard</h1>
                <p className="text-purple-100 text-sm">Track your recruitment performance and insights</p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const isUp = stat.trend === 'up';
            return (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative group">
                <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-50 to-${stat.color}-100 dark:from-${stat.color}-900/20 dark:to-${stat.color}-800/20 opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${isUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {isUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      <span className="text-xs font-bold">{stat.change}</span>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{stat.title}</p>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">vs last month</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Growth Line Chart */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Growth Trend</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Monthly application growth over time</p>
              </div>
              <TrendingUp className="w-8 h-8 text-emerald-600" />
            </div>

            {/* Line Chart */}
            <div className="relative h-64 flex items-end justify-between px-4 border-l-2 border-b-2 border-gray-300 dark:border-gray-600">
              <svg className="absolute inset-0 w-full h-full analytics-svg-padding">
                {/* Grid lines */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={i}
                    x1="0"
                    y1={`${(i / 4) * 100}%`}
                    x2="100%"
                    y2={`${(i / 4) * 100}%`}
                    stroke="currentColor"
                    strokeWidth="1"
                    className="text-gray-200 dark:text-gray-700"
                    strokeDasharray="4 4"
                  />
                ))}
                
                {/* Line path */}
                <polyline
                  points={monthlyData.map((data, index) => {
                    const maxValue = Math.max(...monthlyData.map(d => d.applications));
                    const x = (index / (monthlyData.length - 1)) * 100;
                    const y = 100 - (data.applications / maxValue) * 85;
                    return `${x}%,${y}%`;
                  }).join(' ')}
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="drop-shadow-lg"
                />
                
                {/* Gradient definition */}
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                  <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.05" />
                  </linearGradient>
                </defs>
                
                {/* Area under line */}
                <polygon
                  points={`0%,100% ${monthlyData.map((data, index) => {
                    const maxValue = Math.max(...monthlyData.map(d => d.applications));
                    const x = (index / (monthlyData.length - 1)) * 100;
                    const y = 100 - (data.applications / maxValue) * 85;
                    return `${x}%,${y}%`;
                  }).join(' ')} 100%,100%`}
                  fill="url(#areaGradient)"
                />
                
                {/* Data points */}
                {monthlyData.map((data, index) => {
                  const maxValue = Math.max(...monthlyData.map(d => d.applications));
                  const x = (index / (monthlyData.length - 1)) * 100;
                  const y = 100 - (data.applications / maxValue) * 85;
                  return (
                    <g key={index}>
                      <circle
                        cx={`${x}%`}
                        cy={`${y}%`}
                        r="6"
                        fill="white"
                        stroke="#3b82f6"
                        strokeWidth="3"
                        className="cursor-pointer hover:r-8 transition-all drop-shadow-md"
                      />
                      <circle
                        cx={`${x}%`}
                        cy={`${y}%`}
                        r="3"
                        fill="#3b82f6"
                      />
                    </g>
                  );
                })}
              </svg>
              
              {/* Month labels */}
              <div className="absolute bottom-0 left-0 right-0 flex justify-between px-4 pb-2">
                {monthlyData.map((data, index) => (
                  <span key={index} className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    {data.month}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats below chart */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">Average</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {Math.round(monthlyData.reduce((sum, d) => sum + d.applications, 0) / monthlyData.length)}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">Peak</p>
                <p className="text-lg font-bold text-emerald-600">
                  {Math.max(...monthlyData.map(d => d.applications))}
                </p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-500 mb-1">Growth</p>
                <p className="text-lg font-bold text-blue-600">+295%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Trends Chart - Bar Chart */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Monthly Trends</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Applications vs Hired candidates</p>
                </div>
                <Activity className="w-8 h-8 text-indigo-600" />
              </div>
              
              {/* Legend */}
              <div className="flex items-center justify-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-indigo-600 rounded"></div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Applications</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded"></div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Hired</span>
                </div>
              </div>

              {/* Bar Chart Visualization */}
              <div className="relative h-64 flex items-end justify-between gap-2 px-4 border-l-2 border-b-2 border-gray-300 dark:border-gray-600">
                {monthlyData.map((data, index) => {
                  const maxValue = Math.max(...monthlyData.map(d => d.applications));
                  const applicationHeight = (data.applications / maxValue) * 100;
                  const hiredHeight = (data.hired / maxValue) * 100;
                  
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2 group">
                      {/* Bars */}
                      <div className="w-full flex items-end justify-center gap-1 h-56">
                        {/* Applications Bar */}
                        <div className="relative flex-1 flex flex-col items-center">
                          <div 
                            className="w-full bg-gradient-to-t from-blue-500 to-indigo-600 rounded-t-lg transition-all duration-500 hover:shadow-lg hover:shadow-blue-500/50 cursor-pointer relative group/bar"
                            {...({style: { height: `${applicationHeight}%` }} as any)}
                          >
                            {/* Value tooltip */}
                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap">
                              {data.applications}
                            </div>
                          </div>
                        </div>
                        
                        {/* Hired Bar */}
                        <div className="relative flex-1 flex flex-col items-center">
                          <div 
                            className="w-full bg-gradient-to-t from-green-500 to-emerald-600 rounded-t-lg transition-all duration-500 hover:shadow-lg hover:shadow-green-500/50 cursor-pointer relative group/bar"
                            {...({style: { height: `${hiredHeight}%` }} as any)}
                          >
                            {/* Value tooltip */}
                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap">
                              {data.hired}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Month Label */}
                      <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 group-hover:text-blue-600 transition-colors">
                        {data.month}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Y-axis labels */}
              <div className="flex items-center justify-between text-xs text-gray-500 mt-2 px-4">
                <span>0</span>
                <span>{Math.round(Math.max(...monthlyData.map(d => d.applications)) / 2)}</span>
                <span>{Math.max(...monthlyData.map(d => d.applications))}</span>
              </div>
            </CardContent>
          </Card>

          {/* Application Status Distribution - Beautiful Animated Pie Chart */}
          <Card className="border-0 shadow-lg overflow-hidden bg-gradient-to-br from-white to-purple-50 dark:from-gray-800 dark:to-gray-900">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-1">Application Status</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Current distribution overview</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg animate-pulse">
                  <PieChart className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Beautiful Animated Donut Chart */}
              <div className="flex items-center justify-center mb-8 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-72 h-72 bg-gradient-to-r from-purple-400/20 via-pink-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
                </div>
                
                <div className="relative w-72 h-72 group">
                  {/* Animated SVG Donut Chart */}
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <defs>
                      {/* Gradient definitions for each segment */}
                      <linearGradient id="yellowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fbbf24" />
                        <stop offset="100%" stopColor="#f59e0b" />
                      </linearGradient>
                      <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#3b82f6" />
                      </linearGradient>
                      <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#c084fc" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                      <linearGradient id="indigoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#818cf8" />
                        <stop offset="100%" stopColor="#6366f1" />
                      </linearGradient>
                      <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f87171" />
                        <stop offset="100%" stopColor="#ef4444" />
                      </linearGradient>
                      <linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#4ade80" />
                        <stop offset="100%" stopColor="#22c55e" />
                      </linearGradient>
                      
                      {/* Glow filter for hover effect */}
                      <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                        <feMerge>
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    
                    {(() => {
                      let currentAngle = 0;
                      const gradients = ['yellowGradient', 'blueGradient', 'purpleGradient', 'indigoGradient', 'redGradient', 'greenGradient'];
                      
                      return applicationStatus.map((item, index) => {
                        const angle = (item.percentage / 100) * 360;
                        const startAngle = currentAngle;
                        currentAngle += angle;
                        
                        // Calculate path for donut slice
                        const radius = 42;
                        const innerRadius = 28;
                        const x1 = 50 + radius * Math.cos((startAngle * Math.PI) / 180);
                        const y1 = 50 + radius * Math.sin((startAngle * Math.PI) / 180);
                        const x2 = 50 + radius * Math.cos(((startAngle + angle) * Math.PI) / 180);
                        const y2 = 50 + radius * Math.sin(((startAngle + angle) * Math.PI) / 180);
                        const x3 = 50 + innerRadius * Math.cos(((startAngle + angle) * Math.PI) / 180);
                        const y3 = 50 + innerRadius * Math.sin(((startAngle + angle) * Math.PI) / 180);
                        const x4 = 50 + innerRadius * Math.cos((startAngle * Math.PI) / 180);
                        const y4 = 50 + innerRadius * Math.sin((startAngle * Math.PI) / 180);
                        
                        const largeArc = angle > 180 ? 1 : 0;
                        const path = `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4} Z`;
                        
                        return (
                          <g key={index}>
                            {/* Path with water-like animation */}
                            <path
                              d={path}
                              fill={`url(#${gradients[index]})`}
                              className="cursor-pointer transition-all duration-500 hover:opacity-90 analytics-pie-segment"
                              {...({style: { 
                                animation: `float ${3 + index * 0.5}s ease-in-out infinite`,
                              }} as any)}
                            >
                              <animate
                                attributeName="opacity"
                                values="1;0.85;1"
                                dur={`${2 + index * 0.3}s`}
                                repeatCount="indefinite"
                              />
                            </path>
                            
                            {/* Shimmer effect overlay */}
                            <path
                              d={path}
                              fill="url(#shimmer)"
                              opacity="0.3"
                              className="pointer-events-none"
                            >
                              <animate
                                attributeName="opacity"
                                values="0.1;0.4;0.1"
                                dur={`${3 + index * 0.4}s`}
                                repeatCount="indefinite"
                              />
                            </path>
                          </g>
                        );
                      });
                    })()}
                    
                    {/* Shimmer gradient */}
                    <defs>
                      <linearGradient id="shimmer" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="white" stopOpacity="0" />
                        <stop offset="50%" stopColor="white" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    
                    {/* Animated center circle with gradient */}
                    <circle cx="50" cy="50" r="28" fill="url(#centerGradient)" className="drop-shadow-xl">
                      <animate
                        attributeName="r"
                        values="28;29;28"
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    
                    <defs>
                      <radialGradient id="centerGradient">
                        <stop offset="0%" stopColor="white" className="dark:stop-color-gray-800" />
                        <stop offset="100%" stopColor="#f3f4f6" className="dark:stop-color-gray-900" />
                      </radialGradient>
                    </defs>
                    
                    {/* Center text with animation */}
                    <text x="50" y="46" textAnchor="middle" className="text-xs font-bold fill-gray-600 dark:fill-gray-400 transform rotate-90 analytics-text-rotate">
                
                    </text>
                    <text x="50" y="56" textAnchor="middle" className="text-2xl font-extrabold fill-transparent transform rotate-90 analytics-text-rotate analytics-text-gradient">
                      {analyticsData.stats.totalApplications}
                    </text>
                    
                    <defs>
                      <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#ec4899" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Floating particles effect */}
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-2 h-2 bg-white rounded-full opacity-60 analytics-floating-particle"
                        {...({style: {
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          animation: `float ${3 + Math.random() * 3}s ease-in-out infinite`,
                          animationDelay: `${Math.random() * 2}s`,
                        }} as any)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Beautiful Legend Cards */}
              <div className="grid grid-cols-2 gap-3">
                {applicationStatus.map((item, index) => {
                  const gradients = [
                    'from-yellow-400 to-orange-500',
                    'from-blue-400 to-blue-600',
                    'from-purple-400 to-purple-600',
                    'from-indigo-400 to-indigo-600',
                    'from-red-400 to-red-600',
                    'from-green-400 to-green-600',
                  ];
                  
                  return (
                    <div 
                      key={index} 
                      className="relative group p-3 rounded-xl bg-white dark:bg-gray-800 border-2 border-gray-100 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer overflow-hidden"
                    >
                      {/* Animated background */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                      
                      <div className="relative flex items-center gap-3">
                        <div className={`w-12 h-12 bg-gradient-to-br ${gradients[index]} rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                          <span className="text-white font-bold text-lg">{item.percentage}%</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-bold text-gray-900 dark:text-white">{item.status}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-gray-600 dark:text-gray-400">{item.count} applications</span>
                          </div>
                          {/* Mini progress bar */}
                          <div className="mt-2 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${gradients[index]} rounded-full transition-all duration-1000`}
                              {...({style: { width: `${item.percentage}%` }} as any)}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
            
            {/* Add CSS animation */}
            <style>{`
              @keyframes float {
                0%, 100% { transform: translateY(0px) scale(1); }
                50% { transform: translateY(-10px) scale(1.05); }
              }
            `}</style>
          </Card>
        </div>

        {/* Job Performance Table */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Top Performing Jobs</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Jobs with highest engagement</p>
              </div>
              <Target className="w-8 h-8 text-emerald-600" />
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 text-sm font-bold text-gray-700 dark:text-gray-300">Job Title</th>
                    <th className="text-center py-3 px-4 text-sm font-bold text-gray-700 dark:text-gray-300">
                      <div className="flex items-center justify-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span>Views</span>
                      </div>
                    </th>
                    <th className="text-center py-3 px-4 text-sm font-bold text-gray-700 dark:text-gray-300">
                      <div className="flex items-center justify-center gap-1">
                        <FileText className="w-4 h-4" />
                        <span>Applications</span>
                      </div>
                    </th>
                    <th className="text-center py-3 px-4 text-sm font-bold text-gray-700 dark:text-gray-300">
                      <div className="flex items-center justify-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        <span>Hired</span>
                      </div>
                    </th>
                    <th className="text-center py-3 px-4 text-sm font-bold text-gray-700 dark:text-gray-300">Conversion Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {jobPerformance.map((job, index) => {
                    const conversionRate = ((job.hired / job.applications) * 100).toFixed(1);
                    return (
                      <tr key={index} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold">
                              {index + 1}
                            </div>
                            <span className="font-semibold text-gray-900 dark:text-white">{job.job}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="inline-flex items-center px-3 py-1 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold">
                            {job.views}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="inline-flex items-center px-3 py-1 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 font-semibold">
                            {job.applications}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="inline-flex items-center px-3 py-1 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 font-semibold">
                            {job.hired}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <div className="w-20 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-to-r from-emerald-500 to-green-600 rounded-full"
                                {...({style: { width: `${conversionRate}%` }} as any)}
                              ></div>
                            </div>
                            <span className="font-bold text-gray-900 dark:text-white text-sm">{conversionRate}%</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </EmployerDashboardLayout>
  );
};

export default Analytics;
