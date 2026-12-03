# SOFTWARE REQUIREMENTS SPECIFICATION (SRS)
## CodeHive — Collaborative Coding & Career Preparation Platform

**Document Version:** 1.0  
**Project Type:** Open-Source Web Application  
**Architecture:** MERN Stack (Modular Monolith)  
**Target Users:** Students, coding enthusiasts, peer learning communities  
**Status:** Proposed

---

# 1. Introduction

## 1.1 Purpose

CodeHive is a collaborative learning and coding progress management platform designed to help students improve their Data Structures and Algorithms (DSA) skills, maintain coding consistency, collaborate with peers and prepare for technical interviews.

The platform combines individual progress tracking with social learning, gamification, structured roadmaps and peer-to-peer collaboration.

This document defines the functional requirements, non-functional requirements, system architecture, user roles, modules, interfaces, constraints and expected behaviour of the application.

It will serve as the primary development reference for project administrators and open-source contributors.

## 1.2 Project Vision

To create a unified platform where students can learn, practice, collaborate, compete and prepare for software engineering careers together.

## 1.3 Objectives

1. Provide a centralized DSA progress tracking system.
2. Help students follow structured learning roadmaps.
3. Encourage consistent coding habits through streaks and achievements.
4. Enable students to share notes and learning resources.
5. Facilitate peer-to-peer mock interviews and study sessions.
6. Introduce healthy competition through leaderboards and coding challenges.
7. Provide meaningful learning analytics and personalized recommendations.
8. Build an extensible open-source platform that welcomes developers of different experience levels.

## 1.4 Scope

The system will provide the following major capabilities:

- User registration and authentication.
- Personal coding dashboard.
- DSA problem tracking.
- Coding sheet management.
- Topic-wise learning roadmaps.
- Daily streaks and activity heatmaps.
- Study groups and collaborative learning.
- Notes and resource sharing.
- Coding challenges and competitions.
- College-wise and global leaderboards.
- Mock interview scheduling.
- Analytics and progress reports.
- External coding platform integrations.
- AI-powered learning assistance (future phase).

## 1.5 Intended Audience

| Audience | Responsibility |
|---|---|
| Project Admin | Project management and architecture |
| Maintainers | Code review and repository management |
| Frontend Developers | UI and client-side functionality |
| Backend Developers | APIs and business logic |
| Database Developers | Schema and query optimization |
| QA Contributors | Testing and quality assurance |
| Students | Platform users |

## 1.6 Definitions

- DSA: Data Structures and Algorithms.
- Streak: Consecutive days on which a qualifying coding activity is completed.
- Roadmap: Structured sequence of learning topics and problems.
- Coding Sheet: Curated collection of coding problems.
- XP: Experience points earned through platform activities.
- Socket.IO: Real-time communication technology.
- RBAC: Role-Based Access Control.
- API: Application Programming Interface.

---

# 2. Overall Description

## 2.1 Product Perspective

CodeHive will operate as a responsive web application accessible through desktop, tablet and mobile browsers.

The application will follow a modular client-server architecture.

**Frontend:** React.js  
**Backend:** Node.js and Express.js  
**Database:** MongoDB  
**Real-time communication:** Socket.IO  
**Authentication:** JWT and Google OAuth

The frontend will communicate with the backend through versioned REST APIs. Socket.IO will handle real-time study-room communication and collaborative events.

## 2.2 User Classes

### A. Guest
- View public landing page.
- Browse publicly accessible roadmaps and resources.
- Register or log in.

### B. Registered Student
- Manage personal profile.
- Track coding progress.
- Follow roadmaps.
- Maintain coding streaks.
- Create and join study groups.
- Share notes.
- Participate in challenges.
- Schedule mock interviews.
- View analytics and leaderboards.

### C. Group Moderator
- Manage assigned study groups.
- Moderate discussions and shared resources.
- Manage group membership.
- Organize group activities.

