import React, { useState, useEffect } from "react";
import CandidateDashboardLayout from "./CandidateDashboardLayout";
import { getCandidateStats } from "../../services/candidate";

// -------- StatCard --------
type StatCardProps = {
  title: string;
  value: string | number;
  subtitle: string;
  color: "green" | "purple" | "pink" | "yellow";
  icon?: string;
  trend?: string;
};

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  color,
  icon = "📊",
  trend = "",
}) => {
  const colorMap: Record<
    StatCardProps["color"],
    { bg: string; text: string; accent: string }
  > = {
    green: {
      // Total Balance style
      bg: "from-[#3BF995] via-[#00CF65] to-[#4DF589]",
      text: "text-white",
      accent: "#3BF995",
    },
    purple: {
      // Saving style
      bg: "from-[#A07BFF] via-[#6B4EFF] to-[#8B5CF6]",
      text: "text-white",
      accent: "#A07BFF",
    },
    pink: {
      // Expense style
      bg: "from-[#FF729B] via-[#FF4D6D] to-[#F472B6]",
      text: "text-white",
      accent: "#FF729B",
    },
    yellow: {
      // Profit style
      bg: "from-[#FFD953] via-[#FEBE4F] to-[#F59E0B]",
      text: "text-black",
      accent: "#FFD953",
    },
  };

  const { bg, text, accent } = colorMap[color];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${bg} p-5 md:p-6 transition-all duration-300 hover:scale-[1.02] shadow-xl`}
      style={{ boxShadow: `0 10px 25px ${accent}35` }}
    >
      <div className="relative flex flex-col gap-3">
        {/* Top row - icon + trend */}
        <div className="flex items-center justify-between">
          <div className="text-2xl md:text-3xl">{icon}</div>
          {trend && (
            <div
              className={`text-[11px] px-2 py-1 rounded-full bg-white/25 backdrop-blur ${text} font-semibold`}
            >
              {trend}
            </div>
          )}
        </div>

        {/* Text content */}
        <div className="space-y-1">
          <div
            className={`text-[11px] md:text-xs uppercase tracking-[0.2em] ${text} font-bold opacity-80`}
          >
            {title}
          </div>
          <div
            className={`text-2xl md:text-3xl font-bold ${text} leading-none`}
          >
            {value}
          </div>
          <div className={`text-xs md:text-sm ${text} opacity-90 font-medium`}>
            {subtitle}
          </div>
        </div>

        {/* Decorative circles */}
        <div className="pointer-events-none">
          <div className="absolute top-2 right-2 w-16 h-16 opacity-10">
            <div className="w-full h-full rounded-full bg-white/40" />
          </div>
          <div className="absolute -bottom-3 -right-4 w-14 h-14 opacity-10">
            <div className="w-full h-full rounded-full bg-white/30" />
          </div>
        </div>
      </div>
    </div>
  );
};

// -------- Dashboard --------
const CandidateDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    appliedJobs: 0,
    profileViews: 0,
    pendingApplications: 0,
    interviewsScheduled: 0,
    shortlistedApplications: 0,
    rejectedApplications: 0,
    acceptedApplications: 0,
    totalJobs: 0,
    profileCompletion: 0,
    recentActivity: [] as any[],
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const statsResponse = await getCandidateStats();
        const statsData = statsResponse;
        if (statsData) {
          setStats(statsData);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const successRate =
    stats.appliedJobs > 0
      ? Math.round(
          ((stats.interviewsScheduled + stats.acceptedApplications) /
            stats.appliedJobs) *
            100
        )
      : 0;

  if (loading) {
    return (
      <CandidateDashboardLayout>
        <div className="min-h-screen bg-[#010F2A] flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-300">Loading your dashboard...</p>
          </div>
        </div>
      </CandidateDashboardLayout>
    );
  }

  return (
    <CandidateDashboardLayout>
      {/* Main background same as design */}
      <div className="min-h-screen bg-[#010F2A] px-4 py-6 md:px-6 lg:px-8 xl:px-12 space-y-6">
        {/* Top heading */}
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-xl md:text-2xl font-semibold text-white">
            Dashboard
          </h1>
        </div>

        {/* Top gradient cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 w-full">
          <StatCard
            title="Applied Jobs"
            value={stats.appliedJobs}
            subtitle="Total applications"
            color="green"
            icon="💼"
            trend="+12% this month"
          />
          <StatCard
            title="Profile Views"
            value={stats.profileViews}
            subtitle="Last 30 days"
            color="purple"
            icon="👀"
            trend="+8% growth"
          />
          <StatCard
            title="Interviews"
            value={stats.interviewsScheduled}
            subtitle="Scheduled interviews"
            color="pink"
            icon="📅"
            trend="Active"
          />
          <StatCard
            title="Success Rate"
            value={`${successRate}%`}
            subtitle="Interviews + offers"
            color="yellow"
            icon="⭐"
            trend={successRate >= 50 ? "On track" : "Can improve"}
          />
        </section>

        {/* Charts row */}
        <section className="grid gap-6 lg:grid-cols-3 w-full">
          {/* Yearly budget style chart (Job stats) */}
          <div className="lg:col-span-2 w-full rounded-2xl bg-[#0A1A3B] border border-slate-800/60 p-4 md:p-6 shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                  Application Overview
                </h3>
                <div className="flex items-center gap-4 text-xs md:text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#A07BFF]" />
                    <span className="text-slate-300">Applied</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#3B82F6]" />
                    <span className="text-slate-300">Shortlisted</span>
                  </div>
                  <span className="text-slate-400">Monthly</span>
                </div>
              </div>
            </div>

            {/* Chart area */}
            <div className="relative h-64 w-full">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 bottom-4 flex flex-col justify-between text-[11px] text-slate-500 w-10">
                <span>100</span>
                <span>80</span>
                <span>60</span>
                <span>40</span>
                <span>20</span>
                <span>0</span>
              </div>

              <div className="ml-12 mr-4 h-full relative">
                {/* Grid lines */}
                <div className="absolute inset-0">
                  {[0, 20, 40, 60, 80, 100].map((line, i) => (
                    <div
                      key={i}
                      className="absolute w-full border-b border-slate-700/40"
                      style={{ bottom: `${line}%` }}
                    />
                  ))}
                </div>

                {/* Smooth lines similar to design */}
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 400 200"
                >
                  {/* Applied (purple) */}
                  <path
                    d="M0,150 Q80,120 140,135 T260,110 T400,95"
                    fill="none"
                    stroke="#A07BFF"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  {/* Shortlisted (blue) */}
                  <path
                    d="M0,170 Q80,130 140,120 T260,90 T400,70"
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* X-axis labels */}
              <div className="absolute bottom-0 left-12 right-4 flex justify-between text-[11px] md:text-xs text-slate-400 mt-4">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
              </div>
            </div>
          </div>

          {/* Summary Pie chart (Balance / Spend / Profit style) */}
          <div className="w-full rounded-2xl bg-[#0A1A3B] border border-slate-800/60 p-4 md:p-6 shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">Summary</h3>
            </div>

            <div className="flex flex-col items-center">
              {/* Pie */}
              <div className="relative w-32 h-32 mb-6">
                <svg
                  className="w-full h-full transform -rotate-90"
                  viewBox="0 0 100 100"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#1E293B"
                    strokeWidth="8"
                  />
                  {/* Accepted (40%) - green */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="8"
                    strokeDasharray="100 251"
                    strokeDashoffset="0"
                  />
                  {/* In Review (30%) - blue */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#3B82F6"
                    strokeWidth="8"
                    strokeDasharray="75 251"
                    strokeDashoffset="-100"
                  />
                  {/* Rejected (30%) - red */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="8"
                    strokeDasharray="75 251"
                    strokeDashoffset="-175"
                  />
                </svg>
              </div>

              {/* Legend */}
              <div className="space-y-3 w-full">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="text-slate-300 text-sm">Accepted</span>
                  </div>
                  <span className="text-slate-400 text-sm">
                    {stats.acceptedApplications}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-400" />
                    <span className="text-slate-300 text-sm">
                      In Review / Pending
                    </span>
                  </div>
                  <span className="text-slate-400 text-sm">
                    {stats.pendingApplications}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="text-slate-300 text-sm">Rejected</span>
                  </div>
                  <span className="text-slate-400 text-sm">
                    {stats.rejectedApplications}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Activities block (bottom like design) */}
        <section className="w-full rounded-2xl bg-[#0A1A3B] border border-slate-800/60 p-4 md:p-6 shadow-2xl shadow-black/40">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Recent Activities</h3>
          </div>

          {/* Dummy examples – yaha chaho to API data map kar sakte ho */}
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/40">
              <div className="w-10 h-10 bg-[#FF4D6D] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">
                    Applied for Frontend Developer
                  </span>
                  <span className="text-slate-400 text-sm">2h ago</span>
                </div>
                <span className="text-slate-400 text-sm">Status: Pending</span>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-700/40">
              <div className="w-10 h-10 bg-[#3B82F6] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">I</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium">
                    Interview scheduled with Nextcore
                  </span>
                  <span className="text-slate-400 text-sm">Yesterday</span>
                </div>
                <span className="text-slate-400 text-sm">
                  Status: Interview Scheduled
                </span>
              </div>
            </div>
          </div>

          {/* Bottom three small stat circles */}
          <div className="flex flex-wrap justify-center sm:justify-start gap-6 lg:gap-8 mt-8 w-full">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-[#FEBE4F] rounded-full flex items-center justify-center mb-2">
                <span className="text-[#1F2933] font-bold text-sm">
                  {stats.pendingApplications}
                </span>
              </div>
              <span className="text-white text-lg font-bold">
                {stats.pendingApplications}
              </span>
              <span className="text-slate-400 text-sm">Pending</span>
              <span className="text-slate-500 text-xs">Last 7 days</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-[#4DF589] rounded-full flex items-center justify-center mb-2">
                <span className="text-[#052016] font-bold text-sm">
                  {stats.acceptedApplications}
                </span>
              </div>
              <span className="text-white text-lg font-bold">
                {stats.acceptedApplications}
              </span>
              <span className="text-slate-400 text-sm">Accepted</span>
              <span className="text-slate-500 text-xs">Last 7 days</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-[#63C9FF] rounded-full flex items-center justify-center mb-2">
                <span className="text-[#011627] font-bold text-sm">
                  {stats.interviewsScheduled}
                </span>
              </div>
              <span className="text-white text-lg font-bold">
                {stats.interviewsScheduled}
              </span>
              <span className="text-slate-400 text-sm">Interviews</span>
              <span className="text-slate-500 text-xs">Upcoming</span>
            </div>
          </div>
        </section>
      </div>
    </CandidateDashboardLayout>
  );
};

export default CandidateDashboard;
