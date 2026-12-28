import { useEffect, useMemo, useReducer, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import HealthConcerns from "./components/HealthConcerns.jsx";
import Catalogue from "./components/Catalogue.jsx";
import Memberships from "./components/Memberships.jsx";
import BookingDialogs from "./components/BookingDialogs.jsx";
import Icon from "./components/Icon.jsx";
import {
  Centres,
  FAQ,
  Closing,
  Footer,
} from "./components/ContentSections.jsx";
import useCatalogue from "./hooks/useCatalogue.js";
import usePersistentState from "./hooks/usePersistentState.js";
import { useReducedMotion, useScrollState } from "./hooks/useMotion.jsx";
import {
  filtersReducer,
  initialFilters,
  matchingTab,
  money,
  selectionTotal,
  catalogueForCentre,
} from "./lib/catalogue.js";

const validSelection = (value) =>
  Array.isArray(value) && value.every((id) => typeof id === "string");
const validCentre = (value) => ["Bhimavaram", "Malkipuram"].includes(value);

export default function App({ initialCatalogue, initialYear }) {
  const { data: catalogue, loading, error } = useCatalogue(initialCatalogue);
  const [filters, dispatch] = useReducer(filtersReducer, initialFilters);
  const [selection, setSelection] = usePersistentState(
    "medstrings-selection",
    [],
    validSelection,
    "session",
  );
  const [centre, setCentre] = usePersistentState(
    "medstrings-centre",
    "Bhimavaram",
    validCentre,
  );
  const data = useMemo(() => catalogueForCentre(catalogue, centre), [catalogue, centre]);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const reduced = useReducedMotion();
  const { scrolled, showTop } = useScrollState();
  const allItems = useMemo(() => [...data.packages, ...data.tests], [data]);
  const selectedItems = useMemo(
    () =>
      selection
        .map((id) => allItems.find((item) => item.id === id))
        .filter(Boolean),
    [selection, allItems],
  );
  const detailItem = allItems.find((item) => item.id === modal?.id);

  useEffect(() => {
    if (loading || error) return;
    setSelection((previous) => {
      const valid = [...new Set(previous)].filter((id) =>
        allItems.some((item) => item.id === id),
      );
      return valid.length === previous.length ? previous : valid;
    });
  }, [allItems, loading, error, setSelection]);
  // Links from the homepage can open the catalogue with a search (/?q=…).
  useEffect(() => {
    const query = new URLSearchParams(window.location.search).get("q")?.trim();
    if (loading || error || !query) return;
    dispatch({
      type: "shortcut",
      query,
      tab: matchingTab(data, query, "packages"),
    });
    document.getElementById("catalogue")?.scrollIntoView();
  }, [data, loading, error]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(timer);
  }, [toast]);

  function notify(text) {
    setToast({ text });
  }
  function scrollToCatalogue() {
    document
      .getElementById("catalogue")
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
  function search(query, navigate = false) {
    dispatch({
      type: "search",
      query,
      tab: matchingTab(data, query, filters.tab),
    });
    if (navigate) scrollToCatalogue();
  }
  function shortcut(query) {
    dispatch({
      type: "shortcut",
      query,
      tab: matchingTab(data, query, filters.tab),
    });
    scrollToCatalogue();
  }
  function toggleItem(id) {
    const removing = selection.includes(id);
    setSelection((previous) =>
      previous.includes(id)
        ? previous.filter((value) => value !== id)
        : [...previous, id],
    );
    notify(
      removing ? "Removed from your selection" : "Added to your selection",
    );
  }
  function chooseConcern(category) {
    dispatch({ type: "concern", category });
    scrollToCatalogue();
  }
  function chooseLocation(name) {
    setCentre(name);
    setModal(null);
    notify("Preferred centre: " + name);
  }

  return (
    <>
      <a className="skip-link" href="#catalogue">
        Skip to tests and packages
      </a>
      <Header
        centre={centre}
        selectionCount={selectedItems.length}
        scrolled={scrolled}
        onLocation={() => setModal({ type: "location" })}
        onSelection={() => setModal({ type: "selection" })}
      />
      <main>
        <Hero
          query={filters.query}
          onSearch={search}
          onShortcut={shortcut}
          packageCount={data.packages.length}
          testCount={data.tests.length}
        />
        <HealthConcerns
          packages={data.packages}
          selected={filters.category}
          onChoose={chooseConcern}
        />
        <Catalogue
          data={data}
          loading={loading}
          error={error}
          state={filters}
          dispatch={dispatch}
          selected={selection}
          centre={centre}
          onToggle={toggleItem}
          onDetails={(id) => setModal({ type: "details", id })}
          onSearch={search}
        />
        <Memberships centre={centre} />
        <Centres />
        <FAQ
          testCount={data.tests.length}
          packageCount={data.packages.length}
        />
        <Closing />
      </main>
      <Footer initialYear={initialYear} />
      <BookingDialogs
        modal={modal}
        item={detailItem}
        selected={selection}
        items={selectedItems}
        centre={centre}
        onClose={() => setModal(null)}
        onToggle={toggleItem}
        onLocation={chooseLocation}
      />
      <div
        className="selection-dock"
        id="selection-dock"
        hidden={!selectedItems.length}
      >
        <span className="dock-icon">
          <Icon name="bag" />
        </span>
        <div>
          <strong id="dock-count">
            {selectedItems.length}{" "}
            {selectedItems.length === 1 ? "health check" : "health checks"}{" "}
            selected
          </strong>
          <span id="dock-total">
            {money(selectionTotal(selectedItems))} estimated total
          </span>
        </div>
        <button
          className="button"
          id="dock-open"
          onClick={() => setModal({ type: "selection" })}
        >
          View selection
        </button>
      </div>
      <button
        className="back-top"
        id="back-top"
        aria-label="Back to top"
        hidden={!showTop}
        onClick={() => {
          document.querySelector(".lab-brand")?.focus({ preventScroll: true });
          window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        }}
      >
        <Icon name="chevron" />
      </button>
      <div
        className={`toast ${toast ? "show" : ""}`}
        id="toast"
        role="status"
        aria-live="polite"
      >
        {toast?.text}
      </div>
    </>
  );
}
