import React, { useState, useEffect } from "react";
import CandidateDashboardLayout from "./CandidateDashboardLayout";
import { getResume, saveResume, uploadProfileImage } from "../../services/resume";
import type { ResumeData as BackendResumeData } from "../../services/resume";
import { showSuccessToast, showErrorToast } from "../../utils/toast";


import Resume1 from "./Resume sample/Resume1";
import Resume2 from "./Resume sample/Resume2";
import Resume3 from "./Resume sample/Resume3";
import Resume4 from "./Resume sample/Resume4";
import Resume5 from "./Resume sample/Resume5";


export type ResumeData = {
  name?: string;
  address?: string;
  phone?: string;
  email?: string;
  website?: string;
  summary?: string;
  photoUrl?: string;
  education?: {
    institution: string;
    location: string;
    degree: string;
    coursework?: string;
    gpa?: string;
    date: string;
  }[];
  experience?: {
    company: string;
    location: string;
    position: string;
    date: string;
    responsibilities: string[];
  }[];
  projects?: {
    name: string;
    description: string;
    technologies: string;
  }[];
  skills?: {
    certifications?: string[];
    computer?: string[];
    languages?: string[];
  };
};

// Simplified form data type for easier form handling
export type FormData = {
  name: string;
  jobTitle: string;
  email: string;
  phone: string;
  address: string;
  summary: string;
  skills: string[];     // array of skills
  experience: string;   // multi-line text
  education: string;    // multi-line text
  photoUrl: string;     // for profile image
};

// sabhi resume components ko ye props milenge
export type ResumeTemplateProps = {
  data: ResumeData;
};

