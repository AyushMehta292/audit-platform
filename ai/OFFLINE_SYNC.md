# Offline Sync

Mobile app must work **fully offline** for form filling, selfie capture, and submission. No data loss on network failure.

## Principles

1. **Local-first writes** — SQLite is source of truth until server confirms
2. **Outbox pattern** — pending operations queued with `clientUuid`
3. **Idempotent server** — same `clientUuid` → same result, no duplicates
4. **Event-driven ingest** — API enqueues BullMQ job; worker persists
5. **Pull sync** — device fetches assignment/status updates when online

## Local storage (mobile)

- **Engine**: expo-sqlite + Drizzle ORM
- **Tables**: `assignments`, `submissions`, `outbox_events`, `media_files`, `sync_cursors`

### Outbox event shape

```typescript
{
  clientUuid: string;      // UUID v4, generated on device
  type: 'submission.upsert' | 'media.upload';
  payload: object;
  deviceCreatedAt: ISO8601;
  retryCount: number;
  status: 'pending' | 'syncing' | 'synced' | 'failed';
}
```

## Sync API

### Push — `POST /api/v1/sync/push`

```json
{
  "events": [
    {
      "clientUuid": "uuid",
      "type": "submission.upsert",
      "payload": { ... },
      "deviceCreatedAt": "2026-06-26T10:00:00Z"
    }
  ]
}
```

Response:

```json
{
  "receipts": [
    { "clientUuid": "uuid", "serverId": "...", "status": "accepted" }
  ]
}
```

### Pull — `GET /api/v1/sync/pull?since=<cursor>`

Returns: updated assignments, submission statuses, approval decisions since cursor.

## Server-side idempotency

1. Check `SyncOutboxReceipt` by `clientUuid`
2. If exists → return existing `serverId` with `status: duplicate`
3. Else → enqueue `sync.ingest` job, insert receipt, return `accepted`

## Media upload flow

1. Selfie saved locally with watermark applied on-device
2. Outbox event `media.upload` with local file path + checksum
3. On sync: multipart upload to Cloudinary (or presigned URL flow)
4. Link `MediaAsset` to `Submission.selfieImageId`
5. Mark outbox event synced; keep local file until confirmed

## Conflict resolution

- Submissions keyed by `(assignmentId, instanceIndex)` + `clientUuid`
- Server wins on status transitions (approval states)
- User can only edit `draft` or `rejected` submissions
- If server status advanced while offline, pull sync updates local copy

## Retry policy

- Exponential backoff: 1s, 2s, 4s, 8s, max 60s
- Max retries: 10, then mark `failed` with user-visible error
- Manual "Retry sync" button in app settings

## Implementation status

| Component | Status |
|-----------|--------|
| SQLite schema (mobile) | Scaffolded |
| Outbox queue (mobile) | Stub |
| Push endpoint (backend) | Scaffolded |
| Pull endpoint (backend) | Scaffolded |
| BullMQ ingest worker | Scaffolded |
| Full E2E sync | Future iteration |
