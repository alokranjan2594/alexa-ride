import { Transform } from 'class-transformer';
import { IsEmail, IsString, Length, MaxLength } from 'class-validator';

export const Trim = () =>
  Transform(({ value }) => (typeof value === 'string' ? value.trim() : value));
export const NormaliseEmail = () =>
  Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value));

export class LoginDto {
  @NormaliseEmail()
  @IsEmail()
  email: string;

  @IsString()
  @MaxLength(200)
  password: string;
}

export class RegisterDto {
  @NormaliseEmail()
  @IsEmail()
  email: string;

  @IsString()
  @Length(10, 200)
  password: string;

  @Trim()
  @IsString()
  @Length(1, 100)
  name: string;
}
