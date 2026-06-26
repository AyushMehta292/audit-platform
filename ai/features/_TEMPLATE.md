# Feature: <name>

> Copy this template to `ai/features/<name>.md` for every new feature.

## Summary

_One paragraph: what this feature does and who uses it._

## Status

- [ ] Scaffolded
- [ ] API complete
- [ ] Web UI complete
- [ ] Mobile UI complete
- [ ] Offline support complete
- [ ] Tests complete

## Data model

_List Prisma models / SQLite tables and key fields._

```
ModelName
  - field: type — description
```

## API endpoints

| Method | Path | Permission | Description |
|--------|------|------------|-------------|
| GET | `/api/v1/...` | `...` | ... |

## Events (BullMQ)

| Queue | Payload | Handler |
|-------|---------|---------|
| | | |

## Permissions

| Permission | Roles | Scope |
|------------|-------|-------|
| | | |

## Offline behavior (mobile)

_How does this feature work offline? What goes in the outbox?_

- N/A if web/backend only

## i18n

- Form content: `{ en, hi }` fields: _list which_
- UI strings: _list translation keys_

## Test plan (Vitest)

- [ ] Unit: _describe scenarios_
- [ ] Integration: _describe scenarios_
- [ ] Mobile: _describe scenarios_

## App-specific docs

Link or summarize docs added under `apps/<app>/docs/` when this feature has service-local details:

| App | Doc path | Notes |
|-----|----------|-------|
| backend | `apps/backend/docs/...` | _e.g. queue names, migration notes_ |
| web | `apps/web/docs/...` | _e.g. form builder UX_ |
| mobile | `apps/mobile/docs/...` | _e.g. offline edge cases_ |

Backend scripts (if any): `apps/backend/scripts/<name>.ts` — _describe purpose_

## Open questions

- _List unresolved decisions_

## Changelog

| Date | Author | Change |
|------|--------|--------|
| YYYY-MM-DD | | Initial scaffold |
