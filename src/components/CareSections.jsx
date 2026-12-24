import Icon from "./Icon.jsx";
import { Reveal } from "../hooks/useMotion.jsx";
import { conditions, findSpeciality } from "../lib/care.js";

export function Intro({ id, eyebrow, title, children }) {
  return (
    <Reveal className="section-intro">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 id={id}>{title}</h2>
      </div>
      {children}
    </Reveal>
  );
}

export function Conditions({ title, onChoose }) {
  return (
    <section className="concerns shell" aria-labelledby="conditions-title">
      <Intro id="conditions-title" eyebrow="CARE, CHOSEN FOR YOU" title={title}>
        <p>
          Start with what you feel.
          <br />
          We’ll suggest the right doctor.
        </p>
      </Intro>
      <div className="concern-list care-conditions">
        {conditions.map(({ name, icon, speciality }) => (
          <a
            key={name}
            className="concern"
            href={`/clinic-care/?speciality=${speciality}#doctors`}
            onClick={(event) => {
              if (!onChoose) return;
              event.preventDefault();
              onChoose(speciality);
            }}
          >
            <span className="concern-icon">
              <Icon name={icon} />
            </span>
            <span className="concern-name">{name}</span>
            <span className="concern-price">{findSpeciality(speciality).name}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
