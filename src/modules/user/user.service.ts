import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '@prisma/client';

@Injectable()
export class UserService implements OnModuleInit {
  constructor(private prisma: PrismaService) {}

  async onModuleInit() {
    await this.seedDummyUser();
  }

  async seedDummyUser() {
    const email = 'well_user';
    const password = 'strongpassword123';

    // Check if user exists
    const existingUser = await this.prisma.user.findFirst({
      where: { email },
    });

    if (!existingUser) {
      console.log('Seeding dummy user...');
      await this.prisma.user.create({
        data: {
          email,
          password,
          name: 'Well User',
        },
      });
      console.log('Dummy user seeded.');
    }
  }

  async findOne(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async getDummyUser(): Promise<User | null> {
    return this.prisma.user.findFirst({
      where: { email: 'well_user' },
    });
  }
}
