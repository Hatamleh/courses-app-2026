import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [UsersModule], // Import UsersModule to use UsersService
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService], // Export for future use in other modules
})
export class AuthModule {}
