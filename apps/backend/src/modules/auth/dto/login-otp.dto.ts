import { IsString, Matches, Length, IsOptional, IsEnum } from 'class-validator';
import { OtpPurpose } from '@audit/shared';

export class LoginOtpRequestDto {
  @IsString()
  @Matches(/^\+91[6-9]\d{9}$/)
  mobile!: string;

  @IsOptional()
  @IsEnum(OtpPurpose)
  purpose?: OtpPurpose;
}

export class LoginOtpVerifyDto {
  @IsString()
  @Matches(/^\+91[6-9]\d{9}$/)
  mobile!: string;

  @IsString()
  @Length(6, 6)
  otp!: string;

  @IsOptional()
  @IsEnum(OtpPurpose)
  purpose?: OtpPurpose;
}
