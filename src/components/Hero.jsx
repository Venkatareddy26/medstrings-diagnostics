import Icon from "./Icon.jsx";
import SearchInput from "./SearchInput.jsx";
import { Count, Reveal } from "../hooks/useMotion.jsx";

export default function Hero({
  query,
  onSearch,
  onShortcut,
  packageCount,
  testCount,
}) {
  return (
    <section
      className="hero shell"
      id="home-collection"
      aria-labelledby="hero-title"
    >
      <div className="hero-inner">
        <div className="hero-image" aria-hidden="true" />
        <div className="hero-copy">
          <span className="eyebrow">
            TESTING MADE SMARTER. COMFORT MADE PERSONAL.
          </span>
          <h1 id="hero-title">
            <span className="headline-line">Diagnostic care,</span>
            <span className="headline-line">
              right at your <em>doorstep.</em>
            </span>
          </h1>
          <p>
            Enjoy safe, hassle-free blood sample collection at home, at a time
            that works best for you.
          </p>
          <div className="hero-actions">
            <a
              className="button primary"
              href="https://ehr.themedstrings.com/med-string-home-samples"
            >
              Enquire about home collection
            </a>
            <a className="button hero-secondary" href="#catalogue">
              Explore packages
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
      <Reveal
        as="ol"
        className="hero-collection-steps"
        aria-label="How home sample collection works"
      >
        {[
          [
            "calendar",
            "Choose Your Preferred Time",
            "Schedule your home sample collection at a time convenient for you.",
          ],
          [
            "home",
            "Comfort at Your Doorstep",
            "Our trained professionals visit your home for safe and hygienic sample collection.",
          ],
          [
            "file",
            "Reports at Your Fingertips",
            "Receive your test reports online, with easy access and guidance from our team.",
          ],
        ].map(([icon, title, description]) => (
          <li key={title}>
            <span className="hero-step-icon">
              <Icon name={icon} />
            </span>
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </Reveal>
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
