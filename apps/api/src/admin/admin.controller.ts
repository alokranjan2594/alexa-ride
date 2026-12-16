import {
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Patch,
  Query,
} from '@nestjs/common';
import { IsEnum, IsOptional } from 'class-validator';
import { Authenticated, CurrentUser } from '../auth/auth.guard.js';
import { PartnerStatus, type User } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';

class ListPartnersDto {
  @IsOptional()
  @IsEnum(PartnerStatus)
  status?: PartnerStatus;
}

class SetPartnerStatusDto {
  @IsEnum(PartnerStatus)
  status: PartnerStatus;
}

@Authenticated('ADMIN')
@Controller('admin')
export class AdminController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('partner-enquiries')
  enquiries() {
    return this.prisma.partnerEnquiry.findMany({ orderBy: { createdAt: 'desc' }, take: 200 });
  }

  @Get('partners')
  partners(@Query() { status }: ListPartnersDto) {
    return this.prisma.partner.findMany({
      where: { status },
      include: {
        destination: { select: { slug: true, name: true } },
        user: { select: { name: true, email: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 200,
    });
  }

  @Patch('partners/:id')
  async setStatus(
    @CurrentUser() admin: User,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() { status }: SetPartnerStatusDto,
  ) {
    return this.prisma.$transaction(async (tx) => {
      const [partner] = await tx.partner.updateManyAndReturn({ where: { id }, data: { status } });
      if (!partner) throw new NotFoundException('Partner not found');
      await tx.auditLog.create({
        data: { actorId: admin.id, action: `partner.status.${status}`, entityId: id },
      });
      return partner;
    });
  }
}
