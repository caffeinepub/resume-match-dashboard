# Specification

## Summary
**Goal:** Fix the production blank/black screen by removing mixed routing implementations, enforcing a single SPA router at runtime, and aligning routes with the intended Next.js-style paths while keeping the existing boot entrypoint.

**Planned changes:**
- Audit and remove mixed routing usage so only one router implementation is used at runtime, eliminating route-discovery invariant crashes in production.
- Ensure the SPA supports direct navigation to `/login`, `/register`, `/dashboard`, `/jobs`, `/upload`, `/match`, and add a safe `/` → `/dashboard` redirect without loops or invalid route trees.
- Keep production mounting via `frontend/src/entry.tsx` (as referenced by `frontend/index.html`), avoid reliance on immutable `frontend/src/main.tsx`, and ensure shared providers (e.g., React Query) mount only once.

**User-visible outcome:** The deployed app loads reliably in production without a blank screen or routing invariant errors, users can navigate directly to the expected URLs, `/` redirects safely to `/dashboard`, and protected routes still redirect unauthenticated users to `/login`.
