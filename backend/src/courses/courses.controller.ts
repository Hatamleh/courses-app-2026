import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { UserRole } from '@prisma/client';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { CourseFiltersDto } from './dto/course-filters.dto';
import { JwtAuthGuard } from '@/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@/auth/guards/roles.guard';
import { Roles } from '@/auth/decorators/roles.decorator';
import { GetUser, CurrentUser } from '@/auth/decorators/get-user.decorator';

@ApiTags('Courses')
@Controller('courses')
@UseGuards(JwtAuthGuard, RolesGuard) // All course endpoints require authentication and role check
@ApiBearerAuth()
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  @Roles(UserRole.COURSES_ADMIN, UserRole.ADMIN) // Only courses-admin and admin can create
  @ApiOperation({ summary: 'Create a new course (courses-admin/admin only)' })
  @ApiResponse({
    status: 201,
    description: 'Course created successfully',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        name: { type: 'string', example: 'Introduction to Testing' },
        level: { type: 'string', example: 'BEGINNER' },
        type: { type: 'string', example: 'MANUAL' },
        price: { type: 'number', example: 99.99 },
        description: { type: 'string', example: 'Learn testing basics' },
        createdAt: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
        updatedAt: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Insufficient permissions' })
  async create(@Body() createCourseDto: CreateCourseDto) {
    return this.coursesService.create(createCourseDto);
  }

  @Get()
  @Roles(UserRole.USER, UserRole.COURSES_ADMIN, UserRole.ADMIN) // All authenticated users can view
  @ApiOperation({ summary: 'Get all courses with optional search and filtering' })
  @ApiQuery({ name: 'search', required: false, description: 'Search courses by name' })
  @ApiQuery({ name: 'level', required: false, enum: ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'], description: 'Filter by course level' })
  @ApiQuery({ name: 'type', required: false, enum: ['MANUAL', 'AUTOMATION'], description: 'Filter by course type' })
  @ApiQuery({ name: 'page', required: false, description: 'Page number (default: 1)' })
  @ApiQuery({ name: 'limit', required: false, description: 'Items per page (default: 10, max: 100)' })
  @ApiResponse({
    status: 200,
    description: 'Paginated list of courses with metadata',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'number', example: 1 },
              name: { type: 'string', example: 'Introduction to Testing' },
              level: { type: 'string', example: 'BEGINNER' },
              type: { type: 'string', example: 'MANUAL' },
              price: { type: 'number', example: 99.99 },
              description: { type: 'string', example: 'Learn testing basics' },
              likesCount: { type: 'number', example: 5 },
              isLiked: { type: 'boolean', example: false },
              createdAt: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
              updatedAt: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
            },
          },
        },
        pagination: {
          type: 'object',
          properties: {
            currentPage: { type: 'number', example: 1 },
            totalPages: { type: 'number', example: 5 },
            totalCount: { type: 'number', example: 50 },
            perPage: { type: 'number', example: 10 },
            hasNextPage: { type: 'boolean', example: true },
            hasPreviousPage: { type: 'boolean', example: false },
          },
        },
      },
    },
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findAll(@Query() filters: CourseFiltersDto, @GetUser() user: CurrentUser) {
    return this.coursesService.findAll(filters, user.id);
  }

  @Get(':id')
  @Roles(UserRole.USER, UserRole.COURSES_ADMIN, UserRole.ADMIN) // All authenticated users can view
  @ApiOperation({ summary: 'Get a course by ID (all authenticated users)' })
  @ApiParam({ name: 'id', description: 'Course ID', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Course details',
    schema: {
      type: 'object',
      properties: {
        id: { type: 'number', example: 1 },
        name: { type: 'string', example: 'Introduction to Testing' },
        level: { type: 'string', example: 'BEGINNER' },
        type: { type: 'string', example: 'MANUAL' },
        price: { type: 'number', example: 99.99 },
        description: { type: 'string', example: 'Learn testing basics' },
        createdAt: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
        updatedAt: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.coursesService.findOne(id);
  }

  @Patch(':id')
  @Roles(UserRole.COURSES_ADMIN, UserRole.ADMIN) // Only courses-admin and admin can update
  @ApiOperation({ summary: 'Update a course (courses-admin/admin only)' })
  @ApiParam({ name: 'id', description: 'Course ID', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Course updated successfully',
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Insufficient permissions' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCourseDto: UpdateCourseDto,
  ) {
    return this.coursesService.update(id, updateCourseDto);
  }

  @Delete(':id')
  @Roles(UserRole.COURSES_ADMIN, UserRole.ADMIN) // Only courses-admin and admin can delete
  @ApiOperation({ summary: 'Delete a course (courses-admin/admin only)' })
  @ApiParam({ name: 'id', description: 'Course ID', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Course deleted successfully',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Course deleted successfully' },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden - Insufficient permissions' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.coursesService.remove(id);
    return { message: 'Course deleted successfully' };
  }

  @Post(':id/like')
  @Roles(UserRole.USER, UserRole.COURSES_ADMIN, UserRole.ADMIN) // All authenticated users can like
  @ApiOperation({ summary: 'Toggle like status for a course (like/unlike)' })
  @ApiParam({ name: 'id', description: 'Course ID', example: 1 })
  @ApiResponse({
    status: 200,
    description: 'Like status toggled successfully',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Course liked successfully' },
        data: {
          type: 'object',
          properties: {
            isLiked: { type: 'boolean', example: true },
            likesCount: { type: 'number', example: 5 },
          },
        },
      },
    },
  })
  @ApiResponse({ status: 404, description: 'Course not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async toggleLike(
    @Param('id', ParseIntPipe) courseId: number,
    @GetUser() user: CurrentUser,
  ) {
    const result = await this.coursesService.toggleLike(courseId, user.id);
    
    return {
      message: result.isLiked ? 'Course liked successfully' : 'Course unliked successfully',
      data: result,
    };
  }
}
