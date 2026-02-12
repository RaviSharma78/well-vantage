import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import { WorkoutService } from './workout.service';
import { CreateWorkoutDto } from './dto/create-workout.dto';
// Assuming JwtAuthGuard is available in a shared location or I can import it from auth module if exported,
// strictly speaking it's usually in auth folder.
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

import { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface';

@Controller('workouts')
export class WorkoutController {
  constructor(private readonly workoutService: WorkoutService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body() createWorkoutDto: CreateWorkoutDto,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.workoutService.create(createWorkoutDto, req.user.userId);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll(@Request() req: AuthenticatedRequest) {
    return this.workoutService.findAll(req.user.userId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async remove(@Param('id') id: string, @Request() req: AuthenticatedRequest) {
    return this.workoutService.remove(id, req.user.userId);
  }
}
