import {IsIn, IsOptional, IsString, IsUUID, MinLength} from 'class-validator';

export class CreateWellnessCheckinDto {
  @IsUUID()
  userId: string;

  @IsString()
  @MinLength(2)
  prompt: string;

  @IsOptional()
  @IsString()
  response?: string;

  @IsIn(['morning', 'afternoon', 'evening', 'custom'])
  period: 'morning' | 'afternoon' | 'evening' | 'custom';
}
