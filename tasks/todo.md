# Send a per-install `deviceId` on login

## Context

The backend (uncommitted work in `D:\Work\Git\Arccuks\recipes-backend`) added client-supplied device
identity to refresh-token sessions. Both backend phases are already done there; this is the client half.

### Why it exists

The backend used to key a refresh-token row on `(userId, deviceInfo)`, where `deviceInfo` is
`"Windows 10 - Chrome"` - browser version stripped, and Windows 11 still reports `NT 10.0`. So every
Chrome-on-Windows session of one user collapsed into a single row holding a single hash: PC B logging in
silently invalidated PC A, and PC A's next `POST /api/auth/refresh` got a `403` and logged the user out.

Backend phase 1 made issuance always insert a new row, which stops the collision. Phase 2 added a nullable
`UserRefreshTokens.deviceId` so a returning device can *reuse its own* row instead of stacking a new one on
every login. Without a client sending `deviceId`, sessions still work - they just accumulate one row per
login until the per-device cap (default 5) trims the oldest.

### API contract we must satisfy

- `POST /api/auth/login` - optional `deviceId` in the JSON body
- `GET /api/oauth/login?deviceId=` - carried through the express session to the OAuth callback
- Validated server-side by `readDeviceId`: must be a canonical uuid, lowercased, else **ignored with a
  warning** - a malformed id never fails the login, it just behaves like a legacy session
- `POST /api/auth/refresh` and `POST /api/auth/logout` take **no** `deviceId` - both resolve the row by
  refresh-token hash

### Client rule

One uuid per **install**, persisted - not per login, and never server-generated (a server-minted id would
be new on every call, which is strictly worse than sending nothing).

## Plan

- [ ] `src/constants/Keys.ts` - add `DEVICE_ID_KEY`
- [ ] `src/utils/DeviceId.ts` (new) - `getDeviceId()`: read from `localStorage`, generate + persist when
      absent or malformed
- [ ] `src/interfaces/ILoginQueryModel.ts` - add `deviceId: string`
- [ ] `src/pages/login/Login.tsx` - send `deviceId` in the login body
- [ ] `src/auth/AuthProvider.tsx` - `startOAuthFlow` appends `?deviceId=`
- [ ] Verify `logout()` does not clear the device id (identity is per install, not per session)
- [ ] Verify: `npm run type-check`, `npm run lint`, `npm run build`, live login against the backend

## Review

_pending_
