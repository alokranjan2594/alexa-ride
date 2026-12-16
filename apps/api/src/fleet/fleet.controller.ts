import {
  Body,
  ConflictException,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { Authenticated, CurrentUser } from '../auth/auth.guard.js';
import type { User } from '../generated/prisma/client.js';
import { PartnersService } from '../partners/partners.service.js';
import { isUniqueViolation } from '../prisma/errors.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateVehicleDto, UpdateVehicleDto } from './fleet.dto.js';

/** A verified partner managing their own vehicles. */
@Authenticated()
@Controller('partners/me/vehicles')
export class FleetController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly partners: PartnersService,
  ) {}

  @Get()
  async list(@CurrentUser() user: User) {
    const partner = await this.partners.requireVerified(user.id);
    return this.prisma.vehicle.findMany({
      where: { partnerId: partner.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  @Post()
  async create(@CurrentUser() user: User, @Body() dto: CreateVehicleDto) {
    const partner = await this.partners.requireVerified(user.id);
    try {
      return await this.prisma.vehicle.create({
        data: { ...dto, partnerId: partner.id, destinationId: partner.destinationId },
      });
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflictException('That registration number is already listed');
      }
      throw error;
    }
  }

  @Patch(':id')
  async update(
    @CurrentUser() user: User,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateVehicleDto,
  ) {
    const partner = await this.partners.requireVerified(user.id);
    const [vehicle] = await this.prisma.vehicle.updateManyAndReturn({
      where: { id, partnerId: partner.id },
      data: dto,
    });
    if (!vehicle) throw new NotFoundException('Vehicle not found');
    return vehicle;
  }
}
