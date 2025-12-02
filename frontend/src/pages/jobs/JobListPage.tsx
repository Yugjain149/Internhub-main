import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import {
  Search,
  MapPin,
  Building2,
  DollarSign,
  Briefcase,
  Clock,
  Filter,
  SlidersHorizontal,
} from 'lucide-react';
import { listJobs } from '../../services/jobs';
import { showErrorToast } from '../../utils/toast';

interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: {
    min: number;
    max: number;
  };
  description?: string;
  skills?: string[];
  postedAt: string;
  applicants?: unknown[];
}

const JobListPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    location: '',
    jobType: 'all',
    salaryRange: 'all',
  });
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalJobs, setTotalJobs] = useState(0);

  // Fetch jobs from API
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const queryFilters: Record<string, string> = {};
      
      if (searchTerm) {
        queryFilters.search = searchTerm;
      }
      
      if (filters.location) {
        queryFilters.location = filters.location;
      }
      
      if (filters.jobType !== 'all') {
        queryFilters.type = filters.jobType;
      }

      const response = await listJobs(queryFilters);
      const jobsData = response.data || response || [];
      setJobs(Array.isArray(jobsData) ? jobsData : []);
      setTotalJobs(response.pagination?.totalJobs || jobsData.length || 0);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      showErrorToast('Failed to fetch jobs');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, filters]);

  const handleSearch = () => {
    fetchJobs();
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pt-20">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Find Your Dream Job</h1>
            <p className="text-xl text-primary-100">
              Discover thousands of internship and job opportunities
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto bg-white dark:bg-card-dark rounded-2xl shadow-2xl p-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1">
                <Input
                  placeholder="Job title, keywords, or company"
                  icon={<Search className="w-5 h-5" />}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border-0 focus:ring-0"
                />
              </div>
              <div className="flex-1">
                <Input
                  placeholder="Location"
                  icon={<MapPin className="w-5 h-5" />}
                  value={filters.location}
                  onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                  className="border-0 focus:ring-0"
                />
              </div>
              <Button 
                variant="primary" 
                size="lg" 
                icon={<Search className="w-5 h-5" />}
                onClick={handleSearch}
                disabled={loading}
              >
                {loading ? 'Searching...' : 'Search'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-72 flex-shrink-0">
            <Card className="sticky top-4 shadow-lg border-2 border-gray-100 dark:border-gray-700">
              <CardContent className="p-0">
                {/* Filter Header */}
                <div className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 p-5 border-b border-gray-200 dark:border-gray-600">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-lg text-gray-900 dark:text-white flex items-center gap-2">
                      <SlidersHorizontal className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      Filter Jobs
                    </h3>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-xs text-primary-600 dark:text-primary-400 hover:bg-white dark:hover:bg-gray-800 font-medium"
                    >
                      Reset
                    </Button>
                  </div>
                </div>

                <div className="p-5 space-y-6">
                  {/* Job Type */}
                  <div className="pb-6 border-b border-gray-200 dark:border-gray-700">
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary-600" />
                      Employment Type
                    </h4>
                    <div className="space-y-3">
                      {['All', 'Full-time', 'Part-time', 'Internship', 'Contract'].map((type) => (
                        <label 
                          key={type} 
                          className="flex items-center cursor-pointer group p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                        >
                          <input
                            type="radio"
                            name="jobType"
                            value={type.toLowerCase()}
                            checked={filters.jobType === type.toLowerCase()}
                            onChange={(e) => setFilters({ ...filters, jobType: e.target.value })}
                            className="w-4 h-4 text-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                          />
                          <span className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {type}
                          </span>
                          <span className="ml-auto text-xs text-gray-500 dark:text-gray-500 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                            {Math.floor(Math.random() * 50) + 10}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Salary Range */}
                  <div className="pb-6 border-b border-gray-200 dark:border-gray-700">
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-primary-600" />
                      Salary Range
                    </h4>
                    <div className="space-y-3">
                      {[
                        { label: 'All Ranges', value: 'all', icon: '💰' },
                        { label: 'Under $500', value: '0-500', icon: '💵' },
                        { label: '$500 - $1000', value: '500-1000', icon: '💵' },
                        { label: '$1000 - $1500', value: '1000-1500', icon: '💸' },
                        { label: 'Above $1500', value: '1500+', icon: '💎' },
                      ].map((range) => (
                        <label 
                          key={range.value} 
                          className="flex items-center cursor-pointer group p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                        >
                          <input
                            type="radio"
                            name="salaryRange"
                            value={range.value}
                            checked={filters.salaryRange === range.value}
                            onChange={(e) => setFilters({ ...filters, salaryRange: e.target.value })}
                            className="w-4 h-4 text-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                          />
                          <span className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors flex items-center gap-2">
                            <span>{range.icon}</span>
                            {range.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Location Type */}
                  <div className="pb-6 border-b border-gray-200 dark:border-gray-700">
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary-600" />
                      Work Location
                    </h4>
                    <div className="space-y-3">
                      {[
                        { label: 'All Locations', value: 'all' },
                        { label: 'Remote', value: 'remote' },
                        { label: 'On-site', value: 'onsite' },
                        { label: 'Hybrid', value: 'hybrid' },
                      ].map((loc) => (
                        <label 
                          key={loc.value} 
                          className="flex items-center cursor-pointer group p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                        >
                          <input
                            type="checkbox"
                            value={loc.value}
                            className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                          />
                          <span className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {loc.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Experience Level */}
                  <div className="pb-6">
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary-600" />
                      Experience Level
                    </h4>
                    <div className="space-y-3">
                      {[
                        { label: 'Entry Level', value: 'entry' },
                        { label: 'Intermediate', value: 'intermediate' },
                        { label: 'Advanced', value: 'advanced' },
                      ].map((exp) => (
                        <label 
                          key={exp.value} 
                          className="flex items-center cursor-pointer group p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                        >
                          <input
                            type="checkbox"
                            value={exp.value}
                            className="w-4 h-4 text-primary-600 rounded focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                          />
                          <span className="ml-3 text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {exp.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Apply Filters Button */}
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Button 
                      variant="primary" 
                      className="w-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all" 
                      icon={<Filter className="w-4 h-4" />}
                    >
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats Card */}
            <Card className="mt-4 shadow-md border-2 border-gray-100 dark:border-gray-700">
              <CardContent className="p-5">
                <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-3">
                  📊 Quick Stats
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Active Jobs</span>
                    <span className="font-bold text-primary-600 dark:text-primary-400">247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">New Today</span>
                    <span className="font-bold text-green-600 dark:text-green-400">23</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Companies</span>
                    <span className="font-bold text-purple-600 dark:text-purple-400">84</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Job Listings */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="bg-white dark:bg-card-dark rounded-xl shadow-md p-5 mb-6 border-2 border-gray-100 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    🎯 {jobs.length} Jobs Found
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Showing the best matches for your search
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <label htmlFor="sort-select" className="text-sm font-medium text-gray-600 dark:text-gray-400">Sort by:</label>
                  <select 
                    id="sort-select"
                    aria-label="Sort jobs by"
                    className="border-2 border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm font-medium transition-all cursor-pointer hover:border-primary-400"
                  >
                    <option>📅 Most Recent</option>
                    <option>⭐ Most Relevant</option>
                    <option>💰 Salary: High to Low</option>
                    <option>💵 Salary: Low to High</option>
                    <option>🔥 Trending</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {loading ? (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-12 text-center">
                    <div className="animate-spin w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Loading jobs...</h3>
                    <p className="text-gray-600 dark:text-gray-400">Please wait while we fetch available positions</p>
                  </CardContent>
                </Card>
              ) : jobs.length === 0 ? (
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-12 text-center">
                    <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No jobs found</h3>
                    <p className="text-gray-600 dark:text-gray-400">Try adjusting your search criteria or filters</p>
                  </CardContent>
                </Card>
              ) : (
                jobs.map((job) => {
                  // Calculate days ago
                  const postedDate = new Date(job.postedAt);
                  const daysAgo = Math.floor((new Date().getTime() - postedDate.getTime()) / (1000 * 60 * 60 * 24));
                  const postedDateStr = daysAgo === 0 ? 'Today' : daysAgo === 1 ? 'Yesterday' : `${daysAgo} days ago`;

                  // Format salary
                  const salaryDisplay = job.salary 
                    ? `₹${(job.salary.min / 100000).toFixed(1)}-${(job.salary.max / 100000).toFixed(1)} LPA`
                    : 'Not specified';

                  return (
                    <Card 
                      key={job._id} 
                      hover 
                      className="group border-2 border-gray-100 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 hover:shadow-2xl"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            {/* Title and Badges */}
                            <div className="flex items-start gap-3 mb-4">
                              <div className="flex-1">
                                <Link
                                  to={`/jobs/${job._id}`}
                                  className="text-xl font-bold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors inline-block group-hover:underline"
                                >
                                  {job.title}
                                </Link>
                                <div className="flex items-center gap-2 mt-2">
                                  {daysAgo <= 7 && (
                                    <Badge variant="success" size="sm" className="font-semibold">
                                      ✨ New
                                    </Badge>
                                  )}
                                  {job.applicants && job.applicants.length > 20 && (
                                    <Badge variant="info" size="sm" className="font-semibold animate-pulse">
                                      🔥 Trending
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Company Info */}
                            <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-400 mb-4 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                              <span className="flex items-center gap-2 font-medium">
                                <Building2 className="w-4 h-4 text-primary-600" />
                                <span className="text-gray-900 dark:text-white">{job.company}</span>
                              </span>
                              <span className="text-gray-300 dark:text-gray-600">|</span>
                              <span className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-green-600" />
                                {job.location}
                              </span>
                              <span className="text-gray-300 dark:text-gray-600">|</span>
                              <span className="flex items-center gap-2 font-semibold text-green-600 dark:text-green-400">
                                <DollarSign className="w-4 h-4" />
                                {salaryDisplay}
                              </span>
                            </div>

                            {/* Description */}
                            <p className="text-gray-700 dark:text-gray-300 mb-4 line-clamp-2 leading-relaxed">
                              {job.description || 'No description available'}
                            </p>

                            {/* Skills and Type */}
                            <div className="flex items-center gap-2 flex-wrap mb-4">
                              <Badge variant="gray" size="sm" className="font-medium">
                                <Briefcase className="w-3 h-3 mr-1" />
                                {job.type}
                              </Badge>
                              {job.skills && job.skills.slice(0, 3).map((skill: string) => (
                                <Badge 
                                  key={skill} 
                                  variant="primary" 
                                  size="sm"
                                  className="font-medium hover:scale-110 transition-transform cursor-pointer"
                                >
                                  {skill}
                                </Badge>
                              ))}
                              {job.skills && job.skills.length > 3 && (
                                <Badge variant="gray" size="sm" className="font-medium">
                                  +{job.skills.length - 3} more
                                </Badge>
                              )}
                            </div>

                            {/* Posted Date */}
                            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                              <Clock className="w-4 h-4" />
                              <span>Posted {postedDateStr}</span>
                            </div>
                          </div>

                          {/* Apply Button */}
                          <div className="ml-6 flex flex-col gap-2">
                            <Link to={`/jobs/${job._id}`}>
                              <Button 
                                variant="primary" 
                                size="lg"
                                className="whitespace-nowrap font-semibold shadow-lg hover:shadow-xl transform group-hover:scale-110 transition-all"
                              >
                                Apply Now
                              </Button>
                            </Link>
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="whitespace-nowrap text-xs"
                            >
                              💾 Save Job
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>

            {/* Pagination */}
            <Card className="mt-8 shadow-md border-2 border-gray-100 dark:border-gray-700">
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Showing <span className="font-semibold text-gray-900 dark:text-white">{jobs.length > 0 ? `1-${jobs.length}` : '0'}</span> of{' '}
                    <span className="font-semibold text-gray-900 dark:text-white">{totalJobs}</span> results
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="font-medium hover:bg-primary-50 dark:hover:bg-primary-900"
                    >
                      ← Previous
                    </Button>
                    {[1, 2, 3, 4, 5].map((page) => (
                      <Button
                        key={page}
                        variant={page === 1 ? 'primary' : 'outline'}
                        size="sm"
                        className={`w-10 font-semibold transition-all ${
                          page === 1 
                            ? 'shadow-lg' 
                            : 'hover:bg-primary-50 dark:hover:bg-primary-900'
                        }`}
                      >
                        {page}
                      </Button>
                    ))}
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="font-medium hover:bg-primary-50 dark:hover:bg-primary-900"
                    >
                      Next →
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobListPage;
