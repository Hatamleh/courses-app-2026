import { Injectable, ConflictException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { User, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  /**
   * Create a new user with hashed password
   */
  async createUser(userData: {
    full_name: string;
    email: string;
    password: string;
    role?: UserRole;
  }): Promise<Omit<User, 'passwordHash'>> {
    // Check if user already exists
    const existingUser = await this.databaseService.user.findUnique({
      where: { email: userData.email },
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Hash the password
    const saltRounds = 12;
    const passwordHash = await bcrypt.hash(userData.password, saltRounds);

    // Create the user
    const user = await this.databaseService.user.create({
      data: {
        fullName: userData.full_name,
        email: userData.email,
        passwordHash,
        role: userData.role || UserRole.USER,
      },
    });

    // Return user without password hash
    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Find user by email (includes password hash for authentication)
   */
  async findByEmail(email: string): Promise<User | null> {
    return this.databaseService.user.findUnique({
      where: { email },
    });
  }

  /**
   * Find user by ID (excludes password hash)
   */
  async findById(id: number): Promise<Omit<User, 'passwordHash'> | null> {
    const user = await this.databaseService.user.findUnique({
      where: { id },
    });

    if (!user) {
      return null;
    }

    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Validate user password
   */
  async validatePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }
}
