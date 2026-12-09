# CodeHive

**Collaborative Coding & Career Preparation Platform**

> **Project Status:** Proposed (Specification Phase) — Full requirements are documented in [SRS.md](./SRS.md).

CodeHive is an open-source MERN stack web application designed to help students, coding enthusiasts, and peer learning communities improve their Data Structures and Algorithms (DSA) skills, maintain coding consistency, collaborate with peers, and prepare for technical interviews.

---

## Vision

To create a unified platform where students can learn, practice, collaborate, compete, and prepare for software engineering careers together.

---

## Key Features

### Core Learning & Progress Tracking
- **Personal Dashboard:** Track total problems solved, topic-wise completion, streaks, XP, badges, followed roadmaps, upcoming sessions, and personalized recommendations.
- **DSA Problem Tracker:** Log and filter problems across platforms (LeetCode, GeeksforGeeks, Codeforces, HackerRank, CodeChef) with topic, difficulty, status, complexity notes, and solution links.
- **Coding Sheets Management:** Follow curated sheets (e.g., Striver A2Z DSA Sheet, Blind 75, Love Babbar DSA Sheet, company-specific sheets), track completion percentage, bookmark, or duplicate into custom sheets.
- **Learning Roadmaps:** Follow structured topic sequences with prerequisite dependency graphs and topic-level progress tracking.
- **Streaks & Gamification:** Daily activity heatmaps, timezone-aware streak tracking, XP awards, levels, and achievement badges.

### Social & Collaborative Learning
- **Study Groups:** Public and private groups with shared coding goals, collective progress tracking, member management, and resource sharing.
- **Notes & Resource Library:** Publish, tag, search, filter, and bookmark study notes, documents, and resource links with moderation workflows.
- **Real-Time Study Rooms:** Synchronized Pomodoro timers, live participant lists, and real-time room chat powered by Socket.IO.

### Competition & Career Preparation
- **Leaderboards:** Global, college-wise, department-wise, weekly, monthly, and friends leaderboards with consistent anti-manipulation scoring rules.
- **Coding Challenges & Contest Arena:** Create and join timed problem collections with contest leaderboards and participation history.
- **Peer-to-Peer Mock Interviews:** Create availability slots, request/schedule sessions, track topics, and exchange post-interview feedback.
- **Analytics & Progress Reports:** Visualize solved trends, difficulty distribution, topic performance, and exportable progress summaries.

### Integrations, Moderation & Future Scope
- **External Platform Integrations:** Sync permitted public stats from platforms such as LeetCode, GitHub, and Codeforces with rate-limit-safe, fault-tolerant updates.
- **Administration & Moderation:** Role-based access control (Guest, Registered Student, Group Moderator, Administrator) with content moderation and audit logs.
- **AI Study Assistant *(Future Phase)*:** Progressive hints, concept explanations, weak-topic detection, and personalized practice plans.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React.js |
| **Backend** | Node.js, Express.js (Modular Monolith, `/api/v1/`) |
| **Database** | MongoDB |
| **Real-Time** | Socket.IO |
| **Authentication** | JWT & Google OAuth |
| **Media / Storage** | Cloudinary |

---

## Planned Architecture

CodeHive follows a modular monolithic client-server architecture:

```text
User Interface (React)
        |
        v
API Client / State Management
        |
        v
Express REST API (/api/v1/)
        |
        v
Middleware Layer (Auth, Validation, RBAC)
        |
        v
Feature Modules -> Service Layer -> MongoDB Database
```

### Repository Structure

