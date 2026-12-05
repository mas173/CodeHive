import { CheckCircle2, Flame, Map, Users } from "lucide-react";
import { Modal } from "../../../components/ui/Modal.jsx";
import { Button } from "../../../components/ui/Button.jsx";

export function DemoModal({ isOpen, onClose }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="CodeHive Platform Walkthrough">
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          See how CodeHive brings your DSA practice, study groups, and interview prep
          into one open-source MERN workspace:
        </p>

        <div style={{ display: "grid", gap: "10px" }}>
          <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
            <CheckCircle2 size={18} color="var(--brand-primary)" style={{ marginTop: 2 }} />
            <div>
              <strong>DSA Tracker & Coding Sheets</strong>
              <div style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
                Log problems from LeetCode, Codeforces, and GeeksforGeeks with complexity notes.
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
            <Map size={18} color="var(--brand-primary)" style={{ marginTop: 2 }} />
            <div>
              <strong>Topic-Wise Roadmaps</strong>
              <div style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
                Follow prerequisite-driven sequences from Arrays to Dynamic Programming.
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
            <Flame size={18} color="#F97316" style={{ marginTop: 2 }} />
            <div>
              <strong>Streaks, XP & Leaderboards</strong>
              <div style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
                Stay consistent with timezone-aware streaks, heatmaps, and college rankings.
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
            <Users size={18} color="var(--brand-primary)" style={{ marginTop: 2 }} />
            <div>
              <strong>Real-Time Study Rooms & Mock Interviews</strong>
              <div style={{ fontSize: "0.86rem", color: "var(--text-muted)" }}>
                Sync Pomodoro timers with peers over Socket.IO and exchange interview feedback.
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "6px" }}>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button to="/signup" variant="primary" size="sm" onClick={onClose}>
            Create Free Account
          </Button>
        </div>
      </div>
    </Modal>
  );
}
