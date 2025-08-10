import api from './api';
import type { 
  Course,
  CreateCourseRequest,
  UpdateCourseRequest,
  CourseFilters,
  ApiResponse,
  CourseLikeResponse,
  PaginationMeta
} from '@/types/api';

// Backend pagination result (direct response)
interface PaginatedResult<T> {
  data: T[];
  pagination: PaginationMeta;
}

export class CoursesService {
  /**
   * Get all courses with optional filters and pagination
   */
  static async getCourses(filters?: CourseFilters): Promise<PaginatedResult<Course>> {
    const params = new URLSearchParams();
    
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.search) params.append('search', filters.search);
    if (filters?.level) params.append('level', filters.level);
    if (filters?.type) params.append('type', filters.type);

    const response = await api.get(`/courses?${params.toString()}`);
    return response.data;
  }

  /**
   * Get a single course by ID
   */
  static async getCourse(id: number): Promise<ApiResponse<Course>> {
    const response = await api.get(`/courses/${id}`);
    return response.data;
  }

  /**
   * Create a new course (COURSES_ADMIN+ only)
   */
  static async createCourse(data: CreateCourseRequest): Promise<Course> {
    const response = await api.post('/courses', data);
    return response.data;
  }

  /**
   * Update an existing course (COURSES_ADMIN+ only)
   */
  static async updateCourse(id: number, data: UpdateCourseRequest): Promise<Course> {
    const response = await api.patch(`/courses/${id}`, data);
    return response.data;
  }

  /**
   * Delete a course (COURSES_ADMIN+ only)
   */
  static async deleteCourse(id: number): Promise<ApiResponse> {
    const response = await api.delete(`/courses/${id}`);
    return response.data;
  }

  /**
   * Toggle like/unlike a course
   */
  static async toggleLike(id: number): Promise<{
    message: string;
    data: CourseLikeResponse;
  }> {
    const response = await api.post(`/courses/${id}/like`);
    return response.data;
  }

  /**
   * Bulk delete courses (COURSES_ADMIN+ only)
   */
  static async deleteCourses(ids: number[]): Promise<ApiResponse> {
    const deletePromises = ids.map(id => this.deleteCourse(id));
    await Promise.all(deletePromises);
    return { success: true, message: `Successfully deleted ${ids.length} courses` };
  }
}

export default CoursesService;
