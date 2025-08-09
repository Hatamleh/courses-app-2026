import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Register a new user
   */
  async register(registerDto: RegisterDto) {
    const user = await this.usersService.createUser({
      full_name: registerDto.full_name,
      email: registerDto.email,
      password: registerDto.password,
    });

    return {
      message: 'User registered successfully',
      user: {
        id: user.id,
        full_name: user.fullName,
        email: user.email,
        role: user.role,
        created_at: user.createdAt,
      },
    };
  }
}
