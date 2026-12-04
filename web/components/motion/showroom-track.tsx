"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { Direction, Locale } from "@/lib/i18n";
import { MOTION_OK_QUERY } from "@/lib/motion";
import { useRef, type ReactNode } from "react";

type ShowroomTrackProps = {
  direction: Direction;
  locale: Locale;
  children: ReactNode;
};

/** Current GSAP x plus delta to put `el` center on the viewport center. */
function xToCenterElement(track: HTMLElement, el: HTMLElement): number {
  const currentX = Number(gsap.getProperty(track, "x")) || 0;
  const rect = el.getBoundingClientRect();
  const elCenter = rect.left + rect.width / 2;
  return currentX + (window.innerWidth / 2 - elCenter);
}

function measureCenteredX(
  track: HTMLElement,
  el: HTMLElement,
  fromX: number,
): number {
  const prev = Number(gsap.getProperty(track, "x")) || 0;
  gsap.set(track, { x: fromX });
  const next = xToCenterElement(track, el);
  gsap.set(track, { x: prev });
  return next;
}

function apertureOrigin(label: HTMLElement, aperture: HTMLElement): string {
  const labelRect = label.getBoundingClientRect();
  const apertureRect = aperture.getBoundingClientRect();
  const x =
    ((apertureRect.left + apertureRect.width / 2 - labelRect.left) /
      Math.max(labelRect.width, 1)) *
    100;
  const y =
    ((apertureRect.top + apertureRect.height / 2 - labelRect.top) /
      Math.max(labelRect.height, 1)) *
    100;
  return `${x}% ${y}%`;
}

/**
 * Pins portal stage: center aperture → scale through it → Contact underneath.
 */
