import { useEffect, useState } from "react";

export default function usePersistentState(
  key,
  fallback,
  validate,
  scope = "local",
) {
  // Match the build-time HTML first; browser preferences load after hydration.
  const [value, setValue] = useState(fallback);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const storage = scope === "session" ? sessionStorage : localStorage;
      const legacy = scope === "session" ? localStorage.getItem(key) : null;
      const raw = storage.getItem(key) ?? legacy;
      if (raw !== null) {
        let stored;
        try {
          stored = JSON.parse(raw);
        } catch {
          stored = raw;
        }
        if (validate(stored)) setValue(stored);
      }
      if (legacy !== null) {
        storage.setItem(key, raw);
        localStorage.removeItem(key);
      }
    } catch {
      /* The site still works when browser storage is disabled. */
    }
    setReady(true);
  }, [key, scope, validate]);
  useEffect(() => {
    if (!ready) return;
    try {
      const storage = scope === "session" ? sessionStorage : localStorage;
      storage.setItem(key, JSON.stringify(value));
    } catch {
      /* Storage can be disabled. */
    }
  }, [key, value, ready, scope]);
  return [value, setValue];
}
