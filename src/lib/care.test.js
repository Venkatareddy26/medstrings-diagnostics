import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  CONSULTATION_FROM,
  conditions,
  consultationUrl,
  doctors,
  featuredPackages,
  filterDoctors,
  findSpeciality,
  labSearchUrl,
  matchSpecialities,
  searchCare,
} from "./care.js";
import { isDemoLogin } from "../hooks/useDemoSession.js";

const data = JSON.parse(
  readFileSync(new URL("../../public/catalogue.json", import.meta.url), "utf8"),
);
const message = (request) =>
  new URL(consultationUrl(request)).searchParams.get("text");

test("clinic requests include the centre, date and time", () => {
  const url = new URL(consultationUrl({ mode: "clinic", centre: "Malkipuram" }));
  assert.equal(url.origin + url.pathname, "https://wa.me/919491650505");
  const text = message({
    mode: "clinic",
    speciality: "dentist",
    centre: "Malkipuram",
    date: "2027-01-05",
    time: "Morning",
  });
  assert.match(text, /Type: Clinic visit\nSpeciality: Dentist/);
  assert.match(text, /Preferred centre: Malkipuram/);
  assert.match(text, /Preferred date: 5 January 2027\nPreferred time: Morning/);
});

test("video requests omit the centre and unset choices", () => {
  const text = message({ mode: "video", speciality: "", centre: "Bhimavaram" });
  assert.match(text, /Not sure, please guide me/);
  assert.doesNotMatch(text, /centre|Preferred|undefined|null|false|\n{3}/);
});

test("sample doctors never reach an enquiry, real doctors do", () => {
  const request = { mode: "video", speciality: "dentist" };
  for (const doctor of doctors.filter((item) => item.sample))
    assert.doesNotMatch(message({ ...request, doctor }), /Doctor:/);
  assert.match(message({ ...request, doctor: { name: "Dr A" } }), /Doctor: Dr A/);
});

test("one search covers symptoms, specialities, tests and packages", () => {
  assert.deepEqual(matchSpecialities("knee pain").map(({ id }) => id), [
    "physiotherapist",
  ]);
  assert.equal(searchCare(data, "hba1c").tests[0].id, "ML068");
  assert.ok(searchCare(data, "full body").packages.length > 0);
  const empty = searchCare(data, "  ");
  assert.equal(Object.values(empty).flat().length, 0);
  assert.equal(labSearchUrl("PT / INR"), "/?q=PT%20%2F%20INR");
});

test("every demo doctor is labelled, bookable and priced from the listed fee", () => {
  assert.equal(new Set(doctors.map(({ id }) => id)).size, doctors.length);
  for (const doctor of doctors) {
    assert.ok(findSpeciality(doctor.speciality));
    assert.ok(doctor.modes.length > 0);
    assert.ok(doctor.fee >= CONSULTATION_FROM);
    assert.equal(doctor.sample, true);
  }
});

test("doctor filters combine and never reorder the source list", () => {
  const order = doctors.map(({ id }) => id);
  const result = filterDoctors(doctors, { mode: "video", sort: "fee" });
  assert.ok(result.every(({ modes }) => modes.includes("video")));
  assert.deepEqual(
    result.map(({ fee }) => fee),
    result.map(({ fee }) => fee).sort((a, b) => a - b),
  );
  assert.equal(
    filterDoctors(doctors, { speciality: "cardiologist", sort: "experience" })[0].years,
    16,
  );
  assert.deepEqual(doctors.map(({ id }) => id), order);
  assert.ok(conditions.every((item) => findSpeciality(item.speciality)));
});

test("the demo login accepts only the published sample details", () => {
  assert.equal(isDemoLogin(" Demo ", "demo123"), true);
  assert.equal(isDemoLogin("demo", "Demo123"), false);
  assert.equal(isDemoLogin("", ""), false);
});

test("all featured packages exist in the catalogue", () => {
  assert.equal(featuredPackages(data).length, 4);
});
