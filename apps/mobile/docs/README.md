# Mobile app docs

App-specific documentation for `@audit/mobile` (Expo app for regular users).

## What goes here

| Type | Example |
|------|---------|
| Offline | SQLite schema notes, outbox retry behavior |
| Camera/GPS | Selfie capture constraints, watermark format |
| Sync | Push/pull client behavior, conflict handling |
| Platform | iOS/Android permissions, Expo config notes |

## What does **not** go here

- Server sync contract (canonical) → `ai/OFFLINE_SYNC.md`
- Product requirements → `ai/REQUIREMENTS.md`
- Backend ingest logic → `apps/backend/docs/`

## When to update

Update docs here when changing local storage, sync client, selfie capture, or mobile-only UX.

## Related

- Local DB: [`../src/db/`](../src/db/)
- Outbox: [`../src/sync/outbox.ts`](../src/sync/outbox.ts)
- Selfie: [`../src/features/selfie/`](../src/features/selfie/)
