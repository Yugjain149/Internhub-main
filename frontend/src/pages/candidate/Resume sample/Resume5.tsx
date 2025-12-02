import React from 'react';

// --- TYPES ---
interface EducationItem {
  level: string; // e.g., B.Tech, Class XII
  institution: string;
  score: string; // CGPA or %
  year: string;
}

interface ProjectItem {
  name: string;
  description: string;
  technologies: string;
  link?: string;
  github?: string;
}

interface ExperienceItem {
  role: string; // Role or Employer Name based on section
  details: string; // Location or Designation
  duration: string;
}

// Props interface for compatibility
interface Resume5Props {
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

// Legacy data structure
interface LegacyResumeData {
  personal: {
    name: string;
    tagline: string;
    address: string;
    links: { label: string; url: string }[];
    photoUrl: string;
  };
  summary: string;
  education: EducationItem[];
  technicalSkills: string[];
  languages: string[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  certifications: string[];
}

// --- DUMMY DATA (Based on the Image) ---
const defaultResumeData: LegacyResumeData = {
  personal: {
    name: "JOHN DOE",
    tagline: "Software Developer",
    address: "123 Anywhere St., Any City, ST 12345",
    links: [
      { label: "Portfolio", url: "www.johndoe-portfolio.com" },
      { label: "Email", url: "john.doe@email.com" },
      { label: "Mobile", url: "+1-234-567-8900" },
      { label: "GitHub", url: "github.com/johndoe" },
      { label: "LinkedIn", url: "linkedin.com/in/johndoe" }
    ],
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
  },
  summary: "Dedicated software developer with 3+ years of experience in full-stack development. Proficient in modern web technologies and passionate about creating efficient, scalable solutions.",
  education: [
    {
      level: "Bachelor of Technology in Computer Science",
      institution: "Technology University",
      score: "GPA: 3.8/4.0",
      year: "2018-2022"
    },
    {
      level: "High School Diploma",
      institution: "Central High School",
      score: "Percentage: 92%",
      year: "2016-2018"
    }
  ],
  technicalSkills: [
    "JavaScript", "TypeScript", "React", "Node.js", "Python", "MongoDB", "PostgreSQL", "AWS", "Docker", "Git"
  ],
  languages: [
    "English (Native)", "Spanish (Conversational)", "French (Basic)"
  ],
  projects: [
    {
      name: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with payment integration and admin dashboard",
      technologies: "React, Node.js, MongoDB, Stripe API",
      link: "demo.ecommerce-app.com",
      github: "github.com/johndoe/ecommerce"
    },
    {
      name: "Task Management App",
      description: "Collaborative task management tool with real-time updates and team features",
      technologies: "TypeScript, Express, PostgreSQL, Socket.io",
      link: "taskmanager.johndoe.com",
      github: "github.com/johndoe/taskmanager"
    },
    {
      name: "Weather Dashboard",
      description: "Real-time weather monitoring dashboard with data visualization",
      technologies: "React, Chart.js, Weather API, Material-UI",
      link: "weather.johndoe.com",
      github: "github.com/johndoe/weather-dashboard"
    }
  ],
  experience: [
    {
      role: "Software Developer",
      details: "Tech Solutions Inc.",
      duration: "Jan 2022 - Present (2+ years)"
    },
    {
      role: "Frontend Developer Intern",
      details: "StartUp Innovations",
      duration: "Jun 2021 - Dec 2021 (6 months)"
    }
  ],
  certifications: [
    "AWS Certified Developer - Associate",
    "MongoDB Certified Developer",
    "Google Analytics Certified",
    "Scrum Master Certified (PSM I)"
  ]
};

// --- COMPONENTS ---

const SectionTitle = ({ title }: { title: string }) => (
  <div className="mt-4 mb-2">
    <h2 className="uppercase font-bold text-sm tracking-wide mb-1 border-b border-black pb-0.5">
      {title}
    </h2>
  </div>
);

const BulletPoint = () => <span className="mx-1.5">•</span>;

const Resume5: React.FC<Resume5Props> = ({ data }) => {
  // Convert props or use default data
  const resumeData = data ? {
    personal: {
      name: data.name?.toUpperCase() || "JOHN DOE",
      tagline: "Software Developer",
      address: data.address || "123 Anywhere St., Any City",
      links: [
        { label: "Portfolio", url: data.website || "www.portfolio.com" },
        { label: "Email", url: data.email || "john.doe@email.com" },
        { label: "Mobile", url: data.phone || "+123-456-7890" }
      ],
      photoUrl: data.photoUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    summary: data.summary || "Dedicated professional with experience in modern technologies.",
    education: [],
    technicalSkills: data.skills?.computer || [],
    languages: data.skills?.languages || [],
    projects: data.projects || [],
    experience: [],
    certifications: data.skills?.certifications || []
  } : defaultResumeData;
  
  const { personal, summary, education, technicalSkills, languages, projects, experience, certifications } = resumeData;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-8 font-serif">
      
      {/* A4 Page Container */}
      <div className="w-[210mm] min-h-[297mm] bg-white shadow-lg p-12 text-black leading-snug">
        
        {/* --- HEADER --- */}
        <header className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <h1 className="text-2xl font-bold mb-1">{personal.name}</h1>
            <p className="text-base mb-1">{personal.tagline}</p>
            <p className="text-sm mb-1">{personal.address}</p>
            
            {/* Contact - Portfolio Links */}
            <div className="text-sm flex flex-wrap gap-y-0.5">
              {personal.links.map((link, i, arr) => (
                <span key={i}>
                  <a href={link.url} className="hover:underline">{link.label}</a>
                  {i < arr.length - 1 && <BulletPoint />}
                </span>
              ))}
            </div>
          </div>
          
          {/* Profile Photo */}
          <div className="w-24 h-24 rounded-full border-2 border-black overflow-hidden flex items-center justify-center flex-shrink-0 ml-4">
             <img src={personal.photoUrl} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </header>

        {/* --- PROFILE SUMMARY --- */}
        <SectionTitle title="Profile Summary" />
        <ul className="list-disc ml-5 text-sm mb-4">
          <li>{summary}</li>
        </ul>

        {/* --- WORK EXPERIENCE --- */}
        <SectionTitle title="Work Experience" />
        <div className="text-sm">
          {experience.map((exp, idx) => (
            <div key={idx} className="mb-2">
              <div className="flex justify-between font-bold">
                <span>• {exp.role}</span>
                <span>{exp.duration}</span>
              </div>
              <div className="ml-4 italic">{exp.details}</div>
            </div>
          ))}
        </div>

        {/* --- PROJECTS --- */}
        <SectionTitle title="Projects" />
        <div className="text-sm">
          {projects.map((proj, idx) => (
            <div key={idx} className="mb-3">
              <div className="flex justify-between items-start font-bold">
                <span>• {proj.name}</span>
                <div className="flex gap-4 text-xs">
                  {proj.link && <a href="#" className="hover:underline">{proj.link}</a>}
                  {proj.github && <a href="#" className="hover:underline">{proj.github}</a>}
                </div>
              </div>
              <div className="ml-4">
                <div className="italic mb-1">{proj.description}</div>
                <div className="text-xs"><span className="font-bold">Technologies:</span> {proj.technologies}</div>
              </div>
            </div>
          ))}
        </div>

        {/* --- TECHNICAL SKILLS --- */}
        <SectionTitle title="Technical Skills" />
        <div className="text-sm">
          <div className="mb-2">
            <span className="font-bold mb-2 block">• Technologies:</span>
            <div className="ml-4 flex flex-wrap gap-1.5">
              {technicalSkills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-block px-2 py-0.5 bg-gray-200 border border-gray-400 rounded-full text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* --- LANGUAGES --- */}
        <SectionTitle title="Languages" />
        <div className="text-sm">
          <div className="mb-1">
            <span className="font-bold">• Languages: </span>
            <span>{languages.join(", ")}</span>
          </div>
        </div>

        {/* --- EDUCATION --- */}
        <SectionTitle title="Education" />
        <div className="text-sm">
          {education.map((edu, idx) => (
            <div key={idx} className="mb-2">
              <div className="flex justify-between font-bold">
                <span>• {edu.level}</span>
                <span>({edu.year})</span>
              </div>
              <div className="ml-4">
                <div>{edu.institution}</div>
                <div>{edu.score}</div>
              </div>
            </div>
          ))}
        </div>

        {/* --- CERTIFICATIONS --- */}
        <SectionTitle title="Certifications" />
        <div className="text-sm">
          {certifications.map((cert, idx) => (
            <div key={idx} className="mb-1">
              <span className="font-bold">• {cert}</span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Resume5;