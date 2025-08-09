import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, IsNumber, IsOptional, Min } from 'class-validator';
import { CourseLevel, CourseType } from '@prisma/client';

export class CreateCourseDto {
  @ApiProperty({
    description: 'Course name',
    example: 'Introduction to Testing',
  })
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Course difficulty level',
    enum: CourseLevel,
    example: CourseLevel.BEGINNER,
  })
  @IsEnum(CourseLevel)
  level: CourseLevel;

  @ApiProperty({
    description: 'Course type',
    enum: CourseType,
    example: CourseType.MANUAL,
  })
  @IsEnum(CourseType)
  type: CourseType;

  @ApiProperty({
    description: 'Course price in USD',
    example: 99.99,
    minimum: 0,
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0, { message: 'Price must be a positive number' })
  price: number;

  @ApiProperty({
    description: 'Course description',
    example: 'Learn the fundamentals of software testing',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;
}
