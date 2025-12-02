import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
	Menu,
	X,
	Users,
	Briefcase,
	Settings,
	Bell,
	Search,
	LogOut,
	LayoutDashboard,
	BarChart3,
	Shield,
	ChevronDown,
	Moon,
	Sun,
	User,
	FileText,
	MessageSquare,
} from 'lucide-react';

type Props = {
	children: React.ReactNode;
};

const AdminLayout: React.FC<Props> = ({ children }) => {
	const [sidebarOpen, setSidebarOpen] = useState(true);
	const [showUserMenu, setShowUserMenu] = useState(false);
	const [darkMode, setDarkMode] = useState(false);
	const location = useLocation();
	const navigate = useNavigate();

	const menuItems = [
		{
			title: 'Dashboard',
			icon: LayoutDashboard,
			path: '/admin',
			gradient: 'from-purple-500 to-pink-500',
		},
		{
			title: 'Users',
			icon: Users,
			path: '/admin/users',
			gradient: 'from-blue-500 to-cyan-500',
		},
		{
			title: 'Jobs',
			icon: Briefcase,
			path: '/admin/jobs',
			gradient: 'from-green-500 to-emerald-500',
		},
		{
			title: 'Analytics',
			icon: BarChart3,
			path: '/admin/analytics',
			gradient: 'from-yellow-500 to-orange-500',
		},
		{
			title: 'Reports',
			icon: FileText,
			path: '/admin/reports',
			gradient: 'from-red-500 to-pink-500',
		},
		{
			title: 'Messages',
			icon: MessageSquare,
			path: '/admin/messages',
			gradient: 'from-indigo-500 to-purple-500',
		},
		{
			title: 'Settings',
			icon: Settings,
			path: '/admin/settings',
			gradient: 'from-gray-500 to-slate-500',
		},
	];

	const isActive = (path: string) => {
		if (path === '/admin') {
			return location.pathname === path;
		}
		return location.pathname.startsWith(path);
	};

	const handleLogout = () => {
		// Add logout logic here
		navigate('/login');
	};

	return (
		<div className="flex min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
			{/* Animated Sidebar */}
			<aside
				className={`${
					sidebarOpen ? 'w-72' : 'w-20'
				} bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white transition-all duration-300 flex flex-col fixed h-screen z-50 shadow-2xl border-r border-gray-700/50`}
			>
				{/* Logo & Toggle */}
				<div className="h-20 flex items-center justify-between px-6 border-b border-gray-700/50 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
					<div className={`flex items-center gap-3 ${sidebarOpen ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}>
						<div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
							<Shield className="w-6 h-6 text-white" />
						</div>
						<div>
							<h2 className="font-bold text-lg">InternHub</h2>
							<p className="text-xs text-gray-400">Admin Panel</p>
						</div>
					</div>
					<button
						className="p-2 rounded-xl hover:bg-white/10 transition-all duration-200 hover:scale-110"
						onClick={() => setSidebarOpen(!sidebarOpen)}
					>
						{sidebarOpen ? <X size={20} /> : <Menu size={20} />}
					</button>
				</div>

				{/* Navigation Menu */}
				<nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
					{menuItems.map((item) => {
						const Icon = item.icon;
						const active = isActive(item.path);
						return (
							<Link
								key={item.path}
								to={item.path}
								className={`group relative flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 ${
									active
										? 'bg-gradient-to-r ' + item.gradient + ' shadow-lg scale-105'
										: 'hover:bg-white/5 hover:scale-105'
								}`}
							>
								{/* Active indicator */}
								{active && (
									<div className="absolute left-0 w-1.5 h-8 bg-white rounded-r-full shadow-lg"></div>
								)}
								
								<div className={`p-2 rounded-lg ${active ? 'bg-white/20' : 'bg-white/5 group-hover:bg-white/10'} transition-all duration-200`}>
									<Icon className={`w-5 h-5 ${active ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
								</div>
								
								<span
									className={`${
										sidebarOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
									} transition-all duration-200 font-medium ${
										active ? 'text-white' : 'text-gray-400 group-hover:text-white'
									}`}
								>
									{item.title}
								</span>

								{/* Hover effect */}
								{!active && (
									<div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 rounded-xl transition-all duration-200"></div>
								)}
							</Link>
						);
					})}
				</nav>

				{/* User Profile at Bottom */}
				<div className="p-4 border-t border-gray-700/50 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
					<div className={`flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-200 cursor-pointer ${sidebarOpen ? '' : 'justify-center'}`}>
						<div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg">
							<User className="w-5 h-5 text-white" />
						</div>
						{sidebarOpen && (
							<div className="flex-1 min-w-0">
								<p className="font-semibold text-sm text-white truncate">Admin User</p>
								<p className="text-xs text-gray-400 truncate">admin@internhub.com</p>
							</div>
						)}
						{sidebarOpen && <ChevronDown className="w-4 h-4 text-gray-400" />}
					</div>
				</div>
			</aside>

			{/* Main Content Area */}
			<div className={`flex-1 ${sidebarOpen ? 'ml-72' : 'ml-20'} transition-all duration-300`}>
				{/* Top Header Bar */}
				<header className="sticky top-0 z-40 h-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 shadow-sm">
					<div className="h-full px-8 flex items-center justify-between">
						{/* Search Bar */}
						<div className="flex-1 max-w-2xl">
							<div className="relative group">
								<Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
								<input
									type="text"
									placeholder="Search users, jobs, or anything..."
									className="w-full pl-12 pr-4 py-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent rounded-xl focus:outline-none focus:border-purple-500 focus:bg-white dark:focus:bg-gray-800 transition-all duration-200 text-gray-900 dark:text-white placeholder-gray-500"
								/>
							</div>
						</div>

						{/* Right Side Actions */}
						<div className="flex items-center gap-4 ml-6">
							{/* Dark Mode Toggle */}
							<button
								onClick={() => setDarkMode(!darkMode)}
								className="p-3 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 hover:scale-110"
							>
								{darkMode ? (
									<Sun className="w-5 h-5 text-yellow-500" />
								) : (
									<Moon className="w-5 h-5 text-gray-700" />
								)}
							</button>

							{/* Notifications */}
							<button className="relative p-3 rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 hover:scale-110">
								<Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
								<span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center text-xs text-white font-bold shadow-lg animate-pulse">
									5
								</span>
							</button>

							{/* User Menu */}
							<div className="relative">
								<button
									onClick={() => setShowUserMenu(!showUserMenu)}
									className="flex items-center gap-3 p-2 pr-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-200 hover:scale-105 shadow-lg"
								>
									<div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
										<User className="w-5 h-5 text-purple-600" />
									</div>
									<span className="text-white font-medium hidden lg:block">Admin</span>
									<ChevronDown className="w-4 h-4 text-white hidden lg:block" />
								</button>

								{/* Dropdown Menu */}
								{showUserMenu && (
									<div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
										<Link
											to="/admin/profile"
											className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
										>
											<User className="w-4 h-4 text-gray-600 dark:text-gray-400" />
											<span className="text-gray-700 dark:text-gray-300">My Profile</span>
										</Link>
										<Link
											to="/admin/settings"
											className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
										>
											<Settings className="w-4 h-4 text-gray-600 dark:text-gray-400" />
											<span className="text-gray-700 dark:text-gray-300">Settings</span>
										</Link>
										<div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>
										<button
											onClick={handleLogout}
											className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-red-600"
										>
											<LogOut className="w-4 h-4" />
											<span>Logout</span>
										</button>
									</div>
								)}
							</div>
						</div>
					</div>
				</header>

				{/* Page Content */}
				<main className="p-8">
					<div className="max-w-[1600px] mx-auto">
						{children}
					</div>
				</main>

				{/* Footer */}
				<footer className="mt-auto py-6 px-8 border-t border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
					<div className="max-w-[1600px] mx-auto flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
						<p>© 2024 InternHub Admin Panel. All rights reserved.</p>
						<div className="flex items-center gap-6">
							<a href="#" className="hover:text-purple-600 transition-colors">Privacy</a>
							<a href="#" className="hover:text-purple-600 transition-colors">Terms</a>
							<a href="#" className="hover:text-purple-600 transition-colors">Support</a>
						</div>
					</div>
				</footer>
			</div>
		</div>
	);
};

export default AdminLayout;
