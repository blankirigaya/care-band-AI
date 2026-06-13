import {IsDateString, IsOptional, IsString, IsUUID, MinLength} from 'class-validator';

export class CreateVoiceConversationDto {
  @IsUUID()
  userId: string;

  @IsString()
  @MinLength(1)
  transcript: string;

  @IsOptional()
  @IsDateString()
  timestamp?: string;
}
