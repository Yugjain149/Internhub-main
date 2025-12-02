import React from 'react';

// --- TYPES ---
interface TimelineItem {
  title: string;
  subtitle: string;
  period: string;
  description: string;
}

interface ProjectItem {
  name: string;
  description: string;
  technologies: string;
}

interface Resume4Props {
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
      certifications?: string[];
    };
    projects?: ProjectItem[];
  };
}

interface LegacyResumeData {
  personal: {
    firstName: string;
    lastName: string;
    role: string;
    phone: string;
    email: string;
    address: string;
    photoUrl: string;
  };
  aboutMe: string;
  technicalSkills: string[];
  languages: string[];
  education: TimelineItem[];
  experience: TimelineItem[];
  projects: ProjectItem[];
  certifications: string[];
}

// --- DATA ---
const defaultResumeData: LegacyResumeData = {
  personal: {
    firstName: "Lorna",
    lastName: "Alvarado",
    role: "Marketing Manager",
    phone: "+123-456-7890",
    email: "hello@reallygreatsite.com",
    address: "123 Anywhere St., Any City, ST 12345",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=500&fit=crop&crop=faces"
  },
  aboutMe: "Marketing professional with extensive experience in digital marketing, brand management, and strategic planning. Proven track record of developing successful marketing campaigns and driving business growth.",
  technicalSkills: [
    "Digital Marketing",
    "Brand Management",
    "Content Strategy",
    "SEO/SEM",
    "Social Media Marketing",
    "Analytics & Reporting"
  ],
  languages: [
    "English (Native)",
    "Spanish (Fluent)",
    "French (Intermediate)"
  ],
  education: [
    {
      title: "Master of Business Administration",
      subtitle: "Borcelle University",
      period: "2020 - 2023",
      description: "Specialized in Marketing and Strategic Management. Graduated with Distinction."
    },
    {
      title: "Bachelor of Business Management",
      subtitle: "Borcelle University",
      period: "2016 - 2020",
      description: "Major in Marketing with Minor in Psychology. Active member of Marketing Club."
    }
  ],
  experience: [
    {
      title: "Senior Marketing Manager",
      subtitle: "Arowwai Industries",
      period: "2021 - Present",
      description: "Lead comprehensive marketing strategies resulting in 40% increase in brand awareness. Manage cross-functional teams and oversee digital campaigns."
    },
    {
      title: "Marketing Specialist",
      subtitle: "Borcelle Technologies",
      period: "2019 - 2021",
      description: "Developed and executed integrated marketing campaigns across multiple channels. Increased customer acquisition by 35%."
    },
    {
      title: "Junior Marketing Coordinator",
      subtitle: "StartUp Innovations",
      period: "2018 - 2019",
      description: "Assisted in campaign development and market research. Managed social media accounts."
    }
  ],
  projects: [
    {
      name: "Brand Relaunch Campaign",
      description: "Led complete brand identity overhaul resulting in 60% increase in customer engagement",
      technologies: "Brand Strategy, Market Research"
    },
    {
      name: "Digital Marketing Automation",
      description: "Implemented marketing automation system reducing manual tasks by 70%",
      technologies: "HubSpot, Email Marketing"
    },
    {
      name: "Customer Retention Program",
      description: "Developed loyalty program increasing customer retention rate by 45%",
      technologies: "Customer Analytics, CRM"
    }
  ],
  certifications: [
    "Google Analytics Certified",
    "HubSpot Content Marketing Certified",
    "Facebook Blueprint Certified",
    "Project Management Professional (PMP)"
  ]
};

// --- ICONS (SVG) ---
const PhoneIcon = () => (
  <svg className="w-5 h-5 text-[#637d9b] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
);
const MailIcon = () => (
  <svg className="w-5 h-5 text-[#637d9b] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
);
const PinIcon = () => (
  <svg className="w-5 h-5 text-[#637d9b] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
);

// --- SUB-COMPONENTS ---
const SectionHeader = ({ title }: { title: string }) => (
  <h2 className="text-xl md:text-2xl font-bold text-[#555] mb-4 pb-2 border-b border-[#8fa0b5]">
    {title}
  </h2>
);

const TimelineEntry = ({ item }: { item: TimelineItem }) => (
  <div className="relative pl-6 md:pl-8 pb-8 last:pb-0">
    {/* The Dot */}
    <span className="absolute left-[-5px] top-[6px] w-3 h-3 rounded-full bg-[#7da0c4] ring-4 ring-white"></span>
    
    <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-1">
      <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
      <span className="text-sm text-gray-500 font-medium">{item.period}</span>
    </div>
    <div className="text-[#637d9b] font-semibold italic mb-2 text-sm">
      {item.subtitle}
    </div>
    <p className="text-sm text-gray-600 leading-relaxed">
      {item.description}
    </p>
  </div>
);

