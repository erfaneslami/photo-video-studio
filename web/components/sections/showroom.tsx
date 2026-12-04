import { ShowroomVideo } from "@/components/motion/showroom-video";
import type { ShowMoreParts, SiteContent } from "@/content/types";

type ShowroomProps = {
  showroom: SiteContent["showroom"];
};

function ShowMoreLabel({ parts }: { parts: ShowMoreParts }) {
  if (parts.mode === "letterO") {
    // Inline spans (not flex) so "Show" + space + "m" + "o" + "re" kern like one word.
    return (
      <span
        data-show-more-label
        aria-hidden="true"
        className="whitespace-nowrap text-[clamp(2.5rem,6vw+1rem,4.5rem)] font-bold leading-[0.95] tracking-tight text-accent"
      >
        <span data-portal-flank>{parts.before}</span>
        <span data-portal-aperture>{parts.portal}</span>
        <span data-portal-flank>{parts.after}</span>
      </span>
    );
  }

  return (
    <span
      data-show-more-label
      aria-hidden="true"
      className="whitespace-nowrap text-[clamp(2.5rem,6vw+1rem,4.5rem)] font-bold leading-[0.95] tracking-tight text-accent"
    >
      <span data-portal-flank>{parts.before}</span>
      <span
        data-portal-gap
        aria-hidden="true"
        className="inline-block w-[0.35em]"
      />
      <span data-portal-flank>{parts.after}</span>
    </span>
  );
}

/**
 * Horizontal video showroom track + Show more (portal into Contact).
 * Pin / scrub / portal live in components/motion/showroom-track.tsx.
 */
export function Showroom({ showroom }: ShowroomProps) {
  return (
    <section
      id="showroom"
      data-showroom-root
      aria-label={showroom.showMoreLabel}
      className="relative flex h-dvh flex-col justify-center overflow-hidden bg-background text-foreground motion-reduce:h-auto motion-reduce:overflow-visible motion-reduce:py-section"
    >
      <div
        data-showroom-track
        className="flex w-max flex-row items-stretch gap-6 px-gutter motion-reduce:w-full motion-reduce:max-w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:overflow-x-auto md:gap-8"
      >
        {showroom.items.map((item) => (
          <article
            key={item.id}
            data-showroom-tile
            className="flex w-[min(85vw,28rem)] shrink-0 flex-col gap-4 sm:w-[min(62vw,32rem)] md:w-[min(38vw,36rem)]"
          >
            <ShowroomVideo
              posterSrc={item.posterSrc}
              posterAlt={item.posterAlt}
              videoSrc={item.videoSrc}
              width={item.width}
              height={item.height}
            />
            <h3 className="text-start text-[clamp(1.25rem,1.2vw+1rem,1.75rem)] font-semibold tracking-wide text-foreground">
              {item.title}
            </h3>
          </article>
        ))}

        <div
          data-showroom-more
          className="flex w-[min(85vw,28rem)] shrink-0 flex-col justify-center sm:w-[min(62vw,32rem)] md:w-[min(38vw,36rem)]"
        >
          <button
            type="button"
            className="group relative flex aspect-[4/3] w-full flex-col items-center justify-center bg-transparent px-6 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label={showroom.showMoreLabel}
          >
            <span
              data-show-more-chrome
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 border border-accent transition-colors group-hover:bg-accent/10"
            />
            <ShowMoreLabel parts={showroom.showMoreParts} />
          </button>
        </div>
      </div>
    </section>
  );
}
