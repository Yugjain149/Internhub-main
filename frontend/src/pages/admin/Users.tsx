import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import {
  Users as UsersIcon,
  Search,
  Filter,
  UserCheck,
  Mail,
  Calendar,
  Briefcase,
  Building2,
  Eye,
  Edit,
  Download,
  Upload,
  UserPlus,
  MoreVertical,
  Shield,
  Ban,
  CheckCircle,
  XCircle,
  TrendingUp,
  ArrowUp,
} from 'lucide-react';
import Adminlayout from './Adminlayout';

type UserRole = 'candidate' | 'employer' | 'admin';
type UserStatus = 'active' | 'inactive' | 'suspended';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  joinedDate: string;
  phone?: string;
  company?: string;
  applications?: number;
  jobs?: number;
}

const UsersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<UserStatus | 'all'>('all');

  const users: User[] = [
    {
      id: '1',
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      role: 'candidate',
      status: 'active',
      joinedDate: '2024-01-15',
      phone: '+91 98765 43210',
      applications: 12,
    },
    {
      id: '2',
      name: 'Tech Solutions Inc.',
      email: 'hr@techsolutions.com',
      role: 'employer',
      status: 'active',
      joinedDate: '2024-01-10',
      company: 'Tech Solutions Inc.',
      jobs: 8,
    },
    {
      id: '3',
      name: 'Rahul Kumar',
      email: 'rahul.k@example.com',
      role: 'candidate',
      status: 'active',
      joinedDate: '2024-01-20',
      phone: '+91 87654 32109',
      applications: 5,
    },
    {
      id: '4',
      name: 'StartupXYZ',
      email: 'contact@startupxyz.com',
      role: 'employer',
      status: 'suspended',
      joinedDate: '2023-12-28',
      company: 'StartupXYZ',
      jobs: 3,
    },
    {
      id: '5',
      name: 'Admin User',
      email: 'admin@internhub.com',
      role: 'admin',
      status: 'active',
      joinedDate: '2023-01-01',
    },
  ];

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleBadgeVariant = (role: UserRole) => {
    switch (role) {
      case 'admin':
        return 'danger';
      case 'employer':
        return 'primary';
      case 'candidate':
        return 'info';
      default:
        return 'gray';
    }
  };

  const getStatusBadgeVariant = (status: UserStatus) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'suspended':
        return 'danger';
      case 'inactive':
        return 'warning';
      default:
        return 'gray';
    }
  };

  const stats = {
    total: users.length,
    candidates: users.filter((u) => u.role === 'candidate').length,
    employers: users.filter((u) => u.role === 'employer').length,
    active: users.filter((u) => u.status === 'active').length,
  };

  return (
    <Adminlayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white flex items-center gap-3 mb-2">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
                <UsersIcon className="w-8 h-8 text-white" />
              </div>
              User Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg ml-1">
              Manage all users, roles, and permissions across the platform
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" icon={<Download className="w-4 h-4" />} className="hover:scale-105 transition-transform">
              Export
            </Button>
            <Button variant="outline" icon={<Upload className="w-4 h-4" />} className="hover:scale-105 transition-transform">
              Import
            </Button>
            <Button 
              variant="primary" 
              icon={<UserPlus className="w-4 h-4" />}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:scale-105 transition-transform"
            >
              Add New User
            </Button>
          </div>
        </div>

        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group relative overflow-hidden bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <UsersIcon className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  +18%
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Total Users</p>
              <p className="text-4xl font-bold text-white mb-2">{stats.total}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <TrendingUp className="w-4 h-4" />
                <span>Growing steadily</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <UserCheck className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  +22%
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Candidates</p>
              <p className="text-4xl font-bold text-white mb-2">{stats.candidates}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <CheckCircle className="w-4 h-4" />
                <span>Job seekers</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  +12%
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Employers</p>
              <p className="text-4xl font-bold text-white mb-2">{stats.employers}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <Shield className="w-4 h-4" />
                <span>Verified companies</span>
              </div>
            </div>
          </div>

          <div className="group relative overflow-hidden bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  <ArrowUp className="w-3 h-3 mr-1" />
                  +8%
                </Badge>
              </div>
              <p className="text-white/80 text-sm font-medium mb-1">Active Users</p>
              <p className="text-4xl font-bold text-white mb-2">{stats.active}</p>
              <div className="flex items-center gap-2 text-white/70 text-xs">
                <XCircle className="w-4 h-4" />
                <span>{stats.total - stats.active} inactive</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Filters */}
        <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                  <input
                    type="text"
                    placeholder="Search by name, email, or company..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 dark:border-gray-600 rounded-xl focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 transition-all duration-200"
                  />
                </div>
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as UserRole | 'all')}
                className="px-5 py-3.5 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium focus:outline-none focus:border-blue-500 transition-all cursor-pointer hover:border-blue-300"
              >
                <option value="all">All Roles</option>
                <option value="candidate">Candidates</option>
                <option value="employer">Employers</option>
                <option value="admin">Admins</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as UserStatus | 'all')}
                className="px-5 py-3.5 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium focus:outline-none focus:border-blue-500 transition-all cursor-pointer hover:border-blue-300"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
              <Button variant="outline" icon={<Filter className="w-4 h-4" />} className="px-6 hover:bg-blue-50 dark:hover:bg-blue-900/20 border-2 hover:border-blue-300 transition-all">
                More Filters
              </Button>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="font-medium">Showing {filteredUsers.length} of {users.length} users</span>
              {(roleFilter !== 'all' || statusFilter !== 'all' || searchTerm) && (
                <button 
                  onClick={() => {
                    setRoleFilter('all');
                    setStatusFilter('all');
                    setSearchTerm('');
                  }}
                  className="ml-2 text-blue-600 hover:text-blue-700 font-medium underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Users Table */}
        <Card className="border-2 border-gray-200 dark:border-gray-700 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 border-b-2 border-blue-200 dark:border-gray-700">
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    User Details
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Activity
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Joined Date
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="group hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-gray-700 dark:hover:to-gray-700 transition-all duration-200">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                            user.role === 'employer' 
                              ? 'bg-gradient-to-br from-green-500 to-emerald-600' 
                              : user.role === 'admin'
                              ? 'bg-gradient-to-br from-red-500 to-pink-600'
                              : 'bg-gradient-to-br from-blue-500 to-purple-600'
                          }`}>
                            {user.role === 'employer' ? (
                              <Building2 className="w-7 h-7 text-white" />
                            ) : user.role === 'admin' ? (
                              <Shield className="w-7 h-7 text-white" />
                            ) : (
                              <UsersIcon className="w-7 h-7 text-white" />
                            )}
                          </div>
                          {user.status === 'active' && (
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-gray-900 dark:text-white text-lg group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {user.name}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2 mt-1">
                            <Mail className="w-4 h-4" />
                            <span className="truncate">{user.email}</span>
                          </div>
                          {user.company && (
                            <div className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-1 mt-1">
                              <Building2 className="w-3 h-3" />
                              {user.company}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <Badge variant={getRoleBadgeVariant(user.role)} className="text-sm font-bold px-4 py-2">
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </Badge>
                    </td>
                    <td className="px-6 py-5">
                      <Badge variant={getStatusBadgeVariant(user.status)} className="text-sm font-bold px-4 py-2">
                        {user.status === 'active' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {user.status === 'suspended' && <Ban className="w-3 h-3 mr-1" />}
                        {user.status === 'inactive' && <XCircle className="w-3 h-3 mr-1" />}
                        {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-sm">
                        {user.role === 'candidate' && user.applications && (
                          <div className="flex items-center gap-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <Briefcase className="w-4 h-4 text-blue-600" />
                            <span className="font-semibold text-gray-900 dark:text-white">{user.applications}</span>
                            <span className="text-gray-600 dark:text-gray-400">applications</span>
                          </div>
                        )}
                        {user.role === 'employer' && user.jobs && (
                          <div className="flex items-center gap-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <Briefcase className="w-4 h-4 text-green-600" />
                            <span className="font-semibold text-gray-900 dark:text-white">{user.jobs}</span>
                            <span className="text-gray-600 dark:text-gray-400">jobs posted</span>
                          </div>
                        )}
                        {user.role === 'admin' && (
                          <div className="flex items-center gap-2 p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                            <Shield className="w-4 h-4 text-purple-600" />
                            <span className="text-gray-600 dark:text-gray-400 font-medium">Administrator</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {new Date(user.joinedDate).toLocaleDateString('en-GB')}
                          </div>
                          <div className="text-xs text-gray-500">
                            {Math.floor((Date.now() - new Date(user.joinedDate).getTime()) / (1000 * 60 * 60 * 24))} days ago
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          icon={<Eye className="w-4 h-4" />}
                          className="hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-600"
                        >
                          View
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          icon={<Edit className="w-4 h-4" />}
                          className="hover:bg-green-100 dark:hover:bg-green-900/30 hover:text-green-600"
                        >
                          Edit
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          icon={<MoreVertical className="w-4 h-4" />}
                          className="hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="border-t-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Showing <span className="font-bold text-gray-900 dark:text-white">{filteredUsers.length}</span> of <span className="font-bold text-gray-900 dark:text-white">{users.length}</span> users
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                  Previous
                </Button>
                <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700">
                  1
                </Button>
                <Button variant="outline" size="sm" className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                  2
                </Button>
                <Button variant="outline" size="sm" className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                  3
                </Button>
                <Button variant="outline" size="sm" className="hover:bg-blue-50 dark:hover:bg-blue-900/20">
                  Next
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </Adminlayout>
  );
};

export default UsersPage;
