# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build and Development Commands

```bash
npm run dev          # Start development server with Vite HMR
npm run build        # TypeScript compile + Vite production build
npm run lint         # ESLint with zero warnings allowed
npm run type-check   # TypeScript type checking without emit
npm run preview      # Preview production build locally
```

### TypeScript 6 and 7 side by side

`tsc` is TypeScript 7 - the native compiler - and is what `build` and `type-check` run.
TypeScript 7 ships no JS compiler API, and typescript-eslint refuses to load against it
([#10940](https://github.com/typescript-eslint/typescript-eslint/issues/10940)), so the
`typescript` specifier is aliased to the 6.0 compatibility package that still exports that
API. Hence two devDependencies, per the [official layout](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6.0):

- `@typescript/native: npm:typescript@^7.0.2` - provides `tsc`
- `typescript: npm:@typescript/typescript6@^6.0.2` - provides `tsc6`, and the JS API that
  ESLint and the editor language service resolve as `typescript`

Do not "correct" either alias to a plain `typescript` entry: one `typescript` package cannot
serve both, and dropping the 6.0 alias breaks `npm run lint`. Collapse them once
typescript-eslint supports TS 7.

`baseUrl` is gone from `tsconfig.app.json` - TypeScript 7 dropped it - so `paths` entries are
written relative to the tsconfig itself (`./src/*`).

## Architecture Overview

This is a React 19 recipe management frontend using TypeScript, Vite, and Tailwind CSS v4. The UI text is in Latvian.

### Key Architectural Patterns

**Authentication Flow**: JWT-based with automatic token refresh. `AuthProvider` wraps the app and provides auth context. Tokens are stored in localStorage. The `PrivateRoute` component handles route protection with optional role-based access via `protectionRole` prop.

**API Layer**: `src/api/` holds every JSON call, in layers:

- `ApiClient` - transport for one endpoint root: URL building, `Authorization` header, error
  extraction, `loading`, `get/post/put/delete`. Resources with no records (`AuthApi`,
  `ProfileApi`) extend this one.
- `CrudClient extends ApiClient` - adds `data` / `item` and the five CRUD calls. Reads are
  POST based, which is this API's convention.
- `TokenProvider` - storage, JWT expiry and the `ensureFreshToken` handshake, so the clients
  never see a token. Every request goes through it unless marked `anonymous`.

The clients are UI-free: user-facing copy lives in `src/constants/ApiMessages.ts` and delivery is
injected as `onError` / `onSuccess`. `useApi` is the only place that wires those to `toast`.

`useApi` binds one client instance to a component. The client owns its state and the component
subscribes via `useSyncExternalStore`, so method identities stay stable and can be used as effect
dependencies.

```ts
const tag = useApi<ITag, ITag>({ endpoint: "tag" }); // a CrudClient
// list(query) find(id) create(item) update(item) remove(item)
// get/post/put/delete(path, body)                     - ad hoc endpoints
```

Resources with extra endpoints get a client in `src/api/clients/` (`AuthApi`, `ProfileApi`,
`UserApi`, `RoleApi`). Subclass methods must be **arrow properties** so they survive destructuring;
a path starting with `/` escapes the endpoint root (`/auth/unblock` -> `/api/auth/unblock`).

```ts
export class TagApi extends CrudClient<ITag, ITag> {
    activate = (active: boolean) => this.post<ITag>("activate", { active });
}
export const useTagApi = () => useApi({ endpoint: "tag", client: TagApi });
```

Table pages declare their own column helper as a module constant - it is a typed identity
function, not state: `const columnHelper = createTableColumnHelper<ITag>();`
(from `@components/table/tableFeatures`, which pre-binds the app's TanStack Table v9
feature set - v9 requires features to be declared explicitly per table).

Endpoints use `VITE_API_BASE_URL` and prepend `/api/`. Two ad hoc `fetch` calls remain outside
this layer: `useIngredientPrices` and `OAuthProcessor`, both with deliberately silent errors.

**Global Loading Overlay**: `LoadingOverlayProvider` + `LoadingOverlayContext` provide a global loading state that pages can toggle via `enableGlobalOverlay`.

**Path Alias**: Use `@/` to import from `src/` directory. Also `@api`, `@app/`, `@components/`,
`@hooks/`, `@constants/`, `@interfaces/` (declared in both `tsconfig.app.json` and `vite.config.ts`).

### Directory Structure

- `src/api/` - API client base class, `useApi` hook, and per-resource clients
- `src/app/` - App shell: layouts, navigation, footer
- `src/pages/` - Feature pages organized by domain (recipes, users, roles, etc.)
- `src/components/` - Reusable UI components (buttons, forms, selects, table)
- `src/hooks/` - Custom React hooks for API calls and permissions
- `src/auth/` - Authentication context, provider, and token management
- `src/interfaces/` - TypeScript interfaces for data models
- `src/constants/` - Route definitions, permissions, roles, and config keys

### Component Conventions

- Forms follow Add/Edit/Form pattern (e.g., `RecipesAdd.tsx`, `RecipesEdit.tsx`, `RecipesForm.tsx`)
- Table component uses TanStack Table v9 with built-in pagination. Its feature set
  (filtering, sorting, pagination, visibility, sizing) lives in
  `src/components/table/tableFeatures.ts` and is shared by every table page.
- Select components wrap react-select with consistent styling
- Icons from `@carbon/icons-react`

### Route Structure

Routes are defined in `src/constants/routes.tsx`. Dynamic routes use functions: `routes.recipeEdit.url(id)`.

Admin-only routes use `protectionRole={AppRoles.Admin}` on `PrivateRoute`.

## Workflow Orchestration

### 1. Plan Mode Default

- Enter plan mode for ANY non-trivial task (3+ steps or architectural decisions)
- If something goes sideways, STOP and re-plan immediately
- Use plan mode for verification steps, not just building
- Write detailed specs upfront to reduce ambiguity

### 2. Subagent Strategy

- Use subagents liberally to keep main context window clean
- Offload research, exploration, and parallel analysis to subagents
- For complex problems, throw more compute at it via subagents
- One task per subagent for focused execution

### 3. Self-Improvement Loop

- After ANY correction from the user: update `tasks/lessons.md` with the pattern
- Write rules for yourself that prevent the same mistake
- Ruthlessly iterate on these lessons until mistake rate drops
- Review lessons at session start for relevant project

### 4. Verification Before Done

- Never mark a task complete without proving it works
- Diff behavior between main and your changes when relevant
- Ask yourself: "Would a staff engineer approve this?"
- Run tests, check logs, demonstrate correctness

### 5. Demand Elegance (Balanced)

- For non-trivial changes: pause and ask "is there a more elegant way?"
- If a fix feels hacky: "Knowing everything I know now, implement the elegant solution"
- Skip this for simple, obvious fixes -- don't over-engineer
- Challenge your own work before presenting it

### 6. Autonomous Bug Fixing

- When given a bug report: just fix it. Don't ask for hand-holding
- Point at logs, errors, failing tests -- then resolve them
- Zero context switching required from the user
- Go fix failing CI tests without being told how

---

## Task Management

1. **Plan First:** Write plan to `tasks/todo.md` with checkable items
2. **Verify Plan:** Check in before starting implementation
3. **Track Progress:** Mark items complete as you go
4. **Explain Changes:** High-level summary at each step
5. **Document Results:** Add review section to `tasks/todo.md`
6. **Capture Lessons:** Update `tasks/lessons.md` after corrections

---

## Design Principles

- **Mobile First:** Design and implement for mobile viewports first, then scale up to desktop. Use Tailwind's unprefixed classes for mobile, then `sm:` / `lg:` prefixes for larger breakpoints. Every layout change must be verified on mobile before considering desktop.

## Core Principles

- **Simplicity First:** Make every change as simple as possible. Impact minimal code.
- **No Laziness:** Find root causes. No temporary fixes. Senior developer standards.
- **Minimal Impact:** Changes should only touch what's necessary. Avoid introducing bugs.
- **Self documented code:** There should be no code comments, code should be self explanatory with good naming.
