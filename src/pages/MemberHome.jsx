import { useState } from "react";
import Icon from "../components/Icon.jsx";
import DoctorCard from "../components/DoctorCard.jsx";
import { Conditions, Intro } from "../components/CareSections.jsx";
import { Centres } from "../components/ContentSections.jsx";
import SiteFrame from "../components/SiteFrame.jsx";
import useCatalogue from "../hooks/useCatalogue.js";
import { Reveal } from "../hooks/useMotion.jsx";
import usePersistentState from "../hooks/usePersistentState.js";
import useDemoSession, { demoPatient } from "../hooks/useDemoSession.js";
import { categoryIcons, money } from "../lib/catalogue.js";
import {
  CONSULTATION_FROM,
  accountLinks,
  chemistUrl,
  demoActivity,
  doctors,
  featuredPackages,
  homeCollectionUrl,
  isCentre,
  labSearchUrl,
  searchCare,
  specialities,
  vaccineUrl,
} from "../lib/care.js";

const specialityUrl = (id) => `/clinic-care/?speciality=${id}#doctors`;
const activity = [
  ["My consultations", "Appointments and past visits"],
  ["My lab tests", "Bookings and test status"],
  ["My health records", "Reports and prescriptions"],
  ["Medicine orders", "Orders and deliveries"],
].map(([label, text]) => ({
  ...accountLinks.find((item) => item.label === label),
  text,
}));

const services = [
  ["stethoscope", "Clinic care", "Consult a doctor on video or in person", "/clinic-care/"],
  ["microscope", "Lab tests", "Book tests and wellness packages", "/"],
  ["home", "Home collection", "We collect your sample at home", homeCollectionUrl],
  ["pill", "M-Chemist", "Get medicines delivered to you", chemistUrl],
  ["syringe", "Shot-Track", "Keep track of vaccinations", vaccineUrl],
];
// One doctor from each speciality.
const topDoctors = specialities.map(({ id }) =>
  doctors.findLast((item) => item.speciality === id),
);

