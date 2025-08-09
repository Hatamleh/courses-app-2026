// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalCount: number;
    perPage: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

// User Types
export interface User {
  id: number;
  fullName: string;
  email: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export enum UserRole {
  USER = 'USER',
  COURSES_ADMIN = 'COURSES_ADMIN',
  ADMIN = 'ADMIN'
}

// Course Types
export interface Course {
  id: number;
  name: string;
  level: CourseLevel;
  type: CourseType;
  price: string;
  description: string;
  likesCount: number;
  isLiked: boolean;
  createdAt: string;
  updatedAt: string;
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

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  fullName: string;
  email: string;
  password: string;
}

export interface CourseForm {
  name: string;
  level: CourseLevel;
  type: CourseType;
  price: string;
  description: string;
}

// Filter Types
export interface CourseFilters {
  search?: string;
  level?: CourseLevel;
  type?: CourseType;
  page?: number;
  limit?: number;
}

export interface UserFilters {
  search?: string;
  role?: UserRole;
  page?: number;
  limit?: number;
}
