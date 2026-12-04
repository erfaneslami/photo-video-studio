import { ShowroomVideo } from "@/components/motion/showroom-video";
import type { ShowMoreParts, SiteContent } from "@/content/types";

type ShowroomProps = {
  showroom: SiteContent["showroom"];
};

const LABEL_REST =
  "whitespace-nowrap text-[clamp(2.5rem,6vw+1rem,4.5rem)] font-bold leading-[0.95] tracking-tight";

/** Large native glyphs so transform zoom stays sharp on phones. */
const LABEL_HIRES =
  "pointer-events-none absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-[0.18] whitespace-nowrap text-[min(52vw,18rem)] font-bold leading-[0.95] tracking-tight text-accent will-change-transform motion-reduce:static motion-reduce:inset-auto motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:text-[clamp(2.5rem,6vw+1rem,4.5rem)]";

function ShowMoreLabelParts({ parts }: { parts: ShowMoreParts }) {
  if (parts.mode === "letterO") {
    return (
      <>
        <span data-portal-flank>{parts.before}</span>
        <span data-portal-aperture>{parts.portal}</span>
        <span data-portal-flank>{parts.after}</span>
      </>
    );
  }

  return (
    <>
      <span data-portal-flank>{parts.before}</span>
      <span
        data-portal-gap
        aria-hidden="true"
        className="inline-block w-[0.35em]"
      />
      <span data-portal-flank>{parts.after}</span>
    </>
  );
}

function ShowMoreLabel({ parts }: { parts: ShowMoreParts }) {
  return (
    <>
      {/* Invisible sizer keeps the tile button at resting type size */}
      <span
        data-show-more-sizer
        aria-hidden="true"
        className={`${LABEL_REST} invisible`}
      >
        <ShowMoreLabelParts parts={parts} />
      </span>
      <span
        data-show-more-label
        aria-hidden="true"
        className={LABEL_HIRES}
      >
        <ShowMoreLabelParts parts={parts} />
      </span>
    </>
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
            className="group relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-visible bg-transparent px-6 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
