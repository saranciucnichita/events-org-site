import { Transform } from 'class-transformer';
import { IsOptional, IsInt, IsString, IsEmail, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty({ type: String })
  @IsString()
  username: string = '';

  @ApiProperty({ type: String })
  @IsEmail()
  email: string = '';

  @ApiPropertyOptional({ type: String })
  @IsOptional()
  role?: string | null;

  @ApiProperty({ type: String })
  @IsString()
  @MinLength(8)
  password!: string;

  @ApiPropertyOptional({ type: Number })
  @IsOptional()
  locationId?: number | null;
}
