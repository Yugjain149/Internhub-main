import { apiFetch } from './api';

export type Job = {
  _id: string;
  title: string;
  company: string;
  location?: string;
  description?: string;
  type?: string;
  category?: string;
  salary?: string;
  requirements?: string[];
  responsibilities?: string[];
  skills?: string[];
  experience?: string;
  status?: string;
  postedAt?: string;
  deadline?: string;
  applicants?: any[];
  employerId?: any;
};

export type JobFilters = {
  search?: string;
  type?: string;
  category?: string;
  location?: string;
  page?: number;
  limit?: number;
};

// Get all jobs with filters
export async function listJobs(filters?: JobFilters) {
  const response = await apiFetch<any>('/jobs', { query: filters as any });
  return response;
}

// Get single job by ID
export async function getJob(id: string) {
  const response = await apiFetch<any>(`/jobs/${id}`);
  return response.data || response;
}

// Create new job (employer)
export async function createJob(payload: Partial<Job>) {
  const response = await apiFetch('/jobs', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return response.data || response;
}

// Update job (employer)
export async function updateJob(id: string, payload: Partial<Job>) {
  const response = await apiFetch(`/jobs/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
  return response.data || response;
}

// Delete job (employer)
export async function deleteJob(id: string) {
  const response = await apiFetch(`/jobs/${id}`, { method: 'DELETE' });
  return response.data || response;
}

// Get my jobs (employer)
export async function getMyJobs(filters?: { status?: string; page?: number; limit?: number }) {
  const response = await apiFetch<any>('/jobs/my/jobs', { query: filters as any });
  return response.data || response;
}

// Apply to job (candidate)
export async function applyToJob(jobId: string, data: { resumeUrl?: string; coverLetter?: string }) {
  const response = await apiFetch(`/jobs/${jobId}/apply`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return response.data || response;
}

// Get job applicants (employer)
export async function getJobApplicants(jobId: string) {
  const response = await apiFetch<any>(`/jobs/${jobId}/applicants`);
  return response.data || response;
}

// Update application status (employer)
export async function updateApplicationStatus(
  jobId: string,
  applicantId: string,
  status: string
) {
  const response = await apiFetch(`/jobs/${jobId}/applicants/${applicantId}`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  });
  return response.data || response;
}

// Get employer dashboard stats
export async function getEmployerDashboardStats() {
  const response = await apiFetch<any>('/jobs/employer/dashboard-stats');
  return response.data || response;
}

// Get employer analytics
export async function getEmployerAnalytics() {
  const response = await apiFetch<any>('/jobs/employer/analytics');
  return response.data || response;
}

// Get recent applicants
export async function getRecentApplicants(limit?: number) {
  const response = await apiFetch<any>('/jobs/employer/recent-applicants', {
    query: limit ? { limit } : undefined,
  });
  return response.data || response;
}

export default {
  listJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  getMyJobs,
  applyToJob,
  getJobApplicants,
  updateApplicationStatus,
  getEmployerDashboardStats,
  getEmployerAnalytics,
  getRecentApplicants,
};
