import api from './api';
import type { 
  LoginRequest, 
  RegisterRequest, 
  LoginResponse, 
  AuthMeResponse,
  ApiResponse 
} from '@/types/api';

export class AuthService {
  /**
   * Register a new user account
   */
  static async register(data: RegisterRequest): Promise<ApiResponse<{ user: any }>> {
    const response = await api.post('/auth/register', data);
    return response.data;
  }

  /**
   * Login user and set authentication cookie
   */
  static async login(data: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    const response = await api.post('/auth/login', data);
    return response.data;
  }

  /**
   * Get current authenticated user information
   */
  static async getCurrentUser(): Promise<ApiResponse<AuthMeResponse>> {
    const response = await api.get('/auth/me');
    return response.data;
  }

  /**
   * Logout user and clear authentication cookie
   */
  static async logout(): Promise<ApiResponse> {
    const response = await api.post('/auth/logout');
    return response.data;
  }

  /**
   * Check if user is authenticated by attempting to get current user
   */
  static async checkAuth(): Promise<boolean> {
    try {
      await this.getCurrentUser();
      return true;
    } catch (error) {
      return false;
    }
  }
}

export default AuthService;
