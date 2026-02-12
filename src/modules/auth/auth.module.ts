import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { GoogleStrategy } from './google.strategy';
import { JwtStrategy } from './jwt.strategy';
import { RefreshTokenStrategy } from './refresh-token.strategy';
import { AuthController } from './auth.controller';
import { GoogleAuthController } from './google-auth.controller';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { PrismaModule } from '../prisma/prisma.module';
// import { UserModule } from '../user/user.module'; // Avoid circular dependency if possible, verify if needed.
// PrismaModule is enough for direct DB access in AuthService.

@Module({
  imports: [
    PassportModule,
    PrismaModule,
    JwtModule.register({}), // Global settings can be overridden in sign/verify calls
  ],
  controllers: [AuthController, GoogleAuthController],
  providers: [AuthService, GoogleStrategy, JwtStrategy, RefreshTokenStrategy],
  exports: [AuthService],
})
export class AuthModule {}
