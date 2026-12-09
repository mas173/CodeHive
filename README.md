<div align="center">

<a href="https://codehive.paltform.workers.dev/">
  <img src="./client/public/favicon.svg" alt="CodeHive Logo" width="120" height="120" />
</a>

# CodeHive

### Collaborative Coding & Career Preparation Platform

*Learn Together. Code Consistently. Grow Together.*

<br />

<!-- Primary Action Buttons -->
<p>
  <a href="https://codehive.paltform.workers.dev/">
    <img src="https://img.shields.io/badge/Live_UI_Preview-codehive.paltform.workers.dev-16A34A?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Live UI Preview" />
  </a>
  <a href="./SRS.md">
    <img src="https://img.shields.io/badge/SRS_Specification-v1.0-0F172A?style=for-the-badge&logo=readthedocs&logoColor=white" alt="SRS v1.0" />
  </a>
  <a href="./CONTRIBUTING.md">
    <img src="https://img.shields.io/badge/Contribute-Guide-F59E0B?style=for-the-badge&logo=git&logoColor=white" alt="Contributing Guide" />
  </a>
  <a href="./docs/SETUP.md">
    <img src="https://img.shields.io/badge/Local_Setup-Docs-2563EB?style=for-the-badge&logo=visualstudiocode&logoColor=white" alt="Local Setup" />
  </a>
</p>

<!-- Repository & Community Info Buttons -->
<p>
  <a href="https://github.com/mas173/CodeHive/stargazers">
    <img src="https://img.shields.io/github/stars/mas173/CodeHive?style=for-the-badge&color=EAB308" alt="GitHub Stars" />
  </a>
  <a href="https://github.com/mas173/CodeHive/network/members">
    <img src="https://img.shields.io/github/forks/mas173/CodeHive?style=for-the-badge&color=16A34A" alt="GitHub Forks" />
  </a>
  <a href="https://github.com/mas173/CodeHive/issues">
    <img src="https://img.shields.io/github/issues/mas173/CodeHive?style=for-the-badge&color=EA580C" alt="Open Issues" />
  </a>
  <a href="https://github.com/mas173/CodeHive/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22">
    <img src="https://img.shields.io/github/issues/mas173/CodeHive/good%20first%20issue?style=for-the-badge&label=Good%20First%20Issues&color=22C55E" alt="Good First Issues" />
  </a>
  <a href="https://github.com/mas173/CodeHive/pulls">
    <img src="https://img.shields.io/github/issues-pr/mas173/CodeHive?style=for-the-badge&color=0EA5E9" alt="Pull Requests" />
  </a>
  <a href="./LICENSE.md">
    <img src="https://img.shields.io/badge/License-MIT-16A34A?style=for-the-badge" alt="MIT License" />
  </a>
</p>

<!-- Deployment & Tech Info Buttons -->
<p>
  <a href="https://codehive.paltform.workers.dev/">
    <img src="https://img.shields.io/badge/Frontend-Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white" alt="Frontend on Cloudflare Workers" />
  </a>
  <a href="./docs/ARCHITECTURE.md">
    <img src="https://img.shields.io/badge/Backend-Render_(Planned)-46E3B7?style=for-the-badge&logo=render&logoColor=0F172A" alt="Backend on Render" />
  </a>
  <a href="./docs/API_CONVENTIONS.md">
    <img src="https://img.shields.io/badge/API-%2Fapi%2Fv1%2F-059669?style=for-the-badge&logo=express&logoColor=white" alt="REST API v1" />
  </a>
  <a href="./SECURITY.md">
    <img src="https://img.shields.io/badge/Security-Policy-DC2626?style=for-the-badge&logo=shield&logoColor=white" alt="Security Policy" />
  </a>
</p>

