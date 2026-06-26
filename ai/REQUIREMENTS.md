# Requirements

Living document capturing everything understood about the Audit Application. Update when requirements change.

**Last updated**: 2026-06-26

---

## 1. Product overview

An **audit application** for conducting field surveys/audits via configurable forms. Three services:

| Service | Stack | Users |
|---------|-------|-------|
| Backend | NestJS, PostgreSQL, Prisma, BullMQ | API for all clients |
| Web dashboard | Next.js | Admin, Superadmin |
| Mobile app | Expo (Android + iOS) | Regular users |

---

## 2. User roles

| Role | Created how | Access |
|------|-------------|--------|
| **Superadmin** | Seeded directly in DB | Global: all forms, users, exports, approvals |
| **Admin** | Created by superadmin | Manages owned users, creates/assigns forms, approves submissions |
| **User** (regular) | Created by admin | Fills assigned forms via mobile app |

### Ownership model (flat tenancy)

- No multi-tenant organizations in v1
- Each regular user belongs to exactly one admin (`ownerAdminId`)
- Admin can only assign/approve for their owned users
- Superadmin bypasses ownership (`system` scope)

---

## 3. Authentication

- Login: **Indian mobile number** (`+91XXXXXXXXXX`) + **password**
- Optional **OTP login** (MSG91)
- **Forgot password** via MSG91 OTP
- Superadmin not self-registerable; seeded via `pnpm db:seed`

---

## 4. Forms

### Form builder (web — admin/superadmin)

- Google Forms-like builder
- Field types: short text, long text, number, single/multi choice, dropdown, date, time, rating, section header, photo
- Conditional field visibility (show field when another field equals value)
- **Bilingual**: every label/title/description in **English + Hindi** (`{ en, hi }`)
- Default **instance limit** per form (how many times a user can fill it)

### Form versioning

- Forms are versioned; assignments pin to a `FormVersion`
- Editing a published form creates a new version (future iteration detail)

---

## 5. Assignments

- Admin assigns a form version to a user
- **Expiry date** required
- **Instance limit** overridable per assignment (default from form)
- User sees assigned forms in mobile app

---

## 6. Submissions & approval workflow

### User flow (mobile)

1. Open assigned form (offline capable)
2. Fill all fields for one instance
3. Capture **selfie** (front camera only, no gallery/back camera)
4. GPS coordinates **watermarked** on lower part of selfie image
5. Optional remark
6. Submit for approval

### Approval state machine

```
Draft → Submitted → AdminApproved → SuperApproved (locked)
                  ↘ Rejected → Draft (user refills)
AdminApproved → Reopened → Draft (with new expiry)
SuperApproved → Reopened (superadmin only)
```

### Rules

| Action | Who | Notes |
|--------|-----|-------|
| Approve/reject submission | Admin (owned users) | With optional remark |
| Final approve | Superadmin | Locks submission |
| Reopen admin-approved | Admin who approved | Sets new expiry |
| Reopen superadmin-approved | Superadmin only | Admin must request permission (future: request flow) |
| Reject | Admin | User can refill |

---

## 7. Selfie & GPS

- **Front camera only** — no back camera, no picking from gallery
- **Live capture** at submit time
- **GPS watermark** burned into lower portion of image on-device (required for offline)
- Uploaded to **Cloudinary** on sync

---

## 8. Exports

| Who | Scope |
|-----|-------|
| Superadmin | All forms, all users, all admins |
| Admin | Own users and their submissions only |

Formats: **PDF** and **XLSX**

Export dimensions:
- By form
- By user
- By admin

Generated async via BullMQ; stored on Cloudinary; download via signed URL.

---

## 9. Offline-first (critical)

> **No data loss is acceptable.**

### Approach

- Local SQLite on device (expo-sqlite + Drizzle)
- Outbox queue for pending writes
- `clientUuid` on every write for idempotent server ingestion
- BullMQ worker processes sync events
- Pull sync for assignment/status updates

See [OFFLINE_SYNC.md](./OFFLINE_SYNC.md).

---

## 10. Permissions

- YAML action-based policy (mirrors edge-server)
- File: `apps/backend/permissions.yaml`
- NestJS `PermissionGuard` + `@RequirePermission()`
- Scopes: `self`, `owned`, `system`

See [PERMISSIONS.md](./PERMISSIONS.md).

---

## 11. Tech stack

| Layer | Choice |
|-------|--------|
| Monorepo | pnpm + Turborepo |
| Backend | NestJS + Prisma + PostgreSQL |
| Queue | BullMQ + Redis |
| Web | Next.js App Router |
| Mobile | Expo |
| Auth OTP | MSG91 |
| Media/files | Cloudinary |
| Testing | Vitest (not pytest) |
| i18n | nestjs-i18n (backend), react-i18next (web), expo-localization (mobile) |

---

## 12. AI documentation system

- `ai.md` at repo root — contract for all AI/devs
- `ai/` folder — architecture, conventions, per-feature docs
- `apps/backend/docs/`, `apps/web/docs/`, `apps/mobile/docs/` — app-specific docs per service
- `apps/backend/scripts/` — standalone backend scripts (not NestJS runtime)
- **Rule**: any code change must update matching `ai/features/*.md` in same commit; update app `docs/` when service-local behavior changes

---

## 13. Confirmed decisions log

| Decision | Choice | Date |
|----------|--------|------|
| Repo layout | Monorepo (Turborepo) | 2026-06-26 |
| Database | PostgreSQL + Prisma | 2026-06-26 |
| Tenancy | Flat (no orgs) | 2026-06-26 |
| Offline sync | Custom SQLite + outbox | 2026-06-26 |
| Event broker | BullMQ + Redis | 2026-06-26 |
| Login | Password + optional OTP | 2026-06-26 |
| Admin-user relationship | Owned (each user has an admin) | 2026-06-26 |
| Instance limit | Per assignment (override form default) | 2026-06-26 |
| Export access | Superadmin global + admin scoped | 2026-06-26 |

---

## 14. Open questions

| # | Question | Status |
|---|----------|--------|
| 1 | Project/repo name final branding? | Using `audit-platform` for now |
| 2 | Superadmin "permission request" flow for reopening — in-app notification or email? | TBD |
| 3 | Push notifications for assignment/approval on mobile? | TBD (not in foundation) |
| 4 | Form version migration when form edited after assignments exist? | TBD |
| 5 | Max selfie image size / compression settings? | TBD |
| 6 | Deployment target (AWS/GCP/Vercel)? | TBD |
| 7 | Admin dashboard: can admin create other admins? | Assumed superadmin only for now |
| 8 | Rate limiting on OTP endpoints? | TBD |

---

## 15. Out of scope (foundation)

- Full form builder UI
- Complete sync engine E2E
- Push notifications
- CI/CD pipelines
- Production deployment configs
- Superadmin permission-request workflow UI
