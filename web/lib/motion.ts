/** Shared prefers-reduced-motion query for Lenis / GSAP matchMedia gates. */
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** Inverse query: motion is allowed (Lenis + scroll-driven scenes). */
export const MOTION_OK_QUERY = "(prefers-reduced-motion: no-preference)";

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
