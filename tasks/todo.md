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

- [x] `src/constants/Keys.ts` - add `DEVICE_ID_KEY`
- [x] `src/utils/DeviceId.ts` (new) - `getDeviceId()`: read from `localStorage`, generate + persist when
      absent or malformed
- [x] `src/interfaces/ILoginQueryModel.ts` - add `deviceId: string`
- [x] `src/pages/login/Login.tsx` - send `deviceId` in the login body
- [x] `src/auth/AuthProvider.tsx` - `startOAuthFlow` appends `?deviceId=`
- [x] Verify `logout()` does not clear the device id (identity is per install, not per session)
- [x] Verify: `npm run type-check`, `npm run lint`, `npm run build`, live login against the backend

## Review

### What changed

- `src/utils/DeviceId.ts` (new) - `getDeviceId()`. Reads `localStorage`, mints and persists a v4 uuid when
  absent **or malformed**, so a corrupted value is repaired rather than sent and silently ignored.
- `src/constants/Keys.ts` - `DEVICE_ID_KEY = "device-id"`.
- `src/interfaces/ILoginQueryModel.ts` - `deviceId: string`.
- `src/pages/login/Login.tsx` - `post({ username, password, deviceId: getDeviceId() })`.
- `src/auth/AuthProvider.tsx` - `startOAuthFlow` sets `?deviceId=` before `?redirect=`.

Five files, ~50 lines. No change to `refreshAuthToken` or `logout`: the backend resolves both by
refresh-token hash, so sending a device id there would be dead weight.

### Decisions made while implementing

- **`crypto.randomUUID` has a fallback.** It is exposed only in secure contexts, so on a plain-http LAN
  origin it is `undefined` and would throw at login - the one code path a user cannot work around. The
  fallback shapes a v4 out of `crypto.getRandomValues`, which plain http *does* expose, so entropy is
  unchanged. Today's origins (localhost, `https://api.receptes.nextbytes.dev`) are both secure; this costs
  ~12 lines and removes a hard failure mode from the login screen.
- **The id is validated on read, not just on write.** A hand-edited or half-written `localStorage` value
  would otherwise be sent forever and ignored by the backend on every login - the session would silently
  behave as legacy with nothing to indicate why. Re-minting on a bad read makes that self-healing.
- **`logout()` deliberately leaves the device id in place.** It is install identity, not session identity.
  `clearData()` only removes `TOKEN_KEY` and `REFRESH_TOKEN_KEY`, so this already held - it is now covered
  by a check so a future edit to `clearData` cannot regress it silently.
- **`getDeviceId()` is called at the click, not at module load**, so no id is minted for a visitor who
  never attempts a login.
- **`UserDevices.tsx` was left alone.** The backend now returns `deviceId` per row, which would allow
  marking "this device" in the list, but that is a display feature outside this task's scope.

### Verification

`npm run type-check` clean, `eslint` clean on all five files, `npm run build` succeeds.

`getDeviceId()` was transpiled and exercised in node against a `localStorage` shim and against
`readDeviceId`'s **verbatim** backend regex - **20 checks, all passing**: a fresh id is accepted by the
backend unchanged and is a well-formed v4; it persists under `device-id`; it is stable across calls and
across a logout; eight malformed stored values (`""`, `"   "`, `"not-a-uuid"`, `"ABC"`, `"null"`,
`"undefined"`, a truncated uuid, `"<script>"`) are each replaced with a valid id; a fresh install differs;
the no-`randomUUID` fallback is equally valid and yields 500 distinct ids; and the value survives both the
oauth query-string and the login JSON-body round trip.

Wire-level path confirmed by reading `useApi2`: `post` serialises the whole item as the request body
(`options.body = JSON.stringify(item)`), so `deviceId` arrives as `req.body.deviceId`; only `HttpMethod.Get`
goes through `constructUrl`'s query-param branch.

### Not verified: no live end-to-end run

**The backend currently does not compile or boot**, so no real login was exercised. This is unrelated to
`deviceId` - an in-flight model/service-layering refactor (see `tasks/todo-model-service-layering.md` there)
has replaced `userModel`, `authHelperService` and `loginAttemptModel` without updating their callers:

```
authRoutes.ts(9,5):     no exported member named 'incUserLoginAttempt'
authRoutes.ts(20,5):    no exported member 'isBlocked'
userRoutes.ts(12,5):    no exported member 'updateUserPassword'
oauthService.ts(5,5):   no exported member named 'createOAuthUser'
```

Nine `tsc` errors; `nodemon` crashes at import. That refactor was **not** touched to unblock this - it is
someone else's uncommitted work. Once it compiles, the live check is: log in on two browsers sharing one
User-Agent and confirm `UserRefreshTokens` holds one row per `deviceId`, then re-login on one and confirm
its row is reused (`deviceId` unchanged, new hash) rather than a third row appearing.

### Notes for the user

- Existing logged-in users keep working. Their current row has `deviceId = NULL` and stays that way until
  their next login, which mints an id and inserts an identified row.
- Deploy order does not matter. The backend ignores an unknown `deviceId` field, and the frontend sending
  one against an older backend is harmless.
- No new env var and no frontend config change.
- A stale/duplicated `deviceId` cannot cross accounts - the backend scopes every lookup by `userId`.
