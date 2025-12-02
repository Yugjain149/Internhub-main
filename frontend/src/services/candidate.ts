import { apiFetch } from './api';

export type Experience = {
  _id?: string;
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  description?: string;
};

export type Education = {
  _id?: string;
  institution: string;
  degree: string;
  field?: string;
  startYear: string;
  endYear?: string;
  current?: boolean;
  grade?: string;
};

export type ProfileData = {
  bio?: string;
  location?: string;
  phone?: string;
  title?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  preferredJobType?: string[];
  expectedSalary?: number;
  noticePeriod?: string;
};

export type SocialLinks = {
  linkedin?: string;
  github?: string;
  portfolio?: string;
  twitter?: string;
};

export type Project = {
  _id?: string;
  name: string;
  description?: string;
  technologies?: string[];
  link?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
};

export type Certification = {
  _id?: string;
  name: string;
  issuer?: string;
  issueDate?: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
};

export type Language = {
  _id?: string;
  name: string;
  proficiency: 'Basic' | 'Intermediate' | 'Advanced' | 'Fluent' | 'Native';
};

export type VisibilitySettings = {
  showEmail?: boolean;
  showPhone?: boolean;
  showResume?: boolean;
  searchable?: boolean;
};

export type CandidateProfile = {
  _id: string;
  name: string;
  email: string;
  role: string;
  skills?: string[];
  experience?: Experience[];
  education?: Education[];
  profileData?: ProfileData;
  profileImage?: string;
  summary?: string;
  socialLinks?: SocialLinks;
  projects?: Project[];
  certifications?: Certification[];
  languages?: Language[];
  visibilitySettings?: VisibilitySettings;
  createdAt?: string;
  isActive?: boolean;
};

export type CandidateStats = {
  appliedJobs: number;
  profileViews: number;
  pendingApplications: number;
  interviewsScheduled: number;
  shortlistedApplications: number;
  rejectedApplications: number;
  acceptedApplications: number;
  totalJobs: number;
  profileCompletion: number;
  recentActivity: any[];
};

export type ApplicationFilters = {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  status?: string;
  search?: string;
};

export type ApplicationsResponse = {
  applications: Array<{
    id: string;
    jobId: string;
    jobTitle: string;
    company: string;
    location: string;
    appliedDate: string;
    status: string;
    salary: string;
    type: string;
    lastUpdate: string;
  }>;
  stats: {
    total: number;
    pending: number;
    reviewing: number;
    interview: number;
    shortlisted: number;
    rejected: number;
    accepted: number;
  };
  pagination: {
    currentPage: number;
    pageSize: number;
    totalApplications: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
};

export type RecommendedJob = {
  _id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description: string;
  matchScore?: number;
};

export type ProfileAnalytics = {
  profileViews: number;
  searchAppearances: number;
  applicationRate: number;
  profileCompleteness: number;
  weeklyActivity?: Array<{
    day: string;
    applications: number;
    views: number;
  }>;
  applicationTimeline?: Array<{
    month: string;
    applications: number;
    interviews: number;
    offers: number;
  }>;
  statusDistribution?: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  skillsMatch?: Array<{
    skill: string;
    demand: number;
    yourLevel: number;
    jobs?: number;
  }>;
  profileStrength?: Array<{
    category: string;
    score: number;
  }>;
};

export type ResumeData = {
  personalInfo?: {
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
  };
  summary?: string;
  experience?: Experience[];
  education?: Education[];
  skills?: string[];
  projects?: Array<{
    name: string;
    description: string;
    technologies?: string[];
  }>;
  certifications?: Array<{
    name: string;
    issuer: string;
    date: string;
  }>;
};

export type SavedResume = {
  _id: string;
  candidateId: string;
  data: ResumeData;
  createdAt: string;
  updatedAt: string;
};

export async function getCandidateProfile() {
  const response = await apiFetch<CandidateProfile>('/candidates/profile');
  return response;
}

export async function updateCandidateProfile(data: Partial<CandidateProfile>) {
  const response = await apiFetch<CandidateProfile>('/candidates/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  return response;
}

export async function getCandidateStats() {
  const response = await apiFetch<CandidateStats>('/candidates/stats');
  return response;
}

export async function getCandidateApplications(filters?: ApplicationFilters) {
  console.log('🔍 getCandidateApplications called with filters:', filters);
  
  const response = await apiFetch<ApplicationsResponse>('/candidates/applications', {
    query: filters,
  });
  
  console.log('📦 getCandidateApplications raw response:', response);
  console.log('📦 Response type:', typeof response);
  console.log('📦 Response keys:', response ? Object.keys(response) : 'null');
  
  // api.ts extracts response.data if backend sends { success, message, data }
  // So response here IS the data object: { applications, stats, pagination }
  return response;
}

export async function getRecommendedJobs(limit?: number) {
  const response = await apiFetch<RecommendedJob[]>('/candidates/recommended-jobs', {
    query: limit ? { limit } : undefined,
  });
  return response;
}

export async function getProfileAnalytics() {
  const response = await apiFetch<ProfileAnalytics>('/candidates/analytics');
  return response;
}

// Resume management
export async function generateResumeFromProfile() {
  const response = await apiFetch<ResumeData>('/candidates/resume/generate');
  return response;
}

export async function saveResume(data: ResumeData) {
  const response = await apiFetch<SavedResume>('/candidates/resume', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return response;
}

export async function getSavedResumes() {
  const response = await apiFetch<SavedResume[]>('/candidates/resume');
  return response;
}

export async function getResumeById(resumeId: string) {
  const response = await apiFetch<SavedResume>(`/candidates/resume/${resumeId}`);
  return response;
}

export async function updateResume(resumeId: string, data: Partial<ResumeData>) {
  const response = await apiFetch<SavedResume>(`/candidates/resume/${resumeId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  return response;
}

export async function deleteResume(resumeId: string) {
  const response = await apiFetch<{ message: string }>(`/candidates/resume/${resumeId}`, {
    method: 'DELETE',
  });
  return response;
}

// Profile image upload
export async function uploadProfileImage(file: File) {
  const formData = new FormData();
  formData.append('profileImage', file);

  const token = localStorage.getItem('token') || sessionStorage.getItem('token');
  const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';
  
  const response = await fetch(`${API_BASE}/candidates/profile/image`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Failed to upload image');
  }

  return response.json();
}

export async function deleteProfileImage() {
  const response = await apiFetch<{ message: string }>('/candidates/profile/image', {
    method: 'DELETE',
  });
  return response;
}

export default {
  getCandidateProfile,
  updateCandidateProfile,
  getCandidateStats,
  getCandidateApplications,
  getRecommendedJobs,
  getProfileAnalytics,
  generateResumeFromProfile,
  saveResume,
  getSavedResumes,
  getResumeById,
  updateResume,
  deleteResume,
  uploadProfileImage,
  deleteProfileImage,
};
