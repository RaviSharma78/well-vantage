import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWorkoutDto } from './dto/create-workout.dto';

@Injectable()
export class WorkoutService {
  constructor(private prisma: PrismaService) {}

  async create(createWorkoutDto: CreateWorkoutDto, userId: string) {
    const { title, description, days } = createWorkoutDto;

    return this.prisma.workout.create({
      data: {
        title,
        description,
        userId,
        days: {
          create: days.map((day) => ({
            title: day.title,
            dayNumber: day.dayNumber,
            exercises: {
              create: day.exercises.map((exercise) => ({
                name: exercise.name,
                sets: exercise.sets,
                reps: exercise.reps,
                description: exercise.description,
              })),
            },
          })),
        },
      },
      include: {
        days: {
          include: {
            exercises: true,
          },
        },
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.workout.findMany({
      where: { userId },
      include: {
        days: {
          include: {
            exercises: true,
          },
        },
      },
    });
  }

  async remove(id: string, userId: string) {
    const workout = await this.prisma.workout.findUnique({
      where: { id },
    });

    if (!workout || workout.userId !== userId) {
      throw new NotFoundException(`Workout with ID ${id} not found`);
    }

    return this.prisma.workout.delete({
      where: { id },
    });
  }
}
