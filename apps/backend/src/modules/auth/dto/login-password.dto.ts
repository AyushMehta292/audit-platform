import { IsString, Matches, MinLength, IsOptional, IsEnum } from 'class-validator';
import { OtpPurpose } from '@audit/shared';

export class LoginPasswordDto {
  @IsString()
  @Matches(/^\+91[6-9]\d{9}$/)
  mobile!: string;

  @IsString()
  @MinLength(8)
  password!: string;
}
