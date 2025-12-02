export type UserRole = 'candidate' | 'employer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
  profileData: {
    avatar?: string;
    bio?: string;
    location?: string;
    phone?: string;
  };
}

export interface Candidate extends User {
  role: 'candidate';
  resumeUrl?: string;
  skills: string[];
  education: {
    institution: string;
    degree: string;
    field: string;
    startDate: string;
    endDate?: string;
    current: boolean;
  }[];
  experience: {
    company: string;
    position: string;
    location: string;
    startDate: string;
    endDate?: string;
    current: boolean;
    description: string;
  }[];
  visibilitySettings: {
    profilePublic: boolean;
    resumePublic: boolean;
  };
}

export interface Employer extends User {
  role: 'employer';
  companyName: string;
  companyLogoUrl?: string;
  companyInfo: {
    website?: string;
    industry?: string;
    size?: string;
    founded?: string;
    description?: string;
  };
}

export interface Admin extends User {
  role: 'admin';
  permissions: string[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface AuthContextType extends AuthState {
  login: (email: string, password: string, rememberMe?: boolean) => Promise<{ user: User; token: string } | undefined>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export interface SignupData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  companyName?: string; // Required for employer
}