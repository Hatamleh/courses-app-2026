import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '@/users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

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

  /**
   * Login user and return JWT token
   */
  async login(loginDto: LoginDto) {
    // Find user by email
    const user = await this.usersService.findByEmail(loginDto.email);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Validate password
    const isPasswordValid = await this.usersService.validatePassword(
      loginDto.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Generate JWT token
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const token = this.jwtService.sign(payload);

    return {
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          full_name: user.fullName,
          email: user.email,
          role: user.role,
        },
        token,
      },
    };
  }
}
