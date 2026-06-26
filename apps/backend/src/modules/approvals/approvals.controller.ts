import { Controller, Post, UseGuards } from '@nestjs/common';
import { PERMISSIONS } from '@audit/shared';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RequirePermission } from '../../common/permissions/require-permission.decorator';
import { PermissionGuard } from '../../common/permissions/permission.guard';
import { ApprovalsService } from './approvals.service';

@Controller('approvals')
@UseGuards(JwtAuthGuard, PermissionGuard)
export class ApprovalsController {
  constructor(private readonly approvalsService: ApprovalsService) {}

  @Post('admin')
  @RequirePermission(PERMISSIONS.APPROVAL_ADMIN)
  adminDecision() {
    return this.approvalsService.adminDecisionPlaceholder();
  }

  @Post('superadmin')
  @RequirePermission(PERMISSIONS.APPROVAL_SUPERADMIN)
  superadminDecision() {
    return this.approvalsService.superadminDecisionPlaceholder();
  }

  @Post('reopen')
  @RequirePermission(PERMISSIONS.APPROVAL_REOPEN)
  reopen() {
    return this.approvalsService.reopenPlaceholder();
  }
}
