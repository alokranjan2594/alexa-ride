import { applyDecorators } from '@nestjs/common';
import { IsISO8601, Matches } from 'class-validator';

const DAY_MS = 86_400_000;

/** A calendar date such as 2026-12-19, with no time part. */
export function IsCalendarDate() {
  return applyDecorators(
    Matches(/^\d{4}-\d{2}-\d{2}$/, { message: '$property must look like 2026-12-19' }),
    IsISO8601({ strict: true }),
  );
}

export const toDate = (day: string) => new Date(`${day}T00:00:00Z`);
export const toDay = (date: Date) => date.toISOString().slice(0, 10);

/** Today's date in India, where every destination is. */
export const todayInIndia = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

/** Both days count, so a same-day rental is one day. */
export const rentalDays = (pickup: string, dropoff: string) =>
  (toDate(dropoff).getTime() - toDate(pickup).getTime()) / DAY_MS + 1;
