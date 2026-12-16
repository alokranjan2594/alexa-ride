import { createHash, randomBytes } from 'node:crypto';
import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import type { User } from '../generated/prisma/client.js';
import { isUniqueViolation } from '../prisma/errors.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { LoginDto, RegisterDto } from './auth.dto.js';
import { hashPassword, verifyPassword } from './password.js';

export const SESSION_DAYS = 30;

const hashToken = (token: string) => createHash('sha256').update(token).digest('hex');
// Checked when the email is unknown, so both failures take the same time.
const dummyHash = hashPassword(randomBytes(16).toString('hex'));

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async register(dto: RegisterDto): Promise<User> {
    const passwordHash = await hashPassword(dto.password);
    try {
      return await this.prisma.user.create({
        data: { email: dto.email, name: dto.name, passwordHash },
      });
    } catch (error) {
      if (isUniqueViolation(error)) throw new ConflictException('That email is already registered');
      throw error;
    }
  }

  async checkCredentials(dto: LoginDto): Promise<User> {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    const matches = await verifyPassword(dto.password, user?.passwordHash ?? (await dummyHash));
    if (!user || !matches) throw new UnauthorizedException('Wrong email or password');
    return user;
  }

  async startSession(userId: string): Promise<string> {
    const token = randomBytes(32).toString('base64url');
    const now = Date.now();
    await this.prisma.session.deleteMany({ where: { userId, expiresAt: { lt: new Date(now) } } });
    await this.prisma.session.create({
      data: {
        userId,
        tokenHash: hashToken(token),
        expiresAt: new Date(now + SESSION_DAYS * 86_400_000),
      },
    });
    return token;
  }

  async findUser(token: string): Promise<User | null> {
    const session = await this.prisma.session.findUnique({
      where: { tokenHash: hashToken(token), expiresAt: { gt: new Date() } },
      include: { user: true },
    });
    return session?.user ?? null;
  }

  async endSession(token: string): Promise<void> {
    await this.prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } });
  }
}
