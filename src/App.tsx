import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './features/auth/AuthContext';
import { ProtectedRoute } from './features/auth/ProtectedRoute';

// Public Pages
import { HomePage } from './pages/public/HomePage';
import { EmployersPage } from './pages/public/EmployersPage';
import { HowItWorksPage } from './pages/public/HowItWorksPage';
import { AboutPage } from './pages/public/AboutPage';
import { LoginPage } from './features/auth/LoginPage';
import { RegisterPage } from './features/auth/RegisterPage';
import { JobsPage } from './features/jobs/JobsPage';
import { JobDetailPage } from './features/jobs/JobDetailPage';

// Seeker Flow
import { OnboardingFlow } from './features/seeker/onboarding/OnboardingFlow';
import { SeekerLayout } from './features/seeker/dashboard/SeekerLayout';
import { SeekerDashboard } from './features/seeker/dashboard/SeekerDashboard';
import { SeekerProfilePage } from './features/seeker/dashboard/SeekerProfilePage';
import { SavedJobsPage } from './features/seeker/dashboard/SavedJobsPage';
import { AppliedJobsPage } from './features/seeker/dashboard/AppliedJobsPage';
import { ResumeBuilder } from './features/seeker/resume/ResumeBuilder';
import { VerificationPage } from './features/seeker/verification/VerificationPage';

// Employer Flow
import { EmployerLayout } from './features/employer/EmployerLayout';
import { EmployerDashboard } from './features/employer/EmployerDashboard';
import { JobPostForm } from './features/employer/JobPostForm';
import { EmployerJobsPage } from './features/employer/EmployerJobsPage';
import { ApplicantsView } from './features/employer/ApplicantsView';
import { CompanyProfilePage } from './features/employer/CompanyProfilePage';

// Admin Flow
import { AdminLayout } from './features/admin/AdminLayout';
import { AdminDashboard } from './features/admin/AdminDashboard';
import { VerificationQueue } from './features/admin/VerificationQueue';
import { JobModeration } from './features/admin/JobModeration';

// Placeholder for unbuilt pages
const Placeholder: React.FC<{ title: string }> = ({ title }) => (
  <div style={{ padding: '40px', textAlign: 'center', background: 'white', borderRadius: '12px', border: '1px solid #e2e8f0' }} className="animate-fade-in">
    <h2>{title}</h2>
    <p style={{ color: '#64748b' }}>This module is currently under development.</p>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/employers" element={<EmployersPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:id" element={<JobDetailPage />} />

          {/* Job Seeker Routes (Protected) */}
          <Route path="/onboarding" element={<ProtectedRoute role={['seeker']}><OnboardingFlow /></ProtectedRoute>} />
          
          <Route path="/dashboard" element={<ProtectedRoute role={['seeker']}><SeekerLayout /></ProtectedRoute>}>
            <Route index element={<SeekerDashboard />} />
            <Route path="profile" element={<SeekerProfilePage />} />
            <Route path="saved" element={<SavedJobsPage />} />
            <Route path="applications" element={<AppliedJobsPage />} />
            <Route path="resume" element={<ResumeBuilder />} />
            <Route path="verification" element={<VerificationPage />} />
          </Route>

          {/* Employer Routes (Protected) */}
          <Route path="/employer" element={<ProtectedRoute role={['employer']}><EmployerLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<EmployerDashboard />} />
            <Route path="jobs/new" element={<JobPostForm />} />
            <Route path="jobs" element={<EmployerJobsPage />} />
            <Route path="applicants" element={<ApplicantsView />} />
            <Route path="company" element={<CompanyProfilePage />} />
          </Route>

          {/* Admin Routes (Protected) */}
          <Route path="/admin" element={<ProtectedRoute role={['admin']}><AdminLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="verification" element={<VerificationQueue />} />
            <Route path="jobs" element={<JobModeration />} />
            <Route path="employers" element={<Placeholder title="Employer Management" />} />
            <Route path="categories" element={<Placeholder title="Category Management" />} />
            <Route path="featured" element={<Placeholder title="Featured Listings" />} />
            <Route path="analytics" element={<Placeholder title="Platform Analytics" />} />
          </Route>

          {/* Shared Protected Routes */}
          <Route path="/settings" element={<ProtectedRoute><Placeholder title="Account Settings" /></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><Placeholder title="Notifications" /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
