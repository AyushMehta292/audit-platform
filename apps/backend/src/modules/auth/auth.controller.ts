import { Body, Controller, Post } from '@nestjs/common';
import { OtpPurpose } from '@audit/shared';
import { AuthService } from './auth.service';
import { LoginPasswordDto } from './dto/login-password.dto';
import { LoginOtpRequestDto, LoginOtpVerifyDto } from './dto/login-otp.dto';
import { ForgotPasswordRequestDto, ResetPasswordDto } from './dto/reset-password.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() dto: LoginPasswordDto) {
    return this.authService.loginWithPassword(dto.mobile, dto.password);
  }

  @Post('otp/request')
  requestOtp(@Body() dto: LoginOtpRequestDto) {
    return this.authService.requestOtp(dto.mobile, dto.purpose ?? OtpPurpose.LOGIN);
  }

  @Post('otp/verify')
  verifyOtp(@Body() dto: LoginOtpVerifyDto) {
    return this.authService.loginWithOtp(dto.mobile, dto.otp, dto.purpose ?? OtpPurpose.LOGIN);
  }

  @Post('forgot-password/request')
  forgotPassword(@Body() dto: ForgotPasswordRequestDto) {
    return this.authService.requestOtp(dto.mobile, OtpPurpose.FORGOT_PASSWORD);
  }

  @Post('forgot-password/reset')
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto.mobile, dto.otp, dto.newPassword);
  }
}
