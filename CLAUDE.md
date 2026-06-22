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

## Architecture Overview

This is a React 19 recipe management frontend using TypeScript, Vite, and Tailwind CSS v4. The UI text is in Latvian.

### Key Architectural Patterns

**Authentication Flow**: JWT-based with automatic token refresh. `AuthProvider` wraps the app and provides auth context. Tokens are stored in localStorage. The `PrivateRoute` component handles route protection with optional role-based access via `protectionRole` prop.

**API Layer**: Two hooks for API calls:

- `useApi2` - Generic typed API hook with automatic token refresh via `ensureFreshToken`
- `useRequestBuilder` - Lower-level request builder supporting FormData uploads

Both hooks use `VITE_API_BASE_URL` environment variable and prepend `/api/` to endpoints.

**Global Loading Overlay**: `LoadingOverlayProvider` + `LoadingOverlayContext` provide a global loading state that pages can toggle via `enableGlobalOverlay`.

**Path Alias**: Use `@/` to import from `src/` directory.

### Directory Structure

- `src/app/` - App shell: layouts, navigation, footer
- `src/pages/` - Feature pages organized by domain (recipes, users, roles, etc.)
- `src/components/` - Reusable UI components (buttons, forms, selects, table)
- `src/hooks/` - Custom React hooks for API calls and permissions
- `src/auth/` - Authentication context, provider, and token management
- `src/interfaces/` - TypeScript interfaces for data models
- `src/constants/` - Route definitions, permissions, roles, and config keys

### Component Conventions

- Forms follow Add/Edit/Form pattern (e.g., `RecipesAdd.tsx`, `RecipesEdit.tsx`, `RecipesForm.tsx`)
- Table component uses TanStack Table v8 with built-in pagination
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
