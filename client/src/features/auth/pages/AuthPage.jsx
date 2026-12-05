import { useState } from "react";
import { Link } from "react-router-dom";
import { CodeHiveLogo } from "../../../components/common/CodeHiveLogo.jsx";
import { Button } from "../../../components/ui/Button.jsx";
import "./AuthPage.css";

export function AuthPage({ mode = "login" }) {
  const isSignup = mode === "signup";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="ch-auth">
      <div className="ch-auth__card">
        <div className="ch-auth__header">
          <CodeHiveLogo />
          <h1 className="ch-auth__title">
            {isSignup ? "Create your CodeHive account" : "Welcome back to CodeHive"}
          </h1>
          <p className="ch-auth__subtitle">
            {isSignup
              ? "Start tracking DSA problems, streaks, and peer study sessions."
              : "Log in to continue your coding streak and roadmaps."}
          </p>
        </div>

        {submitted && (
          <div className="ch-auth__notice" role="status">
            Initial frontend preview: connect `/api/v1/auth/{isSignup ? "register" : "login"}` on
            the Express backend to enable live authentication.
          </div>
        )}

        <form className="ch-auth__form" onSubmit={handleSubmit}>
          {isSignup && (
            <label className="ch-auth__field">
              <span>Full Name</span>
              <input
                type="text"
                required
                placeholder="Alex Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          )}

          <label className="ch-auth__field">
            <span>Email Address</span>
            <input
              type="email"
              required
              placeholder="you@college.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="ch-auth__field">
            <span>Password</span>
            <input
              type="password"
              required
              minLength={8}
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <Button type="submit" variant="primary" size="md">
            {isSignup ? "Create Free Account" : "Log In"}
          </Button>
        </form>

        <p className="ch-auth__switch">
          {isSignup ? (
            <>
              Already have an account? <Link to="/login">Log In</Link>
            </>
          ) : (
            <>
              New to CodeHive? <Link to="/signup">Sign Up Free</Link>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
