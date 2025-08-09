import api from './api';

export interface HealthResponse {
  status: string;
  message: string;
  database: string;
  timestamp: string;
}

export class SystemService {
  /**
   * Check application health status
   */
  static async getHealth(): Promise<HealthResponse> {
    const response = await api.get('/health');
    return response.data;
  }
}

export default SystemService;
