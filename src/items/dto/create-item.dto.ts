import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateItemDto {
  @ApiProperty({ example: 'Item A' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 'Description for item A', required: false })
  @IsOptional()
  @IsString()
  description?: string;
}
