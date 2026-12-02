import { ExecutionContext, Injectable, CanActivate } from '@nestjs/common';
import { AuthService } from '../auth/auth.service.js';
import { UserService } from '../user/user.service.js';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest();

    const { authorization } = request.headers;

    try {
      const data = this.authService.checkToken(
        (authorization ?? '').split(' ')[1],
      );

      request.tokenPayload = data;

      request.user = await this.userService.show(data.id);

      return data;
    } catch (e) {
      return false;
    }
  }
}
