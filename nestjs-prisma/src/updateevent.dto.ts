import {
  IsString,
  IsInt,
  IsOptional,
  Min,
  Max,
  IsNumber,
  IsDate,
  IsDecimal,
} from "class-validator";
import { Type } from "class-transformer";
import { status_types } from "./generated/prisma/enums.js";
import { PartialType } from "@nestjs/mapped-types";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateEventDto {
  @ApiPropertyOptional({ type: Number })
  @IsInt()
  clientId?: number;

  @ApiPropertyOptional({ type: String })
  @IsString()
  name?: string;

  @ApiPropertyOptional({ type: String })
  @IsString()
  address?: string;

  @ApiPropertyOptional({ type: Number, nullable: true })
  @IsOptional()
  @IsInt()
  locationId?: number | null;

  @ApiPropertyOptional({ type: Date })
  @IsDate()
  startTime?: Date = new Date();

  @ApiPropertyOptional({ type: Number, nullable: true })
  @IsOptional()
  @IsInt()
  duration?: number | null;

  @ApiProperty({
    enum: status_types,
    enumName: "status_types",
    example: status_types.draft,
  })
  @IsOptional()
  @IsString()
  status?: status_types;

  @ApiPropertyOptional({ type: Number, nullable: true })
  @IsDecimal()
  @IsOptional()
  estimatedBudget?: number | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  @IsOptional()
  @IsInt()
  categoryId?: number | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  @IsOptional()
  @IsInt()
  organizerId?: number | null;
}
