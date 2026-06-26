import { readFileSync } from 'fs';
import { join } from 'path';
import * as yaml from 'js-yaml';
import type { PermissionPolicy } from './permission.types';

let cachedPolicy: PermissionPolicy | null = null;

export function getPolicyPath(): string {
  return join(process.cwd(), 'permissions.yaml');
}

export function loadPolicy(): PermissionPolicy {
  const raw = readFileSync(getPolicyPath(), 'utf8');
  const parsed = yaml.load(raw) as PermissionPolicy;
  return parsed;
}

export function loadPolicyCached(): PermissionPolicy {
  if (!cachedPolicy) {
    cachedPolicy = loadPolicy();
  }
  return cachedPolicy;
}

export function clearPolicyCache(): void {
  cachedPolicy = null;
}

export function permissionEntries(
  policy: PermissionPolicy,
  permission: string,
): PermissionPolicy['permissions'][string]['roles'] {
  const def = policy.permissions[permission];
  if (!def) {
    return [];
  }
  return def.roles ?? [];
}

export function matchPermissionEntry(
  principal: { principalType: string; role: string },
  entry: { principal_type: string; role: string },
): boolean {
  return (
    entry.principal_type === principal.principalType &&
    entry.role === principal.role
  );
}
