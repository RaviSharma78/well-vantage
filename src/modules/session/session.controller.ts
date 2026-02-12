import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
  Param,
} from '@nestjs/common';
import { SessionService } from './session.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

import { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface';

@Controller('sessions')
export class SessionController {
  constructor(private readonly sessionService: SessionService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body() createSessionDto: CreateSessionDto,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.sessionService.create(createSessionDto, req.user.userId);
  }

  @Get('workout/:workoutId')
  @UseGuards(JwtAuthGuard)
  async findByWorkoutId(@Param('workoutId') workoutId: string) {
    return this.sessionService.findByWorkoutId(workoutId);
  }
}
