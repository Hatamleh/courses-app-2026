import { type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks';

interface AuthGuardProps {
  children: ReactNode;
  redirectTo?: string;
  requireAuth?: boolean;
}

/**
 * AuthGuard component that redirects users based on authentication status
 * - If requireAuth=true (default): redirects unauthenticated users to login
 * - If requireAuth=false: redirects authenticated users away from auth pages
 */
function AuthGuard({ 
  children, 
  redirectTo = '/login', 
  requireAuth = true 
}: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // If we require auth and user is not authenticated
  if (requireAuth && !isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // If we don't require auth (auth pages) and user is authenticated
  if (!requireAuth && isAuthenticated) {
    // Get the intended destination from location state, or default to courses
    const from = location.state?.from?.pathname || '/courses';
    return <Navigate to={from} replace />;
  }

  return <>{children}</>;
}

export default AuthGuard;
