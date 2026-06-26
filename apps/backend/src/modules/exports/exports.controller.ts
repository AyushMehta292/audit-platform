import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { PERMISSIONS } from '@audit/shared';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RequirePermission } from '../../common/permissions/require-permission.decorator';
import { PermissionGuard } from '../../common/permissions/permission.guard';
import { ExportsService } from './exports.service';

@Controller('exports')
@UseGuards(JwtAuthGuard, PermissionGuard)
export class ExportsController {
  constructor(private readonly exportsService: ExportsService) {}

  @Post()
  @RequirePermission(PERMISSIONS.EXPORT_CREATE)
  create() {
    return this.exportsService.createPlaceholder();
  }

  @Get(':id')
  @RequirePermission(PERMISSIONS.EXPORT_READ)
  getStatus() {
    return this.exportsService.getStatusPlaceholder();
  }
}
