import Image from "next/image";
import type { SiteContent } from "@/content/types";

const PORTRAIT_SRC = "/media/hero-portrait.png";
const PORTRAIT_ALT = "[PLACEHOLDER: Portrait of Arash Ghanbary]";

type HeroProps = {
  hero: SiteContent["hero"];
};

export function Hero({ hero }: HeroProps) {
  return (
    <section
      aria-labelledby="hero-headline"
      className="relative min-h-dvh overflow-hidden bg-background"
    >
      <div data-hero-portrait className="absolute inset-0">
        <Image
          src={PORTRAIT_SRC}
          alt={PORTRAIT_ALT}
          fill
          sizes="78vw"
          priority
          unoptimized
          className="origin-[80%_35%] scale-[0.85] object-contain object-[center_20%] md:object-[70%_center] rtl:origin-[20%_35%] rtl:md:object-[30%_center]"
        />
      </div>

      <div className="relative z-10 flex min-h-dvh items-end ps-12 pe-gutter pb-section pt-block md:items-center md:ps-25">
        <div className="max-w-xl text-start">
          <h2
            id="hero-headline"
            className="text-display font-medium tracking-tight text-foreground"
          >
            {hero.headline}
          </h2>
          <p className="mt-6 max-w-prose text-[1.625rem] leading-relaxed text-muted">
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
