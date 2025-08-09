// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

// App Configuration
export const APP_NAME = 'QAcart Courses';
export const APP_VERSION = '1.0.0';

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;

// Theme Configuration - Based on #5D5FA3
export const THEME_COLORS = {
  // Primary color palette
  primary: {
    50: '#f0f1ff',
    100: '#e4e6ff',
    200: '#cdd0ff',
    300: '#a8acff',
    400: '#7c82ff',
    500: '#5D5FA3', // Main brand color
    600: '#4a4c87',
    700: '#3d3f6b',
    800: '#303255',
    900: '#252745',
  },
  
  // Semantic colors
  semantic: {
    success: '#10B981',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
  },
  
  // Gray scale for dark theme
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
} as const;

// Route Paths
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  COURSES: '/courses',
  USERS: '/users',
  PROFILE: '/profile',
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  THEME: 'qacart-theme',
  USER_PREFERENCES: 'qacart-user-prefs',
} as const;
