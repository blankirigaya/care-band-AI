import {Role} from '@prisma/client';
import {IsEmail, IsEnum, IsInt, IsOptional, IsString, Min, MinLength} from 'class-validator';

export class RegisterDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  age?: number;

  @IsEnum(Role)
  role: Role;
}
