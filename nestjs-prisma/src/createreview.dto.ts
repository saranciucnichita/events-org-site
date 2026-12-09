import {
  IsOptional,
  IsInt
} from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class UserRatingDto {
  @ApiProperty({ type: Number })
  @IsInt()
  userId!: number;

  @ApiProperty({ type: Number })
  @IsInt()
  reviewerId!: number;

  @ApiPropertyOptional({ type: Number })
  @IsOptional()
  @IsInt()
  mark?: number;

  @ApiPropertyOptional({ type: String })
  @IsOptional()
  comment?: string;
}