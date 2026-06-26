import { UserRole } from '@audit/shared';
import type { Principal, PermissionScope, ScopeContext } from './permission.types';

export function enforceScope(
  principal: Principal,
  scope: PermissionScope,
  ctx: ScopeContext,
): boolean {
  switch (scope) {
    case 'system':
      return principal.role === UserRole.SUPERADMIN;

    case 'self':
      if (ctx.targetUserId) {
        return ctx.targetUserId === principal.id;
      }
      if (ctx.userId) {
        return ctx.userId === principal.id;
      }
      return true;

    case 'owned':
      if (principal.role === UserRole.SUPERADMIN) {
        return true;
      }
      if (principal.role !== UserRole.ADMIN) {
        return false;
      }
      if (ctx.ownerAdminId !== undefined) {
        return ctx.ownerAdminId === principal.id;
      }
      if (ctx.targetUserId) {
        return ctx.targetUserId !== principal.id;
      }
      return true;

    default:
      return false;
  }
}

export function principalFromJwt(payload: {
  sub: string;
  role: UserRole;
  mobile: string;
}): Principal {
  return {
    id: payload.sub,
    role: payload.role,
    mobile: payload.mobile,
    principalType: 'user',
  };
}
