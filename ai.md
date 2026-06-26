# AI & Developer Contract

**Read this file first** before making any change in this repository.

## What this project is

Offline-first audit platform with three apps in one monorepo:

| App | Path | Users |
|-----|------|-------|
| Backend API | `apps/backend` | NestJS + PostgreSQL + Prisma + BullMQ |
| Web dashboard | `apps/web` | Admin + Superadmin |
| Mobile app | `apps/mobile` | Regular users (Expo, Android + iOS) |

Shared contracts live in `packages/shared`. Config presets in `packages/config`.

## Mandatory workflow

When asked to implement or change anything:

1. **Read** `ai/REQUIREMENTS.md` for product context.
2. **Read** the relevant `ai/features/<feature>.md` before editing that feature.
3. **Read** `ai/ARCHITECTURE.md`, `ai/PERMISSIONS.md`, and `ai/OFFLINE_SYNC.md` if your change touches those areas.
4. **Implement** the change in code.
5. **Update** the feature doc in the **same commit/PR** (see checklist below).
6. **Update** `packages/shared` if API shapes, enums, or permission keys change.
7. **Add or adjust Vitest tests** for backend and shared packages.

## Doc update checklist (every feature change)

- [ ] `ai/features/<feature>.md` — Summary, data model, API, permissions, offline, i18n, tests, changelog
- [ ] `apps/<app>/docs/` — app-specific notes if behavior differs per service (backend/web/mobile)
- [ ] `packages/shared` — schemas, enums, permission keys if contracts changed
- [ ] `apps/backend/permissions.yaml` — new permissions if new endpoints/actions
- [ ] `ai/REQUIREMENTS.md` — only if requirements or open questions changed
- [ ] Vitest tests added/updated

## Documentation layers

| Layer | Path | Purpose |
|-------|------|---------|
| AI contract | `ai.md` | How to work in this repo |
| Product & features | `ai/` | Requirements, architecture, per-feature design |
| App-specific | `apps/backend/docs/`, `apps/web/docs/`, `apps/mobile/docs/` | Service-local notes, runbooks, UI/sync details |
| Backend scripts | `apps/backend/scripts/` | Standalone operational scripts (not NestJS runtime) |

## Folder map

```
audit-platform/
  ai.md                 ← you are here
  ai/
    README.md
    REQUIREMENTS.md     ← product requirements (living doc)
    CONVENTIONS.md      ← coding & branch conventions
    ARCHITECTURE.md     ← system design
    PERMISSIONS.md      ← YAML permission model
    OFFLINE_SYNC.md     ← mobile sync contract
    features/
      _TEMPLATE.md      ← copy for new features
      auth.md
      forms.md
      ...
  apps/
    backend/
      docs/             ← backend-only docs
      scripts/          ← standalone scripts (tsx)
    web/
      docs/             ← dashboard-only docs
    mobile/
      docs/             ← mobile-only docs
  packages/shared/
  packages/config/
```

## Branch & PR etiquette

- One feature per branch when possible: `feature/forms-builder`, `fix/sync-idempotency`.
- Never merge without updating the matching `ai/features/*.md`.
- Prefer small PRs that include docs + tests + shared contract updates together.
- Superadmin is seeded in DB; do not expose superadmin self-registration in APIs.

## Tech stack (do not deviate without updating REQUIREMENTS.md)

- **Monorepo**: pnpm + Turborepo
- **Backend**: NestJS, Prisma, PostgreSQL, BullMQ + Redis, Vitest
- **Web**: Next.js App Router, react-i18next (en/hi)
- **Mobile**: Expo, expo-sqlite + Drizzle, expo-camera, Vitest where applicable
- **Auth**: Indian mobile (+91) + password + optional OTP; MSG91 for OTP
- **Media**: Cloudinary
- **Permissions**: YAML action-based (mirrors edge-server pattern)
- **i18n**: Bilingual `{ en, hi }` on form content; UI via i18n libraries

## Quick commands

```bash
pnpm install
pnpm dev              # all apps (when configured)
pnpm --filter @audit/backend dev
pnpm --filter @audit/web dev
pnpm --filter @audit/mobile start
pnpm test
pnpm db:migrate
pnpm db:seed
```

## Adding a new feature

1. Copy `ai/features/_TEMPLATE.md` → `ai/features/<name>.md`
2. Add permissions to `apps/backend/permissions.yaml`
3. Add keys to `packages/shared/src/permissions.ts`
4. Scaffold NestJS module under `apps/backend/src/modules/<name>/`
5. Document offline behavior if mobile is affected
6. Add app-specific notes to `apps/<backend|web|mobile>/docs/` when relevant
7. Link the new doc from `ai/README.md`

## Questions?

If requirements are ambiguous, check `ai/REQUIREMENTS.md` → **Open questions**. Add new questions there rather than guessing silently.
