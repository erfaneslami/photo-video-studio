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
 * Skips Lenis entirely when prefers-reduced-motion is set.
 */
export function SmoothScroll({ children }: SmoothScrollProps) {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK_QUERY, () => {
      const lenis = new Lenis({
        autoRaf: false,
        anchors: true,
      });

      const onScroll = () => {
        ScrollTrigger.update();
      };

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };

      lenis.on("scroll", onScroll);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      return () => {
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
