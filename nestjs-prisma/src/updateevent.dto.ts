import {
  IsString,
  IsInt,
  IsOptional,
  Min,
  Max,
  IsNumber,
IsDate,
IsDecimal
} from 'class-validator';
import { Type } from 'class-transformer';
import { status_types } from './generated/prisma/enums.js';
import { PartialType } from '@nestjs/mapped-types';
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateEventDto {
  @ApiPropertyOptional({ type: Number })
  @IsNumber()
  clientId?: number;

  @ApiPropertyOptional({ type: String })
  @IsString()
  name?: string;

  @ApiPropertyOptional({ type: String })
  @IsString()
  address?: string;

  @ApiPropertyOptional({ type: Number })
  @IsOptional()
  @IsNumber()
  locationId?: number | null;

  @ApiPropertyOptional({ type: Date })
  @IsDate()
  startTime?: Date = new Date();

  @ApiPropertyOptional({ type: Number })
  @IsOptional()
  @IsNumber()
  duration?: number | null;

  @ApiProperty({
    enum: status_types,
    enumName: "status_types",
    example: status_types.draft,
  })
  @IsOptional()
  @IsString()
  status?: status_types;

  @ApiPropertyOptional({ type: Number })
  @IsDecimal()
  @IsOptional()
  estimatedBudget?: number | null;

  @ApiPropertyOptional({ type: Number })
  @IsOptional()
  @IsNumber()
  categoryId?: number | null;

  @ApiPropertyOptional({ type: Number })
  @IsOptional()
  @IsNumber()
  organizerId?: number | null;
}