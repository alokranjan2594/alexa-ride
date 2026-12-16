import { IsUUID } from 'class-validator';
import { IsCalendarDate } from '../common/dates.js';

export class CreateBookingDto {
  @IsUUID()
  vehicleId: string;

  @IsCalendarDate()
  pickup: string;

  @IsCalendarDate()
  return: string;
}
