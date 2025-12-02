import React, { useState, useEffect } from 'react';
import CandidateDashboardLayout from './CandidateDashboardLayout';
import { getProfileAnalytics } from '../../services/candidate';
import Button from '../../components/ui/Button';
import {
  Target,
  Award,
  XCircle,
  Download,
  RefreshCw,
  Activity,
  Sparkles,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// Types
interface ApplicationActivity {
  month: string;
  applications: number;
  interviews: number;
  offers: number;
}

interface StatusDistribution {
  name: string;
  value: number;
  color: string;
  percent: number;
  [key: string]: string | number;
}

interface SkillMatch {
  skill: string;
  demand: number;
  yourLevel: number;
  jobs?: number;
}

interface ProfileStrength {
  category: string;
  score: number;
}

const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Professional color palette - Blue theme
  const colors = {
    primary: '#3B82F6',
    secondary: '#64748B',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
    purple: '#8B5CF6',
    lightBlue: '#60A5FA',
  };

  // State
  const [applicationActivity, setApplicationActivity] = useState<ApplicationActivity[]>([]);
  const [statusDistribution, setStatusDistribution] = useState<StatusDistribution[]>([]);
  const [skillsMatch, setSkillsMatch] = useState<SkillMatch[]>([]);
  const [profileStrength, setProfileStrength] = useState<ProfileStrength[]>([]);

  // Fetch analytics data
  useEffect(() => {
    fetchAnalytics();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getProfileAnalytics();

      console.log('Analytics Response:', data);

      if (data) {
        // Set application timeline
        if (data.applicationTimeline && data.applicationTimeline.length > 0) {
          setApplicationActivity(data.applicationTimeline);
        } else {
          setApplicationActivity(getDefaultTimeline());
        }

        // Set status distribution
        if (data.statusDistribution && data.statusDistribution.length > 0) {
          const total = data.statusDistribution.reduce(
            (sum, item) => sum + item.value,
            0
          );
          const withPercent = data.statusDistribution.map((item) => ({
            ...item,
            percent: total > 0 ? item.value / total : 0,
          }));
          setStatusDistribution(withPercent);
        } else {
          setStatusDistribution([]);
        }

        // Set skills match
        setSkillsMatch(data.skillsMatch || []);

        // Set profile strength
        if (data.profileStrength && data.profileStrength.length > 0) {
          setProfileStrength(data.profileStrength);
        } else {
          setProfileStrength(getDefaultProfileStrength());
        }
      }
    } catch (err) {
      const error = err as Error;
      console.error('Error fetching analytics:', error);
      setError(error?.message || 'Failed to load analytics data');
    } finally {
      setLoading(false);
    }
  };

  // Default data helpers
  const getDefaultTimeline = (): ApplicationActivity[] => [
    { month: 'Jan', applications: 0, interviews: 0, offers: 0 },
    { month: 'Feb', applications: 0, interviews: 0, offers: 0 },
    { month: 'Mar', applications: 0, interviews: 0, offers: 0 },
  ];

  const getDefaultProfileStrength = (): ProfileStrength[] => [
    { category: 'Basic Info', score: 50 },
    { category: 'Skills', score: 50 },
    { category: 'Education', score: 50 },
    { category: 'Experience', score: 50 },
    { category: 'Projects', score: 50 },
    { category: 'Profile Quality', score: 50 },
  ];

  // Loading skeleton
  const LoadingSkeleton = () => (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-36 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl" />
      </div>
    </div>
  );

  // Custom tooltip
  interface TooltipProps {
    active?: boolean;
    payload?: Array<{
      name: string;
      value: number;
      color: string;
    }>;
    label?: string;
  }

  const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
          <p className="font-semibold text-slate-900 dark:text-white mb-2">{label}</p>
          {payload.map((entry, index: number) => (
            <p 
              key={index} 
              className="text-sm font-medium"
              style={{ color: entry.color }}
            >
              {entry.name}: <span className="font-bold">{entry.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <CandidateDashboardLayout>
      <div className="min-h-screen bg-[#010F2A] space-y-6 p-6">
        {/* Professional Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#0E1F44]">
          <div>
            <h1 className="text-4xl font-bold text-[#FFFFFF] mb-2">
              Analytics Dashboard
            </h1>
            <p className="text-[#A8B3CF] text-lg">
              Comprehensive insights into your job search performance
            </p>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              title="Select time range"
              aria-label="Select time range"
              className="px-4 py-2 border border-[#0E1F44] rounded-lg bg-[#0A1A3B] text-[#FFFFFF] focus:ring-2 focus:ring-[#0CF2B1] focus:border-[#0CF2B1] outline-none transition-all"
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
              <option value="180">Last 6 Months</option>
              <option value="365">Last Year</option>
            </select>
            <Button
              variant="outline"
              onClick={fetchAnalytics}
              icon={<RefreshCw className="w-5 h-5" />}
            >
              Refresh
            </Button>
            <Button variant="primary" icon={<Download className="w-5 h-5" />}>
              Export
            </Button>
          </div>
        </div>

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-6 rounded-lg">
            <div className="flex items-center gap-4">
              <XCircle className="w-8 h-8 text-red-600 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-bold text-red-900 dark:text-red-200 text-lg">
                  Failed to load analytics
                </p>
                <p className="text-sm text-red-700 dark:text-red-300 mt-1">{error}</p>
              </div>
              <Button
                variant="outline"
                onClick={fetchAnalytics}
                icon={<RefreshCw className="w-4 h-4" />}
              >
                Retry
              </Button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && <LoadingSkeleton />}

        {/* Main Content - Charts Only */}
        {!loading && !error && (
          <div className="space-y-8">
            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Application Timeline - Area Chart */}
              <div className="lg:col-span-2 rounded-2xl bg-[#0A1A3B] border border-[#0E1F44] p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-[#FFFFFF] flex items-center gap-3">
                      <Activity className="w-6 h-6 text-[#0CF2B1]" />
                      Application Activity Timeline
                    </h3>
                    <p className="text-sm text-[#A8B3CF] mt-1">
                      Track your applications, interviews, and offers over time
                    </p>
                  </div>
                </div>
                <div className="bg-[#06142E] rounded-xl p-4">
                  <ResponsiveContainer width="100%" height={350}>
                    <AreaChart data={applicationActivity}>
                      <defs>
                        <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={colors.primary} stopOpacity={0.4} />
                          <stop offset="95%" stopColor={colors.primary} stopOpacity={0.05} />
                        </linearGradient>
                        <linearGradient id="colorInterviews" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={colors.success} stopOpacity={0.4} />
                          <stop offset="95%" stopColor={colors.success} stopOpacity={0.05} />
                        </linearGradient>
                        <linearGradient id="colorOffers" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={colors.purple} stopOpacity={0.4} />
                          <stop offset="95%" stopColor={colors.purple} stopOpacity={0.05} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
                      <XAxis 
                        dataKey="month" 
                        stroke="#64748B" 
                        style={{ fontSize: '14px', fontWeight: '500' }}
                      />
                      <YAxis 
                        stroke="#64748B" 
                        style={{ fontSize: '14px', fontWeight: '500' }}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        wrapperStyle={{ paddingTop: '20px', fontSize: '14px', fontWeight: '600' }}
                      />
                      <Area
                        type="monotone"
                        dataKey="applications"
                        stroke={colors.primary}
                        strokeWidth={3}
                        fill="url(#colorApplications)"
                        name="Applications"
                      />
                      <Area
                        type="monotone"
                        dataKey="interviews"
                        stroke={colors.success}
                        strokeWidth={3}
                        fill="url(#colorInterviews)"
                        name="Interviews"
                      />
                      <Area
                        type="monotone"
                        dataKey="offers"
                        stroke={colors.purple}
                        strokeWidth={3}
                        fill="url(#colorOffers)"
                        name="Offers"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Status Distribution - Pie Chart */}
              <div className="rounded-2xl bg-[#0A1A3B] border border-[#0E1F44] p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-[#FFFFFF] flex items-center gap-3">
                    <Target className="w-6 h-6 text-[#0CF2B1]" />
                    Application Status
                  </h3>
                  <p className="text-sm text-[#A8B3CF] mt-1">
                    Current distribution
                  </p>
                </div>
                {statusDistribution.length > 0 ? (
                  <div className="bg-[#06142E] rounded-xl p-4">
                    <ResponsiveContainer width="100%" height={280}>
                      <PieChart>
                        <Pie
                          data={statusDistribution}
                          cx="50%"
                          cy="50%"
                          outerRadius={90}
                          fill="#8884d8"
                          dataKey="value"
                          label
                        >
                          {statusDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-6 space-y-3">
                      {statusDistribution.map((item) => {
                        const colorMap: Record<string, string> = {
                          '#3B82F6': 'bg-blue-500',
                          '#60A5FA': 'bg-blue-400',
                          '#10B981': 'bg-green-500',
                          '#F59E0B': 'bg-yellow-500',
                          '#EF4444': 'bg-red-500',
                          '#8B5CF6': 'bg-purple-500',
                        };
                        const bgClass = colorMap[item.color] || 'bg-slate-500';

                        return (
                          <div
                            key={item.name}
                            className="flex items-center justify-between p-3 rounded-xl bg-[#06142E] transition-all"
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full ${bgClass}`} />
                              <span className="font-medium text-[#A8B3CF]">
                                {item.name}
                              </span>
                            </div>
                            <span className="font-bold text-lg text-[#FFFFFF]">
                              {item.value}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-20 bg-[#06142E] rounded-xl">
                    <Target className="w-20 h-20 text-[#6E7B9D] mx-auto mb-4" />
                    <p className="text-[#A8B3CF] font-semibold text-lg">
                      No applications yet
                    </p>
                    <p className="text-sm text-[#6E7B9D] mt-2">
                      Start applying to see your status distribution
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Skills Match - Horizontal Bar Chart */}
              <div className="rounded-2xl bg-[#0A1A3B] border border-[#0E1F44] p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-[#FFFFFF] flex items-center gap-3">
                    <Award className="w-6 h-6 text-[#0CF2B1]" />
                    Skills Match Analysis
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Your skills vs market demand
                  </p>
                </div>
                {skillsMatch.length > 0 ? (
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-2xl p-6">
                    <ResponsiveContainer width="100%" height={350}>
                      <BarChart data={skillsMatch} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" opacity={0.5} />
                        <XAxis 
                          type="number" 
                          domain={[0, 100]} 
                          stroke="#64748B"
                          style={{ fontSize: '14px', fontWeight: '500' }}
                        />
                        <YAxis 
                          dataKey="skill" 
                          type="category" 
                          stroke="#64748B" 
                          width={120}
                          style={{ fontSize: '14px', fontWeight: '500' }}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend wrapperStyle={{ paddingTop: '20px', fontSize: '14px', fontWeight: '600' }} />
                        <Bar
                          dataKey="demand"
                          fill={colors.secondary}
                          name="Market Demand"
                          radius={[0, 8, 8, 0]}
                        />
                        <Bar
                          dataKey="yourLevel"
                          fill={colors.success}
                          name="Your Level"
                          radius={[0, 8, 8, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="text-center py-20 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-2xl">
                    <Award className="w-20 h-20 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-500 dark:text-slate-400 font-semibold text-lg">
                      No skills data available
                    </p>
                    <p className="text-sm text-slate-400 dark:text-slate-500 mt-2">
                      Add skills to your profile to see market analysis
                    </p>
                  </div>
                )}
              </div>

              {/* Profile Strength - Radar Chart */}
              <div className="rounded-2xl bg-[#0A1A3B] border border-[#0E1F44] p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-[#FFFFFF] flex items-center gap-3">
                    <Sparkles className="w-6 h-6 text-[#0CF2B1]" />
                    Profile Strength
                  </h3>
                  <p className="text-sm text-[#A8B3CF] mt-1">
                    Profile completeness score
                  </p>
                </div>
                <div className="bg-[#06142E] rounded-xl p-4">
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={profileStrength}>
                      <PolarGrid stroke="#0E1F44" strokeWidth={2} />
                      <PolarAngleAxis 
                        dataKey="category" 
                        stroke="#A8B3CF"
                        style={{ fontSize: '13px', fontWeight: '600' }}
                      />
                      <PolarRadiusAxis 
                        angle={90} 
                        domain={[0, 100]} 
                        stroke="#6E7B9D"
                        style={{ fontSize: '12px' }}
                      />
                      <Radar
                        name="Score"
                        dataKey="score"
                        stroke="#0CF2B1"
                        strokeWidth={3}
                        fill="#0CF2B1"
                        fillOpacity={0.3}
                      />
                      <Tooltip content={<CustomTooltip />} />
                    </RadarChart>
                  </ResponsiveContainer>
                  <div className="mt-6 text-center bg-[#0A1A3B] p-6 rounded-xl border border-[#0E1F44]">
                    <p className="text-sm font-semibold text-[#A8B3CF] mb-2">
                      Overall Profile Score
                    </p>
                    <p className="text-4xl font-bold text-[#0CF2B1]">
                      {Math.round(
                        profileStrength.reduce((sum, item) => sum + item.score, 0) /
                          profileStrength.length
                      )}
                      <span className="text-2xl text-[#6E7B9D]">/100</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </CandidateDashboardLayout>
  );
};

export default Analytics;
