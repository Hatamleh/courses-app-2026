import { Controller, Post, Body, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { SeedService } from './seed.service';
import { SeedDatabaseDto } from './dto';

@ApiTags('Seed')
@Controller('seed')
export class SeedController {
  constructor(private readonly seedService: SeedService) {}

  @Post('database')
  @ApiOperation({ 
    summary: 'Seed database with test data',
    description: 'Seeds the database with test users and courses. Requires a specific password for security.'
  })
  @ApiBody({
    type: SeedDatabaseDto,
    description: 'Seed request containing the password'
  })
  @ApiResponse({
    status: 200,
    description: 'Database seeded successfully',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        message: { type: 'string', example: 'Database seeded successfully' },
        data: {
          type: 'object',
          properties: {
            usersCreated: { type: 'number', example: 3 },
            coursesCreated: { type: 'number', example: 30 },
            likesCreated: { type: 'number', example: 12 }
          }
        }
      }
    }
  })
  @ApiResponse({
    status: 403,
    description: 'Invalid seed password',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 403 },
        message: { type: 'string', example: 'Invalid seed password' },
        error: { type: 'string', example: 'Forbidden' }
      }
    }
  })
  @UsePipes(new ValidationPipe({ 
    whitelist: true, 
    forbidNonWhitelisted: false, // Allow non-whitelisted for this endpoint
    transform: true 
  }))
  async seedDatabase(@Body() seedDatabaseDto: SeedDatabaseDto) {
    return this.seedService.seedDatabase(seedDatabaseDto.password);
  }
}
