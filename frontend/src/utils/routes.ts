const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  CANDIDATE: {
    DASHBOARD: '/candidate/dashboard',
    PROFILE: '/candidate/profile',
    RESUME: '/candidate/resume',
    JOBS: '/candidate/jobs',
    APPLICATIONS: '/candidate/applications',
    CHAT: '/candidate/chat',
  },
  EMPLOYER: {
    DASHBOARD: '/employer/dashboard',
    PROFILE: '/employer/profile',
    JOBS: '/employer/jobs',
    CREATE_JOB: '/employer/jobs/create',
    EDIT_JOB: (id: string) => `/employer/jobs/edit/${id}`,
    APPLICANTS: '/employer/applicants',
    ANALYTICS: '/employer/analytics',
    CHAT: '/employer/chat',
  },
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    USERS: '/admin/users',
    JOBS: '/admin/jobs',
  },
} as const;

export default ROUTES;