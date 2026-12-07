import {
  IsString,
  IsInt,
  IsOptional,
  Min,
  Max,
  IsNumber,
  IsNotEmpty,
  MinLength,
  IsEmail
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateUserDto {
  @ApiPropertyOptional({ type: String })
  @IsString()
  username?: string | undefined;

  @ApiPropertyOptional({ type: String })
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ type: String })
  @IsOptional()
  @IsString()
  role?: string | null;

  @ApiPropertyOptional({ type: Number })
  @IsOptional()
  @IsNumber()
  locationId?: number | null;

  @ApiPropertyOptional({ type: String })
  @IsOptional()
  @IsString()
  @MinLength(8)
  password?: string;
}
