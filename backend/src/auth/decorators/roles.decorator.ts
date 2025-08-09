import { SetMetadata } from '@nestjs/common';
import { UserRole } from '@prisma/client';

export const ROLES_KEY = 'roles';

/**
 * Decorator to specify which roles are allowed to access an endpoint
 * @param roles - Array of UserRole enums that are allowed
 * 
 * Usage:
 * @Roles(UserRole.ADMIN)
 * @Roles(UserRole.COURSES_ADMIN, UserRole.ADMIN)
 */
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
