# Frontend Feature Modules

Each directory under `client/src/features/` owns one user-facing domain from [SRS.md](../../../SRS.md) Section 8.

## Standard Feature Layout

```text
<feature>/
  components/   # Feature-local UI components
  pages/        # Route-level page views
  hooks/        # Feature-specific React hooks
  services/     # Feature API calls (using client/src/services/)
  utils/        # Feature helpers and formatters
  tests/        # Component and hook tests
```

## Guidelines for Contributors

- Keep shared primitives in `client/src/components/ui/` and layout shells (`Navbar`, `Sidebar`, `Footer`, theme toggle) in `client/src/components/layout/`.
- Support both **light and dark themes**, responsive breakpoints (mobile, tablet, desktop), loading skeletons, empty states, and error states.
- Avoid cross-feature internal imports; share cross-cutting logic via `client/src/hooks/`, `client/src/services/`, or `client/src/utils/`.
