import { ApiProperty } from '@nestjs/swagger';

export class SeedDatabaseDto {
  @ApiProperty({
    description: 'Password required to authorize database seeding',
    example: 'QAcart@2026!',
    required: true,
  })
  password: string;
}
