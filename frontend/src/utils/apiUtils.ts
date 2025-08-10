import type { ApiError } from '@/types/api';
import { getErrorMessage } from './errorUtils';

// getErrorMessage moved to errorUtils.ts for better error handling

/**
 * Check if error is an API validation error
 */
export const isValidationError = (error: any): boolean => {
  return error.response?.status === 400 && error.response?.data?.details;
};

/**
 * Extract validation errors for form display
 */
export const getValidationErrors = (error: any): Record<string, string> => {
  if (!isValidationError(error)) {
    return {};
  }
  
  const details = error.response.data.details;
  const errors: Record<string, string> = {};
  
  if (Array.isArray(details)) {
    details.forEach((detail: { field: string; message: string }) => {
      errors[detail.field] = detail.message;
    });
  }
  
  return errors;
};

/**
 * Check if error is authentication related
 */
export const isAuthError = (error: any): boolean => {
  return error.response?.status === 401;
};

/**
 * Check if error is authorization related
 */
export const isAuthorizationError = (error: any): boolean => {
  return error.response?.status === 403;
};

/**
 * Format API error for user display
 */
export const formatApiError = (error: any): ApiError => {
  return {
    message: getErrorMessage(error),
    statusCode: error.response?.status || 500,
    error: error.response?.data?.error || 'Unknown Error',
    details: error.response?.data?.details,
  };
};
