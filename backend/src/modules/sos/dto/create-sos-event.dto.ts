import {IsDateString, IsOptional, IsString, IsUUID, MinLength} from 'class-validator';

export class CreateSOSEventDto {
  @IsUUID()
  userId: string;

  @IsString()
  @MinLength(2)
  message: string;

  @IsOptional()
  @IsDateString()
  timestamp?: string;
}
