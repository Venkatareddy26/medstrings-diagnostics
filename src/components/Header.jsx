import { useEffect, useRef } from "react";
import Icon from "./Icon.jsx";
import { useActiveSection, useReducedMotion } from "../hooks/useMotion.jsx";

export default function Header({
  centre,
  selectionCount,
  scrolled,
  onLocation,
  onSelection,
}) {
  const active = useActiveSection();
  const reduced = useReducedMotion();
  const badge = useRef(null);
  const previousCount = useRef(selectionCount);
  useEffect(() => {
    if (
      previousCount.current !== selectionCount &&
      !reduced &&
      badge.current?.animate
    ) {
      const animation = badge.current.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.35)" },
          { transform: "scale(1)" },
        ],
        { duration: 330, easing: "ease-out" },
      );
      previousCount.current = selectionCount;
      return () => animation.cancel();
    }
    previousCount.current = selectionCount;
  }, [selectionCount, reduced]);
  return (
    <>
      <div className="topbar">
        <div className="shell">
          <span>Connecting health. Bringing care closer.</span>
          <a href="tel:+919491650505">
            <span data-icon="phone">
              <Icon name="phone" />
            </span>{" "}
            Need help? +91 94916 50505
          </a>
        </div>
      </div>
      <header className={`header shell ${scrolled ? "scrolled" : ""}`}>
        <a
          className="brand"
          href="https://themedstrings.com/"
          aria-label="Medstrings home"
        >
          <img
            src="/assets/medstrings-logo.webp"
            alt="Medstrings"
            width="174"
            height="55"
          />
        </a>
        <span className="brand-divider" />
        <a className="lab-brand" href="#">
          M Lab<span>&amp; Diagnostics</span>
        </a>
        <nav aria-label="Main navigation">
          {[
            ["catalogue", "Explore tests"],
            ["memberships", "Memberships"],
            ["home-collection", "Home collection"],
            ["centres", "Our centres"],
          ].map(([id, label]) => (
            <a
              key={id}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "location" : undefined}
              href={`#${id}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="location-button"
            id="location-button"
            onClick={onLocation}
            aria-label={`Choose centre, current: ${centre}`}
          >
            <span data-icon="pin">
              <Icon name="pin" />
            </span>
            <span id="current-location">{centre}</span>
            <span data-icon="chevron">
              <Icon name="chevron" />
            </span>
          </button>
          <button
            className="bag-button"
            id="bag-button"
            onClick={onSelection}
            aria-label={`Open selected tests, ${selectionCount} items`}
          >
            <Icon name="bag" />
            <span id="bag-count" ref={badge}>
              {selectionCount}
            </span>
          </button>
        </div>
      </header>
    </>
  );
}
