import { Link } from 'react-router-dom';
import { Building2, MapPin, Clock, DollarSign, BadgeCheck, BookmarkPlus, Send } from 'lucide-react';

interface Salary {
  min: number;
  max: number;
  currency: string;
}

export interface Job {
  id: string;
  title: string;
  company: {
    id: string;
    name: string;
    logo?: string;
    verified?: boolean;
  };
  location: {
    city: string;
    state?: string;
    country: string;
    remote?: boolean;
  };
  salary?: Salary;
  employmentType: string;
  experience?: {
    min: number;
    max: number;
  };
  skills: string[];
  description: string;
  deadline?: string;
  createdAt: string;
  status?: 'open' | 'closed' | 'draft';
}

interface JobCardProps {
  job: Job;
  variant?: 'default' | 'compact';
  applied?: boolean;
  saved?: boolean;
  onApply?: () => void;
  onSave?: () => void;
  className?: string;
}

const formatSalary = (salary: Salary) => {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: salary.currency,
    maximumFractionDigits: 0,
  });
  return `${formatter.format(salary.min)} - ${formatter.format(salary.max)}`;
};

const JobCard: React.FC<JobCardProps> = ({
  job,
  variant = 'default',
  applied = false,
  saved = false,
  onApply,
  onSave,
  className = '',
}) => {
  const isExpired = job.deadline ? new Date(job.deadline) < new Date() : false;
  const daysLeft = job.deadline
    ? Math.ceil((new Date(job.deadline).getTime() - new Date().getTime()) / (1000 * 3600 * 24))
    : null;

  return (
    <div
      className={`card transition-all duration-200 hover:shadow-md ${
        variant === 'compact' ? 'p-4' : 'p-6'
      } ${className}`}
    >
      <div className="flex items-start gap-4">
        {/* Company Logo */}
        <div className="flex-shrink-0">
          <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
            {job.company.logo ? (
              <img src={job.company.logo} alt={job.company.name} className="w-8 h-8 object-contain" />
            ) : (
              <Building2 className="w-6 h-6 text-gray-400" />
            )}
          </div>
        </div>

        {/* Job Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Link
                to={`/jobs/${job.id}`}
                className="text-lg font-semibold text-gray-900 dark:text-white hover:text-primary truncate block"
              >
                {job.title}
              </Link>
              <div className="mt-1 flex items-center text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center">
                  {job.company.name}
                  {job.company.verified && (
                    <BadgeCheck className="ml-1 w-4 h-4 text-primary" />
                  )}
                </span>
              </div>
            </div>
            {variant === 'default' && (
              <div className="flex-shrink-0 flex items-center gap-2">
                {onSave && (
                  <button
                    onClick={onSave}
                    className={`p-2 rounded-full ${
                      saved
                        ? 'text-primary bg-primary-50 dark:bg-primary-900/20'
                        : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                    }`}
                  >
                    <BookmarkPlus className="w-5 h-5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Job Metadata */}
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              <span>
                {job.location.city}
                {job.location.remote && ' (Remote Available)'}
              </span>
            </div>
            {job.salary && (
              <div className="flex items-center gap-1.5">
                <DollarSign className="w-4 h-4" />
                <span>{formatSalary(job.salary)}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{job.employmentType}</span>
            </div>
          </div>

          {variant === 'default' && (
            <>
              {/* Skills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {job.skills.slice(0, 4).map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
                  >
                    {skill}
                  </span>
                ))}
                {job.skills.length > 4 && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                    +{job.skills.length - 4} more
                  </span>
                )}
              </div>

              {/* Application Status & Actions */}
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center text-sm">
                  {daysLeft !== null && (
                    <span
                      className={`${
                        isExpired
                          ? 'text-red-600 dark:text-red-400'
                          : daysLeft <= 3
                          ? 'text-yellow-600 dark:text-yellow-400'
                          : 'text-gray-500 dark:text-gray-400'
                      }`}
                    >
                      {isExpired
                        ? 'Expired'
                        : daysLeft === 0
                        ? 'Last day to apply'
                        : `${daysLeft} days left`}
                    </span>
                  )}
                </div>
                {onApply && (
                  <button
                    onClick={onApply}
                    disabled={applied || isExpired}
                    className={`btn btn-primary py-3 px-6 flex items-center gap-2 ${
                      applied
                        ? 'bg-green-600 hover:bg-green-700'
                        : isExpired
                        ? 'opacity-50 cursor-not-allowed'
                        : ''
                    }`}
                  >
                    {applied ? (
                      <>
                        <BadgeCheck className="w-4 h-4" />
                        Applied
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Apply Now
                      </>
                    )}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobCard;
