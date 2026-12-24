import { useEffect, useState } from "react";
import Icon from "../components/Icon.jsx";
import Dialog from "../components/Dialog.jsx";
import DoctorCard from "../components/DoctorCard.jsx";
import { Conditions, Intro } from "../components/CareSections.jsx";
import { Centres } from "../components/ContentSections.jsx";
import SiteFrame from "../components/SiteFrame.jsx";
import ConsultationForm from "../components/ConsultationForm.jsx";
import { Reveal } from "../hooks/useMotion.jsx";
import usePersistentState from "../hooks/usePersistentState.js";
import { money } from "../lib/catalogue.js";
import {
  CONSULTATION_FROM,
  doctors,
  filterDoctors,
  findSpeciality,
  isCentre,
  modes,
  specialities,
} from "../lib/care.js";

const steps = [
  ["Tell us what you need", "Pick a speciality, or ask us to help you choose.", "message"],
  ["Choose how and when", "Video or clinic visit, on a day that suits you.", "calendar"],
  ["We confirm the details", "Our team replies with the doctor, fee and time.", "check-circle"],
  ["Meet your doctor", "Join the call or come to the clinic.", "stethoscope"],
];

const comparison = [
  {
    mode: "video",
    points: [
      ["Good for", "First advice, follow-ups and going through reports"],
      ["Where", "At home, on your phone or computer"],
      ["Keep ready", "Past reports, current medicines and a quiet place"],
    ],
  },
  {
    mode: "clinic",
    points: [
      ["Good for", "Anything that needs a physical examination or treatment"],
      ["Where", "At the centre confirmed by our team"],
      ["Keep ready", "Past reports, current medicines and a photo ID"],
    ],
  },
];

const questions = [
  ["How much does a consultation cost?", `Fees start at ${money(CONSULTATION_FROM)} and depend on the doctor. We confirm the exact fee before you book.`],
  ["I don’t know which doctor I need.", "Choose “Not sure yet” in the form, or call us. We’ll point you to the right speciality."],
  ["Is my appointment confirmed when I send the request?", "Not yet. Your appointment is confirmed only when our care team replies with a doctor and time."],
  ["Can I see a doctor about an emergency?", "No. Please call 108 or go to your nearest hospital straight away."],
];

