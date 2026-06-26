# Feature: Submissions & Approvals

## Summary

Users fill assigned forms on mobile (offline), capture selfie, and submit for approval. Admins approve/reject; superadmin may final-approve. Rejection allows refill. Reopen rules depend on approval level.

## Status

- [x] Scaffolded
- [ ] API complete
- [ ] Web UI complete
- [ ] Mobile UI complete
- [ ] Offline support complete
- [ ] Tests complete

## Data model

```
Submission
  - assignmentId, userId, instanceIndex, answers (Json)
  - status: draft | submitted | admin_approved | super_approved | rejected | reopened
  - clientUuid (unique), selfieImageId, gpsLat, gpsLng, userRemark

ApprovalEvent (append-only)
  - submissionId, actorId, action, level, remark
```

## State machine

```
Draft → Submitted → AdminApproved → SuperApproved
                  ↘ Rejected → Draft
AdminApproved → Reopened → Draft
SuperApproved → Reopened (superadmin only)
```

## API endpoints

| Method | Path | Permission | Description |
|--------|------|------------|-------------|
| GET | `/api/v1/submissions` | `submission:read` | List submissions |
| POST | `/api/v1/submissions` | `submission:create` | Create draft |
| PATCH | `/api/v1/submissions/:id` | `submission:update` | Update answers |
| POST | `/api/v1/submissions/submit` | `submission:submit` | Submit + selfie |
| POST | `/api/v1/approvals/admin` | `approval:admin` | Admin approve/reject |
| POST | `/api/v1/approvals/superadmin` | `approval:superadmin` | Final approve |
| POST | `/api/v1/approvals/reopen` | `approval:reopen` | Reopen with new expiry |

## Events (BullMQ)

| Queue | Payload | Handler |
|-------|---------|---------|
| `sync.ingest` | submission upsert | Persist from mobile outbox |
| `approval.notify` (future) | status change | Notify user |

## Permissions

| Permission | Roles | Scope |
|------------|-------|-------|
| `submission:*` | user (self), admin (owned), superadmin | per action |
| `approval:admin` | admin, superadmin | owned/system |
| `approval:superadmin` | superadmin | system |
| `approval:reopen` | admin (own approvals), superadmin | owned/system |

## Offline behavior (mobile)

- Draft saved to `submissions_local`
- Submit enqueues `submission.upsert` in outbox
- Pull sync updates status (approved/rejected)
- User can edit only `draft` or `rejected` locally

## i18n

- User remark: free text (any language)
- Status labels in UI translation files

## Test plan (Vitest)

- [ ] State transition guards (cannot approve draft)
- [ ] Admin cannot reopen superadmin-approved without superadmin
- [ ] Instance limit enforced per assignment
- [ ] Idempotent submission via clientUuid

## Open questions

- In-app "request permission" flow for admin reopening super-approved?
- Partial save vs full instance save?

## Changelog

| Date | Author | Change |
|------|--------|--------|
| 2026-06-26 | AI | Initial scaffold |
