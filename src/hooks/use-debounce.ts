import { useState, useEffect } from "react";

/**
 * Custom hook to debounce a fast-changing value (e.g. search input).
 * Returns the debounced value after delay (default 250ms).
 */
export function useDebounce<T>(value: T, delay: number = 250): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
