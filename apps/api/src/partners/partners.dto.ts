import { IsEmail, IsString, Length, Matches } from 'class-validator';
import { NormaliseEmail, Trim } from '../auth/auth.dto.js';

export class PartnerEnquiryDto {
  @NormaliseEmail()
  @IsEmail()
  email: string;
}

export class PartnerApplicationDto {
  @Trim()
  @IsString()
  @Length(2, 120)
  businessName: string;

  @Matches(/^\+91[6-9]\d{9}$/, { message: 'phone must look like +919876543210' })
  phone: string;

  /** Destination slug, such as "manali". */
  @IsString()
  destination: string;
}
