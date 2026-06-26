# Web dashboard docs

App-specific documentation for `@audit/web` (Next.js admin/superadmin dashboard).

## What goes here

| Type | Example |
|------|---------|
| UI/UX | Dashboard layouts, form builder UX decisions |
| Routing | App Router structure, auth-guarded routes |
| i18n | Translation key conventions, Hindi copy notes |
| Integration | How web calls backend APIs, env vars |

## What does **not** go here

- Product requirements → `ai/REQUIREMENTS.md`
- Backend API contract → `ai/features/*.md` + `packages/shared`
- Mobile app docs → `apps/mobile/docs/`

## When to update

Update docs here when adding/changing dashboard pages, auth flow, or form builder UI.

## Related

- Locales: [`../src/lib/i18n/locales/`](../src/lib/i18n/locales/)
- API client: [`../src/lib/api.ts`](../src/lib/api.ts)
