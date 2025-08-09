import { Global, Module } from '@nestjs/common';
import { DatabaseService } from './database.service';

@Global() // Makes this module available throughout the entire application
@Module({
  providers: [DatabaseService],
  exports: [DatabaseService], // Export so other modules can use it
})
export class DatabaseModule {}
