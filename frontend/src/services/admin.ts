import { apiFetch } from './api';

// Get admin dashboard statistics
export async function getAdminDashboardStats() {
  const response = await apiFetch<any>('/admin/dashboard-stats');
  return response.data || response;
}

// Get platform analytics
export async function getPlatformAnalytics() {
  const response = await apiFetch<any>('/admin/analytics');
  return response.data || response;
}

// Get recent users
export async function getRecentUsers(limit?: number) {
  const response = await apiFetch<any>('/admin/recent-users', {
    query: limit ? { limit } : undefined,
  });
  return response.data || response;
}

// Get recent jobs
export async function getRecentJobs(limit?: number) {
  const response = await apiFetch<any>('/admin/recent-jobs', {
    query: limit ? { limit } : undefined,
  });
  return response.data || response;
}

// Get system activity
export async function getSystemActivity(limit?: number) {
  const response = await apiFetch<any>('/admin/activity', {
    query: limit ? { limit } : undefined,
  });
  return response.data || response;
}

// Get platform metrics
export async function getPlatformMetrics() {
  const response = await apiFetch<any>('/admin/metrics');
  return response.data || response;
}

export default {
  getAdminDashboardStats,
  getPlatformAnalytics,
  getRecentUsers,
  getRecentJobs,
  getSystemActivity,
  getPlatformMetrics,
};
