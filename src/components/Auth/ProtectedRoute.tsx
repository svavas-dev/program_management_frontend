import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { routes } from '@/config/routes';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to the login page, but save the current location they were trying to go to
    return <Navigate to={routes.login} state={{ from: location }} replace />;
  }

  if (allowedRoles && role && !allowedRoles.includes(role)) {
    // Role not authorized, redirect to their respective dashboard
    if (role === 'coordinator') {
      return <Navigate to={routes.coordinatorDashboard} replace />;
    } else if (role === 'moderator') {
      return <Navigate to={routes.moderatorDashboard} replace />;
    } else if (role === 'superadmin') {
      return <Navigate to={routes.superAdmin} replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;
