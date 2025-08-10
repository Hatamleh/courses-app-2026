// =====================================
// ENUMS
// =====================================

export enum UserRole {
  USER = 'USER',
  COURSES_ADMIN = 'COURSES_ADMIN', 
  ADMIN = 'ADMIN'
}

export enum CourseLevel {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED'
}

export enum CourseType {
  MANUAL = 'MANUAL',
  AUTOMATION = 'AUTOMATION'
}

// =====================================
// BASE ENTITIES
// =====================================

export interface User {
  id: number;
  full_name: string; // Backend uses full_name, not name
  email: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  id: number;
  name: string;
  level: CourseLevel;
  type: CourseType;
  price: number;
  description: string;
  createdAt: string;
  updatedAt: string;
  likesCount: number;
  isLiked: boolean;
}

// =====================================
// API REQUEST TYPES
// =====================================

// Auth
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  full_name: string; // Backend expects full_name
  email: string;
  password: string;
}

// Courses
export interface CreateCourseRequest {
  name: string;
  level: CourseLevel;
  type: CourseType;
  price: number;
  description: string;
}

export interface UpdateCourseRequest {
  name?: string;
  level?: CourseLevel;
  type?: CourseType;
  price?: number;
  description?: string;
}

// Users
export interface UpdateUserRoleRequest {
  role: UserRole;
}

// =====================================
// API RESPONSE TYPES
// =====================================

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  perPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: PaginationMeta;
}

// Auth responses
export interface LoginResponse {
  user: User;
  token?: string; // May not be included since we're using HTTP-only cookies
}

export interface AuthMeResponse {
  user: User;
}

// Course responses
export interface CourseResponse extends Course {}

export interface CourseLikeResponse {
  isLiked: boolean;
  likesCount: number;
}

// =====================================
// QUERY PARAMETERS
// =====================================

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface CourseFilters extends PaginationParams {
  search?: string;
  level?: CourseLevel;
  type?: CourseType;
}

export interface UserFilters extends PaginationParams {
  search?: string;
  role?: UserRole;
}

// =====================================
// ERROR TYPES
// =====================================

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
  details?: any;
}

export interface ValidationError extends ApiError {
  details: {
    field: string;
    message: string;
  }[];
}
