import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  /**
   * Health check service
   * Returns the current status of the application
   */
  getHealth() {
    return {
      status: 'ok',
      message: 'QAcart Courses API is running',
      timestamp: new Date().toISOString(),
    };
  }
}
