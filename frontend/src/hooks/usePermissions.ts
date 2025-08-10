import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types/api';

export interface PermissionsHook {
  // Role checks
  isUser: boolean;
  isCoursesAdmin: boolean;
  isAdmin: boolean;
  
  // Permission checks
  canViewCourses: boolean;
  canCreateCourse: boolean;
  canEditCourse: boolean;
  canDeleteCourse: boolean;
  canLikeCourse: boolean;
  
  canViewUsers: boolean;
  canCreateUser: boolean;
  canEditUser: boolean;
  canDeleteUser: boolean;
  canChangeUserRole: boolean;
  
  // Utility functions
  hasRole: (role: UserRole) => boolean;
  hasAnyRole: (roles: UserRole[]) => boolean;
  hasMinimumRole: (minimumRole: UserRole) => boolean;
  getRoleLevel: () => number;
  canAccessRoute: (route: string) => boolean;
}

/**
 * Hook for checking user permissions based on their role
 */
export function usePermissions(): PermissionsHook {
  const { user, isAuthenticated } = useAuth();
  
  const userRole = user?.role;
  
  // Role checks
  const isUser = userRole === UserRole.USER;
  const isCoursesAdmin = userRole === UserRole.COURSES_ADMIN;
  const isAdmin = userRole === UserRole.ADMIN;
  
  // Utility functions
  const hasRole = (role: UserRole): boolean => {
    return isAuthenticated && userRole === role;
  };
  
  const hasAnyRole = (roles: UserRole[]): boolean => {
    return isAuthenticated && userRole ? roles.includes(userRole) : false;
  };
  
  const hasMinimumRole = (minimumRole: UserRole): boolean => {
    if (!isAuthenticated || !userRole) return false;
    
    const roleHierarchy = {
      [UserRole.USER]: 0,
      [UserRole.COURSES_ADMIN]: 1,
      [UserRole.ADMIN]: 2,
    };
    
    return roleHierarchy[userRole] >= roleHierarchy[minimumRole];
  };
  
  // Course permissions
  const canViewCourses = isAuthenticated; // All authenticated users can view courses
  const canCreateCourse = hasAnyRole([UserRole.COURSES_ADMIN, UserRole.ADMIN]);
  const canEditCourse = hasAnyRole([UserRole.COURSES_ADMIN, UserRole.ADMIN]);
  const canDeleteCourse = hasAnyRole([UserRole.COURSES_ADMIN, UserRole.ADMIN]);
  const canLikeCourse = isAuthenticated; // All authenticated users can like courses
  
  // User management permissions
  const canViewUsers = hasRole(UserRole.ADMIN); // Only admin can view users
  const canCreateUser = hasRole(UserRole.ADMIN); // Only admin can create users
  const canEditUser = hasRole(UserRole.ADMIN); // Only admin can edit users
  const canDeleteUser = hasRole(UserRole.ADMIN); // Only admin can delete users
  const canChangeUserRole = hasRole(UserRole.ADMIN); // Only admin can change roles
  
  // Additional utility functions
  const getRoleLevel = (): number => {
    if (!isAuthenticated || !userRole) return -1;
    
    const roleHierarchy = {
      [UserRole.USER]: 0,
      [UserRole.COURSES_ADMIN]: 1,
      [UserRole.ADMIN]: 2,
    };
    
    return roleHierarchy[userRole];
  };
  
  const canAccessRoute = (route: string): boolean => {
    if (!isAuthenticated) return false;
    
    // Define route access rules
    const routeRules: Record<string, UserRole[]> = {
      '/courses': [UserRole.USER, UserRole.COURSES_ADMIN, UserRole.ADMIN],
      '/users': [UserRole.ADMIN],
    };
    
    const allowedRoles = routeRules[route];
    if (!allowedRoles) return true; // Allow access to undefined routes
    
    return userRole ? allowedRoles.includes(userRole) : false;
  };
  
  return {
    // Role checks
    isUser,
    isCoursesAdmin,
    isAdmin,
    
    // Course permissions
    canViewCourses,
    canCreateCourse,
    canEditCourse,
    canDeleteCourse,
    canLikeCourse,
    
    // User permissions
    canViewUsers,
    canCreateUser,
    canEditUser,
    canDeleteUser,
    canChangeUserRole,
    
    // Utility functions
    hasRole,
    hasAnyRole,
    hasMinimumRole,
    getRoleLevel,
    canAccessRoute,
  };
}

export default usePermissions;