```text
CodeHive/
├── .github/
│   ├── ISSUE_TEMPLATE/        # Bug report, feature request & good-first-issue forms
│   ├── workflows/             # CI pipeline (ci.yml)
│   └── PULL_REQUEST_TEMPLATE.md
├── client/                    # React frontend
│   ├── .env.example
│   ├── wrangler.jsonc         # Cloudflare Workers Static Assets & SPA routing config
│   ├── public/
│   │   ├── _headers           # Security & asset cache headers
│   │   ├── assets/
│   │   └── favicon.svg
│   └── src/
│       ├── app/               # Router, providers & app bootstrap
│       ├── assets/            # Images, icons & brand media
│       ├── components/        # Shared ui/, layout/ & common/ components
│       ├── features/          # Feature modules (landing, auth, dsa-tracker, roadmaps, ...)
│       ├── hooks/             # Shared React hooks
│       ├── services/          # API & Socket.IO clients
│       ├── styles/            # Global styles & light/dark theme tokens
│       ├── tests/             # Shared frontend test utilities
│       └── utils/             # Shared client helpers
├── server/                    # Node.js + Express + MongoDB + Socket.IO backend
│   ├── .env.example
│   ├── scripts/               # Database seeders (official sheets, roadmaps, badges)
│   └── src/
│       ├── config/            # Env, MongoDB, CORS, OAuth & Cloudinary setup
│       ├── jobs/              # Background sync & scheduled tasks
│       ├── middlewares/       # Auth, RBAC, validation, rate limit & error handlers
│       ├── modules/           # Domain modules (auth, problems, sheets, roadmaps, ...)
│       ├── routes/            # Versioned /api/v1/ router entrypoint
│       ├── sockets/           # Socket.IO study room & timer handlers
│       ├── tests/             # unit/, integration/ & security/ suites
│       └── utils/             # Shared error, response & logging utilities
├── tests/
│   └── e2e/                   # Cross-stack end-to-end tests
├── docs/                      # Architecture, API conventions & setup guides
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE.md
├── README.md
├── SECURITY.md
└── SRS.md
```

### Planned Module Layout

```text
# Backend feature module pattern (server/src/modules/<domain>/)
modules/
  problems/
    problem.model.js
    problem.controller.js
    problem.service.js
    problem.routes.js
    problem.validation.js
    problem.test.js

# Frontend feature module pattern (client/src/features/<feature>/)
features/
  dsa-tracker/
    components/
    pages/
    hooks/
    services/
    utils/
    tests/
```

---

## Development Roadmap

1. **Phase 1 — Foundation:** Repository setup, authentication, user profiles, MongoDB configuration, UI design system, and base API structure.
2. **Phase 2 — Core Learning Platform:** DSA tracker, coding sheets, roadmaps, personal dashboard, streak heatmap, and topic-wise progress.
3. **Phase 3 — Social Learning:** Notes sharing, bookmarks, study groups, group discussions, and notifications.
4. **Phase 4 — Competition & Career:** Leaderboards, XP/achievements, coding challenges, mock interview scheduling, and feedback.
5. **Phase 5 — Advanced Collaboration:** Real-time study rooms, Pomodoro synchronization, external platform integrations, and advanced analytics.
6. **Phase 6 — Intelligent Learning:** AI study assistant, personalized problem recommendations, weak-topic detection, and revision scheduling.

---

## Documentation

- [Software Requirements Specification (SRS)](./SRS.md) — Detailed functional/non-functional requirements, database collections, API endpoints, security requirements, testing strategy, and acceptance criteria.
- [Architecture Overview](./docs/ARCHITECTURE.md) — Decoupled MERN modular monolith architecture and folder responsibilities.
- [API & Real-Time Conventions](./docs/API_CONVENTIONS.md) — `/api/v1/` endpoint groups, response envelope, and Socket.IO rules.
- [Local Development Setup](./docs/SETUP.md) — Prerequisites, environment configuration, and planned workspace scripts.

---

## Contributing

CodeHive is designed as a modular open-source project welcoming contributors across frontend, backend, database design, UI/UX, and QA.

- Read [CONTRIBUTING.md](./CONTRIBUTING.md) for branching, module conventions, commit style, and PR verification requirements.
- Follow our [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) in all community interactions.
- Report security concerns privately via [SECURITY.md](./SECURITY.md).
- Never commit secrets or `.env` files to version control.

---

## License

This project is licensed under the MIT License — see [LICENSE.md](./LICENSE.md) for details.
