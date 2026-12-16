import { Module } from '@nestjs/common';
import { PartnersModule } from '../partners/partners.module.js';
import { BookingsController } from './bookings.controller.js';
import { BookingsService } from './bookings.service.js';

@Module({
  imports: [PartnersModule],
  controllers: [BookingsController],
  providers: [BookingsService],
})
export class BookingsModule {}
