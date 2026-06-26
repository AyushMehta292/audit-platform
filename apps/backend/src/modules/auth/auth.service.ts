import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  Inject,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { randomInt } from 'crypto';
import { OtpPurpose, UserRole } from '@audit/shared';
import { PrismaService } from '../../prisma/prisma.service';
import { MSG91_ADAPTER, Msg91Adapter } from './msg91.adapter';
import type { JwtPayload } from './jwt.strategy';

const BCRYPT_ROUNDS = 12;
const OTP_EXPIRY_MINUTES = 10;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    @Inject(MSG91_ADAPTER) private readonly msg91: Msg91Adapter,
  ) {}

  async loginWithPassword(mobile: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { mobile } });
    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.issueTokens(user);
  }

  async requestOtp(mobile: string, purpose: OtpPurpose) {
    const user = await this.prisma.user.findUnique({ where: { mobile } });
    if (!user && purpose === OtpPurpose.LOGIN) {
      throw new BadRequestException('User not found');
    }

    const otp = String(randomInt(100000, 999999));
    const otpHash = await bcrypt.hash(otp, BCRYPT_ROUNDS);
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

    await this.prisma.otpSession.create({
      data: {
        mobile,
        otpHash,
        purpose,
        expiresAt,
        userId: user?.id,
      },
    });

    await this.msg91.sendOtp(mobile, otp, purpose);
    return { message: 'OTP sent', expiresInMinutes: OTP_EXPIRY_MINUTES };
  }

  async loginWithOtp(mobile: string, otp: string, purpose: OtpPurpose) {
    const session = await this.prisma.otpSession.findFirst({
      where: {
        mobile,
        purpose,
        usedAt: null,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!session) {
      throw new UnauthorizedException('Invalid or expired OTP');
    }

    const valid = await bcrypt.compare(otp, session.otpHash);
    if (!valid) {
      throw new UnauthorizedException('Invalid OTP');
    }

    await this.prisma.otpSession.update({
      where: { id: session.id },
      data: { usedAt: new Date() },
    });

    const user = await this.prisma.user.findUnique({ where: { mobile } });
    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found');
    }

    return this.issueTokens(user);
  }

  async resetPassword(mobile: string, otp: string, newPassword: string) {
    await this.loginWithOtp(mobile, otp, OtpPurpose.FORGOT_PASSWORD);

    const passwordHash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
    await this.prisma.user.update({
      where: { mobile },
      data: { passwordHash },
    });

    return { message: 'Password reset successful' };
  }

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, BCRYPT_ROUNDS);
  }

  private async issueTokens(user: {
    id: string;
    mobile: string;
    role: string;
    locale: string;
    ownerAdminId: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  }) {
    const payload: JwtPayload = {
      sub: user.id,
      role: user.role as UserRole,
      mobile: user.mobile,
    };

    const accessToken = this.jwt.sign(payload, {
      secret: this.config.get('app.jwtSecret'),
      expiresIn: this.config.get('app.jwtAccessExpiresIn'),
    });

    const refreshToken = this.jwt.sign({ sub: user.id, type: 'refresh' }, {
      secret: this.config.get('app.jwtSecret'),
      expiresIn: this.config.get('app.jwtRefreshExpiresIn'),
    });

    const refreshHash = await bcrypt.hash(refreshToken, BCRYPT_ROUNDS);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await this.prisma.refreshToken.create({
      data: {
        userId: user.id,
        tokenHash: refreshHash,
        expiresAt,
      },
    });

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        mobile: user.mobile,
        role: user.role,
        locale: user.locale,
        ownerAdminId: user.ownerAdminId,
        isActive: user.isActive,
        createdAt: user.createdAt.toISOString(),
        updatedAt: user.updatedAt.toISOString(),
      },
    };
  }
}