### D. Administrator
- Manage users and permissions.
- Manage roadmaps and coding sheets.
- Moderate inappropriate content.
- Manage challenges and platform settings.
- View system-level analytics.
- Manage reported content.

## 2.3 Operating Environment

- Modern browsers: Chrome, Firefox, Edge and Safari.
- Operating systems: Windows, Linux, macOS and Android.
- Backend runtime: Node.js LTS.
- Database: MongoDB.
- Hosting: Cloud-based deployment.

## 2.4 Design Principles

1. Responsive and accessible UI.
2. Modular and reusable code.
3. Secure authentication and authorization.
4. API-driven architecture.
5. Independent feature development.
6. Consistent coding and contribution standards.
7. Scalable database design.
8. Testable business logic.

---

# 3. Functional Requirements

## FR-01: User Authentication and Account Management

The system shall provide secure account registration, authentication and profile management.

Requirements:

- Users shall register using name, email and password.
- Users shall be able to log in and log out.
- The system shall support Google OAuth authentication.
- Email verification shall be supported.
- Users shall be able to reset forgotten passwords.
- Users shall be able to update profile information.
- Users shall be able to select their college, department and graduation year.
- The system shall support role-based authorization.
- Users shall be able to manage account privacy settings.

## FR-02: Personal Dashboard

The system shall provide a personalized dashboard after login.

It shall display:

- Total problems solved.
- Topic-wise completion.
- Current coding streak.
- Longest coding streak.
- Weekly and monthly activity.
- Recent coding activities.
- XP and achievement badges.
- Followed roadmaps.
- Upcoming interviews and study sessions.
- Personalized recommendations.

## FR-03: DSA Problem Tracker

The system shall allow students to maintain records of coding problems.

Each problem record shall support:

- Problem title.
- Problem URL.
- Platform name.
- Topic and subtopic.
- Difficulty level.
- Completion status.
- Date solved.
- Time and space complexity (optional).
- Personal notes.
- Solution reference or code link (optional).

Supported platforms may include:

- LeetCode.
- GeeksforGeeks.
- Codeforces.
- HackerRank.
- CodeChef.

Users shall be able to add, edit, delete and search their problem records.

Users shall be able to filter problems by topic, difficulty, platform and completion status.

## FR-04: Coding Sheets Management

The system shall provide curated coding sheets.

Requirements:

- Users shall browse available sheets.
- Each sheet shall contain categorized coding problems.
- Users shall track completion percentage.
- Users shall bookmark coding sheets.
- Administrators shall create and update official sheets.
- Authorized users may create personal or shared custom sheets.
- Users shall be able to duplicate a public sheet into their own workspace.

Examples of sheets:

- Striver A2Z DSA Sheet.
- Blind 75.
- Love Babbar DSA Sheet.
- Company-specific interview sheets.

The platform shall store problem metadata and external links rather than reproduce copyrighted proprietary problem statements.

## FR-05: Learning Roadmaps

The system shall provide structured learning roadmaps.

Requirements:

- Roadmaps shall contain topics and subtopics.
- Topics shall support prerequisite relationships.
- Users shall track completion of individual topics.
- Roadmaps shall display overall progress.
- Users shall be able to bookmark roadmaps.
- Administrators shall manage official roadmaps.
- The platform shall visualize topic dependencies through a graph.

Example:

Arrays → Searching → Sorting → Binary Search → Two Pointers → Sliding Window.

## FR-06: Streak and Gamification System

The system shall motivate users through coding consistency and achievements.

Requirements:

- Maintain daily activity records.
- Calculate current and longest streaks.
- Display GitHub-style activity heatmaps.
- Award XP for qualifying activities.
- Provide achievement badges.
- Maintain user levels.
- Display weekly activity summaries.
- Prevent duplicate XP awards for the same qualifying event.
- Allow users to view achievement history.

Streak rules:

