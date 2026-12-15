import Dialog from "./Dialog.jsx";
import Icon from "./Icon.jsx";
import {
  catalogueCode,
  enquiryUrl,
  money,
  selectionTotal,
} from "../lib/catalogue.js";

function Details({ item, selected, centre, onToggle }) {
  if (!item) return null;
  const isPackage = item.id.startsWith("MW");
  return (
    <div id="details-content">
      <span className="drawer-eyebrow">
        {isPackage ? "Wellness package" : "Diagnostic test"}
        {catalogueCode(item) && ` · ${catalogueCode(item)}`}
      </span>
      <h2 className="detail-name">{item.details?.testName || item.name}</h2>
      <div className="detail-meta">
        <span className="detail-category">{item.category}</span>
        {item.level && <span>{item.level}</span>}
      </div>
      <div className="detail-price">{money(item.price)}</div>
      {item.mrp > item.price && (
        <p className="detail-mrp">
          MRP <s>{money(item.mrp)}</s>
        </p>
      )}
      {item.details && (
        <dl className="test-facts">
          {item.details.parameters && (
            <div>
              <dt>Parameters</dt>
              <dd>{item.details.parameters}</dd>
            </div>
          )}
          {item.details.sampleRequired && (
            <div>
              <dt>Sample required</dt>
              <dd>{item.details.sampleRequired}</dd>
            </div>
          )}
          <div>
            <dt>Fasting required</dt>
            <dd>{item.details.fastingRequired}</dd>
          </div>
          <div>
            <dt>Home sample collection</dt>
            <dd>{item.details.homeSample}</dd>
          </div>
        </dl>
      )}
      {item.details?.includedTests && (
        <section className="package-inclusions" aria-label="Included tests">
          <h3>Included tests</h3>
          <ul>
            {item.details.includedTests.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </section>
      )}
      {!item.details?.includedTests && (
        <div className="detail-info">
          <strong>
            {item.details?.summary ||
              (isPackage
                ? "A health check chosen around you."
                : "Know before your appointment.")}
          </strong>
          <p>
            {item.details?.info ||
              (isPackage
                ? "This package is part of the Medstrings MW wellness series. Our care team can walk you through the tests included and help you decide whether it meets your needs."
                : "Our care team can confirm sample requirements, preparation and availability for this test.")}
          </p>
        </div>
      )}
      <p className="drawer-note">
        Please confirm {isPackage && "test inclusions, "}fasting requirements,
        collection options and report turnaround time with our care team before
        booking.
      </p>
      <button
        className="button primary"
        data-add={item.id}
        onClick={() => onToggle(item.id)}
      >
        {selected ? "Remove from selection" : "Add to selection"}
      </button>
      <a
        className="button whatsapp-button"
        href={enquiryUrl([item], centre)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Enquire
      </a>
      <p className="drawer-note">
        Listed Medstrings {isPackage ? "wellness package" : "test"} price. Your
        booking is confirmed directly by the care team.
      </p>
    </div>
  );
}

function Selection({ items, centre, onToggle, onClose }) {
  if (!items.length)
    return (
      <div id="bag-content">
        <div className="bag-empty">
          <Icon name="bag" />
          <h3>A healthy start awaits.</h3>
          <p>Add a test or wellness package to start your enquiry.</p>
          <button className="button primary" onClick={onClose}>
            Explore the catalogue
          </button>
        </div>
      </div>
    );
  return (
    <div id="bag-content">
      <div className="bag-items">
        {items.map((item) => (
          <article className="bag-item" key={item.id}>
            <div>
              <h3>{item.name}</h3>
              <small>
                {catalogueCode(item) && `${catalogueCode(item)} · `}
                {item.details?.parameters
                  ? `${item.details.parameters} parameters`
                  : item.level}
              </small>
            </div>
            <div>
              <strong>{money(item.price)}</strong>
              <button
                className="remove-button"
                data-add={item.id}
                aria-label={`Remove ${item.name} from selection`}
                onClick={() => onToggle(item.id)}
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="bag-total">
        <span>Estimated total</span>
        <span>{money(selectionTotal(items))}</span>
      </div>
      <p className="bag-location">Preferred centre: {centre}</p>
      <p className="drawer-note">
        Ready for your next step? Contact the Medstrings care team to confirm
        availability, any collection charges and your appointment.
      </p>
      <a
        className="button primary"
        id="whatsapp-enquiry"
        href={enquiryUrl(items, centre)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Enquire
      </a>
      <p className="drawer-note">
        This starts an enquiry. No payment is taken here, and an appointment is
        confirmed only by the care team.
      </p>
    </div>
  );
}

export default function BookingDialogs({
  modal,
  item,
  selected,
  items,
  centre,
  onClose,
  onToggle,
  onLocation,
}) {
  const isPackage = !item || item.id.startsWith("MW");
  return (
    <>
      <Dialog
        id="details-dialog"
        open={modal?.type === "details"}
        title={isPackage ? "Package details" : "Test details"}
        label="Test and package details"
        closeLabel={isPackage ? "Close package details" : "Close test details"}
        onClose={onClose}
      >
        <Details
          item={item}
          selected={item ? selected.includes(item.id) : false}
          centre={centre}
          onToggle={onToggle}
        />
      </Dialog>
      <Dialog
        id="bag-dialog"
        open={modal?.type === "selection"}
        title="Your selection"
        label="Your selected tests and packages"
        closeLabel="Close selection"
        onClose={onClose}
      >
        {(close) => (
          <Selection
            items={items}
            centre={centre}
            onToggle={onToggle}
            onClose={close}
          />
        )}
      </Dialog>
      <Dialog
        id="location-dialog"
        open={modal?.type === "location"}
        title="Choose your centre"
        className="location-dialog"
        heading
        closeLabel="Close centre selection"
        onClose={onClose}
      >
        <p>We’ll include your preferred centre in your enquiry.</p>
        {[
          ["Bhimavaram", "Krishna Hospital, Undi Road"],
          ["Malkipuram", "Opposite HDFC Bank"],
        ].map(([name, address]) => (
          <button key={name} onClick={() => onLocation(name)}>
            <Icon name="pin" />
            <span>
              <strong>{name}</strong>
              <small>{address}</small>
            </span>
            <span>
              <Icon name="chevron" />
            </span>
          </button>
        ))}
      </Dialog>
    </>
  );
}
