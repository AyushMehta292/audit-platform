import { describe, expect, it, beforeEach } from 'vitest';
import { UserRole } from '@audit/shared';
import {
  loadPolicyCached,
  clearPolicyCache,
  permissionEntries,
  matchPermissionEntry,
} from './permission.policy';
import { enforceScope, principalFromJwt } from './permission.scope';

describe('permission policy', () => {
  beforeEach(() => {
    clearPolicyCache();
  });

  it('loads permissions.yaml', () => {
    const policy = loadPolicyCached();
    expect(policy.version).toBe(1);
    expect(policy.permissions['form:create']).toBeDefined();
  });

  it('returns entries for form:create', () => {
    const policy = loadPolicyCached();
    const entries = permissionEntries(policy, 'form:create');
    expect(entries.length).toBeGreaterThan(0);
    expect(entries.some((e) => e.role === 'admin')).toBe(true);
  });

  it('matches admin principal to form:create', () => {
    const policy = loadPolicyCached();
    const entries = permissionEntries(policy, 'form:create');
    const principal = { principalType: 'user', role: 'admin' };
    const match = entries.find((e) => matchPermissionEntry(principal, e));
    expect(match).toBeDefined();
    expect(match?.scope).toBe('owned');
  });

  it('rejects user role for form:create', () => {
    const policy = loadPolicyCached();
    const entries = permissionEntries(policy, 'form:create');
    const principal = { principalType: 'user', role: 'user' };
    const match = entries.find((e) => matchPermissionEntry(principal, e));
    expect(match).toBeUndefined();
  });
});

describe('permission scope', () => {
  const adminPrincipal = principalFromJwt({
    sub: 'admin-1',
    role: UserRole.ADMIN,
    mobile: '+919876543210',
  });

  const superPrincipal = principalFromJwt({
    sub: 'super-1',
    role: UserRole.SUPERADMIN,
    mobile: '+919876543211',
  });

  const userPrincipal = principalFromJwt({
    sub: 'user-1',
    role: UserRole.USER,
    mobile: '+919876543212',
  });

  it('system scope allows superadmin only', () => {
    expect(enforceScope(superPrincipal, 'system', {})).toBe(true);
    expect(enforceScope(adminPrincipal, 'system', {})).toBe(false);
  });

  it('self scope allows own records', () => {
    expect(enforceScope(userPrincipal, 'self', { targetUserId: 'user-1' })).toBe(true);
    expect(enforceScope(userPrincipal, 'self', { targetUserId: 'other' })).toBe(false);
  });

  it('owned scope allows admin for owned users', () => {
    expect(enforceScope(adminPrincipal, 'owned', { ownerAdminId: 'admin-1' })).toBe(true);
    expect(enforceScope(adminPrincipal, 'owned', { ownerAdminId: 'other-admin' })).toBe(false);
  });
});
