# CodeHive — Phased Implementation Plan

This document breaks down the **CodeHive** Collaborative Coding & Career Preparation Platform (as specified in [SRS.md](file:///home/vicky-raj/Desktop/CodeHive%20/SRS.md)) into structured, sequential phases.

> **How to use this checklist:**
> Each task has a tick box (`- [ ]`). After completing and verifying a feature or task, check its box (`- [x]`).

---

## Phase 1: Foundation, Architecture & Core Setup
*Goal: Establish the monorepo structure, design system, backend core, database connectivity, and CI/CD & testing foundations.*

- [x] **Repository & Monorepo Scaffolding** (`client/`, `server/`, `tests/`, `docs/`)
- [x] **Design System & Theme Provider** (`tokens.css`, `global.css`, `ThemeProvider.jsx`, `useTheme.js`)
- [ ] **Backend Core Setup**: Express/Node server entry point, environment config (`.env`), CORS, Helmet, rate limiting, and centralized error handling middleware
- [ ] **Database & ORM/ODM Setup**: Schema/models setup, connection pooling, and seed scripts (`server/scripts/`)
- [ ] **Shared UI Component Library**: Reusable buttons, inputs, modals, cards, badges, tables, and layout shells (`client/src/components/ui`, `common`, `layout`)
- [ ] **API Client & Service Layer**: Axios/fetch wrapper with auth token interceptors and error normalization (`client/src/services/`)
- [ ] **Testing & Linting Pipeline**: Vitest/Jest setup for `client` and `server`, ESLint configuration, and GitHub Actions CI workflow

---

## Phase 2: Authentication, User Profiles & Personal Dashboard
*Goal: Enable user onboarding, secure authentication, profile management, and the central student dashboard (FR-01, FR-02).*

- [ ] **FR-01: User Authentication & Account Management**
  - [ ] User registration with email/password validation and password hashing
  - [ ] Login with JWT (access + refresh tokens) and secure cookie/storage handling
  - [ ] OAuth integration (Google / GitHub)
  - [ ] Forgot password / reset password flow
  - [ ] Role-based access control (Guest, Registered Student, Group Moderator, Administrator)
- [ ] **User Profile Management** (`client/src/features/profile`, `server/src/modules/users`)
  - [ ] View & edit profile (bio, target companies, coding handles, avatar)
  - [ ] Public/private profile visibility settings
- [ ] **FR-02: Personal Dashboard** (`client/src/features/dashboard`)
  - [ ] Daily summary widget (problems solved today, active streak, daily goal progress)
  - [ ] Recent activity feed & quick-action shortcuts
  - [ ] Upcoming contests, mock interviews, and study group reminders

---

## Phase 3: Core Solo Learning — DSA Tracker, Coding Sheets & Roadmaps
*Goal: Build the core individual study tools for tracking problems, sheets, and structured learning paths (FR-03, FR-04, FR-05).*

- [ ] **FR-03: DSA Problem Tracker** (`client/src/features/dsa-tracker`, `server/src/modules/problems`, `problem-logs`)
  - [ ] Problem CRUD & filtering (difficulty, topic/tag, platform, status: Todo/Attempted/Solved/Revisit)
  - [ ] Problem logging (time taken, approach notes, code snippets, complexity)
  - [ ] Spaced repetition / revisit reminders for marked problems
- [ ] **FR-04: Coding Sheets Management** (`client/src/features/coding-sheets`, `server/src/modules/sheets`)
  - [ ] Curated sheets (e.g., Blind 75, Striver SDE, NeetCode 150) with progress bars
  - [ ] Custom user-created coding sheets (create, edit, reorder, share)
- [ ] **FR-05: Learning Roadmaps** (`client/src/features/roadmaps`, `server/src/modules/roadmaps`, `progress`)
  - [ ] Interactive topic-by-topic roadmaps (DSA, System Design, Core CS)
  - [ ] Milestone completion tracking and prerequisite visualization

---

## Phase 4: Gamification, Leaderboards & Analytics
*Goal: Drive engagement and self-awareness through streaks, XP, rankings, and visual progress reports (FR-06, FR-09, FR-13).*

- [ ] **FR-06: Streak & Gamification System**
  - [ ] Daily streak calculation & streak freeze mechanics
  - [ ] XP points system for solving problems, completing sheets, and peer activity
  - [ ] Achievement badges & milestone rewards
- [ ] **FR-09: Leaderboard** (`client/src/features/leaderboard`, `server/src/modules/leaderboard`)
  - [ ] Global, weekly, and study-group leaderboards
  - [ ] Filtering by college/batch, topic, or time window
- [ ] **FR-13: Analytics & Progress Reports** (`client/src/features/analytics`, `server/src/modules/analytics`)
  - [ ] Activity heatmap (GitHub-style contribution calendar)
  - [ ] Topic-wise mastery radar/bar charts & difficulty distribution
  - [ ] Exportable weekly/monthly progress reports

---

## Phase 5: Collaborative Learning — Study Groups & Notes Sharing
*Goal: Enable peer-to-peer collaboration through study groups and shared resources (FR-07, FR-08).*

- [ ] **FR-07: Study Groups** (`client/src/features/study-groups`, `server/src/modules/groups`)
  - [ ] Create, discover, and join public/private study groups (invite codes)
  - [ ] Group dashboard, member list, shared goals, and group feed
  - [ ] Group moderator controls (approve members, pin posts, manage group)
- [ ] **FR-08: Notes & Resource Sharing** (`client/src/features/notes`, `server/src/modules/notes`)
  - [ ] Rich-text / Markdown note editor with code syntax highlighting
  - [ ] Tagging, bookmarking, upvoting, and sharing notes within groups or publicly

---

## Phase 6: Real-Time Features — Study Rooms, Contests & Mock Interviews
*Goal: Deliver synchronous collaborative experiences using WebSockets/WebRTC (FR-10, FR-11, FR-12).*

- [ ] **FR-12: Real-Time Study Rooms** (`client/src/features/study-rooms`, `server/src/modules/study-rooms`, `sockets/`)
  - [ ] Live study rooms with shared Pomodoro timer and presence indicators
  - [ ] Real-time room chat and collaborative whiteboard/scratchpad
- [ ] **FR-10: Coding Challenges & Contest Arena** (`client/src/features/challenges`, `server/src/modules/challenges`)
  - [ ] Timed coding challenges and virtual group contests
  - [ ] Live contest scoreboard and post-contest editorial/solutions
- [ ] **FR-11: Peer-to-Peer Mock Interviews** (`client/src/features/mock-interviews`, `server/src/modules/interviews`)
  - [ ] Mock interview scheduling & peer matching
  - [ ] Shared collaborative code editor + video/audio call integration
  - [ ] Structured post-interview feedback & rating rubric

---

## Phase 7: Integrations, Notifications & AI Study Assistant
*Goal: Connect external coding platforms, real-time notifications, and AI-powered assistance (FR-14, FR-15, FR-16).*

- [ ] **FR-14: External Platform Integration** (`server/src/modules/integrations`, `jobs/`)
  - [ ] LeetCode, Codeforces, and GitHub profile handle linking
  - [ ] Background sync jobs to auto-import solved problems and contest ratings
- [ ] **FR-16: Notifications** (`server/src/modules/notifications`)
  - [ ] In-app notification center (real-time via WebSockets)
  - [ ] Email/push notifications for streak reminders, group invites, and interview schedules
- [ ] **FR-15: AI Study Assistant** (`client/src/features/ai-assistant`)
  - [ ] AI hint generator for stuck DSA problems (without spoiling full solution immediately)
  - [ ] Code review, complexity analysis, and personalized study plan suggestions

---

## Phase 8: Administration, Security Hardening & Production Launch
*Goal: Ensure platform safety, moderation, performance, and production readiness (FR-17, NFR-01, NFR-02, NFR-03).*

- [ ] **FR-17: Administration & Moderation** (`client/src/features/admin`, `server/src/modules/admin`, `reports`)
  - [ ] Admin dashboard with platform health metrics and user management
  - [ ] Content moderation queue for reported notes, comments, and group posts
- [ ] **NFR-01, NFR-02, NFR-03: Performance, Security & Scalability**
  - [ ] Security audit (OWASP checks, input sanitization, rate limiting, JWT rotation)
  - [ ] Performance optimization (API caching, DB indexing, frontend code-splitting)
  - [ ] End-to-end (E2E) test suite and load testing
- [ ] **Deployment & Documentation**
  - [ ] Production deployment configuration (Docker / Cloudflare / cloud hosting)
  - [ ] Finalize API documentation (`docs/`) and user onboarding guides
