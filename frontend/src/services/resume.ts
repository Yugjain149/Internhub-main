import { api } from './api';

export interface ResumeData {
  _id?: string;
  user?: string;
  personalInfo?: {
    name?: string;
    jobTitle?: string;
    email?: string;
    phone?: string;
    address?: string;
    website?: string;
    summary?: string;
    photoUrl?: string;
  };
  education?: Array<{
    institution: string;
    location: string;
    degree: string;
    coursework?: string;
    gpa?: string;
    date: string;
  }>;
  experience?: Array<{
    company: string;
    location: string;
    position: string;
    date: string;
    responsibilities: string[];
  }>;
  projects?: Array<{
    name: string;
    description: string;
    technologies: string;
    link?: string;
  }>;
  skills?: {
    technical?: string[];
    languages?: string[];
    certifications?: string[];
    computer?: string[];
  };
  simpleData?: {
    name: string;
    jobTitle: string;
    email: string;
    phone: string;
    address: string;
    summary: string;
    skills: string[];
    experience: string;
    education: string;
    photoUrl: string;
  };
  selectedTemplate?: number;
  isPublic?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Get user's resume
export const getResume = async (): Promise<ResumeData | null> => {
  try {
    const response = await api.get('/resume');
    return response.data.data;
  } catch (error: any) {
    if (error.response?.status === 404 || error.response?.data?.data === null) {
      return null; // No resume found
    }
    throw error;
  }
};

// Save/update resume
export const saveResume = async (resumeData: Partial<ResumeData>): Promise<ResumeData> => {
  try {
    const response = await api.post('/resume', resumeData);
    return response.data.data;
  } catch (error) {
    console.error('Error saving resume:', error);
    throw error;
  }
};

// Upload profile image
export const uploadProfileImage = async (file: File): Promise<{imageUrl: string, filename: string}> => {
  try {
    const formData = new FormData();
    formData.append('profileImage', file);
    
    const response = await api.post('/resume/upload-image', formData);
    return response;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw error;
  }
};

// Delete resume
export const deleteResume = async (): Promise<void> => {
  try {
    await api.delete('/resume');
  } catch (error) {
    console.error('Error deleting resume:', error);
    throw error;
  }
};

// Get public resume by user ID
export const getPublicResume = async (userId: string): Promise<ResumeData> => {
  try {
    const response = await api.get(`/resume/public/${userId}`);
    return response.data.data;
  } catch (error) {
    console.error('Error fetching public resume:', error);
    throw error;
  }
};