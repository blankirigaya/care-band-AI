import {IsDateString, IsInt, IsNumber, IsOptional, IsUUID, Max, Min} from 'class-validator';

export class CreateHealthRecordDto {
  @IsUUID()
  userId: string;

  @IsInt()
  @Min(20)
  @Max(240)
  heartRate: number;

  @IsInt()
  @Min(0)
  steps: number;

  @IsNumber()
  @Min(0)
  @Max(24)
  sleepHours: number;

  @IsInt()
  @Min(0)
  @Max(100)
  batteryLevel: number;

  @IsOptional()
  @IsDateString()
  timestamp?: string;
}
