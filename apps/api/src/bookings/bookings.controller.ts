import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { Authenticated, CurrentUser } from '../auth/auth.guard.js';
import type { User } from '../generated/prisma/client.js';
import { CreateBookingDto } from './bookings.dto.js';
import { BookingsService } from './bookings.service.js';

@Authenticated()
@Controller()
export class BookingsController {
  constructor(private readonly bookings: BookingsService) {}

  /** Sending the same Idempotency-Key again returns the first booking. */
  @Post('bookings')
  create(
    @CurrentUser() user: User,
    @Headers('idempotency-key') key: string | undefined,
    @Body() dto: CreateBookingDto,
  ) {
    if (!key || !/^[\w-]{8,100}$/.test(key)) {
      throw new BadRequestException(
        'An Idempotency-Key header of 8-100 letters, digits, _ or - is required',
      );
    }
    return this.bookings.create(user.id, key, dto);
  }

  @Get('bookings')
  mine(@CurrentUser() user: User) {
    return this.bookings.listForTraveller(user.id);
  }

  @Get('partners/me/bookings')
  forPartner(@CurrentUser() user: User) {
    return this.bookings.listForPartner(user.id);
  }

  @HttpCode(200)
  @Post('bookings/:id/confirm')
  confirm(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.bookings.confirm(user.id, id);
  }

  @HttpCode(200)
  @Post('bookings/:id/decline')
  decline(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.bookings.decline(user.id, id);
  }

  @HttpCode(200)
  @Post('bookings/:id/cancel')
  cancel(@CurrentUser() user: User, @Param('id', ParseUUIDPipe) id: string) {
    return this.bookings.cancel(user.id, id);
  }
}
