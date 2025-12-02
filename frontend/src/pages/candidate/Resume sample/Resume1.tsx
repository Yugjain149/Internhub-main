import React from 'react';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

// --- TYPES ---
interface ContactItem {
  icon: React.ReactNode;
  text: string;                                                                                                                                                                                                                                                                                                             
}

interface EducationItem {
  period: string;
  university: string;
  degree: string;
  gpa?: string;
}                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  points: string[];
}

// Props interface for compatibility
interface Resume1Props {
  data?: {
    name?: string;
    address?: string;
    phone?: string;
    email?: string;
    website?: string;
    summary?: string;
    photoUrl?: string;
    skills?: {
      computer?: string[];
      languages?: string[];
    };
    projects?: {
      name: string;
      description: string;
      technologies: string;
    }[];
    certifications?: string[];
  };
}

// Legacy data structure
interface LegacyResumeData {
  personal: {
    firstName: string;
    lastName: string;
    role: string;
    photoUrl: string;
    contact: ContactItem[];
  };
  education: EducationItem[];
  skills: string[];
  languages: string[];
  profile: string;
  experience: ExperienceItem[];
  projects: {
    name: string;
    description: string;
    technologies: string;
  }[];
  certifications: string[];
}

// --- DATA (Matches the Image) ---
const defaultResumeData: LegacyResumeData = {
  personal: {
    firstName: "RICHARD",
    lastName: "SANCHEZ",
    role: "MARKETING MANAGER",
    // Round Image
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=500&fit=crop&crop=faces", 
    contact: [
      { icon: <Phone size={16} />, text: "+123-456-7890" },
      { icon: <Mail size={16} />, text: "hello@reallygreatsite.com" },
      { icon: <MapPin size={16} />, text: "123 Anywhere St., Any City" },
      { icon: <Globe size={16} />, text: "www.reallygreatsite.com" },
    ]
  },
  education: [
    {
      period: "2029 - 2030",
      university: "WARDIERE UNIVERSITY",
      degree: "Master of Business Management"
    },
    {
      period: "2025 - 2029",
      university: "WARDIERE UNIVERSITY",
      degree: "Bachelor of Business",
      gpa: "GPA: 3.8 / 4.0"
    }
  ],
  skills: [
    "Project Management",
    "Public Relations",
    "Teamwork",
    "Time Management",
    "Leadership",
    "Effective Communication",
    "Critical Thinking"
  ],
  languages: [
    "English (Fluent)",
    "French (Fluent)",
    "German (Basics)",
    "Spanish (Intermediate)"
  ],
  profile: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation.",
  experience: [
    {
      company: "Borcelle Studio",
      role: "Marketing Manager & Specialist",
      period: "2030 - PRESENT",
      points: [
        "Develop and execute comprehensive marketing strategies and campaigns that align with the company's goals and objectives.",
        "Lead, mentor, and manage a high-performing marketing team, fostering a collaborative and results-driven work environment.",
        "Monitor brand consistency across marketing channels and materials."
      ]
    },
    {
      company: "Fauget Studio",
      role: "Marketing Manager & Specialist",
      period: "2025 - 2029",
      points: [
        "Create and manage the marketing budget, ensuring efficient allocation of resources and optimizing ROI.",
        "Oversee market research to identify emerging trends, customer needs, and competitor strategies.",
        "Monitor brand consistency across marketing channels and materials."
      ]
    },
    {
      company: "Studio Shodwe",
      role: "Marketing Manager & Specialist",
      period: "2024 - 2025",
      points: [
        "Develop and maintain strong relationships with partners, agencies, and vendors to support marketing initiatives.",
        "Monitor brand consistency across marketing channels and materials."
      ]
    }
  ],
  projects: [
    {
      name: "E-commerce Website Redesign",
      description: "Led the complete redesign of company's e-commerce platform, resulting in 40% increase in conversion rates",
      technologies: "React, Node.js, MongoDB, AWS"
    },
    {
      name: "Digital Marketing Campaign",
      description: "Developed and executed multi-channel digital marketing campaign that increased brand awareness by 60%",
      technologies: "Google Ads, Facebook Ads, Analytics, SEO"
    }
  ],
  certifications: [
    "Google Analytics Certified",
    "Facebook Blueprint Certified",
    "HubSpot Content Marketing Certified",
    "AWS Cloud Practitioner"
  ]
};

