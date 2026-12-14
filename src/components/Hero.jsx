import Icon from "./Icon.jsx";
import SearchInput from "./SearchInput.jsx";
import { Count } from "../hooks/useMotion.jsx";

export default function Hero({
  query,
  onSearch,
  onShortcut,
  packageCount,
  testCount,
}) {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="eyebrow-line" /> M LAB &amp; DIAGNOSTICS
          </span>
          <h1 id="hero-title">
            <span className="headline-line">A little clarity.</span>
            <span className="headline-line">
              A healthier <em>you.</em>
            </span>
          </h1>
          <p>
            Your next step to better health starts here.
            <br /> Thoughtful wellness packages. Clear, upfront prices.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#catalogue">
              Explore packages
            </a>
            <a className="button hero-secondary" href="#home-collection">
              <Icon name="home" /> Care at home
            </a>
          </div>
          <div className="hero-trust">
            <Icon name="check-circle" /> Upfront prices
            <span className="trust-separator" />
            <Icon name="heart" /> Care around you
          </div>
        </div>
        <div className="hero-label">
          <span className="hero-label-icon">
            <Icon name="microscope" />
          </span>
          <div>
            Precision in every detail.
            <br />
            <strong>Care in every step.</strong>
          </div>
        </div>
        <a className="hero-feature" href="#catalogue">
          <span className="feature-symbol">
            <Icon name="shield" />
          </span>
          <span>
            <small>YOUR WELLNESS, YOUR WAY</small>
            <strong>A health check that fits you.</strong>
            <span>Explore our wellness packages</span>
          </span>
          <span className="feature-plus">
            <Icon name="plus" />
          </span>
        </a>
        <div className="hero-bottom">
          <div>
            <Count value={packageCount} />
            <span>wellness packages</span>
          </div>
          <span className="stat-divider" />
          <div>
            <Count value={testCount} />
            <span>diagnostic tests</span>
          </div>
          <span className="hero-bottom-note">
            One place to start
            <br />
            taking care of you.
          </span>
        </div>
      </div>
      <form
        className="search-panel"
        id="search-form"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          onSearch(query, true);
        }}
      >
        <span>
          <Icon name="search" />
        </span>
        <SearchInput
          id="search"
          label="Search tests and packages"
          value={query}
          onChange={onSearch}
          placeholder="Search a test, package or health concern…"
        />
        <button className="button primary" type="submit">
          Search tests
        </button>
      </form>
      <div className="search-suggestions">
        Often searched:
        {[
          ["Thyroid", "Thyroid"],
          ["HbA1c", "HbA1c"],
          ["Full body", "Full body checkup"],
          ["Vitamin", "Vitamins"],
        ].map(([value, label]) => (
          <button key={value} onClick={() => onShortcut(value)}>
            {label}
          </button>
        ))}
      </div>
      <a className="membership-jump" href="#memberships">
        <Icon name="shield" /> Explore Pro Health memberships{" "}
        <Icon name="arrow-right" />
      </a>
    </section>
  );
}
