# Feature: Selfie & GPS Watermark

## Summary

At submission time, user must capture a live selfie using the front camera only. GPS coordinates and timestamp are watermarked on the lower portion of the image on-device (required for offline). Image syncs to Cloudinary.

## Status

- [x] Scaffolded (stub)
- [ ] API complete
- [ ] Web UI complete (N/A)
- [ ] Mobile UI complete
- [ ] Offline support complete
- [ ] Tests complete

## Data model

```
MediaAsset
  - cloudinaryPublicId, kind=selfie, checksum, clientUuid

Submission
  - selfieImageId → MediaAsset
  - gpsLat, gpsLng (also stored as fields for querying)
```

## API endpoints

| Method | Path | Permission | Description |
|--------|------|------------|-------------|
| POST | `/api/v1/sync/push` | `sync:push` | Includes media.upload events |
| (future) | presigned upload URL | `sync:push` | Direct Cloudinary upload |

## Events (BullMQ)

| Queue | Payload | Handler |
|-------|---------|---------|
| `sync.ingest` | media.upload | Upload to Cloudinary, link to submission |

## Permissions

Covered under `submission:submit` and `sync:push` (user, self scope).

## Offline behavior (mobile)

1. `expo-camera` front camera capture (no gallery, no back camera)
2. `expo-location` gets GPS at capture time
3. Watermark applied on-device (Skia/canvas — stub for now)
4. Save to `media_files_local` + `submissions_local.selfieLocalPath`
5. Outbox `media.upload` event on sync

### Constraints enforced

- `CameraType.front` only
- `allowsEditing: false`
- No `ImagePicker` / gallery access for selfie step

## i18n

- `selfie.title`, `selfie.frontCameraOnly`, `selfie.capture`
- Watermark text: timestamp + lat/lng (locale-neutral format)

## Test plan (Vitest)

- [ ] `captureSelfieWithWatermark` returns watermarked result (stub)
- [ ] Reject submission without selfie
- [ ] Media upload idempotent by clientUuid

## Open questions

- Image compression quality / max dimensions?
- Watermark font size for low-res devices?

## Changelog

| Date | Author | Change |
|------|--------|--------|
| 2026-06-26 | AI | Initial stub in `selfie-capture.stub.tsx` |
