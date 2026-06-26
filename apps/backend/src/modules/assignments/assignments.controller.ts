import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { PERMISSIONS } from '@audit/shared';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RequirePermission } from '../../common/permissions/require-permission.decorator';
import { PermissionGuard } from '../../common/permissions/permission.guard';
import { AssignmentsService } from './assignments.service';

@Controller('assignments')
@UseGuards(JwtAuthGuard, PermissionGuard)
export class AssignmentsController {
  constructor(private readonly assignmentsService: AssignmentsService) {}

  @Get()
  @RequirePermission(PERMISSIONS.ASSIGNMENT_READ)
  list() {
    return this.assignmentsService.listPlaceholder();
  }

  @Post()
  @RequirePermission(PERMISSIONS.ASSIGNMENT_CREATE)
  create() {
    return this.assignmentsService.createPlaceholder();
  }
}
