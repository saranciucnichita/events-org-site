import {
  IsString,
  IsInt,
  IsOptional,
  Min,
  Max,
  IsNumber,
  IsNotEmpty,
  MinLength,
  IsEmail,
} from "class-validator";
import { Type } from "class-transformer";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UpdateUserDto {
  @ApiPropertyOptional({ type: String })
  @IsString()
  @IsOptional()
  username?: string;

  @ApiPropertyOptional({ type: String })
  @IsEmail()
  @IsOptional()
  email?: string;

  @ApiPropertyOptional({ type: String, nullable: true })
  @IsOptional()
  @IsString()
  role?: string | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  @IsOptional()
  @IsInt()
  locationId?: number | null;

  @ApiPropertyOptional({ type: String })
  @IsOptional()
  @IsString()
  @MinLength(8)
  password?: string;
}
