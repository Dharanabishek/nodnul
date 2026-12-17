import { useSyncExternalStore } from "react";

export const SKIP_ANIMATION_STORAGE_KEY = "nodnul-skip-animation";
export const SKIP_ANIMATION_EVENT = "nodnul:skip-animation";

export function readSkipAnimationPreference(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(SKIP_ANIMATION_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function writeSkipAnimationPreference(skip: boolean): void {
  if (typeof window === "undefined") return;
  try {
    if (skip) {
      window.sessionStorage.setItem(SKIP_ANIMATION_STORAGE_KEY, "true");
    } else {
      window.sessionStorage.removeItem(SKIP_ANIMATION_STORAGE_KEY);
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }
  window.dispatchEvent(
    new CustomEvent(SKIP_ANIMATION_EVENT, { detail: { skip } })
  );
}

function subscribeSkipAnimation(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(SKIP_ANIMATION_EVENT, callback);
  return () => window.removeEventListener(SKIP_ANIMATION_EVENT, callback);
}

/**
 * React hook backed by sessionStorage + custom event, SSR-safe.
 */
export function useSkipAnimation(): boolean {
  return useSyncExternalStore(
    subscribeSkipAnimation,
    readSkipAnimationPreference,
    () => false
  );
}
