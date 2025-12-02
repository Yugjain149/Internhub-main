import React from 'react';

// --- TYPES ---
interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  points: string[];
}

interface SimpleSectionItem {
  title: string;
  subtitle: string;
}

// Props interface for compatibility with ResumeBuilder
interface Resume3Props {
  data?: {
    name?: string;
    address?: string;
    phone?: string;
    email?: string;
    website?: string;
    summary?: string;
    skills?: {
      computer?: string[];
      languages?: string[];
      certifications?: string[];
    };
    projects?: {
      name: string;
      description: string;
      technologies: string;
    }[];
    photoUrl?: string;
  };
}

// Legacy ResumeData interface for default data
interface LegacyResumeData {
  personal: {
    firstName: string;
    lastName: string;
    title: string;
    summary: string;
    phone: string;
    email: string;
    address: string;
    photoUrl: string;
  };
  experience: ExperienceItem[];
  education: SimpleSectionItem[];
  certifications: SimpleSectionItem[];
  projects: {
    name: string;
    description: string;
    technologies: string;
  }[];
  technicalSkills: string[];
  portfolio: {
    website: string;
    description: string;
  };
  languages: string[];
}

// --- DATA (Same as Image) ---
const defaultResumeData: LegacyResumeData = {
  personal: {
    firstName: "ESTELLE",
    lastName: "DARCY",
    title: "CONTENT CREATOR",
    summary: "Creative and detail-oriented Content Creator with 3+ years of experience producing engaging content for online platforms. Skilled in writing, editing, and content strategy development.",
    phone: "123-456-7890",
    email: "hello@reallygreatsite.com",
    address: "123 Anywhere St., Any City",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=500&fit=crop&grayscale" // Grayscale image placeholder
  },
  experience: [
    {
      role: "Content Creator",
      company: "Ginyard International Co.",
      period: "2021 - Present",
      points: [
        "Produced high-quality written and visual content for website, social media, and email marketing campaigns.",
        "Collaborated with marketing team to develop content strategies that increased engagement and brand awareness.",
        "Utilize analytics tools to track performance metrics, analyze audience insights, and optimize content strategy for maximum reach and impact."
      ]
    }
  ],
  education: [
    {
      title: "Bachelor's Degree in Communication",
      subtitle: "Rimberio University, Graduated May 2018"
    }
  ],
  certifications: [
    {
      title: "Content Marketing Certification",
      subtitle: "Arowwai Industries, June 2019"
    },
    {
      title: "Google Analytics Certified",
      subtitle: "Google, March 2020"
    },
    {
      title: "Social Media Marketing Certification",
      subtitle: "HubSpot Academy, August 2021"
    }
  ],
  projects: [
    {
      name: "Brand Awareness Campaign",
      description: "Developed multi-platform content strategy that increased brand engagement by 150%",
      technologies: "Content Strategy, Social Media, Analytics"
    },
    {
      name: "Video Content Series",
      description: "Created educational video series that gained 50K+ views and improved customer retention",
      technologies: "Video Production, Editing, YouTube SEO"
    },
    {
      name: "Content Management System",
      description: "Implemented streamlined content workflow reducing publishing time by 40%",
      technologies: "CMS, Workflow Automation, Team Collaboration"
    }
  ],
  technicalSkills: [
    "Content Writing",
    "Editing",
    "SEO Optimization",
    "Social Media Management",
    "Video Production",
    "Graphic Design"
  ],
  portfolio: {
    website: "www.reallygreatsite.com",
    description: "Links to blog posts, articles, videos, or other content created by the candidate."
  },
  languages: [
    "English (Native)",
    "Spanish (Intermediate)"
  ]
};

// --- ICONS (SVG Components for zero dependencies) ---
const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);
const MailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);
const HomeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

// --- REUSABLE COMPONENTS ---

// Left Side Header with responsive Plus (+) sign styling
const SectionHeaderLeft = ({ title }: { title: string }) => (
  <div className="relative border-b border-gray-800 pb-1 sm:pb-1.5 md:pb-2 mb-2 sm:mb-3 md:mb-4 lg:mb-5 mt-4 sm:mt-5 md:mt-6 lg:mt-8 flex justify-between items-end">
    <h2 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] uppercase text-gray-900">
      {title}
    </h2>
    <span className="text-lg sm:text-xl md:text-2xl text-gray-400 leading-none font-light absolute right-0 bottom-1">+</span>
  </div>
);

