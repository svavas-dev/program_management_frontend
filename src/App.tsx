// @/App.tsx

import React, { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout/layout";
import { routes } from "@/config/routes";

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

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pbl-green-main"></div>
  </div>
);

export const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path={routes.dashboard} element={<OverviewDashboard />} />
            <Route path={routes.projects} element={<ProjectsList />} />
            <Route path={routes.projectDetail} element={<ProjectDetail />} />
            <Route path={routes.faculty} element={<FacultyEngagement />} />
            <Route path={routes.outcomes} element={<OutcomeAssessment />} />
            <Route path={routes.outcomeDetail} element={<OutcomeDetail />} />
            <Route path={routes.students} element={<StudentsList />} />
            <Route path={routes.achievements} element={<AchievementsList />} />
            <Route path={routes.profile} element={<ProfilePage />} />
            <Route path={routes.settings} element={<SettingsPage />} />
            <Route path={routes.notifications} element={<NotificationsPage />} />
            <Route path={routes.superAdmin} element={<SuperAdminDashboard />} />
            <Route path="*" element={<OverviewDashboard />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
};

export default App;
