import { Controller, Get, Post, Query, UseGuards } from '@nestjs/common';
import { PERMISSIONS } from '@audit/shared';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RequirePermission } from '../../common/permissions/require-permission.decorator';
import { PermissionGuard } from '../../common/permissions/permission.guard';
import { SyncService } from './sync.service';

@Controller('sync')
@UseGuards(JwtAuthGuard, PermissionGuard)
export class SyncController {
  constructor(private readonly syncService: SyncService) {}

  @Post('push')
  @RequirePermission(PERMISSIONS.SYNC_PUSH)
  push() {
    return this.syncService.pushPlaceholder();
  }

  @Get('pull')
  @RequirePermission(PERMISSIONS.SYNC_PULL)
  pull(@Query('since') since?: string) {
    return this.syncService.pullPlaceholder(since);
  }
}
