"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { Direction } from "@/lib/i18n";
import { MOTION_OK_QUERY } from "@/lib/motion";
import { useRef, type ReactNode } from "react";

type SamplesSlidesProps = {
  direction: Direction;
  children: ReactNode;
};

const PANE_NAMES = [
  "index",
  "vertical",
  "thumb",
  "end",
  "description",
] as const;

/** Scrub “dead time” while a full slide stays on screen before the next wipe. */
const SLIDE_HOLD_DURATION = 1.4;

/**
 * Pins Samples and scrubs per-pane wipe transitions.
 * Skips pin/wipe when prefers-reduced-motion.
 */
export function SamplesSlides({ direction, children }: SamplesSlidesProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) return;

      const root = scope.querySelector<HTMLElement>("[data-samples-root]");
      if (!root) return;

      const overlays = PANE_NAMES.map((name) =>
        scope.querySelector<HTMLElement>(`[data-samples-overlay="${name}"]`),
      ).filter((el): el is HTMLElement => Boolean(el));

      if (overlays.length !== PANE_NAMES.length) return;

      const slideCount = scope.querySelectorAll(
        `[data-samples-layer="index"][data-samples-slide]`,
      ).length;

      if (slideCount < 2) return;

      const layersForSlide = (slideIndex: number) =>
        PANE_NAMES.map((name) =>
          scope.querySelector<HTMLElement>(
            `[data-samples-layer="${name}"][data-samples-slide="${slideIndex}"]`,
          ),
        ).filter((el): el is HTMLElement => Boolean(el));

      const allLayers = Array.from(
        { length: slideCount },
        (_, i) => layersForSlide(i),
      ).flat();

      // Wipe enters from inline-start: LTR from left (-100), RTL from right (+100).
      const fromX = direction === "rtl" ? 100 : -100;

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK_QUERY, () => {
        gsap.set([...overlays, ...allLayers], { clearProps: "transform" });

        gsap.set(overlays, {
          x: 0,
          y: 0,
          xPercent: fromX,
          autoAlpha: 1,
          zIndex: 30,
        });

        gsap.set(layersForSlide(0), {
          x: 0,
          y: 0,
          xPercent: 0,
          autoAlpha: 1,
          zIndex: 1,
        });

        for (let s = 1; s < slideCount; s += 1) {
          gsap.set(layersForSlide(s), {
            x: 0,
            y: 0,
            xPercent: fromX,
            autoAlpha: 1,
            zIndex: 0,
          });
        }

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            // Holds (~0.85vh each slide) + wipe travel between slides.
            end: () => {
              const holdScroll = slideCount * window.innerHeight * 0.85;
              const transitionScroll =
                (slideCount - 1) * window.innerHeight * 1.1;
              return `+=${holdScroll + transitionScroll}`;
            },
            pin: true,
            // Cinematic lag (skill: scrub 0.8–1.4); helps Samples track Lenis on iPhone.
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Dwell on the first full slide before any wipe.
        tl.to({}, { duration: SLIDE_HOLD_DURATION });

        for (let i = 0; i < slideCount - 1; i += 1) {
          const current = layersForSlide(i);
          const next = layersForSlide(i + 1);

          // Arm next off-screen above overlays; keep overlays ready on start edge.
          tl.set(next, {
            x: 0,
            xPercent: fromX,
            autoAlpha: 1,
            zIndex: 40,
          });
          tl.set(overlays, { x: 0, xPercent: fromX, zIndex: 30 });

          // 1) Each pane's black overlay covers that pane (staggered).
          tl.to(overlays, {
            xPercent: 0,
            duration: 0.7,
            stagger: 0.08,
          });

          // 2) Next content wipes in over the black (still z 40 > overlay 30).
          tl.to(next, {
            xPercent: 0,
            duration: 0.85,
            stagger: 0.08,
          });

          // Hide previous under the new slide (new still on top).
          tl.set(current, { autoAlpha: 0, zIndex: 0 });

          // Park overlays off-screen WHILE next is still z 40 — avoids a flash/pop.
          tl.set(overlays, { xPercent: fromX });

          // Settle stacking for the next cycle only after overlays are gone.
          tl.set(next, { zIndex: 1 });

          // Dwell on the newly revealed full slide before the next wipe (or unpin).
          tl.to({}, { duration: SLIDE_HOLD_DURATION });
        }

        ScrollTrigger.refresh();

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => {
        mm.revert();
      };
    },
    {
      scope: scopeRef,
      dependencies: [direction],
      revertOnUpdate: true,
    },
  );

  return <div ref={scopeRef}>{children}</div>;
}
