import { useState, useCallback } from 'react';
import { getErrorMessage } from '@/utils/apiUtils';

export interface LoadingHook<T = any> {
  // State
  isLoading: boolean;
  error: string | null;
  data: T | null;
  
  // Actions
  execute: (asyncFn: () => Promise<T>) => Promise<T | null>;
  setData: (data: T | null) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
  reset: () => void;
}

/**
 * Hook for managing async operations with loading and error states
 */
export function useLoading<T = any>(initialData: T | null = null): LoadingHook<T> {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(initialData);
  
  const execute = useCallback(async (asyncFn: () => Promise<T>): Promise<T | null> => {
    try {
      setIsLoading(true);
      setError(null);
      
      const result = await asyncFn();
      setData(result);
      return result;
    } catch (err) {
      const errorMessage = getErrorMessage(err);
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const clearError = useCallback(() => {
    setError(null);
  }, []);
  
  const reset = useCallback(() => {
    setIsLoading(false);
    setError(null);
    setData(initialData);
  }, [initialData]);
  
  return {
    // State
    isLoading,
    error,
    data,
    
    // Actions
    execute,
    setData,
    setError,
    clearError,
    reset,
  };
}

export default useLoading;
