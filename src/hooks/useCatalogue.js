import { useEffect, useState } from "react";

export default function useCatalogue() {
  const [state, setState] = useState({
    data: { packages: [], tests: [] },
    loading: true,
    error: null,
  });
  useEffect(() => {
    const controller = new AbortController();
    fetch("/catalogue.json", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Catalogue unavailable");
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data.packages) || !Array.isArray(data.tests))
          throw new Error("Invalid catalogue");
        if (!controller.signal.aborted)
          setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (!controller.signal.aborted)
          setState((previous) => ({ ...previous, loading: false, error }));
      });
    return () => controller.abort();
  }, []);
  return state;
}
