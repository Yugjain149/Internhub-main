import React, { type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../stores/authContext';
import { showLogoutToast } from '../../utils/toast';
import {
  Home,
  Briefcase,
  FileText,
  Users,
  MessageCircle,
  Settings,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  User,
} from 'lucide-react';
import ROUTES from '../../utils/routes';

interface EmployerDashboardLayoutProps {
  children: ReactNode;
}

const EmployerDashboardLayout: React.FC<EmployerDashboardLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = React.useState(false); // mobile
  const [collapsed, setCollapsed] = React.useState(false); // desktop collapsed (icons-only)

  const handleLogout = async () => {
    await logout();
    showLogoutToast();
    navigate('/login');
  };

  const navigation = [
    { name: 'Dashboard', href: ROUTES.EMPLOYER.DASHBOARD, icon: Home },
    { name: 'Post New Job', href: ROUTES.EMPLOYER.CREATE_JOB, icon: Briefcase },
    { name: 'My Jobs', href: ROUTES.EMPLOYER.JOBS, icon: FileText },
    { name: 'Applicants', href: ROUTES.EMPLOYER.APPLICANTS, icon: Users },
    { name: 'Analytics', href: ROUTES.EMPLOYER.ANALYTICS, icon: BarChart3 },
    { name: 'My Profile', href: ROUTES.EMPLOYER.PROFILE, icon: User },
    { name: 'Messages', href: ROUTES.EMPLOYER.CHAT, icon: MessageCircle },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-xl flex flex-col transition-all duration-300 ease-in-out
          w-72 lg:${collapsed ? 'w-20' : 'w-72'}
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex flex-col h-full">
          {/* Header / Logo */}
          <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600">
            {!collapsed ? (
              <>
                <Link to="/" className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-lg">
                    <Home className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-white">InternHub</h1>
                    <p className="text-xs text-blue-100">Employer Portal</p>
                  </div>
                </Link>

                <div className="flex items-center gap-2">
                  {/* Collapse toggle visible on lg and above */}
                  <button
                    onClick={() => setCollapsed(true)}
                    title="Collapse sidebar"
                    className="hidden lg:inline-flex items-center justify-center p-2 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors"
                  >
                    <span className="sr-only">Collapse sidebar</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {/* Mobile close */}
                  <button
                    onClick={() => setSidebarOpen(false)}
                    aria-label="Close sidebar"
                    title="Close sidebar"
                    className="lg:hidden text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                  >
                    <span className="sr-only">Close sidebar</span>
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <div className="w-full flex items-center justify-center">
                <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <Home className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            )}
          </div>

          {/* User */}
          <div className={`p-5 border-b border-gray-200 dark:border-gray-700 ${collapsed ? 'lg:hidden' : ''}`}>
            <div className="flex items-center gap-3 p-3 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-700 dark:to-gray-800 rounded-xl">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-lg">
                {user?.name?.charAt(0).toUpperCase() || 'E'}
              </div>
              {!collapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.name || 'Employer'}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{user?.email || 'employer@example.com'}</p>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav role="navigation" aria-label="Employer main navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {navigation.map((nav) => {
              const Icon = nav.icon as React.ComponentType<{ className?: string }>;
              const active = location.pathname === nav.href;
              return (
                <Link
                  key={nav.name}
                  to={nav.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`group relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200
                    ${active ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg' : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700/50'}`}
                >
                  <div className={`flex items-center justify-center w-9 h-9 rounded-lg transition-all ${active ? 'bg-white/20' : 'bg-gray-100 dark:bg-gray-700/50 group-hover:bg-gray-200 dark:group-hover:bg-gray-700'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`whitespace-nowrap transform transition-all duration-200 ${collapsed ? 'lg:opacity-0 lg:hidden' : 'opacity-100 translate-x-0'}`}>{nav.name}</span>

                  {/* Tooltip for collapsed state */}
                  {collapsed && (
                    <span className="absolute left-full ml-3 hidden lg:group-hover:inline-block bg-gray-900 text-white text-xs px-3 py-2 rounded-lg shadow-xl whitespace-nowrap z-50">
                      {nav.name}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Footer actions */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
            {!collapsed ? (
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl transition-all hover:shadow-lg hover:-translate-y-0.5 font-semibold"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            ) : (
              <div className="hidden lg:flex items-center justify-center">
                <button 
                  onClick={handleLogout} 
                  className="p-3 rounded-xl bg-red-500 text-white shadow-md hover:bg-red-600 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setSidebarOpen(true)}
                aria-label="Open sidebar"
                className="lg:hidden p-2.5 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-sm"
              >
                <Menu className="w-6 h-6" />
              </button>

              {/* Desktop Sidebar Toggle - Only show when collapsed */}
              {collapsed && (
                <button
                  onClick={() => setCollapsed(false)}
                  title="Expand sidebar"
                  aria-label="Expand sidebar"
                  className="hidden lg:flex items-center justify-center p-2.5 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all shadow-sm hover:shadow-md"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}

              {/* Enhanced Search Box */}
              <div className="hidden sm:block flex-1 max-w-3xl">
                <div className="relative group">
                  {/* Search Icon with Animation */}
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-600 transition-all duration-200">
                    <Search className="w-5 h-5" />
                  </div>
                  
                  {/* Beautiful Search Input */}
                  <input
                    type="text"
                    placeholder="🔍 Search candidates, jobs, applications..."
                    className="w-full pl-12 pr-4 py-3.5 
                      bg-white dark:bg-gray-900
                      border-2 border-gray-200 dark:border-gray-700 
                      rounded-2xl
                      focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 
                      text-gray-900 dark:text-white text-sm font-medium
                      transition-all duration-300
                      placeholder:text-gray-400 placeholder:font-normal
                      hover:border-blue-300 dark:hover:border-blue-600
                      hover:shadow-lg hover:shadow-blue-500/10
                      shadow-md"
                  />
                  
                  {/* Search Suggestion Hint */}
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-xs text-gray-400 hidden md:block">
                    <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded border border-gray-300 dark:border-gray-600 font-mono">Ctrl+K</kbd>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Notifications & User Profile */}
            <div className="flex items-center gap-3">
              {/* Notification Bell */}
              <button className="relative p-2.5 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all hover:scale-110 group">
                <Bell className="w-5 h-5 group-hover:text-blue-600 transition-colors" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-800 animate-pulse" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">3</span>
              </button>

              {/* User Profile Dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 border-2 border-transparent hover:border-blue-200 dark:hover:border-blue-800">
                  {/* User Avatar */}
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-lg">
                    {user?.name?.charAt(0).toUpperCase() || 'E'}
                  </div>
                  
                  {/* User Info - Hidden on small screens */}
                  <div className="hidden lg:block text-left">
                    <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight">{user?.name || 'Employer'}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Employer</p>
                  </div>
                  
                  {/* Dropdown Arrow */}
                  <ChevronRight className="w-4 h-4 text-gray-400 transform group-hover:rotate-90 transition-transform" />
                </button>

                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden">
                  {/* User Info in Dropdown */}
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-800 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-lg">
                        {user?.name?.charAt(0).toUpperCase() || 'E'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.name || 'Employer'}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{user?.email || 'employer@example.com'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="py-2">
                    <Link 
                      to="/employer/profile" 
                      className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors group/item"
                    >
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center group-hover/item:bg-blue-200 dark:group-hover/item:bg-blue-800/50 transition-colors">
                        <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">My Profile</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">View and edit profile</p>
                      </div>
                    </Link>

                    <Link 
                      to="/employer/settings" 
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group/item"
                    >
                      <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center group-hover/item:bg-gray-200 dark:group-hover/item:bg-gray-600 transition-colors">
                        <Settings className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">Settings</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Account preferences</p>
                      </div>
                    </Link>

                    <div className="h-px bg-gray-200 dark:bg-gray-700 my-2"></div>

                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors group/item"
                    >
                      <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center group-hover/item:bg-red-200 dark:group-hover/item:bg-red-800/50 transition-colors">
                        <LogOut className="w-4 h-4 text-red-600 dark:text-red-400" />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-red-600 dark:text-red-400">Logout</p>
                        <p className="text-xs text-red-500 dark:text-red-400/70">Sign out of account</p>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        <footer className="mt-auto py-6 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto text-center text-sm text-gray-600 dark:text-gray-400">
            <p>&copy; 2025 InternHub. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};
export default EmployerDashboardLayout;
