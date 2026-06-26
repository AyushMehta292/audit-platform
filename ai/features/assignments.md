# Feature: Assignments

## Summary

Admins assign a form version to an owned user with an expiry date and instance limit (overrides form default). Users see assignments in the mobile app.

## Status

- [x] Scaffolded
- [ ] API complete
- [ ] Web UI complete
- [ ] Mobile UI complete
- [ ] Offline support complete
- [ ] Tests complete

## Data model

```
Assignment
  - formVersionId, assigneeUserId, assignedByAdminId
  - expiryDate, instanceLimit
```

## API endpoints

| Method | Path | Permission | Description |
|--------|------|------------|-------------|
| GET | `/api/v1/assignments` | `assignment:read` | List (scoped) |
| POST | `/api/v1/assignments` | `assignment:create` | Create assignment |
| PATCH | `/api/v1/assignments/:id` | `assignment:update` | Update expiry/limit |

## Events (BullMQ)

| Queue | Payload | Handler |
|-------|---------|---------|
| `approval.notify` (future) | assignment created | Push notify user |

## Permissions

| Permission | Roles | Scope |
|------------|-------|-------|
| `assignment:read` | user, admin, superadmin | self/owned/system |
| `assignment:create` | admin, superadmin | owned/system |
| `assignment:update` | admin, superadmin | owned/system |

## Offline behavior (mobile)

- Pull sync writes to `assignments_local` SQLite table
- User sees assignments even when offline
- Expired assignments hidden locally based on `expiryDate`

## i18n

- Assignment displays form title from bilingual `FormVersion.title`
- UI: `assignments.title`, `assignments.expires`

## Test plan (Vitest)

- [ ] Admin cannot assign to user not owned
- [ ] Instance limit defaults from form when not provided
- [ ] User pull sync returns only own assignments

## Open questions

- Can admin extend expiry after assignment?
- Bulk assignment to multiple users?

## Changelog

| Date | Author | Change |
|------|--------|--------|
| 2026-06-26 | AI | Initial scaffold |
