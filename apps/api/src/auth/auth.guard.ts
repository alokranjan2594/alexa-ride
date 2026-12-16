import {
  applyDecorators,
  type CanActivate,
  createParamDecorator,
  type ExecutionContext,
  ForbiddenException,
  Injectable,
  SetMetadata,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import type { Role, User } from '../generated/prisma/client.js';
import { AuthService } from './auth.service.js';

export const SESSION_COOKIE = 'alexa_ride_session';
const ROLE = 'role';

type AuthedRequest = Request & { user: User };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly auth: AuthService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthedRequest>();
    const token: unknown = request.cookies[SESSION_COOKIE];
    const user = typeof token === 'string' ? await this.auth.findUser(token) : null;
    if (!user) throw new UnauthorizedException('Please log in');

    const role = this.reflector.getAllAndOverride<Role | undefined>(ROLE, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (role && user.role !== role) throw new ForbiddenException();

    request.user = user;
    return true;
  }
}

/** Requires a logged-in user, and the given role when there is one. */
export const Authenticated = (role?: Role) =>
  applyDecorators(SetMetadata(ROLE, role), UseGuards(AuthGuard));

export const CurrentUser = createParamDecorator(
  (_: unknown, context: ExecutionContext) =>
    context.switchToHttp().getRequest<AuthedRequest>().user,
);
