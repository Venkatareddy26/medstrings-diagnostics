import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  enquiryUrl,
  catalogueCode,
  filterCatalogue,
  filtersReducer,
  initialFilters,
  matchingTab,
  selectionTotal,
  catalogueForCentre,
} from "./catalogue.js";

const data = JSON.parse(
  readFileSync(new URL("../../public/catalogue.json", import.meta.url), "utf8"),
);
const filters = (overrides) => ({ ...initialFilters, ...overrides });

test("renal profile prices follow the selected branch in filters and enquiries", () => {
  const original = structuredClone(data);
  for (const [centre, price] of [["Bhimavaram", 800], ["Malkipuram", 550]]) {
    const priced = catalogueForCentre(data, centre);
    const item = priced.tests.find((test) => test.id === "ML050");
    assert.equal(item.price, price);
    assert.equal(selectionTotal([item]), price);
    assert.ok(filterCatalogue(priced, filters({ tab: "tests", query: "renal", budget: 700 })).some((test) => test.id === "ML050") === (price < 700));
    const message = new URL(enquiryUrl([item], centre)).searchParams.get("text");
    assert.ok(message.includes(`${centre}:`));
    assert.ok(message.includes(`₹${price}`));
  }
  assert.deepEqual(data, original);
});

test("search displays the selected branch price for HbA1c and Serum Creatinine", () => {
  for (const [centre, hba1c, creatinine] of [
    ["Bhimavaram", 600, 250],
    ["Malkipuram", 500, 150],
  ]) {
    const priced = catalogueForCentre(data, centre);
    for (const [query, id, price] of [
      ["hba1c", "ML068", hba1c],
      ["serum creatinine", "ML053", creatinine],
    ]) {
      const tab = matchingTab(priced, query, "packages");
      assert.equal(tab, "tests");
      const result = filterCatalogue(priced, filters({ tab, query }));
      assert.deepEqual(result.map(({ id, price }) => ({ id, price })), [
        { id, price },
      ]);
    }
  }
});

test("category, budget and sorting combine without changing source data", () => {
  const original = structuredClone(data);
  const result = filterCatalogue(
    data,
    filters({
      category: "Diabetic care",
      budget: 2000,
      sort: "price-low",
    }),
  );
  assert.deepEqual(
    result.map((item) => item.id),
    ["MW-D01", "MW-D02"],
  );
  assert.deepEqual(data, original);
});

test("switching catalogue tabs preserves search and clears the old category", () => {
  const state = filters({
    query: "Thyroid",
    category: "Specialised care",
    limit: 24,
  });
  const next = filtersReducer(state, { type: "tab", tab: "tests" });
  assert.equal(next.query, "Thyroid");
  assert.equal(next.category, "");
  assert.equal(next.limit, 6);
  assert.equal(filterCatalogue(data, next)[0].id, "ML081");
  assert.equal(state.category, "Specialised care");
});

test("package levels do not hide matching individual tests", () => {
  const result = filterCatalogue(
    data,
    filters({ tab: "tests", query: "HbA1c", levels: ["Premium"] }),
  );
  assert.equal(result.length, 1);
  assert.equal(result[0].id, "ML068");
});

test("shortcut search clears incompatible filters and reset retains the current tab", () => {
  const state = filters({
    category: "Diabetic care",
    levels: ["Premium"],
    budget: 1000,
  });
  const shortcut = filtersReducer(state, {
    type: "shortcut",
    tab: "tests",
    query: "Vitamin",
  });
  assert.ok(filterCatalogue(data, shortcut).length > 0);
  assert.equal(shortcut.budget, 0);
  assert.deepEqual(shortcut.levels, []);
  const reset = filtersReducer(shortcut, { type: "reset" });
  assert.equal(reset.tab, "tests");
  assert.equal(filterCatalogue(data, reset).length, data.tests.length);
});

test("selection totals and WhatsApp enquiry use updated package prices and chosen centre", () => {
  const items = ["MW-G01", "MW-D02"].map((id) =>
    data.packages.find((item) => item.id === id),
  );
  assert.equal(selectionTotal(items), 2498);
  const url = new URL(enquiryUrl(items, "Malkipuram"));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/919491650505");
  const message = url.searchParams.get("text");
  assert.match(message, /Malkipuram/);
  assert.match(message, /Medstrings Essential Wellness Care — ₹999/);
  assert.match(message, /Diabetes Smart — ₹1,499/);
  assert.match(message, /Estimated total: ₹2,498/);
  assert.doesNotMatch(message, /MW-G01|MW-D02/);
});

test("new package details retain fasting uncertainty and do not invent lab codes or levels", () => {
  const hypertension = data.packages.find((item) => item.id === "MW-HYPERTENSION");
  assert.match(hypertension.details.fastingRequired, /Not specified/);
  assert.equal(hypertension.level, undefined);
  assert.equal(catalogueCode(hypertension), null);
  const advanced = data.packages.find((item) => item.id === "MW-HEALTH-ADVANCED");
  assert.match(advanced.details.fastingRequired, /Confirm with the care team/);
  assert.ok(advanced.details.includedTests.includes("Fasting Glucose"));
  const vital = data.packages.find((item) => item.id === "MW-VITAL");
  assert.equal(vital.details.parameters, 5);
  assert.deepEqual(vital.details.includedTests, ["VDRL", "TPHA", "HBsAg", "Retrovirus", "HCV"]);
  assert.equal(vital.price, 999);
  assert.equal(vital.mrp, 1200);
  const message = new URL(enquiryUrl([hypertension, vital], "Bhimavaram")).searchParams.get("text");
  assert.match(message, /Estimated total: ₹2,998/);
  assert.doesNotMatch(message, /MW-HYPERTENSION|MW-VITAL|undefined|null/);
});

