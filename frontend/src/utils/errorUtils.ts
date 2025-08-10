import { AxiosError } from 'axios'

export interface ErrorInfo {
  type: 'network' | 'permission' | 'validation' | 'server' | 'unknown'
  title: string
  message: string
  details?: string
  isRetryable: boolean
}

/**
 * Enhanced error analysis and categorization utility
 * Provides better error information for UI display
 */
export function analyzeError(error: unknown): ErrorInfo {
  // Handle Axios errors
  if (error instanceof AxiosError) {
    const { response, request, message } = error
    
    // Server responded with error status
    if (response) {
      const { status, data } = response
      
      switch (status) {
        case 400:
          return {
            type: 'validation',
            title: 'Invalid Request',
            message: data?.message || 'The request contains invalid data. Please check your input and try again.',
            details: data?.details || undefined,
            isRetryable: false
          }
          
        case 401:
          return {
            type: 'permission',
            title: 'Authentication Required',
            message: 'You need to sign in to access this feature.',
            isRetryable: false
          }
          
        case 403:
          return {
            type: 'permission',
            title: 'Access Denied',
            message: 'You don\'t have permission to perform this action.',
            isRetryable: false
          }
          
        case 404:
          return {
            type: 'server',
            title: 'Not Found',
            message: 'The requested resource could not be found.',
            isRetryable: false
          }
          
        case 409:
          return {
            type: 'validation',
            title: 'Conflict',
            message: data?.message || 'This action conflicts with existing data.',
            isRetryable: false
          }
          
        case 422:
          return {
            type: 'validation',
            title: 'Validation Error',
            message: data?.message || 'The submitted data is invalid.',
            details: data?.errors ? JSON.stringify(data.errors, null, 2) : undefined,
            isRetryable: false
          }
          
        case 429:
          return {
            type: 'server',
            title: 'Too Many Requests',
            message: 'You\'re making requests too quickly. Please wait a moment and try again.',
            isRetryable: true
          }
          
        case 500:
        case 502:
        case 503:
        case 504:
          return {
            type: 'server',
            title: 'Server Error',
            message: 'Something went wrong on our end. Please try again in a few moments.',
            details: data?.message || undefined,
            isRetryable: true
          }
          
        default:
          return {
            type: 'server',
            title: `Error ${status}`,
            message: data?.message || 'An unexpected error occurred.',
            isRetryable: status >= 500
          }
      }
    }
    
    // Network error (no response received)
    if (request) {
      return {
        type: 'network',
        title: 'Connection Problem',
        message: 'Unable to connect to the server. Please check your internet connection and try again.',
        isRetryable: true
      }
    }
    
    // Request setup error
    return {
      type: 'unknown',
      title: 'Request Error',
      message: message || 'Failed to send request.',
      isRetryable: false
    }
  }
  
  // Handle standard JavaScript errors
  if (error instanceof Error) {
    return {
      type: 'unknown',
      title: 'Application Error',
      message: error.message || 'An unexpected error occurred.',
      details: error.stack,
      isRetryable: false
    }
  }
  
  // Handle string errors
  if (typeof error === 'string') {
    return {
      type: 'unknown',
      title: 'Error',
      message: error,
      isRetryable: false
    }
  }
  
  // Unknown error type
  return {
    type: 'unknown',
    title: 'Unknown Error',
    message: 'An unexpected error occurred.',
    details: JSON.stringify(error),
    isRetryable: false
  }
}

/**
 * Get a user-friendly error message from any error
 * Maintains backward compatibility with existing getErrorMessage usage
 */
export function getErrorMessage(error: unknown): string {
  return analyzeError(error).message
}

/**
 * Check if an error is retryable
 */
export function isRetryableError(error: unknown): boolean {
  return analyzeError(error).isRetryable
}

/**
 * Check if error is a network connectivity issue
 */
export function isNetworkError(error: unknown): boolean {
  return analyzeError(error).type === 'network'
}

/**
 * Check if error is a permission/authentication issue
 */
export function isPermissionError(error: unknown): boolean {
  return analyzeError(error).type === 'permission'
}

/**
 * Format error for logging purposes
 */
export function formatErrorForLogging(error: unknown, context?: string): string {
  const errorInfo = analyzeError(error)
  const contextPrefix = context ? `[${context}] ` : ''
  
  return `${contextPrefix}${errorInfo.type.toUpperCase()}: ${errorInfo.title} - ${errorInfo.message}${
    errorInfo.details ? `\nDetails: ${errorInfo.details}` : ''
  }`
}