- A qualifying activity must be recorded for the local calendar day.
- Multiple activities on the same day count as one active day.
- Streak calculations must account for the user's configured timezone.
- Missed days reset the current streak, subject to any explicitly configured grace-day policy.

## FR-07: Study Groups

The system shall enable collaborative learning groups.

Requirements:

- Users shall create study groups.
- Groups shall have a name, description and category.
- Groups shall support public and private visibility.
- Users shall join public groups or request access to private groups.
- Group owners shall manage members.
- Moderators shall manage group discussions.
- Groups shall have shared coding goals.
- Groups shall display collective progress.
- Group members shall be able to share resources.

## FR-08: Notes and Resource Sharing

The system shall provide a centralized learning resource library.

Requirements:

- Users shall create and publish notes.
- Notes shall support titles, descriptions, tags and categories.
- Users shall bookmark notes.
- Users shall search and filter notes.
- Users shall upload supported documents.
- Users shall share public resource links.
- Note owners shall edit or delete their content.
- Users shall report inappropriate or copyrighted material.
- Administrators shall moderate reported content.

## FR-09: Leaderboard

The system shall provide competitive progress rankings.

Leaderboard categories:

- Global leaderboard.
- College-wise leaderboard.
- Department-wise leaderboard.
- Weekly leaderboard.
- Monthly leaderboard.
- Friends leaderboard.

Ranking may consider:

- Verified problem-solving activity.
- XP earned.
- Coding consistency.
- Challenge participation.

The system shall use consistent scoring rules and prevent duplicate or manipulated activity from artificially increasing scores.

Users shall be able to view their rank and compare progress with peers.

## FR-10: Coding Challenges and Contest Arena

The system shall allow administrators and authorized users to organize coding challenges.

Requirements:

- Create coding challenges.
- Set challenge title and description.
- Define start and end dates.
- Add problem collections.
- Allow users to register.
- Track submissions or self-reported completion.
- Calculate scores based on defined rules.
- Display contest leaderboards.
- Show challenge participation history.

Initial versions may use external problem links and self-reported completion. Automated judging shall be treated as a separate advanced integration.

## FR-11: Peer-to-Peer Mock Interviews

The system shall support interview preparation between students.

Requirements:

- Users shall create interview availability slots.
- Users shall browse available slots.
- Users shall request interview sessions.
- Users shall accept or reject requests.
- Users shall reschedule or cancel sessions.
- Users shall add interview topics.
- Users shall submit feedback after interviews.
- Users shall maintain interview history.

The initial version shall focus on scheduling and feedback. Video conferencing may be integrated later through a supported third-party service.

## FR-12: Real-Time Study Rooms

The system shall provide synchronized collaborative study rooms.

Requirements:

- Users shall create and join rooms.
- Rooms shall support participant lists.
- Rooms shall provide synchronized Pomodoro timers.
- Room participants shall receive timer updates in real time.
- Users shall be able to send text messages.
- Room owners shall control session settings.
- The system shall handle unexpected disconnections.
- Room sessions shall maintain consistent server-side state.

## FR-13: Analytics and Progress Reports

The system shall generate personal learning analytics.

It shall display:

- Problems solved over time.
- Difficulty-wise distribution.
- Topic-wise performance.
- Weekly and monthly activity.
- Streak history.
- Learning consistency.
- Roadmap completion.
- Challenge performance.

Users shall be able to view historical reports and download progress summaries in supported formats.

## FR-14: External Platform Integration

The system shall support integrations with public coding-platform APIs where available and permitted.

Potential integrations:

- LeetCode public statistics, where reliably accessible through permitted interfaces.
- GitHub public activity.
- Codeforces public user statistics.
- Other supported coding-platform APIs.

Requirements:

- Users shall connect supported accounts.
- Users shall be able to refresh synchronized statistics.
- The system shall handle unavailable APIs.
- Failed synchronization shall not erase existing data.
- API rate limits shall be respected.
- Synchronization shall be asynchronous where appropriate.

