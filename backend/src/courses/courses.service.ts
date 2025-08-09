import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '@/database/database.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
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
   * Get all courses
   */
  async findAll(): Promise<Course[]> {
    return this.databaseService.course.findMany({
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