// Right Side Header with responsive styling
const SectionHeaderRight = ({ title }: { title: string }) => (
  <h2 className="text-xs sm:text-sm font-bold tracking-[0.1em] sm:tracking-[0.15em] md:tracking-[0.2em] uppercase text-gray-900 border-b border-gray-800 pb-1 sm:pb-1.5 md:pb-2 mb-2 sm:mb-3 md:mb-4 mt-4 sm:mt-5 md:mt-6 lg:mt-8 first:mt-0">
    {title}
  </h2>
);

// --- MAIN RESUME ---
const Resume3: React.FC<Resume3Props> = ({ data }) => {
  // Convert props data to component format or use default
  const resumeData = data ? {
    personal: {
      firstName: data.name?.split(' ')[0] || "ESTELLE",
      lastName: data.name?.split(' ').slice(1).join(' ') || "DARCY",
      title: "CONTENT CREATOR",
      summary: data.summary || "Creative and detail-oriented professional with experience.",
      phone: data.phone || "123-456-7890",
      email: data.email || "hello@reallygreatsite.com",
      address: data.address || "123 Anywhere St., Any City",
      photoUrl: data.photoUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=500&fit=crop&grayscale"
    },
    experience: [],
    education: [],
    certifications: [],
    projects: data.projects || [],
    technicalSkills: data.skills?.computer || [],
    portfolio: {
      website: data.website || "www.reallygreatsite.com",
      description: "Portfolio description"
    },
    languages: data.skills?.languages || []
  } : defaultResumeData;
  
  const { personal, experience, education, certifications, projects, technicalSkills, portfolio, languages } = resumeData;

  return (
    <div className="min-h-screen bg-white flex justify-center p-1 sm:p-2 md:p-4 lg:p-6 xl:p-8 font-sans">
      {/* The Main Page - Fully responsive container */}
      <div className="w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-5xl 2xl:w-[210mm] min-h-screen md:min-h-[297mm] bg-[#e3e3e3] text-[#1a1a1a] p-2 sm:p-4 md:p-6 lg:p-8 xl:p-10 2xl:p-12 shadow-none md:shadow-xl rounded-none md:rounded-lg">
        
        {/* RESPONSIVE GRID LAYOUT: Mobile-first approach */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.8fr_1fr] gap-3 sm:gap-4 md:gap-6 lg:gap-8 xl:gap-10 2xl:gap-12 h-full">
          
          {/* --- LEFT COLUMN --- */}
          <div className="flex flex-col order-2 lg:order-1">
            
            {/* NAME HEADER */}
            <div className="mb-4 sm:mb-5 md:mb-6 lg:mb-8 xl:mb-12 text-center lg:text-left">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light tracking-wide uppercase leading-tight mb-1">
                {personal.firstName}
              </h1>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-wide uppercase leading-tight">
                {personal.lastName}
              </h1>
            </div>

            {/* JOB TITLE & SUMMARY */}
            <div className="mb-4 sm:mb-5 md:mb-6 lg:mb-8">
              <h3 className="text-xs sm:text-sm md:text-base font-bold tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.25em] uppercase mb-2 sm:mb-3 lg:mb-4 text-center lg:text-left">
                {personal.title}
              </h3>
              <p className="text-xs sm:text-sm md:text-base leading-relaxed text-gray-800 pr-0 lg:pr-4 text-left lg:text-justify px-1 sm:px-0">
                {personal.summary}
              </p>
            </div>

            {/* EXPERIENCE SECTION */}
            <SectionHeaderLeft title="Experience" />
            {experience.map((exp, idx) => (
              <div key={idx} className="mb-3 sm:mb-4 md:mb-5 lg:mb-6 px-1 sm:px-0">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2 sm:mb-3">
                  <div className="flex-1">
                    <h4 className="font-bold text-xs sm:text-sm md:text-base leading-tight">{exp.role}</h4>
                    <p className="text-xs sm:text-sm md:text-base text-gray-700">{exp.company}</p>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-0 font-medium">{exp.period}</span>
                </div>
                <ul className="list-disc ml-3 sm:ml-4 text-xs sm:text-sm space-y-0.5 sm:space-y-1 text-gray-800 marker:text-black">
                  {exp.points.map((pt, i) => (
                    <li key={i} className="pl-1 leading-snug">{pt}</li>
                  ))}
                </ul>
              </div>
            ))}

            {/* PROJECTS SECTION */}
            <SectionHeaderLeft title="Projects" />
            {projects.map((project, idx) => (
              <div key={idx} className="mb-3 sm:mb-4 md:mb-5 lg:mb-6 px-1 sm:px-0">
                <div className="mb-2 sm:mb-3">
                  <h4 className="font-bold text-xs sm:text-sm md:text-base leading-tight">{project.name}</h4>
                  <p className="text-xs sm:text-sm text-gray-800 leading-snug mb-1 sm:mb-2">{project.description}</p>
                  <p className="text-xs text-gray-600">
                    <span className="font-bold">Technologies: </span>{project.technologies}
                  </p>
                </div>
              </div>
            ))}

            {/* EDUCATION SECTION */}
            <SectionHeaderLeft title="Education" />
            {education.map((edu, idx) => (
              <div key={idx} className="mb-2 sm:mb-3 md:mb-4 px-1 sm:px-0">
                <h4 className="font-bold text-xs sm:text-sm md:text-base leading-tight">{edu.title}</h4>
                <p className="text-xs sm:text-sm text-gray-700">{edu.subtitle}</p>
              </div>
            ))}

            {/* CERTIFICATIONS SECTION */}
            <SectionHeaderLeft title="Certifications" />
            {certifications.map((cert, idx) => (
              <div key={idx} className="mb-2 sm:mb-3 md:mb-4 px-1 sm:px-0">
                <h4 className="font-bold text-xs sm:text-sm md:text-base leading-tight">{cert.title}</h4>
                <p className="text-xs sm:text-sm text-gray-700">{cert.subtitle}</p>
              </div>
            ))}

          </div>

          {/* --- RIGHT COLUMN --- */}
          <div className="flex flex-col order-1 lg:order-2 pt-0 lg:pt-2">
            
            {/* CONTACT INFO */}
            <div className="bg-gray-200/50 lg:bg-transparent rounded-lg lg:rounded-none p-3 lg:p-0 mb-4 sm:mb-5 md:mb-6 lg:mb-10">
              <h3 className="text-xs font-bold uppercase tracking-wide mb-3 lg:hidden text-gray-700">Contact</h3>
              <div className="flex flex-col gap-2 sm:gap-3 text-xs sm:text-sm font-medium items-start">
                <div className="flex items-center gap-2 sm:gap-3 w-full">
                  <PhoneIcon />
                  <span className="break-all">{personal.phone}</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 w-full">
                  <MailIcon />
                  <span className="break-all text-xs">{personal.email}</span>
                </div>
                <div className="flex items-start gap-2 sm:gap-3 w-full">
                  <div className="mt-0.5 flex-shrink-0"><HomeIcon /></div>
                  <span className="leading-tight text-left">{personal.address}</span>
                </div>
              </div>
            </div>

            {/* PHOTO */}
            <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-full lg:aspect-square bg-gray-300 mb-4 sm:mb-5 md:mb-6 lg:mb-10 overflow-hidden filter grayscale mx-auto lg:mx-0 rounded-lg lg:rounded-none border-2 lg:border-0 border-gray-400">
              <img 
                src={personal.photoUrl} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* TECHNICAL SKILLS */}
            <div className="mb-4 sm:mb-5 md:mb-6">
              <SectionHeaderRight title="Technical Skills" />
              <ul className="list-disc ml-3 sm:ml-4 text-xs sm:text-sm space-y-0.5 sm:space-y-1 md:space-y-2 text-gray-800 marker:text-black">
                {technicalSkills.map((skill, idx) => (
                  <li key={idx} className="pl-1 leading-snug">{skill}</li>
                ))}
              </ul>
            </div>

            {/* PORTFOLIO */}
            <div className="mb-4 sm:mb-5 md:mb-6">
              <SectionHeaderRight title="Portfolio" />
              <div className="text-xs sm:text-sm">
                <p className="font-bold mb-1 break-all text-blue-800">{portfolio.website}</p>
                <p className="text-gray-800 leading-snug">
                  {portfolio.description}
                </p>
              </div>
            </div>

            {/* LANGUAGES */}
            <div>
              <SectionHeaderRight title="Languages" />
              <ul className="list-disc ml-3 sm:ml-4 text-xs sm:text-sm space-y-0.5 sm:space-y-1 md:space-y-2 text-gray-800 marker:text-black">
                {languages.map((lang, idx) => (
                  <li key={idx} className="pl-1 leading-snug">{lang}</li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume3;