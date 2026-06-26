export interface Msg91SendOtpResult {
  success: boolean;
  message: string;
}

export interface Msg91VerifyOtpResult {
  success: boolean;
  message: string;
}

export abstract class Msg91Adapter {
  abstract sendOtp(mobile: string, otp: string, purpose: string): Promise<Msg91SendOtpResult>;
  abstract verifyOtp(mobile: string, otp: string): Promise<Msg91VerifyOtpResult>;
}

export const MSG91_ADAPTER = Symbol('MSG91_ADAPTER');
