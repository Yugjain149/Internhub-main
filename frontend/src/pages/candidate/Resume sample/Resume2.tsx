import React from 'react';

// --- TYPES (Isse tumhara data structure strict rahega) ---
interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

interface Education {
  degree: string;
  university: string;
  period: string;
  details?: string[];
}

interface ResumeData {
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
}

interface Resume2Props {
  data?: ResumeData;
}

// --- TYPES (Legacy structure for fallback data) ---
interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

interface Education {
  degree: string;
  university: string;
  period: string;
  details?: string[];
}

interface LegacyResumeData {
  personalInfo: {
    name: string;
    address: string;
    phone: string;
    email: string;
    website: string;
    photoUrl: string; 
  };
  summary: string;
  workExperience: Experience[];
  education: Education[];
  projects: {
    name: string;
    description: string;
    technologies: string;
  }[];
  technicalSkills: string;
  languages: string;
  certifications: string[];
}

// --- DUMMY DATA (Bilkul tumhare image jaisa) ---
const defaultResumeData: LegacyResumeData = {
  personalInfo: {
    name: "BENJAMIN SHAH",
    address: "123 Anywhere St., Any City",
    phone: "123-456-7890",
    email: "hello@reallygreatsite.com",
    website: "www.reallygreatsite.com",
    // Apni photo yahan lagayein
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" 
  },
  summary: "Results-oriented Mechanical and Mechatronics Engineer seeking a challenging position to apply expertise in designing and implementing innovative solutions for complex engineering challenges. Proven track record of success in project management, problem-solving, and cross-functional collaboration. Adept at utilising cutting-edge technologies to optimise processes and enhance overall efficiency.",
  workExperience: [
    {
      role: "Mechatronics Engineer",
      company: "Borcelle Technologies",
      period: "Jan 2023 - Present",
      points: [
        "Led development of an advanced automation system, achieving a 15% increase in operational efficiency.",
        "Streamlined manufacturing processes, reducing production costs by 10%.",
        "Implemented preventive maintenance strategies, resulting in a 20% decrease in equipment downtime."
      ]
    },
    {
      role: "System Engineer",
      company: "Arrowai Industries",
      period: "Feb 2021 - Dec 2022",
      points: [
        "Designed and optimised a robotic control system, realizing a 12% performance improvement.",
        "Coordinated testing and validation, ensuring compliance with industry standards.",
        "Provided technical expertise, contributing to a 15% reduction in system failures."
      ]
    },
    {
      role: "Junior Project Engineer",
      company: "Salford & Co Manufacturing",
      period: "Mar 2020 - Jan 2021",
      points: [
        "Managed full lifecycle of a cutting-edge automation project, meeting all milestones.",
        "Conducted feasibility studies and risk assessments, mitigating potential project risks.",
        "Collaborated with clients, leading to a 25% increase in customer satisfaction."
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Mechatronics Engineering with Honours",
      university: "University of Engineering Excellence",
      period: "Aug 2016 - Oct 2019",
      details: [
        "Major in Automotive Technology.",
        "Thesis on \"Technological Advancements within the current Mechatronics Industry\"."
      ]
    },
    {
      degree: "Diploma in Mechanical Engineering",
      university: "Engineering University",
      period: "May 2014 - May 2016",
      details: [
        "Relevant coursework in Structural Design and Project Management."
      ]
    }
  ],
  projects: [
    {
      name: "Advanced Automation System",
      description: "Led development of automation system achieving 15% increase in operational efficiency",
      technologies: "PLC, SCADA, HMI, Industrial IoT"
    },
    {
      name: "Robotic Control System",
      description: "Designed and optimized robotic control system with 12% performance improvement",
      technologies: "C++, ROS, Computer Vision, Embedded Systems"
    },
    {
      name: "Manufacturing Process Optimization",
      description: "Streamlined manufacturing processes reducing production costs by 10%",
      technologies: "Six Sigma, Lean Manufacturing, Statistical Analysis"
    }
  ],
  technicalSkills: "Mechatronics System Integration, Automotive Engineering Technology, Project Management, Robotics and Automation, CAD for Mechatronics",
  languages: "English, Malay, Japanese",
  certifications: [
    "Professional Engineer (PE) License",
    "Project Management Professional (PMP)",
    "Certified Automation Professional (CAP)",
    "Six Sigma Black Belt"
  ]
};

// --- COMPONENTS ---

const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <h2 className="text-base sm:text-lg font-bold text-[#1e3a8a] uppercase border-b-2 border-[#1e3a8a] mb-2 sm:mb-3 mt-4 sm:mt-6 pb-1 tracking-wide">
    {title}
  </h2>
);

