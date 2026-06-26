# Feature: Authentication

## Summary

Indian mobile number (+91) authentication for all users. Supports password login, optional OTP login, and forgot-password via MSG91. Superadmin is seeded in DB, not self-registerable.

## Status

- [x] Scaffolded
- [x] API complete (skeleton)
- [ ] Web UI complete
- [ ] Mobile UI complete
- [ ] Offline support complete
- [x] Tests complete (partial)

## Data model

```
User
  - mobile: string (unique, +91 format)
  - passwordHash: string
  - role: user | admin | superadmin
  - ownerAdminId: uuid? (for regular users)

RefreshToken
  - userId, tokenHash, expiresAt

OtpSession
  - mobile, otpHash, purpose, expiresAt, usedAt
```

## API endpoints

| Method | Path | Permission | Description |
|--------|------|------------|-------------|
| POST | `/api/v1/auth/login` | public | Password login |
| POST | `/api/v1/auth/otp/request` | public | Request OTP |
| POST | `/api/v1/auth/otp/verify` | public | OTP login |
| POST | `/api/v1/auth/forgot-password/request` | public | Request reset OTP |
| POST | `/api/v1/auth/forgot-password/reset` | public | Reset password with OTP |

## Events (BullMQ)

None for auth in v1.

## Permissions

Auth endpoints are public (no `@RequirePermission`). Post-login endpoints use JWT.

## Offline behavior (mobile)

- Store refresh token securely (expo-secure-store — future)
- Login requires network; cached session allows offline form access

## i18n

- UI: `auth.login`, `auth.mobile`, `auth.password` (web + mobile locales)

## Test plan (Vitest)

- [x] Shared schema validates Indian mobile
- [ ] Auth service unit tests (password, OTP flow)
- [ ] Integration: login returns JWT

## Open questions

- Refresh token rotation strategy?
- OTP rate limiting thresholds?

## Changelog

| Date | Author | Change |
|------|--------|--------|
| 2026-06-26 | AI | Initial scaffold with MSG91 stub adapter |
