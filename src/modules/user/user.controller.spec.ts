import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserService } from './user.service';

describe('UserController', () => {
  let controller: UserController;
  let userService: UserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: {
            findOne: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<UserController>(UserController);
    userService = module.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getMe', () => {
    it('should return user info', async () => {
      const req = { user: { email: 'test@example.com' } };
      const user = { id: '1', email: 'test@example.com', name: 'Test User' };
      (userService.findOne as jest.Mock).mockResolvedValue(user);

      const result = await controller.getMe(req);
      expect(result).toEqual(user);
    });

    it('should return message if user not found', async () => {
      const req = { user: { email: 'unknown@example.com' } };
      (userService.findOne as jest.Mock).mockResolvedValue(null);

      const result = await controller.getMe(req);
      expect(result).toEqual({ message: 'User not found' });
    });
  });
});
