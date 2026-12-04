"use client";

import { prefersReducedMotion } from "@/lib/motion";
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
let pageFailsafeId: ReturnType<typeof setTimeout> | null = null;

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
  return hasSeenSplash() || prefersReducedMotion();
}

function clearPageFailsafe() {
  if (pageFailsafeId !== null) {
    window.clearTimeout(pageFailsafeId);
    pageFailsafeId = null;
  }
}

/**
 * First-visit splash → hero.
 * Visual handoff is CSS (`html[data-splash-lock] [data-splash-layer]`).
 * JS only unlocks scroll / marks session — timers are module-scoped so Strict
 * Mode cleanup cannot leave the overlay up forever.
 */
export function SplashHandoff({ splash, hero }: SplashHandoffProps) {
  const splashRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);
  // Always `false` on first render so SSR HTML matches hydration.
  const [dismissed, setDismissed] = useState(false);

  useLayoutEffect(() => {
    const layer = splashRef.current;

    syncScrollLockFromDom();

    const dismiss = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      clearPageFailsafe();
      markSplashSeen();
      setScrollLocked(false);
      setDismissed(true);
    };

    if (!layer || shouldSkipSplash()) {
      dismiss();
      return;
    }

    setScrollLocked(true);

    // Only treat as already-done when the handoff animation exists and finished
    // (empty getAnimations() must NOT dismiss — [].every() is true).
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

    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.target !== layer) return;
      if (event.animationName !== "splash-handoff") return;
      dismiss();
    };

    layer.addEventListener("animationend", onAnimationEnd);

    // Module-level failsafe: NOT cleared on effect cleanup (Strict Mode safe).
    if (pageFailsafeId === null) {
      pageFailsafeId = window.setTimeout(dismiss, SPLASH_FAILSAFE_MS);
    }

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) dismiss();
    };

    window.addEventListener("pageshow", onPageShow);

    return () => {
      layer.removeEventListener("animationend", onAnimationEnd);
      window.removeEventListener("pageshow", onPageShow);
      // Do not unlock or clear pageFailsafe here — Strict Mode was aborting the handoff.
    };
  }, []);

  return (
    <div>
      <div
        ref={splashRef}
        data-splash-layer
        aria-hidden={dismissed ? true : undefined}
        className={
          dismissed
            ? "pointer-events-none invisible fixed inset-0 z-50 bg-background"
            : "fixed inset-0 z-50 bg-background"
        }
      >
        {splash}
      </div>
      <div inert={dismissed ? undefined : true}>{hero}</div>
    </div>
  );
}
