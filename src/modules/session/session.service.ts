import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSessionDto } from './dto/create-session.dto';

@Injectable()
export class SessionService {
  constructor(private prisma: PrismaService) { }

  async create(createSessionDto: CreateSessionDto, userId: string) {
    const { workoutId, name, startTime, endTime, date, repeat, endDate } =
      createSessionDto;

    // Verify workout ownership
    const workout = await this.prisma.workout.findUnique({
      where: { id: workoutId },
    });

    if (!workout || workout.userId !== userId) {
      throw new NotFoundException(`Workout with ID ${workoutId} not found`);
    }

    if (repeat) {
      if (!endDate) {
        throw new BadRequestException(
          'End date is required for repeating sessions',
        );
      }

      const startDateObj = new Date(date);
      const endDateObj = new Date(endDate);

      if (endDateObj < startDateObj) {
        throw new BadRequestException('End date must be after start date');
      }
    }

    const sessionName = name || workout.title || 'Session';

    const session = await this.prisma.session.create({
      data: {
        workoutId,
        name: sessionName,
        startTime,
        endTime,
        startDate: new Date(date),
        endDate: repeat && endDate ? new Date(endDate) : null,
        repeat,
        userId,
      },
    });
    return session;
  }

  async findByWorkoutId(workoutId: string) {
    const sessions = await this.prisma.session.findMany({
      where: { workoutId },
    });
    return sessions;
  }
}
