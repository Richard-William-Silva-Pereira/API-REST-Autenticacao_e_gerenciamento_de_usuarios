import { ExecutionContext, Injectable, CanActivate } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decoratorsCustom/roles.decorator.js';
import { Role } from '../enums/role.enum.js';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  async canActivate(context: ExecutionContext) {
    const requeredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    console.log('Requered:' + requeredRoles);
    if (!requeredRoles) {
      return true;
    }
    const { user } = context.switchToHttp().getRequest();
    const rolesFilted = requeredRoles.filter((role) => role === user.role);
    return rolesFilted.length > 0;
  }
}
