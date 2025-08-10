import { type ReactNode } from 'react'
import { usePermissions, useAuth } from '@/hooks'
import { UserRole } from '@/types/api'

interface RoleGuardProps {
  children: ReactNode

  // Role-based access
  requireRoles?: UserRole[]
  requireAnyRole?: UserRole[]
  requireMinimumRole?: UserRole

  // Permission-based access
  requirePermissions?: (permissions: ReturnType<typeof usePermissions>) => boolean

  // Fallback content when access is denied
  fallback?: ReactNode

  // Show loading state while checking permissions
  showLoadingState?: boolean
}

/**
 * RoleGuard component for fine-grained role and permission-based UI visibility
 *
 * @example
 * // Only show for ADMIN role
 * <RoleGuard requireRoles={[UserRole.ADMIN]}>
 *   <AdminOnlyButton />
 * </RoleGuard>
 *
 * @example
 * // Show for COURSES_ADMIN or ADMIN
 * <RoleGuard requireAnyRole={[UserRole.COURSES_ADMIN, UserRole.ADMIN]}>
 *   <EditCourseButton />
 * </RoleGuard>
 *
 * @example
 * // Show for minimum role (COURSES_ADMIN and above)
 * <RoleGuard requireMinimumRole={UserRole.COURSES_ADMIN}>
 *   <CreateCourseButton />
 * </RoleGuard>
 *
 * @example
 * // Custom permission check
 * <RoleGuard requirePermissions={(perms) => perms.canEditCourse && perms.isAdmin}>
 *   <AdvancedEditButton />
 * </RoleGuard>
 */
const RoleGuard = ({
  children,
  requireRoles = [],
  requireAnyRole = [],
  requireMinimumRole,
  requirePermissions,
  fallback = null,
  showLoadingState = false
}: RoleGuardProps) => {
  const permissions = usePermissions()
  const { user, isAuthenticated } = useAuth()

  // Show loading state if requested and auth is loading
  if (showLoadingState && !user && !isAuthenticated) {
    return <>{fallback}</>
  }

  // Must be authenticated for any role-based access
  if (!isAuthenticated || !user) {
    return <>{fallback}</>
  }

  const userRole = user.role

  // Check specific roles requirement
  if (requireRoles.length > 0) {
    const hasRequiredRole = requireRoles.includes(userRole)
    if (!hasRequiredRole) {
      return <>{fallback}</>
    }
  }

  // Check any role requirement (OR logic)
  if (requireAnyRole.length > 0) {
    const hasAnyRequiredRole = requireAnyRole.includes(userRole)
    if (!hasAnyRequiredRole) {
      return <>{fallback}</>
    }
  }

  // Check minimum role requirement (hierarchy)
  if (requireMinimumRole) {
    const hasMinimumRole = permissions.hasMinimumRole(requireMinimumRole)
    if (!hasMinimumRole) {
      return <>{fallback}</>
    }
  }

  // Check custom permission function
  if (requirePermissions) {
    const hasCustomPermission = requirePermissions(permissions)
    if (!hasCustomPermission) {
      return <>{fallback}</>
    }
  }

  // All checks passed, render children
  return <>{children}</>
}

export default RoleGuard
