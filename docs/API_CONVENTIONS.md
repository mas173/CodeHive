# API & Real-Time Conventions

All REST endpoints are mounted under `/api/v1/` as specified in [SRS.md](../SRS.md#72-rest-api).

---

## REST Endpoint Groups

| Base Path | Backend Module | Purpose |
|---|---|---|
| `/api/v1/auth` | `auth` | Registration, login, logout, Google OAuth, email verification, password reset |
| `/api/v1/users` | `users` | Profile updates, college/graduation details, privacy settings |
| `/api/v1/problems` | `problems` | Master problem catalog search and metadata |
| `/api/v1/problem-logs` | `problem-logs` | User DSA problem logs, filters, status updates |
| `/api/v1/sheets` | `sheets` | Curated & custom coding sheets, bookmarks, duplication |
| `/api/v1/roadmaps` | `roadmaps` | Learning roadmaps, prerequisites, topic progress |
| `/api/v1/progress` | `progress` | Daily activities, streaks, heatmaps, XP, badges |
| `/api/v1/groups` | `groups` | Study groups, memberships, goals, shared resources |
| `/api/v1/notes` | `notes` | Notes & resources CRUD, search, bookmarks |
| `/api/v1/leaderboard` | `leaderboard` | Global, college, department, weekly, monthly, friends rankings |
| `/api/v1/challenges` | `challenges` | Coding challenges, registrations, contest leaderboards |
| `/api/v1/interviews` | `interviews` | Mock interview availability slots, requests, feedback |
| `/api/v1/study-rooms` | `study-rooms` | Study room management and history |
| `/api/v1/analytics` | `analytics` | Personal learning analytics and exportable summaries |
| `/api/v1/notifications` | `notifications` | User notifications and preference settings |
| `/api/v1/integrations` | `integrations` | External platform account sync (LeetCode, GitHub, Codeforces) |
| `/api/v1/reports` | `reports` | Content reporting for moderation |
| `/api/v1/admin` | `admin` | User moderation, official sheets/roadmaps, audit logs |

---

## Standard Response Envelope

Keep responses consistent across all modules:

```json
{
  "success": true,
  "message": "Optional human-readable summary",
  "data": {},
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100
  }
}
```

Errors should flow through the centralized error middleware and return appropriate `4xx`/`5xx` HTTP status codes:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Valid email is required" }
  ]
}
```

---

## Socket.IO Rules

- Authenticate socket connections before joining rooms.
- Verify room membership and owner/moderator permissions server-side on every state-changing event (`timer:start`, `timer:pause`, `timer:reset`, `room:message`, `room:settings`).
- Maintain authoritative timer state server-side so disconnects and reconnects stay synchronized.
