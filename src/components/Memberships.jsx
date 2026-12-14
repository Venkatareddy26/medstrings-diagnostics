import Icon from "./Icon.jsx";
import { Reveal } from "../hooks/useMotion.jsx";

// Source: Pro Health Membership on https://themedstrings.com/_home,
// checked 14 December 2026. Qualifying bills are not membership fees.
const plans = [
  {
    name: "LIVE",
    audience: "Individual membership",
    icon: "fullbody",
    description: "Care that stays with you.",
    amount: "₹1,299",
    qualifying: "First bill over",
    activation: "Complimentary membership with a qualifying bill.",
    discount: "15% off tests",
    coverage: "For one individual",
    terms: [
      "15% off from your first bill. From the second bill, benefits apply to orders above ₹499.",
      "12-month access, with automatic free renewal after four billings.",
      "An extra 5% after your third bill in the applicable billing cycle. Confirm the cycle with our team.",
      "Link your membership to your email address or phone number.",
    ],
  },
  {
    name: "LIFE",
    audience: "Family membership",
    icon: "heart",
    description: "More care for your circle.",
    amount: "₹2,499",
    qualifying: "First bill of at least",
    activation: "Complimentary membership with a qualifying bill.",
    discount: "15% off for the primary member",
    coverage: "You + up to 5 family members or friends",
    terms: [
      "The primary member receives 15% off; additional members receive 10% off from their first billing on orders of ₹499 or more.",
      "From the second bill, membership benefits apply to orders above ₹499.",
      "12-month access, with automatic free renewal after ten billings.",
      "An extra 5% discount on your third bill every quarter.",
      "Link your membership to your email address or phone number.",
    ],
  },
  {
    name: "GRADE",
    audience: "Student membership",
    icon: "file",
    description: "A little support for student life.",
    amount: "₹799",
    qualifying: "First bill of at least",
    activation: "Complimentary membership with valid student ID.",
    discount: "18% off diagnostic services",
    coverage: "For students with valid identity proof",
    terms: [
      "Activate with a first bill of ₹799 or more and valid student identity proof.",
      "18% off diagnostic services. From the second bill, benefits apply to orders above ₹599.",
      "12-month access, with automatic free renewal after four billings.",
      "An extra 2% discount on your third bill every quarter.",
      "Link your membership to your email address or phone number.",
    ],
  },
  {
    name: "ELITE",
    audience: "Corporate membership",
    icon: "shield",
    description: "A healthier team starts here.",
    amount: "₹1,099",
    qualifying: "Prepaid membership fee",
    activation: "One membership for up to 10 staff members.",
    discount: "20% off eligible bills",
    coverage: "Up to 10 staff under one user ID",
    terms: [
      "Prepaid membership costs ₹1,099 and covers up to 10 registered staff under one user ID.",
      "20% off bills with a minimum order value of ₹499.",
      "12-month access to membership benefits.",
      "Link your organisation to an email address or phone number for billing and bookings.",
    ],
  },
];

function MembershipCard({ plan, centre }) {
  const message = `Hello Medstrings, I would like to enquire about the ${plan.name} Pro Health ${plan.audience.toLowerCase()} at ${centre}. Please confirm current eligibility, benefits, billing conditions and enrolment details.`;
  return (
    <Reveal
      as="article"
      className={`membership-card membership-${plan.name.toLowerCase()}`}
      aria-labelledby={`membership-${plan.name}`}
    >
      <div className="membership-card-heading">
        <span className="membership-symbol">
          <Icon name={plan.icon} />
        </span>
        <span className="membership-duration">12 months</span>
      </div>
      <span className="membership-audience">{plan.audience}</span>
      <h3 id={`membership-${plan.name}`}>{plan.name}</h3>
      <p className="membership-description">{plan.description}</p>
      <div className="membership-activation">
        <span>{plan.qualifying}</span>
        <strong>{plan.amount}</strong>
        <p>{plan.activation}</p>
      </div>
      <ul className="membership-highlights">
        <li>
          <Icon name="check-circle" />
          <span>{plan.discount}</span>
        </li>
        <li>
          <Icon name="check-circle" />
          <span>{plan.coverage}</span>
        </li>
      </ul>
      <details className="membership-terms">
        <summary>
          Eligibility &amp; benefits{" "}
          <span className="sr-only">for {plan.name}</span>
          <Icon name="chevron" />
        </summary>
        <ul>
          {plan.terms.map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ul>
      </details>
      <a
        className="button outline membership-enquire"
        href={`https://wa.me/919491650505?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Enquire about {plan.name} <Icon name="arrow-right" />
      </a>
    </Reveal>
  );
}

export default function Memberships({ centre }) {
  return (
    <section
      className="memberships-section"
      id="memberships"
      aria-labelledby="memberships-title"
    >
      <div className="shell">
        <Reveal className="membership-intro">
          <div>
            <span className="eyebrow">PRO HEALTH MEMBERSHIPS</span>
            <h2 id="memberships-title">
              Care for today.
              <br />
              Benefits for the year.
            </h2>
          </div>
          <div className="membership-intro-copy">
            <p>
              For you, your family, your studies or your team. Find a Medstrings
              membership that fits your everyday care.
            </p>
            <a className="text-link" href="tel:+919491650505">
              <Icon name="headset" /> Talk to us about memberships
            </a>
          </div>
        </Reveal>
        <div className="membership-grid">
          {plans.map((plan) => (
            <MembershipCard key={plan.name} plan={plan} centre={centre} />
          ))}
        </div>
        <Reveal className="membership-collection">
          <span className="membership-symbol">
            <Icon name="home" />
          </span>
          <div>
            <h3>Membership care, closer to home.</h3>
            <p>
              Complimentary home sample collection on diagnostic orders over
              ₹899, within a 3 km radius. For LIVE, LIFE and GRADE, lower-value
              orders carry a ₹25/km fee; extra charges apply beyond 3 km. Ask
              our team about collection availability and any other charges.
            </p>
          </div>
        </Reveal>
        <p className="membership-note">
          LIVE, LIFE and GRADE are complimentary on qualifying bills; their
          amounts above are billing thresholds. ELITE is a prepaid membership.
          Benefits are subject to eligibility and billing conditions, and are
          confirmed by the care team. Catalogue totals show listed prices before
          any membership benefit.
        </p>
        <a
          className="membership-source"
          href="https://themedstrings.com/_home"
          target="_blank"
          rel="noopener noreferrer"
        >
          View memberships on Medstrings <Icon name="arrow-right" />
        </a>
      </div>
    </section>
  );
}
