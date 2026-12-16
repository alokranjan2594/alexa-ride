import { Transform } from 'class-transformer';
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, Length, Matches, Max, Min } from 'class-validator';
import { Trim } from '../auth/auth.dto.js';
import { VehicleCategory } from '../generated/prisma/client.js';

const MAX_PAISE = 1_00_00_000; // ₹1,00,000

export class CreateVehicleDto {
  @IsEnum(VehicleCategory)
  category: VehicleCategory;

  @Trim()
  @IsString()
  @Length(2, 80)
  name: string;

  /** Stored without spaces or dashes: "hp 01 ab 1234" becomes "HP01AB1234". */
  @Transform(({ value }) =>
    typeof value === 'string' ? value.replace(/[\s-]/g, '').toUpperCase() : value,
  )
  @Matches(/^([A-Z]{2}\d{1,2}[A-Z]{0,3}\d{4}|\d{2}BH\d{4}[A-Z]{1,2})$/, {
    message: 'registrationNumber must look like HP01AB1234',
  })
  registrationNumber: string;

  @IsInt()
  @Min(1)
  @Max(MAX_PAISE)
  dailyRatePaise: number;

  @IsInt()
  @Min(0)
  @Max(MAX_PAISE)
  depositPaise: number;
}

export class UpdateVehicleDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(MAX_PAISE)
  dailyRatePaise?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(MAX_PAISE)
  depositPaise?: number;

  @IsOptional()
  @IsBoolean()
  isListed?: boolean;
}
