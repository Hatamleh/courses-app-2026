import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '@/database/database.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CourseFiltersDto } from './dto/course-filters.dto';
import { PaginatedResult, createPaginatedResult } from '@/common/interfaces/paginated-result.interface';
import { Course } from '@prisma/client';

@Injectable()
export class CoursesService {
  constructor(private readonly databaseService: DatabaseService) {}

  /**
   * Create a new course
   */
  async create(createCourseDto: CreateCourseDto): Promise<Course> {
    return this.databaseService.course.create({
      data: {
        name: createCourseDto.name,
        level: createCourseDto.level,
        type: createCourseDto.type,
        price: createCourseDto.price,
        description: createCourseDto.description,
      },
    });
  }

  /**
   * Get all courses with optional search and filtering, including like information and pagination
   */
  async findAll(filters?: CourseFiltersDto, userId?: number): Promise<PaginatedResult<any>> {
    // Build the where clause based on filters
    const where: any = {};

    // Search by course name (case-insensitive for MySQL)
    if (filters?.search) {
      where.name = {
        contains: filters.search,
        // MySQL is case-insensitive by default for VARCHAR fields
      };
    }

    // Filter by level
    if (filters?.level) {
      where.level = filters.level;
    }

    // Filter by type
    if (filters?.type) {
      where.type = filters.type;
    }

    // Get pagination parameters
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const skip = (page - 1) * limit;

    // Get total count for pagination
    const totalCount = await this.databaseService.course.count({ where });

    // Get paginated courses
    const courses = await this.databaseService.course.findMany({
      where,
      include: {
        courseLikes: {
          select: {
            userId: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    });

    // Transform courses to include like information
    const transformedCourses = courses.map(course => ({
      id: course.id,
      name: course.name,
      level: course.level,
      type: course.type,
      price: course.price,
      description: course.description,
      createdAt: course.createdAt,
      updatedAt: course.updatedAt,
      likesCount: course.courseLikes.length,
      isLiked: userId ? course.courseLikes.some(like => like.userId === userId) : false,
    }));

    return createPaginatedResult(transformedCourses, totalCount, page, limit);
  }

  /**
   * Get a course by ID
   */
  async findOne(id: number): Promise<Course> {
    const course = await this.databaseService.course.findUnique({
      where: { id },
    });

    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }

    return course;
  }

  /**
   * Update a course
   */
  async update(id: number, updateCourseDto: UpdateCourseDto): Promise<Course> {
    // Check if course exists
    await this.findOne(id);

    return this.databaseService.course.update({
      where: { id },
      data: {
        ...(updateCourseDto.name && { name: updateCourseDto.name }),
        ...(updateCourseDto.level && { level: updateCourseDto.level }),
        ...(updateCourseDto.type && { type: updateCourseDto.type }),
        ...(updateCourseDto.price !== undefined && { price: updateCourseDto.price }),
        ...(updateCourseDto.description !== undefined && { description: updateCourseDto.description }),
      },
    });
  }

  /**
   * Delete a course
   */
  async remove(id: number): Promise<void> {
    // Check if course exists
    await this.findOne(id);

    await this.databaseService.course.delete({
      where: { id },
    });
  }

  /**
   * Toggle like status for a course (like if not liked, unlike if already liked)
   */
  async toggleLike(courseId: number, userId: number): Promise<{ isLiked: boolean; likesCount: number }> {
    // Check if course exists
    await this.findOne(courseId);

    // Check if user already liked this course
    const existingLike = await this.databaseService.courseLike.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });

    if (existingLike) {
      // Unlike: Remove the like
      await this.databaseService.courseLike.delete({
        where: {
          id: existingLike.id,
        },
      });
    } else {
      // Like: Create a new like
      await this.databaseService.courseLike.create({
        data: {
          userId,
          courseId,
        },
      });
    }

    // Get updated like count
    const likesCount = await this.databaseService.courseLike.count({
      where: { courseId },
    });

    return {
      isLiked: !existingLike, // If we removed a like, isLiked = false; if we added a like, isLiked = true
      likesCount,
    };
  }
}
