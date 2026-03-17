import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Role } from './roles';
import { useAuth } from './useAuth';

export const RequireRole = ({ roles, children }: { roles: Role[]; children: ReactNode }) => {
  const { user } = useAuth();
  const location = useLocation();
  if (!user || !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace state={{ from: location }} />;
  }
  return <>{children}</>;
};









