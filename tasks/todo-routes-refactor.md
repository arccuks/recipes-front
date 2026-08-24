# Route declaration refactor (App.tsx)

## Context

`src/app/App.tsx` declared ~20 leaf routes, each individually wrapped in
`<PrivateRoute element={...} protectionRole={AppRoles.Admin} />`, nested under parent
`<Route path={routes.x.url}>` elements whose children re-declared path segments as literals
(`"add"`, `":id"`, `"roles/:id"`).

Two problems:

1. **Guard repetition** - `AppRoles.Admin` appeared 20 times; adding an admin page meant remembering
   to add it again.
2. **Duplicated paths** - `routes.userRoles.url(id)` builds `/user/roles/${id}` while App.tsx
   separately declared `"roles/:id"`. Renaming a segment in one place leaves the other stale, and
   both `type-check` and `lint` stay green - the failure only shows up as a 404 at runtime.

## Plan

- [x] Add `ProtectedOutlet` - the guard as a pathless layout route (`PrivateRoute` + `<Outlet />`)
- [x] Regroup App.tsx into three blocks: public / authenticated / admin-only
- [x] Use the `routes` URL builders for the patterns themselves: `routes.userEdit.url(":id")`
      yields `/user/:id`, so pattern and link come from one function and cannot drift
- [x] Verify parity with the old tree

## Review

**Changed:** `src/app/App.tsx` (253 -> 156 lines), new `src/routes/ProtectedOutlet.tsx` (11 lines).
`PrivateRoute` itself is unchanged and still used by `ProtectedOutlet`.

`AppRoles.Admin` now appears once, on the admin group. Adding a page is one entry in `routes.tsx`
plus one `<Route>` line in the right group.

**Verification:**

- `npm run type-check`, `npm run lint`, `npm run build` - all exit 0.
- Route parity proven at runtime, not by eye: bundled `routes.tsx` with esbuild, rebuilt the same
  route objects in node and ran react-router's own `matchRoutes` over 28 URLs. All 28 resolve to the
  same page *and* the same guard as before, including the rank-sensitive pairs (`/user/add` beats
  `/user/:id`, `/recipe/add` beats `/recipe/:id`) and the splat (`/does/not/exist` ->
  authenticated guard -> `NotFound`).
- Cross-checked that the 27 `routes.*.url` references in App.tsx are exactly the set that was
  verified, and that each sits in the guard group it had before.

**Behaviour note:** the "Nav pietiekamu tiesību" toast now fires once per guarded *section* entered
rather than once per page mount, because the guard no longer remounts when navigating between two
pages in the same group. Denied access still toasts and redirects to `/login` as before.

## Phase 2 - route table (`element` moved out of App.tsx)

Requested follow-up: co-locate `element` with `path` so a page is one line.

**Where it went, and why not `constants/routes.tsx`:** that module is imported by ~37 files -
every page imports it for links. Putting page components there makes `routes.tsx -> Users.tsx ->
routes.tsx` a cycle for every page in the app: fragile module init order, and it permanently rules
out per-page code splitting. So the table lives in `src/routes/routeTable.tsx`, which imports both
`routes` and the pages, and is imported only by `App.tsx`. `routes.tsx` stays pure data.

**Shape** - three exported arrays, one per guard level, entries of `{ path, element }`:

```tsx
export const adminRoutes: IRouteEntry[] = [
    { path: routes.userEdit.url(":id"), element: <UserEdit /> },
    …
];
```

`App.tsx` maps them; the guard structure stays visible rather than hiding in a renderer:

```tsx
{publicRoutes.map(toRoute)}
<Route element={<ProtectedOutlet />}>{protectedRoutes.map(toRoute)}</Route>
<Route element={<ProtectedOutlet role={AppRoles.Admin} />}>{adminRoutes.map(toRoute)}</Route>
```

**Result:** `App.tsx` 156 -> 43 lines; `routeTable.tsx` 81 lines. Adding a page is now one line in
`routes.tsx` and one line in the right array of `routeTable.tsx`. Net across both phases: 253 lines
in one file -> 135 across three, with the guard named twice instead of 20 times.

**Verification:** `type-check`, `lint`, `build` all exit 0. The group+path listing extracted from
`routeTable.tsx` diffs **byte-identical** against the listing captured from App.tsx before the
change (28 entries, 3 public / 11 authenticated / 14 admin). Re-ran the `matchRoutes` harness, this
time parsing the real `routeTable.tsx` and resolving each entry through the actual url builders:
28/28 URLs land on the same component and the same guard, no duplicate paths (which would also mean
duplicate React keys in the `.map`).

## Not done (deliberately)

- **A generic renderer** that walks a nested config and emits the guards too. The three-array shape
  keeps `App.tsx` readable as a route tree; a renderer would trade that for indirection.
- **`React.lazy` per route.** The entry shape supports it (`element: <Suspense>…`) and the build
  warns about a 591 kB chunk, so this is the natural next step - but it changes loading behaviour
  and needs its own verification pass.
- **`Users.tsx:19`** hand-builds `` `/${endpoint}/${item.id}` `` instead of
  `routes.userEdit.url(item.id)` - same drift risk, likely repeated in the other list pages.
- **`Navigation.tsx`** manually lists nav items and re-states the admin check. Nav entries are
  exactly the `routes` entries carrying an `icon`, so the list could be derived - needs a `role?`
  field on `IRoute` first.
