import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";
import { Reveal } from "../hooks/useMotion.jsx";

export function Centres() {
  return (
    <Reveal as="section" className="centres-section" id="centres">
      <div className="shell">
        <div className="section-intro">
          <div>
            <span className="eyebrow">A FAMILIAR PLACE FOR CARE</span>
            <h2>Find us near you.</h2>
          </div>
          <p>A local team. A personal connection.</p>
        </div>
        <div className="centres-grid">
          <article className="centre-card">
            <span className="centre-type">LAB & DIAGNOSTICS</span>
            <h3>Bhimavaram</h3>
            <p>
              Ground floor, Krishna Hospital, Undi Road, opposite Hotel Grand
              Leela Krishna, Bhimavaram, Andhra Pradesh 534202.
            </p>
            <div className="centre-contact">
              <a
                href="tel:+919063834577"
                aria-label="Call Bhimavaram: +91 90638 34577"
              >
                <Icon name="phone" /> +91 90638 34577
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Krishna+Hospital+Undi+Road+Bhimavaram"
                target="_blank"
                rel="noopener"
              >
                <span data-icon="pin">
                  <Icon name="pin" />
                </span>{" "}
                Get directions
              </a>
            </div>
          </article>
          <article className="centre-card">
            <span className="centre-type">LAB & DIAGNOSTICS</span>
            <h3>Malkipuram</h3>
            <p>
              4-300, Medstrings Lab and Diagnostics, opposite HDFC Bank,
              Malkipuram, East Godavari, Andhra Pradesh 533253.
            </p>
            <div className="centre-contact">
              <a
                href="tel:+918106223477"
                aria-label="Call Malkipuram: +91 81062 23477"
              >
                <Icon name="phone" /> +91 81062 23477
              </a>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Medstrings+Lab+Diagnostics+Malkipuram"
                target="_blank"
                rel="noopener"
              >
                <span data-icon="pin">
                  <Icon name="pin" />
                </span>{" "}
                Get directions
              </a>
            </div>
          </article>
          <article className="centre-help">
            <span data-icon="headset">
              <Icon name="headset" />
            </span>
            <h3>
              Let’s make
              <br />
              your next step easy.
            </h3>
            <p>
              For test availability, preparation and bookings, give us a call.
            </p>
            <a href="tel:+919491650505">+91 94916 50505</a>
            <span>Support: Monday–Sunday, 8 am–8 pm</span>
          </article>
        </div>
      </div>
    </Reveal>
  );
}

export function FAQ({ testCount, packageCount }) {
  return (
    <Reveal as="section" className="faq shell" aria-labelledby="faq-title">
      <div>
        <span className="eyebrow">A LITTLE MORE CLARITY</span>
        <h2 id="faq-title">
          Good questions.
          <br />
          Clear answers.
        </h2>
        <a className="text-link" href="tel:+919491650505">
          Still have a question? Talk to us
        </a>
      </div>
      <div className="faq-list">
        <details>
          <summary>How do I book a test or wellness package?</summary>
          <p>
            Browse the catalogue, add your chosen tests or packages to your
            selection, and call our care team or continue to WhatsApp. The team
            will confirm your booking, availability and any preparation needed.
          </p>
        </details>
        <details>
          <summary>Can I have my sample collected at home?</summary>
          <p>
            Doorstep sample collection can be arranged through our care team.
            Call to confirm availability at your address, any collection charges
            and a suitable time.
          </p>
        </details>
        <details>
          <summary>Do I need to fast before my test?</summary>
          <p>
            Preparation depends on the test or package. Before your appointment,
            ask our care team to confirm fasting requirements and any other
            instructions for your specific booking.
          </p>
        </details>
        <details>
          <summary>When will I receive my reports?</summary>
          <p>
            Turnaround times vary by test. Our care team will confirm the
            expected reporting time and how you will receive your reports when
            you book.
          </p>
        </details>
        <details>
          <summary>Where can I see the full price list?</summary>
          <p>
            Browse all {packageCount} wellness packages and {testCount}{" "}
            individual tests in the <a href="#catalogue">catalogue above</a>.
            Open a package or test to view its listed price and available details.
          </p>
        </details>
        <details>
          <summary>What are Pro Health memberships?</summary>
          <p>
            Medstrings offers LIVE for individuals, LIFE for families, GRADE for
            students and ELITE for businesses.{" "}
            <a href="#memberships">Compare the membership plans</a> and contact
            our team to confirm eligibility, billing conditions and enrolment.
            Catalogue prices do not automatically include membership discounts.
          </p>
        </details>
      </div>
    </Reveal>
  );
}

export function Closing() {
  return (
    <Reveal as="section" className="closing shell">
      <div>
        <span className="eyebrow">SMALL STEPS. BETTER TOMORROWS.</span>
        <h2>
          Better health begins
          <br />
          with a little <em>you time.</em>
        </h2>
        <p>Find your next health check. We’ll help with the rest.</p>
      </div>
      <a className="button primary" href="#catalogue">
        Explore tests & packages
      </a>
    </Reveal>
  );
}

export function Footer({ initialYear }) {
  const [year, setYear] = useState(initialYear ?? new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <Reveal as="footer" className="footer">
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
          <a href="/home/">Medstrings home</a>
          <a href="/clinic-care/">Clinic care</a>
          <a href="#memberships">Pro Health memberships</a>
          <a href="#centres">Our centres</a>
          <a href="tel:+919491650505">Contact care team</a>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>
          © <span id="year">{year}</span> Vihaan ehealth PVT LTD. Powered by
          MEDSTRINGS.
        </span>
        <span>M Lab & Diagnostics</span>
      </div>
    </Reveal>
  );
}
