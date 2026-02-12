import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

import { AuthenticatedRequest } from '../auth/interfaces/authenticated-request.interface';

@Controller('me')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async getMe(@Req() req: AuthenticatedRequest) {
    const user = await this.userService.findOne(req.user.email);
    if (!user) {
      // Should not happen if token is valid but user deleted
      return { message: 'User not found' };
    }
    return user;
  }
}
