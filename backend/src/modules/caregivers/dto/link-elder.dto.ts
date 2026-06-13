import {IsString, IsUUID, MinLength} from 'class-validator';

export class LinkElderDto {
  @IsUUID()
  caregiverId: string;

  @IsUUID()
  elderId: string;

  @IsString()
  @MinLength(8)
  elderPassword: string;
}