Third-party integrations must not rely on unauthorized scraping or violate provider terms.

## FR-15: AI Study Assistant (Future Module)

The system may provide AI-based learning assistance.

Potential capabilities:

- Explain DSA concepts.
- Generate progressive hints.
- Recommend practice problems.
- Analyze learning gaps.
- Suggest revision topics.
- Generate mock interview questions.

The assistant shall encourage learning rather than simply provide complete solutions by default.

AI-generated information shall be clearly identified as AI-generated.

## FR-16: Notifications

The system shall support:

- Interview reminders.
- Study session reminders.
- Group invitations.
- Challenge announcements.
- Achievement notifications.
- Friend activity notifications.
- Important account notifications.

Users shall be able to configure notification preferences.

## FR-17: Administration and Moderation

Administrators shall be able to:

- View registered users.
- Suspend or reactivate accounts.
- Manage user roles.
- Manage official coding sheets.
- Manage roadmaps.
- Review reported content.
- Remove inappropriate content.
- Manage platform announcements.
- View platform usage statistics.

Administrative operations shall be restricted to authorized roles and recorded in audit logs.

---

# 4. Non-Functional Requirements

## NFR-01: Performance

- Common API requests should generally respond within 500 ms under normal test conditions, excluding external service latency.
- Dashboard data should load efficiently through optimized queries.
- Pagination shall be implemented for large datasets.
- Frequently accessed data may be cached.
- Real-time updates should have low latency under normal network conditions.

## NFR-02: Security

- Passwords shall be securely hashed using bcrypt or an equivalent approved password-hashing algorithm.
- JWT authentication shall use secure validation.
- Production authentication cookies shall use HttpOnly, Secure and appropriate SameSite settings.
- APIs shall validate user input.
- Role-based access control shall protect restricted resources.
- Rate limiting shall protect authentication and sensitive endpoints.
- Sensitive environment variables shall never be committed to GitHub.
- File uploads shall be validated for type and size.
- Security headers shall be configured.
- Users shall only access resources they are authorized to access.

## NFR-03: Scalability

- The system shall use modular backend architecture.
- Database queries shall use appropriate indexes.
- Features shall be independently maintainable.
- Real-time communication shall be designed for future horizontal scaling.
- External API integrations shall use controlled request limits.

## NFR-04: Usability

- The application shall provide a clean and intuitive interface.
- Navigation shall be consistent.
- Forms shall provide useful validation messages.
- Important actions shall provide feedback.
- The application shall support mobile, tablet and desktop screens.
- Accessibility should target WCAG 2.2 AA.

## NFR-05: Reliability

- Errors shall be handled centrally.
- Critical operations shall be validated.
- The database shall support backup and recovery procedures.
- Third-party service failures shall not crash the core application.
- Important user operations shall be designed to avoid duplicate processing.

## NFR-06: Maintainability

- Code shall follow agreed coding standards.
- Modules shall have clear responsibilities.
- API documentation shall be maintained.
- Unit and integration tests shall accompany important features.
- Pull requests shall undergo code review.
- Environment configuration shall be documented.

## NFR-07: Compatibility

The application shall support current stable versions of major browsers and common desktop and mobile operating systems.

---

# 5. System Architecture

## 5.1 High-Level Architecture

The system shall follow a modular monolithic architecture.

```text
User Interface (React)
        |
        v
API Client / State Management
        |
        v
Express REST API
        |
        v
Middleware Layer
(Authentication, Validation, Authorization)
        |
        v
Feature Modules
        |
        v
Service / Business Logic Layer
        |
        v
MongoDB Database
```

Additional services:

- Socket.IO for real-time collaboration.
- Cloudinary for resource storage.
- External APIs for coding statistics.
- AI provider integration for future intelligent features.

## 5.2 Backend Module Structure

Each backend module should follow this structure:

```text
modules/
  problems/
    problem.model.js
    problem.controller.js
    problem.service.js
    problem.routes.js
    problem.validation.js
    problem.test.js
```

