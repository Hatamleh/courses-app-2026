import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsEnum } from 'class-validator';
import { CourseLevel, CourseType } from '@prisma/client';
import { PaginationDto } from '@/common/dto/pagination.dto';

export class CourseFiltersDto extends PaginationDto {
  @ApiProperty({
    description: 'Search courses by name (case-insensitive)',
    example: 'testing',
    required: false,
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiProperty({
    description: 'Filter courses by difficulty level',
    enum: CourseLevel,
    example: CourseLevel.BEGINNER,
    required: false,
  })
  @IsOptional()
  @IsEnum(CourseLevel)
  level?: CourseLevel;

  @ApiProperty({
    description: 'Filter courses by type',
    enum: CourseType,
    example: CourseType.MANUAL,
    required: false,
  })
  @IsOptional()
  @IsEnum(CourseType)
  type?: CourseType;
}
