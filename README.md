# Next.js Starter Kit

Reusable and extensible Next.js starter template with:
- App Router + TypeScript
- Tailwind CSS v4
- Reusable UI components (shadcn/ui style)
- Cookie-based API service layer
- Auth pages boilerplate
- Dark/Light theme toggle

## Quick Start

Requirements:
- Node.js `>= 20`
- npm `>= 10`

Install and run:

```bash
npm install
npm run dev
```

Open: [http://localhost:3000](http://localhost:3000)

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run lint:fix
npm run type-check
npm run format
npm run format:check
```

## Current Routes

Home / UI showcase:
- `/`

Auth pages:
- `/login`
- `/register`
- `/verify-email`
- `/forgot-password`
- `/reset-password`

Note: Dashboard routes are intentionally removed for now.

## Theme System

- Light/Dark mode with toggle on home page
- Global fonts:
  - `Inter` (sans)
  - `JetBrains Mono` (mono)
- Theme tokens are defined in:
  - `src/app/globals.css`

## API Service (Cookie-Based)

Main file:
- `src/services/api.service.ts`

What it handles:
- `credentials: "include"` requests
- CSRF token retrieval/cache
- 401 refresh retry flow
- Global loading/toast integration

Configs:
- `src/config/api.config.ts`
- `src/config/auth.config.ts`

## Utilities and Hooks

Hooks:
- `useAuth` -> `src/hooks/use-auth.ts`
- `useApi` -> `src/hooks/use-api.ts`

Utilities:
- relative time formatter -> `src/utils/date.util.ts`
- health score helper -> `src/utils/health-score.util.ts`
- toast helper -> `src/utils/toast.util.ts`

## UI Layer

Reusable components live in:
- `src/components/ui/*`

Showcase screen:
- `src/components/showcase/ui-showcase.tsx`

This screen demonstrates core components like Button, Input, Card, Modal, Dropdown, Toast, DataTable, EmptyState, Skeleton, LoadingSpinner, Badge, and ConfirmDialog.

## Environment Variables

Copy `.env.example` and adjust values:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=NextJS Starter Kit
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
NEXT_PUBLIC_LOGIN_PATH=/login
AUTH_COOKIE_NAME=access_token
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/starter
JWT_SECRET=replace-with-a-secure-random-string
```

## Project Structure (Simplified)

```txt
src/
  app/
  components/
    providers/
    showcase/
    ui/
  config/
  hooks/
  lib/
  models/
  services/
  utils/
```
