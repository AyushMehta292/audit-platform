# Audit Platform

Offline-first audit application for field surveys: configurable bilingual forms (English + Hindi), mobile data collection, admin approval workflows, and exports.

## Apps

| App | Path | Stack | Users |
|-----|------|-------|-------|
| Backend | [`apps/backend`](apps/backend) | NestJS, PostgreSQL, Prisma, BullMQ | REST API |
| Web dashboard | [`apps/web`](apps/web) | Next.js | Admin, Superadmin |
| Mobile | [`apps/mobile`](apps/mobile) | Expo (Android + iOS) | Regular users |

Shared types and schemas: [`packages/shared`](packages/shared)

## Quick start

**Requirements:** Node 20+, pnpm, PostgreSQL, Redis

```bash
pnpm install

# Backend
cp apps/backend/.env.example apps/backend/.env
pnpm db:migrate
pnpm db:seed
pnpm --filter @audit/backend dev

# Web dashboard (port 3000)
pnpm --filter @audit/web dev

# Mobile app
pnpm --filter @audit/mobile start
```

Default seeded superadmin (change in production): `+919999999999` / `SuperAdmin@123`

## Documentation

| Doc | Purpose |
|-----|---------|
| [`ai.md`](ai.md) | **Start here** — AI/developer contract, workflow, folder map |
| [`ai/REQUIREMENTS.md`](ai/REQUIREMENTS.md) | Product requirements |
| [`ai/ARCHITECTURE.md`](ai/ARCHITECTURE.md) | System design |
| [`apps/backend/docs/`](apps/backend/docs) | Backend-specific docs |
| [`apps/web/docs/`](apps/web/docs) | Dashboard-specific docs |
| [`apps/mobile/docs/`](apps/mobile/docs) | Mobile-specific docs |

## Scripts

```bash
pnpm test                  # all packages
pnpm db:migrate            # Prisma migrate
pnpm db:seed               # seed superadmin
pnpm --filter @audit/backend exec tsx scripts/verify-setup.ts
```

Backend standalone scripts live in [`apps/backend/scripts/`](apps/backend/scripts).

## License

Private — all rights reserved.
