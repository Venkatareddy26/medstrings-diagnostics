import { useEffect, useState } from "react";

export default function usePersistentState(key, fallback, validate) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      let stored;
      try {
        stored = JSON.parse(raw);
      } catch {
        stored = raw;
      }
      return validate(stored) ? stored : fallback;
    } catch {
      return fallback;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Storage can be disabled. */
    }
  }, [key, value]);
  return [value, setValue];
}
