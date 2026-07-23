// @/App.tsx

import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "@/components/Layout/layout";
import { routes } from "@/config/routes";
import { AuthProvider } from "@/context/AuthContext";
import ProtectedRoute from "@/components/Auth/ProtectedRoute";

// Lazy-loaded pages
const OverviewDashboard = lazy(() => import("@/pages/Dashboard/overviewDashboard"));
const ProjectsList = lazy(() => import("@/pages/Projects/projectsList"));
const ProjectDetail = lazy(() => import("@/pages/Projects/projectDetail"));
const FacultyEngagement = lazy(() => import("@/pages/Faculty/facultyEngagement"));
const OutcomeAssessment = lazy(() => import("@/pages/Outcomes/outcomeAssessment"));
const OutcomeDetail = lazy(() => import("@/pages/Outcomes/outcomeDetail"));
const StudentsList = lazy(() => import("@/pages/Students/studentsList"));
const AchievementsList = lazy(() => import("@/pages/Achievements/achievementsList"));
const ProfilePage = lazy(() => import("@/pages/Profile/profilePage"));
const SettingsPage = lazy(() => import("@/pages/Settings/settingsPage"));
const NotificationsPage = lazy(() => import("@/pages/Notifications/notificationsPage"));
const SuperAdminDashboard = lazy(() => import("@/pages/SuperAdmin/superAdminDashboard"));
const LoginPage = lazy(() => import("@/pages/Auth/loginPage"));
const ModeratorDashboard = lazy(() => import("@/pages/Moderator/moderatorDashboard"));
const CoordinatorDashboard = lazy(() => import("@/pages/Coordinator/coordinatorDashboard"));

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pbl-green-main"></div>
  </div>
);

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public Routes */}
              <Route path={routes.login} element={<LoginPage />} />

              {/* Protected Routes */}
              <Route path={routes.moderatorDashboard} element={<ProtectedRoute allowedRoles={['moderator']}><ModeratorDashboard /></ProtectedRoute>} />
              <Route path={routes.coordinatorDashboard} element={<ProtectedRoute allowedRoles={['coordinator']}><CoordinatorDashboard /></ProtectedRoute>} />
              
              {/* Other Routes - using ProtectedRoute generically */}
              <Route path={routes.deanDashboard} element={<ProtectedRoute><OverviewDashboard /></ProtectedRoute>} />
              <Route path={routes.projects} element={<ProtectedRoute><ProjectsList /></ProtectedRoute>} />
              <Route path={routes.projectDetail} element={<ProtectedRoute><ProjectDetail /></ProtectedRoute>} />
              <Route path={routes.faculty} element={<ProtectedRoute><FacultyEngagement /></ProtectedRoute>} />
              <Route path={routes.outcomes} element={<ProtectedRoute><OutcomeAssessment /></ProtectedRoute>} />
              <Route path={routes.outcomeDetail} element={<ProtectedRoute><OutcomeDetail /></ProtectedRoute>} />
              <Route path={routes.students} element={<ProtectedRoute><StudentsList /></ProtectedRoute>} />
              <Route path={routes.achievements} element={<ProtectedRoute><AchievementsList /></ProtectedRoute>} />
              <Route path={routes.profile} element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
              <Route path={routes.settings} element={<ProtectedRoute><SettingsPage /></ProtectedRoute>} />
              <Route path={routes.notifications} element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
              <Route path={routes.superAdmin} element={<ProtectedRoute><SuperAdminDashboard /></ProtectedRoute>} />
              
              {/* Default Redirect */}
              <Route path="/" element={<Navigate to={routes.login} replace />} />
              <Route path="*" element={<Navigate to={routes.login} replace />} />
            </Routes>
          </Suspense>
        </Layout>
      </Router>
    </AuthProvider>
  );
};

export default App;

