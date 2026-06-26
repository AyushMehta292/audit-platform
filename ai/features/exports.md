# Feature: Exports

## Summary

Superadmin and admins export audit data as PDF or XLSX, scoped by form, user, or admin. Jobs run async via BullMQ; files stored on Cloudinary with signed download URLs.

## Status

- [x] Scaffolded
- [ ] API complete
- [ ] Web UI complete
- [ ] Mobile UI complete (N/A)
- [ ] Offline support complete (N/A)
- [ ] Tests complete

## Data model

```
ExportJob
  - requestedBy, format (pdf|xlsx), scope (form|user|admin)
  - targetId, status, downloadUrl, error
```

## API endpoints

| Method | Path | Permission | Description |
|--------|------|------------|-------------|
| POST | `/api/v1/exports` | `export:create` | Enqueue export job |
| GET | `/api/v1/exports/:id` | `export:read` | Poll job status + URL |

## Events (BullMQ)

| Queue | Payload | Handler |
|-------|---------|---------|
| `export.generate` | exportJobId | Build PDF/XLSX, upload Cloudinary |

## Permissions

| Permission | Roles | Scope |
|------------|-------|-------|
| `export:create` | admin, superadmin | owned/system |
| `export:read` | admin, superadmin | owned/system |

### Scoping rules

- **Superadmin**: any form, user, or admin
- **Admin**: only own users and their submissions/forms they created

## Offline behavior (mobile)

N/A — exports are web-only.

## i18n

- Export column headers in PDF/XLSX: use bilingual form labels where applicable
- Dashboard UI translation keys for export dialogs

## Test plan (Vitest)

- [ ] Admin export scoped to owned users only
- [ ] PDF contains submission answers + selfie link
- [ ] XLSX tabular format with one row per submission instance
- [ ] Failed export sets status=failed with error message

## Open questions

- Include selfie images inline in PDF or links only?
- Export retention / expiry on Cloudinary?

## Changelog

| Date | Author | Change |
|------|--------|--------|
| 2026-06-26 | AI | Initial scaffold with BullMQ queue registration |
