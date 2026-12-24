import Icon from "./Icon.jsx";
import { money } from "../lib/catalogue.js";
import { findSpeciality, modes } from "../lib/care.js";

// Books in place when onBook is given; otherwise links to the clinic care page.
export default function DoctorCard({ doctor, onBook }) {
  const speciality = findSpeciality(doctor.speciality);
  const label = `Book ${doctor.name}, ${speciality.name}`;
  return (
    <article className="doctor-card">
      <p className="doctor-strip">
        {doctor.years} years experience
        {doctor.sample && <span>Demo</span>}
      </p>
      <div className="doctor-body">
        <img src={doctor.photo} alt="" width="104" height="114" loading="lazy" />
        <div>
          <h3>{doctor.name}</h3>
          <p className="doctor-speciality">{speciality.name}</p>
          <p>{doctor.qualification}</p>
          <p>{doctor.languages}</p>
        </div>
      </div>
      <ul className="doctor-facts">
        <li>
          <Icon name="calendar" /> {doctor.timings}
        </li>
        <li>
          <Icon name={modes[doctor.modes[0]].icon} />{" "}
          {doctor.modes.length > 1
            ? "Video consultation or clinic visit"
            : modes[doctor.modes[0]].name}
        </li>
      </ul>
      <div className="doctor-foot">
        <p>
          <span>Fee</span>
          <strong>{money(doctor.fee)}</strong>
        </p>
        {onBook ? (
          <button
            className="button primary"
            aria-label={label}
            onClick={() => onBook(doctor)}
          >
            Book
          </button>
        ) : (
          <a
            className="button primary"
            aria-label={label}
            href={`/clinic-care/?speciality=${doctor.speciality}#doctors`}
          >
            Book
          </a>
        )}
      </div>
    </article>
  );
}
