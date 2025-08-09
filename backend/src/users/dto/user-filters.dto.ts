import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsEnum } from 'class-validator';
import { UserRole } from '@prisma/client';
import { PaginationDto } from '@/common/dto/pagination.dto';

export class UserFiltersDto extends PaginationDto {
  @ApiProperty({
    description: 'Search users by name (case-insensitive)',
    example: 'john',
    required: false,
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiProperty({
    description: 'Filter users by role',
    enum: UserRole,
    example: UserRole.USER,
    required: false,
  })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
