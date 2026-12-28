import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import Dialog from "./Dialog.jsx";
import { useScrollState } from "../hooks/useMotion.jsx";
import useDemoSession, { demoPatient, endDemo } from "../hooks/useDemoSession.js";
import { accountLinks, centres, chemistUrl, vaccineUrl } from "../lib/care.js";

const services = [
  ["clinic-care", "Clinic care", "/clinic-care/"],
  ["lab", "M-Lab & Diagnostics", "/"],
  ["chemist", "M-Chemist", chemistUrl],
  ["vaccines", "Shot-Track", vaccineUrl],
];

function AccountMenu() {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const button = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onPointer = (event) => {
      if (!wrap.current.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <div
      className="care-account"
      ref={wrap}
      onBlur={(event) => {
        if (event.relatedTarget && !wrap.current.contains(event.relatedTarget))
          setOpen(false);
      }}
    >
      <button
        ref={button}
        className="care-pill"
        aria-label={`Account menu, ${demoPatient}`}
        aria-expanded={open}
        aria-controls="account-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <Icon name="user" /> <span>{demoPatient}</span> <Icon name="chevron" />
      </button>
      <ul id="account-menu" className="care-menu" hidden={!open}>
        {accountLinks.map(({ icon, label, href }) => (
          <li key={label}>
            <a href={href}>
              <Icon name={icon} /> {label}
            </a>
          </li>
        ))}
        <li>
          <button className="care-logout" onClick={endDemo}>
            <Icon name="logout" /> Log out
          </button>
        </li>
      </ul>
    </div>
  );
}

export default function SiteFrame({
  current,
  brand,
  centre,
  onCentre,
  year,
  children,
}) {
  const signedIn = useDemoSession();
  const { scrolled } = useScrollState();
  const [choosing, setChoosing] = useState(false);
  const links = services.map(([id, label, href]) => (
    <a
      key={id}
      className={current === id ? "active" : ""}
      aria-current={current === id ? "page" : undefined}
      href={href}
    >
      {label}
    </a>
  ));
  return (
    <div className="care-page">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <div className="topbar">
        <div className="shell">
          <span>Connecting health. Bringing care closer.</span>
          <a href="tel:+919491650505">
            <Icon name="phone" /> Need help? +91 94916 50505
          </a>
        </div>
      </div>
      <header className={`header shell ${scrolled ? "scrolled" : ""}`}>
        <a className="brand" href="/home/" aria-label="Medstrings home">
          <img
            src="/assets/medstrings-lab-logo.png"
            alt="Medstrings Lab & Diagnostics"
            width="480"
            height="480"
          />
        </a>
        <span className="brand-divider" />
        <a className="lab-brand" href="#main">
          {brand[0]}
          <span>{brand[1]}</span>
        </a>
        <nav aria-label="Services">{links}</nav>
        <div className="header-actions">
          <button
            className="location-button"
            aria-label={`Choose centre, current: ${centre}`}
            onClick={() => setChoosing(true)}
          >
            <span>
              <Icon name="pin" />
            </span>
            <span>{centre}</span>
            <span data-icon="chevron">
              <Icon name="chevron" />
            </span>
          </button>
          {signedIn ? (
            <AccountMenu />
          ) : (
            <a className="care-pill care-login" href="/login/">
              <Icon name="user" /> Log in
            </a>
          )}
        </div>
      </header>
      <nav className="care-services shell" aria-label="Services">
        {links}
      </nav>
      <main id="main">{children}</main>
      <footer className="footer">
        <p className="shell care-emergency">
          <Icon name="phone" /> In an emergency, call 108 or go to your nearest
          hospital. Do not wait for an online reply.
        </p>
        <div className="shell footer-main">
          <a href="/home/" aria-label="Medstrings home">
            <img
              src="/assets/medstrings-lab-logo.png"
              alt="Medstrings Lab & Diagnostics"
              width="480"
              height="480"
              loading="lazy"
            />
          </a>
          <p>
            Connecting health experts.
            <br />
            Bringing care closer to you.
          </p>
          <div>
            <a href="/clinic-care/">Clinic care</a>
            <a href="/">Lab tests</a>
            <a href="/#memberships">Pro Health memberships</a>
            <a href="tel:+919491650505">Contact care team</a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© {year} Vihaan ehealth PVT LTD. Powered by MEDSTRINGS.</span>
          <span>{brand[0]}</span>
        </div>
      </footer>
      <Dialog
        id="location-dialog"
        open={choosing}
        title="Choose your centre"
        className="location-dialog"
        heading
        onClose={() => setChoosing(false)}
      >
        <p>We’ll use this for clinic visits and lab enquiries.</p>
        {centres.map((name) => (
          <button
            key={name}
            onClick={() => {
              onCentre(name);
              setChoosing(false);
            }}
          >
            <Icon name="pin" />
            <span>
              <strong>{name}</strong>
              <small>{name === centre ? "Selected" : "Andhra Pradesh"}</small>
            </span>
          </button>
        ))}
      </Dialog>
    </div>
  );
}
