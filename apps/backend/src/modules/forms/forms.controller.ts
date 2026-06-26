import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { PERMISSIONS } from '@audit/shared';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RequirePermission } from '../../common/permissions/require-permission.decorator';
import { PermissionGuard } from '../../common/permissions/permission.guard';
import { FormsService } from './forms.service';

@Controller('forms')
@UseGuards(JwtAuthGuard, PermissionGuard)
export class FormsController {
  constructor(private readonly formsService: FormsService) {}

  @Get()
  @RequirePermission(PERMISSIONS.FORM_READ)
  list() {
    return this.formsService.listPlaceholder();
  }

  @Post()
  @RequirePermission(PERMISSIONS.FORM_CREATE)
  create() {
    return this.formsService.createPlaceholder();
  }
}