test("show more extends the visible limit and an unknown search has no matches", () => {
  assert.equal(filtersReducer(initialFilters, { type: "more" }).limit, 15);
  assert.deepEqual(
    filterCatalogue(data, filters({ query: "no-such-test-123" })),
    [],
  );
});

test("booking enquiry uses the confirmed WhatsApp number and selected centre", () => {
  const original = structuredClone(data.tests);
  for (const [centre, hba1c, creatinine, rft, total] of [
    ["Bhimavaram", 600, 250, 800, "1,650"],
    ["Malkipuram", 500, 150, 550, "1,200"],
  ]) {
    const { tests } = catalogueForCentre(data, centre);
    const items = ["ML068", "ML053", "ML050"].map((id) =>
      tests.find((item) => item.id === id),
    );
    const enquiry = new URL(enquiryUrl(items, centre));
    assert.equal(enquiry.origin, "https://wa.me");
    assert.equal(enquiry.pathname, "/919491650505");
    const message = enquiry.searchParams.get("text");
    assert.ok(message.includes(`HbA1c (ML068) — ₹${hba1c}`));
    assert.ok(message.includes(`Serum Creatinine (ML053) — ₹${creatinine}`));
    assert.ok(message.includes(`Renal panel — Complete Profile (ML050) — ₹${rft}`));
    assert.ok(message.includes(`Estimated total: ₹${total}`));
    assert.ok(enquiry.searchParams.get("text").includes(centre));
    assert.match(
      enquiry.searchParams.get("text"),
      /I would like to enquire about booking/,
    );
    assert.doesNotMatch(enquiry.searchParams.get("text"), /my appointment/);
  }
  assert.deepEqual(data.tests, original);
});

test("full test names are searchable and supplied details retain their corresponding codes", () => {
  const result = filterCatalogue(
    data,
    filters({ tab: "tests", query: "Total Red Blood Cell Count" }),
  );
  assert.equal(result.length, 1);
  assert.equal(result[0].id, "ML005");
  assert.equal(result[0].details.sampleRequired, "Blood (EDTA)");
  assert.equal(result[0].details.fastingRequired, "No");
  assert.equal(result[0].details.homeSample, "Available (Yes)");
  assert.equal(
    data.tests.find((item) => item.id === "ML012").details,
    undefined,
  );
});

test("supplied price updates flow through filters and booking enquiries without chat metadata", () => {
  const updated = {
    ML007: 150,
    ML008: 200,
    ML009: 200,
    ML013: 100,
    ML014: 100,
    ML015: 100,
    ML016: 100,
  };
  for (const [id, price] of Object.entries(updated)) {
    const item = data.tests.find((entry) => entry.id === id);
    assert.equal(item.price, price);
    assert.ok(item.details.info);
    assert.equal(
      filterCatalogue(data, filters({ tab: "tests", query: id }))[0].price,
      price,
    );
  }
  const items = ["ML007", "ML008", "ML009"].map((id) =>
    data.tests.find((item) => item.id === id),
  );
  assert.equal(selectionTotal(items), 550);
  assert.match(
    new URL(enquiryUrl(items, "Bhimavaram")).searchParams.get("text"),
    /Estimated total: ₹550/,
  );
  assert.equal(
    data.tests.filter(
      (item) =>
        item.details &&
        ["Hematology", "Stool examination"].includes(item.category),
    ).length,
    24,
  );
  assert.doesNotMatch(
    JSON.stringify(data),
    /Bharath|Entrolabs|\[12\/14|12:26|12:27/,
  );
});

test("new serum tests retain supplied preparation and never expose internal IDs as lab codes", () => {
  const iron = filterCatalogue(
    data,
    filters({ tab: "tests", query: "TIBC" }),
  )[0];
  const folate = filterCatalogue(
    data,
    filters({ tab: "tests", query: "Serum Folate" }),
  )[0];
  assert.equal(iron.price, 1200);
  assert.equal(
    iron.details.fastingRequired,
    "Yes (8–12 hours, preferably morning)",
  );
  assert.equal(folate.price, 1500);
  assert.equal(folate.details.fastingRequired, "As advised by the laboratory");
  assert.equal(catalogueCode(iron), null);
  assert.equal(catalogueCode(folate), null);
  assert.equal(
    catalogueCode(data.tests.find((item) => item.id === "ML080")),
    "ML080",
  );
  const message = new URL(
    enquiryUrl([iron, folate], "Bhimavaram"),
  ).searchParams.get("text");
  assert.match(message, /Estimated total: ₹2,700/);
  assert.match(message, /Serum Folate — ₹1,500/);
  assert.doesNotMatch(message, /serum-iron-tibc|serum-folate|undefined|null/);
  assert.equal(
    new Set(data.tests.map((item) => item.id)).size,
    data.tests.length,
  );
});
