import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { Partner } from '../generated/prisma/client.js';
import { isUniqueViolation } from '../prisma/errors.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { PartnerApplicationDto } from './partners.dto.js';

@Injectable()
export class PartnersService {
  constructor(private readonly prisma: PrismaService) {}

  async enquire(email: string): Promise<void> {
    // Repeats are ignored and look the same, so the form can't reveal who signed up.
    await this.prisma.partnerEnquiry.createMany({ data: { email }, skipDuplicates: true });
  }

  async apply(userId: string, dto: PartnerApplicationDto): Promise<Partner> {
    const destination = await this.prisma.destination.findUnique({
      where: { slug: dto.destination },
    });
    if (!destination) throw new BadRequestException('Unknown destination');
    try {
      return await this.prisma.partner.create({
        data: {
          userId,
          destinationId: destination.id,
          businessName: dto.businessName,
          phone: dto.phone,
        },
      });
    } catch (error) {
      if (isUniqueViolation(error)) throw new ConflictException('You have already applied');
      throw error;
    }
  }

  async findMine(userId: string): Promise<Partner> {
    const partner = await this.prisma.partner.findUnique({ where: { userId } });
    if (!partner) throw new NotFoundException('You have not applied as a partner');
    return partner;
  }

  async requireVerified(userId: string): Promise<Partner> {
    const partner = await this.prisma.partner.findUnique({ where: { userId } });
    if (partner?.status !== 'VERIFIED') {
      throw new ForbiddenException('Only verified partners can do this');
    }
    return partner;
  }
}
