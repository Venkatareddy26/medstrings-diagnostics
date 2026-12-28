export const categories = [
  ["Full body checkup", "fullbody"],
  ["Diabetic care", "drop"],
  ["Cardiac care", "heart"],
  ["Kidney care", "kidney"],
  ["Liver care", "liver"],
  ["General wellness", "shield"],
  ["Specialised care", "flower"],
];
export const categoryIcons = Object.fromEntries(categories);
export const packageLevels = ["Basic", "Standard", "Advanced", "Premium"];
export const money = (value) => "₹" + value.toLocaleString("en-IN");
export function catalogueForCentre(data, centre) {
  const applyPrice = (item) => {
    const price = item.branchPrices?.[centre];
    return Number.isFinite(price) ? { ...item, price } : item;
  };
  return { ...data, packages: data.packages.map(applyPrice), tests: data.tests.map(applyPrice) };
}
export const initialFilters = {
  tab: "packages",
  query: "",
  category: "",
  budget: 0,
  levels: [],
  sort: "recommended",
  limit: 6,
};

export function matches(item, query) {
  const text = [
    item.name,
    item.details?.testName,
    item.category,
    item.id,
    item.level,
  ]
    .join(" ")
    .toLowerCase();
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

export function matchingTab(data, query, currentTab) {
  if (!query.trim()) return currentTab;
  const hasPackages = data.packages.some((item) => matches(item, query));
  const hasTests = data.tests.some((item) => matches(item, query));
  if (!hasPackages && hasTests) return "tests";
  if (hasPackages && !hasTests) return "packages";
  return currentTab;
}

export function filterCatalogue(data, filters) {
  const { tab, query, category, budget, levels, sort } = filters;
  const items = data[tab].filter(
    (item) =>
      matches(item, query) &&
      (!category || item.category === category) &&
      (!budget || item.price < budget) &&
      (tab === "tests" || !levels.length || levels.includes(item.level)),
  );
  if (sort === "price-low") items.sort((a, b) => a.price - b.price);
  if (sort === "price-high") items.sort((a, b) => b.price - a.price);
  if (sort === "name") items.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "recommended" && tab === "packages") {
    const preferred = [
      "MW-G01",
      "MW-D02",
      "MW-HEALTH-BASIC",
      "MW-C03",
      "MW-K01",
      "MW-L01",
    ];
    const rank = (item) =>
      preferred.includes(item.id) ? preferred.indexOf(item.id) : 100;
    items.sort((a, b) => rank(a) - rank(b));
  }
  return items;
}

export function filtersReducer(state, action) {
  switch (action.type) {
    case "search":
      return {
        ...state,
        query: action.query,
        tab: action.tab,
        category: action.tab === state.tab ? state.category : "",
        limit: 6,
      };
    case "tab":
      return { ...state, tab: action.tab, category: "", limit: 6 };
    case "concern":
      return {
        ...state,
        tab: "packages",
        query: "",
        category: action.category,
        limit: 6,
      };
    case "shortcut":
      return { ...initialFilters, tab: action.tab, query: action.query };
    case "field":
      return { ...state, [action.field]: action.value, limit: 6 };
    case "level":
      return {
        ...state,
        limit: 6,
        levels: state.levels.includes(action.level)
          ? state.levels.filter((level) => level !== action.level)
          : [...state.levels, action.level],
      };
    case "more":
      return { ...state, limit: state.limit + 9 };
    case "reset":
      return { ...initialFilters, tab: state.tab };
    default:
      return state;
  }
}

export function selectionTotal(items) {
  return items.reduce((total, item) => total + item.price, 0);
}

// Existing records use their rate-card ID as the lab code. New tests may have
// an internal ID without a supplied lab code; never display that ID as a code.
export function catalogueCode(item) {
  return item.code === null ? null : (item.code ?? item.id);
}

export const whatsappUrl = (message) =>
  "https://wa.me/919491650505?text=" + encodeURIComponent(message);

export function enquiryUrl(items, centre) {
  const message =
    `Hello Medstrings, I would like to enquire about booking the following at ${centre}:\n\n` +
    items
      .map(
        (item) =>
          `${item.name}${catalogueCode(item) ? ` (${catalogueCode(item)})` : ""} — ${money(item.price)}`,
      )
      .join("\n") +
    `\n\nEstimated total: ${money(selectionTotal(items))}. Please confirm availability, preparation and collection options.`;
  return whatsappUrl(message);
}
