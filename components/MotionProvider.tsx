"use client";

import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";

type MotionState = {
  /** True when the OS or the person asks for reduced motion. */
  reduced: boolean;
  manual: boolean;
  toggleManual: () => void;
};

const MotionContext = createContext<MotionState>({ reduced: false, manual: false, toggleManual: () => {} });
const STORAGE_KEY = "sc_reduce_motion";
const OS_QUERY = "(prefers-reduced-motion: reduce)";

export function useMotionPreference() {
  return useContext(MotionContext);
}

/* OS preference store */
function subscribeOs(callback: () => void) {
  const query = window.matchMedia(OS_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
const getOs = () => window.matchMedia(OS_QUERY).matches;

/* Manual preference store. Falls back to memory if storage is blocked. */
const manualListeners = new Set<() => void>();
let manualMemory = false;

function subscribeManual(callback: () => void) {
  manualListeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    manualListeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}
function getManual() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored !== null) return stored === "true";
  } catch {
    // Storage can be blocked. Use the in-memory value.
  }
  return manualMemory;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const os = useSyncExternalStore(subscribeOs, getOs, () => false);
  const manual = useSyncExternalStore(subscribeManual, getManual, () => false);

  useEffect(() => {
    document.documentElement.dataset.reduceMotion = manual ? "true" : "false";
  }, [manual]);

  const toggleManual = useCallback(() => {
    manualMemory = !getManual();
    try {
      window.localStorage.setItem(STORAGE_KEY, String(manualMemory));
    } catch {
      // Ignore storage errors.
    }
    manualListeners.forEach((listener) => listener());
  }, []);

  const value = useMemo<MotionState>(() => ({ reduced: os || manual, manual, toggleManual }), [os, manual, toggleManual]);

  return (
    <MotionContext.Provider value={value}>
      <MotionConfig reducedMotion={value.reduced ? "always" : "never"}>{children}</MotionConfig>
    </MotionContext.Provider>
  );
}
