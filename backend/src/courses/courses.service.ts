import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '@/database/database.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CourseFiltersDto } from './dto/course-filters.dto';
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
   * Get all courses with optional search and filtering
   */
  async findAll(filters?: CourseFiltersDto): Promise<Course[]> {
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

    return this.databaseService.course.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    });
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
}