Responsibilities:

- Model: Database structure.
- Controller: HTTP request and response handling.
- Service: Business logic.
- Routes: API endpoint definitions.
- Validation: Input validation.
- Test: Automated module testing.

## 5.3 Frontend Module Structure

Each feature should contain its own components, pages, hooks, API services and tests.

```text
features/
  dsa-tracker/
    components/
    pages/
    hooks/
    services/
    utils/
    tests/
```

Shared components should remain inside the common UI or layout directories.

---

# 6. Database Requirements

MongoDB shall be the primary database.

## 6.1 Main Collections

| Collection | Purpose |
|---|---|
| users | User accounts and profiles |
| problems | Master problem catalogue |
| problemLogs | User problem-solving records |
| sheets | Coding sheet definitions |
| roadmaps | Learning roadmaps |
| roadmapProgress | User roadmap completion |
| activities | Daily activity history |
| achievements | Achievement definitions |
| userAchievements | User-earned achievements |
| studyGroups | Group information |
| groupMembers | Group membership |
| notes | Shared learning resources |
| bookmarks | Saved notes and sheets |
| challenges | Coding challenge definitions |
| challengeParticipants | Challenge registrations and results |
| interviewSessions | Mock interview scheduling |
| studyRooms | Study room information |
| roomMessages | Room discussions |
| notifications | User notifications |
| reports | Reported content |
| auditLogs | Administrative activity history |

## 6.2 Important Database Design Rules

1. Every document shall have a unique identifier.
2. User-owned data shall reference its owner.
3. Frequently queried fields shall be indexed.
4. Appropriate compound indexes shall support filtering and sorting.
5. Passwords and sensitive credentials shall never be stored in plaintext.
6. Large files shall be stored in external object storage, not directly in MongoDB documents.
7. Unique constraints shall prevent duplicate relationships where appropriate.
8. User deletion shall follow a documented data-retention and deletion policy.

---

# 7. External Interfaces

## 7.1 User Interface

The application shall provide:

- Landing page.
- Registration and login.
- Dashboard.
- DSA tracker.
- Coding sheets.
- Roadmaps.
- Study groups.
- Notes library.
- Leaderboards.
- Challenges.
- Mock interviews.
- Study rooms.
- Analytics.
- User profile.
- Admin dashboard.

## 7.2 REST API

All APIs shall use the version prefix:

`/api/v1/`

Example endpoint groups:

- `/api/v1/auth`
- `/api/v1/users`
- `/api/v1/problems`
- `/api/v1/problem-logs`
- `/api/v1/sheets`
- `/api/v1/roadmaps`
- `/api/v1/progress`
- `/api/v1/groups`
- `/api/v1/notes`
- `/api/v1/leaderboard`
- `/api/v1/challenges`
- `/api/v1/interviews`
- `/api/v1/analytics`
- `/api/v1/notifications`
- `/api/v1/admin`

APIs shall follow consistent HTTP status codes and response formats.

## 7.3 Real-Time Interfaces

Socket.IO shall support:

- Joining and leaving study rooms.
- Participant status updates.
- Synchronized Pomodoro timer events.
- Real-time group messaging.
- Session notifications.

The server shall validate room membership and permissions before processing events.

---

# 8. User Interface Requirements

The platform should maintain a consistent visual design.

## Required Pages

1. Landing Page
2. Login / Registration
3. User Dashboard
4. DSA Tracker
5. Coding Sheets
6. Roadmap Explorer
7. Study Groups
8. Notes Library
9. Leaderboard
10. Coding Challenges
11. Mock Interview Scheduler
12. Live Study Room
13. Analytics Dashboard
14. User Profile
15. Admin Dashboard

## UI Guidelines

- Responsive layouts.
- Light and dark themes.
- Reusable design system.
- Consistent typography and spacing.
- Loading skeletons.
- Empty states.
- Error states.
- Confirmation dialogs for destructive actions.
- Accessible forms and navigation.

