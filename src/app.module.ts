import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './modules/prisma/prisma.module';
import { UserModule } from './modules/user/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { WorkoutModule } from './modules/workout/workout.module';
import { SessionModule } from './modules/session/session.module';
import { BookingModule } from './modules/booking/booking.module';

@Module({
  imports: [
    PrismaModule,
    UserModule,
    AuthModule,
    WorkoutModule,
    SessionModule,
    BookingModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