// ---- MAIN COMPONENT ----
const ResumeBuilder: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    jobTitle: "",
    email: "",
    phone: "",
    address: "",
    summary: "",
    skills: [],
    experience: "",
    education: "",
    photoUrl: "",
  });

  const [currentSkill, setCurrentSkill] = useState<string>("");

  // Load resume data on component mount
  useEffect(() => {
    loadResumeData();
  }, []);

  const loadResumeData = async () => {
    try {
      setIsLoading(true);
      const resumeData = await getResume();
      if (resumeData && resumeData.simpleData) {
        setFormData(resumeData.simpleData);
        setSelectedTemplate(resumeData.selectedTemplate || 1);
      }
    } catch (error) {
      console.error('Error loading resume:', error);
      showErrorToast('Failed to load resume data');
    } finally {
      setIsLoading(false);
    }
  };

  // Auto-save functionality
  const saveResumeData = async () => {
    try {
      setIsSaving(true);
      
      const resumePayload: Partial<BackendResumeData> = {
        simpleData: formData,
        selectedTemplate,
        personalInfo: {
          name: formData.name,
          jobTitle: formData.jobTitle,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          summary: formData.summary,
          photoUrl: formData.photoUrl
        },
        skills: {
          computer: formData.skills
        }
      };

      await saveResume(resumePayload);
      showSuccessToast('Resume saved successfully!');
    } catch (error) {
      console.error('Error saving resume:', error);
      showErrorToast('Failed to save resume');
    } finally {
      setIsSaving(false);
    }
  };

  // Auto-save after 2 seconds of no changes
  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        saveResumeData();
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [formData, selectedTemplate, isLoading]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        // Show local preview immediately
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageUrl = event.target?.result as string;
          setFormData((prev) => ({ ...prev, photoUrl: imageUrl }));
        };
        reader.readAsDataURL(file);

        // Upload to server
        const uploadResult = await uploadProfileImage(file);
        
        // Update with server URL
        setFormData((prev) => ({ 
          ...prev, 
          photoUrl: `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${uploadResult.imageUrl}` 
        }));
        
        showSuccessToast('Profile image uploaded successfully!');
      } catch (error) {
        console.error('Error uploading image:', error);
        showErrorToast('Failed to upload image');
      }
    }
  };

  // Convert form data to ResumeData format for templates
  const convertToResumeData = (): ResumeData => {
    // Parse experience text into structured data
    const parseExperience = (experienceText: string) => {
      if (!experienceText.trim()) return [];
      
      const lines = experienceText.split('\n').filter(line => line.trim());
      const experiences: {
        company: string;
        position: string;
        date: string;
        location: string;
        responsibilities: string[];
      }[] = [];
      let currentExp: {
        company: string;
        position: string;
        date: string;
        location: string;
        responsibilities: string[];
      } | null = null;
      
      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed.startsWith('•') || trimmed.startsWith('-')) {
          // This is a responsibility/point
          if (currentExp) {
            currentExp.responsibilities.push(trimmed.replace(/^[•-]\s*/, ''));
          }
        } else if (trimmed.includes('–') || trimmed.includes('-')) {
          // This looks like a company-role-duration line
          const parts = trimmed.split(/[–-]/);
          if (parts.length >= 2) {
            if (currentExp) {
              experiences.push(currentExp);
            }
            currentExp = {
              company: parts[0].trim(),
              position: parts[1].trim(),
              date: parts.length > 2 ? parts[2].trim() : '',
              location: '',
              responsibilities: []
            };
          }
        }
      }
      
      if (currentExp) {
        experiences.push(currentExp);
      }
      
      return experiences;
    };

    // Parse education text into structured data
    const parseEducation = (educationText: string) => {
      if (!educationText.trim()) return [];
      
      const lines = educationText.split('\n').filter(line => line.trim());
      const educationList: {
        degree: string;
        institution: string;
        date: string;
        location: string;
        coursework?: string;
        gpa?: string;
      }[] = [];
      
      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed.includes('–') || trimmed.includes('-')) {
          const parts = trimmed.split(/[–-]/);
          if (parts.length >= 2) {
            educationList.push({
              degree: parts[0].trim(),
              institution: parts[1].trim(),
              date: parts.length > 2 ? parts[2].trim() : '',
              location: '',
              coursework: '',
              gpa: ''
            });
          }
        }
      }
      
      return educationList;
    };

    return {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      summary: formData.summary,
      photoUrl: formData.photoUrl,
      website: '',
      experience: parseExperience(formData.experience),
      education: parseEducation(formData.education),
      projects: [],
      skills: {
        computer: formData.skills,
        certifications: [],
        languages: []
      }
    };
  };

  // Handler for adding new skill
  const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && currentSkill.trim()) {
      e.preventDefault();
      if (!formData.skills.includes(currentSkill.trim())) {
        setFormData(prev => ({
          ...prev,
          skills: [...prev.skills, currentSkill.trim()]
        }));
      }
      setCurrentSkill("");
    }
  };

  // Handler for removing skill
  const handleRemoveSkill = (indexToRemove: number) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, index) => index !== indexToRemove)
    }));
  };

  const renderPreview = () => {
    const data = convertToResumeData();
    switch (selectedTemplate) {
      case 1:
        return <Resume1 data={data} />;
      case 2:
        return <Resume2 data={data} />;
      case 3:
        return <Resume3 data={data} />;
      case 4:
        return <Resume4 data={data} />;
      case 5:
        return <Resume5 data={data} />;
      default:
        return <Resume1 data={data} />;
    }
  };

  return (
    <CandidateDashboardLayout>
      <div className="min-h-screen bg-[#010F2A] px-2 py-3 sm:px-4 sm:py-6 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
          <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-white">
            Create Professional Resume
          </h1>
          <div className="flex items-center justify-end gap-2 sm:gap-4">
            {isSaving && (
              <span className="text-xs sm:text-sm text-yellow-400 flex items-center gap-1 sm:gap-2">
                <svg className="animate-spin h-3 w-3 sm:h-4 sm:w-4" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span className="hidden sm:inline">Saving...</span>
                <span className="sm:hidden">Saving</span>
              </span>
            )}
            <button
              onClick={saveResumeData}
              disabled={isSaving}
              className="px-2.5 py-1.5 sm:px-4 sm:py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-xs sm:text-sm font-medium whitespace-nowrap"
            >
              {isSaving ? 'Saving...' : 'Save Now'}
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-white text-center">
              <svg className="animate-spin h-8 w-8 mx-auto mb-4" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Loading your resume...
            </div>
          </div>
        ) : (

        <div className="grid gap-3 sm:gap-4 lg:gap-6 lg:grid-cols-[1fr,1.2fr] xl:grid-cols-[1.1fr,1.4fr]">
          {/* LEFT SIDE – FORM + TEMPLATE SELECTOR */}
          <div className="space-y-3 sm:space-y-4 lg:space-y-6 order-2 lg:order-1">
            {/* Template selector */}
            <div className="rounded-lg sm:rounded-xl lg:rounded-2xl bg-[#0A1A3B] border border-slate-800/60 p-3 sm:p-4 lg:p-5">
              <h2 className="text-sm sm:text-base lg:text-lg font-semibold text-white mb-2 sm:mb-3">
                Select Template
              </h2>
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2 lg:gap-3">
                {[1, 2, 3, 4, 5].map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedTemplate(id)}
                    className={`flex flex-col items-center justify-center rounded-md sm:rounded-lg lg:rounded-xl border p-1.5 sm:p-2 lg:p-3 text-xs transition min-h-[50px] sm:min-h-[60px] lg:min-h-[70px]
                    ${
                      selectedTemplate === id
                        ? "bg-emerald-500/90 border-emerald-300 text-black shadow-lg shadow-emerald-500/40"
                        : "bg-slate-900/60 border-slate-700 hover:border-emerald-400 active:bg-slate-800/80 text-slate-200"
                    }`}
                  >
                    <span className="mb-0.5 sm:mb-1 text-[10px] sm:text-xs lg:text-sm font-medium">
                      Template {id}
                    </span>
                    <span className="text-[8px] sm:text-[9px] lg:text-[10px] opacity-80 hidden sm:block">
                      Click to select
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Data form */}
            <div className="rounded-lg sm:rounded-xl lg:rounded-2xl bg-[#0A1A3B] border border-slate-800/60 p-3 sm:p-4 lg:p-5 space-y-3 sm:space-y-4">
              <h2 className="text-sm sm:text-base lg:text-lg font-semibold text-white mb-2">
                Your Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="sm:col-span-2 sm:grid sm:grid-cols-2 sm:gap-4 space-y-3 sm:space-y-0">
                  <div>
                    <label className="text-xs sm:text-sm text-slate-300 mb-1 block font-medium">
                      Full Name
                    </label>
                    <input
                      name="name"
                      value={formData.name || ""}
                      onChange={handleChange}
                      className="w-full rounded-md sm:rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-2 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 transition-colors"
                      placeholder="Raushan Kumar"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm text-slate-300 mb-1 block font-medium">
                      Job Title
                    </label>
                    <input
                      name="jobTitle"
                      value={formData.jobTitle}
                      onChange={handleChange}
                      className="w-full rounded-md sm:rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-2 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 transition-colors"
                      placeholder="Software Developer"
                    />
                  </div>
                </div>
                
                <div className="sm:col-span-2 sm:grid sm:grid-cols-2 sm:gap-4 space-y-3 sm:space-y-0">
                  <div>
                    <label className="text-xs sm:text-sm text-slate-300 mb-1 block font-medium">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-md sm:rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-2 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 transition-colors"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm text-slate-300 mb-1 block font-medium">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full rounded-md sm:rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-2 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs sm:text-sm text-slate-300 mb-1 block font-medium">
                  Address
                </label>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full rounded-md sm:rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-2 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 transition-colors"
                  placeholder="City, State, Country"
                />
              </div>

              <div>
                <label className="text-xs sm:text-sm text-slate-300 mb-1 block font-medium">
                  Profile Photo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full rounded-md sm:rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-2 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 file:mr-2 sm:file:mr-4 file:py-1 file:px-2 sm:file:px-3 file:rounded file:border-0 file:text-xs file:bg-emerald-500 file:text-black hover:file:bg-emerald-400 transition-colors"
                />
                {formData.photoUrl && (
                  <div className="mt-2 sm:mt-3">
                    <img
                      src={formData.photoUrl}
                      alt="Profile preview"
                      className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 rounded-full object-cover border-2 border-emerald-400 shadow-lg"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs sm:text-sm text-slate-300 mb-1 block font-medium">
                  Professional Summary
                </label>
                <textarea
                  name="summary"
                  value={formData.summary}
                  onChange={handleChange}
                  rows={3}
                  className="w-full rounded-md sm:rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-2 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 transition-colors resize-y"
                  placeholder="Short 3–4 line summary about you..."
                />
              </div>

              <div>
                <label className="text-xs sm:text-sm text-slate-300 mb-1 block font-medium">
                  Skills (press Enter to add)
                </label>
                <input
                  value={currentSkill}
                  onChange={(e) => setCurrentSkill(e.target.value)}
                  onKeyDown={handleAddSkill}
                  className="w-full rounded-md sm:rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-2 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 transition-colors"
                  placeholder="Type a skill and press Enter (e.g., React)"
                />
                {formData.skills.length > 0 && (
                  <div className="mt-2 sm:mt-3 flex flex-wrap gap-1.5 sm:gap-2">
                    {formData.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 bg-emerald-500/20 border border-emerald-400/40 rounded-full text-[10px] sm:text-xs text-emerald-300 shadow-sm"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(index)}
                          className="ml-0.5 sm:ml-1 text-emerald-400 hover:text-red-400 transition-colors text-sm leading-none"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs sm:text-sm text-slate-300 mb-1 block font-medium">
                  Experience (write in bullet style, each line = one point)
                </label>
                <textarea
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  rows={4}
                  className="w-full rounded-md sm:rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-2 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 transition-colors resize-y"
                  placeholder={`Company Name – Role – Duration\n• Responsibility 1\n• Responsibility 2`}
                />
              </div>

              <div>
                <label className="text-xs sm:text-sm text-slate-300 mb-1 block font-medium">
                  Education
                </label>
                <textarea
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  rows={3}
                  className="w-full rounded-md sm:rounded-lg bg-slate-900/60 border border-slate-700 px-3 py-2 sm:py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/50 transition-colors resize-y"
                  placeholder={`B.Tech Computer Science – XYZ University – 2020\n12th – ABC School – 2016`}
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE – LIVE PREVIEW */}
          <div className="rounded-lg sm:rounded-xl lg:rounded-2xl bg-slate-900/70 border border-slate-800/70 p-2 sm:p-3 lg:p-4 flex flex-col min-h-[400px] sm:min-h-[500px] lg:min-h-[600px] xl:min-h-[700px] order-1 lg:order-2">
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <h2 className="text-sm sm:text-base lg:text-lg font-semibold text-white">
                Resume Preview
              </h2>
              <span className="text-[10px] sm:text-xs text-slate-400 bg-slate-800/50 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full">
                Template {selectedTemplate}
              </span>
            </div>

            <div className="flex-1 bg-white overflow-auto rounded-md sm:rounded-lg lg:rounded-xl shadow-2xl touch-pan-y">
              {/* yaha actual template render hoga */}
              {renderPreview()}
            </div>
          </div>
        </div>
        )}
      </div>
    </CandidateDashboardLayout>
  );
};

export default ResumeBuilder;
