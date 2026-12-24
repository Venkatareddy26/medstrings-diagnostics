import { useId, useState } from "react";
import Icon from "./Icon.jsx";
import {
  centres,
  consultationUrl,
  modes,
  specialities,
  timesOfDay,
} from "../lib/care.js";

export function ModePicker({ value, onChange }) {
  const name = useId();
  return (
    <fieldset className="mode-picker">
      <legend>How would you like to consult?</legend>
      <div>
        {Object.entries(modes).map(([id, mode]) => (
          <label key={id}>
            <input
              type="radio"
              name={name}
              value={id}
              checked={value === id}
              onChange={() => onChange(id)}
            />
            <Icon name={mode.icon} /> {mode.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Field({ label, children }) {
  return (
    <label className="care-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export default function ConsultationForm({ request, onChange, centre, onCentre }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [today, setToday] = useState(undefined);
  const { mode, speciality, doctor } = request;
  return (
    <form
      className="consult-form"
      onSubmit={(event) => {
        event.preventDefault();
        window.open(
          consultationUrl({ mode, speciality, doctor, centre, date, time }),
          "_blank",
          "noopener,noreferrer",
        );
      }}
    >
      {doctor && (
        <p className="consult-doctor">
          <strong>{doctor.name}</strong>
          {doctor.sample && " (demo profile, not included in your request)"}
        </p>
      )}
      <ModePicker
        value={mode}
        onChange={(value) => onChange({ ...request, mode: value })}
      />
      <Field label="Speciality">
        <select
          value={speciality}
          onChange={(event) =>
            onChange({ ...request, speciality: event.target.value, doctor: null })
          }
        >
          <option value="">Not sure yet</option>
          {specialities.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </Field>
      {mode === "clinic" && (
        <Field label="Centre">
          <select
            value={centre}
            onChange={(event) => onCentre(event.target.value)}
          >
            {centres.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </Field>
      )}
      <div className="care-field-row">
        <Field label="Preferred date">
          <input
            type="date"
            required
            min={today}
            value={date}
            onFocus={() => setToday(new Date().toLocaleDateString("en-CA"))}
            onChange={(event) => setDate(event.target.value)}
          />
        </Field>
        <Field label="Time of day">
          <select value={time} onChange={(event) => setTime(event.target.value)}>
            <option value="">Any time</option>
            {timesOfDay.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </Field>
      </div>
      <button className="button primary" type="submit">
        Request on WhatsApp <Icon name="arrow-right" />
      </button>
      <p className="consult-note">
        Opens WhatsApp with your request ready to send. Our care team confirms the
        doctor, fee and time.
      </p>
    </form>
  );
}
