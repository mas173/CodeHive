import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./ThemeProvider.jsx";
import { Navbar } from "../components/layout/Navbar.jsx";
import { Footer } from "../components/layout/Footer.jsx";
import { LandingPage } from "../features/landing/pages/LandingPage.jsx";
import { AuthPage } from "../features/auth/pages/AuthPage.jsx";
import { FeaturePreviewPage } from "../components/common/FeaturePreviewPage.jsx";

const FEATURE_ROUTES = [
  {
    path: "/dashboard",
    title: "Personal Dashboard",
    srsRef: "FR-02 • Phase 2",
    featureDir: "client/src/features/dashboard/",
    summary:
      "Personalized overview of total problems solved, active coding streaks, XP badges, followed roadmaps, and upcoming mock interviews.",
    highlights: [
      "Daily activity heatmap & timezone-aware streak tracking",
      "Topic-wise completion charts and personalized recommendations",
      "Recent coding activity feed and upcoming study sessions",
    ],
  },
  {
    path: "/roadmaps",
    title: "Learning Roadmaps",
    srsRef: "FR-05 • Phase 2",
    featureDir: "client/src/features/roadmaps/",
    summary:
      "Structured DSA learning sequences with prerequisite dependency graphs from Arrays and Binary Search to Dynamic Programming and Graphs.",
    highlights: [
      "Visual topic dependency graph & completion percentages",
      "Bookmark official and community roadmaps",
      "Connected to problem logs and sheets",
    ],
  },
  {
    path: "/problems",
    title: "DSA Problem Tracker",
    srsRef: "FR-03 • Phase 2",
    featureDir: "client/src/features/dsa-tracker/",
    summary:
      "Log, filter, and review problems solved across LeetCode, GeeksforGeeks, Codeforces, HackerRank, and CodeChef.",
    highlights: [
      "Track difficulty, topic, subtopic, completion status, and date solved",
      "Store time/space complexity notes and solution links",
      "Filter by platform, topic, difficulty, and status",
    ],
  },
  {
    path: "/sheets",
    title: "Coding Sheets",
    srsRef: "FR-04 • Phase 2",
    featureDir: "client/src/features/coding-sheets/",
    summary:
      "Browse and follow curated problem sheets like Striver A2Z, Blind 75, Love Babbar DSA, or duplicate them into custom workspace sheets.",
    highlights: [
      "Categorized problem metadata and external platform links",
      "Per-sheet completion progress and bookmarks",
      "Official admin sheets plus personal custom sheets",
    ],
  },
  {
    path: "/study-groups",
    title: "Study Groups",
    srsRef: "FR-07 • Phase 3",
    featureDir: "client/src/features/study-groups/",
    summary:
      "Create or join public and private peer coding groups with shared goals, collective progress tracking, and resource sharing.",
    highlights: [
      "Public discovery and private group join requests",
      "Group-level coding targets and progress boards",
      "Moderated discussions and curated study links",
    ],
  },
  {
    path: "/notes",
    title: "Notes & Resource Library",
    srsRef: "FR-08 • Phase 3",
    featureDir: "client/src/features/notes/",
    summary:
      "Centralized library for DSA cheatsheets, revision notes, uploaded documents, and community-curated learning links.",
    highlights: [
      "Tag, category, search, and bookmark support",
      "External document storage via Cloudinary",
      "Community reporting and moderator review",
    ],
  },
  {
    path: "/challenges",
    title: "Coding Challenges & Contests",
    srsRef: "FR-10 • Phase 4",
    featureDir: "client/src/features/challenges/",
    summary:
      "Join timed coding contests, compete on challenge leaderboards, and review your contest participation history.",
    highlights: [
      "Scheduled start/end windows with problem collections",
      "Transparent scoring rules and contest rankings",
      "Participation history and XP rewards",
    ],
  },
  {
    path: "/leaderboard",
    title: "Leaderboards",
    srsRef: "FR-09 • Phase 4",
    featureDir: "client/src/features/leaderboard/",
    summary:
      "Compare coding consistency, verified problem-solving activity, and XP across global, college, department, weekly, and friends rankings.",
    highlights: [
      "Global, college-wise, department-wise, weekly, monthly, and friends boards",
      "Anti-duplicate scoring safeguards",
      "Direct rank comparison with peers",
    ],
  },
  {
    path: "/interviews",
    title: "Peer-to-Peer Mock Interviews",
    srsRef: "FR-11 • Phase 4",
    featureDir: "client/src/features/mock-interviews/",
    summary:
      "Publish interview availability slots, book peer mock sessions, choose focus topics, and exchange structured feedback.",
    highlights: [
      "Slot creation, booking requests, accept/reject, and rescheduling",
      "Topic tags and post-interview feedback history",
      "Reminder notifications before scheduled sessions",
    ],
  },
  {
    path: "/study-rooms",
    title: "Real-Time Study Rooms",
    srsRef: "FR-12 • Phase 5",
    featureDir: "client/src/features/study-rooms/",
    summary:
      "Collaborate live with synchronized Pomodoro timers, participant presence, and room chat powered by Socket.IO.",
    highlights: [
      "Server-authoritative synchronized Pomodoro state",
      "Real-time room text chat and participant list",
      "Resilient disconnect/reconnect handling",
    ],
  },
  {
    path: "/analytics",
    title: "Analytics & Progress Reports",
    srsRef: "FR-13 • Phase 5",
    featureDir: "client/src/features/analytics/",
    summary:
      "Deep-dive analytics across solved velocity, difficulty distribution, topic mastery, streak history, and downloadable summaries.",
    highlights: [
      "Problems solved over time and difficulty breakdown",
      "Topic performance & weak-area highlights",
      "Exportable progress summaries",
    ],
  },
  {
    path: "/ai-assistant",
    title: "AI Study Assistant",
    srsRef: "FR-15 • Phase 6 (Future)",
    featureDir: "client/src/features/ai-assistant/",
    summary:
      "Progressive hints, DSA concept explanations, weak-topic detection, and personalized revision plans clearly labeled as AI-assisted.",
    highlights: [
      "Socratic progressive hints before showing full solutions",
      "Targeted problem recommendations based on gap analysis",
      "Revision schedule and mock interview prompt generation",
    ],
  },
];

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<AuthPage mode="login" />} />
            <Route path="/signup" element={<AuthPage mode="signup" />} />
            {FEATURE_ROUTES.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<FeaturePreviewPage {...route} />}
              />
            ))}
            <Route path="*" element={<LandingPage />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
