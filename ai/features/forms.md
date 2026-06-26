# Feature: Forms

## Summary

Google Forms-like builder for admin/superadmin on web dashboard. Forms are bilingual (en/hi), versioned, with configurable default instance limit and rich field types including conditional visibility.

## Status

- [x] Scaffolded
- [ ] API complete
- [ ] Web UI complete
- [ ] Mobile UI complete
- [ ] Offline support complete
- [ ] Tests complete

## Data model

```
Form
  - currentVersionId, createdById, isActive

FormVersion
  - formId, version, title (Json {en,hi}), description, defaultInstanceLimit, schema (Json)
```

### Field types (schema JSON)

`short_text`, `long_text`, `number`, `single_choice`, `multi_choice`, `dropdown`, `date`, `time`, `rating`, `section`, `photo`

## API endpoints

| Method | Path | Permission | Description |
|--------|------|------------|-------------|
| GET | `/api/v1/forms` | `form:read` | List forms |
| POST | `/api/v1/forms` | `form:create` | Create form + v1 |
| GET | `/api/v1/forms/:id` | `form:read` | Get form with current version |
| PATCH | `/api/v1/forms/:id` | `form:update` | Update → new version |
| DELETE | `/api/v1/forms/:id` | `form:delete` | Soft delete (superadmin) |

## Events (BullMQ)

None in v1.

## Permissions

| Permission | Roles | Scope |
|------------|-------|-------|
| `form:read` | user, admin, superadmin | self/owned/system |
| `form:create` | admin, superadmin | owned/system |
| `form:update` | admin, superadmin | owned/system |
| `form:delete` | superadmin | system |

## Offline behavior (mobile)

- Assigned form schemas cached in `assignments_local` + embedded schema JSON
- User reads cached schema offline; no form editing on mobile

## i18n

- Form content: `title`, `description`, field `label`, option `label` — all `{ en, hi }`
- Builder UI: translation keys in web `en.json` / `hi.json`

## Test plan (Vitest)

- [ ] Validate form schema with Zod (`formSchemaJsonSchema`)
- [ ] Create form creates Form + FormVersion v1
- [ ] Conditional visibility evaluation unit tests

## Open questions

- Form version migration when editing after assignments exist?
- Max fields per form?

## Changelog

| Date | Author | Change |
|------|--------|--------|
| 2026-06-26 | AI | Initial scaffold |
