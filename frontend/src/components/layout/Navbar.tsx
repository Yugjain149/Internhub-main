import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu } from '@headlessui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Menu as MenuIcon, X, LogOut, Briefcase, Building2, ChevronDown, Sparkles, Home, Mail, Info } from 'lucide-react';
import { useAuth } from '../../stores/authContext';
import ROUTES from '../../utils/routes';
import { showLogoutToast } from '../../utils/toast';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logout();
    showLogoutToast();
    navigate(ROUTES.LOGIN);
  };

  // Get role-specific routes
  const getRoleRoutes = () => {
    if (!user) return [];
    
    switch (user.role) {
      case 'candidate':
        return [
          { name: 'Dashboard', href: ROUTES.CANDIDATE.DASHBOARD },
          { name: 'My Profile', href: ROUTES.CANDIDATE.PROFILE },
          { name: 'My Resume', href: ROUTES.CANDIDATE.RESUME },
          { name: 'Applied Jobs', href: ROUTES.CANDIDATE.APPLICATIONS },
        ];
      case 'employer':
        return [
          { name: 'Dashboard', href: ROUTES.EMPLOYER.DASHBOARD },
          { name: 'Post Job', href: ROUTES.EMPLOYER.CREATE_JOB },
          { name: 'My Jobs', href: ROUTES.EMPLOYER.JOBS },
          { name: 'Applicants', href: ROUTES.EMPLOYER.APPLICANTS },
        ];
      case 'admin':
        return [
          { name: 'Dashboard', href: ROUTES.ADMIN.DASHBOARD },
          { name: 'Users', href: ROUTES.ADMIN.USERS },
          { name: 'Jobs', href: ROUTES.ADMIN.JOBS },
        ];
      default:
        return [];
    }
  };

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Jobs', href: '/jobs', icon: Briefcase },
    { name: 'About', href: '/about', icon: Info },
    { name: 'Contact', href: '/contact', icon: Mail },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'shadow-2xl border-b border-white/20 dark:border-gray-700/50'
          : 'shadow-lg'
      }`}
      style={{
        background: scrolled 
          ? 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)'
          : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}
    >
      {/* Animated gradient overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20"
        animate={{
          backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          backgroundSize: '200% 200%',
        }}
      />
      
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo with animated gradient */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center"
          >
            <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl sm:rounded-2xl blur-md sm:blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
                  <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  <motion.div
                    className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400" />
                  </motion.div>
                </div>
              </motion.div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-2xl font-bold text-white drop-shadow-lg">
                  InternHub
                </span>
                <span className="text-[10px] sm:text-xs text-white/80 font-medium hidden sm:block">AI-Powered Careers</span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link to={link.href}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative px-4 py-2 rounded-xl transition-all ${
                      isActive(link.href)
                        ? 'text-white'
                        : 'text-white/90 hover:text-white'
                    }`}
                  >
                    {isActive(link.href) && (
                      <motion.div
                        layoutId="navbar-active"
                        className="absolute inset-0 bg-white/25 backdrop-blur-sm rounded-xl shadow-lg border border-white/30"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative flex items-center gap-2 font-medium">
                      <link.icon className="w-4 h-4" />
                      {link.name}
                    </span>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
            
            {user && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Link to="/chat">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 rounded-xl text-white/90 hover:text-white transition-colors font-medium"
                    >
                      Messages
                    </motion.div>
                  </Link>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Link to={user.role === 'candidate' ? ROUTES.CANDIDATE.DASHBOARD : user.role === 'employer' ? ROUTES.EMPLOYER.DASHBOARD : ROUTES.ADMIN.DASHBOARD}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-white/90 hover:text-white transition-colors font-medium"
                    >
                      <Building2 className="w-4 h-4" />
                      Dashboard
                    </motion.div>
                  </Link>
                </motion.div>
              </>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {user ? (
              <>
                {/* Notifications with animation */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="relative p-2.5 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors border border-white/30"
                >
                  <Bell className="h-5 w-5" />
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-1 right-1 block h-2.5 w-2.5 rounded-full bg-gradient-to-r from-red-500 to-pink-500 shadow-lg"
                  />
                </motion.button>

                {/* Profile Dropdown */}
                <Menu as="div" className="relative">
                  {({ open }) => (
                    <>
                      <Menu.Button as="div">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 transition-all"
                        >
                          <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center text-white font-semibold text-sm border border-white/50">
                            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                          </div>
                          <span className="font-medium text-white">{user?.name || 'User'}</span>
                          <motion.div
                            animate={{ rotate: open ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ChevronDown className="h-4 w-4 text-white/70" />
                          </motion.div>
                        </motion.button>
                      </Menu.Button>
                      <AnimatePresence>
                        {open && (
                          <Menu.Items
                            as={motion.div}
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            static
                            className="absolute right-0 mt-3 w-56 origin-top-right bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
                          >
                            <div className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-700 border-b border-gray-200 dark:border-gray-600">
                              <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name || 'User'}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email || ''}</p>
                            </div>
                            <div className="py-2">
                              {getRoleRoutes().map((route) => (
                                <Menu.Item key={route.href}>
                                  {({ active }: { active: boolean }) => (
                                    <Link
                                      to={route.href}
                                      className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                                        active
                                          ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-700 text-purple-600 dark:text-purple-400'
                                          : 'text-gray-700 dark:text-gray-300'
                                      }`}
                                    >
                                      {route.name}
                                    </Link>
                                  )}
                                </Menu.Item>
                              ))}
                            </div>
                            <div className="border-t border-gray-200 dark:border-gray-700">
                              <Menu.Item>
                                {({ active }: { active: boolean }) => (
                                  <button
                                    onClick={handleLogout}
                                    className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${
                                      active
                                        ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                                        : 'text-gray-700 dark:text-gray-300'
                                    }`}
                                  >
                                    <LogOut className="h-4 w-4 inline mr-2" />
                                    Sign Out
                                  </button>
                                )}
                              </Menu.Item>
                            </div>
                          </Menu.Items>
                        )}
                      </AnimatePresence>
                    </>
                  )}
                </Menu>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-3"
              >
                <Link to={ROUTES.LOGIN}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-5 py-2.5 rounded-xl border-2 border-white/40 text-white font-medium hover:bg-white/20 backdrop-blur-sm hover:border-white/60 transition-all"
                  >
                    Sign In
                  </motion.button>
                </Link>
                <Link to={ROUTES.SIGNUP}>
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(255, 255, 255, 0.3)' }}
                    whileTap={{ scale: 0.95 }}
                    className="relative px-5 py-2.5 rounded-xl text-purple-700 font-medium overflow-hidden bg-white hover:bg-white/90 transition-all shadow-lg"
                  >
                    <span className="relative flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Sign Up
                    </span>
                  </motion.button>
                </Link>
              </motion.div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <motion.div
            className="lg:hidden"
            whileTap={{ scale: 0.9 }}
          >
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl bg-white/20 backdrop-blur-sm text-white border border-white/30"
            >
              <AnimatePresence mode="wait">
                {isMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-6 w-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MenuIcon className="h-6 w-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden backdrop-blur-xl border-t border-white/20"
            style={{
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.98) 0%, rgba(118, 75, 162, 0.98) 100%)'
            }}
          >
            <div className="px-3 sm:px-4 py-3 sm:py-4 space-y-1.5 sm:space-y-2">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    to={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-medium transition-all ${
                      isActive(link.href)
                        ? 'bg-white/30 backdrop-blur-sm text-white shadow-lg border border-white/40'
                        : 'text-white/90 hover:bg-white/20 hover:text-white active:bg-white/25'
                    }`}
                  >
                    <link.icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                    <span>{link.name}</span>
                  </Link>
                </motion.div>
              ))}
              
              {user && (
                <>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      to="/chat"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-medium text-white/90 hover:bg-white/20 hover:text-white active:bg-white/25 transition-all"
                    >
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                      <span>Messages</span>
                    </Link>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      to={user.role === 'candidate' ? ROUTES.CANDIDATE.DASHBOARD : user.role === 'employer' ? ROUTES.EMPLOYER.DASHBOARD : ROUTES.ADMIN.DASHBOARD}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-medium text-white/90 hover:bg-white/20 hover:text-white active:bg-white/25 transition-all"
                    >
                      <Building2 className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                      <span>Dashboard</span>
                    </Link>
                  </motion.div>
                </>
              )}
            </div>

            {user ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="px-3 sm:px-4 py-3 sm:py-4 border-t border-white/20"
              >
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 bg-white/20 backdrop-blur-sm rounded-xl mb-3 border border-white/30"
                >
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-white/40 to-white/20 backdrop-blur-sm flex items-center justify-center text-white font-bold text-sm sm:text-base border border-white/50 shadow-lg">
                    {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-white truncate">{user?.name || 'User'}</p>
                    <p className="text-[10px] sm:text-xs text-white/70 truncate">{user?.email || ''}</p>
                  </div>
                  {user?.role && (
                    <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-white/30 backdrop-blur-sm rounded-full text-[10px] sm:text-xs font-medium text-white border border-white/40">
                      {user.role === 'employer' ? '🏢 Employer' : user.role === 'candidate' ? '👤 Candidate' : '⚡ Admin'}
                    </span>
                  )}
                </motion.div>
                <div className="space-y-2 mb-3">
                  {getRoleRoutes().map((route, idx) => (
                    <motion.div
                      key={route.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.35 + (idx * 0.05) }}
                    >
                      <Link
                        to={route.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-all ${
                          isActive(route.href)
                            ? 'bg-white/30 backdrop-blur-sm text-white shadow-md border border-white/40'
                            : 'text-white/90 hover:bg-white/20 hover:text-white'
                        }`}
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-white/60" />
                        {route.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>
                <motion.button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 px-3 sm:px-4 py-2.5 sm:py-3 bg-white/90 text-red-600 rounded-xl text-sm sm:text-base font-medium hover:bg-white active:bg-white/80 transition-colors shadow-lg"
                >
                  <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
                  Sign Out
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="px-3 sm:px-4 py-3 sm:py-4 border-t border-white/20 space-y-2"
              >
                <Link to={ROUTES.LOGIN} onClick={() => setIsMenuOpen(false)}>
                  <motion.button 
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border-2 border-white/40 text-white text-sm sm:text-base font-medium hover:bg-white/20 active:bg-white/25 backdrop-blur-sm transition-all"
                  >
                    Sign In
                  </motion.button>
                </Link>
                <Link to={ROUTES.SIGNUP} onClick={() => setIsMenuOpen(false)}>
                  <motion.button 
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white text-purple-700 text-sm sm:text-base font-medium shadow-lg hover:bg-white/90 active:bg-white/80 transition-all"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Sign Up
                    </span>
                  </motion.button>
                </Link>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
export default Navbar;