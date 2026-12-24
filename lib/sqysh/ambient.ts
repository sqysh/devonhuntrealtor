import { useSyncExternalStore } from "react";

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/**
 * The two switches in Sqysh's menu: pause the page's motion (Sqysh's idle
 * sway, the home page video, the snow) and the snowstorm. Shared module
 * state, so the menu and everything it controls stay in step. Lasts for
 * the visit only.
 */
const state = { paused: false, snowing: false };
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const set = (next: Partial<typeof state>) => {
  Object.assign(state, next);
  listeners.forEach((listener) => listener());
};

export const toggleMotionPaused = () => set({ paused: !state.paused });
export const toggleSnowstorm = () => set({ snowing: !state.snowing });

export const useMotionPaused = () =>
  useSyncExternalStore(
    subscribe,
    () => state.paused,
    () => false,
  );

export const useSnowstorm = () =>
  useSyncExternalStore(
    subscribe,
    () => state.snowing,
    () => false,
  );

/** Hydration-safe: false on the server, then the visitor's real setting. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(REDUCED_MOTION_QUERY);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}
