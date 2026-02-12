import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            refreshTokens: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('refreshTokens', () => {
    it('should call authService.refreshTokens', async () => {
      const req = { user: { sub: '1', refreshToken: 'rt' } };
      const tokens = { access_token: 'at', refresh_token: 'rt' };
      (authService.refreshTokens as jest.Mock).mockResolvedValue(tokens);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const result = await controller.refreshTokens(req as any);
      expect(result).toEqual(tokens);
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(authService.refreshTokens).toHaveBeenCalledWith('1', 'rt');
    });
  });
});
