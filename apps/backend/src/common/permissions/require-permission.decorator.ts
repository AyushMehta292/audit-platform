import { SetMetadata } from '@nestjs/common';
import type { PermissionKey } from '@audit/shared';

export const PERMISSION_KEY = 'permission';

export const RequirePermission = (permission: PermissionKey) =>
  SetMetadata(PERMISSION_KEY, permission);
