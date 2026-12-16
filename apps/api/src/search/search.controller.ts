import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { rentalDays, toDate } from '../common/dates.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { SearchVehiclesDto } from './search.dto.js';

const PAGE_SIZE = 50;

@Controller()
export class SearchController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('destinations')
  destinations() {
    return this.prisma.destination.findMany({
      select: { slug: true, name: true, state: true },
      orderBy: { name: 'asc' },
    });
  }

  /** Listed vehicles of verified partners that are free for every requested day. */
  @Get('vehicles')
  async vehicles(@Query() query: SearchVehiclesDto) {
    if (query.return < query.pickup) {
      throw new BadRequestException('return must be on or after pickup');
    }
    const vehicles = await this.prisma.vehicle.findMany({
      where: {
        isListed: true,
        category: query.category,
        destination: { slug: query.destination },
        partner: { status: 'VERIFIED' },
        bookings: {
          none: {
            status: { in: ['PENDING', 'CONFIRMED'] },
            pickupDate: { lte: toDate(query.return) },
            returnDate: { gte: toDate(query.pickup) },
          },
        },
      },
      select: {
        id: true,
        name: true,
        category: true,
        dailyRatePaise: true,
        depositPaise: true,
        currency: true,
        partner: { select: { businessName: true } },
      },
      orderBy: [{ dailyRatePaise: 'asc' }, { id: 'asc' }],
      take: PAGE_SIZE,
    });
    const days = rentalDays(query.pickup, query.return);
    return vehicles.map(({ partner, ...vehicle }) => ({
      ...vehicle,
      partnerName: partner.businessName,
      days,
      rentalPaise: vehicle.dailyRatePaise * days,
    }));
  }
}
