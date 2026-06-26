# Backend docs

App-specific documentation for `@audit/backend`. Use this folder for docs that belong to the backend service only.

## What goes here

| Type | Example |
|------|---------|
| API notes | Endpoint quirks, pagination, error codes |
| Database | Migration notes, seed data, index rationale |
| Operations | Local dev setup, Redis/BullMQ queue names |
| Integrations | MSG91, Cloudinary, Prisma workflow |
| Runbooks | How to debug sync workers, export jobs |

## What does **not** go here

- Cross-cutting product requirements → `ai/REQUIREMENTS.md`
- Feature design spanning web + mobile + backend → `ai/features/<feature>.md`
- Shared types/contracts → `packages/shared` + `ai/features/*.md`

## When to update

Update a doc in this folder in the **same commit** when you change backend behavior it describes.

## Related

- Standalone scripts: [`../scripts/`](../scripts/)
- Permissions: [`../permissions.yaml`](../permissions.yaml)
- Prisma schema: [`../prisma/schema.prisma`](../prisma/schema.prisma)