const Resume2: React.FC<Resume2Props> = ({ data }) => {
  // Use provided data or fall back to default data
  const resumeData = data ? {
    personalInfo: {
      name: data.name || "BENJAMIN SHAH",
      address: data.address || "123 Anywhere St., Any City",
      phone: data.phone || "123-456-7890",
      email: data.email || "hello@reallygreatsite.com",
      website: data.website || "www.reallygreatsite.com",
      photoUrl: data.photoUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    summary: data.summary || "Results-oriented professional seeking a challenging position to apply expertise in designing and implementing innovative solutions.",
    workExperience: data.experience ? data.experience.map(exp => ({
      role: exp.position || "",
      company: exp.company || "",
      period: exp.date || "",
      points: exp.responsibilities || []
    })) : [],
    education: data.education ? data.education.map(edu => ({
      degree: edu.degree || "",
      university: edu.institution || "",
      period: edu.date || "",
      details: edu.coursework ? [edu.coursework] : []
    })) : [],
    projects: data.projects || [],
    technicalSkills: data.skills?.computer?.join(", ") || "Various technical skills",
    languages: data.skills?.languages?.join(", ") || "English",
    certifications: data.skills?.certifications || []
  } : defaultResumeData;
  
  const { personalInfo, summary, workExperience, education, projects, technicalSkills, languages, certifications } = resumeData;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-2 sm:p-4 md:p-8 font-sans">
      {/* Mobile-optimized container */}
      <div className="bg-white w-full max-w-4xl min-h-screen shadow-lg p-4 sm:p-6 md:p-10 text-xs sm:text-sm text-gray-800 leading-relaxed">
        
        {/* HEADER - Mobile responsive */}
        <header className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Profile Image Area */}
          <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 flex-shrink-0 bg-gray-300 overflow-hidden rounded-lg sm:rounded-none">
             <img 
                src={personalInfo.photoUrl} 
                alt="Profile" 
                className="w-full h-full object-cover"
             />
          </div>

          {/* Contact Details */}
          <div className="flex-grow text-center sm:text-left">
            <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-[#1e3a8a] mb-3 md:mb-4 uppercase tracking-wider break-words">
              {personalInfo.name}
            </h1>
            
            {/* Mobile-friendly contact grid */}
            <div className="space-y-1 sm:grid sm:grid-cols-[80px_1fr] sm:gap-y-1 sm:gap-x-2 text-gray-900 font-medium">
              <div className="sm:contents">
                <span className="font-bold text-[#1e3a8a] block sm:inline">Address:</span>
                <span className="block sm:inline break-words">{personalInfo.address}</span>
              </div>
              
              <div className="sm:contents">
                <span className="font-bold text-[#1e3a8a] block sm:inline">Phone:</span>
                <span className="block sm:inline break-all">{personalInfo.phone}</span>
              </div>
              
              <div className="sm:contents">
                <span className="font-bold text-[#1e3a8a] block sm:inline">Email:</span>
                <span className="block sm:inline break-all">{personalInfo.email}</span>
              </div>
              
              <div className="sm:contents">
                <span className="font-bold text-[#1e3a8a] block sm:inline">Website:</span>
                <span className="block sm:inline break-all">{personalInfo.website}</span>
              </div>
            </div>
          </div>
        </header>

        {/* SUMMARY */}
        <section>
          <SectionHeader title="Summary" />
          <p className="text-justify leading-relaxed">
            {summary}
          </p>
        </section>

        {/* WORK EXPERIENCE */}
        <section>
          <SectionHeader title="Work Experience" />
          <div className="flex flex-col gap-4 sm:gap-6">
            {workExperience.length > 0 ? workExperience.map((job, index) => (
              <div key={index}>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2 gap-1">
                  <div className="order-1">
                    <span className="font-bold text-sm sm:text-base break-words">{job.role}, </span>
                    <span className="font-medium italic break-words">{job.company}</span>
                  </div>
                  <span className="font-bold text-gray-900 text-xs sm:text-sm order-2">{job.period}</span>
                </div>
                <ul className="list-disc ml-4 sm:ml-5 space-y-1 marker:text-black">
                  {job.points.map((point, i) => (
                    <li key={i} className="pl-1 text-justify">{point}</li>
                  ))}
                </ul>
              </div>
            )) : (
              <p className="text-gray-600 italic">No experience added yet. Fill out the experience section in the form.</p>
            )}
          </div>
        </section>

        {/* EDUCATION */}
        <section>
          <SectionHeader title="Education" />
          <div className="flex flex-col gap-4 sm:gap-5">
            {education.length > 0 ? education.map((edu, index) => (
              <div key={index}>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1 gap-1">
                  <div className="font-bold text-sm sm:text-base break-words pr-2">{edu.degree}</div>
                  <span className="font-bold text-gray-900 text-xs sm:text-sm">{edu.period}</span>
                </div>
                <div className="mb-1 break-words">{edu.university}</div>
                {edu.details && edu.details.length > 0 && (
                  <ul className="list-disc ml-4 sm:ml-5 space-y-1 marker:text-black">
                    {edu.details.map((detail, i) => (
                      <li key={i} className="pl-1 text-justify">{detail}</li>
                    ))}
                  </ul>
                )}
              </div>
            )) : (
              <p className="text-gray-600 italic">No education added yet. Fill out the education section in the form.</p>
            )}
          </div>
        </section>

        {/* PROJECTS */}
        <section>
          <SectionHeader title="Projects" />
          <div className="flex flex-col gap-3 sm:gap-4">
            {projects.length > 0 ? projects.map((project, index) => (
              <div key={index}>
                <div className="font-bold text-sm sm:text-base text-[#1e3a8a] mb-1 break-words">{project.name}</div>
                <p className="mb-1 text-justify leading-relaxed">{project.description}</p>
                <div className="text-xs sm:text-sm text-gray-700">
                  <span className="font-bold">Technologies: </span>
                  <span className="break-words">{project.technologies}</span>
                </div>
              </div>
            )) : (
              <p className="text-gray-600 italic">No projects added yet. Projects section is optional.</p>
            )}
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section>
          <SectionHeader title="Technical Skills" />
          <p className="text-justify leading-relaxed break-words">{technicalSkills}</p>
        </section>

        {/* LANGUAGES */}
        <section>
          <SectionHeader title="Languages" />
          <p className="text-justify leading-relaxed break-words">{languages}</p>
        </section>

        {/* CERTIFICATIONS */}
        <section>
          <SectionHeader title="Certifications" />
          {certifications.length > 0 ? (
            <ul className="list-disc ml-4 sm:ml-5 space-y-1 marker:text-black">
              {certifications.map((cert, index) => (
                <li key={index} className="pl-1 break-words">{cert}</li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-600 italic">No certifications added yet. Add skills with certifications type in the form.</p>
          )}
        </section>

      </div>
    </div>
  );
};

export default Resume2;