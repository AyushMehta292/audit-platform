import { UserRole } from '@audit/shared';

export type PermissionScope = 'self' | 'owned' | 'system';

export interface Principal {
  id: string;
  role: UserRole;
  mobile: string;
  principalType: 'user';
}

export interface PermissionRoleEntry {
  principal_type: string;
  role: string;
  scope: PermissionScope;
}

export interface PermissionDefinition {
  auth: string;
  roles: PermissionRoleEntry[];
}

export interface PermissionPolicy {
  version: number;
  principal_types: Record<string, { roles: string[] }>;
  defaults: Record<string, string>;
  permissions: Record<string, PermissionDefinition>;
}

export interface ScopeContext {
  userId?: string;
  targetUserId?: string;
  ownerAdminId?: string;
}
