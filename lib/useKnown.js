import { useEffect, useState, useCallback } from "react";

const KEY = "mc1-known-words";

export function useKnown() {
  const [known, setKnown] = useState({});

  useEffect(() => {
    try {
      setKnown(JSON.parse(localStorage.getItem(KEY) || "{}"));
    } catch {
      setKnown({});
    }
  }, []);

  const set = useCallback((id, value) => {
    setKnown((prev) => {
      const next = { ...prev, [id]: value };
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { known, set };
}