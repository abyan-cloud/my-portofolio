"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

let clientHasHydrated = false;
const listeners = new Set<() => void>();

function subscribeToHydration(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getHydrationSnapshot() {
  return clientHasHydrated;
}

function getServerHydrationSnapshot() {
  return false;
}

function markClientHydrated() {
  if (clientHasHydrated) {
    return;
  }

  clientHasHydrated = true;
  listeners.forEach((listener) => listener());
}

export function useStableReducedMotion() {
  const systemPreference = useReducedMotion();
  const hasHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydrationSnapshot,
    getServerHydrationSnapshot,
  );

  useEffect(() => {
    markClientHydrated();
  }, []);

  return Boolean(hasHydrated && systemPreference);
}
