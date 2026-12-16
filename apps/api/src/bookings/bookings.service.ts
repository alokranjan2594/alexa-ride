import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { rentalDays, toDate, toDay, todayInIndia } from '../common/dates.js';
import type { Env } from '../config.js';
import { type Booking, type BookingStatus, Prisma } from '../generated/prisma/client.js';
import { PartnersService } from '../partners/partners.service.js';
import { isUniqueViolation } from '../prisma/errors.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateBookingDto } from './bookings.dto.js';

const MAX_DAYS = 30;
const MAX_ADVANCE_DAYS = 365;

const withVehicle = {
  vehicle: { select: { id: true, name: true, category: true } },
} satisfies Prisma.BookingInclude;

const present = <T extends Booking>(booking: T) => ({
  ...booking,
  idempotencyKey: undefined,
  pickupDate: toDay(booking.pickupDate),
  returnDate: toDay(booking.returnDate),
});

/** The database's Booking_no_overlap constraint rejected the dates. */
const isOverlap = (error: unknown) =>
  error instanceof Error && JSON.stringify([error.message, error]).includes('Booking_no_overlap');

@Injectable()
export class BookingsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly partners: PartnersService,
    private readonly config: ConfigService<Env, true>,
  ) {}

  async create(travellerId: string, idempotencyKey: string, dto: CreateBookingDto) {
    const repeat = await this.findRepeat(travellerId, idempotencyKey, dto);
    if (repeat) return repeat;

    this.checkDates(dto);
    const vehicle = await this.prisma.vehicle.findFirst({
      where: { id: dto.vehicleId, isListed: true, partner: { status: 'VERIFIED' } },
      include: { partner: true },
    });
    if (!vehicle) throw new NotFoundException('Vehicle not found');
    if (vehicle.partner.userId === travellerId) {
      throw new BadRequestException('You cannot book your own vehicle');
    }

    const platformFeePaise = this.config.get('PLATFORM_FEE_PAISE', { infer: true });
    try {
      // Nested writes run in one transaction.
      const booking = await this.prisma.booking.create({
        data: {
          travellerId,
          idempotencyKey,
          vehicleId: vehicle.id,
          pickupDate: toDate(dto.pickup),
          returnDate: toDate(dto.return),
          rentalPaise: vehicle.dailyRatePaise * rentalDays(dto.pickup, dto.return),
          depositPaise: vehicle.depositPaise,
          platformFeePaise,
          currency: vehicle.currency,
          history: { create: { status: 'PENDING', changedById: travellerId } },
          feeEntries: {
            create: { type: 'ASSESSED', amountPaise: platformFeePaise, currency: vehicle.currency },
          },
        },
        include: withVehicle,
      });
      return present(booking);
    } catch (error) {
      if (isUniqueViolation(error) || isOverlap(error)) {
        // The same request may have been sent twice at once, and the other copy won.
        const winner = await this.findRepeat(travellerId, idempotencyKey, dto);
        if (winner) return winner;
        throw new ConflictException('That vehicle is already booked for some of those days');
      }
      throw error;
    }
  }

  async listForTraveller(travellerId: string) {
    const bookings = await this.prisma.booking.findMany({
      where: { travellerId },
      include: withVehicle,
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
    return bookings.map(present);
  }

  async listForPartner(userId: string) {
    const partner = await this.partners.findMine(userId);
    const bookings = await this.prisma.booking.findMany({
      where: { vehicle: { partnerId: partner.id } },
      include: { ...withVehicle, traveller: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
    return bookings.map(present);
  }

  async confirm(userId: string, id: string) {
    const partner = await this.partners.requireVerified(userId);
    return this.changeStatus(userId, 'CONFIRMED', ['PENDING'], {
      id,
      vehicle: { partnerId: partner.id },
    });
  }

  async decline(userId: string, id: string) {
    return this.changeStatus(userId, 'DECLINED', ['PENDING'], {
      id,
      vehicle: { partner: { userId } },
    });
  }

  /** Either side can cancel until the pickup day has passed. */
  async cancel(userId: string, id: string) {
    return this.changeStatus(
      userId,
      'CANCELLED',
      ['PENDING', 'CONFIRMED'],
      { id, OR: [{ travellerId: userId }, { vehicle: { partner: { userId } } }] },
      { pickupDate: { gte: toDate(todayInIndia()) } },
    );
  }

  private async changeStatus(
    userId: string,
    to: BookingStatus,
    from: BookingStatus[],
    access: Prisma.BookingWhereInput,
    condition: Prisma.BookingWhereInput = {},
  ) {
    return this.prisma.$transaction(async (tx) => {
      // Finding out that it exists needs access; the update itself is atomic.
      const current = await tx.booking.findFirst({ where: access });
      if (!current) throw new NotFoundException('Booking not found');

      const { count } = await tx.booking.updateMany({
        where: { AND: [{ id: current.id, status: { in: from } }, condition] },
        data: { status: to },
      });
      if (count === 0) {
        throw new ConflictException('This booking can no longer be changed that way');
      }
      await tx.bookingStatusHistory.create({
        data: { bookingId: current.id, status: to, changedById: userId },
      });
      if (to === 'DECLINED' || to === 'CANCELLED') {
        await tx.bookingFeeEntry.create({
          data: {
            bookingId: current.id,
            type: 'REVERSED',
            amountPaise: -current.platformFeePaise,
            currency: current.currency,
          },
        });
      }
      const updated = await tx.booking.findUniqueOrThrow({
        where: { id: current.id },
        include: withVehicle,
      });
      return present(updated);
    });
  }

  private async findRepeat(travellerId: string, idempotencyKey: string, dto: CreateBookingDto) {
    const booking = await this.prisma.booking.findUnique({
      where: { travellerId_idempotencyKey: { travellerId, idempotencyKey } },
      include: withVehicle,
    });
    if (!booking) return null;
    const same =
      booking.vehicleId === dto.vehicleId &&
      toDay(booking.pickupDate) === dto.pickup &&
      toDay(booking.returnDate) === dto.return;
    if (!same) throw new ConflictException('That Idempotency-Key was used for another booking');
    return present(booking);
  }

  private checkDates({ pickup, return: dropoff }: CreateBookingDto) {
    const today = todayInIndia();
    if (pickup < today) throw new BadRequestException('pickup cannot be in the past');
    if (dropoff < pickup) throw new BadRequestException('return must be on or after pickup');
    if (rentalDays(pickup, dropoff) > MAX_DAYS) {
      throw new BadRequestException(`A booking can cover at most ${MAX_DAYS} days`);
    }
    if (rentalDays(today, pickup) > MAX_ADVANCE_DAYS) {
      throw new BadRequestException('pickup must be within a year');
    }
  }
}
