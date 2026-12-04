"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { Direction } from "@/lib/i18n";
import { MOTION_OK_QUERY } from "@/lib/motion";
import { useRef, type ReactNode } from "react";

type ShowroomTrackProps = {
  direction: Direction;
  children: ReactNode;
};

function trackOffsets(
  firstTile: HTMLElement,
  showMore: HTMLElement,
  track: HTMLElement,
) {
  const firstCenter = firstTile.offsetLeft + firstTile.offsetWidth / 2;
  const moreCenter = showMore.offsetLeft + showMore.offsetWidth / 2;
  const viewportCenter = window.innerWidth / 2;
  const startX = viewportCenter - firstCenter;
  const endX = viewportCenter - moreCenter;
  const distance = Math.max(
    Math.abs(endX - startX),
    track.scrollWidth * 0.35,
    window.innerWidth,
  );
  return { startX, endX, distance };
}

function scrubEndX(
  direction: Direction,
  startX: number,
  endX: number,
): number {
  return direction === "ltr"
    ? Math.min(startX, endX)
    : Math.max(startX, endX);
}

/**
 * Pins #showroom and scrubs the horizontal track.
 * Enter: first tile near viewport center. Travel toward inline-start (RTL mirrors).
 */
export function ShowroomTrack({ direction, children }: ShowroomTrackProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) return;

      const root = scope.querySelector<HTMLElement>("[data-showroom-root]");
      const track = scope.querySelector<HTMLElement>("[data-showroom-track]");
      const firstTile = scope.querySelector<HTMLElement>(
        "[data-showroom-tile]",
      );
      const showMore = scope.querySelector<HTMLElement>(
        "[data-showroom-more]",
      );

      if (!root || !track || !firstTile || !showMore) return;

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK_QUERY, () => {
        gsap.set(track, { clearProps: "transform" });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => {
              const next = trackOffsets(firstTile, showMore, track);
              return `+=${next.distance}`;
            },
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          track,
          {
            x: () => trackOffsets(firstTile, showMore, track).startX,
          },
          {
            x: () => {
              const next = trackOffsets(firstTile, showMore, track);
              return scrubEndX(direction, next.startX, next.endX);
            },
            ease: "none",
          },
        );

        ScrollTrigger.refresh();

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set(track, { clearProps: "transform" });
        };
      });

      return () => {
        mm.revert();
      };
    },
    { scope: scopeRef, dependencies: [direction], revertOnUpdate: true },
  );

  return <div ref={scopeRef}>{children}</div>;
}
