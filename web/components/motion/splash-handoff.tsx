"use client";

import { isDesktopPointer, prefersReducedMotion } from "@/lib/motion";
import { setScrollLocked, syncScrollLockFromDom } from "@/lib/scroll-lock";
import { SPLASH_SEEN_KEY } from "@/lib/splash-session";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** Must stay >= CSS splash-handoff duration (3s). */
const SPLASH_FAILSAFE_MS = 4000;

type SplashHandoffProps = {
  splash: ReactNode;
  hero: ReactNode;
};

/** Survives React Strict Mode effect cleanup — that was canceling in-effect timers. */
let pageFailsafeId: number | null = null;

/** Module-level so a Strict Mode remount cannot leave the overlay interactive. */
let splashFinished = false;

function hasSeenSplash(): boolean {
  try {
    return sessionStorage.getItem(SPLASH_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markSplashSeen() {
  try {
    sessionStorage.setItem(SPLASH_SEEN_KEY, "1");
  } catch {
    // Private mode / blocked storage — still dismiss for this mount.
  }
}

function shouldSkipSplash(): boolean {
  return hasSeenSplash() || prefersReducedMotion() || splashFinished;
}

function clearPageFailsafe() {
  if (pageFailsafeId !== null) {
    window.clearTimeout(pageFailsafeId);
    pageFailsafeId = null;
  }
}

/**
 * Hide the overlay in the DOM before clearing the scroll lock.
 * Must not depend on React state — unlock used to cancel the CSS animation and
 * snap the layer visible until the next paint (breaks touch scroll on iPhone).
 */
function hideSplashOverlay() {
  document.documentElement.removeAttribute("data-splash-active");
  document.querySelectorAll("[data-splash-layer]").forEach((el) => {
    el.setAttribute("data-splash-done", "");
  });
}

/**
 * First-visit splash → hero.
 * Visual handoff is CSS (`html[data-splash-active] [data-splash-layer]`).
 * Overflow lock is desktop-pointer only — never lock scroll on iPhone.
 */
export function SplashHandoff({ splash, hero }: SplashHandoffProps) {
  const splashRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);
  // Always `false` on first render so SSR HTML matches hydration.
  const [dismissed, setDismissed] = useState(false);

  useLayoutEffect(() => {
    const layer = splashRef.current;

    syncScrollLockFromDom();
    // Always clear any leftover boot lock first (especially on iPhone).
    setScrollLocked(false);

    const dismiss = () => {
      const firstFinish = !splashFinished;
      splashFinished = true;
      doneRef.current = true;

      if (firstFinish) {
        clearPageFailsafe();
        markSplashSeen();
      }

      hideSplashOverlay();
      setScrollLocked(false);
      setDismissed(true);
    };

    if (!layer || shouldSkipSplash()) {
      dismiss();
      return;
    }

    document.documentElement.setAttribute("data-splash-active", "");
    // Desktop only: hide scrollbar under splash. iPhone keeps scroll free.
    if (isDesktopPointer()) {
      setScrollLocked(true);
    }

    const handoffAnims = (layer.getAnimations?.() ?? []).filter(
      (animation) =>
        animation instanceof CSSAnimation &&
        animation.animationName === "splash-handoff",
    );
    if (
      handoffAnims.length > 0 &&
      handoffAnims.every((animation) => animation.playState === "finished")
    ) {
      dismiss();
      return;
    }

    const onAnimationComplete = (event: AnimationEvent) => {
      if (event.target !== layer) return;
      if (event.animationName !== "splash-handoff") return;
      dismiss();
    };

    layer.addEventListener("animationend", onAnimationComplete);
    layer.addEventListener("animationcancel", onAnimationComplete);

    if (pageFailsafeId === null) {
      pageFailsafeId = window.setTimeout(dismiss, SPLASH_FAILSAFE_MS);
    }

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) dismiss();
    };

    window.addEventListener("pageshow", onPageShow);

    return () => {
      layer.removeEventListener("animationend", onAnimationComplete);
      layer.removeEventListener("animationcancel", onAnimationComplete);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  return (
    <div>
      {!dismissed ? (
        <div
          ref={splashRef}
          data-splash-layer
          // Never capture gestures — overlay is visual-only (iPhone-safe).
          className="pointer-events-none fixed inset-0 z-50 bg-background"
        >
          {splash}
        </div>
      ) : null}
      {/* aria-hidden only — never use `inert` (blocks iPhone touch scroll). */}
      <div aria-hidden={dismissed ? undefined : true}>{hero}</div>
    </div>
  );
}
