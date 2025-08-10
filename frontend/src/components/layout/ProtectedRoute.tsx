import { type ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/hooks'
import { UserRole } from '@/types/api'

interface ProtectedRouteProps {
  children: ReactNode
  requireRoles?: UserRole[]
  fallbackPath?: string
}

const ProtectedRoute = ({
  children,
  requireRoles = [],
}: ProtectedRouteProps) => {
  const location = useLocation()
  const { isAuthenticated, isLoading, user } = useAuth()

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  // Redirect to login if not authenticated (authentication issue)
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check role requirements if specified
  if (requireRoles.length > 0 && user) {
    const hasRequiredRole = requireRoles.includes(user.role)

    if (!hasRequiredRole) {
      // Redirect to courses if user doesn't have required role (authorization issue)
      return <Navigate to="/courses" replace />
    }
  }

  return <>{children}</>
}

export default ProtectedRoute
