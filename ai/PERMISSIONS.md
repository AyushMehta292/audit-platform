# Permissions

Authorization follows the **edge-server** pattern: action-based permissions defined in YAML, enforced via a guard — not route-based role checks in controllers.

## Source of truth

- **YAML policy**: `apps/backend/permissions.yaml`
- **Guard**: `apps/backend/src/common/permissions/permission.guard.ts`
- **Decorator**: `@RequirePermission('form:create')`
- **Shared keys**: `packages/shared/src/permissions.ts`

## YAML shape

```yaml
version: 1

principal_types:
  user:
    roles: [user, admin, superadmin]

defaults:
  auth: jwt

permissions:
  form:create:
    auth: jwt
    roles:
      - principal_type: user
        role: admin
        scope: owned
      - principal_type: user
        role: superadmin
        scope: system
```

## Scopes (flat model)

| Scope | Meaning |
|-------|---------|
| `self` | Actor's own records only (e.g. user's own submissions) |
| `owned` | Admin's owned users and their related records |
| `system` | Superadmin global access |

## Evaluation flow

1. Extract JWT → build `Principal` (id, role, mobile)
2. Load cached `permissions.yaml`
3. Find permission entry (e.g. `form:create`)
4. Match first role entry where `principal_type` + `role` match
5. Enforce scope:
   - `self`: target resource belongs to `principal.id`
   - `owned`: target user's `ownerAdminId === principal.id`
   - `system`: superadmin only, no further check

## Adding a new permission

1. Add to `apps/backend/permissions.yaml`
2. Add constant to `packages/shared/src/permissions.ts`
3. Decorate controller method: `@RequirePermission(PERMISSIONS.X)`
4. Document in relevant `ai/features/*.md`
5. Add Vitest test in `permission.policy.spec.ts`

## UI gating

Web and mobile should import `PERMISSIONS` from `@audit/shared` to hide/show actions. **Server guard is authoritative** — UI checks are UX only.

## Reference

Mirrors [edge-server/permissions.yaml](../../edge-server/permissions.yaml) and [edge-server/api/permissions.py](../../edge-server/api/permissions.py).
