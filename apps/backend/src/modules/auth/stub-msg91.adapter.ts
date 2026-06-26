import { Injectable, Logger } from '@nestjs/common';
import { Msg91Adapter, Msg91SendOtpResult, Msg91VerifyOtpResult } from './msg91.adapter';

/**
 * Stub MSG91 adapter for development.
 * Replace with real HTTP client when MSG91 credentials are configured.
 */
@Injectable()
export class StubMsg91Adapter extends Msg91Adapter {
  private readonly logger = new Logger(StubMsg91Adapter.name);

  async sendOtp(mobile: string, otp: string, purpose: string): Promise<Msg91SendOtpResult> {
    this.logger.log(`[STUB MSG91] sendOtp to ${mobile} purpose=${purpose} otp=${otp}`);
    return { success: true, message: 'OTP sent (stub)' };
  }

  async verifyOtp(_mobile: string, _otp: string): Promise<Msg91VerifyOtpResult> {
    return { success: true, message: 'OTP verified (stub)' };
  }
}