// --- COMPONENTS ---

const SidebarSectionTitle = ({ title }: { title: string }) => (
  <h3 className="text-white font-bold tracking-wider lg:tracking-widest uppercase border-b border-white/40 pb-2 mb-3 lg:mb-4 mt-4 lg:mt-8 first:mt-0 text-sm lg:text-base">
    {title}
  </h3>
);

const MainSectionTitle = ({ title }: { title: string }) => (
  <h3 className="text-[#1a365d] font-bold tracking-wider lg:tracking-widest uppercase text-base sm:text-lg lg:text-xl border-b-2 border-[#1a365d] pb-2 mb-4 lg:mb-6 mt-4 lg:mt-8">
    {title}
  </h3>
);

const TimelineItem = ({ item }: { item: ExperienceItem }) => (
  <div className="relative border-l-2 border-gray-400 ml-1 pl-4 lg:pl-6 pb-6 lg:pb-8 last:pb-0">
    {/* The Dot */}
    <span className="absolute -left-[7px] top-1.5 w-3 h-3 lg:w-3.5 lg:h-3.5 rounded-full bg-[#1a365d]"></span>
    
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-[#1a365d] mb-1">
      <h4 className="font-bold text-base lg:text-lg leading-tight">{item.company}</h4>
      <span className="text-xs sm:text-sm font-medium text-gray-600 sm:text-[#1a365d]">{item.period}</span>
    </div>
    <div className="text-gray-600 mb-2 font-medium text-sm lg:text-base">{item.role}</div>
    <ul className="list-disc ml-3 lg:ml-4 text-xs sm:text-sm text-gray-700 space-y-1 marker:text-gray-500">
      {item.points.map((pt, i) => (
        <li key={i} className="leading-relaxed">{pt}</li>
      ))}
    </ul>
  </div>
);

const Resume1: React.FC<Resume1Props> = ({ data }) => {
  // Convert props or use default data
  const resumeData = data ? {
    personal: {
      firstName: data.name?.split(' ')[0] || "RICHARD",
      lastName: data.name?.split(' ').slice(1).join(' ') || "SANCHEZ",
      role: "UI/UX DESIGNER",
      photoUrl: data.photoUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      contact: [
        { icon: <Phone size={14} className="text-white" />, text: data.phone || "+123-456-7890" },
        { icon: <Mail size={14} className="text-white" />, text: data.email || "hello@reallygreatsite.com" },
        { icon: <MapPin size={14} className="text-white" />, text: data.address || "123 Anywhere St., Any City" },
        { icon: <Globe size={14} className="text-white" />, text: data.website || "www.reallygreatsite.com" }
      ]
    },
    education: [],
    skills: data.skills?.computer || [],
    languages: data.skills?.languages || [],
    profile: data.summary || "Experienced UI/UX designer with a passion for creating intuitive and user-friendly interfaces.",
    experience: [],
    projects: data.projects || [],
    certifications: data.certifications || []
  } : defaultResumeData;
  
  const { personal, education, skills, languages, profile, experience, projects, certifications } = resumeData;

  return (
    <div className="min-h-screen bg-gray-100 p-2 sm:p-4 md:p-8 font-sans">
      {/* Responsive Container */}
      <div className="w-full max-w-4xl mx-auto bg-white shadow-xl flex flex-col lg:flex-row overflow-hidden min-h-[90vh]">
        
        {/* --- LEFT SIDEBAR (DARK BLUE) - Mobile First, Then Desktop Layout --- */}
        <aside className="w-full lg:w-[35%] bg-[#162a40] text-white p-4 sm:p-6 lg:p-8 flex flex-col lg:min-h-screen">
          
          {/* Profile Photo */}
          <div className="flex justify-center mb-6 lg:mb-10 mt-2 lg:mt-4">
            <div className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-full border-[3px] lg:border-[4px] border-white overflow-hidden">
              <img src={personal.photoUrl} alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Contact */}
          <SidebarSectionTitle title="Contact" />
          <div className="flex flex-col gap-3 lg:gap-4 text-xs sm:text-sm mb-4 lg:mb-6">
            {personal.contact.map((c, i) => (
              <div key={i} className="flex items-center gap-2 lg:gap-3">
                <span className="shrink-0">{c.icon}</span>
                <span className="break-all text-xs sm:text-sm">{c.text}</span>
              </div>
            ))}
          </div>

          {/* Education */}
          <SidebarSectionTitle title="Education" />
          <div className="flex flex-col gap-4 lg:gap-6 mb-4 lg:mb-6">
            {education.map((edu, i) => (
              <div key={i}>
                <div className="font-bold mb-1 text-xs sm:text-sm">{edu.period}</div>
                <div className="font-bold uppercase mb-1 text-xs sm:text-sm leading-tight">{edu.university}</div>
                <div className="text-xs text-gray-300 leading-tight">{edu.degree}</div>
                {edu.gpa && <div className="text-xs text-gray-300">{edu.gpa}</div>}
              </div>
            ))}
          </div>

          {/* Skills */}
          <SidebarSectionTitle title="Skills" />
          <ul className="list-disc ml-3 lg:ml-4 space-y-1 lg:space-y-2 text-xs sm:text-sm mb-4 lg:mb-6 marker:text-white">
            {skills.map((skill, i) => (
              <li key={i} className="leading-relaxed">{skill}</li>
            ))}
          </ul>

          {/* Languages */}
          <SidebarSectionTitle title="Languages" />
          <ul className="list-disc ml-3 lg:ml-4 space-y-1 lg:space-y-2 text-xs sm:text-sm marker:text-white">
            {languages.map((lang, i) => (
              <li key={i} className="leading-relaxed">{lang}</li>
            ))}
          </ul>

        </aside>

        {/* --- RIGHT CONTENT (WHITE) --- */}
        <main className="w-full lg:w-[65%] p-4 sm:p-6 lg:p-10 lg:pt-16 text-gray-800">
          
          {/* Header Name - Mobile responsive */}
          <div className="mb-4 lg:mb-2">
            <h1 className="text-2xl sm:text-3xl lg:text-5xl text-[#1a365d] leading-tight lg:leading-none mb-2 lg:mb-2">
              <span className="font-bold">{personal.firstName}</span> <span className="font-light">{personal.lastName}</span>
            </h1>
            <h2 className="text-sm sm:text-base lg:text-xl tracking-wider lg:tracking-[0.2em] text-gray-600 uppercase border-b border-gray-400 pb-2 lg:pb-4 inline-block w-full sm:w-3/4 lg:w-2/3">
              {personal.role}
            </h2>
          </div>

          {/* Profile */}
          <MainSectionTitle title="Profile" />
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed text-justify mb-4">
            {profile}
          </p>

          {/* Work Experience */}
          <MainSectionTitle title="Work Experience" />
          <div className="flex flex-col gap-2 mb-4">
            {experience.map((exp, i) => (
              <TimelineItem key={i} item={exp} />
            ))}
          </div>

          {/* Projects */}
          <MainSectionTitle title="Projects" />
          <div className="space-y-3 lg:space-y-4 mb-4">
            {projects.map((project, i) => (
              <div key={i} className="border-l-2 border-[#1a365d] pl-3 lg:pl-4">
                <h4 className="font-bold text-[#1a365d] text-base lg:text-lg leading-tight">{project.name}</h4>
                <p className="text-xs sm:text-sm text-gray-700 mb-2 leading-relaxed">{project.description}</p>
                <div className="text-xs text-gray-600">
                  <span className="font-bold">Technologies: </span>
                  <span className="break-words">{project.technologies}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <MainSectionTitle title="Certifications" />
          <div className="space-y-2">
            {certifications.map((cert, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="w-2 h-2 bg-[#1a365d] rounded-full mt-1 shrink-0"></span>
                <span className="text-xs sm:text-sm text-gray-700 leading-relaxed">{cert}</span>
              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
};

export default Resume1;