import {IsPhoneNumber, IsString, IsUUID, MinLength} from 'class-validator';

export class CreateCaregiverDto {
  @IsUUID()
  userId: string;

  @IsString()
  @MinLength(2)
  name: string;

  @IsPhoneNumber()
  phone: string;

  @IsString()
  @MinLength(2)
  relationship: string;
}
