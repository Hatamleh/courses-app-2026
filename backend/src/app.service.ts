import { Injectable } from '@nestjs/common';
import { DatabaseService } from './database/database.service';

@Injectable()
export class AppService {
  constructor(private readonly databaseService: DatabaseService) {}

  /**
   * Health check service
   * Returns the current status of the application including database connectivity
   */
  async getHealth() {
    const isDatabaseHealthy = await this.databaseService.isHealthy();
    
    return {
      status: isDatabaseHealthy ? 'ok' : 'error',
      message: 'QAcart Courses API is running',
      database: isDatabaseHealthy ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString(),
    };
  }
}
