import Icon from "../components/Icon.jsx";
import { demoPatient, startDemo } from "../hooks/useDemoSession.js";

export default function DemoLogin() {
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
              src="/assets/medstrings-logo.webp"
              alt="Medstrings"
              width="174"
              height="55"
            />
          </a>
          <h1>Log in</h1>
          <p>
            This is a demo. Continue with a sample patient to see the homepage. No
            password is needed.
          </p>
          <button className="button primary" onClick={startDemo}>
            Continue as {demoPatient} <Icon name="arrow-right" />
          </button>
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