function SearchResults({ data, loading, error, query }) {
  const found = searchCare(data, query);
  const lab = [...found.packages, ...found.tests];
  const empty = !lab.length && !found.specialities.length;
  return (
    <div className="home-results" role="region" aria-label="Search results">
      {found.specialities.length > 0 && (
        <>
          <h2>Doctors</h2>
          <ul>
            {found.specialities.map((item) => (
              <li key={item.id}>
                <a href={specialityUrl(item.id)}>
                  <Icon name={item.icon} />
                  <span>{item.name}</span>
                  <strong>from {money(CONSULTATION_FROM)}</strong>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      {lab.length > 0 && (
        <>
          <h2>Lab tests and packages</h2>
          <ul>
            {lab.map((item) => (
              <li key={item.id}>
                <a href={labSearchUrl(item.name)}>
                  <Icon name="microscope" />
                  <span>{item.name}</span>
                  <strong>{money(item.price)}</strong>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      {empty && (
        <p>
          {loading
            ? "Searching…"
            : error
              ? "Test search is unavailable right now. "
              : `Nothing found for “${query.trim()}”. `}
          {!loading && <a href="tel:+919491650505">Call us for help</a>}
        </p>
      )}
    </div>
  );
}

export default function MemberHome({ year, featured, packageCount, testCount }) {
  const { data, loading, error } = useCatalogue();
  const [centre, setCentre] = usePersistentState(
    "medstrings-centre",
    "Bhimavaram",
    isCentre,
  );
  const signedIn = useDemoSession();
  const [query, setQuery] = useState("");
  const upcoming = demoActivity[0];
  const packages = featured ?? featuredPackages(data);
  return (
    <SiteFrame
      current="home"
      brand={["My Health", "All your care"]}
      centre={centre}
      onCentre={setCentre}
      year={year}
    >
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-image care-art art-home" aria-hidden="true" />
          <div className="hero-copy">
            <span className="eyebrow">
              {signedIn
                ? `WELCOME BACK, ${demoPatient.toUpperCase()}`
                : "WELCOME TO MEDSTRINGS"}
            </span>
            <h1 id="hero-title">
              <span className="headline-line">All your care,</span>
              <span className="headline-line">
                in one <em>place.</em>
              </span>
            </h1>
            <p>
              Consult a doctor, book a lab test or order medicines. How can we
              help today?
            </p>
            <div className="hero-actions">
              <a className="button primary" href="/clinic-care/">
                Consult a doctor
              </a>
              <a className="button hero-secondary" href="/">
                Book a lab test
              </a>
            </div>
            <div className="hero-trust">
              <Icon name="check-circle" /> Upfront prices
              <span className="trust-separator" />
              <Icon name="heart" /> Care around you
            </div>
          </div>
          <a
            className="hero-feature"
            href={signedIn ? "#your-care" : "/clinic-care/"}
          >
            <span className="feature-symbol">
              <Icon name={signedIn ? "calendar" : "video"} />
            </span>
            <span>
              <small>{signedIn ? "NEXT APPOINTMENT (DEMO)" : "TALK TO A DOCTOR"}</small>
              <strong>{signedIn ? upcoming.main : "Video or clinic visit"}</strong>
              <span>
                {signedIn
                  ? "Tomorrow at 10:30 am"
                  : `Consultations from ${money(CONSULTATION_FROM)}`}
              </span>
            </span>
            <span className="feature-plus">
              <Icon name="arrow-right" />
            </span>
          </a>
          <div className="hero-bottom">
            <div>
              <strong>{specialities.length}</strong>
              <span>doctor specialities</span>
            </div>
            <span className="stat-divider" />
            <div>
              <strong>{testCount ?? data.tests.length}</strong>
              <span>diagnostic tests</span>
            </div>
            <span className="stat-divider" />
            <div>
              <strong>{packageCount ?? data.packages.length}</strong>
              <span>wellness packages</span>
            </div>
          </div>
        </div>

        <form
          className="search-panel"
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            if (!query.trim()) return;
            const found = searchCare(data, query);
            const doctorOnly =
              found.specialities.length &&
              !found.packages.length &&
              !found.tests.length;
            window.location.assign(
              doctorOnly
                ? specialityUrl(found.specialities[0].id)
                : labSearchUrl(query.trim()),
            );
          }}
        >
          <span>
            <Icon name="search" />
          </span>
          <label className="sr-only" htmlFor="home-search">
            Search doctors, tests and packages
          </label>
          <input
            id="home-search"
            type="search"
            autoComplete="off"
            placeholder="Doctor, symptom or test…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setQuery("");
            }}
          />
          <button className="button primary">Search</button>
          {query.trim() && (
            <SearchResults
              data={data}
              loading={loading}
              error={error}
              query={query}
            />
          )}
        </form>
        <div className="search-suggestions">
          Often searched:
          {["Heart", "Back pain", "Thyroid", "HbA1c"].map((value) => (
            <button key={value} onClick={() => setQuery(value)}>
              {value}
            </button>
          ))}
        </div>

        <ul className="service-row">
          {services.map(([icon, title, text, href]) => (
            <li key={title}>
              <a href={href}>
                <span className="hero-step-icon">
                  <Icon name={icon} />
                </span>
                <strong>{title}</strong>
                <span>{text}</span>
                <Icon name="arrow-right" className="service-arrow" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="shell care-section"
        id="your-care"
        aria-labelledby="activity-title"
      >
        <Intro
          id="activity-title"
          eyebrow="ALWAYS WITHIN REACH"
          title="Your care, up to date."
        />
        {signedIn && (
          <>
            <p className="sample-notice">
              Demo account: the details below are examples, not real records.
            </p>
            <ul className="demo-activity">
              {demoActivity.map(({ icon, title, main, text, status }) => (
                <li key={title}>
                  <p>
                    <Icon name={icon} /> {title}
                    <span>{status}</span>
                  </p>
                  <strong>{main}</strong>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </>
        )}
        <ul className="activity-list">
          {activity.map(({ icon, label, href, text }) => (
            <li key={label}>
              <a href={href}>
                <Icon name={icon} />
                <span>
                  <strong>{label}</strong>
                  {text}
                </span>
                <Icon name="arrow-right" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Conditions title="What’s bothering you?" />

      <section className="catalogue-section" aria-labelledby="doctors-title">
        <div className="shell">
          <Intro
            id="doctors-title"
            eyebrow="PEOPLE WHO LISTEN"
            title="Meet our doctors."
          >
            <a className="button outline" href="/clinic-care/#doctors">
              View all doctors <Icon name="arrow-right" />
            </a>
          </Intro>
          <p className="sample-notice">
            Demo profiles: these doctors, fees and timings are examples, not real
            people.
          </p>
          <div className="doctor-grid">
            {topDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      <section className="shell care-section" aria-labelledby="packages-title">
        <Intro
          id="packages-title"
          eyebrow="KNOW MORE. LIVE WELL."
          title="Make your health a priority."
        >
          <a className="button outline" href="/#catalogue">
            View all packages <Icon name="arrow-right" />
          </a>
        </Intro>
        <div className="home-packages">
          {packages.map((item) => (
            <article className="package-card" key={item.id}>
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
              <h3 className="card-title">{item.name}</h3>
              <p className="card-category">{item.category}</p>
              <div className="card-bottom">
                <div className="price-group">
                  <span className="price-label">Package price</span>
                  <span className="card-price">{money(item.price)}</span>
                  {item.mrp > item.price && (
                    <span className="card-mrp">
                      MRP <s>{money(item.mrp)}</s>
                    </span>
                  )}
                </div>
                <a
                  className="add-button"
                  href={labSearchUrl(item.name)}
                  aria-label={`View ${item.name}`}
                >
                  View
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Reveal
        as="section"
        className="shell prescription-band"
        aria-labelledby="prescription-title"
      >
        <div>
          <span className="eyebrow">M-CHEMIST</span>
          <h2 id="prescription-title">
            Your medicines,
            <br />
            at your door.
          </h2>
          <a className="button" href={chemistUrl}>
            Upload prescription <Icon name="arrow-right" />
          </a>
        </div>
        <ol>
          {[
            "Upload a photo of your prescription",
            "Add your delivery address",
            "We call you to confirm the order",
            "Your medicines arrive at your door",
          ].map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Reveal>

      <Centres />

      <Reveal as="section" className="closing shell care-closing">
        <div>
          <span className="eyebrow">PRO HEALTH MEMBERSHIPS</span>
          <h2>
            Care for today.
            <br />
            Benefits for the <em>year.</em>
          </h2>
          <p>
            Plans for individuals, families, students and teams, with 15% to 20%
            off eligible bills.
          </p>
        </div>
        <a className="button primary" href="/#memberships">
          Compare memberships
        </a>
      </Reveal>
    </SiteFrame>
  );
}
