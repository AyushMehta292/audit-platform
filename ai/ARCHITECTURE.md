# Architecture

## System overview

```mermaid
flowchart TB
    subgraph clients [Clients]
        Web[Next.js Dashboard]
        Mobile[Expo App]
    end

    subgraph backend [Backend]
        API[NestJS API]
        Worker[BullMQ Workers]
    end

    subgraph infra [Infrastructure]
        PG[(PostgreSQL)]
        Redis[(Redis)]
        Cloudinary[Cloudinary]
        MSG91[MSG91 OTP]
    end

    Web -->|HTTPS JWT| API
    Mobile -->|HTTPS JWT + sync| API
    API --> PG
    API --> Redis
    API --> Cloudinary
    API --> MSG91
    Worker --> PG
    Worker --> Redis
    Worker --> Cloudinary
```

## Monorepo packages

| Package | Responsibility |
|---------|----------------|
| `@audit/shared` | Zod schemas, enums, DTO types, permission key constants |
| `@audit/config` | Shared tsconfig + eslint presets |
| `@audit/backend` | REST API, Prisma, workers, permissions |
| `@audit/web` | Admin/superadmin dashboard |
| `@audit/mobile` | User-facing Expo app with offline store |

## Documentation layout

| Path | Scope |
|------|-------|
| `ai/` | Product requirements, architecture, feature design (cross-app) |
| `apps/backend/docs/` | Backend service docs (API, DB, workers) |
| `apps/web/docs/` | Dashboard docs (UI, routing, i18n) |
| `apps/mobile/docs/` | Mobile docs (offline, camera, sync client) |
| `apps/backend/scripts/` | Standalone backend scripts (tsx, not NestJS runtime) |

## User roles (flat tenancy)

```
Superadmin (global, seeded in DB)
  └── Admin (manages owned users)
        └── User (fills forms via mobile app)
```

- No organization/tenant concept in v1
- Each regular user has `ownerAdminId` pointing to their admin
- Superadmin can act on all records (`system` scope)

## Core domain flow

1. Admin/superadmin creates **Form** (+ version with bilingual schema)
2. Admin assigns form to **User** with expiry + instance limit
3. User fills **Submission** offline on mobile
4. User captures **selfie** (front camera, GPS watermark)
5. User submits for **approval**
6. Admin approves/rejects; superadmin may final-approve
7. Admin/superadmin exports data as PDF/XLSX

## Event-driven processing (BullMQ)

| Queue | Trigger | Handler |
|-------|---------|---------|
| `sync.ingest` | Mobile push sync | Persist submission, upload media |
| `approval.notify` | Status change | Notify user/admin (future) |
| `export.generate` | Export request | Build PDF/XLSX, upload to Cloudinary |

### Idempotency

- Mobile sends `clientUuid` on every write
- `SyncOutboxReceipt` table deduplicates
- Workers use upsert semantics

## Database (PostgreSQL + Prisma)

See `apps/backend/prisma/schema.prisma` for canonical schema.

Key entities: `User`, `Form`, `FormVersion`, `Assignment`, `Submission`, `ApprovalEvent`, `MediaAsset`, `SyncOutboxReceipt`, `ExportJob`, `OtpSession`.

## API structure

```
/api/v1/auth/*           — login, OTP, forgot password
/api/v1/users/*          — user CRUD (admin+)
/api/v1/forms/*          — form builder
/api/v1/assignments/*    — assign forms to users
/api/v1/submissions/*    — CRUD + submit
/api/v1/approvals/*      — approve/reject/reopen
/api/v1/sync/*           — mobile push/pull
/api/v1/exports/*        — request + download exports
```

## Web vs mobile split

| Capability | Web | Mobile |
|------------|-----|--------|
| Form builder | Yes | No |
| Assign forms | Yes | No |
| Fill forms | No | Yes |
| Selfie capture | No | Yes |
| Approve/reject | Yes | No |
| Offline | No | Yes |
| Export | Yes | No |

## Deployment (future)

Not in foundation scope. Planned: Docker for backend, Vercel/static for web, EAS for mobile.