export function ShowroomTrack({
  direction,
  locale,
  children,
}: ShowroomTrackProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) return;

      const portal = scope.querySelector<HTMLElement>(
        "[data-showroom-portal-root]",
      );
      const root = scope.querySelector<HTMLElement>("[data-showroom-root]");
      const track = scope.querySelector<HTMLElement>("[data-showroom-track]");
      const firstTile = scope.querySelector<HTMLElement>(
        "[data-showroom-tile]",
      );
      const showMore = scope.querySelector<HTMLElement>(
        "[data-showroom-more]",
      );
      const label = scope.querySelector<HTMLElement>("[data-show-more-label]");
      const sizer = scope.querySelector<HTMLElement>("[data-show-more-sizer]");
      const chrome = scope.querySelector<HTMLElement>("[data-show-more-chrome]");
      const tiles = scope.querySelectorAll<HTMLElement>("[data-showroom-tile]");
      const contact = scope.querySelector<HTMLElement>("[data-contact-layer]");
      // Only the hi-res label (not the invisible sizer) owns portal targets.
      const aperture =
        label?.querySelector<HTMLElement>("[data-portal-aperture]") ??
        label?.querySelector<HTMLElement>("[data-portal-gap]") ??
        null;
      const flanks =
        label?.querySelectorAll<HTMLElement>("[data-portal-flank]") ?? null;

      if (!portal || !root || !track || !firstTile || !showMore) return;

      const mm = gsap.matchMedia();

      mm.add(MOTION_OK_QUERY, () => {
        // One full-viewport stage: Contact is a layer, never scrolls up from below.
        gsap.set(portal, {
          height: "100dvh",
          overflow: "hidden",
          position: "relative",
        });
        gsap.set(root, {
          position: "absolute",
          inset: 0,
          zIndex: 2,
          width: "100%",
          height: "100%",
        });
        if (contact) {
          gsap.set(contact, {
            position: "absolute",
            inset: 0,
            zIndex: 1,
            width: "100%",
            height: "100%",
            autoAlpha: 0,
            pointerEvents: "none",
          });
        }

        gsap.set(track, { x: 0 });

        // Hi-res glyphs rendered large; start scaled down to resting visual size.
        const restPx = sizer
          ? parseFloat(getComputedStyle(sizer).fontSize)
          : 72;
        const hiPx = label
          ? parseFloat(getComputedStyle(label).fontSize)
          : restPx;
        const restScale = hiPx > 0 ? restPx / hiPx : 1;

        if (label) {
          gsap.set(label, {
            xPercent: -50,
            yPercent: -50,
            scale: restScale,
            transformOrigin: aperture
              ? apertureOrigin(label, aperture)
              : "50% 50%",
          });
        }

        const endTarget = aperture ?? showMore;

        const getStartX = () => measureCenteredX(track, firstTile, 0);
        const getEndX = () => {
          const start = getStartX();
          return measureCenteredX(track, endTarget, start);
        };
        const travel = () =>
          Math.max(Math.abs(getEndX() - getStartX()), window.innerWidth);
        const portalBudget = () => window.innerHeight * 2.75;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: portal,
            start: "top top",
            end: () => `+=${travel() + portalBudget()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Phase A — horizontal travel until O / word-gap is dead-center
        tl.fromTo(
          track,
          { x: () => getStartX() },
          {
            x: () => getEndX(),
            ease: "none",
            duration: 1,
          },
          0,
        );

        if (label && aperture) {
          const origin = () => apertureOrigin(label, aperture);

          if (contact) {
            tl.set(contact, { autoAlpha: 0 }, 0);
          }

          // Phase B — grow type; lift so the O sits higher as it scales
          tl.fromTo(
            label,
            {
              scale: restScale,
              y: 0,
              xPercent: -50,
              yPercent: -50,
              transformOrigin: origin,
            },
            {
              scale: restScale * 14,
              y: () => -window.innerHeight * 0.18,
              xPercent: -50,
              yPercent: -50,
              transformOrigin: origin,
              ease: "none",
              duration: 0.75,
            },
            1,
          );

          tl.to(tiles, { autoAlpha: 0, duration: 0.4 }, 1);
          if (chrome) {
            tl.to(chrome, { autoAlpha: 0, duration: 0.25 }, 1);
          }

          // Phase C — pass through the aperture; keep lifting through the dive
          tl.to(
            label,
            {
              scale: restScale * 55,
              y: () => -window.innerHeight * 0.28,
              xPercent: -50,
              yPercent: -50,
              transformOrigin: origin,
              ease: "none",
              duration: 1,
            },
            1.75,
          );

          if (flanks && flanks.length > 0) {
            tl.to(flanks, { autoAlpha: 0, duration: 0.35 }, 1.9);
          }

          if (contact) {
            tl.to(contact, { autoAlpha: 1, duration: 0.2 }, 2.15);
          }

          // Fade the showroom plate so the dive reads as going through the letter
          tl.to(root, { autoAlpha: 0, duration: 0.45 }, 2.35);

          if (contact) {
            tl.set(contact, { pointerEvents: "auto" }, 2.7);
          }
        }

        ScrollTrigger.refresh();

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set(portal, {
            clearProps: "height,overflow,position",
          });
          gsap.set(root, {
            clearProps:
              "position,inset,top,right,bottom,left,zIndex,width,height,opacity,visibility",
          });
          gsap.set(track, { clearProps: "transform" });
          if (label) {
            gsap.set(label, {
              clearProps: "transform,transformOrigin,opacity,visibility",
            });
          }
          if (chrome) {
            gsap.set(chrome, { clearProps: "opacity,visibility" });
          }
          if (flanks && flanks.length > 0) {
            gsap.set(flanks, { clearProps: "opacity,visibility" });
          }
          gsap.set(tiles, { clearProps: "opacity,visibility" });
          if (contact) {
            gsap.set(contact, {
              clearProps:
                "position,inset,top,right,bottom,left,zIndex,width,height,pointerEvents,opacity,visibility,transform",
            });
          }
        };
      });

      return () => {
        mm.revert();
      };
    },
    {
      scope: scopeRef,
      // direction kept so RTL remounts remasure centers
      dependencies: [direction, locale],
      revertOnUpdate: true,
    },
  );

  return <div ref={scopeRef}>{children}</div>;
}
