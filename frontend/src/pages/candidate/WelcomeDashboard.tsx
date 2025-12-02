import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CandidateDashboardLayout from './CandidateDashboardLayout';
import { useAuth } from '../../stores/authContext';
import {
  User,
  FileText,
  Briefcase,
  MessageSquare,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Clock,
  Star,
} from 'lucide-react';

const WelcomeDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const quickActions = [
    {
      title: 'Complete Your Profile',
      description: 'Add your skills, experience, and preferences to get better job matches',
      icon: User,
      href: '/candidate/profile',
      color: 'from-sky-500 to-blue-600',
      priority: 'high',
    },
    {
      title: 'Build Your Resume',
      description: 'Use our AI-powered resume builder to create a professional resume',
      icon: FileText,
      href: '/candidate/resume',
      color: 'from-emerald-500 to-green-600',
      priority: 'high',
    },
    {
      title: 'Browse Jobs',
      description: 'Explore thousands of internships and job opportunities',
      icon: Briefcase,
      href: '/jobs',
      color: 'from-purple-500 to-violet-600',
      priority: 'medium',
    },
    {
      title: 'Connect & Chat',
      description: 'Network with recruiters and other professionals',
      icon: MessageSquare,
      href: '/candidate/chat',
      color: 'from-rose-500 to-pink-600',
      priority: 'medium',
    },
  ];

  const welcomeSteps = [
    {
      step: 1,
      title: 'Complete your profile',
      description: 'Add your personal information, skills, and experience',
      completed: false,
    },
    {
      step: 2,
      title: 'Upload your resume',
      description: 'Upload an existing resume or create one using our builder',
      completed: false,
    },
    {
      step: 3,
      title: 'Set job preferences',
      description: 'Tell us what kind of opportunities you\'re looking for',
      completed: false,
    },
    {
      step: 4,
      title: 'Start applying',
      description: 'Browse and apply to jobs that match your profile',
      completed: false,
    },
  ];

  return (
    <CandidateDashboardLayout>
      <div className="space-y-8">
        {/* Welcome Hero Section */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700/50 p-8">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_50%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.2),rgba(255,255,255,0))]"></div>
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-sky-400 to-purple-600 rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-white via-sky-200 to-purple-200 bg-clip-text text-transparent">
                  Welcome to InternHub, {user?.name?.split(' ')[0] || 'Student'}!
                </h1>
                <p className="text-slate-400">
                  Let's get you started on your career journey
                </p>
              </div>
            </div>
            
            <p className="text-lg text-slate-300 mb-6 max-w-2xl">
              You're now part of a community that connects talented students like you with top companies. 
              Let's set up your profile and start finding amazing opportunities!
            </p>
            
            <div className="flex flex-wrap gap-3">
              <Link
                to="/candidate/profile"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-xl font-semibold hover:from-sky-600 hover:to-blue-700 transition-all"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                onClick={() => navigate('/jobs')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 border border-slate-600 text-slate-300 rounded-xl font-semibold hover:bg-slate-700 hover:text-white transition-all"
              >
                Browse Jobs
              </button>
            </div>
          </div>
        </div>

        {/* Getting Started Steps */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Steps Checklist */}
          <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-green-600 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-slate-200">Getting Started</h2>
            </div>
            
            <div className="space-y-4">
              {welcomeSteps.map((step) => (
                <div key={step.step} className="flex items-start gap-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                  <div className="flex-shrink-0 mt-1">
                    {step.completed ? (
                      <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 bg-slate-700 border-2 border-slate-600 rounded-full flex items-center justify-center">
                        <span className="text-xs font-semibold text-slate-400">{step.step}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-200 mb-1">{step.title}</h3>
                    <p className="text-sm text-slate-400">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-xl font-semibold text-slate-200">Platform Stats</h2>
            </div>
            
            <div className="grid gap-4">
              <div className="p-4 bg-gradient-to-r from-sky-500/10 to-blue-600/10 rounded-xl border border-sky-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-sky-400">10,000+</p>
                    <p className="text-sm text-slate-400">Active Job Listings</p>
                  </div>
                  <Briefcase className="w-8 h-8 text-sky-400/60" />
                </div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-emerald-500/10 to-green-600/10 rounded-xl border border-emerald-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-emerald-400">500+</p>
                    <p className="text-sm text-slate-400">Partner Companies</p>
                  </div>
                  <User className="w-8 h-8 text-emerald-400/60" />
                </div>
              </div>
              
              <div className="p-4 bg-gradient-to-r from-rose-500/10 to-pink-600/10 rounded-xl border border-rose-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-rose-400">95%</p>
                    <p className="text-sm text-slate-400">Success Rate</p>
                  </div>
                  <Star className="w-8 h-8 text-rose-400/60" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-white" />
            </div>
            <h2 className="text-xl font-semibold text-slate-200">Quick Actions</h2>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link
                  key={index}
                  to={action.href}
                  className="group p-6 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:bg-slate-800/70 hover:border-slate-600/70 transition-all duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center flex-shrink-0 transition-all`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-slate-200 group-hover:text-white transition-colors">
                          {action.title}
                        </h3>
                        {action.priority === 'high' && (
                          <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs rounded-full">
                            Priority
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                        {action.description}
                      </p>
                      <div className="flex items-center gap-1 mt-3 text-xs text-slate-500 group-hover:text-sky-400 transition-colors">
                        <span>Start now</span>
                        <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border border-slate-700/50 rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-slate-200 mb-4">💡 Pro Tips for Success</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <h3 className="font-semibold text-slate-200 mb-2">Complete Your Profile</h3>
              <p className="text-sm text-slate-400">
                A complete profile gets 3x more views from recruiters. Add all your skills and experience!
              </p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <h3 className="font-semibold text-slate-200 mb-2">Apply Early & Often</h3>
              <p className="text-sm text-slate-400">
                Apply to jobs within 24 hours of posting for the best chance of getting noticed.
              </p>
            </div>
            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <h3 className="font-semibold text-slate-200 mb-2">Network & Connect</h3>
              <p className="text-sm text-slate-400">
                Use our chat feature to connect with recruiters and other professionals in your field.
              </p>
            </div>
          </div>
        </div>
      </div>
    </CandidateDashboardLayout>
  );
};

export default WelcomeDashboard;