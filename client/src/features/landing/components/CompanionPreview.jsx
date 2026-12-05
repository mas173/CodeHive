import { useState } from "react";
import { ArrowRight, Code2, Flame, Home, Map, Trophy, Users } from "lucide-react";
import { Button } from "../../../components/ui/Button.jsx";
import "./CompanionPreview.css";

const SIDEBAR_TABS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: Home,
    metricLabel: "Problems Solved",
    metricValue: "248",
    delta: "+18 this week",
    bars: [28, 38, 46, 54, 65, 78, 92],
  },
  {
    id: "tracker",
    label: "DSA Tracker",
    icon: Code2,
    metricLabel: "Topic Mastery",
    metricValue: "84%",
    delta: "Graphs & DP focus",
    bars: [42, 48, 52, 61, 70, 79, 88],
  },
  {
    id: "roadmaps",
    label: "Roadmaps",
    icon: Map,
    metricLabel: "Milestones Done",
    metricValue: "14 / 18",
    delta: "Blind 75 & Striver A2Z",
    bars: [22, 34, 49, 58, 69, 82, 95],
  },
  {
    id: "groups",
    label: "Study Groups",
    icon: Users,
    metricLabel: "Active Study Rooms",
    metricValue: "12",
    delta: "Pomodoro sync live",
    bars: [30, 44, 40, 58, 72, 76, 86],
  },
  {
    id: "challenges",
    label: "Challenges",
    icon: Trophy,
    metricLabel: "Weekly Rank",
    metricValue: "#14",
    delta: "1,840 XP earned",
    bars: [25, 36, 52, 60, 68, 84, 96],
  },
];

export function CompanionPreview() {
  const [activeTabId, setActiveTabId] = useState("dashboard");
  const activeTab =
    SIDEBAR_TABS.find((tab) => tab.id === activeTabId) || SIDEBAR_TABS[0];

  return (
    <section className="ch-companion" aria-label="CodeHive workspace preview">
      <div className="container">
        <div className="ch-companion__grid">
          {/* Dark macOS App Window Preview */}
          <div className="ch-window" role="region" aria-label="Interactive dashboard preview">
            <div className="ch-window__titlebar">
              <div className="ch-window__dots" aria-hidden="true">
                <span className="ch-window__dot ch-window__dot--red" />
                <span className="ch-window__dot ch-window__dot--yellow" />
                <span className="ch-window__dot ch-window__dot--green" />
              </div>
              <span className="ch-window__url">codehive.app/{activeTab.id}</span>
            </div>

            <div className="ch-window__body">
              <aside className="ch-window__sidebar" aria-label="Preview sections">
                {SIDEBAR_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = tab.id === activeTab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTabId(tab.id)}
                      className={`ch-window__nav-item ${isActive ? "is-active" : ""}`}
                    >
                      <Icon size={15} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </aside>

              <div className="ch-window__content">
                <div className="ch-window__stats">
                  <div className="ch-window__stat-card">
                    <span className="ch-window__stat-label">{activeTab.metricLabel}</span>
                    <strong className="ch-window__stat-value">{activeTab.metricValue}</strong>
                    <span className="ch-window__stat-delta">{activeTab.delta}</span>
                  </div>
                  <div className="ch-window__stat-card ch-window__stat-card--streak">
                    <span className="ch-window__stat-label">Consistency</span>
                    <strong className="ch-window__stat-value">
                      <Flame size={16} color="#F97316" /> 42d
                    </strong>
                    <span className="ch-window__stat-delta">Personal best streak</span>
                  </div>
                </div>

                {/* Glowing Green Upward Bar + Line Chart */}
                <div className="ch-window__chart-box">
                  <div className="ch-window__bars" aria-hidden="true">
                    {activeTab.bars.map((height, index) => (
                      <div key={index} className="ch-window__bar-col">
                        <div
                          className="ch-window__bar"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    ))}
                  </div>
                  <svg
                    viewBox="0 0 280 90"
                    className="ch-window__trend-svg"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 72 L56 60 L100 54 L144 43 L188 33 L232 22 L268 10"
                      fill="none"
                      stroke="#4ADE80"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M258 10 H268 V20"
                      fill="none"
                      stroke="#4ADE80"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Right Copy Block */}
          <div className="ch-companion__copy">
            <svg
              width="34"
              height="26"
              viewBox="0 0 34 26"
              fill="none"
              className="ch-companion__rays"
              aria-hidden="true"
            >
              <path
                d="M10 20L3 11M18 16L17 3M26 20L32 12"
                stroke="#4ADE80"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <h2 className="ch-companion__title">
              Your All-in-One{" "}
              <span className="ch-companion__title-accent">Coding Companion</span>
            </h2>
            <p className="ch-companion__desc">
              From tracking problems to joining competitions — manage DSA sheets, follow
              visual topic roadmaps, maintain daily streaks, and practice mock interviews
              in one unified workspace.
            </p>
            <div className="ch-companion__actions">
              <Button to="/dashboard" variant="primary" size="md">
                Explore Workspace <ArrowRight size={16} />
              </Button>
              <Button to="/sheets" variant="outline" size="md">
                Browse Coding Sheets
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
