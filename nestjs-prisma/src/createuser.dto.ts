import { Transform } from "class-transformer";
import {
  IsOptional,
  IsInt,
  IsString,
  IsEmail,
  MinLength,
  IsNotEmpty,
} from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty({ type: String })
  @IsString()
  @IsNotEmpty()
  username!: string;

  @ApiProperty({ type: String })
  @IsEmail()
  email!: string;

  @ApiPropertyOptional({ type: String, nullable: true })
  @IsOptional()
  role?: string | null;

  @ApiProperty({ type: String })
  @IsString()
  @MinLength(8, { message: "Password must be at least 8 characters" })
  password!: string;

  @ApiPropertyOptional({ type: Number, nullable: true })
  @Transform(({ value }) => {
    if (value === "" || value === null || value === undefined) return null;
    return value;
  })
  @IsOptional()
  locationId?: number | null;
}
