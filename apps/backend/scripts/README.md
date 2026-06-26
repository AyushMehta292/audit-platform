# Backend scripts

Standalone scripts for `@audit/backend` — **not** part of the NestJS runtime.

Use for one-off or operational tasks: seed helpers, data fixes, migrations helpers, local dev utilities.

## Conventions

| Rule | Detail |
|------|--------|
| Location | All scripts live in this folder (`apps/backend/scripts/`) |
| Runnable | Prefer `tsx` for TypeScript: `pnpm exec tsx scripts/<name>.ts` |
| Dependencies | May import `@prisma/client`, read `.env` — do not import NestJS modules |
| Naming | kebab-case: `backfill-submissions.ts`, `verify-permissions.ts` |
| Docs | Add a short header comment + update `docs/` if behavior is non-obvious |

## Running a script

From repo root:

```bash
pnpm --filter @audit/backend exec tsx scripts/<script-name>.ts
```

Or from `apps/backend`:

```bash
pnpm exec tsx scripts/<script-name>.ts
```

Ensure `.env` is configured (see `.env.example`).

## Example

See [`verify-setup.ts`](./verify-setup.ts) — checks Prisma can connect and permissions.yaml loads.

## Do not put here

- NestJS CLI generators output
- Prisma seed (use `prisma/seed.ts` + `pnpm db:seed`)
- BullMQ workers (use `src/` modules)
