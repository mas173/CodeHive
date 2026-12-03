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

### Planned Module Layout

```text
# Backend feature module pattern
modules/
  problems/
    problem.model.js
    problem.controller.js
    problem.service.js
    problem.routes.js
    problem.validation.js
    problem.test.js

# Frontend feature module pattern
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

---

## Contributing

CodeHive is designed as a modular open-source project welcoming contributors across frontend, backend, database design, UI/UX, and QA.

Before contributing:
- Review [SRS.md](./SRS.md) to align with module boundaries, API versioning (`/api/v1/`), and security guidelines.
- Ensure new backend/frontend modules include unit and integration tests.
- Never commit secrets or `.env` files to version control.
- Follow pull request review and CI checks once repository tooling is initialized.
