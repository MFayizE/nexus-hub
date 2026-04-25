---
paths:
  - "**/*.ts"
  - "**/*.tsx"
---

# Testing

## Strategy

- Use **Vitest** as the test runner (Vite-native, fast, compatible with Jest API).
- Use **React Testing Library** for component tests — test behavior, not implementation.
- Use **Playwright** for end-to-end tests when needed.

## File naming & location

- Unit/integration tests: co-locate with the module — `modules/{name}/__tests__/{file}.test.ts(x)`.
- Shared utility tests: `src/lib/__tests__/{file}.test.ts`.
- E2E tests: `e2e/` at project root.

## Rules

- Test the **user-visible behavior**, not internal state or implementation details.
- Prefer `screen.getByRole`, `screen.getByLabelText`, `screen.getByText` over `getByTestId`. Test IDs are a last resort.
- Mock API calls at the network layer (MSW or the existing mock server), not by mocking hooks directly.
- Every hook that wraps a mutation should have at least one test covering the success and error paths.
- Do not test shadcn/ui primitive behavior — trust the library.
- Run `npm run test` (when configured) before considering work complete.

## What NOT to test

- Snapshot tests of entire pages — they are brittle and add noise.
- CSS class names or Tailwind utility strings — these are implementation details.
- Third-party library internals.
