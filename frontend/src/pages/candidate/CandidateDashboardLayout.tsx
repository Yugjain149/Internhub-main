import React, { type ReactNode, useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../stores/authContext';
import { getCandidateProfile } from '../../services/candidate';
import { showLogoutToast } from '../../utils/toast';
import {
  LayoutDashboard,
  Briefcase,
  User,
  FileText,
  MessageSquare,
  LogOut,
  Menu,
  X,
  TrendingUp,
  BarChart3,
  ChevronDown,
} from 'lucide-react';

interface CandidateDashboardLayoutProps {
  children: ReactNode;
}

const CandidateDashboardLayout: React.FC<CandidateDashboardLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = React.useState(false);
  const [profileImageUrl, setProfileImageUrl] = useState<string>('');
  const [profileData, setProfileData] = useState<{
    name?: string;
    email?: string;
    profileImage?: string;
  } | null>(null);

  // Fetch profile data with image
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const userData = await getCandidateProfile();
        if (userData) {
          setProfileData(userData);
          
          // Set profile image if exists
          if (userData.profileImage) {
            const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';
            const baseUrl = API_BASE.replace('/api', '');
            setProfileImageUrl(`${baseUrl}${userData.profileImage}`);
          }
        }
      } catch (error) {
        console.error('Error fetching profile data:', error);
      }
    };

    if (user?.role === 'candidate') {
      fetchProfileData();
    }
  }, [user]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (profileDropdownOpen) {
        setProfileDropdownOpen(false);
      }
    };

    if (profileDropdownOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [profileDropdownOpen]);

  const handleLogout = async () => {
    await logout();
    showLogoutToast();
    navigate('/login');
  };

  const navigation = [
    {
      name: 'Dashboard',
      href: '/candidate/dashboard',
      icon: LayoutDashboard,
      current: location.pathname === '/candidate/dashboard',
    },
  
    {
      name: 'Applied Jobs',
      href: '/candidate/applied',
      icon: Briefcase,
      current: location.pathname === '/candidate/applied',
    },
    {
      name: 'Analytics',
      href: '/candidate/analytics',
      icon: BarChart3,
      current: location.pathname === '/candidate/analytics',
    },
    {
      name: 'My Profile',
      href: '/candidate/profile',
      icon: User,
      current: location.pathname === '/candidate/profile',
    },
    {
      name: 'Resume Builder',
      href: '/candidate/resume',
      icon: FileText,
      current: location.pathname === '/candidate/resume',
    },
    {
      name: 'Messages',
      href: '/candidate/chat',
      icon: MessageSquare,
      current: location.pathname === '/candidate/chat',
      badge: 2,
    },
  ];

  return (
    <div className="min-h-screen bg-[#010F2A] text-white">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full bg-[#06142E] border-r border-[#0E1F44] transform transition-all duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${
          sidebarCollapsed ? 'w-16 sm:w-20 lg:w-20' : 'w-64 sm:w-72 lg:w-72'
        } shadow-xl lg:shadow-none`}
      >
        <div className="flex flex-col h-full">
          {/* Profile Section */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#0E1F44]">
            {!sidebarCollapsed ? (
              <div className="flex items-center gap-2 sm:gap-3 w-full">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#0CF2B1] rounded-full flex items-center justify-center text-black text-sm sm:text-lg font-bold overflow-hidden shrink-0">
                  {profileImageUrl ? (
                    <img 
                      src={profileImageUrl} 
                      alt={profileData?.name || user?.name || 'User'} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{(profileData?.name || user?.name || 'U').charAt(0).toUpperCase()}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#FFFFFF] truncate">
                    {profileData?.name || user?.name || 'User'}
                  </p>
                  <p className="text-xs text-[#A8B3CF] truncate">
                    {profileData?.email || user?.email || 'user@example.com'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="w-full flex justify-center">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#0CF2B1] rounded-full flex items-center justify-center text-black text-xs sm:text-sm font-bold overflow-hidden">
                  {profileImageUrl ? (
                    <img 
                      src={profileImageUrl} 
                      alt={profileData?.name || user?.name || 'User'} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{(profileData?.name || user?.name || 'U').charAt(0).toUpperCase()}</span>
                  )}
                </div>
              </div>
            )}
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-[#6E7B9D] hover:bg-[#0E1F44] hover:text-white p-2 rounded-lg transition-colors ml-2 touch-manipulation"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-2 sm:px-3 py-4 sm:py-6 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  title={item.name}
                  onClick={() => {
                    // Close mobile sidebar when navigation link is clicked
                    if (window.innerWidth < 1024) {
                      setSidebarOpen(false);
                    }
                  }}
                  className={`flex items-center ${sidebarCollapsed ? 'justify-center px-2 sm:px-3' : 'justify-between px-3 sm:px-4'} py-3 rounded-xl text-sm font-medium transition-all duration-200 group relative touch-manipulation min-h-[44px] ${
                    item.current
                      ? 'bg-[#0A1A3B] text-[#0CF2B1] border-r-2 border-[#29FFB3] shadow-lg'
                      : 'text-[#A8B3CF] hover:bg-[#0A1A3B] hover:text-[#FFFFFF] active:bg-[#0E1F44]'
                  }`}
                >
                  <div className={`flex items-center ${sidebarCollapsed ? '' : 'gap-2 sm:gap-3'}`}>
                    <Icon className={`${sidebarCollapsed ? 'w-5 h-5 sm:w-6 sm:h-6' : 'w-5 h-5'} shrink-0`} />
                    {!sidebarCollapsed && <span className="truncate">{item.name}</span>}
                  </div>
                  {!sidebarCollapsed && item.badge && (
                    <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full shrink-0 min-w-[20px] text-center">
                      {item.badge}
                    </span>
                  )}
                  {sidebarCollapsed && item.badge && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                  {sidebarCollapsed && (
                    <div className="absolute left-full ml-2 px-3 py-2 bg-slate-800 text-slate-200 text-sm font-medium rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 border border-slate-700 shadow-xl hidden lg:block">
                      {item.name}
                      {item.badge && (
                        <span className="ml-2 px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Quick Stats */}
          {!sidebarCollapsed && (
            <div className="px-3 sm:px-4 pb-4 border-t border-slate-800/80">
              <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
                <div className="p-2 sm:p-3 bg-slate-900/80 rounded-lg sm:rounded-xl border border-slate-700/60">
                  <div className="flex items-center gap-1 sm:gap-2">
                    <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-sky-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400 font-medium truncate">Views</p>
                      <p className="text-sm sm:text-lg font-bold text-sky-400">145</p>
                    </div>
                  </div>
                </div>
                <div className="p-2 sm:p-3 bg-slate-900/80 rounded-lg sm:rounded-xl border border-slate-700/60">
                  <div className="flex items-center gap-1 sm:gap-2">
                    <Briefcase className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400 font-medium truncate">Applied</p>
                      <p className="text-sm sm:text-lg font-bold text-emerald-400">12</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Logout Button */}
          <div className="p-3 sm:p-4 border-t border-slate-800/80">
            <button
              onClick={handleLogout}
              title="Logout"
              className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center' : 'justify-center gap-2'} px-3 sm:px-4 py-3 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-lg sm:rounded-xl transition-all duration-200 font-medium touch-manipulation min-h-[44px]`}
            >
              <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
              {!sidebarCollapsed && <span>Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-72'} min-h-screen`}>
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-[#010F2A]/95 backdrop-blur-sm border-b border-[#0E1F44]">
          <div className="w-full px-3 sm:px-4 lg:px-8 py-3 sm:py-4">
            <div className="flex items-center justify-between gap-2 sm:gap-4">
              {/* Left Side - Logo and Mobile Menu */}
              <div className="flex items-center gap-2 sm:gap-4">
                {/* Sidebar Toggle Button */}
                <button
                  onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                  className="hidden lg:flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 bg-[#0A1A3B] hover:bg-[#0E1F44] border border-[#29FFB3]/20 hover:border-[#29FFB3]/40 rounded-lg sm:rounded-xl transition-all duration-200 group touch-manipulation"
                  title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                  aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                >
                  <div className={`transform transition-transform duration-200 ${sidebarCollapsed ? 'rotate-180' : ''}`}>
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 text-[#0CF2B1] group-hover:text-[#29FFB3]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
                      />
                    </svg>
                  </div>
                </button>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-2 sm:p-2.5 rounded-lg sm:rounded-xl text-[#A8B3CF] hover:bg-[#0A1A3B] hover:text-white active:bg-[#0E1F44] transition-all touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Open menu"
                >
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 sm:gap-3 touch-manipulation">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#0CF2B1] to-[#29FFB3] rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">
                    <Briefcase className="w-4 h-4 sm:w-6 sm:h-6 text-black" />
                  </div>
                  <div className="hidden sm:block">
                    <span className="text-lg sm:text-xl font-bold text-[#FFFFFF]">InternHub</span>
                    <p className="text-xs text-[#A8B3CF]">AI-Powered Careers</p>
                  </div>
                </Link>
              </div>

              {/* Right Side - User Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setProfileDropdownOpen(!profileDropdownOpen);
                  }}
                  className="flex items-center gap-2 sm:gap-3 px-2 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl bg-slate-800/60 border border-slate-700/80 hover:bg-slate-700/60 active:bg-slate-600/60 transition-all group touch-manipulation min-h-[44px]"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-sky-500 rounded-full flex items-center justify-center text-white text-sm font-bold overflow-hidden shrink-0">
                    {profileImageUrl ? (
                      <img 
                        src={profileImageUrl} 
                        alt={profileData?.name || user?.name || 'User'} 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{(profileData?.name || user?.name || 'U').charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                  <span className="hidden sm:block font-medium text-slate-200 truncate max-w-24 lg:max-w-none">
                    {profileData?.name || user?.name || 'User'}
                  </span>
                  <ChevronDown className={`w-3 h-3 sm:w-4 sm:h-4 text-slate-400 transition-transform shrink-0 ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Profile Dropdown */}
                {profileDropdownOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-52 sm:w-56 bg-slate-800 border border-slate-700 rounded-lg sm:rounded-xl z-50 shadow-xl"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="p-3 sm:p-4 border-b border-slate-700">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-sky-500 rounded-full flex items-center justify-center text-white text-sm font-bold overflow-hidden shrink-0">
                          {profileImageUrl ? (
                            <img 
                              src={profileImageUrl} 
                              alt={profileData?.name || user?.name || 'User'} 
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <span>{(profileData?.name || user?.name || 'U').charAt(0).toUpperCase()}</span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-200 truncate">
                            {profileData?.name || user?.name || 'User'}
                          </p>
                          <p className="text-xs text-slate-400 truncate">
                            {profileData?.email || user?.email || 'user@example.com'}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="py-2">
                      <Link
                        to="/candidate/dashboard"
                        onClick={() => setProfileDropdownOpen(false)}
                        className="flex items-center gap-3 px-3 sm:px-4 py-3 text-sm font-medium text-slate-300 hover:bg-slate-700/60 hover:text-slate-200 active:bg-slate-600/60 transition-colors touch-manipulation min-h-[44px]"
                      >
                        <LayoutDashboard className="w-4 h-4 shrink-0" />
                        <span>Dashboard</span>
                      </Link>
                      
                      <button
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          handleLogout();
                        }}
                        className="w-full flex items-center gap-3 px-3 sm:px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-900/20 hover:text-red-300 active:bg-red-900/30 transition-colors touch-manipulation min-h-[44px]"
                      >
                        <LogOut className="w-4 h-4 shrink-0" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="bg-[#010F2A] min-h-screen">
          <div className="w-full">{children}</div>
        </main>

        {/* Footer */}
        <footer className="mt-auto py-4 sm:py-6 px-3 sm:px-4 lg:px-8 border-t border-[#0E1F44] bg-[#010F2A]">
          <div className="w-full text-center text-xs sm:text-sm text-[#6E7B9D]">
            <p className="">&copy; 2025 InternHub. All rights reserved.</p>
            <p className="hidden sm:inline"> | Made with ❤️ for students and professionals</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default CandidateDashboardLayout;
