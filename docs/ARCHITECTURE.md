# CodeHive Architecture Overview

CodeHive is structured as a decoupled MERN **modular monolith** with a React frontend (`client/`) and an Express + MongoDB + Socket.IO backend (`server/`).

See [SRS.md](../SRS.md) Sections 5–7 for full system, database, and interface specifications.

---

## High-Level Data Flow

```text
React SPA (client/src/features/*)
        |
        +---> Versioned REST API (/api/v1/*) ---> Express Middlewares (Auth, Validation, RBAC, Rate Limit)
        |                                                  |
        |                                                  v
        |                                       Feature Modules (server/src/modules/*)
        |                                                  |
        |                                                  v
        |                                       Service Layer ---> MongoDB (Mongoose)
        |
        +---> Real-Time Events (Socket.IO) -----> server/src/sockets/* (Study Rooms, Pomodoro, Chat)
```

---

## Directory Responsibilities

### `client/` (Frontend)
- `src/app/` — App shell, router configuration, global state/context providers
- `src/components/ui/` — Reusable design-system primitives (buttons, cards, modals, skeletons)
- `src/components/layout/` — Top navigation bar, sidebar, footer, theme toggle (light/dark)
- `src/components/common/` — Route guards, error boundaries, empty states, confirmation dialogs
- `src/features/<feature>/` — Isolated domain features (`components/`, `pages/`, `hooks/`, `services/`, `utils/`, `tests/`)
- `src/services/` — Shared HTTP API client and Socket.IO client wrappers

### `server/` (Backend)
- `src/config/` — Environment loader, MongoDB connection, CORS, OAuth, Cloudinary configuration
- `src/middlewares/` — JWT authentication, RBAC authorization, validation, rate limiting, upload validation, centralized error handler
- `src/modules/<domain>/` — Self-contained domain modules (`*.model.js`, `*.controller.js`, `*.service.js`, `*.routes.js`, `*.validation.js`, `*.test.js`)
- `src/routes/` — `/api/v1/` router aggregation
- `src/sockets/` — Socket.IO room authorization, Pomodoro timer synchronization, real-time messaging
- `src/jobs/` — Asynchronous background tasks (external platform stats sync, streak checks, notifications)
- `src/utils/` — Shared `ApiError`, `ApiResponse`, `asyncHandler`, and logging helpers
- `tests/` — Unit, integration, and security test suites
- `scripts/` — Database seeders (official sheets, roadmaps, achievements)

### `tests/e2e/`
- Cross-stack end-to-end test scenarios covering registration, problem tracking, dashboard updates, study groups, and challenges.
