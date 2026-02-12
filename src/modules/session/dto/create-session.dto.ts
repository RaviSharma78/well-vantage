import {
  IsNotEmpty,
  IsString,
  IsBoolean,
  IsOptional,
  Matches,
} from 'class-validator';

export class CreateSessionDto {
  @IsNotEmpty()
  @IsString()
  workoutId: string;

  @IsOptional()
  @IsString()
  name?: string;

  @IsNotEmpty()
  @IsString()
  startTime: string; // HH:mm

  @IsNotEmpty()
  @IsString()
  endTime: string; // HH:mm

  @IsNotEmpty()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Date must be in YYYY-MM-DD format',
  })
  date: string; // YYYY-MM-DD

  @IsBoolean()
  repeat: boolean;

  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Date must be in YYYY-MM-DD format',
  })
  endDate?: string; // YYYY-MM-DD, required if repeat is true
}