[Live Preview](https://codehive.paltform.workers.dev/) •
[Features](#-key-features) •
[Tech Stack](#-tech-stack) •
[Architecture](#-architecture) •
[Roadmap](#-development-roadmap) •
[Contributing](#-contributing) •
[Contributors](#-contributors)

</div>

---

## Overview

**CodeHive** is an open-source MERN stack platform designed to help students, coding enthusiasts, and peer learning communities improve their Data Structures and Algorithms (DSA) skills, maintain daily coding consistency, collaborate in real time, and prepare for technical interviews together.

> **Current Status:** Initial frontend UI is live at **[https://codehive.paltform.workers.dev/](https://codehive.paltform.workers.dev/)** (deployed on Cloudflare Workers). Backend APIs (`server/`) are next up in **Phase 1 — Foundation**. Full system requirements live in [SRS.md](./SRS.md).

---

## Live Preview

<div align="center">
  <a href="https://codehive.paltform.workers.dev/">
    <img src="./client/src/assets/images/hero-learners.jpg" alt="CodeHive Collaborative Coding Preview" width="640" />
  </a>
  <p>
    <a href="https://codehive.paltform.workers.dev/">
      <img src="https://img.shields.io/badge/Open_Live_Site-https%3A%2F%2Fcodehive.paltform.workers.dev%2F-16A34A?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Open Live Site" />
    </a>
  </p>
</div>

---

## Key Features

| Category | Capabilities |
|---|---|
| **Core Learning & Tracking** | **Personal Dashboard**, **DSA Problem Tracker** (LeetCode, GeeksforGeeks, Codeforces, HackerRank, CodeChef), **Coding Sheets** (Striver A2Z, Blind 75, Love Babbar, custom sheets), **Visual Learning Roadmaps**, and **Timezone-Aware Streaks, Heatmaps & XP Badges** |
| **Social & Real-Time** | **Study Groups** (public/private goals & collective progress), **Notes & Resource Library** (tags, bookmarks, moderation), and **Live Study Rooms** (Socket.IO synchronized Pomodoro timers & chat) |
| **Competition & Career** | **Leaderboards** (Global, College, Department, Weekly, Monthly, Friends), **Coding Challenges & Contest Arena**, **Peer-to-Peer Mock Interviews**, and **Learning Analytics & Exportable Reports** |
| **Platform & Future Scope** | **External Platform Integrations** (LeetCode, GitHub, Codeforces public APIs), **RBAC & Moderation** (Guest, Student, Moderator, Admin), and **AI Study Assistant** *(Phase 6)* |

---

## Tech Stack

<div align="center">

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=0F172A)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-REST_API-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-Real_Time-010101?style=for-the-badge&logo=socketdotio&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white)

</div>

| Layer | Technology | Hosting / Notes |
|---|---|---|
| **Frontend** | React.js + Vite (JavaScript) | Deployed on **Cloudflare Workers** ([live](https://codehive.paltform.workers.dev/)) |
| **Backend** | Node.js + Express.js (Modular Monolith) | Planned deployment on **Render** (`/api/v1/`) |
| **Database** | MongoDB | Primary data store |
| **Real-Time** | Socket.IO | Study rooms, Pomodoro sync & chat |
| **Authentication** | JWT & Google OAuth | Role-based access control (RBAC) |
| **Media / Storage** | Cloudinary | Document & resource storage |

---

## Architecture

CodeHive uses a decoupled MERN **modular monolith** architecture so frontend and backend teams can ship independently:

```text
React SPA (client/src/features/*)
        |
        +---> Versioned REST API (/api/v1/*) ---> Express Middlewares (Auth, Validation, RBAC)
        |                                                  |
        |                                                  v
        |                                       Feature Modules (server/src/modules/*)
        |                                                  |
        |                                                  v
        |                                       Service Layer ---> MongoDB Database
        |
        +---> Real-Time Events (Socket.IO) -----> server/src/sockets/* (Study Rooms & Timers)
```

<details>
<summary><strong>Click to expand Repository & Module Structure</strong></summary>

```text
CodeHive/
├── .github/
│   ├── ISSUE_TEMPLATE/        # Bug report, feature request & good-first-issue forms
│   ├── workflows/             # CI pipeline (ci.yml)
│   └── PULL_REQUEST_TEMPLATE.md
├── client/                    # React + Vite frontend (JavaScript)
│   ├── .env.example
│   ├── wrangler.jsonc         # Cloudflare Workers Static Assets & SPA routing config
│   ├── public/
│   │   ├── _headers           # Security & asset cache headers
│   │   ├── assets/
│   │   └── favicon.svg
│   └── src/
│       ├── app/               # Router, ThemeProvider & app bootstrap
│       ├── assets/            # Brand mascot, hero illustration & avatars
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

</details>

---

## Development Roadmap

1. **Phase 1 — Foundation:** Repository setup, initial UI *(live)*, authentication, user profiles, MongoDB setup, and base `/api/v1/` structure.
2. **Phase 2 — Core Learning Platform:** DSA tracker, coding sheets, roadmaps, personal dashboard, streak heatmap, and topic-wise progress.
3. **Phase 3 — Social Learning:** Notes sharing, bookmarks, study groups, group discussions, and notifications.
4. **Phase 4 — Competition & Career:** Leaderboards, XP/achievements, coding challenges, mock interview scheduling, and feedback.
5. **Phase 5 — Advanced Collaboration:** Real-time study rooms, Pomodoro synchronization, external platform integrations, and advanced analytics.
6. **Phase 6 — Intelligent Learning:** AI study assistant, personalized problem recommendations, weak-topic detection, and revision scheduling.

---

## Documentation Quick Links

| Document | Description |
|---|---|
| [SRS.md](./SRS.md) | Complete Software Requirements Specification (FR-01 to FR-17, NFRs, DB schema, acceptance criteria) |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Decoupled MERN modular monolith architecture & folder responsibilities |
| [docs/API_CONVENTIONS.md](./docs/API_CONVENTIONS.md) | `/api/v1/` endpoint groups, response envelope, and Socket.IO rules |
| [docs/SETUP.md](./docs/SETUP.md) | Local development prerequisites & environment configuration |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Branching, module conventions, commit format, and PR checklist |
| [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) | Community standards and Contributor Covenant |
| [SECURITY.md](./SECURITY.md) | Vulnerability reporting and NFR-02 security baseline |

---

## Contributing

Contributions are welcome across frontend, backend, database design, UI/UX, documentation, and QA!

<p>
  <a href="./CONTRIBUTING.md">
    <img src="https://img.shields.io/badge/Read-CONTRIBUTING.md-16A34A?style=for-the-badge&logo=markdown&logoColor=white" alt="Read Contributing Guide" />
  </a>
  <a href="https://github.com/mas173/CodeHive/issues/new/choose">
    <img src="https://img.shields.io/badge/Open-New_Issue-0F172A?style=for-the-badge&logo=github&logoColor=white" alt="Open New Issue" />
  </a>
  <a href="./CODE_OF_CONDUCT.md">
    <img src="https://img.shields.io/badge/Code_of-Conduct-6366F1?style=for-the-badge" alt="Code of Conduct" />
  </a>
</p>

1. Review [CONTRIBUTING.md](./CONTRIBUTING.md) and [SRS.md](./SRS.md) before starting work.
2. Pick an open issue (or open a new one using our issue templates).
3. Keep changes scoped to the appropriate `client/src/features/*` or `server/src/modules/*` folder and include tests.
4. Never commit `.env` files, API keys, or secrets.

---

## Contributors

Thanks to everyone building **CodeHive**!

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/mas173">
        <img src="https://github.com/mas173.png?size=100" width="96px;" alt="Vicky Raj (mas173)" /><br />
        <sub><b>Vicky Raj</b></sub>
      </a><br />
      <sub>Project Maintainer</sub><br />
      <a href="https://github.com/mas173">
        <img src="https://img.shields.io/badge/@mas173-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub @mas173" />
      </a>
    </td>
  </tr>
</table>

<p>
  <a href="https://github.com/mas173/CodeHive/graphs/contributors">
    <img src="https://contrib.rocks/image?repo=mas173/CodeHive" alt="All CodeHive Contributors" />
  </a>
</p>

---

## License

This project is licensed under the **MIT License** — see [LICENSE.md](./LICENSE.md) for full details.
