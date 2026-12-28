import { useState } from "react";
import Icon from "../components/Icon.jsx";
import { demoLogin, isDemoLogin, startDemo } from "../hooks/useDemoSession.js";

export default function DemoLogin() {
  const [username, setUsername] = useState(demoLogin.username);
  const [password, setPassword] = useState(demoLogin.password);
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState(false);
  return (
    <div className="care-page login-page">
      <div className="topbar">
        <div className="shell">
          <span>Connecting health. Bringing care closer.</span>
          <a href="tel:+919491650505">
            <Icon name="phone" /> Need help? +91 94916 50505
          </a>
        </div>
      </div>
      <main className="shell login-card">
        <section className="login-brand">
          <span className="eyebrow">CONNECTING HEALTH EXPERTS</span>
          <h2>
            Good to have
            <br />
            you <em>here.</em>
          </h2>
          <img src="/assets/care/hero-home.svg" alt="" width="860" height="610" />
        </section>
        <section className="login-panel">
          <a href="/home/" aria-label="Medstrings home">
            <img
              src="/assets/medstrings-lab-logo.png"
              alt="Medstrings Lab & Diagnostics"
              width="480"
              height="480"
            />
          </a>
          <h1>Log in</h1>
          <p className="sample-notice">
            This is a demo. Use <strong>{demoLogin.username}</strong> and{" "}
            <strong>{demoLogin.password}</strong>. Please don’t enter a real
            password.
          </p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (isDemoLogin(username, password)) startDemo();
              else setError(true);
            }}
          >
            <label className="care-field">
              <span>Username</span>
              <input
                required
                autoComplete="off"
                autoCapitalize="none"
                spellCheck="false"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  setError(false);
                }}
              />
            </label>
            <div className="care-field login-password">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                required
                type={visible ? "text" : "password"}
                autoComplete="off"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError(false);
                }}
              />
              <button
                type="button"
                aria-label={visible ? "Hide password" : "Show password"}
                onClick={() => setVisible((value) => !value)}
              >
                {visible ? "Hide" : "Show"}
              </button>
            </div>
            {error && (
              <p className="login-error" role="alert">
                Those details don’t match. Use {demoLogin.username} and{" "}
                {demoLogin.password}.
              </p>
            )}
            <button className="button primary" type="submit">
              Log in <Icon name="arrow-right" />
            </button>
          </form>
          <a className="button outline" href="/home/">
            Browse without logging in
          </a>
          <p className="login-other">
            Have a Medstrings account?{" "}
            <a href="https://themedstrings.com/login">Log in on the current site</a>
          </p>
        </section>
      </main>
    </div>
  );
}