---

# 9. Constraints and Assumptions

## Constraints

- The initial application shall use the MERN stack.
- MongoDB shall be the primary database.
- Third-party integrations shall follow provider terms.
- AI functionality may depend on paid external services.
- Real-time features shall require an active network connection.
- Automated code judging is outside the initial release scope.

## Assumptions

- Users have internet connectivity.
- Users provide accurate coding activity information unless verified through integrations.
- Public coding-platform APIs may have usage restrictions.
- Initial deployment will use managed hosting services.
- The project will be maintained by an open-source contributor community.

---

# 10. Testing Requirements

The project shall implement:

### Unit Testing
- Authentication utilities.
- Streak calculation logic.
- XP calculation.
- Problem progress services.
- Roadmap completion logic.

### Integration Testing
- Authentication APIs.
- Problem tracking APIs.
- Group membership APIs.
- Notes management APIs.
- Leaderboard APIs.

### Frontend Testing
- Component rendering.
- Form validation.
- Navigation.
- State management.
- API loading and error states.

### End-to-End Testing
- User registration.
- Login.
- Add a coding problem.
- Update completion status.
- Verify dashboard progress.
- Join a study group.
- Participate in a challenge.

### Security Testing
- Unauthorized access.
- Invalid tokens.
- Role escalation.
- Input validation.
- Rate limiting.
- File upload validation.

---

# 11. Project Development Phases

## Phase 1 — Foundation

- Repository setup.
- Authentication.
- User profiles.
- Database configuration.
- UI design system.
- API structure.

## Phase 2 — Core Learning Platform

- DSA tracker.
- Coding sheets.
- Roadmaps.
- Dashboard.
- Streak heatmap.
- Topic-wise progress.

## Phase 3 — Social Learning

- Notes sharing.
- Bookmarks.
- Study groups.
- Group membership.
- Discussions.
- Notifications.

## Phase 4 — Competition and Career

- Leaderboards.
- XP and achievements.
- Coding challenges.
- Mock interview scheduling.
- Interview feedback.

## Phase 5 — Advanced Collaboration

- Real-time study rooms.
- Pomodoro synchronization.
- External coding platform integrations.
- Advanced analytics.

## Phase 6 — Intelligent Learning

- AI study assistant.
- Personalized problem recommendations.
- Weak-topic detection.
- Revision scheduling.
- AI-generated practice plans.

---

# 12. Acceptance Criteria

The first production-ready release shall be considered acceptable when:

1. Users can register, log in and manage their profiles.
2. Users can add, update and track coding problems.
3. Users can browse and follow coding sheets.
4. Users can follow roadmaps and track topic completion.
5. Streaks and activity heatmaps calculate correctly.
6. Dashboard analytics reflect actual stored data.
7. Users can publish, browse and bookmark notes.
8. Users can create and join study groups.
9. Leaderboards display rankings based on documented scoring rules.
10. Administrative permissions are enforced.
11. Core APIs have automated tests.
12. The application is responsive and deployed.
13. Setup and contribution documentation is available.
14. CI checks pass on approved pull requests.

---

# 13. Future Enhancements

Potential extensions beyond the initial roadmap:

- Mobile application.
- AI-powered code review.
- AI-generated mock interviews.
- Resume builder.
- Placement preparation tracker.
- Company-specific preparation roadmaps.
- Mentor-student matching.
- Voice-based study assistance.
- Collaborative code editor.
- Integrated video conferencing.
- Advanced coding contest judge.

---

# 14. Conclusion

CodeHive aims to combine DSA preparation, collaborative learning, coding consistency and career development in one extensible platform.

The project shall prioritize a stable core application, modular architecture, strong security and contributor-friendly development practices.

New features should be introduced incrementally, with every module independently testable, documented and maintainable.

**End of SRS — Version 1.0**
