import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ForbiddenException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt');

describe('AuthService', () => {
  let service: AuthService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: PrismaService,
          useValue: {
            user: {
              findUnique: jest.fn(),
              create: jest.fn(),
              update: jest.fn(),
            },
          },
        },
        {
          provide: JwtService,
          useValue: {
            signAsync: jest.fn().mockResolvedValue('token'),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    prisma = module.get<PrismaService>(PrismaService);
    // jwtService = module.get<JwtService>(JwtService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('validateGoogleUser', () => {
    it('should return existing user if found', async () => {
      const details = {
        email: 'test@example.com',
        googleId: '123',
        firstName: 'John',
        lastName: 'Doe',
        picture: 'pic.jpg',
      };
      const user = {
        id: '1',
        email: 'test@example.com',
        googleId: '123',
        name: 'John Doe',
        avatar: 'pic.jpg',
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(user);

      const result = await service.validateGoogleUser(details);
      expect(result).toEqual(user);
    });

    it('should create new user if not found', async () => {
      const details = {
        email: 'new@example.com',
        googleId: '123',
        firstName: 'Jane',
        lastName: 'Doe',
        picture: 'pic.jpg',
      };
      const newUser = {
        id: '2',
        email: 'new@example.com',
        googleId: '123',
        name: 'Jane Doe',
        avatar: 'pic.jpg',
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);
      (prisma.user.create as jest.Mock).mockResolvedValue(newUser);

      const result = await service.validateGoogleUser(details);
      expect(result).toEqual(newUser);
    });
  });

  describe('login', () => {
    it('should return tokens and user info', async () => {
      const user = {
        id: '1',
        email: 'test@example.com',
        name: 'John Doe',
        avatar: 'pic.jpg',
      };
      const tokens = { access_token: 'at', refresh_token: 'rt' };

      jest.spyOn(service, 'getTokens').mockResolvedValue(tokens);
      jest.spyOn(service, 'updateRefreshToken').mockResolvedValue(undefined);

      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      const result = await service.login(user as any);

      expect(result).toEqual({
        ...tokens,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          avatar: user.avatar,
        },
      });
    });
  });

  describe('refreshTokens', () => {
    it('should throw ForbiddenException if user not found or no refresh token hash', async () => {
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);
      await expect(service.refreshTokens('1', 'rt')).rejects.toThrow(
        ForbiddenException,
      );
    });

    it('should throw ForbiddenException if refresh token does not match', async () => {
      const user = { id: '1', refreshTokenHash: 'hash' };
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(user);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(service.refreshTokens('1', 'rt')).rejects.toThrow(
        ForbiddenException,
      );
    });

    it('should return new tokens if valid', async () => {
      const user = {
        id: '1',
        email: 'test@example.com',
        refreshTokenHash: 'hash',
      };
      const tokens = { access_token: 'newAt', refresh_token: 'newRt' };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(user);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      jest.spyOn(service, 'getTokens').mockResolvedValue(tokens);
      jest.spyOn(service, 'updateRefreshToken').mockResolvedValue(undefined);

      const result = await service.refreshTokens('1', 'rt');
      expect(result).toEqual(tokens);
    });
  });
});
