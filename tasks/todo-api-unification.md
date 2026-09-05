# Unify `useApi` + `useApi2` into one extensible API layer

Goal: one hook for every call. Plain CRUD works with zero config, custom endpoints
are added by subclassing instead of by dropping down to raw `fetch`/`useRequestBuilder`.

```ts
const tag = useApi<ITag, ITag>({ endpoint: "tag" });   // list/find/create/update/remove
tag.update(item);

class TagApi extends ApiClient<ITag, ITag> {           // custom endpoints
    activate = (active: boolean) => this.post("activate", { active });
}
const useTagApi = () => useApi({ endpoint: "tag", client: TagApi });
```

## Layering

`ApiClient` (transport + CRUD + toasts) <- `useApi` (React state + token refresh) <- resource clients

## Tasks

- [x] `src/api/ApiClient.ts` - base class: url building, auth header, error extraction,
      success toasts, `get/post/put/delete` transport verbs, `list/find/create/update/remove` CRUD
- [x] `src/api/useApi.ts` - hook: one stable client instance per component, `ensureFreshToken`
      on **every** request (old `create`/`update`/`remove` skipped it and sent stale tokens)
- [x] `src/api/clients/` - `AuthApi`, `ProfileApi`, `UserApi`, `RoleApi`
- [x] `@api` path alias (tsconfig.app.json + vite.config.ts)
- [x] Migrate all `useApi` call sites (`post` -> `list`/`find`)
- [x] Migrate all `useApi2` call sites; delete `src/services/userProfileService.ts`
- [x] Delete `src/hooks/useApi.ts` and `src/hooks/useApi2.ts`
- [x] `npm run type-check` + `npm run lint` clean
- [x] Update CLAUDE.md API layer section

## Review

**Who owns the state.** The first cut mirrored `data`/`item`/`loading` in `useState` and assigned
them onto the client during render. `react-hooks/immutability` (the compiler-aware rules in
eslint-plugin-react-hooks v7) rejects that, and rightly - a `useState` value is immutable.
The client now *is* the store: it owns those fields, mutates them only inside its own async
methods, and the component subscribes with `useSyncExternalStore(subscribe, getVersion)`.
Nothing is mutated during render, there is no duplicated state, and a method can never read a
stale closure of its own data.

**Fixes carried in.**

- Token refresh now runs for `create`/`update`/`remove` too. The old `makeRequest` read
  `localStorage` directly and never called `ensureFreshToken`, so any write on an expired token
  was simply lost.
- `loading` is ref counted, so the debounced recipe search cannot have one finished request
  clear the spinner of another still in flight.
- `remove` filters `data` with a functional update instead of the render-time `data` closure.
- A read that returns a single object no longer leaves `data` as a non-array.
- Error text is capped at 300 chars, so an HTML error page cannot become the toast.

**Behaviour changes to know about.**

- List URLs lost their trailing slash (`/api/tag/` -> `/api/tag`). Both forms already reached the
  same routes (`useApi2` used the un-slashed form against the same server).
- `DELETE` no longer carries a body. The old one sent the *selected* item, not the row being
  deleted - almost always `undefined` in the table pages.
- `useApi2`s `{ data, message }` wrapper is gone; transport verbs return the payload or
  `undefined`, and the error toast has already been shown.

**Follow-up: decomposition (same session).** Two of the four splits proposed in review:

- `columnHelper` off the client and into the seven table pages as a module constant. It is a
  typed identity function, not per-instance state, and the API layer no longer imports
  `@tanstack/react-table` at all.
- `ApiClient` (transport, `loading`, subscribe) split from `CrudClient` (`data`/`item` + the five
  CRUD calls). This fixed a real hole, not just tidiness: `AuthApi` and `ProfileApi` inherited the
  full CRUD surface, so `useAuthApi().remove()` type-checked and would have fired
  `DELETE /api/auth`. Both now extend the lean base and those calls are compile errors -
  verified with a throwaway negative type test.

- `TokenProvider` extracted: storage, JWT expiry and the refresh handshake left the transport
  layer. `IApiConfig` now takes `getToken`, and the clients no longer touch `localStorage`.
- Reporting injected: `onError` / `onSuccess` in the config, wired to `toast` only in `useApi`,
  and the Latvian copy moved to `src/constants/ApiMessages.ts`. `src/api/` now contains no UI
  copy and no react-toastify import outside the hook.

- `useRequestBuilder` deleted. It was down to one consumer making one call, and the FormData
  support it existed for was dead - nothing in the app sends FormData. That call became
  `IngredientApi.add`, which returns the created row so the select can pick it immediately.
  It also fixed a latent bug there: the old code did `data.push(ingredient)`, mutating state
  in place without notifying anyone; it now goes through `setData`.

Still open from that review: extracting the store (not worth it until something needs caching or
cancellation), and the `joinResource` helper for the `user-role` / `role-permission` duplication.
Two ad hoc `fetch` calls also remain - `useIngredientPrices` and `OAuthProcessor` - both of which
swallow errors on purpose and would need `silent: true` to move over.

**Verified.** `tsc -b` clean, `eslint --max-warnings 0` clean, `vite build` clean, dev server
boots and serves transformed modules. 33 behaviour assertions against a stubbed `fetch` cover URL
building, every verb, state sync, subscriber notification, error extraction, anonymous requests
and the stale-token refresh. Not verified against a live backend - no local API was running and
the deployed one was left alone.
