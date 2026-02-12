import { Test, TestingModule } from '@nestjs/testing';
import { GoogleAuthController } from './google-auth.controller';
import { AuthService } from './auth.service';

describe('GoogleAuthController', () => {
  let controller: GoogleAuthController;
  let authService: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GoogleAuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            login: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<GoogleAuthController>(GoogleAuthController);
    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('googleAuthRedirect', () => {
    it('should call authService.login', async () => {
      const req = { user: { id: '1', email: 'test@example.com' } };
      const result = { access_token: 'at', refresh_token: 'rt' };
      (authService.login as jest.Mock).mockResolvedValue(result);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const response = await controller.googleAuthRedirect(req as any);
      expect(response).toEqual(result);
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(authService.login).toHaveBeenCalledWith(req.user);
    });
  });
});
