import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateBookingDto {
  @IsNotEmpty()
  @IsString()
  sessionId: string;

  @IsNotEmpty()
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Date must be in YYYY-MM-DD format',
  })
  date: string; // YYYY-MM-DD

  @IsNotEmpty()
  @IsString()
  time: string; // HH:mm
}
