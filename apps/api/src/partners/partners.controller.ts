import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { Authenticated, CurrentUser } from '../auth/auth.guard.js';
import type { User } from '../generated/prisma/client.js';
import { PartnerApplicationDto, PartnerEnquiryDto } from './partners.dto.js';
import { PartnersService } from './partners.service.js';

@Controller()
export class PartnersController {
  constructor(private readonly partners: PartnersService) {}

  @Throttle({ default: { ttl: 60_000, limit: 5 } })
  @HttpCode(202)
  @Post('partner-enquiries')
  async enquire(@Body() dto: PartnerEnquiryDto) {
    await this.partners.enquire(dto.email);
    return { received: true };
  }

  @Authenticated()
  @Post('partners')
  apply(@CurrentUser() user: User, @Body() dto: PartnerApplicationDto) {
    return this.partners.apply(user.id, dto);
  }

  @Authenticated()
  @Get('partners/me')
  mine(@CurrentUser() user: User) {
    return this.partners.findMine(user.id);
  }
}
