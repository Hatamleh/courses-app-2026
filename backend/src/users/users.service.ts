import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '@/database/database.service';
import { User, UserRole } from '@prisma/client';
import { UserFiltersDto } from './dto/user-filters.dto';
import { UpdateUserRoleDto } from './dto/update-user-role.dto';
import { PaginatedResult, createPaginatedResult } from '@/common/interfaces/paginated-result.interface';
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

  /**
   * Get all users with optional search and filtering, with pagination (admin only)
   */
  async findAll(filters?: UserFiltersDto): Promise<PaginatedResult<{
    id: number;
    full_name: string;
    email: string;
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
  }>> {
    // Build the where clause based on filters
    const where: any = {};

    // Search by user name (case-insensitive for MySQL)
    if (filters?.search) {
      where.fullName = {
        contains: filters.search,
        // MySQL is case-insensitive by default for VARCHAR fields
      };
    }

    // Filter by role
    if (filters?.role) {
      where.role = filters.role;
    }

    // Get pagination parameters
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    // Get total count for pagination
    const totalCount = await this.databaseService.user.count({ where });

    // Get paginated users
    const rawUsers = await this.databaseService.user.findMany({
      where,
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        // Exclude passwordHash from response
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    });

    // Transform fullName to full_name for consistency with auth endpoints
    const users = rawUsers.map(user => ({
      id: user.id,
      full_name: user.fullName,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    }));

    return createPaginatedResult(users, totalCount, page, limit);
  }

  /**
   * Update user role (admin only)
   */
  async updateRole(id: number, updateUserRoleDto: UpdateUserRoleDto): Promise<{
    id: number;
    full_name: string;
    email: string;
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
  }> {
    // Check if user exists
    const existingUser = await this.findById(id);
    if (!existingUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const rawUser = await this.databaseService.user.update({
      where: { id },
      data: {
        role: updateUserRoleDto.role,
      },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
        // Exclude passwordHash from response
      },
    });

    // Transform fullName to full_name for consistency with auth endpoints
    return {
      id: rawUser.id,
      full_name: rawUser.fullName,
      email: rawUser.email,
      role: rawUser.role,
      createdAt: rawUser.createdAt,
      updatedAt: rawUser.updatedAt,
    };
  }

  /**
   * Delete user (admin only)
   */
  async remove(id: number): Promise<void> {
    // Check if user exists
    const existingUser = await this.findById(id);
    if (!existingUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    await this.databaseService.user.delete({
      where: { id },
    });
  }
}
