"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MOTION_OK_QUERY } from "@/lib/motion";
import { subscribeScrollLock, syncScrollLockFromDom } from "@/lib/scroll-lock";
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
    syncScrollLockFromDom();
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

      const onLockChange = (locked: boolean) => {
        if (locked) {
          lenis.stop();
        } else {
          lenis.start();
        }
      };

      lenis.on("scroll", onScroll);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      const unsubscribeLock = subscribeScrollLock(onLockChange);

      return () => {
        unsubscribeLock();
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
