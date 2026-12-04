/** Shared prefers-reduced-motion query for Lenis / GSAP matchMedia gates. */
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** Inverse query: motion is allowed (Lenis + scroll-driven scenes). */
export const MOTION_OK_QUERY = "(prefers-reduced-motion: no-preference)";

/** Mouse / trackpad desktop — safe for brief splash overflow lock. */
export const DESKTOP_POINTER_QUERY =
  "(hover: hover) and (pointer: fine)";

/**
 * Client-only check. Returns `true` when the user prefers reduced motion,
 * or when `window` is unavailable (safe default for SSR callers).
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return true;
  }

  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/** True for mouse/trackpad desktops (not iPhone / primary-touch). */
export function isDesktopPointer(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia(DESKTOP_POINTER_QUERY).matches;
}

/**
 * True when Lenis should drive touch (iPhone / primary touch).
 * Requires `syncTouch: true` — without it Lenis only smooths wheel.
 */
export function wantsTouchSmoothScroll(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  return (
    window.matchMedia("(pointer: coarse)").matches ||
    navigator.maxTouchPoints > 0
  );
}

/** Alias kept so older imports do not crash the dev server. */
export function isTouchDevice(): boolean {
  return wantsTouchSmoothScroll();
}
