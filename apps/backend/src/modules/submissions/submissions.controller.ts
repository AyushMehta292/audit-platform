import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { PERMISSIONS } from '@audit/shared';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RequirePermission } from '../../common/permissions/require-permission.decorator';
import { PermissionGuard } from '../../common/permissions/permission.guard';
import { SubmissionsService } from './submissions.service';

@Controller('submissions')
@UseGuards(JwtAuthGuard, PermissionGuard)
export class SubmissionsController {
  constructor(private readonly submissionsService: SubmissionsService) {}

  @Get()
  @RequirePermission(PERMISSIONS.SUBMISSION_READ)
  list() {
    return this.submissionsService.listPlaceholder();
  }

  @Post()
  @RequirePermission(PERMISSIONS.SUBMISSION_CREATE)
  create() {
    return this.submissionsService.createPlaceholder();
  }

  @Post('submit')
  @RequirePermission(PERMISSIONS.SUBMISSION_SUBMIT)
  submit() {
    return this.submissionsService.submitPlaceholder();
  }
}
