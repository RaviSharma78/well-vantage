import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingService {
  constructor(private prisma: PrismaService) {}

  async create(createBookingDto: CreateBookingDto, userId: string) {
    const { sessionId, date, time } = createBookingDto;

    const session = await this.prisma.session.findUnique({
      where: { id: sessionId },
    });

    if (!session) {
      throw new NotFoundException(`Session with ID ${sessionId} not found`);
    }

    const bookingDate = new Date(date);
    const bookingTime = time;

    if (!session.repeat) {
      // If repeat is false, date must match startDate
      const sessionDate = session.startDate.toISOString().split('T')[0];
      if (date !== sessionDate) {
        throw new BadRequestException(
          `Booking date must match session date: ${sessionDate}`,
        );
      }
    } else {
      // If repeat is true, date must be between startDate and endDate
      if (
        bookingDate < session.startDate ||
        (session.endDate && bookingDate > session.endDate)
      ) {
        throw new BadRequestException('Booking date is out of session range');
      }
    }

    // Validate time
    if (bookingTime < session.startTime || bookingTime > session.endTime) {
      throw new BadRequestException(
        `Booking time must be between ${session.startTime} and ${session.endTime}`,
      );
    }

    return this.prisma.booking.create({
      data: {
        sessionId,
        userId,
        date: bookingDate,
        status: 'CONFIRMED',
      },
    });
  }
}
