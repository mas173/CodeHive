# Contributing to CodeHive

Thank you for your interest in contributing to **CodeHive**! We welcome contributors of all experience levels across frontend, backend, database design, UI/UX, documentation, and QA.

Before writing code, please review:
- [SRS.md](./SRS.md) — Functional and non-functional requirements, architecture, and development phases
- [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — Modular monolith layout and data flow
- [docs/API_CONVENTIONS.md](./docs/API_CONVENTIONS.md) — REST `/api/v1/` and Socket.IO standards
- [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) — Community behavior expectations

---

## How to Contribute

1. **Find or open an issue:** Check existing issues (look for `good first issue` or `help wanted`) or open one using our issue templates before working on major features.
2. **Fork and branch:** Create a descriptive branch from `main` (or `develop` once active):
   - `feat/<short-description>` (e.g., `feat/dsa-tracker-filters`)
   - `fix/<short-description>` (e.g., `fix/streak-timezone-reset`)
   - `docs/<short-description>`
   - `test/<short-description>`
   - `refactor/<short-description>`
3. **Follow module boundaries:** Place code in the appropriate feature/module folder (see conventions below).
4. **Write tests:** New backend modules and frontend features must include automated tests (see [SRS.md](./SRS.md#10-testing-requirements)).
5. **Run verification checks locally:** Ensure linting, tests, and builds pass after your final edit.
6. **Open a Pull Request:** Fill out the PR template, link the related issue, and include observed test/command results.

---

## Module & Folder Conventions

### Backend (`server/src/modules/<domain>/`)
Follow the 6-file modular pattern defined in `SRS.md`:

```text
server/src/modules/problems/
  problem.model.js       # Mongoose schema and indexes
  problem.controller.js  # HTTP req/res translation only
  problem.service.js     # Business logic and data orchestration
  problem.routes.js      # Express router mounted under /api/v1/
  problem.validation.js  # Request input validation rules
  problem.test.js        # Unit & integration tests
```

- Keep controllers thin—put business logic in `*.service.js`.
- Always validate inputs and enforce RBAC/ownership checks via shared middlewares.
- Never store secrets or plaintext passwords, and never commit `.env` files.

### Frontend (`client/src/features/<feature>/`)
Follow the feature-sliced structure defined in `SRS.md`:

```text
client/src/features/dsa-tracker/
  components/   # Feature-specific UI components
  pages/        # Route-level page components
  hooks/        # Custom React hooks for this feature
  services/     # Feature API calls using the shared API client
  utils/        # Feature-specific helpers
  tests/        # Component and hook tests
```

- Keep reusable UI primitives in `client/src/components/ui/` and layout shells (`Navbar`, `Sidebar`, `Footer`) in `client/src/components/layout/`.
- Support both light and dark themes and responsive layouts (mobile, tablet, desktop).
- Include loading skeletons, empty states, error states, and confirmation dialogs for destructive actions.

---

## Commit Message Style

Use clear, concise, imperative commit messages (Conventional Commits recommended):

- `feat(tracker): add difficulty and platform filters`
- `fix(streaks): calculate daily activity in user timezone`
- `docs(api): document /api/v1/sheets endpoints`
- `test(auth): add RBAC role escalation integration tests`

---

## Security & Privacy

- Never commit `.env` files, API keys, or OAuth secrets—update `.env.example` when adding new config variables.
- Do not scrape third-party platforms or reproduce copyrighted problem statements; store metadata and external URLs only.
- Report security issues privately following [SECURITY.md](./SECURITY.md).