export default function ClinicCare({ year }) {
  const [centre, setCentre] = usePersistentState(
    "medstrings-centre",
    "Bhimavaram",
    isCentre,
  );
  const [request, setRequest] = useState({
    mode: "video",
    speciality: "",
    doctor: null,
  });
  const [filter, setFilter] = useState("");
  const [modeFilter, setModeFilter] = useState("");
  const [sort, setSort] = useState("");
  const [booking, setBooking] = useState(null);

  // Links from the homepage can preselect a speciality and consultation type.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const speciality = findSpeciality(params.get("speciality"))?.id ?? "";
    const mode = Object.hasOwn(modes, params.get("mode") ?? "")
      ? params.get("mode")
      : "video";
    setRequest({ mode, speciality, doctor: null });
    setFilter(speciality);
  }, []);

  const shown = filterDoctors(doctors, {
    speciality: filter,
    mode: modeFilter,
    sort,
  });
  function showDoctors(speciality) {
    setFilter(speciality);
    setModeFilter("");
    document.getElementById("doctors")?.scrollIntoView();
  }
  const open = (speciality, doctor = null) =>
    setBooking({
      mode: doctor && !doctor.modes.includes(request.mode)
        ? doctor.modes[0]
        : request.mode,
      speciality,
      doctor,
    });

  return (
    <SiteFrame
      current="clinic-care"
      brand={["Clinic Care", "Doctors & consultations"]}
      centre={centre}
      onCentre={setCentre}
      year={year}
    >
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-image care-art art-clinic" aria-hidden="true" />
          <div className="hero-copy">
            <span className="eyebrow">CONSULTATIONS MADE SIMPLE.</span>
            <h1 id="hero-title">
              <span className="headline-line">Talk to a doctor,</span>
              <span className="headline-line">
                at home or in <em>clinic.</em>
              </span>
            </h1>
            <p>
              Tell us what’s bothering you. We’ll match you with the right doctor
              and confirm a time that works for you.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#book">
                Book a consultation
              </a>
              <a className="button hero-secondary" href="#doctors">
                Meet our doctors
              </a>
            </div>
            <div className="hero-trust">
              <Icon name="video" /> Video or in person
              <span className="trust-separator" />
              <Icon name="check-circle" /> Fee confirmed before you book
            </div>
          </div>
          <div className="hero-label">
            <span className="hero-label-icon">
              <Icon name="stethoscope" />
            </span>
            <div>
              Consultations from
              <br />
              <strong className="hero-fee">{money(CONSULTATION_FROM)}</strong>
            </div>
          </div>
          <div className="hero-bottom">
            <div>
              <strong>{specialities.length}</strong>
              <span>specialities to choose from</span>
            </div>
            <span className="stat-divider" />
            <div>
              <strong>7</strong>
              <span>days a week, 8 am to 8 pm</span>
            </div>
          </div>
        </div>

        <div className="booking-bar" id="book">
          <h2>Request a consultation</h2>
          <ConsultationForm
            request={request}
            onChange={setRequest}
            centre={centre}
            onCentre={setCentre}
          />
        </div>
      </section>

      <Conditions title="What’s on your mind?" onChoose={showDoctors} />

      <section
        className="catalogue-section"
        id="doctors"
        aria-labelledby="doctors-title"
      >
        <div className="shell">
          <Intro
            id="doctors-title"
            eyebrow="PEOPLE WHO LISTEN"
            title="Find the right doctor."
          />
          <div className="catalogue-toolbar">
            <div className="tabs" role="group" aria-label="Speciality">
              {[{ id: "", name: "All" }, ...specialities].map((item) => (
                <button
                  key={item.id}
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className="doctor-filters">
              <div className="select-wrap">
                <select
                  aria-label="Consultation type"
                  value={modeFilter}
                  onChange={(event) => setModeFilter(event.target.value)}
                >
                  <option value="">Video or clinic</option>
                  <option value="video">Video only</option>
                  <option value="clinic">Clinic only</option>
                </select>
                <span data-icon="chevron">
                  <Icon name="chevron" />
                </span>
              </div>
              <div className="select-wrap">
                <select
                  aria-label="Sort doctors"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                >
                  <option value="">Recommended</option>
                  <option value="fee">Fee: low to high</option>
                  <option value="experience">Most experienced</option>
                </select>
                <span data-icon="chevron">
                  <Icon name="chevron" />
                </span>
              </div>
            </div>
          </div>
          {doctors.some((item) => item.sample) && (
            <p className="sample-notice">
              Demo profiles: these doctors, fees and timings are examples, not
              real people.
            </p>
          )}
          <p className="sr-only" role="status">
            {shown.length} doctors shown
          </p>
          <div className="doctor-grid">
            {shown.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onBook={(item) => open(item.speciality, item)}
              />
            ))}
            {!shown.length && (
              <div className="empty-results">
                <h3>No doctors match these filters.</h3>
                <p>Try another option, or send us a request and we’ll help.</p>
                <a className="button primary" href="#book">
                  Request a consultation
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="shell care-section" aria-labelledby="steps-title">
        <Intro
          id="steps-title"
          eyebrow="FOUR EASY STEPS"
          title="From question to care."
        />
        <ol className="care-steps">
          {steps.map(([title, text, icon]) => (
            <li key={title}>
              <span className="hero-step-icon">
                <Icon name={icon} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="shell care-section care-compare-section"
        aria-labelledby="compare-title"
      >
        <Intro
          id="compare-title"
          eyebrow="CHOOSE WHAT SUITS YOU"
          title="Video or clinic visit?"
        />
        <div className="compare-grid">
          {comparison.map(({ mode, points }) => (
            <article key={mode}>
              <span className="card-symbol">
                <Icon name={modes[mode].icon} />
              </span>
              <h3>{modes[mode].name}</h3>
              <dl>
                {points.map(([label, text]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
              <a
                className="button outline"
                href="#book"
                onClick={() => setRequest({ ...request, mode })}
              >
                {mode === "video" ? "Book a video call" : "Book a clinic visit"}
                <Icon name="arrow-right" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <Centres />

      <Reveal
        as="section"
        className="faq shell"
        aria-labelledby="clinic-faq-title"
      >
        <div>
          <span className="eyebrow">A LITTLE MORE CLARITY</span>
          <h2 id="clinic-faq-title">
            Good questions.
            <br />
            Clear answers.
          </h2>
          <a className="text-link" href="tel:+919491650505">
            Still have a question? Talk to us
          </a>
        </div>
        <div className="faq-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="closing shell">
        <div>
          <span className="eyebrow">SMALL STEPS. BETTER TOMORROWS.</span>
          <h2>
            Feeling unsure?
            <br />
            Start with a <em>conversation.</em>
          </h2>
          <p>Our care team will help you find the right doctor.</p>
        </div>
        <a className="button primary" href="#book">
          Book a consultation
        </a>
      </Reveal>

      <Dialog
        id="consult-dialog"
        open={!!booking}
        title="Request a consultation"
        heading
        onClose={() => setBooking(null)}
      >
        {booking && (
          <div className="consult-dialog-body">
            <ConsultationForm
              request={booking}
              onChange={setBooking}
              centre={centre}
              onCentre={setCentre}
            />
          </div>
        )}
      </Dialog>
    </SiteFrame>
  );
}
