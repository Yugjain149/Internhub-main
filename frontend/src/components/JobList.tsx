import type { Job } from './JobCard';
import JobCard from './JobCard';

interface JobListProps {
  jobs: Job[];
  variant?: 'default' | 'compact';
  onApply?: (jobId: string) => Promise<void>;
  onSave?: (jobId: string) => Promise<void>;
  appliedJobs?: Set<string>;
  savedJobs?: Set<string>;
  loading?: boolean;
  error?: string;
  emptyMessage?: string;
}

const JobList: React.FC<JobListProps> = ({
  jobs,
  variant = 'default',
  onApply,
  onSave,
  appliedJobs = new Set(),
  savedJobs = new Set(),
  loading = false,
  error,
  emptyMessage = 'No jobs found',
}) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, index) => (
          <div
            key={index}
            className="card animate-pulse"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
              <div className="flex-1">
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="mt-2 h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="mt-4 flex gap-2">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="card p-6 text-center">
        <div className="text-red-600 dark:text-red-400 mb-2">Error loading jobs</div>
        <div className="text-gray-500 dark:text-gray-400 text-sm">{error}</div>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="card p-6 text-center">
        <div className="text-gray-500 dark:text-gray-400">{emptyMessage}</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          variant={variant}
          applied={appliedJobs.has(job.id)}
          saved={savedJobs.has(job.id)}
          onApply={onApply ? () => onApply(job.id) : undefined}
          onSave={onSave ? () => onSave(job.id) : undefined}
        />
      ))}
    </div>
  );
};

export default JobList;
