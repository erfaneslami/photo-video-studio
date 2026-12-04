"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MOTION_OK_QUERY } from "@/lib/motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import type { ReactNode } from "react";

type SmoothScrollProps = {
  children: ReactNode;
};

/**
 * Thin client shell: Lenis + ScrollTrigger on one GSAP ticker loop.
 *
 * `syncTouch: true` always — without it Lenis only smooths wheel and phones
 * feel fully native. Touch tuning from Lenis #535 near-native testing.
 *
 * Never call lenis.stop() for splash — stopped Lenis preventDefaults touchmove.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      const lenis = new Lenis({
        autoRaf: false,
        anchors: true,
        // Cinematic wheel (cinematic-gsap-lenis-motion-system).
        lerp: 0.08,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        // Phone: Lenis must own touch or there is no smooth scroll on iOS.
        syncTouch: true,
        syncTouchLerp: 0.09,
        touchInertiaExponent: 2,
        touchMultiplier: 1.15,
      });

      const onScroll = () => {
        ScrollTrigger.update();
      };

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };

      const onLoad = () => {
        ScrollTrigger.refresh();
      };

      lenis.on("scroll", onScroll);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
      window.addEventListener("load", onLoad);

      if (document.fonts?.ready) {
        void document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }

      return () => {
        window.removeEventListener("load", onLoad);
        lenis.off("scroll", onScroll);
        gsap.ticker.remove(onTick);
        lenis.destroy();
      };
    });

    return () => {
      mm.revert();
    };
  });

  return children;
}
