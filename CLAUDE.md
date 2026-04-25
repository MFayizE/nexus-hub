# NexusHub Frontend

Vite 8 · React 19 · TypeScript 6 (strict) · Tailwind CSS v4 · shadcn/ui · TanStack React Query v5 · React Router v7 · React Hook Form + Zod v4 · Zustand v5 · Axios · Recharts

## Commands

```bash
npm run dev          # Start dev server (Vite, port 5173)
npm run build        # tsc -b + vite build
npm run lint         # ESLint (must pass before work is done)
npm run typecheck    # TypeScript only (no emit)
npm run format       # Prettier write
npm run format:check # Prettier check
npm run preview      # Preview production build
```

## Architecture

- `src/app/` — App shell: `App.tsx`, `providers.tsx`, `router.tsx`.
- `src/components/` — Shared components: `ui/` (shadcn — DO NOT EDIT), `layout/`, `common/`.
- `src/modules/` — Feature modules with `api/`, `components/`, `constants/`, `hooks/`, `schemas/`, `pages/`, `routes/`.
- `src/lib/` — Shared utilities (`utils.ts`, `axios.ts`, `mock-server.ts`).
- `src/hooks/`, `src/constants/`, `src/stores/`, `src/types/` — Shared app-level code.

## Routing

Global router at `src/app/router.tsx` composes module-level `RouteObject[]` from `modules/{name}/routes/index.tsx`. Uses `createBrowserRouter` (Data Mode). Do NOT use `<BrowserRouter>` + `<Routes>`.

## Key Rules

- Use `@/` path alias for cross-directory imports. Relative only for same-directory siblings.
- Named exports only. No default exports.
- TypeScript strict mode. Never use `any`. Never `@ts-ignore`.
- shadcn/ui for all UI primitives. `npx shadcn@latest add {name}` to add. Never edit `src/components/ui/` manually.
- TanStack React Query for server state. Query keys in module `constants/`. API in module `api/`. Hooks in module `hooks/`.
- Zustand only for client-side UI state.
- React Hook Form + Zod v4. Derive types with `z.infer`. Schemas in module `schemas/`.
- Tailwind utilities + `cn()`. No inline styles. No arbitrary hex values. Extend tokens in `src/index.css`.
- Every data-driven UI handles: loading, error, empty, success states.
- Components under 200 lines. Split when larger.
- Never commit `.env` files.

## Detailed Rules

See `.claude/rules/` and `.cursor/rules/` for topic-specific conventions (components, data-fetching, forms, imports, module-structure, routing, styling, typescript, ui-quality, accessibility, testing, error-handling).
