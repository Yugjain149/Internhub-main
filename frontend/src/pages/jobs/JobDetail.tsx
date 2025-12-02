import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import {
  Briefcase,
  MapPin,
  DollarSign,
  Calendar,
  Clock,
  Users,
  Building2,
  CheckCircle,
  Star,
  Share2,
  Bookmark,
  ArrowLeft,
  Send,
} from 'lucide-react';
import { getJob, applyToJob } from '../../services/jobs';
import { showSuccessToast, showErrorToast, showLoadingToast } from '../../utils/toast';

interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary?: {
    min: number;
    max: number;
  };
  experience?: string;
  description: string;
  responsibilities?: string[];
  requirements?: string[];
  skills?: string[];
  status: string;
  postedAt: string;
  deadline?: string;
  applicants?: unknown[];
  employerId?: {
    companyInfo?: {
      description?: string;
    };
  };
}

const JobDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationData, setApplicationData] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: '',
    resume: null as File | null,
  });

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      const response = await getJob(id!);
      setJob(response);
    } catch (error) {
      console.error('Error fetching job details:', error);
      showErrorToast('Failed to load job details');
      // Navigate back if job not found
      setTimeout(() => navigate(-1), 2000);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchJobDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setApplicationData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setApplicationData((prev) => ({ ...prev, resume: e.target.files![0] }));
    }
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    showLoadingToast('Submitting application...');

    try {
      // In a real application, you would upload the resume first
      // and get a URL, then submit with the URL
      await applyToJob(id!, {
        coverLetter: applicationData.coverLetter,
        // resumeUrl: uploadedResumeUrl // This would come from file upload
      });

      showSuccessToast('Application submitted successfully! 🎉');
      setShowApplicationModal(false);
      // Refresh job details to update applicant count
      fetchJobDetails();
    } catch (error) {
      console.error('Error submitting application:', error);
      showErrorToast(error instanceof Error ? error.message : 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Loading job details...</h3>
          <p className="text-gray-600 dark:text-gray-400">Please wait</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Job not found</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">The job you're looking for doesn't exist</p>
          <Button onClick={() => navigate(-1)}>Go Back</Button>
        </div>
      </div>
    );
  }

  // Format salary display
  const salaryDisplay = job.salary 
    ? `₹${(job.salary.min / 100000).toFixed(1)}-${(job.salary.max / 100000).toFixed(1)} LPA`
    : 'Not specified';

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <div className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Button
            variant="ghost"
            icon={<ArrowLeft className="w-4 h-4" />}
            onClick={() => navigate(-1)}
            className="mb-6"
          >
            Back to Jobs
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-secondary-100 dark:from-primary-900/30 dark:to-secondary-900/30 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                      🏢
                    </div>
                    <div className="flex-1">
                      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        {job.title}
                      </h1>
                      <p className="text-xl text-primary-600 dark:text-primary-400 mb-4">
                        {job.company}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <Badge variant="primary">{job.type}</Badge>
                        <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                          <DollarSign className="w-4 h-4" />
                          {salaryDisplay}
                        </span>
                        {job.experience && (
                          <span className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                            <Briefcase className="w-4 h-4" />
                            {job.experience}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" icon={<Share2 className="w-4 h-4" />}>
                        Share
                      </Button>
                      <Button variant="ghost" size="sm" icon={<Bookmark className="w-4 h-4" />}>
                        Save
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl mb-6">
                    <div className="text-center">
                      <Calendar className="w-5 h-5 text-gray-600 dark:text-gray-400 mx-auto mb-1" />
                      <div className="text-sm text-gray-600 dark:text-gray-400">Posted</div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {new Date(job.postedAt).toLocaleDateString('en-GB')}
                      </div>
                    </div>
                    {job.deadline && (
                      <div className="text-center">
                        <Clock className="w-5 h-5 text-gray-600 dark:text-gray-400 mx-auto mb-1" />
                        <div className="text-sm text-gray-600 dark:text-gray-400">Deadline</div>
                        <div className="font-semibold text-gray-900 dark:text-white">
                          {new Date(job.deadline).toLocaleDateString('en-GB')}
                        </div>
                      </div>
                    )}
                    <div className="text-center">
                      <Users className="w-5 h-5 text-gray-600 dark:text-gray-400 mx-auto mb-1" />
                      <div className="text-sm text-gray-600 dark:text-gray-400">Applicants</div>
                      <div className="font-semibold text-gray-900 dark:text-white">{job.applicants?.length || 0}</div>
                    </div>
                    <div className="text-center">
                      <Star className="w-5 h-5 text-gray-600 dark:text-gray-400 mx-auto mb-1" />
                      <div className="text-sm text-gray-600 dark:text-gray-400">Status</div>
                      <div className="font-semibold text-gray-900 dark:text-white capitalize">{job.status}</div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        Job Description
                      </h2>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {job.description}
                      </p>
                    </div>

                    {job.responsibilities && job.responsibilities.length > 0 && (
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                          Key Responsibilities
                        </h2>
                        <ul className="space-y-2">
                          {job.responsibilities.map((item: string, index: number) => (
                            <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                              <CheckCircle className="w-5 h-5 text-success-600 flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {job.requirements && job.requirements.length > 0 && (
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                          Requirements
                        </h2>
                        <ul className="space-y-2">
                          {job.requirements.map((item: string, index: number) => (
                            <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                              <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {job.skills && job.skills.length > 0 && (
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                          Required Skills
                        </h2>
                        <div className="flex flex-wrap gap-2">
                          {job.skills.map((skill: string, index: number) => (
                            <Badge key={index} variant="info">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Building2 className="w-6 h-6" />
                    About {job.company}
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300">
                    {job.employerId?.companyInfo?.description || 'Company information not available'}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="sticky top-4">
                <CardContent className="p-6">
                  <Button
                    variant="primary"
                    className="w-full mb-3"
                    icon={<Send className="w-4 h-4" />}
                    onClick={() => setShowApplicationModal(true)}
                  >
                    Apply Now
                  </Button>
                  <Button variant="outline" className="w-full" icon={<Bookmark className="w-4 h-4" />}>
                    Save for Later
                  </Button>
                </CardContent>
              </Card>


            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showApplicationModal}
        onClose={() => setShowApplicationModal(false)}
        title="Apply for this Job"
        size="lg"
      >
        <form onSubmit={handleSubmitApplication} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              name="name"
              value={applicationData.name}
              onChange={handleInputChange}
              required
              placeholder="John Doe"
            />
            <Input
              label="Email"
              name="email"
              type="email"
              value={applicationData.email}
              onChange={handleInputChange}
              required
              placeholder="john@example.com"
            />
          </div>
          <Input
            label="Phone Number"
            name="phone"
            type="tel"
            value={applicationData.phone}
            onChange={handleInputChange}
            required
            placeholder="+91 98765 43210"
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Cover Letter
            </label>
            <textarea
              name="coverLetter"
              value={applicationData.coverLetter}
              onChange={handleInputChange}
              rows={6}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
              placeholder="Tell us why you're a great fit for this role..."
              required
            />
          </div>
          <div>
            <label htmlFor="resume-upload" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Upload Resume (PDF)
            </label>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              aria-label="Upload resume PDF file"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              required
            />
          </div>
          <div className="flex gap-3">
            <Button 
              type="submit" 
              variant="primary" 
              className="flex-1" 
              icon={<Send className="w-4 h-4" />}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Application'}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setShowApplicationModal(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default JobDetailPage;
