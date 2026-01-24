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
