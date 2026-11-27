"use client";
import { useCallback, useEffect, useState } from "react";

/**
 * Phase 1 persistence: a list kept in this browser's localStorage.
 * Phase 3 replaces this with MongoDB-backed API calls.
 */
export function useLocalList<T>(key: string) {
  const [items, setItems] = useState<T[]>([]);

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem(key) || "[]"));
    } catch {
      /* storage unavailable: start empty */
    }
  }, [key]);

  const write = (next: T[]) => {
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* ignore */ }
  };

  const add = useCallback((item: T, max = 50) => {
    setItems((prev) => {
      const next = [item, ...prev].slice(0, max);
      write(next);
      return next;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const clear = useCallback(() => {
    setItems([]);
    write([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { items, add, clear };
}
