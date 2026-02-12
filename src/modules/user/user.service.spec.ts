import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';
import { PrismaService } from '../prisma/prisma.service';

describe('UserService', () => {
  let service: UserService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: PrismaService,
          useValue: {
            user: {
              findUnique: jest.fn(),
              findFirst: jest.fn(),
              create: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findOne', () => {
    it('should return a user by email', async () => {
      const user = { id: '1', email: 'test@example.com', name: 'Test User' };
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(user);

      const result = await service.findOne('test@example.com');
      expect(result).toEqual(user);
    });
  });

  describe('seedDummyUser', () => {
    it('should create dummy user if not exists', async () => {
      (prisma.user.findFirst as jest.Mock).mockResolvedValue(null);
      await service.seedDummyUser();
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(prisma.user.create).toHaveBeenCalled();
    });

    it('should not create dummy user if exists', async () => {
      (prisma.user.findFirst as jest.Mock).mockResolvedValue({
        id: '1',
        email: 'well_user',
      });
      await service.seedDummyUser();
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(prisma.user.create).not.toHaveBeenCalled();
    });
  });
});
