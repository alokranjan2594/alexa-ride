import { Body, Controller, Get, HttpCode, Post, Req, Res } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Throttle } from '@nestjs/throttler';
import type { CookieOptions, Request, Response } from 'express';
import type { Env } from '../config.js';
import type { User } from '../generated/prisma/client.js';
import { LoginDto, RegisterDto } from './auth.dto.js';
import { Authenticated, CurrentUser, SESSION_COOKIE } from './auth.guard.js';
import { AuthService, SESSION_DAYS } from './auth.service.js';

const present = ({ id, email, name, role }: User) => ({ id, email, name, role });

@Controller('auth')
export class AuthController {
  private readonly cookie: CookieOptions;

  constructor(
    private readonly auth: AuthService,
    config: ConfigService<Env, true>,
  ) {
    this.cookie = {
      httpOnly: true,
      sameSite: 'lax',
      secure: config.get('NODE_ENV', { infer: true }) === 'production',
      path: '/',
    };
  }

  @Throttle({ default: { ttl: 60_000, limit: 10 } })
  @Post('register')
  async register(@Body() dto: RegisterDto, @Res({ passthrough: true }) response: Response) {
    return this.logIn(await this.auth.register(dto), response);
  }

  @Throttle({ default: { ttl: 60_000, limit: 10 } })
  @HttpCode(200)
  @Post('login')
  async login(@Body() dto: LoginDto, @Res({ passthrough: true }) response: Response) {
    return this.logIn(await this.auth.checkCredentials(dto), response);
  }

  @HttpCode(204)
  @Post('logout')
  async logout(@Req() request: Request, @Res({ passthrough: true }) response: Response) {
    const token: unknown = request.cookies[SESSION_COOKIE];
    if (typeof token === 'string') await this.auth.endSession(token);
    response.clearCookie(SESSION_COOKIE, this.cookie);
  }

  @Authenticated()
  @Get('me')
  me(@CurrentUser() user: User) {
    return present(user);
  }

  private async logIn(user: User, response: Response) {
    const token = await this.auth.startSession(user.id);
    response.cookie(SESSION_COOKIE, token, {
      ...this.cookie,
      maxAge: SESSION_DAYS * 86_400_000,
    });
    return present(user);
  }
}
