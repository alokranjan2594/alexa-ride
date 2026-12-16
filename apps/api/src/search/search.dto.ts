import { IsEnum, IsOptional, IsString } from 'class-validator';
import { IsCalendarDate } from '../common/dates.js';
import { VehicleCategory } from '../generated/prisma/client.js';

export class SearchVehiclesDto {
  /** Destination slug, such as "manali". */
  @IsString()
  destination: string;

  @IsCalendarDate()
  pickup: string;

  @IsCalendarDate()
  return: string;

  @IsOptional()
  @IsEnum(VehicleCategory)
  category?: VehicleCategory;
}
