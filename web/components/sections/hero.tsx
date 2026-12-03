import type { SiteContent } from "@/content/types";

type HeroProps = {
  hero: SiteContent["hero"];
};

export function Hero({ hero }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-headline"
      className="relative min-h-dvh overflow-hidden bg-background"
    >
      {/* Portrait plane — media asset lands here in a later task */}
      <div
        data-hero-portrait
        role="img"
        aria-label="[PLACEHOLDER: Portrait of Arash Ghanbary]"
        className="absolute inset-0 bg-surface"
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_inline-end,var(--background)_0%,color-mix(in_oklab,var(--background)_75%,transparent)_42%,transparent_72%)]"
        />
      </div>

      <div className="relative z-10 flex min-h-dvh items-end ps-gutter pe-gutter pb-section pt-block md:items-center">
        <div className="max-w-xl text-start">
          <h2
            id="hero-headline"
            className="text-display font-medium tracking-tight text-foreground"
          >
            {hero.headline}
          </h2>
          <p className="mt-6 max-w-prose text-body text-muted">
            {hero.supporting}
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block text-meta text-accent transition-colors hover:text-foreground"
          >
            {hero.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
