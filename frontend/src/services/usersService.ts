import api from './api';
import type { 
  User,
  UserFilters,
  UpdateUserRoleRequest,
  PaginatedResponse,
  ApiResponse
} from '@/types/api';

export class UsersService {
  /**
   * Get all users with optional filters and pagination (ADMIN only)
   */
  static async getUsers(filters?: UserFilters): Promise<PaginatedResponse<User>> {
    const params = new URLSearchParams();
    
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.search) params.append('search', filters.search);
    if (filters?.role) params.append('role', filters.role);

    const response = await api.get(`/users?${params.toString()}`);
    return response.data;
  }

  /**
   * Get a single user by ID (ADMIN only)
   */
  static async getUser(id: number): Promise<ApiResponse<User>> {
    const response = await api.get(`/users/${id}`);
    return response.data;
  }

  /**
   * Update user role (ADMIN only)
   */
  static async updateUserRole(id: number, data: UpdateUserRoleRequest): Promise<ApiResponse<User>> {
    const response = await api.patch(`/users/${id}/role`, data);
    return response.data;
  }

  /**
   * Delete a user (ADMIN only)
   */
  static async deleteUser(id: number): Promise<ApiResponse> {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  }

  /**
   * Bulk delete users (ADMIN only)
   */
  static async deleteUsers(ids: number[]): Promise<ApiResponse> {
    const deletePromises = ids.map(id => this.deleteUser(id));
    await Promise.all(deletePromises);
    return { success: true, message: `Successfully deleted ${ids.length} users` };
  }
}

export default UsersService;
