import {IsOptional, IsUUID} from 'class-validator';

export class VoiceChatDto {
  @IsOptional()
  @IsUUID()
  conversationId?: string;
}
