import { useMemo, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import SearchInput from "./SearchInput.jsx";
import { Reveal, useReducedMotion } from "../hooks/useMotion.jsx";
import {
  categories,
  categoryIcons,
  enquiryUrl,
  filterCatalogue,
  money,
  packageLevels,
} from "../lib/catalogue.js";

function Select({ id, label, value, onChange, children }) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <div className="select-wrap">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {children}
        </select>
        <span data-icon="chevron">
          <Icon name="chevron" />
        </span>
      </div>
    </>
  );
}

function Filters({ state, dispatch, categoryOptions }) {
  const [expanded, setExpanded] = useState(false);
  const isPackage = state.tab === "packages";
  return (
    <aside className={`filters ${expanded ? "levels-expanded" : ""}`}>
      <div className="filter-heading">
        <strong>Refine your search</strong>
        <button id="reset-filters" onClick={() => dispatch({ type: "reset" })}>
          Reset
        </button>
      </div>
      <Select
        id="category"
        label="Health category"
        value={state.category}
        onChange={(value) =>
          dispatch({ type: "field", field: "category", value })
        }
      >
        <option value="">All categories</option>
        {categoryOptions.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </Select>
      <button
        className="mobile-level-toggle"
        id="mobile-level-toggle"
        hidden={!isPackage}
        aria-controls="level-filter"
        aria-expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
      >
        Package levels <Icon name="chevron" />
      </button>
      <fieldset id="level-filter" hidden={!isPackage}>
        <legend>Package level</legend>
        {packageLevels.map((level) => (
          <label key={level}>
            <input
              type="checkbox"
              name="level"
              value={level}
              checked={state.levels.includes(level)}
              onChange={() => dispatch({ type: "level", level })}
            />{" "}
            {level}
          </label>
        ))}
      </fieldset>
      <Select
        id="budget"
        label="Your budget"
        value={state.budget}
        onChange={(value) =>
          dispatch({ type: "field", field: "budget", value: Number(value) })
        }
      >
        <option value={0}>All prices</option>
        <option value={1000}>Under ₹1,000</option>
        <option value={2000}>Under ₹2,000</option>
        <option value={4000}>Under ₹4,000</option>
      </Select>
      <div className="help-card">
        <span>
          <Icon name="headset" />
        </span>
        <h3>A little help choosing?</h3>
        <p>Our care team can help you find the right place to start.</p>
        <a href="tel:+919491650505">Talk to us</a>
      </div>
    </aside>
  );
}

function PackageCard({
  item,
  isPackage,
  selected,
  centre,
  onToggle,
  onDetails,
  delay,
}) {
  const reduced = useReducedMotion();
  const [entering, setEntering] = useState(true);
  return (
    <article
      className={`package-card card-delay-${delay} ${entering && !reduced ? "card-enter" : ""}`}
      data-level={item.level}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setEntering(false);
      }}
    >
      <div className="card-top">
        <span className="card-symbol">
          <Icon name={categoryIcons[item.category] || "microscope"} />
        </span>
        <span className="level-pill">
          {item.details?.parameters
            ? `${item.details.parameters} parameters`
            : item.level}
        </span>
      </div>
      <h3>
        <button className="card-title" onClick={() => onDetails(item.id)}>
          {item.name}
        </button>
      </h3>
      <p className="card-category">{item.category}</p>
      {isPackage && item.details?.fastingRequired && (
        <p className="card-preparation">
          {["Yes", "No"].includes(item.details.fastingRequired)
            ? `Fasting required: ${item.details.fastingRequired}`
            : "Confirm fasting with the care team"}
        </p>
      )}
      <div className="card-bottom">
        <div className="price-group">
          <span className="price-label">
            {isPackage ? "Package price" : "MRP"}
          </span>
          <span className="card-price">{money(item.price)}</span>
          {item.mrp > item.price && (
            <span className="card-mrp">
              MRP <s>{money(item.mrp)}</s>
            </span>
          )}
        </div>
        <button
          className={`add-button ${selected ? "added" : ""}`}
          data-add={item.id}
          aria-label={`${selected ? "Remove" : "Add"} ${item.name}`}
          aria-pressed={selected}
          onClick={() => onToggle(item.id)}
        >
          <Icon name={selected ? "check" : "plus"} />
          <span className="add-label">{selected ? "Added" : "Add"}</span>
        </button>
      </div>
      <div className="card-whatsapp-actions">
        <a
          href={enquiryUrl([item], centre)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about booking ${item.name} on WhatsApp`}
        >
          Enquire <Icon name="arrow-right" />
        </a>
      </div>
    </article>
  );
}

export default function Catalogue({
  data,
  loading,
  error,
  state,
  dispatch,
  selected,
  centre,
  onToggle,
  onDetails,
  onSearch,
}) {
  const isPackage = state.tab === "packages";
  const items = useMemo(() => filterCatalogue(data, state), [data, state]);
  const categoryOptions = isPackage
    ? categories.map(([name]) => name)
    : [...new Set(data.tests.map((item) => item.category))];
  const tabRefs = { packages: useRef(null), tests: useRef(null) };
  const kind = isPackage ? "wellness package" : "individual test";
  const resultKey = JSON.stringify([
    state.tab,
    state.query,
    state.category,
    state.budget,
    state.levels,
    state.sort,
  ]);
  return (
    <section
      className="catalogue-section"
      id="catalogue"
      aria-labelledby="catalogue-title"
    >
      <div className="shell">
        <Reveal className="section-intro">
          <div>
            <span className="eyebrow">KNOW MORE. LIVE WELL.</span>
            <h2 id="catalogue-title">Make your health a priority.</h2>
          </div>
          <div className="catalogue-downloads">
            <a
              className="text-link"
              href={
                isPackage
                  ? "/assets/wellness-packages-mrp.pdf"
                  : "/assets/test-pricelist.pdf"
              }
              target="_blank"
              rel="noopener"
            >
              <Icon name="download" /> Download{" "}
              {isPackage ? "latest package list" : "original test price list"}
            </a>
            {isPackage && (
              <a
                className="text-link"
                href="/assets/wellness-packages.pdf"
                target="_blank"
                rel="noopener"
              >
                <Icon name="download" /> Original package list
              </a>
            )}
          </div>
        </Reveal>
        <div className="catalogue-toolbar">
          <div
            className="tabs"
            role="tablist"
            aria-label="Catalogue type"
            onKeyDown={(event) => {
              if (
                !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
              )
                return;
              event.preventDefault();
              const tab =
                event.key === "Home"
                  ? "packages"
                  : event.key === "End"
                    ? "tests"
                    : isPackage
                      ? "tests"
                      : "packages";
              dispatch({ type: "tab", tab });
              tabRefs[tab].current.focus();
            }}
          >
            {["packages", "tests"].map((tab) => (
              <button
                key={tab}
                ref={tabRefs[tab]}
                id={`${tab}-tab`}
                role="tab"
                aria-selected={state.tab === tab}
                aria-controls="results-panel"
                tabIndex={state.tab === tab ? 0 : -1}
                onClick={() => dispatch({ type: "tab", tab })}
              >
                {tab === "packages" ? "Wellness packages" : "Individual tests"}
                <span>{data[tab].length}</span>
              </button>
            ))}
          </div>
          <div className="catalogue-search">
            <span>
              <Icon name="search" />
            </span>
            <SearchInput
              id="catalogue-search"
              label="Search the catalogue"
              value={state.query}
              onChange={onSearch}
              onSubmit={(value) => onSearch(value, true)}
              placeholder="Find a package or test…"
            />
          </div>
          <div className="sort-field">
            <Select
              id="sort"
              label="Sort by"
              value={state.sort}
              onChange={(value) =>
                dispatch({ type: "field", field: "sort", value })
              }
            >
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="name">Name: A–Z</option>
            </Select>
          </div>
        </div>
        <div className="catalogue-layout">
          <Filters
            state={state}
            dispatch={dispatch}
            categoryOptions={categoryOptions}
          />
          <div
            id="results-panel"
            role="tabpanel"
            aria-labelledby={`${state.tab}-tab`}
          >
            <div className="results-top">
              <p id="result-count" role="status" aria-live="polite">
                {loading
                  ? "Loading packages…"
                  : error
                    ? "The catalogue could not be loaded."
                    : `${items.length} ${kind}${items.length === 1 ? "" : "s"}${items.length === data[state.tab].length ? " to explore" : " found"}`}
              </p>
              <span id="search-term">
                {state.query.trim() && `Search: “${state.query.trim()}”`}
              </span>
            </div>
            <div
              className="cards-grid"
              id="cards-grid"
              aria-busy={loading}
              key={resultKey}
            >
              {loading ? (
                <div className="catalogue-loading">
                  Finding your next health check…
                </div>
              ) : error ? (
                <div className="empty-results">
                  <h3>Our care team is here to help.</h3>
                  <p>Please call for package details and test prices.</p>
                  <a className="button primary" href="tel:+919491650505">
                    Call 94916 50505
                  </a>
                </div>
              ) : items.length ? (
                items
                  .slice(0, state.limit)
                  .map((item, index) => (
                    <PackageCard
                      key={item.id}
                      item={item}
                      isPackage={isPackage}
                      selected={selected.includes(item.id)}
                      centre={centre}
                      onToggle={onToggle}
                      onDetails={onDetails}
                      delay={
                        Math.min(index < 6 ? index : (index - 6) % 9, 5) * 45
                      }
                    />
                  ))
              ) : (
                <div className="empty-results">
                  <h3>Let’s try another search.</h3>
                  <p>
                    No matches for these filters. Try a test name or reset your
                    filters.
                  </p>
                  <button
                    className="button outline"
                    onClick={() => dispatch({ type: "reset" })}
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
            <div className="show-more-wrap">
              <button
                className="button outline"
                id="show-more"
                hidden={loading || !!error || items.length <= state.limit}
                onClick={() => dispatch({ type: "more" })}
              >
                Show more {isPackage ? "packages" : "tests"} (
                {items.length - state.limit} more)
              </button>
            </div>
            <p className="rate-note">
              Listed prices are in INR. Confirm test inclusions, preparation and
              availability with our care team.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