// --- MAIN COMPONENT ---
const Resume4: React.FC<Resume4Props> = ({ data }) => {
  const resumeData = data ? {
    personal: {
      firstName: data.name?.split(' ')[0] || "Lorna",
      lastName: data.name?.split(' ').slice(1).join(' ') || "Alvarado",
      role: "Marketing Manager",
      phone: data.phone || "+123-456-7890",
      email: data.email || "hello@reallygreatsite.com",
      address: data.address || "123 Anywhere St., Any City, ST 12345",
      photoUrl: data.photoUrl || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&h=500&fit=crop&crop=faces"
    },
    aboutMe: data.summary || "Marketing professional with extensive experience in digital marketing.",
    technicalSkills: data.skills?.computer || ["Digital Marketing", "Brand Management"],
    languages: data.skills?.languages || ["English (Native)"],
    education: [],
    experience: [],
    projects: data.projects || [],
    certifications: data.skills?.certifications || []
  } : defaultResumeData;
  
  const { personal, aboutMe, technicalSkills, languages, education, experience, projects, certifications } = resumeData;
  const themeColor = "text-[#6b85a3]"; 

  return (
    // WRAPPER: Responsive padding and background
    <div className="min-h-screen bg-gray-100 flex justify-center p-4 md:p-8 font-sans print:p-0 print:bg-white">
      
      {/* RESUME CARD: 
          - Mobile: Flex Column (Stack), Width Full
          - Desktop: Flex Row (Side by Side), Max Width 5xl or 210mm equivalent
          - Print: Enforce Row and A4 dimensions
      */}
      <div className="w-full max-w-5xl md:max-w-[210mm] bg-white shadow-xl flex flex-col md:flex-row print:w-[210mm] print:min-h-[297mm] print:shadow-none print:flex-row">
        
        {/* --- LEFT SIDEBAR --- 
            Mobile: Full width, padded
            Desktop: 32% width
        */}
        <div className="w-full md:w-[32%] pt-8 px-6 md:pt-12 md:pl-8 md:pr-6 flex flex-col gap-8 bg-white md:bg-transparent print:w-[32%]">
          
          {/* Header & Photo */}
          <div className="flex flex-col items-center text-center">
             <div className={`text-3xl md:text-5xl font-bold ${themeColor} leading-tight mb-2`}>
               {personal.firstName}<br/>{personal.lastName}
             </div>
             <div className="text-gray-500 text-lg mb-6 md:mb-8 tracking-wide">
               {personal.role}
             </div>
             <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden mb-4 bg-gray-200 ring-4 ring-gray-50 md:ring-0">
               <img src={personal.photoUrl} alt="Profile" className="w-full h-full object-cover" />
             </div>
          </div>

          {/* Contact */}
          <div>
            <SectionHeader title="Contact" />
            <div className="flex flex-col gap-4 text-sm text-gray-600 mt-4">
              <div className="flex items-center gap-3">
                <PhoneIcon /> <span className="break-all">{personal.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <MailIcon /> <span className="break-all">{personal.email}</span>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1"><PinIcon /></div> 
                <span className="leading-snug">{personal.address}</span>
              </div>
            </div>
          </div>

          {/* About Me - Shown in sidebar on both mobile/desktop for this design */}
          <div>
             <SectionHeader title="Profile" />
             <p className="text-sm text-gray-600 leading-relaxed text-justify mt-4">
               {aboutMe}
             </p>
          </div>

          {/* Technical Skills (Grid on mobile for better space usage, List on Desktop) */}
          <div>
            <SectionHeader title="Skills" />
            <ul className="mt-4 grid grid-cols-2 md:grid-cols-1 gap-2 text-sm text-gray-600">
              {technicalSkills.map((skill, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#637d9b] rounded-full flex-shrink-0"></span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div>
            <SectionHeader title="Languages" />
            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              {languages.map((language, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#637d9b] rounded-full flex-shrink-0"></span>
                  {language}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* --- RIGHT CONTENT --- 
            Mobile: Full width
            Desktop: 68% width
        */}
        <div className="w-full md:w-[68%] p-6 md:pt-12 md:pr-12 md:pl-8 md:pb-12 print:w-[68%]">
          
          {/* Education Timeline */}
          <div className="mb-10">
            <h2 className="text-xl md:text-2xl font-bold text-[#555] mb-6">Education</h2>
            <div className="border-l border-[#8fa0b5] ml-2"> 
              {education.map((item, idx) => (
                <TimelineEntry key={idx} item={item} />
              ))}
            </div>
            <div className="border-b border-[#8fa0b5] mt-6 w-full opacity-50"></div>
          </div>

          {/* Experience Timeline */}
          <div className="mb-10">
            <h2 className="text-xl md:text-2xl font-bold text-[#555] mb-6">Experience</h2>
            <div className="border-l border-[#8fa0b5] ml-2">
              {experience.map((item, idx) => (
                <TimelineEntry key={idx} item={item} />
              ))}
            </div>
            <div className="border-b border-[#8fa0b5] mt-6 w-full opacity-50"></div>
          </div>

          {/* Projects */}
          <div className="mb-10">
            <h2 className="text-xl md:text-2xl font-bold text-[#555] mb-6">Projects</h2>
            <div className="space-y-6">
              {projects.map((project, idx) => (
                <div key={idx} className="border-l-4 border-[#7da0c4] pl-4">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{project.name}</h3>
                  <p className="text-sm text-gray-600 mb-2 leading-relaxed">{project.description}</p>
                  <div className="text-xs text-gray-500">
                    <span className="font-bold">Technologies: </span>{project.technologies}
                  </div>
                </div>
              ))}
            </div>
            <div className="border-b border-[#8fa0b5] mt-6 w-full opacity-50"></div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-[#555] mb-6">Certifications</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
               {certifications.map((cert, idx) => (
                 <div key={idx} className="flex items-start gap-3">
                   <span className="w-2 h-2 bg-[#7da0c4] rounded-full flex-shrink-0 mt-1.5"></span>
                   <span className="text-sm text-gray-700">{cert}</span>
                 </div>
               ))}
            </div>
            <div className="border-b border-[#8fa0b5] mt-8 w-full"></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Resume4;