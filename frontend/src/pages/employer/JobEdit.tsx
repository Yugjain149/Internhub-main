import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import {
  Briefcase,
  MapPin,
  DollarSign,
  Users,
  Calendar,
  FileText,
  Save,
  Eye,
  Plus,
  X,
  Building2,
  ArrowLeft,
  Loader,
} from 'lucide-react';
import EmployerDashboardLayout from './EmployerDashboardLayout';
import { getJob, updateJob } from '../../services/jobs';
import { showSuccessToast, showErrorToast, showLoadingToast } from '../../utils/toast';
import ROUTES from '../../utils/routes';

const JobEdit: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [jobData, setJobData] = useState({
    title: '',
    company: '',
    location: '',
    type: 'full-time',
    category: '',
    experience: '',
    salary: {
      min: '',
      max: '',
      currency: 'INR',
    },
    description: '',
    requirements: '',
    responsibilities: '',
    benefits: '',
    openings: '1',
    deadline: '',
  });
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState('');

  // Fetch job data
  useEffect(() => {
    if (id) {
      fetchJobData();
    }
  }, [id]);

  const fetchJobData = async () => {
    try {
      setIsLoading(true);
      const job = await getJob(id!);
      
      // Parse salary from different formats
      let salaryMin = '';
      let salaryMax = '';
      if (job.salary) {
        // Check if salary is a string format like "₹5-8 LPA"
        if (typeof job.salary === 'string') {
          const salaryMatch = job.salary.match(/₹?([\d.]+)-([\d.]+)/);
          if (salaryMatch) {
            salaryMin = (parseFloat(salaryMatch[1]) * 100000).toString();
            salaryMax = (parseFloat(salaryMatch[2]) * 100000).toString();
          }
        }
        // Check if salary is an object with min/max properties
        else if (typeof job.salary === 'object' && job.salary !== null) {
          const salaryObj = job.salary as any;
          salaryMin = salaryObj.min ? salaryObj.min.toString() : '';
          salaryMax = salaryObj.max ? salaryObj.max.toString() : '';
        }
      }

      // Parse deadline
      let deadline = '';
      if (job.deadline) {
        const date = new Date(job.deadline);
        deadline = date.toISOString().split('T')[0];
      }

      setJobData({
        title: job.title || '',
        company: job.company || '',
        location: job.location || '',
        type: job.type || 'full-time',
        category: job.category || '',
        experience: job.experience || '',
        salary: {
          min: salaryMin,
          max: salaryMax,
          currency: 'INR',
        },
        description: job.description || '',
        requirements: Array.isArray(job.requirements) ? job.requirements.join('\n') : '',
        responsibilities: Array.isArray(job.responsibilities) ? job.responsibilities.join('\n') : '',
        benefits: '',
        openings: '1',
        deadline: deadline,
      });

      setSkills(job.skills || []);
    } catch (error: any) {
      console.error('Error fetching job:', error);
      showErrorToast('Failed to load job data');
      navigate(ROUTES.EMPLOYER.JOBS);
    } finally {
      setIsLoading(false);
    }
  };

  const steps = [
    { id: 1, title: 'Basic Info', icon: Briefcase },
    { id: 2, title: 'Details', icon: FileText },
    { id: 3, title: 'Requirements', icon: Users },
    { id: 4, title: 'Review', icon: Eye },
  ];

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setJobData({
        ...jobData,
        [parent]: {
          ...(jobData[parent as keyof typeof jobData] as any),
          [child]: value,
        },
      });
    } else {
      setJobData({ ...jobData, [name]: value });
    }
  };

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    showLoadingToast('Updating job posting...');

    try {
      // Convert requirements, responsibilities to array
      const requirementsArray = jobData.requirements
        .split('\n')
        .map((r) => r.trim())
        .filter((r) => r && r !== '•' && r.length > 0);

      const responsibilitiesArray = jobData.responsibilities
        .split('\n')
        .map((r) => r.trim())
        .filter((r) => r && r !== '•' && r.length > 0);

      // Format salary as string (e.g., "₹5-8 LPA")
      const salaryString = jobData.salary.min && jobData.salary.max
        ? `₹${(parseInt(jobData.salary.min) / 100000).toFixed(1)}-${(parseInt(jobData.salary.max) / 100000).toFixed(1)} LPA`
        : undefined;

      // Prepare payload
      const payload = {
        title: jobData.title,
        company: jobData.company,
        location: jobData.location,
        type: jobData.type,
        category: jobData.category || 'Technology',
        description: jobData.description,
        requirements: requirementsArray,
        responsibilities: responsibilitiesArray,
        skills: skills,
        salary: salaryString,
        experience: jobData.experience,
        deadline: jobData.deadline || undefined,
      };

      // Submit to API
      await updateJob(id!, payload);

      // Dismiss loading toast
      showSuccessToast('Job updated successfully! 🎉');
      
      // Navigate to My Jobs page
      setTimeout(() => {
        navigate(ROUTES.EMPLOYER.JOBS);
      }, 1000);
    } catch (error: any) {
      console.error('Error updating job:', error);
      showErrorToast(error.message || 'Failed to update job. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <EmployerDashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <Loader className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
            <p className="text-lg text-gray-600 dark:text-gray-400">Loading job data...</p>
          </div>
        </div>
      </EmployerDashboardLayout>
    );
  }

  return (
    <EmployerDashboardLayout>
      <div className="space-y-6">
        {/* Enhanced Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-2xl shadow-xl p-8">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-48 h-48 bg-white opacity-5 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 flex items-center gap-4">
            <Button 
              variant="ghost" 
              icon={<ArrowLeft className="w-4 h-4" />} 
              onClick={() => navigate(ROUTES.EMPLOYER.JOBS)}
              className="text-white hover:bg-white/20 border-white/30"
            >
              Back
            </Button>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Edit Job Posting</h1>
                <p className="text-blue-100 text-sm">Update the job details</p>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Step Progress */}
        <div className="flex gap-3">
          {steps.map((step) => {
            const StepIcon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            
            return (
              <React.Fragment key={step.id}>
                <div
                  className={`flex-1 flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300 ${
                    isActive
                      ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 shadow-lg scale-105'
                      : isCompleted
                      ? 'border-green-500 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20'
                      : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-md transition-all ${
                      isActive
                        ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white scale-110'
                        : isCompleted
                        ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    <StepIcon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className={`font-bold block text-sm ${isActive || isCompleted ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                      {step.title}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Step {step.id} of {steps.length}
                    </span>
                  </div>
                  {isCompleted && (
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* Enhanced Form Card */}
        <Card className="border-0 shadow-xl">
          <CardContent className="p-8">
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Basic Information</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Job Title"
                    name="title"
                    value={jobData.title}
                    onChange={handleInputChange}
                    placeholder="e.g. Senior React Developer"
                    required
                  />
                  <Input
                    label="Company Name"
                    name="company"
                    value={jobData.company}
                    onChange={handleInputChange}
                    placeholder="e.g. Tech Corp"
                    required
                  />
                  <Input
                    label="Location"
                    name="location"
                    value={jobData.location}
                    onChange={handleInputChange}
                    placeholder="e.g. Mumbai, Maharashtra"
                    icon={<MapPin className="w-4 h-4" />}
                    required
                  />
                  <div>
                    <label htmlFor="job-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Job Type
                    </label>
                    <select
                      id="job-type"
                      name="type"
                      value={jobData.type}
                      onChange={handleInputChange}
                      aria-label="Job Type"
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="full-time">Full-time</option>
                      <option value="part-time">Part-time</option>
                      <option value="contract">Contract</option>
                      <option value="internship">Internship</option>
                    </select>
                  </div>
                  <Input
                    label="Job Category"
                    name="category"
                    value={jobData.category}
                    onChange={handleInputChange}
                    placeholder="e.g. Technology, Marketing, Finance"
                    required
                  />
                  <Input
                    label="Experience Required"
                    name="experience"
                    value={jobData.experience}
                    onChange={handleInputChange}
                    placeholder="e.g. 2-4 years"
                  />
                  <Input
                    label="Number of Openings"
                    name="openings"
                    type="number"
                    value={jobData.openings}
                    onChange={handleInputChange}
                    min="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Salary Range (Per Annum)
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      name="salary.min"
                      value={jobData.salary.min}
                      onChange={handleInputChange}
                      placeholder="Min (e.g. 500000)"
                      icon={<DollarSign className="w-4 h-4" />}
                    />
                    <Input
                      name="salary.max"
                      value={jobData.salary.max}
                      onChange={handleInputChange}
                      placeholder="Max (e.g. 800000)"
                      icon={<DollarSign className="w-4 h-4" />}
                    />
                  </div>
                </div>
                <Input
                  label="Application Deadline"
                  name="deadline"
                  type="date"
                  value={jobData.deadline}
                  onChange={handleInputChange}
                  icon={<Calendar className="w-4 h-4" />}
                />
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Job Details</h2>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Job Description
                  </label>
                  <textarea
                    name="description"
                    value={jobData.description}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                    placeholder="Describe the role, team, and what makes this opportunity exciting..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Key Responsibilities
                  </label>
                  <textarea
                    name="responsibilities"
                    value={jobData.responsibilities}
                    onChange={handleInputChange}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                    placeholder="• Lead development of new features
• Collaborate with cross-functional teams
• Mentor junior developers"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Benefits & Perks
                  </label>
                  <textarea
                    name="benefits"
                    value={jobData.benefits}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                    placeholder="• Health insurance
• Flexible work hours
• Remote work options"
                  />
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Requirements</h2>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Qualifications & Requirements
                  </label>
                  <textarea
                    name="requirements"
                    value={jobData.requirements}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                    placeholder="• Bachelor's degree in Computer Science or related field
• 2+ years of experience with React
• Strong understanding of JavaScript/TypeScript"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Required Skills
                  </label>
                  <div className="flex gap-2 mb-3">
                    <Input
                      placeholder="Add a skill (e.g. React, Node.js)"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                    />
                    <Button onClick={handleAddSkill} icon={<Plus className="w-4 h-4" />}>
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <Badge key={index} variant="primary" className="flex items-center gap-1">
                        {skill}
                        <button 
                          onClick={() => handleRemoveSkill(skill)} 
                          className="ml-1 hover:text-danger-600"
                          aria-label={`Remove ${skill} skill`}
                          title={`Remove ${skill}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Review & Update</h2>
                </div>
                <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20 p-8 rounded-2xl border-2 border-blue-200 dark:border-blue-800 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{jobData.title}</h3>
                  <p className="text-lg text-primary-600 dark:text-primary-400 mb-4">{jobData.company}</p>
                  <div className="flex flex-wrap gap-4 mb-4">
                    <Badge variant="primary">{jobData.type}</Badge>
                    <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                      <MapPin className="w-4 h-4" />
                      {jobData.location}
                    </span>
                    <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                      <DollarSign className="w-4 h-4" />
                      ₹{jobData.salary.min} - ₹{jobData.salary.max}
                    </span>
                    <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                      <Users className="w-4 h-4" />
                      {jobData.openings} openings
                    </span>
                  </div>
                  <div className="space-y-4 text-gray-700 dark:text-gray-300">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Description</h4>
                      <p className="whitespace-pre-line">{jobData.description}</p>
                    </div>
                    {skills.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Required Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {skills.map((skill, index) => (
                            <Badge key={index} variant="info">{skill}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Enhanced Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 1}
                icon={<ArrowLeft className="w-4 h-4" />}
                className="px-8 py-3 rounded-xl font-bold text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </Button>
              {currentStep < 4 ? (
                <Button 
                  variant="primary" 
                  onClick={handleNext}
                  className="px-8 py-3 rounded-xl font-bold text-base bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg"
                >
                  Next Step →
                </Button>
              ) : (
                <Button 
                  variant="success" 
                  onClick={handleSubmit} 
                  disabled={isSubmitting}
                  icon={<Save className="w-4 h-4" />}
                  className="px-8 py-3 rounded-xl font-bold text-base bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Updating...' : 'Update Job'}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </EmployerDashboardLayout>
  );
};

export default JobEdit;
