import type { SiteContent } from "@/content/types";

type OfferProps = {
  offer: SiteContent["offer"];
};

/**
 * Static split layout for #offer.
 * Pin / vertical reel scrub lives in components/motion/offer-paragraphs.tsx.
 * Pin target: [data-offer-root]. Stage clips + masks the track on md+ when motion runs.
 */
export function Offer({ offer }: OfferProps) {
  return (
    <section
      id="offer"
      data-offer-root
      aria-labelledby="offer-title"
      className="relative bg-background text-foreground md:h-dvh md:motion-reduce:h-auto"
    >
      <div className="grid h-full w-full grid-cols-1 md:grid-cols-2">
        <div
          data-offer-headline
          className="flex items-end px-gutter pb-block pt-section md:items-center md:justify-end md:pe-4 md:ps-gutter md:pb-0 md:pt-0"
        >
          <h2
            id="offer-title"
            className="max-w-[11ch] text-[clamp(3.75rem,9vw+1rem,6.5rem)] font-bold leading-[0.95] tracking-tight text-foreground"
          >
            {offer.title}
          </h2>
        </div>

        <div
          data-offer-stage
          className="relative min-h-0 px-gutter pb-section pt-block md:h-full md:overflow-hidden md:py-0 md:[mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)] md:[-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)] motion-reduce:overflow-visible motion-reduce:[mask-image:none] motion-reduce:[-webkit-mask-image:none]"
        >
          <div
            data-offer-track
            className="flex flex-col gap-block md:gap-0"
          >
            {offer.paragraphs.map((paragraph) => (
              <article
                key={paragraph.id}
                data-offer-paragraph
                className="flex max-w-prose flex-col justify-center gap-4 md:h-dvh md:motion-reduce:h-auto md:motion-reduce:justify-start"
              >
                <h3 className="text-heading font-semibold tracking-wide text-accent">
                  {paragraph.title}
                </h3>
                <p className="border-s border-border ps-4 text-[clamp(1.25rem,1.5vw+0.85rem,1.75rem)] font-bold leading-[1.2] text-muted">
                  {paragraph.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
