import Image from "next/image";
import type { SiteContent } from "@/content/types";
import type { Locale } from "@/lib/i18n";

const PORTRAIT_SRC = "/media/hero-portrait.png";
const PORTRAIT_ALT = "[PLACEHOLDER: Portrait of Arash Ghanbary]";

type HeroSampleAProps = {
  hero: SiteContent["hero"];
  locale: Locale;
  preload?: boolean;
};

export function HeroSampleA({
  hero,
  locale,
  preload = false,
}: HeroSampleAProps) {
  const contactHref = `/${locale}#contact`;

  return (
    <section
      aria-labelledby="hero-sample-a-headline"
      className="relative min-h-dvh overflow-hidden bg-background"
    >
      <p className="pointer-events-none absolute start-gutter top-6 z-20 text-meta text-muted">
        Sample A — Split plane
      </p>

      <div data-hero-sample-portrait className="absolute inset-0">
        <Image
          src={PORTRAIT_SRC}
          alt={PORTRAIT_ALT}
          fill
          sizes="78vw"
          priority={preload}
          unoptimized
          className="origin-[80%_35%] scale-[0.85] object-contain object-[center_20%] md:object-[70%_center] rtl:origin-[20%_35%] rtl:md:object-[30%_center]"
        />
      </div>

      <div className="relative z-10 flex min-h-dvh items-end ps-12 pe-gutter pb-section pt-block md:items-center md:ps-25">
        <div className="max-w-xl text-start">
          <h2
            id="hero-sample-a-headline"
            className="text-display font-medium tracking-tight text-foreground"
          >
            {hero.headline}
          </h2>
          <p className="mt-6 max-w-prose text-[1.625rem] leading-relaxed text-muted">
            {hero.supporting}
          </p>
          <a
            href={contactHref}
            className="mt-8 inline-block text-meta text-accent transition-colors hover:text-foreground"
          >
            {hero.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
