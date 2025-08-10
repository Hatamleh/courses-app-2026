import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { AuthService } from '@/services';
import { getErrorMessage } from '@/utils';
import type { User, LoginRequest, RegisterRequest } from '@/types/api';

// =====================================
// TYPES
// =====================================

export interface AuthContextType {
  // State
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (credentials: LoginRequest) => Promise<boolean>;
  register: (data: RegisterRequest) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
  checkAuth: () => Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode;
}

// =====================================
// CONTEXT
// =====================================

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// =====================================
// PROVIDER COMPONENT
// =====================================

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isAuthenticated = user !== null;

  // Clear error message
  const clearError = () => {
    setError(null);
  };

  // Check if user is authenticated (called on app start)
  const checkAuth = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const response = await AuthService.getCurrentUser();
      
      if (response.success && response.data?.user) {
        setUser(response.data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      // User is not authenticated or session expired
      setUser(null);
      
      // Only set error if it's not a 401 (unauthorized) - that's expected for non-authenticated users
      if (error && typeof error === 'object' && 'response' in error) {
        const apiError = error as any;
        if (apiError.response?.status !== 401) {
          console.warn('Auth check failed:', getErrorMessage(error));
          // Don't set error state for network issues on initial load
        }
      } else {
        // Network error or backend not running
        console.warn('Backend connection failed on auth check:', error);
      }
    } finally {
      setIsLoading(false);
    }
  }, []); // Empty dependency array - checkAuth is stable

  // Login user
  const login = async (credentials: LoginRequest): Promise<boolean> => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await AuthService.login(credentials);
      
      if (response.success && response.data) {
        setUser(response.data.user);
        setError(null); // Clear any existing errors on successful login
        return true;
      } else {
        setError(response.message || 'Login failed');
        return false;
      }
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Register new user
  const register = async (data: RegisterRequest): Promise<boolean> => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await AuthService.register(data);
      
      if (response.success && response.data?.user) {
        // After successful registration, automatically log the user in
        setError(null); // Clear any existing errors on successful registration
        return await login({ 
          email: data.email, 
          password: data.password 
        });
      } else {
        setError(response.message || 'Registration failed');
        return false;
      }
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      setError(errorMessage);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout user
  const logout = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      await AuthService.logout();
    } catch (error) {
      // Even if logout fails on the server, we should still clear local state
      console.warn('Logout request failed, but clearing local state:', getErrorMessage(error));
    } finally {
      // Always clear local state
      setUser(null);
      setIsLoading(false);
    }
  };

  // Check authentication status on mount
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Context value
  const value: AuthContextType = {
    // State
    user,
    isAuthenticated,
    isLoading,
    error,
    
    // Actions
    login,
    register,
    logout,
    clearError,
    checkAuth,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// =====================================
// HOOK
// =====================================

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
}

// =====================================
// EXPORTS
// =====================================

export default AuthContext;
