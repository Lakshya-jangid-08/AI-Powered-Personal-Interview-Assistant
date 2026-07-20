import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { PublicRoute } from '@/routes/PublicRoute';
import { HomePage } from '@/pages/home/HomePage';
import { FutureFeaturePage } from '@/pages/future-feature/FutureFeaturePage';
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '@/pages/auth/ResetPasswordPage';
import { DashboardPage } from '@/pages/dashboard/DashboardPage';
import { InterviewListPage } from '@/pages/interview/InterviewListPage';
import { CreateInterviewPage } from '@/pages/interview/CreateInterviewPage';
import { InterviewDetailsPage } from '@/pages/interview/InterviewDetailsPage';
import { InterviewSessionPage } from '@/pages/interview/InterviewSessionPage';
import { AIFeedbackPage } from '@/pages/interview/AIFeedbackPage';
import { AnalyticsPage } from '@/pages/analytics/AnalyticsPage';
import { ProfilePage } from '@/pages/profile/ProfilePage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="future-feature" element={<FutureFeaturePage />} />
      </Route>

      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
          <Route path="reset-password" element={<ResetPasswordPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="interviews" element={<InterviewListPage />} />
          <Route path="interview/create" element={<CreateInterviewPage />} />
          <Route path="interviews/:id" element={<InterviewDetailsPage />} />
          <Route path="interviews/:id/session" element={<InterviewSessionPage />} />
          <Route path="interviews/:id/feedback" element={<AIFeedbackPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
    </Routes>
  );
}