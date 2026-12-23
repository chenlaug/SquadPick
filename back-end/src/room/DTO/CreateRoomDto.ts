import {
  IsArray,
  IsEnum,
  IsInt,
  IsNumber,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { Platform } from '../../generated/prisma/browser.js';

class CreateRoomDto {
  @IsInt()
  @Min(1)
  @Max(20)
  playerCount: number;

  @IsEnum(Platform)
  platform: Platform;

  @IsNumber()
  @Min(0)
  maxPrice: number;

  @IsArray()
  @IsString({ each: true })
  genres: string[];
}

export default CreateRoomDto;
