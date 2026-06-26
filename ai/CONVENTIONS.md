# Conventions

## Language & tooling

- TypeScript everywhere (strict mode)
- Package manager: **pnpm** (never npm/yarn in this repo)
- Formatter: Prettier (root `prettier.config.js`)
- Linter: ESLint flat config (`packages/config/eslint.config.js`)

## Naming

| Item | Convention | Example |
|------|------------|---------|
| Files | kebab-case | `permission.guard.ts` |
| Classes | PascalCase | `PermissionGuard` |
| Functions/vars | camelCase | `loadPolicyCached` |
| DB tables | snake_case via Prisma `@@map` | `form_versions` |
| API routes | kebab-case plural | `/api/v1/form-assignments` |
| Permissions | `resource:action` | `form:create` |

## Testing

- **Vitest** for backend and shared (not Jest, not pytest)
- Unit tests next to source: `*.spec.ts` or `*.test.ts`
- Integration tests: `apps/backend/test/integration/`
- Run: `pnpm test` or `pnpm --filter @audit/backend test`

## Commits

Prefer conventional commits:

- `feat(forms): add conditional field visibility`
- `fix(sync): idempotent submission upsert`
- `docs(ai): update assignments feature doc`

## Modules (backend)

Each domain module under `apps/backend/src/modules/<name>/`:

```
<name>/
  <name>.module.ts
  <name>.controller.ts
  <name>.service.ts
  dto/
  <name>.service.spec.ts
```

## Documentation

| Location | Use for |
|----------|---------|
| `ai/features/*.md` | Cross-app feature design (canonical) |
| `apps/backend/docs/` | Backend-only: API notes, DB, workers, integrations |
| `apps/web/docs/` | Dashboard-only: UI, routing, i18n |
| `apps/mobile/docs/` | Mobile-only: offline, camera, sync client |

Update app docs in the same commit when changing app-specific behavior.

## Backend scripts

Standalone scripts live in `apps/backend/scripts/` (not in `src/`).

- Run with: `pnpm --filter @audit/backend exec tsx scripts/<name>.ts`
- Use for ops, backfills, verification — not request handlers or workers
- Prisma seed stays in `prisma/seed.ts` (`pnpm db:seed`)

See [`apps/backend/scripts/README.md`](../apps/backend/scripts/README.md).

## API versioning

- Prefix: `/api/v1`
- JSON request/response bodies
- Errors: `{ statusCode, message, error }`

## i18n

- Form content: `{ en: string, hi: string }` in DB/JSON
- UI strings: translation files (`en.json`, `hi.json`)
- Never hardcode user-facing Hindi/English in only one language

## Security

- Never commit `.env` files
- Superadmin seeded via `pnpm db:seed`, not public API
- Passwords hashed with bcrypt (cost factor 12)
- JWT access tokens short-lived; refresh tokens in DB/Redis

## Mobile offline rules

- All user writes go to SQLite first
- Outbox queue drains when online
- Every write has `clientUuid` (UUID v4)
- Never delete local data until server receipt confirmed
