import { IsNotEmpty, IsString, IsInt, IsOptional } from 'class-validator';

export class CreateWorkoutExerciseDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsInt()
  sets?: number;

  @IsOptional()
  @IsString()
  reps?: string;

  @IsOptional()
  @IsString()
  description?: string;
}
