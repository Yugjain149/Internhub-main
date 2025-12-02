import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { AuthProvider } from './stores/authContext';
import { UIProvider } from './stores/uiContext';

// pages
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import CandidateDashboard from './pages/candidate/Dashboard';
import Profile from './pages/candidate/Profile';
import ResumePage from './pages/candidate/ResumeBuilder';
import AppliedJobs from './pages/candidate/AppliedJobs';
import CandidateAnalytics from './pages/candidate/Analytics';
import EmployerDashboard from './pages/employer/Dashboard';
import JobCreate from './pages/employer/JobCreate';
import JobEdit from './pages/employer/JobEdit';
import Applicants from './pages/employer/Applicants';
import MyJobs from './pages/employer/MyJobs';
import EmployerAnalytics from './pages/employer/Analytics';
import EmployerProfile from './pages/employer/Profile';
import AdminDashboard from './pages/admin/AdminDashboard';
import Users from './pages/admin/Users';
import JobsAdmin from './pages/admin/Jobs';
import Analytics from './pages/admin/Analytics';
import Reports from './pages/admin/Reports';
import JobListPage from './pages/jobs/JobListPage';
import JobDetail from './pages/jobs/JobDetail';
import ChatPage from './pages/candidate/chatpage';
import EmployerChatPage from './pages/employer/ChatPage';
import NotFound from './pages/NotFound';
import LandingPage from './pages/LandingPage';
import About from './pages/about';
import Contact from './pages/contact';


// Layout component to conditionally show Navbar and Footer
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

    // Routes where Navbar and Footer should be hidden
  const hideLayoutRoutes = [
    // Candidate routes
    '/candidate/dashboard',
    '/candidate/profile',
    '/candidate/resume',
    '/candidate/applied',
    '/candidate/analytics',
    '/candidate/chat',
    // Employer routes
    '/employer/dashboard',
    '/employer/jobs',
    '/employer/jobs/create',
    '/employer/jobs/edit',
    '/employer/applicants',
    '/employer/analytics',
    '/employer/chat',
    '/employer/profile',
    // Admin routes
    '/admin',          // this covers /admin
    '/admin/users',    // explicitly hide /admin/users
    '/admin/jobs',     // explicitly hide /admin/jobs
    '/admin/analytics', // explicitly hide /admin/analytics
    '/admin/reports',  // explicitly hide /admin/reports

    // Chat route
    '/chat',
  ];

  // Check if current path matches any hideLayout route
  const hideLayout = hideLayoutRoutes.some(route =>
    location.pathname.startsWith(route)
  );

  return (
    <>
      {!hideLayout && <Navbar />}
      {children}
      {!hideLayout && <Footer />}
    </>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <UIProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            reverseOrder={false}
            gutter={8}
            toastOptions={{
              duration: 4000,
              style: {
                borderRadius: '12px',
                background: '#fff',
                color: '#333',
                padding: '16px 20px',
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
                maxWidth: '500px',
              },
              success: {
                iconTheme: {
                  primary: '#10B981',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#fff',
                },
              },
            }}
          />
          <div className="min-h-screen flex flex-col">
            <Layout>
              <main className="flex-1">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />

                  {/* Candidate Routes */}
                  <Route path="/candidate/dashboard" element={<CandidateDashboard />} />
                  <Route path="/candidate/profile" element={<Profile />} />
                  <Route path="/candidate/resume" element={<ResumePage />} />
                  <Route path="/candidate/applied" element={<AppliedJobs />} />
                  <Route path="/candidate/analytics" element={<CandidateAnalytics />} />
                  <Route path="/candidate/chat" element={<ChatPage />} />

                  {/* Employer Routes */}
                  <Route path="/employer/dashboard" element={<EmployerDashboard />} />
                  <Route path="/employer/jobs" element={<MyJobs />} />
                  <Route path="/employer/jobs/create" element={<JobCreate />} />
                  <Route path="/employer/jobs/edit/:id" element={<JobEdit />} />
                  <Route path="/employer/applicants" element={<Applicants />} />
                  <Route path="/employer/analytics" element={<EmployerAnalytics />} />
                  <Route path="/employer/chat" element={<EmployerChatPage />} />
                  <Route path="/employer/profile" element={<EmployerProfile />} />

                  {/* Admin Routes */}
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/users" element={<Users />} />
                  <Route path="/admin/jobs" element={<JobsAdmin />} />
                  <Route path="/admin/analytics" element={<Analytics />} />
                  <Route path="/admin/reports" element={<Reports />} />

                  {/* Job Pages */}
                  <Route path="/jobs" element={<JobListPage />} />
                  <Route path="/jobs/:id" element={<JobDetail />} />

                  {/* Static Pages */}
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />

                  {/* Chat */}
                  <Route path="/chat" element={<ChatPage />} />

                  {/* 404 Page */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </Layout>
          </div>
        </BrowserRouter>
      </UIProvider>
    </AuthProvider>
  );
};

export default App;
