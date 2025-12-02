export interface User {
  id: string;
  name: string;
  email: string;
  role?: 'candidate' | 'employer' | 'admin';
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location?: string;
  description?: string;
}

export interface Applicant {
  id: string;
  userId: string;
  jobId: string;
  resumeId?: string;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
}

export interface Message {
  id: string;
  from: string;
  to?: string;
  body: string;
  createdAt: string;
}
