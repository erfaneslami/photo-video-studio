"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { MOTION_OK_QUERY } from "@/lib/motion";
import { useRef, type ReactNode } from "react";

type OfferParagraphsProps = {
  children: ReactNode;
};

/** Desktop + motion allowed — pin/scrub only here (plan: md+). */
const OFFER_SCRUB_QUERY = `${MOTION_OK_QUERY} and (min-width: 768px)`;

/**
 * Pins #offer and scrubs the end-half paragraph track upward.
 * Headline stays still. Skips pin/scrub below md and when reduced motion.
 */
export function OfferParagraphs({ children }: OfferParagraphsProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = scopeRef.current;
      if (!scope) return;

      const root = scope.querySelector<HTMLElement>("[data-offer-root]");
      const track = scope.querySelector<HTMLElement>("[data-offer-track]");
      if (!root || !track) return;

      const paragraphs = Array.from(
        scope.querySelectorAll<HTMLElement>("[data-offer-paragraph]"),
      );

      if (paragraphs.length < 2) return;

      const mm = gsap.matchMedia();

      mm.add(OFFER_SCRUB_QUERY, () => {
        gsap.set(track, { clearProps: "transform" });

        const stepHeight = () =>
          paragraphs[0]?.offsetHeight || window.innerHeight;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${(paragraphs.length - 1) * stepHeight()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(track, {
          y: () => -((paragraphs.length - 1) * stepHeight()),
          ease: "none",
        });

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
    { scope: scopeRef, revertOnUpdate: true },
  );

  return <div ref={scopeRef}>{children}</div>;
}
