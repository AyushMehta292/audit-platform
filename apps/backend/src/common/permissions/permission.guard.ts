import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '@audit/shared';
import { PERMISSION_KEY } from './require-permission.decorator';
import {
  loadPolicyCached,
  permissionEntries,
  matchPermissionEntry,
} from './permission.policy';
import { enforceScope, principalFromJwt } from './permission.scope';
import type { PermissionScope, ScopeContext } from './permission.types';

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const permission = this.reflector.getAllAndOverride<string>(PERMISSION_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!permission) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user as { sub: string; role: UserRole; mobile: string } | undefined;

    if (!user) {
      throw new UnauthorizedException('Authentication required');
    }

    const principal = principalFromJwt(user);
    const policy = loadPolicyCached();
    const entries = permissionEntries(policy, permission);

    const entry = entries.find((e) => matchPermissionEntry(principal, e));
    if (!entry) {
      throw new ForbiddenException('Forbidden');
    }

    const scope = entry.scope as PermissionScope;
    const ctx = this.buildScopeContext(request, scope);

    if (!enforceScope(principal, scope, ctx)) {
      throw new ForbiddenException('Forbidden (scope)');
    }

    request.principal = principal;
    request.permissionScope = scope;
    return true;
  }

  private buildScopeContext(request: Record<string, unknown>, scope: PermissionScope): ScopeContext {
    const params = (request.params as Record<string, string>) ?? {};
    const query = (request.query as Record<string, string>) ?? {};
    const body = (request.body as Record<string, string>) ?? {};
    const user = request.user as { sub: string };

    const ctx: ScopeContext = { userId: user?.sub };

    if (scope === 'self' || scope === 'owned') {
      ctx.targetUserId =
        params.userId || params.assigneeUserId || query.userId || body.assigneeUserId;
      ctx.ownerAdminId = body.ownerAdminId;
    }

    return ctx;
  }
}
