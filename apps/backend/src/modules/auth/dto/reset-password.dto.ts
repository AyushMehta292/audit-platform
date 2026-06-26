import { IsString, Matches, MinLength, Length } from 'class-validator';

export class ForgotPasswordRequestDto {
  @IsString()
  @Matches(/^\+91[6-9]\d{9}$/)
  mobile!: string;
}

export class ResetPasswordDto {
  @IsString()
  @Matches(/^\+91[6-9]\d{9}$/)
  mobile!: string;

  @IsString()
  @Length(6, 6)
  otp!: string;

  @IsString()
  @MinLength(8)
  newPassword!: string;
}
