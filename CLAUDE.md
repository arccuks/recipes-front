# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev      # Start Vite dev server with HMR
npm run build    # TypeScript check + Vite production build
npm run lint     # ESLint with strict mode (--max-warnings 0)
npm run preview  # Preview production build
```

## Architecture Overview

This is a React 19 + TypeScript + Vite recipe management application with JWT authentication and role-based access control. UI is in Latvian.

### Directory Structure

- `src/app/` - Page components (Recipes, Users, Roles, Permissions, etc.)
- `src/auth/` - Authentication context and token management
- `src/components/` - Reusable UI components (buttons, forms, selects)
- `src/constants/` - Routes, roles, permissions, HTTP methods
- `src/hooks/` - Custom hooks (useApi, useApi2, useRequestBuilder, useAccessPermissions)
- `src/interfaces/` - TypeScript interfaces for data models
- `src/overlay/` - Loading overlay context
- `src/routes/` - Route protection with PrivateRoute component

### Authentication Pattern

- JWT tokens stored in localStorage (`token` and `token-refresh`)
- `AuthContext` provides `useAuth()` hook with login/logout, permissions, roles
- Automatic token refresh 30 seconds before expiration via `TokenManager.ts`
- OAuth support with redirect flow

### API Hooks

Two main hooks for HTTP requests:

1. **`useApi2<Q, R>`** - Lower-level fetch wrapper with auto token refresh
   - Methods: `get()`, `post()`, `put()`

2. **`useApi<T, Q>`** - Higher-level CRUD hook with state management
   - Methods: `get()`, `post()`, `create()`, `update()`, `remove()`
   - Integrates with TanStack React Table

3. **`useRequestBuilder`** - Flexible request builder supporting FormData and JSON

### Route Protection

Routes are protected using `PrivateRoute` component with `protectionRole` prop:
```tsx
<PrivateRoute protectionRole={AppRoles.Admin}>
  <AdminPage />
</PrivateRoute>
```

### Permission Checking

Use `useAccessPermissions()` hook:
```tsx
const { userHasPermission, userHasRole } = useAccessPermissions();
if (userHasRole(AppRoles.Admin)) { ... }
```

### Key Libraries

- **UI**: TailwindCSS v4, Carbon Icons, react-select, react-modal
- **Tables**: @tanstack/react-table
- **Rich Text**: jodit-react
- **Notifications**: react-toastify

### Environment Variables

- `VITE_API_BASE_URL` - Backend API endpoint
