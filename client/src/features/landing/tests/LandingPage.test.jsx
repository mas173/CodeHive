import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "../../../app/App.jsx";

describe("CodeHive Initial Landing UI", () => {
  beforeEach(() => {
    window.history.pushState({}, "", "/");
    window.localStorage.clear();
  });

  it("renders navbar, hero copy, image components, feature cards, and trusted platforms", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: /CodeHive/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Learn Together\. Code Consistently\./i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Grow Together\./i)).toBeInTheDocument();
    expect(screen.getByText(/Get Started Free/i)).toBeInTheDocument();
    expect(screen.getByText(/Watch Demo/i)).toBeInTheDocument();
    expect(screen.getByText(/Day Streak/i)).toBeInTheDocument();
    expect(screen.getByText(/Active Learners/i)).toBeInTheDocument();

    // Generated image components
    expect(
      screen.getByAltText(/Students collaborating around a laptop/i)
    ).toBeInTheDocument();
    expect(screen.getAllByAltText(/CodeHive bee mascot/i).length).toBeGreaterThan(0);

    // 6 core feature cards
    expect(screen.getByText("Track Your Progress")).toBeInTheDocument();
    expect(screen.getByText("Follow Roadmaps")).toBeInTheDocument();
    expect(screen.getByText("Join Study Groups")).toBeInTheDocument();
    expect(screen.getByText("Take Challenges")).toBeInTheDocument();
    expect(screen.getByText("Prepare for Interviews")).toBeInTheDocument();
    expect(screen.getByText("Get AI Assistance")).toBeInTheDocument();

    // Trusted platforms & bottom preview
    expect(screen.getByText("LeetCode")).toBeInTheDocument();
    expect(screen.getByText("GeeksforGeeks")).toBeInTheDocument();
    expect(screen.getByText("CODEFORCES")).toBeInTheDocument();
    expect(screen.getByText("HackerRank")).toBeInTheDocument();
    expect(screen.getByText("GitHub")).toBeInTheDocument();
    expect(screen.getByText(/Coding Companion/i)).toBeInTheDocument();
  });

  it("toggles between light and dark themes", async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggleBtn = screen.getByRole("button", { name: /Switch to dark theme/i });
    await user.click(toggleBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");

    const lightBtn = screen.getByRole("button", { name: /Switch to light theme/i });
    await user.click(lightBtn);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });

  it("opens and closes the Watch Demo modal and switches interactive preview tabs", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /Watch Demo/i }));
    expect(
      screen.getByRole("dialog", { name: /CodeHive Platform Walkthrough/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Close modal/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    const previewRegion = screen.getByRole("region", {
      name: /Interactive dashboard preview/i,
    });
    const roadmapsBtn = previewRegion.querySelector("button:nth-of-type(3)");
    await user.click(roadmapsBtn);
    expect(screen.getByText("Milestones Done")).toBeInTheDocument();
  });

  it("opens the More menu and navigates to feature routes", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /More/i }));
    expect(screen.getByRole("menuitem", { name: "Coding Sheets" })).toBeInTheDocument();

    await user.click(screen.getByRole("menuitem", { name: "Coding Sheets" }));
    expect(
      screen.getByRole("heading", { name: "Coding Sheets" })
    ).toBeInTheDocument();
  });
});
