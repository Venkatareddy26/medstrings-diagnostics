import Icon from "./Icon.jsx";
import { Reveal } from "../hooks/useMotion.jsx";
import { categories, money } from "../lib/catalogue.js";

export default function HealthConcerns({ packages, selected, onChoose }) {
  return (
    <section className="concerns shell" aria-labelledby="concerns-title">
      <Reveal className="section-intro">
        <div>
          <span className="eyebrow">CARE, CHOSEN FOR YOU</span>
          <h2 id="concerns-title">What’s on your mind?</h2>
        </div>
        <p>
          Start with a health concern.
          <br />
          Find a package that fits.
        </p>
      </Reveal>
      <div className="concern-list" id="concern-list">
        {categories.map(([name, symbol]) => {
          const prices = packages
            .filter((item) => item.category === name)
            .map((item) => item.price);
          return (
            <button
              key={name}
              className={`concern ${selected === name ? "selected" : ""}`}
              aria-pressed={selected === name}
              onClick={() => onChoose(name)}
            >
              <span className="concern-icon">
                <Icon name={symbol} />
              </span>
              <span className="concern-name">
                {name === "Specialised care" ? "More health checks" : name}
              </span>
              {prices.length > 0 && (
                <span className="concern-price">
                  From {money(Math.min(...prices))}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
